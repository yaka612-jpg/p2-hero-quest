/**
 * P6Sprites: Precision Tactical Anime & Mecha Vector Engine
 * Sharp 5.5-head-tall combat silhouettes, tactical lock-on reticles,
 * high-detail Canvas enemies & raid Bosses, and bespoke SVG illustrations
 * for every hero class, summon, monster species, and overlord boss.
 */
window.P6Sprites = (function () {
  const ROLE_THEMES = {
    blade: {
      name: '⚡ 蒼雷劍豪',
      primary: '#38BDF8',
      secondary: '#0369A1',
      hair: '#0F172A',
      hairHi: '#7DD3FC',
      cape: '#0284C7',
      eye: '#38BDF8',
      blade: '#BAE6FD',
      cutTitle: '蒼雷·瞬獄千鳥斬'
    },
    sniper: {
      name: '🎯 量子狙擊手',
      primary: '#2DD4BF',
      secondary: '#0F766E',
      hair: '#CBD5E1',
      hairHi: '#F8FAFC',
      cape: '#1E293B',
      eye: '#38BDF8',
      blade: '#5EEAD4',
      cutTitle: '零式量子貫穿砲'
    },
    pyro: {
      name: '🔥 紅蓮魔導師',
      primary: '#F97316',
      secondary: '#B91C1C',
      hair: '#7F1D1D',
      hairHi: '#FB923C',
      cape: '#991B1B',
      eye: '#FBBF24',
      blade: '#FDBA74',
      cutTitle: '紅蓮業火流星陣'
    },
    valkyrie: {
      name: '🦾 幻影機甲師',
      primary: '#E2E8F0',
      secondary: '#0284C7',
      hair: '#38BDF8',
      hairHi: '#E0F2FE',
      cape: '#0369A1',
      eye: '#38BDF8',
      blade: '#E0F2FE',
      cutTitle: '極限光翼超載斬'
    },
    assassin: {
      name: '🌙 暗影刺客',
      primary: '#E11D48',
      secondary: '#1E293B',
      hair: '#0F172A',
      hairHi: '#FDA4AF',
      cape: '#881337',
      eye: '#FB7185',
      blade: '#FDA4AF',
      cutTitle: '虛空影舞·破界刃'
    },
    dragon: {
      name: '🐉 星穹龍騎士',
      primary: '#F59E0B',
      secondary: '#1D4ED8',
      hair: '#FEF08A',
      hairHi: '#FFFFFF',
      cape: '#1E3A8A',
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
    ctx.fillStyle = 'rgba(2, 6, 23, 0.45)';
    ctx.beginPath();
    ctx.ellipse(x, groundY + 4, rx * scale, 4.5 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawTargetReticle(ctx, cx, cy, r, elapsed, color = '#FBBF24') {
    const rot = elapsed * 2.8;
    const pulse = 1 + Math.sin(elapsed * 26) * 0.08;
    const rad = r * pulse;
    ctx.save();
    ctx.translate(cx, cy);

    // Outer dashed ring
    ctx.save();
    ctx.rotate(rot);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.setLineDash([7, 5]);
    ctx.beginPath();
    ctx.arc(0, 0, rad, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // 4 Corner precision brackets
    ctx.strokeStyle = '#F43F5E';
    ctx.lineWidth = 2.6;
    const b = rad * 0.78;
    const len = 8;
    [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1]
    ].forEach(([sx, sy]) => {
      ctx.beginPath();
      ctx.moveTo(sx * b - sx * len, sy * b);
      ctx.lineTo(sx * b, sy * b);
      ctx.lineTo(sx * b, sy * b - sy * len);
      ctx.stroke();
    });

    ctx.restore();
  }

  function drawHeroBody(ctx, role, level, x, y, anim, alpha = 1) {
    const t = getTheme(role);
    const elapsed = anim.elapsed || 0;
    const grounded = anim.grounded !== false;
    const lean = anim.dashTimer > 0 ? 0.34 : grounded ? 0.16 : 0.08;
    const stride = grounded ? Math.sin(elapsed * 13) : 0.55;
    const bob = grounded ? Math.abs(Math.cos(elapsed * 13)) * -3.5 : 0;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y + bob);
    ctx.rotate(lean);

    // 1. Dynamic Flowing Scarf / Coat / Valkyrie Aero-Wings
    const wave = Math.sin(elapsed * 10.5) * 7;
    if (role === 'valkyrie') {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.28)';
      ctx.strokeStyle = '#7DD3FC';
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

    // 2. Slim 5.5-Head-Tall Athletic Legs & Combat Greaves
    const backLegA = -stride * 0.55;
    const frontLegA = stride * 0.55;

    [
      { angle: backLegA, shade: '#1E293B', boot: '#334155' },
      { angle: frontLegA, shade: '#0F172A', boot: t.primary }
    ].forEach((leg) => {
      ctx.save();
      ctx.translate(0, -24);
      ctx.rotate(leg.angle);
      ctx.fillStyle = leg.shade;
      rRect(ctx, -4.5, 0, 9, 17, 4);
      ctx.fill();
      ctx.fillStyle = t.primary;
      ctx.fillRect(-3.5, 11, 7, 2.5);
      ctx.fillStyle = leg.boot;
      rRect(ctx, -4.5, 14, 11, 11, 3);
      ctx.fill();
      ctx.fillStyle = '#0B111E';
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

    // Inner chest trim / tie stripe
    ctx.fillStyle = t.secondary;
    ctx.beginPath();
    ctx.moveTo(-3.5, -48);
    ctx.lineTo(4.5, -48);
    ctx.lineTo(2, -26);
    ctx.lineTo(-2, -26);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = t.primary;
    ctx.fillRect(-7, -27, 14, 3);

    // 4. Sharp Anime Head & Focused Eyes
    ctx.save();
    ctx.translate(2, -62);
    ctx.fillStyle = '#FDBA74';
    ctx.fillRect(-3, 7, 6, 6);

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

    // Focused eye & highlight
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
      ctx.fillStyle = 'rgba(56, 189, 248, 0.35)';
      ctx.strokeStyle = '#7DD3FC';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-1, -3);
      ctx.lineTo(10, -3.5);
      ctx.lineTo(9, 2.5);
      ctx.lineTo(0, 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (role === 'assassin') {
      // Tactical obsidian-crimson half mask
      ctx.fillStyle = '#1E293B';
      ctx.beginPath();
      ctx.moveTo(-5, 2);
      ctx.lineTo(9, 1.5);
      ctx.lineTo(4, 9);
      ctx.lineTo(-3, 8);
      ctx.closePath();
      ctx.fill();
    }

    // Layered anime hair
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

    ctx.strokeStyle = t.hairHi;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-6, -11);
    ctx.lineTo(4, -12);
    ctx.lineTo(9, -6);
    ctx.stroke();

    if (role === 'dragon') {
      ctx.fillStyle = '#FBBF24';
      ctx.beginPath();
      ctx.moveTo(-2, -10);
      ctx.lineTo(-9, -22);
      ctx.lineTo(3, -12);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // 5. Front Arm & Detailed Class Weapon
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

    ctx.fillStyle = '#1E293B';
    ctx.strokeStyle = t.primary;
    ctx.lineWidth = 1.2;
    rRect(ctx, -2, -3, 14, 6, 3);
    ctx.fill();
    ctx.stroke();

    if (role === 'sniper') {
      ctx.fillStyle = '#0F172A';
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 1.6;
      rRect(ctx, 4, -5, 42, 7, 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#2DD4BF';
      ctx.fillRect(14, -3, 24, 2.5);
    } else if (role === 'pyro') {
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
      ctx.fillStyle = t.blade;
      ctx.beginPath();
      ctx.moveTo(10, 0);
      ctx.quadraticCurveTo(28, -6, 36, -14);
      ctx.lineTo(15, 4);
      ctx.closePath();
      ctx.fill();
    } else if (role === 'dragon') {
      ctx.strokeStyle = '#1D4ED8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-12, 10);
      ctx.lineTo(38, -22);
      ctx.stroke();
      ctx.fillStyle = '#FBBF24';
      ctx.beginPath();
      ctx.moveTo(35, -20);
      ctx.lineTo(50, -30);
      ctx.lineTo(41, -13);
      ctx.closePath();
      ctx.fill();
    } else {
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

    if (level >= 10 && alpha === 1) {
      ctx.strokeStyle = t.primary;
      ctx.lineWidth = 1.4;
      ctx.globalAlpha = 0.36;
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

    if (anim.dashTimer > 0) {
      drawHeroBody(ctx, role, level, x - 34, y, anim, 0.25);
      drawHeroBody(ctx, role, level, x - 17, y, anim, 0.48);
    }

    if (anim.hurtTimer > 0 && Math.floor(anim.elapsed * 20) % 2 === 0) {
      drawHeroBody(ctx, role, level, x, y, anim, 0.42);
    } else {
      drawHeroBody(ctx, role, level, x, y, anim, 1);
    }

    // Hexagonal Aegis Parry Shield Flash
    if (anim.dashTimer > 0) {
      ctx.save();
      ctx.strokeStyle = anim.parryTriggered ? '#FBBF24' : '#38BDF8';
      ctx.fillStyle = anim.parryTriggered ? 'rgba(251, 191, 36, 0.22)' : 'rgba(56, 189, 248, 0.16)';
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

    // 3-Stage Crescent Slash Arc
    if (anim.slashTimer > 0) {
      const stage = anim.comboStage || 1;
      const tier = anim.overdriveTier || 1;
      const arcColor = tier >= 4 ? '#FBBF24' : stage === 3 ? '#F43F5E' : stage === 2 ? '#38BDF8' : t.primary;
      ctx.save();
      ctx.strokeStyle = arcColor;
      ctx.shadowColor = arcColor;
      ctx.shadowBlur = 10;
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

    const cy = h * 0.48;
    ctx.fillStyle = 'rgba(11, 17, 30, 0.92)';
    ctx.beginPath();
    ctx.moveTo(0, cy - 48);
    ctx.lineTo(w, cy - 64);
    ctx.lineTo(w, cy + 48);
    ctx.lineTo(0, cy + 64);
    ctx.closePath();
    ctx.fill();

    // Crisp HUD Framing Stripes
    ctx.strokeStyle = t.primary;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, cy - 48);
    ctx.lineTo(w, cy - 64);
    ctx.moveTo(0, cy + 64);
    ctx.lineTo(w, cy + 48);
    ctx.stroke();

    ctx.strokeStyle = '#FBBF24';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, cy - 42);
    ctx.lineTo(w, cy - 58);
    ctx.stroke();

    // Precision kinetic scan lines
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.22)';
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 10; i++) {
      const ly = cy - 36 + i * 8;
      const sx = ((progress * 900 + i * 110) % w) - 80;
      ctx.beginPath();
      ctx.moveTo(sx, ly);
      ctx.lineTo(sx + 120, ly - 5);
      ctx.stroke();
    }

    ctx.fillStyle = '#FBBF24';
    ctx.font = `800 ${Math.max(18, Math.round(w * 0.04))}px "Inter", "Noto Sans TC", sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText(`⚡ 奧義覺醒 · ${customSkill || t.cutTitle}`, w * 0.5, cy + 2);

    ctx.fillStyle = '#CBD5E1';
    ctx.font = '700 12px "Inter", "Noto Sans TC", sans-serif';
    ctx.fillText(`${t.name} · 全場破防精準必殺`, w * 0.5, cy + 26);

    ctx.restore();
  }

  function drawSummonCanvas(ctx, summonId, level, x, y, elapsed) {
    const hover = Math.sin(elapsed * 5.2) * 5;
    const lv = level || 1;
    const evolved = lv >= 5;
    const sovereign = lv >= 10;

    ctx.save();
    ctx.translate(x, y + hover);

    if (sovereign) {
      ctx.strokeStyle = '#FBBF24';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(0, 0, 22, 9, -0.3, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (summonId === 'tiger') {
      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 2;
      rRect(ctx, -13, -10, 26, 17, 7);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0284C7';
      ctx.beginPath();
      ctx.moveTo(-10, -10);
      ctx.lineTo(-14, -18);
      ctx.lineTo(-3, -11);
      ctx.moveTo(10, -10);
      ctx.lineTo(14, -18);
      ctx.lineTo(3, -11);
      ctx.fill();
      ctx.fillStyle = '#38BDF8';
      ctx.fillRect(-5, -4, 4, 3);
      ctx.fillRect(4, -4, 4, 3);
    } else if (summonId === 'phoenix') {
      const wing = Math.sin(elapsed * 14) * 7;
      ctx.fillStyle = '#FB923C';
      ctx.strokeStyle = '#E11D48';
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
      for (let i = -2; i <= 2; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#38BDF8' : '#FBBF24';
        ctx.beginPath();
        ctx.ellipse(-12, i * 4, 12, 3.2, i * 0.28, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(2, -1, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.fillStyle = '#0F172A';
      ctx.strokeStyle = '#38BDF8';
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
      ctx.fillStyle = '#FBBF24';
      ctx.fillRect(6, -5, 5, 3);
    }

    if (evolved) {
      ctx.fillStyle = '#FDE047';
      ctx.font = '800 10px sans-serif';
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

    // Tactical Lock-on Reticle during Parry Telegraph Window
    if (enemy.telegraphing) {
      drawTargetReticle(ctx, 0, -32, 34, elapsed, '#FBBF24');
      ctx.fillStyle = '#FBBF24';
      ctx.font = '800 12px "Inter", "Noto Sans TC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('⚡ 彈反 PARRY', 0, -74);
    }

    if (kind === 'nemesis') {
      // Split Armored Rift Knight ("心魔裂隙精英")
      ctx.fillStyle = '#4C0519';
      ctx.beginPath();
      ctx.moveTo(4, -52);
      ctx.lineTo(24, -18);
      ctx.lineTo(10, -4);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#0F172A';
      ctx.strokeStyle = '#F43F5E';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-14, 0);
      ctx.lineTo(-11, -56);
      ctx.lineTo(0, -72);
      ctx.lineTo(12, -56);
      ctx.lineTo(14, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Shoulder plates & horn crest
      ctx.fillStyle = '#1E293B';
      ctx.fillRect(-17, -48, 8, 14);
      ctx.fillRect(9, -48, 8, 14);
      ctx.fillStyle = '#FB7185';
      ctx.fillRect(-8, -56, 13, 3.5);
      ctx.fillStyle = '#FBBF24';
      ctx.font = '800 12px "Inter", "Noto Sans TC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('【破】心魔精英', 0, -84);
    } else if (kind === 'drone') {
      // Stealth Quad-Rotor Tactical Scanner
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-24, -34);
      ctx.lineTo(24, -34);
      ctx.stroke();
      const rotorW = 8 + Math.sin(elapsed * 40) * 5;
      ctx.fillStyle = '#38BDF8';
      ctx.fillRect(-24 - rotorW / 2, -37, rotorW, 2.5);
      ctx.fillRect(24 - rotorW / 2, -37, rotorW, 2.5);

      ctx.fillStyle = '#111927';
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 2;
      rRect(ctx, -16, -34, 32, 20, 7);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#F43F5E';
      ctx.beginPath();
      ctx.arc(-5, -24, 4.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (kind === 'hound') {
      // Cyber-Wolf Mech Hound
      ctx.fillStyle = '#0F172A';
      ctx.strokeStyle = '#FB923C';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-24, -10);
      ctx.lineTo(-14, -34);
      ctx.lineTo(14, -29);
      ctx.lineTo(22, -14);
      ctx.lineTo(14, -1);
      ctx.lineTo(-18, -1);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Mechanical ears & glowing jaw
      ctx.fillStyle = '#FB923C';
      ctx.beginPath();
      ctx.moveTo(-14, -34);
      ctx.lineTo(-10, -44);
      ctx.lineTo(-5, -32);
      ctx.fill();
      ctx.fillStyle = '#FBBF24';
      ctx.fillRect(-16, -24, 7, 3);
      ctx.fillStyle = '#1E293B';
      ctx.fillRect(-15, -6, 6, 6);
      ctx.fillRect(8, -6, 6, 6);
    } else if (kind === 'phantom') {
      // Armored Ronin Visor Phantom
      ctx.fillStyle = '#111927';
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 2;
      rRect(ctx, -11, -56, 22, 50, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1E293B';
      ctx.beginPath();
      ctx.moveTo(-14, -48);
      ctx.lineTo(14, -48);
      ctx.lineTo(10, -34);
      ctx.lineTo(-10, -34);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#F43F5E';
      ctx.fillRect(-8, -46, 12, 3);
      // Crimson katana slash
      ctx.strokeStyle = '#FB7185';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-6, -28);
      ctx.lineTo(-30, -44);
      ctx.stroke();
    } else if (kind === 'golem') {
      // Heavy Titan Siege Mech
      ctx.fillStyle = '#111927';
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 2.4;
      rRect(ctx, -19, -60, 38, 58, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#334155';
      ctx.fillRect(-23, -52, 8, 20);
      ctx.fillRect(15, -52, 8, 20);
      ctx.fillStyle = '#F43F5E';
      ctx.fillRect(-10, -48, 20, 5);
      ctx.fillStyle = '#FBBF24';
      ctx.beginPath();
      ctx.arc(0, -28, 6, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Biomechanical Winged Wyvern
      const flap = Math.sin(elapsed * 11) * 10;
      ctx.fillStyle = '#0F172A';
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-20, -26);
      ctx.lineTo(-2, -46 + flap * 0.4);
      ctx.lineTo(26, -22 - flap);
      ctx.lineTo(12, -13);
      ctx.lineTo(-14, -14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FBBF24';
      ctx.beginPath();
      ctx.arc(-11, -25, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function drawBossCanvas(ctx, kind, x, y, elapsed, telegraphing = false) {
    const palette = {
      boss_neon: { body: '#0F172A', trim: '#38BDF8', core: '#7DD3FC', cape: '#0369A1' },
      boss_matrix: { body: '#0A1E24', trim: '#2DD4BF', core: '#99F6E4', cape: '#0F766E' },
      boss_abyss: { body: '#082032', trim: '#0EA5E9', core: '#BAE6FD', cape: '#075985' },
      boss_magma: { body: '#290C11', trim: '#F97316', core: '#FBBF24', cape: '#991B1B' },
      boss_chrono: { body: '#101B36', trim: '#FBBF24', core: '#38BDF8', cape: '#1D4ED8' },
      boss_astral: { body: '#0B111E', trim: '#FBBF24', core: '#F43F5E', cape: '#1E293B' }
    }[kind] || { body: '#0F172A', trim: '#38BDF8', core: '#7DD3FC', cape: '#0369A1' };

    const floatY = Math.sin(elapsed * 3.5) * 6;
    ctx.save();
    ctx.translate(x, y + floatY);

    if (telegraphing) {
      drawTargetReticle(ctx, 0, -68, 66, elapsed, '#FBBF24');
      ctx.fillStyle = '#FBBF24';
      ctx.font = '800 13px "Inter", "Noto Sans TC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('⚡ 紅光預警 · 撳彈反破盾!', 0, -148);
    }

    // Precision Orbital Tactical Ring
    ctx.strokeStyle = palette.trim;
    ctx.lineWidth = 1.8;
    ctx.globalAlpha = 0.45;
    ctx.beginPath();
    ctx.arc(0, -66, 56, elapsed * 1.4, elapsed * 1.4 + Math.PI * 1.3);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Armored Wing Thrusters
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

    // Heavy Armored Torso + Dual Pauldrons
    ctx.fillStyle = palette.body;
    ctx.strokeStyle = palette.trim;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-26, -12);
    ctx.lineTo(-34, -96);
    ctx.lineTo(0, -120);
    ctx.lineTo(34, -96);
    ctx.lineTo(26, -12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#1E293B';
    ctx.fillRect(-38, -96, 12, 24);
    ctx.fillRect(26, -96, 12, 24);

    // Reactor Core
    ctx.fillStyle = palette.core;
    ctx.beginPath();
    ctx.arc(0, -68, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Dual Visor Optics
    ctx.fillStyle = '#F43F5E';
    ctx.fillRect(-16, -98, 12, 4);
    ctx.fillRect(4, -98, 12, 4);

    // Towering Greatsword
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
    const uid = `r_${role}_${Math.random().toString(36).slice(2, 6)}`;
    let extra = '';
    if (role === 'sniper' || role === 'valkyrie') {
      extra = `<polygon points="34,29 53,27 51,34 34,34" fill="${t.primary}" fill-opacity="0.32" stroke="${t.primary}" stroke-width="1.2"/>`;
    } else if (role === 'assassin') {
      extra = `<polygon points="29,37 51,35 43,45 33,44" fill="#1E293B" stroke="${t.primary}" stroke-width="1.2"/>`;
    } else if (role === 'dragon') {
      extra = `<polygon points="27,21 19,8 32,16" fill="#FBBF24"/><polygon points="53,21 61,8 48,16" fill="#FBBF24"/>`;
    } else if (role === 'pyro') {
      extra = `<circle cx="62" cy="22" r="5" fill="#F97316" stroke="#FEF08A" stroke-width="1.5"/>`;
    } else {
      extra = `<line x1="16" y1="68" x2="66" y2="16" stroke="${t.blade}" stroke-width="3" stroke-linecap="round"/>`;
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 80 80">
      <defs>
        <linearGradient id="${uid}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1E3A5F"/>
          <stop offset="55%" stop-color="#0E4D82"/>
          <stop offset="100%" stop-color="#0284C7"/>
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="76" height="76" rx="12" fill="url(#${uid})" stroke="#BAE6FD" stroke-width="2.2"/>
      <path d="M4 15 Q40 3 76 15 V6 Q76 4 74 4 H6 Q4 4 4 6 Z" fill="#FFFFFF" fill-opacity="0.18"/>
      <path d="M8 14 V8 H14 M66 8 H72 V14 M8 66 V72 H14 M66 72 H72 V66" fill="none" stroke="#E0F2FE" stroke-width="1.5" stroke-opacity="0.85"/>
      <path d="M16 74 L25 48 L55 48 L64 74 Z" fill="#1E293B" stroke="${t.primary}" stroke-width="1.8"/>
      <path d="M35 48 L45 48 L42 71 L38 71 Z" fill="${t.primary}"/>
      <path d="M29 24 L51 24 L52 36 L42 45 L34 44 L28 35 Z" fill="#FED7AA" stroke="#0F172A" stroke-width="1.5"/>
      <polygon points="33,31 39,30 38,34 34,34" fill="${t.eye}"/>
      <polygon points="43,30 49,31 48,34 44,34" fill="${t.eye}"/>
      ${extra}
      <path d="M24 32 L18 19 L29 17 L30 9 L41 14 L50 8 L55 18 L63 22 L53 26 L44 20 L35 25 L29 21 Z" fill="${t.hair}" stroke="${t.hairHi}" stroke-width="1.4"/>
    </svg>`;
  }

  function getSummonSvg(summonId, level = 1, size = 50) {
    const uid = `s_${summonId}_${Math.random().toString(36).slice(2, 6)}`;
    let art = '';
    let stroke = '#BAE6FD';
    let bgStart = '#1E3A5F';
    let bgEnd = '#0284C7';

    if (summonId === 'tiger') {
      stroke = '#BAE6FD';
      art = `
        <polygon points="18,22 28,12 33,24" fill="#E2E8F0" stroke="#38BDF8" stroke-width="2"/>
        <polygon points="62,22 52,12 47,24" fill="#E2E8F0" stroke="#38BDF8" stroke-width="2"/>
        <polygon points="40,18 58,30 53,50 40,57 27,50 22,30" fill="#F8FAFC" stroke="#38BDF8" stroke-width="2.2"/>
        <path d="M36 22 L40 28 L44 22 M25 32 L33 34 M55 32 L47 34" stroke="#0284C7" stroke-width="2.5" stroke-linecap="round" fill="none"/>
        <polygon points="29,34 37,35 35,38" fill="#38BDF8"/>
        <polygon points="51,34 43,35 45,38" fill="#38BDF8"/>
        <polygon points="35,48 40,52 45,48 40,45" fill="#0F172A"/>
      `;
    } else if (summonId === 'phoenix') {
      stroke = '#FED7AA';
      bgStart = '#3B1E4A';
      bgEnd = '#0369A1';
      art = `
        <path d="M40 34 L12 16 L18 32 L10 42 L34 44 Z" fill="#F97316" stroke="#FBBF24" stroke-width="1.6"/>
        <path d="M40 34 L68 16 L62 32 L70 42 L46 44 Z" fill="#F97316" stroke="#FBBF24" stroke-width="1.6"/>
        <polygon points="40,13 47,26 40,52 33,26" fill="#FDE047" stroke="#E11D48" stroke-width="1.8"/>
        <circle cx="40" cy="30" r="6" fill="#FEF08A" stroke="#F97316" stroke-width="1.8"/>
      `;
    } else if (summonId === 'ninetails') {
      stroke = '#A5F3FC';
      bgStart = '#164E63';
      bgEnd = '#0284C7';
      art = `
        <path d="M40 44 L14 22 L24 44 M40 44 L16 38 L26 48 M40 44 L66 22 L56 44 M40 44 L64 38 L54 48" stroke="#7DD3FC" stroke-width="3" stroke-linecap="round" fill="none"/>
        <polygon points="26,26 30,13 36,24" fill="#F8FAFC" stroke="#2DD4BF" stroke-width="1.8"/>
        <polygon points="54,26 50,13 44,24" fill="#F8FAFC" stroke="#2DD4BF" stroke-width="1.8"/>
        <polygon points="40,22 53,32 45,51 35,51 27,32" fill="#F8FAFC" stroke="#2DD4BF" stroke-width="2"/>
        <line x1="31" y1="35" x2="37" y2="37" stroke="#E11D48" stroke-width="2.4" stroke-linecap="round"/>
        <line x1="49" y1="35" x2="43" y2="37" stroke="#E11D48" stroke-width="2.4" stroke-linecap="round"/>
      `;
    } else {
      stroke = '#BAE6FD';
      bgStart = '#1E3A5F';
      bgEnd = '#0369A1';
      art = `
        <polygon points="24,22 14,10 31,18" fill="#FBBF24"/>
        <polygon points="56,22 66,10 49,18" fill="#FBBF24"/>
        <polygon points="40,14 57,26 51,50 40,57 29,50 23,26" fill="#1E293B" stroke="#7DD3FC" stroke-width="2.2"/>
        <polygon points="30,30 37,33 35,36 29,34" fill="#FBBF24"/>
        <polygon points="50,30 43,33 45,36 51,34" fill="#FBBF24"/>
        <circle cx="40" cy="45" r="5" fill="#38BDF8" stroke="#E0F2FE" stroke-width="1.4"/>
      `;
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 80 80">
      <defs>
        <linearGradient id="${uid}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bgStart}"/>
          <stop offset="100%" stop-color="${bgEnd}"/>
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="76" height="76" rx="12" fill="url(#${uid})" stroke="${stroke}" stroke-width="2.2"/>
      <path d="M4 15 Q40 3 76 15 V6 Q76 4 74 4 H6 Q4 4 4 6 Z" fill="#FFFFFF" fill-opacity="0.16"/>
      ${art}
      <rect x="18" y="60" width="44" height="14" rx="4" fill="#0F172A" fill-opacity="0.78" stroke="${stroke}" stroke-width="1.1"/>
      <text x="40" y="70" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="800" fill="#F8FAFC">LV.${level}</text>
    </svg>`;
  }

  function getMonsterSvg(kind, size = 54) {
    const isBoss = String(kind).startsWith('boss_');
    const uid = `m_${kind}_${Math.random().toString(36).slice(2, 6)}`;
    let bgStart = '#1E3A5F';
    let bgEnd = '#0284C7';
    let stroke = '#BAE6FD';
    let art = '';

    if (isBoss) {
      bgStart = '#3B1D4A';
      bgEnd = '#0369A1';
      stroke = '#FDA4AF';
      art = `
        <polygon points="18,32 10,14 28,22" fill="#FBBF24"/>
        <polygon points="62,32 70,14 52,22" fill="#FBBF24"/>
        <polygon points="40,12 62,28 56,64 24,64 18,28" fill="#1E293B" stroke="#F43F5E" stroke-width="2.4"/>
        <rect x="25" y="31" width="12" height="4" fill="#F43F5E"/>
        <rect x="43" y="31" width="12" height="4" fill="#F43F5E"/>
        <circle cx="40" cy="50" r="8" fill="#FB923C" stroke="#FDE047" stroke-width="1.8"/>
      `;
    } else if (kind === 'nemesis') {
      bgStart = '#312E81';
      bgEnd = '#0284C7';
      stroke = '#FDA4AF';
      art = `
        <polygon points="40,11 58,27 52,65 28,65 22,27" fill="#1E293B" stroke="#FB7185" stroke-width="2.4"/>
        <polygon points="27,31 37,34 35,38 26,35" fill="#FBBF24"/>
        <polygon points="53,31 43,34 45,38 54,35" fill="#FBBF24"/>
        <path d="M32 50 L40 44 L48 50 L40 58 Z" fill="#F43F5E"/>
      `;
    } else if (kind === 'drone') {
      stroke = '#BAE6FD';
      art = `
        <line x1="12" y1="26" x2="68" y2="26" stroke="#CBD5E1" stroke-width="3"/>
        <rect x="10" y="21" width="14" height="3" rx="1.5" fill="#38BDF8"/>
        <rect x="56" y="21" width="14" height="3" rx="1.5" fill="#38BDF8"/>
        <rect x="20" y="28" width="40" height="28" rx="9" fill="#1E293B" stroke="#7DD3FC" stroke-width="2.4"/>
        <circle cx="40" cy="42" r="9" fill="#0F172A" stroke="#F43F5E" stroke-width="2.5"/>
        <circle cx="40" cy="42" r="4" fill="#F43F5E"/>
      `;
    } else if (kind === 'hound') {
      stroke = '#FED7AA';
      art = `
        <polygon points="20,26 24,14 34,24" fill="#FB923C"/>
        <polygon points="60,26 56,14 46,24" fill="#FB923C"/>
        <polygon points="18,28 62,28 54,58 40,65 26,58" fill="#1E293B" stroke="#FB923C" stroke-width="2.2"/>
        <polygon points="26,38 37,40 34,44 26,42" fill="#FBBF24"/>
        <polygon points="54,38 43,40 46,44 54,42" fill="#FBBF24"/>
        <polygon points="34,53 46,53 40,59" fill="#F43F5E"/>
      `;
    } else if (kind === 'phantom') {
      stroke = '#99F6E4';
      art = `
        <rect x="24" y="16" width="32" height="50" rx="8" fill="#1E293B" stroke="#2DD4BF" stroke-width="2.2"/>
        <polygon points="20,30 60,30 54,44 26,44" fill="#0F172A"/>
        <rect x="29" y="34" width="22" height="4" fill="#F43F5E"/>
        <line x1="16" y1="62" x2="64" y2="20" stroke="#FB7185" stroke-width="3" stroke-linecap="round"/>
      `;
    } else if (kind === 'golem') {
      stroke = '#FDE68A';
      art = `
        <rect x="14" y="22" width="10" height="24" rx="3" fill="#475569" stroke="#F59E0B" stroke-width="1.5"/>
        <rect x="56" y="22" width="10" height="24" rx="3" fill="#475569" stroke="#F59E0B" stroke-width="1.5"/>
        <rect x="22" y="16" width="36" height="48" rx="7" fill="#1E293B" stroke="#F59E0B" stroke-width="2.4"/>
        <rect x="28" y="28" width="24" height="6" rx="2" fill="#F43F5E"/>
        <circle cx="40" cy="48" r="7" fill="#FBBF24"/>
      `;
    } else {
      stroke = '#BAE6FD';
      art = `
        <polygon points="40,42 10,20 18,44" fill="#334155" stroke="#7DD3FC" stroke-width="2"/>
        <polygon points="40,42 70,20 62,44" fill="#334155" stroke="#7DD3FC" stroke-width="2"/>
        <polygon points="40,18 52,36 46,60 34,60 28,36" fill="#1E293B" stroke="#7DD3FC" stroke-width="2.2"/>
        <circle cx="35" cy="36" r="3" fill="#FBBF24"/>
        <circle cx="45" cy="36" r="3" fill="#FBBF24"/>
      `;
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 80 80">
      <defs>
        <linearGradient id="${uid}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bgStart}"/>
          <stop offset="100%" stop-color="${bgEnd}"/>
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="76" height="76" rx="12" fill="url(#${uid})" stroke="${stroke}" stroke-width="2.2"/>
      <path d="M4 15 Q40 3 76 15 V6 Q76 4 74 4 H6 Q4 4 4 6 Z" fill="#FFFFFF" fill-opacity="0.16"/>
      ${art}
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
