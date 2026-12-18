/**
 * P6CombatArena: Bright 3D Daylight Anime Sky-Bridge Action Engine
 * Features 6 Bright 3D Architectural Biomes, Smooth Start Ease-In & End Deceleration,
 * 1v1 15s Instant-Return Nemesis Duels, 3-Hit Combo Slash, and Bullet-Time Parry.
 */
window.P6CombatArena = class P6CombatArena {
  constructor(canvas, callbacks = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.onHudUpdate = callbacks.onHudUpdate || (() => {});
    this.onRunEnd = callbacks.onRunEnd || (() => {});

    this.rafId = null;
    this.running = false;
    this.finishing = false;
    this.finishTimer = 0;
    this.finishDuration = 1.15;

    this.width = 760;
    this.height = 340;
    this.groundY = 265;
    this.pxPerMeter = 42;

    this._onResize = () => this.resize();
    this._onPointerDown = (e) => this.handleCanvasTap(e);
    window.addEventListener('resize', this._onResize);
    this.canvas.addEventListener('pointerdown', this._onPointerDown);
    this.resize();
  }

  getBiome(meters) {
    if (meters >= 920) {
      return {
        id: 'astral',
        name: '🌟 星穹金暉狀元聖域',
        skyTop: '#2563EB',
        skyMid: '#BAE6FD',
        skyBottom: '#FEF3C7',
        waterColor: '#0284C7',
        bldgFront: '#FFFBEB',
        bldgSide: '#B45309',
        deckTop: '#FEF9C3',
        deckFront: '#78350F',
        railColor: '#FCD34D',
        trimColor: '#D97706'
      };
    }
    if (meters >= 680) {
      return {
        id: 'chrono',
        name: '🕰️ 雲端時空圖書聖殿',
        skyTop: '#3B82F6',
        skyMid: '#DBEAFE',
        skyBottom: '#F8FAFC',
        waterColor: '#2563EB',
        bldgFront: '#FEF9C3',
        bldgSide: '#1D4ED8',
        deckTop: '#F1F5F9',
        deckFront: '#1E3A8A',
        railColor: '#93C5FD',
        trimColor: '#2563EB'
      };
    }
    if (meters >= 480) {
      return {
        id: 'magma',
        name: '🌅 破曉赤陽熔鍛天台',
        skyTop: '#F97316',
        skyMid: '#FDE68A',
        skyBottom: '#FFFBEB',
        waterColor: '#EA580C',
        bldgFront: '#FFEDD5',
        bldgSide: '#9A3412',
        deckTop: '#FEF3C7',
        deckFront: '#7C2D12',
        railColor: '#FDBA74',
        trimColor: '#EA580C'
      };
    }
    if (meters >= 300) {
      return {
        id: 'abyss',
        name: '🌊 碧海跨海軌道大橋',
        skyTop: '#0284C7',
        skyMid: '#BAE6FD',
        skyBottom: '#E0F2FE',
        waterColor: '#0369A1',
        bldgFront: '#F1F5F9',
        bldgSide: '#0369A1',
        deckTop: '#F8FAFC',
        deckFront: '#0C4A6E',
        railColor: '#7DD3FC',
        trimColor: '#0284C7'
      };
    }
    if (meters >= 140) {
      return {
        id: 'matrix',
        name: '💠 晴空量子科學穹頂',
        skyTop: '#06B6D4',
        skyMid: '#CFFAFE',
        skyBottom: '#F0FDFA',
        waterColor: '#0D9488',
        bldgFront: '#CCFBF1',
        bldgSide: '#0F766E',
        deckTop: '#E2E8F0',
        deckFront: '#115E59',
        railColor: '#5EEAD4',
        trimColor: '#0D9488'
      };
    }
    return {
      id: 'neon',
      name: '🏙️ 晴空維港學園天橋',
      skyTop: '#38BDF8',
      skyMid: '#BAE6FD',
      skyBottom: '#F0F9FF',
      waterColor: '#0284C7',
      bldgFront: '#E0F2FE',
      bldgSide: '#64748B',
      deckTop: '#E2E8F0',
      deckFront: '#475569',
      railColor: '#94A3B8',
      trimColor: '#0284C7'
    };
  }

  resize() {
    const rect = this.canvas.parentElement ? this.canvas.parentElement.getBoundingClientRect() : null;
    const targetW = rect && rect.width > 200 ? Math.min(960, Math.floor(rect.width)) : 360;
    const targetH = targetW < 540 ? 270 : 340;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.width = targetW;
    this.height = targetH;
    this.groundY = Math.round(targetH * 0.78);
    this.canvas.width = Math.round(targetW * dpr);
    this.canvas.height = Math.round(targetH * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (!this.running && this.config) {
      this.draw();
    }
  }

  handleCanvasTap(e) {
    if (!this.running || this.finishing) return;
    if (e.target && e.target !== this.canvas) return;
    const rect = this.canvas.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    if (relX < 0.42) this.jump();
    else this.attack();
  }

  startRun(config) {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this.config = { ...config };
    this.running = true;
    this.finishing = false;
    this.finishDuration = 1.15;
    this.finishTimer = 0;

    this.elapsed = 0;
    this.slowMoTimer = 0;
    this.screenFlash = 0;
    this.flashColor = '#38BDF8';
    this.cutInTimer = 0;
    this.cutInDuration = 0.85;
    this.cutInSkill = '';
    this.introBannerTimer = 1.8;

    this.meters = config.startMeter || 0;
    this.distanceMoved = 0;
    this.baseSpeed = (config.speed || 200) + Math.min(28, (config.overdriveTier || 1) * 7);
    this.maxHp = config.maxHp || 110;
    this.hp = config.isNemesisRun ? Math.max(55, Math.round(this.maxHp * 0.7)) : this.maxHp;
    this.healBudget = Math.round(this.maxHp * 0.45);
    this.atk = config.atk || 16;
    this.overdriveTier = config.overdriveTier || 1;
    this.critMult = config.critMult || 1.0;

    this.kills = 0;
    this.killsByType = {};
    this.bossesDefeated = 0;
    this.parries = 0;
    this.coins = 0;
    this.comboHits = 0;
    this.comboResetTimer = 0;
    this.ultPct = 50;
    this.nemesisSpawned = false;
    this.nemesisDefeated = false;
    this.nemesisTimeLeft = config.isNemesisRun ? 15.0 : 0;

    this.hero = {
      x: Math.max(76, Math.round(this.width * 0.16)),
      y: this.groundY,
      vy: 0,
      jumpsUsed: 0,
      grounded: true,
      slashTimer: 0,
      slashCooldown: 0,
      comboStage: 0,
      comboWindow: 0,
      dashTimer: 0,
      dashCooldown: 0,
      parryTriggered: false,
      hurtTimer: 0
    };

    this.entities = [];
    this.projectiles = [];
    this.enemyBolts = [];
    this.particles = [];
    this.popups = [];
    this.spawnTimer = config.isNemesisRun ? 0.65 : 1.45;
    this.coinTimer = 0.85;
    this.nextBossMeter = (config.startMeter || 0) + 120;
    this.bossActive = false;

    this.resize();
    this.emitHud(true);

    let lastTs = performance.now();
    const tick = (now) => {
      if (!this.running) return;
      const rawDt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      this.update(rawDt);
      this.draw();
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  destroy() {
    this.running = false;
    if (this.rafId) cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this._onResize);
    this.canvas.removeEventListener('pointerdown', this._onPointerDown);
  }

  beginFinish(duration = 1.15, popupText = '', popupColor = '#0284C7') {
    if (this.finishing || !this.running) return;
    this.finishing = true;
    this.finishDuration = duration;
    this.finishTimer = duration;
    this.slowMoTimer = 0;
    if (popupText) {
      this.addPopup(this.hero.x + 28, this.hero.y - 88, popupText, popupColor);
    }
    this.emitHud(true);
  }

  jump() {
    if (!this.running || this.finishing) return;
    if (this.hero.jumpsUsed < 2) {
      this.hero.vy = this.hero.jumpsUsed === 0 ? -570 : -515;
      this.hero.grounded = false;
      this.hero.jumpsUsed += 1;
      if (window.GameAudio) window.GameAudio.playJump();
      this.spawnBurst(this.hero.x, this.hero.y - 6, '#38BDF8', 7);
    }
  }

  healHero(amount) {
    if (this.finishing || !this.running || amount <= 0 || this.healBudget <= 0 || this.hp >= this.maxHp) return 0;
    const allowed = Math.min(amount, this.healBudget, this.maxHp - this.hp);
    if (allowed <= 0) return 0;
    this.hp = Math.min(this.maxHp, this.hp + allowed);
    this.healBudget = Math.max(0, this.healBudget - allowed);
    return Math.round(allowed);
  }

  endSortieEarly() {
    this.beginFinish(1.05, '🏳️ 戰術撤退 · 減速結算！', '#0284C7');
  }

  attack() {
    if (!this.running || this.finishing) return;
    if (this.hero.slashCooldown > 0) return;
    this.hero.slashCooldown = 0.22;
    this.hero.comboStage = this.hero.comboWindow > 0 ? (this.hero.comboStage % 3) + 1 : 1;
    this.hero.comboWindow = 0.85;
    this.hero.slashTimer = 0.22;

    if (window.GameAudio) window.GameAudio.playSlash(this.overdriveTier);

    const meleeReach = 115 + this.overdriveTier * 10;
    const meleeDmg = Math.round(this.atk * this.critMult * (this.hero.comboStage === 3 ? 1.45 : 1));
    let hitSomething = false;

    for (const e of this.entities) {
      if (e.dead || e.kind === 'coin') continue;
      if (e.x >= this.hero.x - 24 && e.x <= this.hero.x + meleeReach && Math.abs(e.y - this.hero.y) < 92) {
        this.damageEntity(e, meleeDmg, this.hero.comboStage === 3);
        hitSomething = true;
      }
    }

    // Overdrive piercing energy wave projectile
    const projSpeed = 520 + this.overdriveTier * 35;
    const pierce = this.overdriveTier >= 3 ? 2 : 1;
    this.projectiles.push({
      x: this.hero.x + 28,
      y: this.hero.y - 42,
      vx: projSpeed,
      vy: 0,
      dmg: Math.max(8, Math.round(this.atk * 0.72 * this.critMult)),
      pierce,
      radius: 9 + this.overdriveTier * 2,
      color: this.overdriveTier >= 4 ? '#F59E0B' : this.hero.comboStage === 3 ? '#E11D48' : '#0284C7',
      life: 0.85
    });

    if (hitSomething) {
      this.ultPct = Math.min(100, this.ultPct + 8);
    }
  }

  parry() {
    if (!this.running || this.finishing) return;
    if (this.hero.dashCooldown > 0) return;

    this.hero.dashTimer = 0.28;
    this.hero.dashCooldown = 1.1;
    this.hero.parryTriggered = false;

    // Check if an incoming enemy bolt or telegraphing enemy/boss is inside parry window
    let countered = false;
    for (const bolt of this.enemyBolts) {
      if (!bolt.dead && Math.abs(bolt.x - (this.hero.x + 36)) <= 122 && Math.abs(bolt.y - (this.hero.y - 38)) <= 92) {
        bolt.dead = true;
        countered = true;
        this.projectiles.push({
          x: bolt.x,
          y: bolt.y,
          vx: 640,
          vy: 0,
          dmg: Math.round(this.atk * 2.5 * this.critMult),
          pierce: 3,
          radius: 14,
          color: '#F59E0B',
          life: 1.35
        });
      }
    }

    const counterDmg = Math.round(this.atk * 3.5 * this.critMult);
    for (const e of this.entities) {
      if (e.dead || e.kind === 'coin') continue;
      const dx = e.x - this.hero.x;
      if (dx >= -30 && dx <= 230 && (e.telegraphing || countered || dx <= 128)) {
        if (e.telegraphing || dx <= 115) {
          countered = true;
        }
        if (countered) {
          e.telegraphing = false;
          e.telegraphTimer = 0;
          this.damageEntity(e, counterDmg, true);
        }
      }
    }

    if (countered) {
      this.hero.parryTriggered = true;
      this.hero.dashCooldown = 0.55;
      this.parries += 1;
      const healed = this.healHero(6);
      this.ultPct = Math.min(100, this.ultPct + 25);
      this.slowMoTimer = 0.18;
      this.screenFlash = 0.22;
      this.flashColor = '#38BDF8';
      this.addPopup(
        this.hero.x + 48,
        this.hero.y - 84,
        healed > 0 ? `⚡ PERFECT PARRY! +${healed}🛡️` : '⚡ PERFECT PARRY!',
        '#FBBF24'
      );
      this.spawnBurst(this.hero.x + 42, this.hero.y - 42, '#FBBF24', 16);
      if (window.GameAudio) window.GameAudio.playParryCounter();
    } else {
      if (window.GameAudio) window.GameAudio.playDash();
      this.spawnBurst(this.hero.x - 10, this.hero.y - 36, '#38BDF8', 9);
    }
  }

  castUltimate() {
    if (!this.running || this.finishing || this.ultPct < 100) return;
    this.ultPct = 0;
    this.cutInTimer = this.cutInDuration;
    this.cutInSkill = this.config.roleSkill || '星穹奧義覺醒斬';
    this.screenFlash = 0.3;
    this.flashColor = '#38BDF8';

    this.healHero(10);
    for (const b of this.enemyBolts) b.dead = true;

    const ultDmg = Math.round(this.atk * 5.2 * this.critMult);
    for (const e of this.entities) {
      if (e.dead || e.kind === 'coin') continue;
      this.damageEntity(e, ultDmg, true);
      this.spawnBurst(e.x, e.y - 35, '#FBBF24', 12);
    }

    this.addPopup(this.hero.x + 80, this.hero.y - 96, '🌟 奧義覺醒全場破防！', '#FBBF24');
    if (window.GameAudio) window.GameAudio.playUltimateCutIn();
  }

  damageEntity(e, dmg, isCrit = false) {
    if (e.dead) return;
    e.hp -= dmg;
    this.comboHits += 1;
    this.comboResetTimer = 2.4;
    this.addPopup(e.x, e.y - (e.isBoss ? 104 : 58), `${isCrit ? '⚡' : ''}-${dmg}`, isCrit ? '#FBBF24' : '#38BDF8');
    this.spawnBurst(e.x, e.y - 32, isCrit ? '#FBBF24' : '#38BDF8', 7);

    if (e.hp <= 0) {
      e.dead = true;
      this.kills += 1;
      const trackKey = e.kind;
      this.killsByType[trackKey] = (this.killsByType[trackKey] || 0) + 1;
      if (e.kind === 'nemesis') {
        this.nemesisDefeated = true;
        this.coins += 18;
        this.screenFlash = 0.25;
        this.flashColor = '#38BDF8';
        if (window.GameAudio) window.GameAudio.playMonsterDefeat();
        this.beginFinish(1.15, '⚡ 心魔擊破！減速返回重答！', '#38BDF8');
        this.ultPct = Math.min(100, this.ultPct + 12);
        return;
      }
      if (e.isBoss) {
        this.bossesDefeated += 1;
        this.bossActive = false;
        this.nextBossMeter = this.meters + 150;
        this.coins += 35;
        this.healHero(12);
        this.addPopup(e.x, e.y - 125, '👹 魔神討伐成功 +35💠', '#FBBF24');
        if (window.GameAudio) window.GameAudio.playMonsterDefeat();
      } else {
        this.coins += 6;
        if (window.GameAudio) window.GameAudio.playMonsterDefeat();
      }
      this.ultPct = Math.min(100, this.ultPct + 12);
    } else if (window.GameAudio) {
      window.GameAudio.playMonsterHit();
    }
  }

  addPopup(x, y, text, color) {
    this.popups.push({ x, y, text, color, life: 0.9, maxLife: 0.9 });
  }

  spawnBurst(x, y, color, count = 8) {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 70 + Math.random() * 140;
      this.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 35,
        color,
        size: 2.8 + Math.random() * 2.5,
        life: 0.45
      });
    }
  }

  spawnEntities(dt) {
    // 1-on-1 Instant-Return Nemesis Duel: spawn ONLY the single Nemesis elite (zero other enemies/coins/bosses)
    if (this.config.isNemesisRun) {
      if (!this.nemesisSpawned && this.elapsed >= 0.55) {
        this.nemesisSpawned = true;
        const hp = Math.round(this.atk * 3.8 + 40);
        this.entities.push({
          kind: 'nemesis',
          x: this.width + 40,
          y: this.groundY,
          groundY: this.groundY,
          hp,
          maxHp: hp,
          speed: 88,
          telegraphTimer: 1.55,
          telegraphing: false,
          dead: false,
          isBoss: false
        });
      }
      return;
    }

    // Mid-run Boss Spawn
    if (!this.bossActive && this.meters >= this.nextBossMeter) {
      this.bossActive = true;
      const bossKinds = ['boss_neon', 'boss_matrix', 'boss_abyss', 'boss_magma', 'boss_chrono', 'boss_astral'];
      const bIdx = Math.min(5, Math.floor((this.meters - 100) / 160));
      const bKind = bossKinds[Math.max(0, bIdx)];
      const hp = Math.round(90 + this.atk * 4.2 + this.bossesDefeated * 65);
      this.entities.push({
        kind: bKind,
        x: this.width + 70,
        y: this.groundY,
        groundY: this.groundY,
        hp,
        maxHp: hp,
        speed: 48,
        telegraphTimer: 1.85,
        telegraphing: false,
        dead: false,
        isBoss: true
      });
      if (window.GameAudio) window.GameAudio.playBossAlert();
      this.addPopup(this.width * 0.65, 85, '👹 魔神降臨！留意紅光瞬步彈反！', '#F43F5E');
    }

    // Regular Enemy Spawns (continue at 1.8x interval during Boss fights)
    this.spawnTimer -= dt;
    if (this.spawnTimer <= 0) {
      const baseInterval = Math.max(1.25, 2.2 - this.distanceMoved * 0.004);
      this.spawnTimer = this.bossActive ? baseInterval * 1.8 : baseInterval;
      const pool = this.meters > 300 ? ['drone', 'hound', 'phantom', 'golem', 'wyvern'] : ['drone', 'hound', 'phantom'];
      const kind = pool[Math.floor(Math.random() * pool.length)];
      const hp = kind === 'golem' ? Math.round(this.atk * 2.4 + 28) : Math.round(this.atk * 1.4 + 14);
      this.entities.push({
        kind,
        x: this.width + 48,
        y: kind === 'drone' || kind === 'wyvern' ? this.groundY - 58 : this.groundY,
        groundY: this.groundY,
        hp,
        maxHp: hp,
        speed: kind === 'hound' ? 108 : 72,
        telegraphTimer: 1.5 + Math.random() * 1.0,
        telegraphing: false,
        dead: false,
        isBoss: false
      });
    }

    // Starlight Coins
    this.coinTimer -= dt;
    if (this.coinTimer <= 0) {
      this.coinTimer = 0.95 + Math.random() * 0.7;
      const inAir = Math.random() < 0.45;
      this.entities.push({
        kind: 'coin',
        x: this.width + 30,
        y: inAir ? this.groundY - 82 : this.groundY - 24,
        dead: false
      });
    }
  }

  update(rawDt) {
    // End-of-Battle Smooth Slow-Down Deceleration
    if (this.finishing) {
      this.finishTimer -= rawDt;
      const brake = Math.pow(Math.max(0, this.finishTimer / Math.max(0.1, this.finishDuration)), 1.35) * 0.52;
      const fDt = rawDt * brake;

      this.elapsed += fDt;
      if (!this.config.isNemesisRun) {
        const movePx = this.baseSpeed * fDt;
        this.distanceMoved += movePx / this.pxPerMeter;
        this.meters += movePx / this.pxPerMeter;
      }

      this.hero.vy += 1550 * fDt;
      this.hero.y += this.hero.vy * fDt;
      if (this.hero.y >= this.groundY) {
        this.hero.y = this.groundY;
        this.hero.vy = 0;
        this.hero.grounded = true;
      }

      for (const p of this.projectiles) {
        p.x += p.vx * fDt;
        p.life -= rawDt * 0.75;
        if (p.life <= 0) p.dead = true;
      }
      this.projectiles = this.projectiles.filter((p) => !p.dead);

      for (const pt of this.particles) {
        pt.x += pt.vx * rawDt * 0.65;
        pt.y += pt.vy * rawDt * 0.65;
        pt.vy += 260 * rawDt;
        pt.life -= rawDt * 0.85;
      }
      this.particles = this.particles.filter((pt) => pt.life > 0);

      for (const p of this.popups) {
        p.y -= 24 * rawDt;
        p.life -= rawDt * 0.85;
      }
      this.popups = this.popups.filter((p) => p.life > 0);

      if (this.screenFlash > 0) this.screenFlash = Math.max(0, this.screenFlash - rawDt);
      if (this.cutInTimer > 0) this.cutInTimer = Math.max(0, this.cutInTimer - rawDt);

      if (this.finishTimer <= 0) {
        this.running = false;
        if (this.rafId) cancelAnimationFrame(this.rafId);
        this.onRunEnd({
          meters: Math.floor(this.meters),
          kills: this.kills,
          killsByType: this.killsByType,
          bossesDefeated: this.bossesDefeated,
          parries: this.parries,
          coins: this.coins,
          nemesisDefeated: this.nemesisDefeated,
          isNemesisRun: Boolean(this.config.isNemesisRun)
        });
      }
      return;
    }

    let dt = rawDt;
    if (this.slowMoTimer > 0) {
      this.slowMoTimer = Math.max(0, this.slowMoTimer - rawDt);
      dt = rawDt * 0.35;
    }
    if (this.screenFlash > 0) this.screenFlash = Math.max(0, this.screenFlash - rawDt);
    if (this.cutInTimer > 0) this.cutInTimer = Math.max(0, this.cutInTimer - rawDt);
    if (this.introBannerTimer > 0) this.introBannerTimer = Math.max(0, this.introBannerTimer - rawDt);

    this.elapsed += dt;
    if (this.comboResetTimer > 0) {
      this.comboResetTimer -= dt;
      if (this.comboResetTimer <= 0) this.comboHits = 0;
    }

    // 15s Anti-Stall Limit for 1v1 Nemesis Trials
    if (this.config.isNemesisRun) {
      this.nemesisTimeLeft = Math.max(0, this.nemesisTimeLeft - rawDt);
      if (this.nemesisTimeLeft <= 0) {
        this.beginFinish(1.0, '⏱️ 15秒試煉結束 · 返回答題！', '#E11D48');
        return;
      }
    }

    // Start-of-Battle Ease-In Ramp (0s -> 1.8s: gently accelerates from 36% to 100%)
    const rampP = Math.min(1, this.elapsed / 1.8);
    const startRamp = 0.36 + 0.64 * (1 - Math.pow(1 - rampP, 2));

    let worldSpeed = 0;
    if (this.config.isNemesisRun) {
      worldSpeed = this.nemesisSpawned ? 0 : this.baseSpeed * 0.45 * startRamp;
    } else {
      const speedMult = this.hero.dashTimer > 0 ? 1.45 : this.bossActive ? 0.42 : 1;
      worldSpeed = (this.baseSpeed + Math.min(45, this.distanceMoved * 0.12)) * speedMult * startRamp;
      const movePx = worldSpeed * dt;
      this.distanceMoved += movePx / this.pxPerMeter;
      this.meters += movePx / this.pxPerMeter;
    }

    this.ultPct = Math.min(100, this.ultPct + dt * 3.2);

    // Hero timers & physics
    if (this.hero.slashTimer > 0) this.hero.slashTimer = Math.max(0, this.hero.slashTimer - rawDt);
    if (this.hero.slashCooldown > 0) this.hero.slashCooldown = Math.max(0, this.hero.slashCooldown - rawDt);
    if (this.hero.comboWindow > 0) this.hero.comboWindow = Math.max(0, this.hero.comboWindow - rawDt);
    if (this.hero.dashTimer > 0) this.hero.dashTimer = Math.max(0, this.hero.dashTimer - rawDt);
    if (this.hero.dashCooldown > 0) this.hero.dashCooldown = Math.max(0, this.hero.dashCooldown - rawDt);
    if (this.hero.hurtTimer > 0) this.hero.hurtTimer = Math.max(0, this.hero.hurtTimer - rawDt);

    this.hero.vy += 1550 * dt;
    this.hero.y += this.hero.vy * dt;
    if (this.hero.y >= this.groundY) {
      this.hero.y = this.groundY;
      this.hero.vy = 0;
      this.hero.grounded = true;
      this.hero.jumpsUsed = 0;
    }

    this.spawnEntities(dt);

    // Update projectiles
    for (const p of this.projectiles) {
      p.x += p.vx * dt;
      p.life -= dt;
      if (p.x > this.width + 60 || p.life <= 0) p.dead = true;
      for (const e of this.entities) {
        if (p.dead || e.dead || e.kind === 'coin') continue;
        if (Math.abs(p.x - e.x) < (e.isBoss ? 48 : 30) && Math.abs(p.y - (e.y - 34)) < (e.isBoss ? 72 : 44)) {
          this.damageEntity(e, p.dmg, false);
          p.pierce -= 1;
          if (p.pierce <= 0) p.dead = true;
        }
      }
    }
    this.projectiles = this.projectiles.filter((p) => !p.dead);

    // Update enemy projectiles (parryable!)
    for (const b of this.enemyBolts) {
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      if (b.x < -30) b.dead = true;
      if (!b.dead && Math.abs(b.x - this.hero.x) < 22 && Math.abs(b.y - (this.hero.y - 36)) < 32) {
        b.dead = true;
        this.applyHeroDamage(b.dmg);
      }
    }
    this.enemyBolts = this.enemyBolts.filter((b) => !b.dead);

    // Update entities & telegraph AI
    let parryAlert = false;
    for (const e of this.entities) {
      if (e.dead) continue;
      if (e.kind === 'coin') {
        e.x -= worldSpeed * dt;
        if (Math.abs(e.x - this.hero.x) < 30 && Math.abs(e.y - (this.hero.y - 36)) < 42) {
          e.dead = true;
          this.coins += 3;
          this.addPopup(e.x, e.y - 16, '+3💠', '#0284C7');
          if (window.GameAudio) window.GameAudio.playCoin();
        }
      } else {
        if (e.kind === 'nemesis' && this.config.isNemesisRun) {
          const holdX = Math.min(this.width - 115, Math.max(this.hero.x + 145, Math.round(this.width * 0.66)));
          if (e.x > holdX) e.x -= 150 * dt * startRamp;
        } else if (e.isBoss) {
          const targetX = this.width - 140;
          if (e.x > targetX) e.x -= 105 * dt * startRamp;
        } else {
          e.x -= (worldSpeed * 0.36 + e.speed * startRamp) * dt;
        }

        // Telegraph & Attack Fire Logic (wider 0.68s Parry window)
        if (e.x > this.hero.x + 65 && e.x < this.width - 16) {
          e.telegraphTimer -= dt;
          if (e.telegraphTimer <= 0.68 && e.telegraphTimer > 0) {
            e.telegraphing = true;
            parryAlert = true;
          } else if (e.telegraphTimer <= 0) {
            e.telegraphing = false;
            e.telegraphTimer = e.isBoss ? 2.2 : e.kind === 'nemesis' ? 1.85 : 2.4;
            if (e.isBoss || e.kind === 'drone' || e.kind === 'nemesis' || e.kind === 'wyvern') {
              this.enemyBolts.push({
                x: e.x - 24,
                y: e.isBoss ? e.y - 54 : e.y - 32,
                vx: e.isBoss ? -235 : -195,
                vy: 0,
                dmg: e.isBoss ? 18 : 12,
                dead: false
              });
            }
          }
        } else {
          e.telegraphing = false;
        }

        // Body collision with Hero
        if (Math.abs(e.x - this.hero.x) < (e.isBoss ? 46 : 26) && Math.abs(e.y - this.hero.y) < 52) {
          if (this.hero.dashTimer > 0) {
            // Dash through harmlessly!
          } else {
            this.applyHeroDamage(e.isBoss ? 22 : 14);
            if (!e.isBoss && e.kind !== 'nemesis') e.x -= 40;
          }
        }
      }
      if (e.x < -80) e.dead = true;
    }
    this.entities = this.entities.filter((e) => !e.dead);

    // Check incoming bolt proximity for parry alert glow
    for (const b of this.enemyBolts) {
      if (b.x > this.hero.x && b.x - this.hero.x <= 155) parryAlert = true;
    }

    // Update particles & popups
    for (const pt of this.particles) {
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vy += 320 * dt;
      pt.life -= dt;
    }
    this.particles = this.particles.filter((pt) => pt.life > 0);
    for (const p of this.popups) {
      p.y -= 30 * dt;
      p.life -= dt;
    }
    this.popups = this.popups.filter((p) => p.life > 0);

    this.parryAlertNow = parryAlert;

    // Continuous Tactical Energy Drain (prevents infinite idle/parry farming)
    const baseDrain = this.config.isNemesisRun ? 5.2 : 4.2;
    const escalationDrain = Math.min(28, this.distanceMoved * 0.036 + Math.max(0, this.elapsed - 22) * 0.35);
    this.hp = Math.max(0, this.hp - (baseDrain + escalationDrain) * dt);
    if (!this.finishing && this.hp <= 0) {
      this.beginFinish(
        1.15,
        this.config.isNemesisRun ? '⚡ 能量歸零 · 返回答題！' : '⚡ 戰術能量耗盡·減速結算！',
        '#E11D48'
      );
      return;
    }

    this.emitHud(false);
  }

  applyHeroDamage(rawDmg) {
    if (this.hero.hurtTimer > 0 || this.hero.dashTimer > 0 || this.finishing) return;
    const armorMit = Math.min(8, Math.floor((this.config.armorLevel || 0) * 0.8));
    const dmg = Math.max(4, rawDmg - armorMit);
    this.hp = Math.max(0, this.hp - dmg);
    this.hero.hurtTimer = 0.85;
    this.comboHits = 0;
    this.screenFlash = 0.18;
    this.flashColor = '#E11D48';
    this.addPopup(this.hero.x, this.hero.y - 72, `-${dmg}🛡️`, '#E11D48');
    if (window.GameAudio) window.GameAudio.playHurt();

    if (this.hp <= 0) {
      this.beginFinish(
        1.15,
        this.config.isNemesisRun ? '⚡ 能量歸零 · 返回答題！' : '⚡ 戰術能量歸零·減速結算！',
        '#E11D48'
      );
    }
  }

  emitHud(force = false) {
    const biome = this.getBiome(this.meters);
    this.onHudUpdate({
      force,
      meters: Math.floor(this.meters),
      hp: Math.ceil(this.hp),
      maxHp: this.maxHp,
      kills: this.kills,
      bossesDefeated: this.bossesDefeated,
      parries: this.parries,
      coins: this.coins,
      comboHits: this.comboHits,
      ultPct: Math.floor(this.ultPct),
      parryCdRatio: Math.max(0, this.hero.dashCooldown / 1.1),
      parryAlert: Boolean(this.parryAlertNow && this.hero.dashCooldown <= 0),
      biomeName: biome.name
    });
  }

  draw() {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;
    const biome = this.getBiome(this.meters);

    // 1. Bright Daylight 3-Stop Sky Gradient
    const sky = ctx.createLinearGradient(0, 0, 0, this.groundY);
    sky.addColorStop(0, biome.skyTop);
    sky.addColorStop(0.55, biome.skyMid);
    sky.addColorStop(1, biome.skyBottom);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Volumetric Sunlit White Clouds
    const cloudOffset = this.distanceMoved * 5 + this.elapsed * 7;
    for (let i = 0; i < 4; i++) {
      const cx = ((i * 235 - cloudOffset * 0.4) % (w + 220) + (w + 220)) % (w + 220) - 90;
      const cy = 36 + (i % 2) * 26;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.86)';
      ctx.beginPath();
      ctx.arc(cx, cy, 20, 0, Math.PI * 2);
      ctx.arc(cx + 22, cy - 8, 25, 0, Math.PI * 2);
      ctx.arc(cx + 46, cy - 2, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(186, 230, 253, 0.45)';
      ctx.fillRect(cx - 12, cy + 7, 70, 5);
    }

    // Distant Victoria Harbour Sparkling Water Strip
    const waterTop = this.groundY - 36;
    const waterGrad = ctx.createLinearGradient(0, waterTop, 0, this.groundY);
    waterGrad.addColorStop(0, biome.waterColor);
    waterGrad.addColorStop(1, '#38BDF8');
    ctx.fillStyle = waterGrad;
    ctx.fillRect(0, waterTop, w, 36);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
    const waveOffset = (this.distanceMoved * 14 + this.elapsed * 18) % 64;
    for (let wx = -64; wx < w + 64; wx += 64) {
      ctx.fillRect(wx - waveOffset, waterTop + 9, 26, 2);
      ctx.fillRect(wx - waveOffset + 22, waterTop + 21, 18, 2);
    }

    // 2. Three-Layer 3D Architectural Cityscape (Sunlit Front Face + Shaded 3D Side Wall)
    const offsetFar = (this.distanceMoved * 9) % 240;
    for (let x = -240; x < w + 240; x += 80) {
      const idx = Math.abs(Math.round(x / 80));
      const bH = 56 + ((idx * 37) % 66);
      const bx = x - offsetFar;
      const bw = 44;
      const sideW = 14;
      const by = this.groundY - 20 - bH;

      // Sunlit front face
      ctx.fillStyle = biome.bldgFront;
      ctx.fillRect(bx, by, bw, bH + 20);
      // Shaded right 3D side wall
      ctx.fillStyle = biome.bldgSide;
      ctx.fillRect(bx + bw, by + 5, sideW, bH + 15);
      // Angled 3D roof crown
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + bw, by);
      ctx.lineTo(bx + bw + sideW, by + 5);
      ctx.lineTo(bx + sideW, by + 5);
      ctx.closePath();
      ctx.fill();

      // IFC / Bank of China spire accents on tall towers
      if (idx % 3 === 0) {
        ctx.fillStyle = biome.bldgFront;
        ctx.fillRect(bx + 10, by - 14, 24, 14);
        ctx.fillStyle = biome.bldgSide;
        ctx.fillRect(bx + 34, by - 11, 8, 11);
        ctx.fillRect(bx + 21, by - 28, 2, 14);
      }

      // Crisp architectural glass reflection lines
      ctx.fillStyle = 'rgba(255, 255, 255, 0.52)';
      for (let wy = by + 10; wy < this.groundY - 10; wy += 12) {
        ctx.fillRect(bx + 6, wy, bw - 12, 3);
      }
    }

    // 3. 3D Elevated Sky-Bridge Deck & Safety Railings
    // Metallic rear safety handrail & vertical posts
    ctx.fillStyle = biome.railColor;
    ctx.fillRect(0, this.groundY - 19, w, 3);
    const postOffset = (this.distanceMoved * 40) % 56;
    for (let px = -56; px < w + 56; px += 56) {
      ctx.fillRect(px - postOffset, this.groundY - 19, 3, 19);
    }

    // Sunlit 3D sky-bridge road surface
    ctx.fillStyle = biome.deckTop;
    ctx.fillRect(0, this.groundY, w, h - this.groundY - 14);
    ctx.fillStyle = biome.trimColor;
    ctx.fillRect(0, this.groundY, w, 3.5);

    // Perspective illuminated runway dashes
    const dashOffset = (this.distanceMoved * 42) % 72;
    ctx.fillStyle = '#FFFFFF';
    for (let dx = -72; dx < w + 72; dx += 72) {
      ctx.fillRect(dx - dashOffset, this.groundY + 14, 28, 4);
    }

    // Shaded 3D front bridge girder bevel
    ctx.fillStyle = biome.deckFront;
    ctx.fillRect(0, h - 14, w, 14);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.fillRect(0, h - 14, w, 2);

    // 4. Companion Mythic Summon
    if (this.config && this.config.summonId && window.P6Sprites) {
      window.P6Sprites.drawSummonCanvas(
        ctx,
        this.config.summonId,
        this.config.summonLevel || 1,
        this.hero.x - 42,
        this.hero.y - 54,
        this.elapsed
      );
    }

    // 5. Entities (Coins, Enemies, Nemesis, Raid Bosses)
    for (const e of this.entities) {
      if (e.kind === 'coin') {
        const pulse = Math.sin(this.elapsed * 8 + e.x * 0.05) * 3;
        ctx.fillStyle = '#38BDF8';
        ctx.strokeStyle = '#0F172A';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(e.x, e.y - 9 + pulse);
        ctx.lineTo(e.x + 8, e.y + pulse);
        ctx.lineTo(e.x, e.y + 9 + pulse);
        ctx.lineTo(e.x - 8, e.y + pulse);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (e.isBoss && window.P6Sprites) {
        window.P6Sprites.drawBossCanvas(ctx, e.kind, e.x, e.y, this.elapsed, e.telegraphing);
        const bw = 104;
        ctx.fillStyle = '#0F172A';
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 1.5;
        ctx.fillRect(e.x - bw / 2, e.y - 136, bw, 9);
        ctx.strokeRect(e.x - bw / 2, e.y - 136, bw, 9);
        ctx.fillStyle = '#E11D48';
        ctx.fillRect(e.x - bw / 2 + 1, e.y - 135, (bw - 2) * Math.max(0, e.hp / e.maxHp), 7);
      } else if (window.P6Sprites) {
        window.P6Sprites.drawEnemyCanvas(ctx, e, e.x, e.y, this.elapsed);
        const bw = e.kind === 'nemesis' ? 58 : 44;
        const barY = e.y - (e.kind === 'nemesis' ? 77 : 65);
        ctx.fillStyle = '#0F172A';
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 1.2;
        ctx.fillRect(e.x - bw / 2, barY, bw, 6.5);
        ctx.strokeRect(e.x - bw / 2, barY, bw, 6.5);
        ctx.fillStyle = e.kind === 'nemesis' ? '#F59E0B' : '#0EA5E9';
        ctx.fillRect(e.x - bw / 2 + 1, barY + 1, (bw - 2) * Math.max(0, e.hp / e.maxHp), 4.5);
      }
    }

    // 6. Hero & Overdrive Slashes
    if (window.P6Sprites) {
      window.P6Sprites.drawHeroCanvas(ctx, this.config.role, this.config.level, this.hero.x, this.hero.y, {
        elapsed: this.elapsed,
        grounded: this.hero.grounded,
        groundY: this.groundY,
        slashTimer: this.hero.slashTimer,
        comboStage: this.hero.comboStage,
        overdriveTier: this.overdriveTier,
        dashTimer: this.hero.dashTimer,
        parryTriggered: this.hero.parryTriggered,
        hurtTimer: this.hero.hurtTimer
      });
    }

    // 7. Crescent Energy Blade & Hostile Projectiles
    for (const p of this.projectiles) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(-p.radius * 0.4, -p.radius * 1.1);
      ctx.quadraticCurveTo(p.radius * 1.5, 0, -p.radius * 0.4, p.radius * 1.1);
      ctx.quadraticCurveTo(p.radius * 0.45, 0, -p.radius * 0.4, -p.radius * 1.1);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(-p.radius * 0.1, -p.radius * 0.55, 2.5, p.radius * 1.1);
      ctx.restore();
    }
    for (const b of this.enemyBolts) {
      ctx.fillStyle = '#E11D48';
      ctx.strokeStyle = '#FDE047';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(b.x, b.y, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // 8. Particles & High-Contrast Outlined Popups
    for (const pt of this.particles) {
      ctx.globalAlpha = Math.max(0, pt.life / 0.45);
      ctx.fillStyle = pt.color;
      ctx.fillRect(pt.x, pt.y, pt.size, pt.size);
    }
    ctx.globalAlpha = 1;

    for (const p of this.popups) {
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.font = '800 13px "Inter", "Noto Sans TC", sans-serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.strokeText(p.text, p.x, p.y);
      ctx.fillStyle = p.color;
      ctx.fillText(p.text, p.x, p.y);
    }
    ctx.globalAlpha = 1;

    // 9. Top-Center Mode Banner (1v1 Nemesis Duel or Sortie Intro)
    if (this.config && this.config.isNemesisRun) {
      const label = `⚔️ 心魔速決試煉：擊破即返重答（${Math.ceil(this.nemesisTimeLeft)}s）`;
      const bw = Math.min(w - 24, 340);
      ctx.save();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.strokeStyle = '#E11D48';
      ctx.lineWidth = 1.8;
      if (ctx.roundRect) {
        ctx.beginPath();
        ctx.roundRect((w - bw) / 2, 10, bw, 28, 10);
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.fillRect((w - bw) / 2, 10, bw, 28);
        ctx.strokeRect((w - bw) / 2, 10, bw, 28);
      }
      ctx.fillStyle = '#9F1239';
      ctx.font = '800 12px "Inter", "Noto Sans TC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(label, w / 2, 29);
      ctx.restore();
    } else if (this.introBannerTimer > 0) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, this.introBannerTimer / 0.5);
      const bw = 180;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.strokeStyle = '#0284C7';
      ctx.lineWidth = 1.5;
      if (ctx.roundRect) {
        ctx.beginPath();
        ctx.roundRect((w - bw) / 2, 10, bw, 26, 9);
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.fillRect((w - bw) / 2, 10, bw, 26);
        ctx.strokeRect((w - bw) / 2, 10, bw, 26);
      }
      ctx.fillStyle = '#0369A1';
      ctx.font = '800 12px "Inter", "Noto Sans TC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('⚡ 戰術推進開始', w / 2, 27);
      ctx.restore();
    }

    // 10. Top-Left Tactical HUD Combo Badge
    if (this.comboHits >= 2) {
      ctx.save();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
      ctx.strokeStyle = '#0284C7';
      ctx.lineWidth = 1.5;
      ctx.fillRect(12, 12, 128, 28);
      ctx.strokeRect(12, 12, 128, 28);
      ctx.fillStyle = '#F59E0B';
      ctx.fillRect(12, 12, 5, 28);
      ctx.fillStyle = '#0F172A';
      ctx.font = '900 14px ui-monospace, Menlo, Consolas, monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`COMBO x${this.comboHits}`, 24, 31);
      ctx.restore();
    }

    // 11. Screen Flash & Anime Ultimate Cut-in Banner
    if (this.screenFlash > 0) {
      ctx.fillStyle = this.flashColor;
      ctx.globalAlpha = Math.min(0.26, this.screenFlash);
      ctx.fillRect(0, 0, w, h);
      ctx.globalAlpha = 1;
    }

    if (this.cutInTimer > 0 && window.P6Sprites) {
      const prog = 1 - this.cutInTimer / this.cutInDuration;
      window.P6Sprites.drawCutInBanner(ctx, w, h, this.config.role, this.cutInSkill, prog);
    }
  }
};
