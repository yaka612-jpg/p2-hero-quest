/**
 * MonsterRunner: 60fps HiDPI HTML5 Canvas side-scrolling action battle runner
 * Features Q版 HeroSprites integration, 4 Distance-Based Storybook Biomes,
 * Mid-Run Paced BOSS Duels, Ultimate Skills, and Bestiary killsByType tracking.
 */
// 2.5D colour helpers: mix two #rrggbb colours, or turn one into rgba()
const __rgb = (hex) => {
  const h = String(hex || '#000000').replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h.slice(0, 6), 16) || 0;
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const mix25 = (a, b, t) => {
  const A = __rgb(a), B = __rgb(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',')})`;
};
const rgba25 = (hex, a) => `rgba(${__rgb(hex).join(',')},${a})`;

window.MonsterRunner = class MonsterRunner {
  constructor(canvas, callbacks = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.onHudUpdate = callbacks.onHudUpdate || (() => {});
    this.onRunEnd = callbacks.onRunEnd || (() => {});
    this.onChestQuiz = typeof callbacks.onChestQuiz === 'function' ? callbacks.onChestQuiz : null;

    this.rafId = null;
    this.running = false;
    this.finishing = false;
    this.finishTimer = 0;

    this.width = 720;
    this.height = 340;
    this.groundY = 264;
    this.pxPerMeter = 36;

    this.isLightTheme = this.detectLightTheme();
    this._onResize = () => this.resize();
    this._onPointerDown = (e) => this.handleCanvasTap(e);
    this._onThemeChange = () => {
      this.isLightTheme = this.detectLightTheme();
      if (!this.running && this.config) this.draw();
    };

    window.addEventListener('resize', this._onResize);
    window.addEventListener('themechange', this._onThemeChange);
    this.resize();
  }

  detectLightTheme() {
    const root = document.documentElement;
    if (root.classList.contains('light')) return true;
    if (root.classList.contains('dark')) return false;
    const bg = getComputedStyle(root).getPropertyValue('--background').trim();
    const nums = bg.match(/\d+/g);
    if (nums && nums.length >= 3) {
      const lum = (Number(nums[0]) * 299 + Number(nums[1]) * 587 + Number(nums[2]) * 114) / 1000;
      return lum >= 128;
    }
    return true;
  }

  getBiome(meters) {
    if (meters >= 800) {
      return {
        id: 'temple',
        name: '🌌 星夜魔龍神殿',
        skyTop: '#0F172A',
        skyBottom: '#1E3A5F',
        hillFar: '#1E293B',
        hillNear: '#0F2942',
        groundTop: '#38BDF8',
        groundBody: '#1E293B',
        roadLine: '#7DD3FC',
        cloud: 'rgba(226, 232, 240, 0.14)',
        textColor: '#F8FAFC',
        signBg: '#E0F2FE',
        signBorder: '#0284C7',
        signText: '#0C4A6E'
      };
    }
    if (meters >= 580) {
      return {
        id: 'lava',
        name: '🌋 烈焰熔岩城堡',
        skyTop: '#7C2D12',
        skyBottom: '#F97316',
        hillFar: '#9A3412',
        hillNear: '#451A03',
        groundTop: '#EF4444',
        groundBody: '#292524',
        roadLine: '#FB923C',
        cloud: 'rgba(254, 215, 170, 0.22)',
        textColor: '#FFF7ED',
        signBg: '#FFEDD5',
        signBorder: '#C2410C',
        signText: '#7C2D12'
      };
    }
    if (meters >= 400) {
      return {
        id: 'desert',
        name: '🏜️ 黃金沙漠遺跡',
        skyTop: '#D97706',
        skyBottom: '#FEF3C7',
        hillFar: '#F59E0B',
        hillNear: '#B45309',
        groundTop: '#F59E0B',
        groundBody: '#78350F',
        roadLine: '#FDE68A',
        cloud: 'rgba(255, 251, 235, 0.68)',
        textColor: '#451A03',
        signBg: '#FEF3C7',
        signBorder: '#B45309',
        signText: '#78350F'
      };
    }
    if (meters >= 240) {
      return {
        id: 'ice',
        name: '❄️ 冰雪水晶洞窟',
        skyTop: '#7DD3FC',
        skyBottom: '#E0F2FE',
        hillFar: '#38BDF8',
        hillNear: '#0284C7',
        groundTop: '#BAE6FD',
        groundBody: '#0369A1',
        roadLine: '#E0F2FE',
        cloud: 'rgba(255, 255, 255, 0.85)',
        textColor: '#0C4A6E',
        signBg: '#F0F9FF',
        signBorder: '#0284C7',
        signText: '#0C4A6E'
      };
    }
    if (this.config && this.config.examTheme && meters < 240) {
      return {
        id: 'winter_exam',
        name: '❄️ 冬日學霸冰雪道',
        skyTop: '#7DD3FC',
        skyBottom: '#ECFEFF',
        hillFar: '#38BDF8',
        hillNear: '#0EA5E9',
        groundTop: '#E0F2FE',
        groundBody: '#0369A1',
        roadLine: '#F0F9FF',
        cloud: 'rgba(255, 255, 255, 0.9)',
        textColor: '#0C4A6E',
        signBg: '#F0F9FF',
        signBorder: '#0284C7',
        signText: '#0C4A6E'
      };
    }
    if (meters >= 110) {
      return {
        id: 'canyon',
        name: '🍂 黃昏蘑菇峽谷',
        skyTop: '#FDBA74',
        skyBottom: '#FEF3C7',
        hillFar: '#FB923C',
        hillNear: '#D97706',
        groundTop: '#84CC16',
        groundBody: '#92400E',
        roadLine: '#FDE047',
        cloud: 'rgba(255, 247, 237, 0.72)',
        textColor: '#451A03',
        signBg: '#FEF3C7',
        signBorder: '#B45309',
        signText: '#78350F'
      };
    }
    if (!this.isLightTheme) {
      return {
        id: 'forest',
        name: '☀️ 陽光綠野森林',
        skyTop: '#0F172A',
        skyBottom: '#1E293B',
        hillFar: '#1E3A5F',
        hillNear: '#14532D',
        groundTop: '#22C55E',
        groundBody: '#78350F',
        roadLine: '#92400E',
        cloud: 'rgba(226, 232, 240, 0.16)',
        textColor: '#F8FAFC',
        signBg: '#FEF3C7',
        signBorder: '#B45309',
        signText: '#78350F'
      };
    }
    return {
      id: 'forest',
      name: '☀️ 陽光綠野森林',
      skyTop: '#BAE6FD',
      skyBottom: '#FFFBEB',
      hillFar: '#93C5FD',
      hillNear: '#86EFAC',
      groundTop: '#22C55E',
      groundBody: '#D97706',
      roadLine: '#FDE68A',
      cloud: 'rgba(255, 255, 255, 0.85)',
      textColor: '#1E293B',
      signBg: '#FFFBEB',
      signBorder: '#B45309',
      signText: '#78350F'
    };
  }

  resize() {
    if (!this.canvas) return;
    const parent = this.canvas.parentElement;
    const targetW = parent ? Math.max(300, Math.min(1040, parent.clientWidth)) : 720;
    let targetH = 340;
    const vw = window.innerWidth || targetW;
    const vh = window.innerHeight || 660;
    if (targetW < 520) {
      // Portrait phone: fill the space left under the compact run header (min 295px, max 460px)
      targetH = Math.max(295, Math.min(460, vh - 240));
    } else if (vw > vh && vh <= 800) {
      targetH = Math.max(270, Math.min(340, vh - 260));
    } else if (vh > vw) {
      // Portrait tablet: avoid a big empty gap under the game
      targetH = Math.max(340, Math.min(480, vh - 430));
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.width = targetW;
    this.height = targetH;
    this.groundY = targetH - 76;

    this.canvas.width = Math.round(targetW * dpr);
    this.canvas.height = Math.round(targetH * dpr);
    this.canvas.style.width = targetW + 'px';
    this.canvas.style.height = targetH + 'px';
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  start(config) {
    this.stop();
    this.resize();
    this.isLightTheme = this.detectLightTheme();

    const level = Math.max(1, config.level || 1);
    const gearHpBonus = config.gearHpBonus || 0;
    const gearAtkBonus = config.gearAtkBonus || 0;
    const gearSpeedBonus = config.gearSpeedBonus || 0;

    const petId = config.petId !== undefined
      ? config.petId
      : (config.vipActive && config.dragonEquipped ? 'vip_dragon' : '');
    const petLevel = Math.max(1, config.petLevel || 1);
    const startMeter = Math.max(0, config.startMeter || 0);

    this.config = {
      level,
      bestMeters: config.bestMeters || 0,
      vipActive: Boolean(config.vipActive),
      dragonEquipped: Boolean(config.dragonEquipped),
      thunderSwordEquipped: Boolean(config.thunderSwordEquipped),
      capeEquipped: Boolean(config.capeEquipped),
      roleId: config.roleId || 'knight',
      petId,
      petLevel,
      startMeter,
      examTheme: Boolean(config.examTheme),
      feverActive: Boolean(config.feverActive)
    };

    const sortieSubjects = Array.isArray(config.sortieSubjects) ? config.sortieSubjects : [];
    const uniqueSubjCount = new Set(sortieSubjects).size;
    this.buffs = {
      hasChinese: sortieSubjects.includes('chinese'),
      hasEnglish: sortieSubjects.includes('english'),
      mathShields: sortieSubjects.filter((s) => s === 'math').length,
      hasMagnet: sortieSubjects.includes('humanities') || sortieSubjects.includes('gs'),
      hasRegen: sortieSubjects.includes('science'),
      resonance: uniqueSubjCount >= 3
    };
    this.shieldCharges = this.buffs.mathShields;
    this.dashBoostTimer = this.buffs.resonance ? 2.4 : (this.config.feverActive ? 1.6 : 0);
    this.regenSparkTimer = 0;
    this.paused = false;
    this.hitStopTimer = 0;
    this.heavenBlastTimer = 0;
    this.chestSpawned = false;
    this.chestTriggerMeter = startMeter + 56;

    this.maxHp = 100 + (level - 1) * 30 + gearHpBonus;
    this.hp = this.maxHp;
    const resonanceMult = this.buffs.resonance ? 1.2 : 1.0;
    this.atk = Math.round((12 + (level - 1) * 7 + gearAtkBonus) * resonanceMult);
    this.speedPx = 192 + Math.min((level - 1) * 9, 130) + gearSpeedBonus;

    this.startMeter = startMeter;
    this.distancePx = this.startMeter * this.pxPerMeter;
    this.meters = this.startMeter;
    this.kills = 0;
    this.bossesDefeated = 0;
    this.killsByType = {};
    this.coinsEarned = 0;
    this.skillCharge = (this.config.feverActive || typeof config.initialSkillCharge !== 'number')
      ? (this.config.feverActive ? 100 : 50)
      : config.initialSkillCharge;
    this.passedBestFlag = this.config.bestMeters <= 0 || this.startMeter > this.config.bestMeters;
    this.isNewRecord = false;
    this.running = true;
    this.finishing = false;
    this.finishTimer = 0;
    this.finishDuration = 1.05;
    this.elapsed = 0;

    this.currentBiome = this.getBiome(this.meters);
    if (this.buffs.resonance) {
      this.biomeBannerTimer = 2.5;
      this.biomeBannerText = '🌈 三科共鳴覺醒！開局無敵衝刺 ＋ 攻擊力提升 20%！';
    } else if (this.startMeter > 0) {
      this.biomeBannerTimer = 2.1;
      this.biomeBannerText = `🚩 由 ${this.startMeter}m 出發：${this.currentBiome.name}！`;
    } else {
      this.biomeBannerTimer = 0;
      this.biomeBannerText = '';
    }

    this.hero = {
      x: Math.min(115, Math.max(66, this.width * 0.16)),
      y: this.groundY,
      vy: 0,
      w: 38,
      h: 48,
      jumpsUsed: 0,
      maxJumps: 2,
      invulnTimer: this.dashBoostTimer > 0 ? this.dashBoostTimer : 0,
      slashTimer: 0,
      slashCooldown: 0,
      stride: 0,
      petCooldown: 0.9,
      petShots: 0
    };

    this.monsters = [];
    this.projectiles = [];
    this.enemyProjectiles = [];
    this.pickups = [];
    this.particles = [];
    this.floatingTexts = [];
    this.magnetLines = [];
    this.spawnTimer = 0.95;
    this.pickupTimer = 1.4;

    this.bossMilestones = [90, 210, 350, 520, 730, 980];
    this.bossStageIndex = 0;
    while (this.bossStageIndex < this.bossMilestones.length && this.bossMilestones[this.bossStageIndex] <= this.startMeter) {
      this.bossStageIndex += 1;
    }
    if (this.bossStageIndex < this.bossMilestones.length) {
      this.nextBossMeter = this.bossMilestones[this.bossStageIndex];
    } else {
      this.nextBossMeter = Math.floor(this.startMeter / 200) * 200 + 180;
    }
    this.activeBoss = null;
    this.bossWarningTimer = 0;
    this.bossWarningText = '';
    this.skillFlashTimer = 0;

    this.canvas.addEventListener('pointerdown', this._onPointerDown);

    this.lastTime = performance.now();
    this.emitHud();
    const tick = (now) => {
      if (!this.running && !this.finishing) return;
      const rawDt = Math.min(0.05, Math.max(0, (now - this.lastTime) / 1000));
      this.lastTime = now;
      // 2.5D quality guard: slow devices drop the purely decorative depth layers
      if (!this.lowFx && rawDt > 0) {
        this._fxN = (this._fxN || 0) + 1;
        this._fxT = (this._fxT || 0) + rawDt;
        if (this._fxN >= 120) {
          if (this._fxT / this._fxN > 1 / 45) this.lowFx = true;
          this._fxN = 0;
          this._fxT = 0;
        }
      }
      if (this.paused) {
        this.draw();
        this.rafId = requestAnimationFrame(tick);
        return;
      }
      if (this.hitStopTimer > 0) {
        this.hitStopTimer -= rawDt;
        this.draw();
        this.rafId = requestAnimationFrame(tick);
        return;
      }
      this.update(rawDt);
      this.draw();
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  stop() {
    this.running = false;
    this.paused = false;
    this.finishing = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.canvas) {
      this.canvas.removeEventListener('pointerdown', this._onPointerDown);
    }
  }

  tryAbsorbWithShield(hitX, hitY) {
    if ((this.shieldCharges || 0) <= 0) return false;
    this.shieldCharges -= 1;
    this.hero.invulnTimer = 1.05;
    window.GameAudio && window.GameAudio.playSkill();
    this.addFloatingText(this.hero.x + 16, this.hero.y - 68, '🛡️ 算術護盾擋格！', '#0EA5E9');
    this.spawnParticles(hitX, hitY, '#38BDF8', 14, -110);
    this.spawnParticles(hitX, hitY, '#FACC15', 8, -80);
    return true;
  }

  resolveChestQuiz(isCorrect) {
    this.paused = false;
    this.lastTime = performance.now();
    this.hero.invulnTimer = 1.45;
    if (isCorrect) {
      this.hitStopTimer = 0.14;
      this.heavenBlastTimer = 0.78;
      this.skillFlashTimer = 0.52;
      this.enemyProjectiles = [];
      for (const m of this.monsters) {
        if (m.dead) continue;
        if (m.type === 'hurdle') {
          m.dead = true;
          this.spawnParticles(m.x, m.y - 18, '#FACC15', 10, -100);
        } else {
          this.damageMonster(m, 9999, true);
        }
      }
      if (this.activeBoss && !this.activeBoss.dead) {
        this.damageBoss(Math.round(this.atk * 4.2));
      }
      this.hp = Math.min(this.maxHp, this.hp + 28);
      this.coinsEarned += 25;
      this.skillCharge = 100;
      window.GameAudio && window.GameAudio.playNewRecord();
      this.addFloatingText(this.hero.x + 48, this.hero.y - 84, '💥 寶箱天降必殺！+28❤️ +25💰', '#D97706');
      this.spawnParticles(this.width * 0.48, this.groundY - 70, '#FACC15', 30, -170);
      this.spawnParticles(this.width * 0.48, this.groundY - 70, '#38BDF8', 18, -140);
    } else {
      this.coinsEarned += 5;
      this.shieldCharges = Math.max(this.shieldCharges || 0, 1);
      this.addFloatingText(this.hero.x + 38, this.hero.y - 76, '🛡️ 寶箱守護鼓勵！+5💰', '#0284C7');
      this.spawnParticles(this.hero.x + 12, this.hero.y - 30, '#38BDF8', 12, -90);
    }
    this.emitHud();
  }

  destroy() {
    this.stop();
    window.removeEventListener('resize', this._onResize);
    window.removeEventListener('themechange', this._onThemeChange);
  }

  handleCanvasTap(e) {
    if (!this.running || this.paused) return;
    if (e && e.preventDefault) e.preventDefault();
    const rect = this.canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    if (x < rect.width * 0.45) {
      this.jump();
    } else {
      this.attack();
    }
  }

  jump() {
    if (!this.running || this.finishing || this.paused) return;
    if (this.hero.jumpsUsed < this.hero.maxJumps) {
      this.hero.vy = this.hero.jumpsUsed === 0 ? -575 : -515;
      this.hero.jumpsUsed += 1;
      window.GameAudio && window.GameAudio.playJump();
      this.spawnParticles(this.hero.x, this.hero.y, '#FFFFFF', 6, -40);
    }
  }

  attack() {
    if (!this.running || this.finishing || this.paused || this.hero.slashCooldown > 0) return;

    const lv = this.config.level;
    const role = this.config.roleId;
    const hasThunder = this.config.vipActive && this.config.thunderSwordEquipped;
    const cdMult = (this.buffs && this.buffs.hasEnglish) ? 0.74 : 1.0;
    this.hero.slashTimer = 0.24;
    this.hero.slashCooldown = (role === 'ninja' ? 0.22 : 0.28) * cdMult;

    window.GameAudio && window.GameAudio.playSlash(hasThunder ? 6 : lv);

    const meleeReach = (this.buffs && this.buffs.hasChinese) ? 98 : 80;
    const meleeX1 = this.hero.x - 10;
    const meleeX2 = this.hero.x + meleeReach;
    for (const m of this.monsters) {
      if (m.dead || m.type === 'hurdle') continue;
      if (m.x + m.w * 0.5 >= meleeX1 && m.x - m.w * 0.5 <= meleeX2) {
        if (Math.abs((this.hero.y - 24) - (m.y - m.h * 0.5)) < 62) {
          this.damageMonster(m, this.atk, false);
        }
      }
    }
    if (this.activeBoss && !this.activeBoss.dead) {
      const b = this.activeBoss;
      if (b.x + b.w * 0.5 >= meleeX1 && b.x - b.w * 0.5 <= meleeX2) {
        if (Math.abs((this.hero.y - 24) - (b.y - b.h * 0.5)) < 85) {
          this.damageBoss(this.atk);
        }
      }
    }

    if (lv >= 2 || role !== 'knight' || hasThunder || (this.buffs && (this.buffs.hasChinese || this.buffs.hasEnglish))) {
      let tier = 'cyan';
      let range = 225;
      let pierce = 1;
      let dmg = Math.round(this.atk * 0.95);
      let color = '#0EA5E9';
      let radius = 14;
      let vx = 520;

      if (role === 'archer') {
        tier = 'arrow';
        color = '#22C55E';
        range = 285;
        vx = 590;
        dmg = Math.round(this.atk * 1.0);
      } else if (role === 'mage') {
        tier = 'star';
        color = '#38BDF8';
        range = 310;
        radius = 15;
        dmg = Math.round(this.atk * 1.08);
      } else if (role === 'mecha') {
        tier = 'laser';
        color = '#06B6D4';
        range = 420;
        pierce = 2;
        vx = 650;
        dmg = Math.round(this.atk * 1.12);
      } else if (role === 'ninja') {
        tier = 'shuriken';
        color = '#F97316';
        range = 300;
        vx = 580;
        dmg = Math.round(this.atk * 1.02);
      } else if (role === 'panda') {
        tier = 'chi';
        color = '#10B981';
        range = 320;
        radius = 17;
        dmg = Math.round(this.atk * 1.15);
      }

      if (hasThunder || lv >= 6) {
        tier = role === 'knight' ? 'thunder' : tier;
        range = Math.max(range, 390);
        pierce = Math.max(pierce, 2);
        dmg = Math.round(dmg * (hasThunder ? 1.25 : 1.18));
        if (role === 'knight') {
          color = '#FACC15';
          radius = 18;
        }
      } else if (lv >= 4 && role === 'knight') {
        tier = 'flame';
        range = 300;
        dmg = Math.round(this.atk * 1.2);
        color = '#F97316';
        radius = 16;
      }

      if (this.buffs && this.buffs.hasChinese) {
        radius = Math.round(radius * 1.32);
        pierce += 1;
        range += 65;
      }
      if (this.buffs && this.buffs.hasEnglish) {
        vx = Math.round(vx * 1.18);
        this.spawnParticles(this.hero.x + 26, this.hero.y - 26, '#FACC15', 4, -45);
      }

      this.projectiles.push({
        x: this.hero.x + 28,
        y: this.hero.y - 26,
        vx,
        vy: 0,
        startX: this.hero.x + 28,
        range,
        pierceLeft: pierce,
        hitIds: new Set(),
        dmg,
        tier,
        color,
        radius
      });
    }
  }

  useSkill() {
    if (!this.running || this.finishing || this.skillCharge < 100) return;
    this.skillCharge = 0;
    this.skillFlashTimer = 0.45;
    window.GameAudio && window.GameAudio.playSkill();

    const role = this.config.roleId;
    const base = this.atk;

    if (role === 'archer') {
      this.addFloatingText(this.hero.x + 30, this.hero.y - 72, '🏹 漫天箭雨！', '#22C55E');
      [-45, -20, 0, 20, 45].forEach((vy, i) => {
        this.projectiles.push({ x: this.hero.x + 26, y: this.hero.y - 34 - i * 8, vx: 620, vy, startX: this.hero.x + 26, range: 560, pierceLeft: 2, hitIds: new Set(), dmg: Math.round(base * 1.4), tier: 'arrow', color: '#16A34A', radius: 14 });
      });
    } else if (role === 'mage') {
      this.hp = Math.min(this.maxHp, this.hp + 15);
      this.addFloatingText(this.hero.x + 30, this.hero.y - 72, '🌠 流星雨轟炸！+15 ❤️', '#38BDF8');
      for (let i = 0; i < 4; i++) {
        this.projectiles.push({ x: this.hero.x + 90 + i * 110, y: 12 - i * 24, vx: 140, vy: 420, startX: this.hero.x, range: 650, pierceLeft: 3, hitIds: new Set(), dmg: Math.round(base * 1.65), tier: 'star', color: '#38BDF8', radius: 22 });
      }
    } else if (role === 'mecha') {
      this.addFloatingText(this.hero.x + 30, this.hero.y - 72, '⚡ 超載粒子巨炮！', '#06B6D4');
      this.projectiles.push({ x: this.hero.x + 32, y: this.hero.y - 32, vx: 760, vy: 0, startX: this.hero.x + 32, range: 780, pierceLeft: 10, hitIds: new Set(), dmg: Math.round(base * 3.4), tier: 'mega_laser', color: '#06B6D4', radius: 28 });
    } else if (role === 'ninja') {
      this.addFloatingText(this.hero.x + 30, this.hero.y - 72, '🔥 影分身烈焰斬！', '#F97316');
      for (let i = 0; i < 4; i++) {
        this.projectiles.push({ x: this.hero.x + 20 + i * 18, y: this.hero.y - 26 - (i % 2) * 20, vx: 660, vy: 0, startX: this.hero.x, range: 620, pierceLeft: 3, hitIds: new Set(), dmg: Math.round(base * 1.45), tier: 'shuriken', color: '#EA580C', radius: 18 });
      }
    } else if (role === 'panda') {
      this.hp = Math.min(this.maxHp, this.hp + 12);
      this.addFloatingText(this.hero.x + 30, this.hero.y - 72, '🐾 太極氣功波！+12 ❤️', '#10B981');
      this.projectiles.push({ x: this.hero.x + 30, y: this.hero.y - 32, vx: 560, vy: 0, startX: this.hero.x + 30, range: 720, pierceLeft: 10, hitIds: new Set(), dmg: Math.round(base * 3.1), tier: 'chi', color: '#10B981', radius: 28 });
    } else {
      this.addFloatingText(this.hero.x + 30, this.hero.y - 72, '🌪️ 旋風聖劍斬！', '#FACC15');
      this.projectiles.push({ x: this.hero.x + 30, y: this.hero.y - 32, vx: 600, vy: 0, startX: this.hero.x + 30, range: 720, pierceLeft: 10, hitIds: new Set(), dmg: Math.round(base * 3.2), tier: 'thunder', color: '#FACC15', radius: 28 });
    }

    this.spawnParticles(this.hero.x + 20, this.hero.y - 30, '#FACC15', 16, -110);
    this.emitHud();
  }

  update(dt) {
    if (this.finishing) {
      const brake = Math.pow(Math.max(0, this.finishTimer / Math.max(0.1, this.finishDuration)), 1.3) * 0.5;
      const fDt = dt * brake;
      const brakeDx = this.speedPx * fDt;
      this.elapsed += fDt;
      this.distancePx += brakeDx;
      this.hero.vy += 1550 * dt;
      this.hero.y += this.hero.vy * dt;
      if (this.hero.y >= this.groundY) {
        this.hero.y = this.groundY;
        this.hero.vy = 0;
        this.hero.jumpsUsed = 0;
      }
      for (const m of this.monsters) m.x -= brakeDx + (m.extraSpeed || 0) * fDt;
      for (const pk of this.pickups) pk.x -= brakeDx;
      for (const ep of this.enemyProjectiles) {
        ep.x += ep.vx * fDt;
        ep.y += (ep.vy || 0) * fDt;
      }
      for (const pr of this.projectiles) {
        pr.x += pr.vx * fDt;
        pr.y += (pr.vy || 0) * fDt;
      }
      this.finishTimer -= dt;
      this.updateParticles(dt * Math.max(0.28, brake));
      if (this.finishTimer <= 0) {
        this.finishing = false;
        this.running = false;
        this.stop();
        this.onRunEnd({
          meters: this.meters,
          kills: this.kills,
          bossesDefeated: this.bossesDefeated,
          killsByType: this.killsByType,
          coinsEarned: this.coinsEarned,
          isNewRecord: this.isNewRecord
        });
      }
      return;
    }

    this.elapsed += dt;
    if (this.skillFlashTimer > 0) this.skillFlashTimer -= dt;
    if (this.heavenBlastTimer > 0) this.heavenBlastTimer -= dt;
    if (this.bossWarningTimer > 0) this.bossWarningTimer -= dt;
    if (this.biomeBannerTimer > 0) this.biomeBannerTimer -= dt;
    if (this.dashBoostTimer > 0) this.dashBoostTimer -= dt;

    if (this.skillCharge < 100) {
      this.skillCharge = Math.min(100, this.skillCharge + 7.5 * dt);
    }

    const startRamp = this.elapsed < 1.6 ? 0.42 + 0.58 * (this.elapsed / 1.6) : 1.0;
    const dashMult = this.dashBoostTimer > 0 ? 1.32 : 1.0;
    const moveFactor = (this.activeBoss ? 0.55 : 1.0) * startRamp * dashMult;
    const dx = this.speedPx * moveFactor * dt;
    this.distancePx += dx;
    this.meters = Math.floor(this.distancePx / this.pxPerMeter);

    // Spawn Once-Per-Run Golden Treasure Chest for 10s Blitz Quiz
    if (!this.chestSpawned && this.onChestQuiz && this.meters >= this.chestTriggerMeter && !this.activeBoss) {
      this.chestSpawned = true;
      this.pickups.push({
        kind: 'fever_chest',
        x: this.width + 36,
        y: this.groundY - 26,
        bob: 0
      });
      this.addFloatingText(this.width * 0.62, this.groundY - 88, '🎁 黃金學霸寶箱出現！', '#D97706');
    }

    // Check Biome change
    const nextBiome = this.getBiome(this.meters);
    if (nextBiome.id !== this.currentBiome.id) {
      this.currentBiome = nextBiome;
      this.biomeBannerText = `🗺️ 進入新場景：${nextBiome.name}！`;
      this.biomeBannerTimer = 2.2;
    }

    // Check Mid-Run Boss Trigger
    if (!this.activeBoss && this.meters >= this.nextBossMeter) {
      this.spawnMidRunBoss(this.nextBossMeter);
      this.bossStageIndex += 1;
      if (this.bossStageIndex < this.bossMilestones.length) {
        this.nextBossMeter = this.bossMilestones[this.bossStageIndex];
      } else {
        this.nextBossMeter += 200;
      }
    }

    if (!this.passedBestFlag && this.config.bestMeters > 0 && this.meters > this.config.bestMeters) {
      this.passedBestFlag = true;
      this.isNewRecord = true;
      window.GameAudio && window.GameAudio.playNewRecord();
      this.addFloatingText(this.hero.x + 20, this.hero.y - 72, '🎉 破最高紀錄！', '#F59E0B');
      this.spawnParticles(this.hero.x + 20, this.hero.y - 40, '#FACC15', 18, -140);
    } else if (this.config.bestMeters === 0 && this.meters >= 1 && !this.isNewRecord) {
      this.isNewRecord = true;
    }

    const drain = 3.8 + Math.min(12, this.meters * 0.012);
    this.hp -= drain * dt;

    // 🔬 Science Buff: Photosynthesis HP Regen
    if (this.buffs && this.buffs.hasRegen && this.hp > 0) {
      this.hp = Math.min(this.maxHp, this.hp + 2.4 * dt);
      this.regenSparkTimer -= dt;
      if (this.regenSparkTimer <= 0) {
        this.regenSparkTimer = 0.85;
        this.spawnParticles(this.hero.x - 4, this.hero.y - 18, '#4ADE80', 3, -55);
      }
    }

    this.hero.stride += dt * (this.speedPx / 26);
    if (this.hero.invulnTimer > 0) this.hero.invulnTimer -= dt;
    if (this.hero.slashTimer > 0) this.hero.slashTimer -= dt;
    if (this.hero.slashCooldown > 0) this.hero.slashCooldown -= dt;

    this.hero.vy += 1550 * dt;
    this.hero.y += this.hero.vy * dt;
    if (this.hero.y >= this.groundY) {
      this.hero.y = this.groundY;
      this.hero.vy = 0;
      this.hero.jumpsUsed = 0;
    }

    const activePet = this.config.petId;
    const petLv = this.config.petLevel || 1;
    if (activePet) {
      this.hero.petCooldown -= dt;
      if (this.hero.petCooldown <= 0) {
        if (activePet === 'pet_fairy') {
          this.hero.petCooldown = 3.0;
          const heal = 3 + Math.floor(petLv * 0.7);
          this.hp = Math.min(this.maxHp, this.hp + heal);
          this.addFloatingText(this.hero.x - 10, this.hero.y - 68, `+${heal} ❤️ 精靈治癒`, '#10B981');
          this.spawnParticles(this.hero.x - 16, this.hero.y - 46, '#86EFAC', 6, -50);
        } else if (activePet === 'pet_owl') {
          this.hero.petCooldown = Math.max(1.0, 1.75 - petLv * 0.06);
          this.projectiles.push({
            x: this.hero.x + 8,
            y: this.hero.y - 54,
            vx: 490,
            vy: 0,
            startX: this.hero.x + 8,
            range: 460,
            pierceLeft: 1,
            hitIds: new Set(),
            dmg: Math.max(6, Math.round(this.atk * (0.48 + petLv * 0.06))),
            tier: 'star',
            color: '#38BDF8',
            radius: 10
          });
        } else if (activePet === 'vip_unicorn') {
          this.hero.petCooldown = Math.max(0.9, 1.3 - petLv * 0.04);
          this.hero.petShots += 1;
          this.projectiles.push({
            x: this.hero.x + 8,
            y: this.hero.y - 54,
            vx: 500,
            vy: 0,
            startX: this.hero.x + 8,
            range: 470,
            pierceLeft: 1,
            hitIds: new Set(),
            dmg: Math.max(8, Math.round(this.atk * (0.65 + petLv * 0.07))),
            tier: 'star',
            color: '#FACC15',
            radius: 11
          });
          if (this.hero.petShots % 4 === 0) {
            const heal = 4 + Math.floor(petLv * 0.5);
            this.hp = Math.min(this.maxHp, this.hp + heal);
            this.addFloatingText(this.hero.x - 10, this.hero.y - 68, `+${heal} ❤️ 獨角獸祝福`, '#F472B6');
          }
        } else {
          // vip_dragon
          this.hero.petCooldown = Math.max(0.82, 1.35 - petLv * 0.05);
          this.projectiles.push({
            x: this.hero.x + 8,
            y: this.hero.y - 54,
            vx: 470,
            vy: 0,
            startX: this.hero.x + 8,
            range: 460,
            pierceLeft: 1,
            hitIds: new Set(),
            dmg: Math.max(9, Math.round(this.atk * (0.72 + petLv * 0.08))),
            tier: 'dragon',
            color: '#EF4444',
            radius: 10
          });
        }
      }
    }

    if (!this.activeBoss) {
      this.spawnTimer -= dt;
      if (this.spawnTimer <= 0) {
        this.spawnMonsterWave();
        const baseGap = Math.max(0.88, 1.72 - Math.min(0.65, this.meters * 0.0014));
        this.spawnTimer = baseGap + Math.random() * 0.55;
      }
    }

    this.pickupTimer -= dt;
    if (this.pickupTimer <= 0) {
      this.spawnPickupArc();
      this.pickupTimer = 1.7 + Math.random() * 1.1;
    }

    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.x += p.vx * dt;
      p.y += (p.vy || 0) * dt;
      let remove = p.x - p.startX > p.range || p.x > this.width + 80 || p.y > this.groundY + 20;

      if (!remove) {
        for (const m of this.monsters) {
          if (m.dead || m.type === 'hurdle' || p.hitIds.has(m.uid)) continue;
          if (Math.abs(p.x - m.x) < m.w * 0.5 + p.radius && Math.abs(p.y - (m.y - m.h * 0.5)) < m.h * 0.55 + p.radius) {
            p.hitIds.add(m.uid);
            this.damageMonster(m, p.dmg, true);
            p.pierceLeft -= 1;
            if (p.pierceLeft <= 0) {
              remove = true;
              break;
            }
          }
        }
      }

      if (!remove && this.activeBoss && !this.activeBoss.dead && !p.hitIds.has(this.activeBoss.uid)) {
        const b = this.activeBoss;
        if (Math.abs(p.x - b.x) < b.w * 0.5 + p.radius && Math.abs(p.y - (b.y - b.h * 0.5)) < b.h * 0.55 + p.radius) {
          p.hitIds.add(b.uid);
          this.damageBoss(p.dmg);
          p.pierceLeft -= 1;
          if (p.pierceLeft <= 0) remove = true;
        }
      }

      if (remove) this.projectiles.splice(i, 1);
    }

    if (this.activeBoss) {
      const b = this.activeBoss;
      b.anim += dt * 4.5;
      if (b.hitFlash > 0) b.hitFlash -= dt;

      if (b.phase === 'enter') {
        b.x -= 210 * dt;
        if (b.x <= b.holdX) {
          b.x = b.holdX;
          b.phase = 'duel';
        }
      } else if (b.phase === 'duel') {
        b.duelTimer -= dt;
        b.attackTimer -= dt;
        if (b.attackTimer <= 0) {
          b.attackTimer = 2.0;
          this.enemyProjectiles.push({
            x: b.x - b.w * 0.45,
            y: this.groundY - 16,
            vx: -265,
            r: 12,
            dmg: b.atkDmg,
            color: b.projColor
          });
          this.addFloatingText(b.x - 10, b.y - b.h - 14, '🔥 快跳起避開！', '#EF4444');
        }
        if (b.duelTimer <= 0) {
          b.phase = 'rush';
        }
      } else if (b.phase === 'rush') {
        b.x -= 390 * dt;
      }

      if (!b.dead && this.hero.invulnTimer <= 0) {
        if (
          this.hero.x + 14 > b.x - b.w * 0.4 &&
          this.hero.x - 12 < b.x + b.w * 0.4 &&
          this.hero.y - 2 > b.y - b.h + 4 &&
          this.hero.y - this.hero.h + 6 < b.y
        ) {
          if (!this.tryAbsorbWithShield(this.hero.x + 14, this.hero.y - 24)) {
            this.hp -= b.atkDmg;
            this.hero.invulnTimer = 0.9;
            window.GameAudio && window.GameAudio.playHurt();
            this.addFloatingText(this.hero.x, this.hero.y - 54, `-${b.atkDmg} ❤️`, '#EF4444');
            this.spawnParticles(this.hero.x, this.hero.y - 24, '#EF4444', 10, -80);
          }
        }
      }

      if (b.dead || b.x < -120) {
        this.activeBoss = null;
      }
    }

    for (let i = this.enemyProjectiles.length - 1; i >= 0; i--) {
      const ep = this.enemyProjectiles[i];
      ep.x += ep.vx * dt;
      if (this.hero.invulnTimer <= 0) {
        if (Math.abs(ep.x - this.hero.x) < ep.r + 12 && Math.abs(ep.y - (this.hero.y - 22)) < ep.r + 20) {
          if (!this.tryAbsorbWithShield(ep.x, ep.y)) {
            this.hp -= ep.dmg;
            this.hero.invulnTimer = 0.85;
            window.GameAudio && window.GameAudio.playHurt();
            this.addFloatingText(this.hero.x, this.hero.y - 54, `-${ep.dmg} ❤️`, '#EF4444');
            this.spawnParticles(ep.x, ep.y, '#EF4444', 8, -70);
          }
          this.enemyProjectiles.splice(i, 1);
          continue;
        }
      }
      if (ep.x < -40) this.enemyProjectiles.splice(i, 1);
    }

    for (let i = this.monsters.length - 1; i >= 0; i--) {
      const m = this.monsters[i];
      m.x -= (dx / Math.max(0.001, dt) + m.extraSpeed) * dt;
      m.anim += dt * 6;

      if (m.type === 'mushroom') {
        m.hopTimer -= dt;
        if (m.hopTimer <= 0 && m.y >= this.groundY - 1) {
          m.vy = -340;
          m.hopTimer = 1.3 + Math.random() * 0.7;
        }
        m.vy += 1200 * dt;
        m.y += m.vy * dt;
        if (m.y > this.groundY) {
          m.y = this.groundY;
          m.vy = 0;
        }
      } else if (m.type === 'bat') {
        m.y = m.baseY + Math.sin(m.anim * 1.1) * 14;
      }

      if (m.hitFlash > 0) m.hitFlash -= dt;

      if (!m.dead && this.hero.invulnTimer <= 0) {
        if (
          this.hero.x + 14 > m.x - m.w * 0.4 &&
          this.hero.x - 12 < m.x + m.w * 0.4 &&
          this.hero.y - 2 > m.y - m.h + 4 &&
          this.hero.y - this.hero.h + 6 < m.y
        ) {
          if (this.tryAbsorbWithShield(m.x, m.y - m.h * 0.5)) {
            if (m.type !== 'hurdle') this.damageMonster(m, Math.round(this.atk * 0.8), true);
          } else {
            this.hp -= m.touchDmg;
            this.hero.invulnTimer = 0.85;
            window.GameAudio && window.GameAudio.playHurt();
            this.addFloatingText(this.hero.x, this.hero.y - 54, `-${m.touchDmg} ❤️`, '#EF4444');
            this.spawnParticles(this.hero.x, this.hero.y - 24, '#EF4444', 8, -70);
          }
          if (m.type !== 'hurdle') m.x += 26;
        }
      }

      if (m.dead || m.x < -90) {
        this.monsters.splice(i, 1);
      }
    }

    this.magnetLines = [];
    for (let i = this.pickups.length - 1; i >= 0; i--) {
      const pk = this.pickups[i];
      pk.x -= dx;
      pk.bob += dt * 5;

      const targetY = this.hero.y - 24;
      const dist = Math.hypot(pk.x - this.hero.x, pk.y - targetY);

      if (pk.kind === 'fever_chest') {
        // Auto-trigger when hero reaches the chest X or touches it (never miss by jumping over!)
        if (dist < 48 || pk.x <= this.hero.x + 12) {
          this.pickups.splice(i, 1);
          this.spawnParticles(this.hero.x + 16, this.hero.y - 28, '#FACC15', 16, -100);
          if (this.onChestQuiz) {
            this.paused = true;
            this.onChestQuiz();
          }
          continue;
        }
      } else if (this.buffs && this.buffs.hasMagnet && dist < 155) {
        const pull = 390 * dt;
        const ang = Math.atan2(targetY - pk.y, this.hero.x - pk.x);
        pk.x += Math.cos(ang) * pull;
        pk.y += Math.sin(ang) * pull;
        this.magnetLines.push({ x1: pk.x, y1: pk.y, x2: this.hero.x + 6, y2: targetY });
      }

      if (pk.kind !== 'fever_chest' && Math.hypot(pk.x - this.hero.x, pk.y - targetY) < 34) {
        if (pk.kind === 'coin') {
          this.coinsEarned += 2;
          window.GameAudio && window.GameAudio.playCoin();
          this.addFloatingText(pk.x, pk.y - 10, '+2 💰', '#D97706');
          this.spawnParticles(pk.x, pk.y, '#FACC15', 6, -60);
        } else if (pk.kind === 'apple') {
          this.hp = Math.min(this.maxHp, this.hp + 12);
          window.GameAudio && window.GameAudio.playCorrect();
          this.addFloatingText(pk.x, pk.y - 10, '+12 體力 🍎', '#16A34A');
          this.spawnParticles(pk.x, pk.y, '#22C55E', 8, -60);
        }
        this.pickups.splice(i, 1);
        continue;
      }
      if (pk.x < -40) this.pickups.splice(i, 1);
    }

    this.updateParticles(dt);

    if (this.hp <= 0) {
      this.hp = 0;
      this.finishing = true;
      this.finishDuration = 1.05;
      this.finishTimer = 1.05;
      this.addFloatingText(this.hero.x + 12, this.hero.y - 68, `🚩 ${this.meters} 米！`, '#0EA5E9');
    }

    this.emitHud();
  }

  spawnMidRunBoss(milestone) {
    let tpl;
    if (milestone <= 90) {
      tpl = { kind: 'boss_slime', name: '👑 巨型史萊姆國王', hp: 85, rewardCoins: 16, healHp: 18, atkDmg: 16, w: 72, h: 66, projColor: '#22C55E' };
    } else if (milestone <= 210) {
      tpl = { kind: 'boss_bull', name: '🐂 烈焰牛頭魔王', hp: 230, rewardCoins: 26, healHp: 22, atkDmg: 22, w: 76, h: 78, projColor: '#F97316' };
    } else if (milestone <= 350) {
      tpl = { kind: 'boss_ice', name: '🧊 寒冰巨像王', hp: 440, rewardCoins: 38, healHp: 26, atkDmg: 28, w: 78, h: 84, projColor: '#38BDF8' };
    } else if (milestone <= 520) {
      tpl = { kind: 'boss_sphinx', name: '🏺 法老獅身魔像', hp: 740, rewardCoins: 52, healHp: 30, atkDmg: 35, w: 78, h: 82, projColor: '#FACC15' };
    } else if (milestone <= 730) {
      tpl = { kind: 'boss_dragon', name: '🐉 暗影骨龍王', hp: 1150, rewardCoins: 70, healHp: 35, atkDmg: 44, w: 84, h: 80, projColor: '#A855F7' };
    } else if (milestone <= 980) {
      tpl = { kind: 'boss_mecha', name: '🤖 混沌機械魔神', hp: 1700, rewardCoins: 95, healHp: 42, atkDmg: 54, w: 86, h: 86, projColor: '#EF4444' };
    } else {
      const cycle = [
        { kind: 'boss_slime', name: '⚡ 狂暴史萊姆皇', w: 74, h: 68, projColor: '#22C55E' },
        { kind: 'boss_bull', name: '⚡ 狂暴牛頭魔神', w: 78, h: 80, projColor: '#F97316' },
        { kind: 'boss_ice', name: '⚡ 狂暴極寒冰王', w: 78, h: 84, projColor: '#38BDF8' },
        { kind: 'boss_sphinx', name: '⚡ 狂暴法老守護神', w: 78, h: 82, projColor: '#FACC15' },
        { kind: 'boss_dragon', name: '⚡ 狂暴深淵骨龍', w: 84, h: 80, projColor: '#A855F7' },
        { kind: 'boss_mecha', name: '⚡ 狂暴終極魔神', w: 86, h: 86, projColor: '#EF4444' }
      ];
      const pick = cycle[Math.floor((milestone - 980) / 200) % cycle.length];
      tpl = Object.assign({}, pick, {
        hp: Math.round(1850 + (milestone - 980) * 3.2),
        rewardCoins: 115,
        healHp: 46,
        atkDmg: 62
      });
    }

    this.activeBoss = {
      uid: 'boss-' + Date.now(),
      kind: tpl.kind,
      name: tpl.name,
      x: this.width + 65,
      holdX: Math.round(this.width * 0.74),
      y: this.groundY,
      w: tpl.w,
      h: tpl.h,
      hp: tpl.hp,
      maxHp: tpl.hp,
      rewardCoins: tpl.rewardCoins,
      healHp: tpl.healHp,
      atkDmg: tpl.atkDmg,
      projColor: tpl.projColor,
      phase: 'enter',
      duelTimer: 9.5,
      attackTimer: 1.4,
      anim: 0,
      hitFlash: 0,
      dead: false
    };

    this.bossWarningText = `⚠️ BOSS 出現：${tpl.name}！`;
    this.bossWarningTimer = 1.9;
    window.GameAudio && window.GameAudio.playBossAlert();
  }

  damageBoss(dmg) {
    const b = this.activeBoss;
    if (!b || b.dead) return;
    b.hp -= dmg;
    b.hitFlash = 0.14;
    this.addFloatingText(b.x, b.y - b.h - 10, `-${dmg}`, '#F97316');
    this.spawnParticles(b.x, b.y - b.h * 0.5, '#FACC15', 7, -60);

    if (b.hp <= 0) {
      b.dead = true;
      this.hitStopTimer = 0.13;
      this.bossesDefeated += 1;
      this.kills += 1;
      this.killsByType[b.kind] = (this.killsByType[b.kind] || 0) + 1;
      this.coinsEarned += b.rewardCoins;
      this.hp = Math.min(this.maxHp, this.hp + b.healHp);
      this.skillCharge = Math.min(100, this.skillCharge + 35);
      window.GameAudio && window.GameAudio.playNewRecord();
      this.addFloatingText(b.x - 10, b.y - b.h - 26, `🏆 擊破 BOSS！+${b.rewardCoins} 💰`, '#16A34A');
      this.spawnParticles(b.x, b.y - b.h * 0.5, '#FACC15', 24, -140);
    } else {
      window.GameAudio && window.GameAudio.playMonsterHit();
    }
  }

  updateParticles(dt) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vy += 420 * dt;
      pt.life -= dt;
      if (pt.life <= 0) this.particles.splice(i, 1);
    }
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.floatingTexts[i];
      ft.y -= 36 * dt;
      ft.life -= dt;
      if (ft.life <= 0) this.floatingTexts.splice(i, 1);
    }
  }

  spawnMonsterWave() {
    const m = this.meters;
    const x = this.width + 45;
    const uid = Math.random().toString(36).slice(2);
    const roll = Math.random();
    const scale = 1 + Math.max(0, m - 80) * 0.0028;

    if (m >= 580 && roll < 0.28) {
      const hp = Math.round(58 * scale);
      this.monsters.push({ uid, type: 'goblin', x, y: this.groundY, w: 44, h: 52, hp, maxHp: hp, extraSpeed: 18, touchDmg: 26, rewardCoins: 7, anim: 0, hitFlash: 0, dead: false });
    } else if (m >= 400 && roll < 0.34) {
      const hp = Math.round(45 * scale);
      this.monsters.push({ uid, type: 'scorpion', x, y: this.groundY, w: 42, h: 36, hp, maxHp: hp, extraSpeed: 22, touchDmg: 23, rewardCoins: 6, anim: 0, hitFlash: 0, dead: false });
    } else if (m >= 240 && roll < 0.36) {
      const hp = Math.round(32 * scale);
      this.monsters.push({ uid, type: 'penguin', x, y: this.groundY, w: 38, h: 42, hp, maxHp: hp, extraSpeed: 52, touchDmg: 20, rewardCoins: 5, anim: 0, hitFlash: 0, dead: false });
    } else if (m >= 110 && roll < 0.42) {
      const hp = Math.round(24 * scale);
      const flyY = this.groundY - (Math.random() < 0.5 ? 58 : 88);
      this.monsters.push({ uid, type: 'bat', x, y: flyY, baseY: flyY, w: 40, h: 32, hp, maxHp: hp, extraSpeed: 38, touchDmg: 17, rewardCoins: 4, anim: Math.random() * 4, hitFlash: 0, dead: false });
    } else if (m >= 45 && roll < 0.55) {
      if (Math.random() < 0.45) {
        this.monsters.push({ uid, type: 'hurdle', x, y: this.groundY, w: 30, h: 38, hp: 999, maxHp: 999, extraSpeed: 0, touchDmg: 15, rewardCoins: 0, anim: 0, hitFlash: 0, dead: false });
      } else {
        const hp = Math.round(20 * scale);
        this.monsters.push({ uid, type: 'mushroom', x, y: this.groundY, vy: 0, hopTimer: 0.7, w: 38, h: 40, hp, maxHp: hp, extraSpeed: 12, touchDmg: 15, rewardCoins: 3, anim: 0, hitFlash: 0, dead: false });
      }
    } else {
      const hp = Math.round(13 * scale);
      this.monsters.push({ uid, type: 'slime', x, y: this.groundY, w: 38, h: 34, hp, maxHp: hp, extraSpeed: 10, touchDmg: 14, rewardCoins: 2, anim: 0, hitFlash: 0, dead: false });
    }
  }

  spawnPickupArc() {
    const startX = this.width + 40;
    if (Math.random() < 0.24) {
      this.pickups.push({ kind: 'apple', x: startX, y: this.groundY - 72, bob: 0 });
    } else {
      for (let i = 0; i < 3; i++) {
        this.pickups.push({ kind: 'coin', x: startX + i * 36, y: this.groundY - (i === 1 ? 82 : 52), bob: i * 0.7 });
      }
    }
  }

  damageMonster(m, rawDmg, isWave) {
    if (m.dead || m.type === 'hurdle') return;
    let dmg = rawDmg;
    if (m.type === 'goblin' && !isWave && this.config.level === 1 && this.config.roleId === 'knight') {
      dmg = Math.max(4, Math.floor(rawDmg * 0.55));
    }
    m.hp -= dmg;
    m.hitFlash = 0.14;
    this.addFloatingText(m.x, m.y - m.h - 8, `-${dmg}`, '#F97316');
    this.spawnParticles(m.x, m.y - m.h * 0.5, '#FACC15', 5, -50);

    if (m.hp <= 0) {
      m.dead = true;
      this.kills += 1;
      this.killsByType[m.type] = (this.killsByType[m.type] || 0) + 1;
      this.coinsEarned += m.rewardCoins;
      this.skillCharge = Math.min(100, this.skillCharge + 10);
      window.GameAudio && window.GameAudio.playMonsterDefeat();
      this.addFloatingText(m.x, m.y - m.h - 24, `+${m.rewardCoins} 💰`, '#16A34A');
      this.spawnParticles(m.x, m.y - m.h * 0.5, '#FFFFFF', 6, -110);
      this.spawnParticles(m.x, m.y - m.h * 0.5, '#FACC15', 10, -80);
    } else {
      window.GameAudio && window.GameAudio.playMonsterHit();
    }
  }

  spawnParticles(x, y, color, count, baseVy) {
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 180,
        vy: baseVy + (Math.random() - 0.5) * 120,
        size: 3 + Math.random() * 4,
        color,
        life: 0.35 + Math.random() * 0.3
      });
    }
  }

  addFloatingText(x, y, text, color) {
    this.floatingTexts.push({ x, y, text, color, life: 0.9 });
  }

  emitHud() {
    this.onHudUpdate({
      meters: this.meters,
      bestMeters: Math.max(this.meters, this.config.bestMeters),
      hp: Math.max(0, Math.ceil(this.hp)),
      maxHp: this.maxHp,
      kills: this.kills,
      bossesDefeated: this.bossesDefeated,
      coinsEarned: this.coinsEarned,
      skillCharge: Math.floor(this.skillCharge),
      biomeName: this.currentBiome.name,
      isNewRecord: this.isNewRecord
    });
  }

  draw() {
    const ctx = this.ctx;
    const b = this.currentBiome;
    const w = this.width;
    const h = this.height;
    const gy = this.groundY;

    // Sky
    const sky = ctx.createLinearGradient(0, 0, 0, gy);
    sky.addColorStop(0, b.skyTop);
    sky.addColorStop(1, b.skyBottom);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, gy);

    if (this.skillFlashTimer > 0) {
      ctx.fillStyle = `rgba(250, 204, 21, ${this.skillFlashTimer * 0.35})`;
      ctx.fillRect(0, 0, w, gy);
    }

    // Biome-specific atmospheric background
    if (b.id === 'temple') {
      ctx.fillStyle = '#FEF08A';
      for (let i = 0; i < 16; i++) {
        const sx = (i * 97 + 23) % w;
        const sy = 16 + ((i * 53) % (gy - 90));
        const alpha = 0.45 + Math.sin(this.elapsed * 3 + i) * 0.35;
        ctx.globalAlpha = Math.max(0.15, alpha);
        ctx.fillRect(sx, sy, 2.5, 2.5);
      }
      ctx.globalAlpha = 1;
      // Crescent Moon
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(w - 58, 44, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = b.skyTop;
      ctx.beginPath();
      ctx.arc(w - 51, 40, 14, 0, Math.PI * 2);
      ctx.fill();
    } else if (b.id === 'lava') {
      ctx.fillStyle = '#FACC15';
      for (let i = 0; i < 10; i++) {
        const ex = (i * 89 + this.elapsed * 20) % w;
        const ey = gy - ((this.elapsed * 45 + i * 37) % (gy - 30));
        ctx.globalAlpha = 0.6;
        ctx.fillRect(ex, ey, 3, 3);
      }
      ctx.globalAlpha = 1;
    } else if (b.id === 'ice') {
      ctx.fillStyle = '#FFFFFF';
      for (let i = 0; i < 16; i++) {
        const sx = ((i * 79 - this.elapsed * 22) % w + w) % w;
        const sy = ((i * 47 + this.elapsed * 38) % (gy - 10));
        ctx.globalAlpha = 0.72;
        ctx.beginPath();
        ctx.arc(sx, sy, 2.5 + (i % 2), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    } else if (b.id === 'desert') {
      ctx.fillStyle = '#FEF08A';
      ctx.beginPath();
      ctx.arc(w - 70, 52, 20, 0, Math.PI * 2);
      ctx.fill();
    } else if (b.id === 'forest' && this.isLightTheme) {
      // Cheerful Storybook Smiling Sun
      const sunX = w - 64;
      const sunY = 46;
      const sunGlow = ctx.createRadialGradient(sunX, sunY, 12, sunX, sunY, 36);
      sunGlow.addColorStop(0, 'rgba(253, 224, 71, 0.55)');
      sunGlow.addColorStop(1, 'rgba(253, 224, 71, 0)');
      ctx.fillStyle = sunGlow;
      ctx.beginPath();
      ctx.arc(sunX, sunY, 36, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#FDE047';
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(sunX, sunY, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Cute eyes, rosy cheeks & happy smile
      ctx.fillStyle = '#78350F';
      ctx.beginPath();
      ctx.arc(sunX - 6, sunY - 2, 2, 0, Math.PI * 2);
      ctx.arc(sunX + 6, sunY - 2, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FB7185';
      ctx.beginPath();
      ctx.arc(sunX - 10, sunY + 3, 2.5, 0, Math.PI * 2);
      ctx.arc(sunX + 10, sunY + 3, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#78350F';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(sunX, sunY + 2, 6, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    }

    // 2.5D: distant small clouds lower in the sky (slower, fainter)
    if (gy > 240 && !this.lowFx) {
      ctx.save();
      ctx.globalAlpha = 0.55;
      ctx.fillStyle = b.cloud;
      for (let i = 0; i < 4; i++) {
        const cx = ((i * 260 + 120 - (this.distancePx * 0.05) % 1040) + 1040) % 1040 - 60;
        const cy = gy * 0.42 + (i % 2) * 26;
        ctx.beginPath();
        ctx.arc(cx, cy, 9, 0, Math.PI * 2);
        ctx.arc(cx + 10, cy - 4, 12, 0, Math.PI * 2);
        ctx.arc(cx + 22, cy, 8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Fluffy Cartoon Clouds (outer stroke drawn before fill so no inner circle lines appear)
    for (let i = 0; i < 4; i++) {
      const cx = ((i * 230 - (this.distancePx * 0.14) % 920) + 920) % 920 - 80;
      const cy = 38 + (i % 2) * 32;
      if (this.isLightTheme && (b.id === 'forest' || b.id === 'ice' || b.id === 'winter_exam')) {
        ctx.fillStyle = 'rgba(148, 163, 184, 0.38)';
        ctx.beginPath();
        ctx.arc(cx, cy, 19.6, 0, Math.PI * 2);
        ctx.moveTo(cx + 18 + 23.6, cy - 6);
        ctx.arc(cx + 18, cy - 6, 23.6, 0, Math.PI * 2);
        ctx.moveTo(cx + 38 + 17.6, cy);
        ctx.arc(cx + 38, cy, 17.6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = b.cloud;
      ctx.beginPath();
      ctx.arc(cx, cy, 18, 0, Math.PI * 2);
      ctx.moveTo(cx + 18 + 22, cy - 6);
      ctx.arc(cx + 18, cy - 6, 22, 0, Math.PI * 2);
      ctx.moveTo(cx + 38 + 16, cy);
      ctx.arc(cx + 38, cy, 16, 0, Math.PI * 2);
      ctx.fill();
    }

    const vergeY = gy - 16; // Back edge of the 2.5D road (hero & monsters run at gy in the middle lane)

    // 2.5D: distant misty mountains (slowest parallax layer)
    if (!this.lowFx) {
      const mtnTop = mix25(b.hillFar, b.skyBottom, 0.42);
      const mtnBase = mix25(b.hillFar, b.skyBottom, 0.68);
      const mg = ctx.createLinearGradient(0, vergeY - 120, 0, vergeY);
      mg.addColorStop(0, mtnTop);
      mg.addColorStop(1, mtnBase);
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.moveTo(0, vergeY);
      const off = this.distancePx * 0.06;
      const sc = Math.max(1, Math.min(1.7, vergeY / 240));
      for (let x = -20; x <= w + 40; x += 20) {
        const t = (x + off) * 0.011;
        const peak = (62 + Math.sin(t) * 26 + Math.sin(t * 2.3 + 1.7) * 14 + Math.abs(Math.sin(t * 0.5)) * 18) * sc;
        ctx.lineTo(x, vergeY - Math.min(vergeY - 26, peak));
      }
      ctx.lineTo(w, vergeY);
      ctx.closePath();
      ctx.fill();
    }

    // Far Hills (or Desert Pyramids)
    {
      const fg = ctx.createLinearGradient(0, vergeY - 70, 0, vergeY);
      fg.addColorStop(0, mix25(b.hillFar, '#FFFFFF', 0.16));
      fg.addColorStop(1, b.hillFar);
      ctx.fillStyle = fg;
    }
    if (b.id === 'desert') {
      for (let i = 0; i < 3; i++) {
        const px = ((i * 310 - (this.distancePx * 0.18) % 930) + 930) % 930 - 120;
        const ph = 58 + (i % 2) * 26;
        ctx.beginPath();
        ctx.moveTo(px, vergeY);
        ctx.lineTo(px + ph, vergeY - ph);
        ctx.lineTo(px + ph * 2, vergeY);
        ctx.closePath();
        ctx.fill();
      }
    } else {
      ctx.beginPath();
      ctx.moveTo(0, vergeY);
      for (let x = 0; x <= w + 40; x += 40) {
        ctx.lineTo(x, vergeY - (44 + Math.sin((x + this.distancePx * 0.2) * 0.012) * 20));
      }
      ctx.lineTo(w, vergeY);
      ctx.closePath();
      ctx.fill();
    }

    // 2.5D: soft horizon haze pushes far layers back
    if (!this.lowFx) {
      const hz = ctx.createLinearGradient(0, vergeY - 64, 0, vergeY);
      hz.addColorStop(0, rgba25(b.skyBottom, 0));
      hz.addColorStop(1, rgba25(b.skyBottom, this.isLightTheme ? 0.42 : 0.26));
      ctx.fillStyle = hz;
      ctx.fillRect(0, vergeY - 64, w, 64);
    }

    // Near Hills + Biome silhouettes
    {
      const ng = ctx.createLinearGradient(0, vergeY - 36, 0, vergeY);
      ng.addColorStop(0, mix25(b.hillNear, '#FFFFFF', 0.14));
      ng.addColorStop(1, mix25(b.hillNear, '#000000', 0.1));
      ctx.fillStyle = ng;
    }
    ctx.beginPath();
    ctx.moveTo(0, vergeY);
    for (let x = 0; x <= w + 40; x += 30) {
      ctx.lineTo(x, vergeY - (22 + Math.cos((x + this.distancePx * 0.42) * 0.02) * 12));
    }
    ctx.lineTo(w, vergeY);
    ctx.closePath();
    ctx.fill();

    // Gently drifting snowflakes across the sky in Exam Theme
    if (this.config && this.config.examTheme) {
      ctx.save();
      for (let i = 0; i < 20; i++) {
        const speed = 18 + (i % 5) * 9;
        const sx = ((i * 53 - this.elapsed * (16 + (i % 4) * 7) + Math.sin(this.elapsed * 1.4 + i) * 14) % (w + 40) + (w + 40)) % (w + 40) - 20;
        const sy = ((i * 29 + this.elapsed * speed) % (vergeY - 4));
        const r = i % 3 === 0 ? 3.1 : 2.1;
        ctx.fillStyle = i % 4 === 0 ? 'rgba(255,255,255,0.92)' : 'rgba(224,242,254,0.82)';
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 2.5D Ground: perspective road top + lit lip + shaded soil face
    {
      const back = vergeY;           // far edge of the road surface (gy - 16)
      const front = gy + 22;         // near edge of the road surface (hero feet at gy sit in mid-lane)
      const cx = w * 0.5;            // vanishing point x
      const depthK = 0.74;           // far edge scrolls at 74% of the near edge

      // Top surface: lighter/hazier far away, richer up close
      const top = ctx.createLinearGradient(0, back, 0, front);
      top.addColorStop(0, mix25(b.groundTop, b.skyBottom, 0.36));
      top.addColorStop(1, b.groundTop);
      ctx.fillStyle = top;
      ctx.fillRect(0, back, w, front - back);

      // Back verge curb line
      ctx.fillStyle = mix25(b.groundTop, '#000000', 0.22);
      ctx.fillRect(0, back - 2, w, 2);

      // Perspective tile seams converge toward the vanishing point
      const span = 84;
      const off = this.distancePx % span;
      ctx.strokeStyle = mix25(b.groundTop, '#000000', 0.14);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (let xf = -off - span * 2; xf < w + span * 2; xf += span) {
        const xb = cx + (xf - cx) * depthK;
        ctx.moveTo(xb, back);
        ctx.lineTo(xf, front);
      }
      ctx.stroke();

      // Centre lane dashes (drawn in perspective along the middle of the road)
      ctx.fillStyle = b.roadLine;
      const dSpan = 64;
      const dOff = this.distancePx % dSpan;
      const yA = gy + 3, yB = gy + 8;
      const kA = depthK + (1 - depthK) * ((yA - back) / (front - back));
      const kB = depthK + (1 - depthK) * ((yB - back) / (front - back));
      for (let xf = -dOff - dSpan; xf < w + dSpan; xf += dSpan) {
        const a0 = cx + (xf - cx) * kA, a1 = cx + (xf + 28 - cx) * kA;
        const b0 = cx + (xf - cx) * kB, b1 = cx + (xf + 28 - cx) * kB;
        ctx.beginPath();
        ctx.moveTo(a0, yA);
        ctx.lineTo(a1, yA);
        ctx.lineTo(b1, yB);
        ctx.lineTo(b0, yB);
        ctx.closePath();
        ctx.fill();
      }

      // Lit front lip
      ctx.fillStyle = mix25(b.groundTop, '#FFFFFF', 0.3);
      ctx.fillRect(0, front, w, 4);

      // Front soil face, darker toward the bottom
      const face = ctx.createLinearGradient(0, front + 4, 0, h);
      face.addColorStop(0, mix25(b.groundBody, '#000000', 0.05));
      face.addColorStop(1, mix25(b.groundBody, '#000000', 0.32));
      ctx.fillStyle = face;
      ctx.fillRect(0, front + 4, w, h - front - 4);
      // Overhang shadow right under the lip
      ctx.fillStyle = 'rgba(15, 23, 42, 0.18)';
      ctx.fillRect(0, front + 4, w, 4);

      // Pebbles in the soil face (scroll with the road front)
      const pSpan = 120;
      const pOff = this.distancePx % pSpan;
      ctx.fillStyle = mix25(b.groundBody, '#FFFFFF', 0.18);
      for (let x = -pOff; x < w + pSpan; x += pSpan) {
        ctx.beginPath();
        ctx.ellipse(x + 18, front + 18, 6, 3, 0, 0, Math.PI * 2);
        ctx.moveTo(x + 78, front + 30);
        ctx.ellipse(x + 74, front + 30, 4, 2.2, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Roadside trees / pines planted along the back verge of the 2.5D road
    if (b.id === 'forest') {
      for (let i = 0; i < 5; i++) {
        const tx = ((i * 190 - (this.distancePx * 0.46) % 950) + 950) % 950 - 45;
        const treeH = i % 2 === 0 ? 46 : 38;
        const base = vergeY + 3;
        // Soft contact shadow on the back road verge
        ctx.fillStyle = 'rgba(15, 23, 42, 0.18)';
        ctx.beginPath();
        ctx.ellipse(tx + 3, base + 1, 15, 3.4, 0, 0, Math.PI * 2);
        ctx.fill();
        // Trunk
        ctx.fillStyle = '#92400E';
        ctx.strokeStyle = '#451A03';
        ctx.lineWidth = 1.6;
        ctx.fillRect(tx - 4, base - treeH * 0.48, 8, treeH * 0.48);
        ctx.strokeRect(tx - 4, base - treeH * 0.48, 8, treeH * 0.48);
        // Outer outline circle pass first (no inner crossing lines!)
        ctx.fillStyle = '#15803D';
        ctx.beginPath();
        ctx.arc(tx - 7, base - treeH * 0.56, 14, 0, Math.PI * 2);
        ctx.moveTo(tx + 7 + 14, base - treeH * 0.56);
        ctx.arc(tx + 7, base - treeH * 0.56, 14, 0, Math.PI * 2);
        ctx.moveTo(tx + 15, base - treeH * 0.78);
        ctx.arc(tx, base - treeH * 0.78, 15, 0, Math.PI * 2);
        ctx.fill();
        // Solid canopy fill pass
        ctx.fillStyle = i % 2 === 0 ? '#22C55E' : '#4ADE80';
        ctx.beginPath();
        ctx.arc(tx - 7, base - treeH * 0.56, 12, 0, Math.PI * 2);
        ctx.moveTo(tx + 7 + 12, base - treeH * 0.56);
        ctx.arc(tx + 7, base - treeH * 0.56, 12, 0, Math.PI * 2);
        ctx.moveTo(tx + 13, base - treeH * 0.78);
        ctx.arc(tx, base - treeH * 0.78, 13, 0, Math.PI * 2);
        ctx.fill();
        // 2.5D light highlight (sun from upper-left)
        ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
        ctx.beginPath();
        ctx.arc(tx - 4, base - treeH * 0.84, 6, 0, Math.PI * 2);
        ctx.moveTo(tx - 10 + 4.5, base - treeH * 0.62);
        ctx.arc(tx - 10, base - treeH * 0.62, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (b.id === 'winter_exam') {
      for (let i = 0; i < 6; i++) {
        const tx = ((i * 165 - (this.distancePx * 0.44) % 990) + 990) % 990 - 40;
        const treeH = i % 2 === 0 ? 48 : 38;
        const base = vergeY + 3;
        ctx.fillStyle = 'rgba(15, 23, 42, 0.16)';
        ctx.beginPath();
        ctx.ellipse(tx + 3, base + 1, 14, 3.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#0369A1';
        ctx.fillRect(tx - 3, base - 11, 6, 11);
        ctx.fillStyle = i % 2 === 0 ? '#0284C7' : '#0EA5E9';
        ctx.strokeStyle = '#0C4A6E';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(tx, base - treeH);
        ctx.lineTo(tx - 16, base - 9);
        ctx.lineTo(tx + 16, base - 9);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#F0F9FF';
        ctx.beginPath();
        ctx.moveTo(tx, base - treeH);
        ctx.lineTo(tx - 8, base - treeH + 15);
        ctx.lineTo(tx, base - treeH + 11);
        ctx.lineTo(tx + 8, base - treeH + 15);
        ctx.closePath();
        ctx.fill();
      }
    }

    // 50m Signposts (planted on the back verge)
    const startMeter = Math.max(50, Math.floor((this.distancePx - 120) / (50 * this.pxPerMeter)) * 50);
    const endMeter = this.meters + Math.ceil(w / this.pxPerMeter) + 20;
    for (let m = startMeter; m <= endMeter; m += 50) {
      if (m <= 0) continue;
      const sx = this.hero.x + (m * this.pxPerMeter - this.distancePx);
      if (sx > -50 && sx < w + 50) {
        ctx.fillStyle = 'rgba(15, 23, 42, 0.18)';
        ctx.beginPath();
        ctx.ellipse(sx + 2, vergeY + 4, 10, 2.6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#78350F';
        ctx.fillRect(sx - 3, vergeY - 38, 6, 42);
        ctx.fillStyle = b.signBg;
        ctx.strokeStyle = b.signBorder;
        ctx.lineWidth = 2;
        ctx.fillRect(sx - 24, vergeY - 58, 48, 22);
        ctx.strokeRect(sx - 24, vergeY - 58, 48, 22);
        ctx.fillStyle = b.signText;
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`${m}m`, sx, vergeY - 43);
      }
    }

    // Best Record Flag
    if (this.config.bestMeters > 5) {
      const fx = this.hero.x + (this.config.bestMeters * this.pxPerMeter - this.distancePx);
      if (fx > -60 && fx < w + 60) {
        ctx.fillStyle = '#B45309';
        ctx.fillRect(fx - 2, gy - 78, 4, 78);
        ctx.fillStyle = '#F59E0B';
        ctx.beginPath();
        ctx.moveTo(fx + 2, gy - 78);
        ctx.lineTo(fx + 46, gy - 64);
        ctx.lineTo(fx + 2, gy - 50);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = b.textColor;
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`🚩 紀錄 ${this.config.bestMeters}m`, fx + 12, gy - 84);
      }
    }

    // Magnet stream lines
    if (this.magnetLines && this.magnetLines.length > 0) {
      ctx.save();
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.72)';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 4]);
      for (const ml of this.magnetLines) {
        ctx.beginPath();
        ctx.moveTo(ml.x1, ml.y1);
        ctx.lineTo(ml.x2, ml.y2);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Pickups (Coin, Apple, and Golden Fever Chest)
    for (const pk of this.pickups) {
      const py = pk.y + Math.sin(pk.bob) * 4;
      if (window.HeroSprites && window.HeroSprites.drawGroundShadow) {
        const lift = Math.max(0, gy - (py + (pk.kind === 'fever_chest' ? 14 : 10)));
        window.HeroSprites.drawGroundShadow(ctx, pk.x, gy, pk.kind === 'fever_chest' ? 20 : 10, lift);
      }
      if (pk.kind === 'fever_chest') {
        ctx.save();
        // Glowing golden halo
        const pulse = 24 + Math.sin(this.elapsed * 7) * 4;
        ctx.fillStyle = 'rgba(250, 204, 21, 0.34)';
        ctx.beginPath();
        ctx.arc(pk.x, py + 4, pulse, 0, Math.PI * 2);
        ctx.fill();
        // 2.5D side face of the chest (right side, in shade)
        ctx.fillStyle = '#92400E';
        ctx.strokeStyle = '#78350F';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(pk.x + 16, py - 8);
        ctx.lineTo(pk.x + 22, py - 13);
        ctx.lineTo(pk.x + 22, py + 9);
        ctx.lineTo(pk.x + 16, py + 14);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Treasure chest box
        ctx.fillStyle = '#D97706';
        ctx.strokeStyle = '#78350F';
        ctx.lineWidth = 2.2;
        ctx.fillRect(pk.x - 16, py - 8, 32, 22);
        ctx.strokeRect(pk.x - 16, py - 8, 32, 22);
        // Lid & gold trim
        ctx.fillStyle = '#FACC15';
        ctx.fillRect(pk.x - 17, py - 12, 34, 7);
        ctx.strokeRect(pk.x - 17, py - 12, 34, 7);
        ctx.fillRect(pk.x - 4, py - 5, 8, 9);
        ctx.fillStyle = '#92400E';
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('🎁 必殺寶箱', pk.x, py - 18);
        ctx.restore();
      } else if (pk.kind === 'coin') {
        ctx.fillStyle = '#FACC15';
        ctx.strokeStyle = '#B45309';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(pk.x, py, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#92400E';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('$', pk.x, py + 4);
      } else {
        ctx.fillStyle = '#EF4444';
        ctx.beginPath();
        ctx.arc(pk.x, py, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#16A34A';
        ctx.fillRect(pk.x - 2, py - 15, 4, 6);
      }
    }

    // Monsters & Boss via HeroSprites
    for (const m of this.monsters) {
      window.HeroSprites.drawMonsterCanvas(ctx, m, gy, this.elapsed);
    }

    if (this.activeBoss) {
      window.HeroSprites.drawBossCanvas(ctx, this.activeBoss, gy, this.elapsed);
      this.drawBossHudBar(ctx, this.activeBoss);
    }

    // Boss Enemy Projectiles
    for (const ep of this.enemyProjectiles) {
      ctx.fillStyle = ep.color;
      ctx.beginPath();
      ctx.arc(ep.x, ep.y, ep.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FEF08A';
      ctx.beginPath();
      ctx.arc(ep.x, ep.y, ep.r * 0.5, 0, Math.PI * 2);
      ctx.fill();
    }

    for (const pr of this.projectiles) {
      this.drawProjectile(ctx, pr);
    }

    // Heaven Pillar Golden Blast Beams (when Golden Chest 10s Blitz is answered right!)
    if (this.heavenBlastTimer > 0) {
      ctx.save();
      const alpha = Math.min(0.85, this.heavenBlastTimer * 1.2);
      for (let i = 0; i < 4; i++) {
        const bx = this.hero.x + 85 + i * 115;
        ctx.fillStyle = i % 2 === 0 ? `rgba(250, 204, 21, ${alpha})` : `rgba(56, 189, 248, ${alpha})`;
        ctx.fillRect(bx - 18, 0, 36, gy);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.fillRect(bx - 7, 0, 14, gy);
      }
      ctx.restore();
    }

    // Resonance / Fever Dash rainbow speed ribbons behind hero
    if (this.dashBoostTimer > 0) {
      ctx.save();
      const colors = ['#FACC15', '#38BDF8', '#4ADE80'];
      colors.forEach((c, idx) => {
        ctx.strokeStyle = c;
        ctx.globalAlpha = 0.65;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(this.hero.x - 10, this.hero.y - 36 + idx * 10);
        ctx.lineTo(this.hero.x - 58 - idx * 8, this.hero.y - 36 + idx * 10);
        ctx.stroke();
      });
      ctx.restore();
    }

    window.HeroSprites.drawHeroCanvas(ctx, this.hero, this.config, gy, this.elapsed);

    // 🛡️ Math Aegis Shield Bubble around Hero
    if ((this.shieldCharges || 0) > 0) {
      ctx.save();
      const cx = this.hero.x + 2;
      const cy = this.hero.y - 26;
      ctx.strokeStyle = this.config.examTheme ? '#38BDF8' : '#FACC15';
      ctx.fillStyle = this.config.examTheme ? 'rgba(56, 189, 248, 0.16)' : 'rgba(250, 204, 21, 0.16)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(cx, cy, 31 + Math.sin(this.elapsed * 5) * 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      if (this.shieldCharges > 1) {
        ctx.fillStyle = '#0284C7';
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`🛡️×${this.shieldCharges}`, cx, cy - 35);
      }
      ctx.restore();
    }

    if (this.finishing) {
      const fx = this.hero.x + 24;
      ctx.fillStyle = '#92400E';
      ctx.fillRect(fx, gy - 72, 4, 72);
      ctx.fillStyle = '#0EA5E9';
      ctx.beginPath();
      ctx.moveTo(fx + 4, gy - 72);
      ctx.lineTo(fx + 52, gy - 58);
      ctx.lineTo(fx + 4, gy - 44);
      ctx.closePath();
      ctx.fill();
    }

    // 2.5D foreground parallax strip (biome-aware: snow/ice crystals in winter, dunes in desert, rocks in lava, grass in forest)
    if (!this.lowFx) {
      const fSpan = 52;
      const fOff = (this.distancePx * 1.3) % fSpan;
      if (b.id === 'winter_exam' || b.id === 'ice') {
        ctx.save();
        // Soft snow puffs along the front edge
        ctx.fillStyle = 'rgba(240, 249, 255, 0.78)';
        ctx.beginPath();
        for (let x = -fOff - fSpan; x < w + fSpan; x += fSpan) {
          ctx.moveTo(x + 18, h + 2);
          ctx.arc(x + 6, h + 2, 12, Math.PI, 0);
          ctx.moveTo(x + 40, h + 2);
          ctx.arc(x + 31, h + 2, 9, Math.PI, 0);
        }
        ctx.fill();
        // Translucent ice crystal shards
        ctx.fillStyle = 'rgba(186, 230, 253, 0.72)';
        ctx.beginPath();
        for (let x = -fOff - fSpan; x < w + fSpan; x += fSpan) {
          const tall = ((Math.floor((x + this.distancePx * 1.3) / fSpan) % 3) + 3) % 3;
          const hT = 9 + tall * 3.5;
          ctx.moveTo(x + 16, h);
          ctx.lineTo(x + 20, h - hT);
          ctx.lineTo(x + 24, h);
        }
        ctx.fill();
        ctx.restore();
      } else if (b.id === 'desert') {
        ctx.fillStyle = mix25(b.groundTop, '#78350F', 0.36);
        ctx.beginPath();
        for (let x = -fOff - fSpan; x < w + fSpan; x += fSpan) {
          ctx.moveTo(x - 6, h);
          ctx.quadraticCurveTo(x + 16, h - 11, x + 38, h);
        }
        ctx.fill();
      } else if (b.id === 'lava') {
        ctx.fillStyle = '#1C1917';
        ctx.beginPath();
        for (let x = -fOff - fSpan; x < w + fSpan; x += fSpan) {
          ctx.moveTo(x, h);
          ctx.lineTo(x + 7, h - 11);
          ctx.lineTo(x + 15, h);
        }
        ctx.fill();
      } else if (b.id === 'temple') {
        ctx.fillStyle = 'rgba(56, 189, 248, 0.32)';
        ctx.beginPath();
        for (let x = -fOff - fSpan; x < w + fSpan; x += fSpan) {
          ctx.moveTo(x + 8, h);
          ctx.lineTo(x + 12, h - 10);
          ctx.lineTo(x + 16, h);
        }
        ctx.fill();
      } else {
        ctx.fillStyle = mix25(b.groundTop, '#000000', 0.28);
        ctx.beginPath();
        for (let x = -fOff - fSpan; x < w + fSpan; x += fSpan) {
          const tall = ((Math.floor((x + this.distancePx * 1.3) / fSpan) % 3) + 3) % 3;
          const hT = 10 + tall * 4;
          ctx.moveTo(x, h);
          ctx.quadraticCurveTo(x + 2, h - hT * 0.6, x - 3, h - hT);
          ctx.quadraticCurveTo(x + 5, h - hT * 0.55, x + 6, h);
          ctx.moveTo(x + 8, h);
          ctx.quadraticCurveTo(x + 11, h - hT * 0.5, x + 15, h - hT * 0.8);
          ctx.quadraticCurveTo(x + 12, h - hT * 0.35, x + 13, h);
        }
        ctx.fill();
      }
    }

    // (2.5D vignette is drawn by CSS on .canvas-frame::after — cheaper than per-frame canvas fills)

    for (const pt of this.particles) {
      ctx.fillStyle = pt.color;
      ctx.globalAlpha = Math.max(0, pt.life * 2);
      ctx.fillRect(pt.x, pt.y, pt.size, pt.size);
    }
    ctx.globalAlpha = 1;

    ctx.textAlign = 'center';
    ctx.font = 'bold 13px sans-serif';
    for (const ft of this.floatingTexts) {
      ctx.globalAlpha = Math.min(1, ft.life * 1.5);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
    }
    ctx.globalAlpha = 1;

    const drawHudBannerPill = (text, topY, bgFill, borderStroke, textFill, basePx) => {
      if (!text) return;
      ctx.save();
      const maxBoxW = Math.max(160, w - 16);
      let fontPx = basePx;
      ctx.font = `bold ${fontPx}px sans-serif`;
      let tw = ctx.measureText(text).width;
      if (tw + 26 > maxBoxW && tw > 0) {
        fontPx = Math.max(10.5, Math.floor((basePx * (maxBoxW - 26) / tw) * 2) / 2);
        ctx.font = `bold ${fontPx}px sans-serif`;
        tw = ctx.measureText(text).width;
      }
      const bw = Math.min(maxBoxW, Math.ceil(tw + 26));
      const bh = 30;
      const bx = (w - bw) / 2;
      const r = 15;
      ctx.fillStyle = bgFill;
      ctx.strokeStyle = borderStroke;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(bx + r, topY);
      ctx.lineTo(bx + bw - r, topY);
      ctx.quadraticCurveTo(bx + bw, topY, bx + bw, topY + r);
      ctx.quadraticCurveTo(bx + bw, topY + bh, bx + bw - r, topY + bh);
      ctx.lineTo(bx + r, topY + bh);
      ctx.quadraticCurveTo(bx, topY + bh, bx, topY + r);
      ctx.quadraticCurveTo(bx, topY, bx + r, topY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = textFill;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, w / 2, topY + bh / 2 + 0.5, bw - 18);
      ctx.restore();
    };

    if (this.bossWarningTimer > 0) {
      drawHudBannerPill(this.bossWarningText, 50, 'rgba(220, 38, 38, 0.92)', 'rgba(254, 202, 202, 0.85)', '#FFFFFF', 14);
    } else if (this.biomeBannerTimer > 0) {
      drawHudBannerPill(this.biomeBannerText, 14, 'rgba(15, 23, 42, 0.84)', 'rgba(250, 204, 21, 0.65)', '#FDE047', 13);
    }
  }

  drawProjectile(ctx, pr) {
    ctx.save();
    if (pr.tier === 'dragon') {
      ctx.fillStyle = '#F97316';
      ctx.beginPath();
      ctx.arc(pr.x, pr.y, pr.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FEF08A';
      ctx.beginPath();
      ctx.arc(pr.x + 2, pr.y, pr.radius * 0.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (pr.tier === 'arrow') {
      ctx.strokeStyle = pr.color;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(pr.x - 14, pr.y);
      ctx.lineTo(pr.x + 12, pr.y);
      ctx.stroke();
      ctx.fillStyle = '#FEF08A';
      ctx.beginPath();
      ctx.moveTo(pr.x + 16, pr.y);
      ctx.lineTo(pr.x + 6, pr.y - 6);
      ctx.lineTo(pr.x + 6, pr.y + 6);
      ctx.closePath();
      ctx.fill();
    } else if (pr.tier === 'star') {
      ctx.fillStyle = pr.color;
      ctx.beginPath();
      ctx.arc(pr.x, pr.y, pr.radius * 0.72, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FEF08A';
      ctx.beginPath();
      ctx.arc(pr.x, pr.y, pr.radius * 0.36, 0, Math.PI * 2);
      ctx.fill();
    } else if (pr.tier === 'laser' || pr.tier === 'mega_laser') {
      const hBeam = pr.tier === 'mega_laser' ? 18 : 8;
      ctx.fillStyle = pr.color;
      ctx.fillRect(pr.x - 24, pr.y - hBeam / 2, 48, hBeam);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(pr.x - 20, pr.y - hBeam / 4, 40, hBeam / 2);
    } else if (pr.tier === 'shuriken') {
      ctx.translate(pr.x, pr.y);
      ctx.rotate(this.elapsed * 22);
      ctx.fillStyle = pr.color;
      ctx.fillRect(-pr.radius * 0.8, -3, pr.radius * 1.6, 6);
      ctx.fillRect(-3, -pr.radius * 0.8, 6, pr.radius * 1.6);
    } else if (pr.tier === 'chi') {
      ctx.fillStyle = pr.color;
      ctx.beginPath();
      ctx.arc(pr.x, pr.y, pr.radius * 0.75, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FEF08A';
      ctx.lineWidth = 3;
      ctx.stroke();
    } else {
      ctx.strokeStyle = pr.color;
      ctx.lineWidth = pr.tier === 'thunder' ? 6 : 5;
      ctx.beginPath();
      ctx.arc(pr.x - 8, pr.y, pr.radius, -Math.PI * 0.42, Math.PI * 0.42);
      ctx.stroke();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(pr.x - 6, pr.y, pr.radius - 3, -Math.PI * 0.36, Math.PI * 0.36);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawBossHudBar(ctx, b) {
    const w = this.width;
    const barW = Math.min(w - 32, 340);
    const bx = (w - barW) / 2;
    const by = 12;

    ctx.save();
    ctx.fillStyle = 'rgba(15, 23, 42, 0.82)';
    ctx.fillRect(bx - 6, by - 4, barW + 12, 32);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 12px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`👹 ${b.name}`, bx, by + 10);
    ctx.textAlign = 'right';
    ctx.fillText(`HP ${Math.max(0, b.hp)}/${b.maxHp}`, bx + barW, by + 10);

    ctx.fillStyle = '#334155';
    ctx.fillRect(bx, by + 15, barW, 8);
    ctx.fillStyle = '#EF4444';
    ctx.fillRect(bx, by + 15, barW * Math.max(0, b.hp / b.maxHp), 8);
    ctx.restore();
  }
};
