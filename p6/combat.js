/**
 * P6CombatArena: 60fps High-Speed Side-Scrolling Action Battle Engine
 * Features 6 Cyber-Anime Parallax Biomes, 3-Hit Combo Slash, Overdrive Waves,
 * Bullet-Time Precision Parry (瞬步彈反), Anime Ultimate Cut-In, and Nemesis Rift Elites.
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

    this.width = 760;
    this.height = 340;
    this.groundY = 272;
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
        name: '🌌 星穹狀元神域',
        skyTop: '#060B16',
        skyBottom: '#172554',
        farColor: '#0F1C3F',
        nearColor: '#091124',
        groundTop: '#FBBF24',
        groundBody: '#050811',
        gridColor: 'rgba(251, 191, 36, 0.22)'
      };
    }
    if (meters >= 680) {
      return {
        id: 'chrono',
        name: '🕰️ 時空圖書聖殿',
        skyTop: '#08101D',
        skyBottom: '#163561',
        farColor: '#102647',
        nearColor: '#0B162B',
        groundTop: '#38BDF8',
        groundBody: '#070E1A',
        gridColor: 'rgba(56, 189, 248, 0.22)'
      };
    }
    if (meters >= 480) {
      return {
        id: 'magma',
        name: '🌋 赤紅熔核要塞',
        skyTop: '#1A0B0E',
        skyBottom: '#6B1D23',
        farColor: '#451218',
        nearColor: '#1C1317',
        groundTop: '#F97316',
        groundBody: '#0E0A0C',
        gridColor: 'rgba(249, 115, 22, 0.24)'
      };
    }
    if (meters >= 300) {
      return {
        id: 'abyss',
        name: '🌊 深海軌道電梯',
        skyTop: '#041E26',
        skyBottom: '#0E556B',
        farColor: '#0A3D4D',
        nearColor: '#06242E',
        groundTop: '#22D3EE',
        groundBody: '#041217',
        gridColor: 'rgba(34, 211, 238, 0.22)'
      };
    }
    if (meters >= 140) {
      return {
        id: 'matrix',
        name: '💾 量子數據迷宮',
        skyTop: '#06181E',
        skyBottom: '#0F3D3E',
        farColor: '#0C2D31',
        nearColor: '#081F24',
        groundTop: '#2DD4BF',
        groundBody: '#041216',
        gridColor: 'rgba(45, 212, 191, 0.2)'
      };
    }
    return {
      id: 'neon',
      name: '🌃 霓虹維港天台',
      skyTop: '#070B14',
      skyBottom: '#10243E',
      farColor: '#0D1C30',
      nearColor: '#091220',
      groundTop: '#38BDF8',
      groundBody: '#060A13',
      gridColor: 'rgba(56, 189, 248, 0.2)'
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
    this.finishTimer = 0;

    this.elapsed = 0;
    this.slowMoTimer = 0;
    this.screenFlash = 0;
    this.flashColor = '#22D3EE';
    this.cutInTimer = 0;
    this.cutInDuration = 0.85;
    this.cutInSkill = '';

    this.meters = config.startMeter || 0;
    this.distanceMoved = 0;
    this.baseSpeed = (config.speed || 255) + Math.min(60, (config.overdriveTier || 1) * 12);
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
    this.spawnTimer = 0.9;
    this.coinTimer = 0.65;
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
    if (!this.running || this.finishing) return;
    this.finishing = true;
    this.finishTimer = 0.25;
    this.addPopup(this.hero.x, this.hero.y - 84, '🏳️ 戰術撤退結算！', '#22D3EE');
    this.emitHud(true);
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
    const projSpeed = 540 + this.overdriveTier * 40;
    const pierce = this.overdriveTier >= 3 ? 2 : 1;
    this.projectiles.push({
      x: this.hero.x + 28,
      y: this.hero.y - 42,
      vx: projSpeed,
      vy: 0,
      dmg: Math.max(8, Math.round(this.atk * 0.72 * this.critMult)),
      pierce,
      radius: 9 + this.overdriveTier * 2,
      color: this.overdriveTier >= 4 ? '#FACC15' : this.hero.comboStage === 3 ? '#F43F5E' : '#22D3EE',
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
      if (!bolt.dead && Math.abs(bolt.x - (this.hero.x + 36)) <= 115 && Math.abs(bolt.y - (this.hero.y - 38)) <= 90) {
        bolt.dead = true;
        countered = true;
        // Reflect back as high-power hero wave!
        this.projectiles.push({
          x: bolt.x,
          y: bolt.y,
          vx: 680,
          vy: 0,
          dmg: Math.round(this.atk * 2.5 * this.critMult),
          pierce: 3,
          radius: 14,
          color: '#FACC15',
          life: 1.5
        });
      }
    }

    const counterDmg = Math.round(this.atk * 3.5 * this.critMult);
    for (const e of this.entities) {
      if (e.dead || e.kind === 'coin') continue;
      const dx = e.x - this.hero.x;
      if (dx >= -30 && dx <= 220 && (e.telegraphing || countered || dx <= 125)) {
        if (e.telegraphing || dx <= 110) {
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
      this.hero.dashCooldown = 0.55; // Balanced Parry counter cooldown
      this.parries += 1;
      const healed = this.healHero(6);
      this.ultPct = Math.min(100, this.ultPct + 25);
      this.slowMoTimer = 0.18;
      this.screenFlash = 0.25;
      this.flashColor = '#22D3EE';
      this.addPopup(
        this.hero.x + 48,
        this.hero.y - 84,
        healed > 0 ? `⚡ PERFECT PARRY! +${healed}🛡️` : '⚡ PERFECT PARRY!',
        '#FACC15'
      );
      this.spawnBurst(this.hero.x + 42, this.hero.y - 42, '#FACC15', 16);
      if (window.GameAudio) window.GameAudio.playParryCounter();
    } else {
      if (window.GameAudio) window.GameAudio.playDash();
      this.spawnBurst(this.hero.x - 10, this.hero.y - 36, '#22D3EE', 9);
    }
  }

  castUltimate() {
    if (!this.running || this.finishing || this.ultPct < 100) return;
    this.ultPct = 0;
    this.cutInTimer = this.cutInDuration;
    this.cutInSkill = this.config.roleSkill || '星穹奧義覺醒斬';
    this.screenFlash = 0.35;
    this.flashColor = '#A855F7';

    // Heal bonus tactical energy (capped by run heal budget) & clear hostile bolts
    this.healHero(10);
    for (const b of this.enemyBolts) b.dead = true;

    const ultDmg = Math.round(this.atk * 5.2 * this.critMult);
    for (const e of this.entities) {
      if (e.dead || e.kind === 'coin') continue;
      this.damageEntity(e, ultDmg, true);
      this.spawnBurst(e.x, e.y - 35, '#C084FC', 12);
    }

    this.addPopup(this.hero.x + 80, this.hero.y - 96, '🌟 奧義覺醒全場破防！', '#FACC15');
    if (window.GameAudio) window.GameAudio.playUltimateCutIn();
  }

  damageEntity(e, dmg, isCrit = false) {
    if (e.dead) return;
    e.hp -= dmg;
    this.comboHits += 1;
    this.comboResetTimer = 2.4;
    this.addPopup(e.x, e.y - (e.isBoss ? 104 : 58), `${isCrit ? '⚡' : ''}-${dmg}`, isCrit ? '#FACC15' : '#22D3EE');
    this.spawnBurst(e.x, e.y - 32, isCrit ? '#FACC15' : '#38BDF8', 7);

    if (e.hp <= 0) {
      e.dead = true;
      this.kills += 1;
      const trackKey = e.kind;
      this.killsByType[trackKey] = (this.killsByType[trackKey] || 0) + 1;
      if (e.kind === 'nemesis') {
        this.nemesisDefeated = true;
        this.addPopup(e.x, e.y - 84, '🔥 心魔擊破！復仇解鎖！', '#FB7185');
      }
      if (e.isBoss) {
        this.bossesDefeated += 1;
        this.bossActive = false;
        this.nextBossMeter = this.meters + 150;
        this.coins += 35;
        this.healHero(12);
        this.addPopup(e.x, e.y - 125, '👹 魔神討伐成功 +35💠', '#FACC15');
        if (window.GameAudio) window.GameAudio.playMonsterDefeat();
      } else {
        const reward = e.kind === 'nemesis' ? 20 : 6;
        this.coins += reward;
        if (window.GameAudio) window.GameAudio.playMonsterDefeat();
      }
      this.ultPct = Math.min(100, this.ultPct + 12);
    } else if (window.GameAudio) {
      window.GameAudio.playMonsterHit();
    }
  }

  addPopup(x, y, text, color) {
    this.popups.push({ x, y, text, color, life: 0.85, maxLife: 0.85 });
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
        size: 2.5 + Math.random() * 2.5,
        life: 0.45
      });
    }
  }

  spawnEntities(dt) {
    // Nemesis Elite spawns early if wrong-answer sortie!
    if (this.config.isNemesisRun && !this.nemesisSpawned && this.distanceMoved >= 22) {
      this.nemesisSpawned = true;
      const hp = Math.round(this.atk * 3.8 + 40);
      this.entities.push({
        kind: 'nemesis',
        x: this.width + 60,
        y: this.groundY,
        groundY: this.groundY,
        hp,
        maxHp: hp,
        speed: 105,
        telegraphTimer: 2.1,
        telegraphing: false,
        dead: false,
        isBoss: false
      });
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
        speed: 58,
        telegraphTimer: 1.85,
        telegraphing: false,
        dead: false,
        isBoss: true
      });
      if (window.GameAudio) window.GameAudio.playBossAlert();
      this.addPopup(this.width * 0.65, 85, '👹 魔神降臨！留意紅光瞬步彈反！', '#FB7185');
    }

    // Regular Enemy Spawns (continue at 1.8x interval during Boss fights)
    this.spawnTimer -= dt;
    if (this.spawnTimer <= 0) {
      const baseInterval = Math.max(1.05, 2.0 - this.distanceMoved * 0.004);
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
        speed: kind === 'hound' ? 145 : 95,
        telegraphTimer: 1.4 + Math.random() * 1.1,
        telegraphing: false,
        dead: false,
        isBoss: false
      });
    }

    // Starlight Coins
    this.coinTimer -= dt;
    if (this.coinTimer <= 0) {
      this.coinTimer = 0.85 + Math.random() * 0.65;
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
    if (this.finishing) {
      this.finishTimer -= rawDt;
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
          nemesisDefeated: this.nemesisDefeated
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

    this.elapsed += dt;
    if (this.comboResetTimer > 0) {
      this.comboResetTimer -= dt;
      if (this.comboResetTimer <= 0) this.comboHits = 0;
    }

    // Forward run progress (pauses slightly during close Boss duel)
    const speedMult = this.hero.dashTimer > 0 ? 1.55 : this.bossActive ? 0.45 : 1;
    const worldSpeed = (this.baseSpeed + Math.min(90, this.distanceMoved * 0.25)) * speedMult;
    const movePx = worldSpeed * dt;
    this.distanceMoved += movePx / this.pxPerMeter;
    this.meters += movePx / this.pxPerMeter;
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
          this.addPopup(e.x, e.y - 16, '+3💠', '#22D3EE');
          if (window.GameAudio) window.GameAudio.playCoin();
        }
      } else {
        if (e.isBoss) {
          const targetX = this.width - 140;
          if (e.x > targetX) e.x -= 130 * dt;
        } else {
          e.x -= (worldSpeed * 0.42 + e.speed) * dt;
        }

        // Telegraph & Attack Fire Logic
        if (e.x > this.hero.x + 65 && e.x < this.width - 20) {
          e.telegraphTimer -= dt;
          if (e.telegraphTimer <= 0.55 && e.telegraphTimer > 0) {
            e.telegraphing = true;
            parryAlert = true;
          } else if (e.telegraphTimer <= 0) {
            e.telegraphing = false;
            e.telegraphTimer = e.isBoss ? 2.1 : 2.3;
            if (e.isBoss || e.kind === 'drone' || e.kind === 'nemesis' || e.kind === 'wyvern') {
              this.enemyBolts.push({
                x: e.x - 24,
                y: e.isBoss ? e.y - 54 : e.y - 32,
                vx: e.isBoss ? -310 : -260,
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
            if (!e.isBoss) e.x -= 40;
          }
        }
      }
      if (e.x < -80) e.dead = true;
    }
    this.entities = this.entities.filter((e) => !e.dead);

    // Check incoming bolt proximity for parry alert glow
    for (const b of this.enemyBolts) {
      if (b.x > this.hero.x && b.x - this.hero.x <= 150) parryAlert = true;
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
      p.y -= 34 * dt;
      p.life -= dt;
    }
    this.popups = this.popups.filter((p) => p.life > 0);

    this.parryAlertNow = parryAlert;

    // Continuous Tactical Energy Drain (prevents infinite idle/parry farming)
    const baseDrain = this.config.isNemesisRun ? 5.4 : 4.2;
    const escalationDrain = Math.min(28, this.distanceMoved * 0.036 + Math.max(0, this.elapsed - 22) * 0.35);
    this.hp = Math.max(0, this.hp - (baseDrain + escalationDrain) * dt);
    if (!this.finishing && this.hp <= 0) {
      this.finishing = true;
      this.finishTimer = 0.45;
      this.addPopup(this.hero.x, this.hero.y - 90, '⚡ 戰術能量耗盡·撤退結算！', '#F43F5E');
      this.emitHud(true);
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
    this.flashColor = '#F43F5E';
    this.addPopup(this.hero.x, this.hero.y - 72, `-${dmg}🛡️`, '#FB7185');
    if (window.GameAudio) window.GameAudio.playHurt();

    if (this.hp <= 0) {
      this.finishing = true;
      this.finishTimer = 0.45;
      this.addPopup(this.hero.x, this.hero.y - 90, '⚡ 戰術能量歸零·撤退結算！', '#F43F5E');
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

    // 1. Atmospheric Sky Gradient
    const sky = ctx.createLinearGradient(0, 0, 0, this.groundY);
    sky.addColorStop(0, biome.skyTop);
    sky.addColorStop(1, biome.skyBottom);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Distant horizon light haze
    const horizonGlow = ctx.createLinearGradient(0, this.groundY - 70, 0, this.groundY);
    horizonGlow.addColorStop(0, 'rgba(56, 189, 248, 0)');
    horizonGlow.addColorStop(1, biome.gridColor);
    ctx.fillStyle = horizonGlow;
    ctx.fillRect(0, this.groundY - 70, w, 70);

    // 2. Three-Layer Architectural Parallax Cityscape
    const offsetFar = (this.distanceMoved * 10) % 210;
    for (let x = -210; x < w + 210; x += 70) {
      const idx = Math.abs(Math.round(x / 70));
      const bH = 54 + ((idx * 37) % 68);
      const bx = x - offsetFar;
      ctx.fillStyle = biome.farColor;
      if (idx % 3 === 0) {
        // Stepped skyscraper with spire
        ctx.fillRect(bx + 6, this.groundY - bH, 46, bH);
        ctx.fillRect(bx + 14, this.groundY - bH - 14, 30, 14);
        ctx.fillRect(bx + 28, this.groundY - bH - 28, 2, 14);
      } else if (idx % 3 === 1) {
        // Angled architectural prism tower
        ctx.beginPath();
        ctx.moveTo(bx + 4, this.groundY);
        ctx.lineTo(bx + 4, this.groundY - bH + 12);
        ctx.lineTo(bx + 54, this.groundY - bH - 6);
        ctx.lineTo(bx + 54, this.groundY);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.fillRect(bx + 8, this.groundY - bH * 0.85, 50, bH * 0.85);
      }
    }

    // Layer 3: Midground silhouettes + architectural curtain-wall bands & beacons
    const offsetMid = (this.distanceMoved * 22) % 240;
    for (let x = -240; x < w + 240; x += 80) {
      const idx = Math.abs(Math.round(x / 80));
      const bH = 34 + ((idx * 29) % 44);
      const bx = x - offsetMid;
      ctx.fillStyle = biome.nearColor;
      ctx.fillRect(bx + 2, this.groundY - bH, 68, bH);
      // Subtle curtain wall horizontal bands
      ctx.fillStyle = 'rgba(148, 163, 184, 0.12)';
      for (let wy = this.groundY - bH + 8; wy < this.groundY - 8; wy += 10) {
        ctx.fillRect(bx + 8, wy, 56, 2);
      }
      // Subtle rooftop aviation beacon
      ctx.fillStyle = idx % 2 === 0 ? '#38BDF8' : '#FBBF24';
      ctx.fillRect(bx + 60, this.groundY - bH - 2, 3, 2);
    }

    // Sleek Metallic Tactical Deck Runway (zero diagonal floor grid lines)
    ctx.fillStyle = biome.groundBody;
    ctx.fillRect(0, this.groundY, w, h - this.groundY);
    ctx.fillStyle = biome.groundTop;
    ctx.fillRect(0, this.groundY, w, 3);
    ctx.fillStyle = 'rgba(148, 163, 184, 0.16)';
    ctx.fillRect(0, this.groundY + 18, w, 1.5);

    const offsetTicks = (this.distanceMoved * 42) % 72;
    ctx.fillStyle = biome.gridColor;
    for (let x = -72; x < w + 72; x += 72) {
      ctx.fillRect(x - offsetTicks, this.groundY + 28, 22, 3);
    }

    // 3. Companion Mythic Summon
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

    // 4. Entities (Coins, Enemies, Nemesis, Raid Bosses)
    for (const e of this.entities) {
      if (e.kind === 'coin') {
        const pulse = Math.sin(this.elapsed * 8 + e.x * 0.05) * 3;
        ctx.fillStyle = '#38BDF8';
        ctx.strokeStyle = '#E0F2FE';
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
        ctx.fillStyle = '#0B111E';
        ctx.strokeStyle = 'rgba(248, 250, 252, 0.35)';
        ctx.lineWidth = 1;
        ctx.fillRect(e.x - bw / 2, e.y - 136, bw, 9);
        ctx.strokeRect(e.x - bw / 2, e.y - 136, bw, 9);
        ctx.fillStyle = '#E11D48';
        ctx.fillRect(e.x - bw / 2 + 1, e.y - 135, (bw - 2) * Math.max(0, e.hp / e.maxHp), 7);
      } else if (window.P6Sprites) {
        window.P6Sprites.drawEnemyCanvas(ctx, e, e.x, e.y, this.elapsed);
        const bw = 44;
        const barY = e.y - (e.kind === 'nemesis' ? 77 : 65);
        ctx.fillStyle = '#0B111E';
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
        ctx.lineWidth = 1;
        ctx.fillRect(e.x - bw / 2, barY, bw, 6);
        ctx.strokeRect(e.x - bw / 2, barY, bw, 6);
        ctx.fillStyle = e.kind === 'nemesis' ? '#FBBF24' : '#38BDF8';
        ctx.fillRect(e.x - bw / 2 + 1, barY + 1, (bw - 2) * Math.max(0, e.hp / e.maxHp), 4);
      }
    }

    // 5. Hero & Overdrive Slashes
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

    // 6. Crescent Energy Blade & Hostile Projectiles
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
      ctx.strokeStyle = '#FBBF24';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(b.x, b.y, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // 7. Particles & Damage Popups
    for (const pt of this.particles) {
      ctx.globalAlpha = Math.max(0, pt.life / 0.45);
      ctx.fillStyle = pt.color;
      ctx.fillRect(pt.x, pt.y, pt.size, pt.size);
    }
    ctx.globalAlpha = 1;

    for (const p of this.popups) {
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.font = '800 13px "Inter", "Noto Sans TC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(p.text, p.x, p.y);
    }
    ctx.globalAlpha = 1;

    // 8. Top-Left Tactical HUD Combo Badge
    if (this.comboHits >= 2) {
      ctx.save();
      ctx.fillStyle = 'rgba(11, 17, 30, 0.86)';
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
      ctx.lineWidth = 1;
      ctx.fillRect(12, 12, 134, 28);
      ctx.strokeRect(12, 12, 134, 28);
      ctx.fillStyle = '#FBBF24';
      ctx.fillRect(12, 12, 4, 28);
      ctx.fillStyle = '#F8FAFC';
      ctx.font = '800 14px ui-monospace, Menlo, Consolas, monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`COMBO x${this.comboHits}`, 24, 31);
      ctx.restore();
    }

    // 9. Screen Flash & Anime Ultimate Cut-in Banner
    if (this.screenFlash > 0) {
      ctx.fillStyle = this.flashColor;
      ctx.globalAlpha = Math.min(0.28, this.screenFlash);
      ctx.fillRect(0, 0, w, h);
      ctx.globalAlpha = 1;
    }

    if (this.cutInTimer > 0 && window.P6Sprites) {
      const prog = 1 - this.cutInTimer / this.cutInDuration;
      window.P6Sprites.drawCutInBanner(ctx, w, h, this.config.role, this.cutInSkill, prog);
    }
  }
};
