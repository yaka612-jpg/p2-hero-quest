/**
 * P6Sprites: 5.5-Head-Tall Shonen / Cyber-Anime Art Engine
 * Sharp anime silhouettes, dynamic flowing coats/scarves, neon energy blades,
 * telegraph flare rings for Parry timing, Ultimate Cut-in banners, 4 mythic summons,
 * 6 cyber enemies (including Nemesis Elite), and 6 towering raid Bosses.
 */
window.P6Sprites = (function () {
  const ROLE_THEMES = {
    blade: {
      name: '⚡ 蒼雷劍豪',
      primary: '#06B6D4',
      secondary: '#2563EB',
      hair: '#0F172A',
      hairHi: '#38BDF8',
      cape: '#0284C7',
      eye: '#22D3EE',
      blade: '#67E8F9',
      cutTitle: '蒼雷·瞬獄千鳥斬'
    },
    sniper: {
      name: '🎯 量子狙擊手',
      primary: '#38BDF8',
      secondary: '#0F766E',
      hair: '#CBD5E1',
      hairHi: '#F8FAFC',
      cape: '#1E293B',
      eye: '#38BDF8',
      blade: '#22D3EE',
      cutTitle: '零式量子貫穿砲'
    },
    pyro: {
      name: '🔥 紅蓮魔導師',
      primary: '#F97316',
      secondary: '#E11D48',
      hair: '#991B1B',
      hairHi: '#FB923C',
      cape: '#BE123C',
      eye: '#FACC15',
      blade: '#FDBA74',
      cutTitle: '紅蓮業火流星陣'
    },
    valkyrie: {
      name: '🦾 幻影機甲師',
      primary: '#E2E8F0',
      secondary: '#06B6D4',
      hair: '#38BDF8',
      hairHi: '#BAE6FD',
      cape: '#0EA5E9',
      eye: '#22D3EE',
      blade: '#A5F3FC',
      cutTitle: '極限光翼超載斬'
    },
    assassin: {
      name: '🌙 暗影刺客',
      primary: '#A855F7',
      secondary: '#4C1D95',
      hair: '#1E1B4B',
      hairHi: '#C084FC',
      cape: '#581C87',
      eye: '#F43F5E',
      blade: '#E879F9',
      cutTitle: '虛空影舞·破界刃'
    },
    dragon: {
      name: '🐉 星穹龍騎士',
      primary: '#F59E0B',
      secondary: '#4F46E5',
      hair: '#FEF08A',
      hairHi: '#FFFFFF',
      cape: '#4338CA',
      eye: '#FDE047',
      blade: '#FDE047',
      cutTitle: '星穹真龍破陣槍'
    }
  };

  function getTheme(role) {
    return ROLE_THEMES[role] || ROLE_THEMES.blade;
  }

  function rRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(x, y, w, h, r);
    } else {
      const rr = Math.min(r, w / 2, h / 2);
      ctx.moveTo(x + rr, y);
      ctx.lineTo(x + w - rr, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
      ctx.lineTo(x + w, y + h - rr);
      ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
      ctx.lineTo(x + rr, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
      ctx.lineTo(x, y + rr);
      ctx.quadraticCurveTo(x, y, x + rr, y);
      ctx.closePath();
    }
  }

  function drawGroundShadow(ctx, x, groundY, rx, jumpHeight = 0) {
    const scale = Math.max(0.35, 1 - jumpHeight / 190);
    ctx.save();
    ctx.fillStyle = 'rgba(6, 182, 212, 0.26)';
    ctx.beginPath();
    ctx.ellipse(x, groundY + 4, rx * scale, 4.5 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawHeroBody(ctx, role, level, x, y, anim, alpha = 1) {
    const t = getTheme(role);
    const elapsed = anim.elapsed || 0;
    const grounded = anim.grounded !== false;
    const lean = anim.dashTimer > 0 ? 0.34 : grounded ? 0.16 : 0.08;
    const stride = grounded ? Math.sin(elapsed * 18) : 0.55;
    const bob = grounded ? Math.abs(Math.cos(elapsed * 18)) * -3.5 : 0;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y + bob);
    ctx.rotate(lean);

    // 1. Dynamic Flowing Energy Scarf / Tactical Coat / Valkyrie Wings
    const wave = Math.sin(elapsed * 14) * 7;
    if (role === 'valkyrie') {
      ctx.fillStyle = 'rgba(34, 211, 238, 0.38)';
      ctx.strokeStyle = '#67E8F9';
      ctx.lineWidth = 1.6;
      [0, 1].forEach((idx) => {
        ctx.beginPath();
        ctx.moveTo(-6, -42 + idx * 8);
        ctx.lineTo(-42 - idx * 8, -60 + idx * 14 + wave * 0.4);
        ctx.lineTo(-28, -32 + idx * 10);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });
    } else {
      ctx.fillStyle = t.cape;
      ctx.strokeStyle = t.primary;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-4, -48);
      ctx.quadraticCurveTo(-24, -46 + wave * 0.5, -44, -36 + wave);
      ctx.lineTo(-34, -22 + wave * 0.8);
      ctx.quadraticCurveTo(-18, -32, -3, -34);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // 2. Slim 5.5-Head-Tall Athletic Anime Legs & Cyber Boots
    const backLegA = -stride * 0.55;
    const frontLegA = stride * 0.55;

    [
      { angle: backLegA, shade: '#1E293B', boot: '#334155' },
      { angle: frontLegA, shade: '#0F172A', boot: t.primary }
    ].forEach((leg) => {
      ctx.save();
      ctx.translate(0, -24);
      ctx.rotate(leg.angle);
      // Thigh + shin
      ctx.fillStyle = leg.shade;
      rRect(ctx, -4.5, 0, 9, 17, 4);
      ctx.fill();
      // Knee armor glow
      ctx.fillStyle = t.primary;
      ctx.fillRect(-3.5, 11, 7, 2.5);
      // Cyber combat boot
      ctx.fillStyle = leg.boot;
      rRect(ctx, -4.5, 14, 11, 11, 3);
      ctx.fill();
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(-3.5, 22, 11, 3);
      ctx.restore();
    });

    // 3. Tapered Athletic Torso & Tactical Jacket
    ctx.fillStyle = '#0F172A';
    ctx.strokeStyle = t.primary;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-9, -49);
    ctx.lineTo(9, -49);
    ctx.lineTo(6.5, -24);
    ctx.lineTo(-6.5, -24);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Inner chest glowing reactor / tie stripe
    ctx.fillStyle = t.secondary;
    ctx.beginPath();
    ctx.moveTo(-3.5, -48);
    ctx.lineTo(4.5, -48);
    ctx.lineTo(2, -26);
    ctx.lineTo(-2, -26);
    ctx.closePath();
    ctx.fill();

    // Tactical belt & neon buckle
    ctx.fillStyle = t.primary;
    ctx.fillRect(-7, -27, 14, 3);

    // 4. Sharp Anime Head & Focused Eyes (5.5-head ratio: small proportional head)
    ctx.save();
    ctx.translate(2, -62);
    // Neck
    ctx.fillStyle = '#FDBA74';
    ctx.fillRect(-3, 7, 6, 6);
    // Sharp jawline anime face
    ctx.fillStyle = '#FED7AA';
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-7, -5);
    ctx.lineTo(8, -5);
    ctx.lineTo(9, 2);
    ctx.lineTo(4, 9);
    ctx.lineTo(-3, 8);
    ctx.lineTo(-7, 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Glowing sharp anime eye & brow
    ctx.fillStyle = t.eye;
    ctx.beginPath();
    ctx.moveTo(1.5, -1);
    ctx.lineTo(7.5, -2);
    ctx.lineTo(6.5, 2);
    ctx.lineTo(2, 1.8);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(4.5, -1.2, 2, 1.6);

    if (role === 'sniper' || role === 'valkyrie') {
      // Cyber tactical eye-visor
      ctx.fillStyle = 'rgba(34, 211, 238, 0.45)';
      ctx.strokeStyle = '#67E8F9';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-1, -3);
      ctx.lineTo(10, -3.5);
      ctx.lineTo(9, 2.5);
      ctx.lineTo(0, 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Multi-strand spiky/flowing anime hair
    ctx.fillStyle = t.hair;
    ctx.beginPath();
    ctx.moveTo(-9, 1);
    ctx.lineTo(-14, -7);
    ctx.lineTo(-7, -9);
    ctx.lineTo(-10, -16);
    ctx.lineTo(0, -12);
    ctx.lineTo(6, -16);
    ctx.lineTo(10, -8);
    ctx.lineTo(13, -3);
    ctx.lineTo(6, -4);
    ctx.lineTo(2, 1);
    ctx.lineTo(-2, -4);
    ctx.closePath();
    ctx.fill();

    // Hair rim highlight
    ctx.strokeStyle = t.hairHi;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-6, -11);
    ctx.lineTo(4, -12);
    ctx.lineTo(9, -6);
    ctx.stroke();

    if (role === 'dragon') {
      // Astral dragon horns
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.moveTo(-2, -10);
      ctx.lineTo(-9, -22);
      ctx.lineTo(3, -12);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // 5. Front Arm & Detailed Class Weapon (animated by 3-hit combo swing)
    const slashing = anim.slashTimer > 0;
    const comboStage = anim.comboStage || 1;
    const weaponAngle = slashing
      ? comboStage === 1
        ? 0.9
        : comboStage === 2
        ? -0.85
        : 1.35
      : -0.18 + Math.sin(elapsed * 8) * 0.06;

    ctx.save();
    ctx.translate(4, -44);
    ctx.rotate(weaponAngle);

    // Forearm sleeve
    ctx.fillStyle = '#1E293B';
    ctx.strokeStyle = t.primary;
    ctx.lineWidth = 1.2;
    rRect(ctx, -2, -3, 14, 6, 3);
    ctx.fill();
    ctx.stroke();

    if (role === 'sniper') {
      // Long quantum rail-rifle
      ctx.fillStyle = '#0F172A';
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 1.6;
      rRect(ctx, 4, -5, 42, 7, 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#22D3EE';
      ctx.fillRect(14, -3, 24, 2.5);
    } else if (role === 'pyro') {
      // Crimson rune catalyst staff + fire orb
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-4, 14);
      ctx.lineTo(28, -22);
      ctx.stroke();
      ctx.fillStyle = '#F97316';
      ctx.beginPath();
      ctx.arc(30, -24, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FEF08A';
      ctx.beginPath();
      ctx.arc(30, -24, 3, 0, Math.PI * 2);
      ctx.fill();
    } else if (role === 'assassin') {
      // Curved neon-violet phantom dagger
      ctx.fillStyle = t.blade;
      ctx.beginPath();
      ctx.moveTo(10, 0);
      ctx.quadraticCurveTo(28, -6, 36, -14);
      ctx.lineTo(15, 4);
      ctx.closePath();
      ctx.fill();
    } else if (role === 'dragon') {
      // Long astral dragon lance
      ctx.strokeStyle = '#4F46E5';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-12, 10);
      ctx.lineTo(38, -22);
      ctx.stroke();
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.moveTo(35, -20);
      ctx.lineTo(50, -30);
      ctx.lineTo(41, -13);
      ctx.closePath();
      ctx.fill();
    } else {
      // Cyber Katana / Valkyrie Beam Blade
      ctx.fillStyle = '#F59E0B';
      ctx.fillRect(8, -5, 4, 10);
      ctx.fillStyle = t.blade;
      ctx.shadowColor = t.primary;
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.moveTo(11, -2);
      ctx.lineTo(48, -26);
      ctx.lineTo(52, -29);
      ctx.lineTo(14, 2);
      ctx.closePath();
      ctx.fill();
      ctx.shadowBlur = 0;
    }
    ctx.restore();

    // Level 10+ Awakening Aura Halo
    if (level >= 10 && alpha === 1) {
      ctx.strokeStyle = t.primary;
      ctx.lineWidth = 1.4;
      ctx.globalAlpha = 0.42;
      ctx.beginPath();
      ctx.arc(0, -40, 34 + Math.sin(elapsed * 6) * 2, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawHeroCanvas(ctx, role, level, x, y, anim = {}) {
    const t = getTheme(role);
    const groundY = anim.groundY || y;
    drawGroundShadow(ctx, x, groundY, 24, Math.max(0, groundY - y));

    // Dash / Parry Afterimages
    if (anim.dashTimer > 0) {
      drawHeroBody(ctx, role, level, x - 34, y, anim, 0.25);
      drawHeroBody(ctx, role, level, x - 17, y, anim, 0.48);
    }

    // Hurt blink
    if (anim.hurtTimer > 0 && Math.floor(anim.elapsed * 20) % 2 === 0) {
      drawHeroBody(ctx, role, level, x, y, anim, 0.42);
    } else {
      drawHeroBody(ctx, role, level, x, y, anim, 1);
    }

    // Hexagonal Aegis Parry Shield Flash
    if (anim.dashTimer > 0) {
      ctx.save();
      ctx.strokeStyle = anim.parryTriggered ? '#FDE047' : '#22D3EE';
      ctx.fillStyle = anim.parryTriggered ? 'rgba(250, 204, 21, 0.22)' : 'rgba(6, 182, 212, 0.16)';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const ang = (Math.PI / 3) * i - Math.PI / 6;
        const px = x + 16 + Math.cos(ang) * 32;
        const py = y - 42 + Math.sin(ang) * 34;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // 3-Stage Anime Crescent Slash Arc
    if (anim.slashTimer > 0) {
      const stage = anim.comboStage || 1;
      const tier = anim.overdriveTier || 1;
      const arcColor = tier >= 4 ? '#FACC15' : stage === 3 ? '#F43F5E' : stage === 2 ? '#A855F7' : t.primary;
      ctx.save();
      ctx.strokeStyle = arcColor;
      ctx.shadowColor = arcColor;
      ctx.shadowBlur = 12;
      ctx.lineWidth = 5 + tier;
      ctx.beginPath();
      if (stage === 2) {
        ctx.arc(x + 22, y - 40, 48, -0.8, 1.15);
      } else if (stage === 3) {
        ctx.arc(x + 28, y - 38, 56, -1.25, 1.25);
      } else {
        ctx.arc(x + 20, y - 42, 46, -1.1, 0.85);
      }
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawCutInBanner(ctx, w, h, role, customSkill, progress) {
    const t = getTheme(role);
    const alpha = progress < 0.15 ? progress / 0.15 : progress > 0.8 ? (1 - progress) / 0.2 : 1;
    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, alpha));

    // Dramatic dark diagonal slash bar across center
    const cy = h * 0.48;
    ctx.fillStyle = 'rgba(7, 11, 20, 0.88)';
    ctx.beginPath();
    ctx.moveTo(0, cy - 52);
    ctx.lineTo(w, cy - 72);
    ctx.lineTo(w, cy + 52);
    ctx.lineTo(0, cy + 72);
    ctx.closePath();
    ctx.fill();

    // Glowing edge stripes
    ctx.strokeStyle = t.primary;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(0, cy - 52);
    ctx.lineTo(w, cy - 72);
    ctx.moveTo(0, cy + 72);
    ctx.lineTo(w, cy + 52);
    ctx.stroke();

    // Anime speed lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 12; i++) {
      const ly = cy - 42 + i * 8;
      const sx = ((progress * 900 + i * 110) % w) - 80;
      ctx.beginPath();
      ctx.moveTo(sx, ly);
      ctx.lineTo(sx + 130, ly - 6);
      ctx.stroke();
    }

    // Skill Text Callout
    ctx.fillStyle = '#FACC15';
    ctx.font = `900 ${Math.max(18, Math.round(w * 0.042))}px "Noto Sans TC", sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText(`⚡ 奧義覺醒 · ${customSkill || t.cutTitle}！`, w * 0.52, cy + 4);

    ctx.fillStyle = '#E0F2FE';
    ctx.font = '800 13px "Noto Sans TC", sans-serif';
    ctx.fillText(`${t.name} · 全場破防超絕必殺`, w * 0.52, cy + 28);

    ctx.restore();
  }

  function drawSummonCanvas(ctx, summonId, level, x, y, elapsed) {
    const hover = Math.sin(elapsed * 5.2) * 5;
    const lv = level || 1;
    const evolved = lv >= 5;
    const sovereign = lv >= 10;

    ctx.save();
    ctx.translate(x, y + hover);

    // Evolved Astral Ring
    if (sovereign) {
      ctx.strokeStyle = '#FACC15';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(0, 0, 22, 9, -0.3, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (summonId === 'tiger') {
      // Cyber White Thunder Tiger
      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = '#06B6D4';
      ctx.lineWidth = 2;
      rRect(ctx, -13, -10, 26, 17, 7);
      ctx.fill();
      ctx.stroke();
      // Tiger ears & cyan stripes
      ctx.fillStyle = '#0284C7';
      ctx.beginPath();
      ctx.moveTo(-10, -10);
      ctx.lineTo(-14, -18);
      ctx.lineTo(-3, -11);
      ctx.moveTo(10, -10);
      ctx.lineTo(14, -18);
      ctx.lineTo(3, -11);
      ctx.fill();
      ctx.fillStyle = '#22D3EE';
      ctx.fillRect(-5, -4, 4, 3);
      ctx.fillRect(4, -4, 4, 3);
    } else if (summonId === 'phoenix') {
      // Crimson Cyber Phoenix
      const wing = Math.sin(elapsed * 14) * 7;
      ctx.fillStyle = '#FB923C';
      ctx.strokeStyle = '#F43F5E';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-2, 0);
      ctx.lineTo(-22, -12 + wing);
      ctx.lineTo(-12, 8);
      ctx.lineTo(22, -12 - wing);
      ctx.lineTo(12, 8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FEF08A';
      ctx.beginPath();
      ctx.arc(0, -2, 8, 0, Math.PI * 2);
      ctx.fill();
    } else if (summonId === 'ninetails') {
      // Astral Nine-Tails Fox
      for (let i = -2; i <= 2; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#A855F7' : '#38BDF8';
        ctx.beginPath();
        ctx.ellipse(-12, i * 4, 12, 3.2, i * 0.28, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = '#A855F7';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(2, -1, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      // Quantum Mecha Drake
      ctx.fillStyle = '#0F172A';
      ctx.strokeStyle = '#22D3EE';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-14, -6);
      ctx.lineTo(6, -13);
      ctx.lineTo(16, -3);
      ctx.lineTo(6, 9);
      ctx.lineTo(-14, 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(6, -5, 5, 3);
    }

    if (evolved) {
      ctx.fillStyle = '#FDE047';
      ctx.font = '900 10px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('★', 0, -17);
    }
    ctx.restore();
  }

  function drawEnemyCanvas(ctx, enemy, x, y, elapsed) {
    const kind = enemy.kind || 'drone';
    const groundY = enemy.groundY || y;
    const hover = kind === 'drone' || kind === 'wyvern' ? Math.sin(elapsed * 6) * 6 : 0;

    drawGroundShadow(ctx, x, groundY, kind === 'nemesis' ? 24 : 18, Math.max(0, groundY - (y + hover)));

    ctx.save();
    ctx.translate(x, y + hover);

    // Parry Telegraph Flare Ring (when enemy is winding up an attack!)
    if (enemy.telegraphing) {
      const pulse = 1 + Math.sin(elapsed * 28) * 0.14;
      ctx.strokeStyle = '#F43F5E';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, -32, 34 * pulse, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#FACC15';
      ctx.font = '900 12px "Noto Sans TC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('⚡ 彈反!', 0, -72);
    }

    if (kind === 'nemesis') {
      // Crimson-Violet Glitch Rift Knight ("心魔裂隙精英")
      ctx.fillStyle = '#1E1B4B';
      ctx.strokeStyle = '#F43F5E';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-14, 0);
      ctx.lineTo(-10, -56);
      ctx.lineTo(0, -70);
      ctx.lineTo(12, -56);
      ctx.lineTo(14, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Glowing crimson visor eyes
      ctx.fillStyle = '#FB7185';
      ctx.fillRect(-7, -56, 12, 3.5);
      // Floating dark seal crystal
      ctx.fillStyle = '#F43F5E';
      ctx.font = '900 13px "Noto Sans TC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('【破】心魔精英', 0, -82);
    } else if (kind === 'drone') {
      ctx.fillStyle = '#1E293B';
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, -24, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#F43F5E';
      ctx.beginPath();
      ctx.arc(-6, -24, 4.5, 0, Math.PI * 2);
      ctx.fill();
      // Laser wings
      ctx.strokeStyle = '#22D3EE';
      ctx.beginPath();
      ctx.moveTo(-22, -32);
      ctx.lineTo(22, -32);
      ctx.stroke();
    } else if (kind === 'hound') {
      ctx.fillStyle = '#0F172A';
      ctx.strokeStyle = '#FB923C';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-22, -8);
      ctx.lineTo(-12, -34);
      ctx.lineTo(12, -30);
      ctx.lineTo(20, -14);
      ctx.lineTo(12, 0);
      ctx.lineTo(-18, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(-10, -26, 6, 3);
    } else if (kind === 'phantom') {
      // Cyber Samurai Phantom
      ctx.fillStyle = '#312E81';
      ctx.strokeStyle = '#C084FC';
      ctx.lineWidth = 2;
      rRect(ctx, -11, -54, 22, 48, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#E879F9';
      ctx.fillRect(-7, -46, 10, 3);
      // Phantom katana
      ctx.strokeStyle = '#F43F5E';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-6, -28);
      ctx.lineTo(-28, -42);
      ctx.stroke();
    } else if (kind === 'golem') {
      // Heavy Mech Golem
      ctx.fillStyle = '#1E293B';
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 2.4;
      rRect(ctx, -18, -58, 36, 56, 7);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#F43F5E';
      ctx.fillRect(-10, -46, 20, 5);
    } else {
      // Void Wyvern
      const flap = Math.sin(elapsed * 11) * 10;
      ctx.fillStyle = '#4C1D95';
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-18, -28);
      ctx.lineTo(0, -46 + flap * 0.4);
      ctx.lineTo(24, -22 - flap);
      ctx.lineTo(10, -14);
      ctx.lineTo(-14, -14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FDE047';
      ctx.beginPath();
      ctx.arc(-10, -26, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function drawBossCanvas(ctx, kind, x, y, elapsed, telegraphing = false) {
    const palette = {
      boss_neon: { body: '#0F172A', trim: '#06B6D4', core: '#22D3EE', cape: '#1D4ED8' },
      boss_matrix: { body: '#1E1B4B', trim: '#A855F7', core: '#E879F9', cape: '#6D28D9' },
      boss_abyss: { body: '#082F49', trim: '#38BDF8', core: '#67E8F9', cape: '#0369A1' },
      boss_magma: { body: '#450A0A', trim: '#F97316', core: '#FACC15', cape: '#BE123C' },
      boss_chrono: { body: '#172554', trim: '#FACC15', core: '#38BDF8', cape: '#4338CA' },
      boss_astral: { body: '#09090B', trim: '#FDE047', core: '#F43F5E', cape: '#7C3AED' }
    }[kind] || { body: '#0F172A', trim: '#06B6D4', core: '#22D3EE', cape: '#4F46E5' };

    const floatY = Math.sin(elapsed * 3.5) * 6;
    ctx.save();
    ctx.translate(x, y + floatY);

    // Parry Telegraph Flare
    if (telegraphing) {
      const pulse = 1 + Math.sin(elapsed * 30) * 0.14;
      ctx.strokeStyle = '#FACC15';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, -68, 66 * pulse, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#FACC15';
      ctx.font = '900 14px "Noto Sans TC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('⚡ 紅光預警 · 撳彈反破盾!', 0, -148);
    }

    // Towering Energy Aura Rings
    ctx.strokeStyle = palette.trim;
    ctx.lineWidth = 2;
    ctx.globalAlpha = 0.45;
    ctx.beginPath();
    ctx.arc(0, -66, 54, elapsed * 1.4, elapsed * 1.4 + Math.PI * 1.3);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Demon Lord Wings / Floating Runes
    ctx.fillStyle = palette.cape;
    ctx.strokeStyle = palette.trim;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-12, -88);
    ctx.lineTo(54, -124);
    ctx.lineTo(42, -58);
    ctx.lineTo(54, -22);
    ctx.lineTo(12, -48);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Armored Boss Torso
    ctx.fillStyle = palette.body;
    ctx.strokeStyle = palette.trim;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-26, -12);
    ctx.lineTo(-32, -96);
    ctx.lineTo(0, -118);
    ctx.lineTo(32, -96);
    ctx.lineTo(26, -12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Crowned Horned Helmet & Glowing Core
    ctx.fillStyle = palette.core;
    ctx.beginPath();
    ctx.arc(0, -68, 12, 0, Math.PI * 2);
    ctx.fill();

    // Sharp visor eyes
    ctx.fillStyle = '#F43F5E';
    ctx.fillRect(-16, -98, 12, 4);
    ctx.fillRect(4, -98, 12, 4);

    // Towering Boss Greatsword
    ctx.fillStyle = palette.trim;
    ctx.beginPath();
    ctx.moveTo(-28, -56);
    ctx.lineTo(-68, -108);
    ctx.lineTo(-56, -42);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  function getRoleSvg(role, size = 54) {
    const t = getTheme(role);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 80 80">
      <defs>
        <linearGradient id="bg_${role}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#070B14"/>
          <stop offset="100%" stop-color="${t.secondary}"/>
        </linearGradient>
      </defs>
      <rect width="80" height="80" rx="16" fill="url(#bg_${role})" stroke="${t.primary}" stroke-width="2.5"/>
      <!-- Aura Slash -->
      <path d="M12 66 L66 14" stroke="${t.blade}" stroke-width="3.5" stroke-opacity="0.7" stroke-linecap="round"/>
      <!-- Cape / Shoulders (5.5 head bust) -->
      <path d="M18 76 L26 48 L54 48 L62 76 Z" fill="#0F172A" stroke="${t.primary}" stroke-width="2"/>
      <path d="M36 48 L44 48 L41 72 L39 72 Z" fill="${t.primary}"/>
      <!-- Sharp anime jaw -->
      <path d="M29 24 L51 24 L52 36 L42 45 L34 44 L28 35 Z" fill="#FED7AA" stroke="#0F172A" stroke-width="1.5"/>
      <!-- Intense eyes -->
      <polygon points="33,31 39,30 38,34 34,34" fill="${t.eye}"/>
      <polygon points="43,30 49,31 48,34 44,34" fill="${t.eye}"/>
      <!-- Spiky flowing hair -->
      <path d="M24 32 L18 19 L29 17 L30 9 L41 14 L50 8 L55 18 L63 22 L53 26 L44 20 L35 25 L29 21 Z" fill="${t.hair}" stroke="${t.hairHi}" stroke-width="1.5"/>
    </svg>`;
  }

  function getSummonSvg(summonId, level = 1, size = 50) {
    const map = {
      tiger: { bg: '#082F49', stroke: '#22D3EE', tag: '⚡ 白虎' },
      phoenix: { bg: '#450A0A', stroke: '#FB923C', tag: '🔥 朱雀' },
      mechadrake: { bg: '#0F172A', stroke: '#38BDF8', tag: '💠 機龍' },
      ninetails: { bg: '#2E1065', stroke: '#C084FC', tag: '🌌 九尾' }
    };
    const m = map[summonId] || map.tiger;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 80 80">
      <rect width="80" height="80" rx="16" fill="${m.bg}" stroke="${m.stroke}" stroke-width="2.5"/>
      <polygon points="40,14 60,34 52,58 28,58 20,34" fill="#0F172A" stroke="${m.stroke}" stroke-width="2.5"/>
      <circle cx="40" cy="37" r="9" fill="${m.stroke}"/>
      <text x="40" y="72" text-anchor="middle" font-size="11" font-weight="900" fill="#F8FAFC">Lv.${level}</text>
    </svg>`;
  }

  function getMonsterSvg(kind, size = 54) {
    const isBoss = String(kind).startsWith('boss_');
    const fill = isBoss ? '#450A0A' : kind === 'nemesis' ? '#31102F' : '#0F172A';
    const stroke = isBoss ? '#F43F5E' : kind === 'nemesis' ? '#FB7185' : '#06B6D4';
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 80 80">
      <rect width="80" height="80" rx="16" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>
      <polygon points="40,12 62,28 54,64 26,64 18,28" fill="#090D16" stroke="${stroke}" stroke-width="2.4"/>
      <polygon points="28,33 37,35 35,39 27,37" fill="#F43F5E"/>
      <polygon points="52,33 43,35 45,39 53,37" fill="#F43F5E"/>
      <circle cx="40" cy="50" r="6" fill="${stroke}"/>
    </svg>`;
  }

  return {
    ROLE_THEMES,
    drawHeroCanvas,
    drawCutInBanner,
    drawSummonCanvas,
    drawEnemyCanvas,
    drawBossCanvas,
    getRoleSvg,
    getSummonSvg,
    getMonsterSvg
  };
})();
