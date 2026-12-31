/**
 * HeroSprites: Q 版卡通繪本風 (Chibi Storybook Cel-Shaded Vector Art)
 * Renders expressive 2-head-tall chibi heroes, VIP baby dragon, 4 monsters, hurdle,
 * and 4 towering mid-run Bosses on Canvas 2D and crisp SVG portraits.
 */
window.HeroSprites = (function () {
  const INK = '#1E293B';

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

  let shadowSprite = null;
  function getShadowSprite() {
    if (shadowSprite) return shadowSprite;
    const c = document.createElement('canvas');
    c.width = 96;
    c.height = 96;
    const g2 = c.getContext('2d');
    const g = g2.createRadialGradient(48, 48, 7, 48, 48, 48);
    g.addColorStop(0, 'rgba(15, 23, 42, 1)');
    g.addColorStop(0.6, 'rgba(15, 23, 42, 0.55)');
    g.addColorStop(1, 'rgba(15, 23, 42, 0)');
    g2.fillStyle = g;
    g2.fillRect(0, 0, 96, 96);
    shadowSprite = c;
    return c;
  }

  function drawGroundShadow(ctx, x, groundY, rx, jumpHeight = 0) {
    const scale = Math.max(0.42, 1 - jumpHeight / 170);
    const r = Math.max(4, rx * scale * 1.15);
    const alpha = 0.34 * Math.max(0.45, scale);
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.drawImage(getShadowSprite(), x + 3 - r, groundY + 4 - r * 0.3, r * 2, r * 0.6);
    ctx.restore();
  }

  function drawChibiEyesAndBlush(ctx, cx, cy, elapsed, angry = false, eyeColor = '#0F172A') {
    const blinking = (elapsed % 3.5) > 3.36;
    // Rosy pink cheeks
    ctx.fillStyle = 'rgba(251, 113, 133, 0.56)';
    ctx.beginPath();
    ctx.ellipse(cx - 4, cy + 4, 3.6, 2.1, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 9, cy + 4, 3.6, 2.1, 0, 0, Math.PI * 2);
    ctx.fill();

    if (blinking) {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx - 3, cy);
      ctx.lineTo(cx + 1, cy);
      ctx.moveTo(cx + 5, cy);
      ctx.lineTo(cx + 9, cy);
      ctx.stroke();
    } else {
      // Sparkling oval chibi eyes (forward-3/4 view)
      [cx - 1, cx + 6.5].forEach((ex) => {
        ctx.fillStyle = eyeColor;
        ctx.beginPath();
        ctx.ellipse(ex, cy, 2.3, 3.1, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(ex + 0.7, cy - 1.1, 1.0, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    if (angry) {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cx - 3.5, cy - 4.5);
      ctx.lineTo(cx + 1.5, cy - 3);
      ctx.moveTo(cx + 9, cy - 4.5);
      ctx.lineTo(cx + 4.5, cy - 3);
      ctx.stroke();
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.ellipse(cx + 3, cy + 5.2, 2.5, 1.8, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx + 3, cy + 4.2, 2.4, 0.1, Math.PI - 0.1);
      ctx.stroke();
    }
  }

  function drawPetCanvas(ctx, petId, petLevel, dx, dy, elapsed) {
    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    const flap = Math.sin(elapsed * 12) * 5;
    const lv = petLevel || 1;

    // Lv.5+ Evolution Golden Halo / Mini Crown
    if (lv >= 5) {
      ctx.save();
      ctx.strokeStyle = lv >= 9 ? '#FACC15' : '#FBBF24';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(dx + 3, dy - 22, 9, 3.2, 0, 0, Math.PI * 2);
      ctx.stroke();
      if (lv >= 9) {
        ctx.fillStyle = '#FACC15';
        ctx.beginPath();
        ctx.arc(dx + 3, dy - 22, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if (petId === 'pet_fairy') {
      // Forest Leaf Fairy Chick (mint green + translucent wings + leaf sprout)
      ctx.fillStyle = 'rgba(186, 230, 253, 0.8)';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(dx - 8, dy - 3 + flap * 0.6, 8, 4.5, -0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#86EFAC';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(dx + 2, dy, 10.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Belly highlight
      ctx.fillStyle = '#ECFDF5';
      ctx.beginPath();
      ctx.ellipse(dx + 4, dy + 3, 5.5, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Leaf sprout on head
      ctx.strokeStyle = '#15803D';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(dx + 2, dy - 10);
      ctx.lineTo(dx + 2, dy - 16);
      ctx.stroke();
      ctx.fillStyle = '#22C55E';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(dx + 6, dy - 16, 5, 2.6, -0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Rosy cheeks & cute eyes
      ctx.fillStyle = 'rgba(251, 113, 133, 0.6)';
      ctx.beginPath();
      ctx.arc(dx - 1, dy + 1, 2.3, 0, Math.PI * 2);
      ctx.arc(dx + 8, dy + 1, 2.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(dx + 1, dy - 2, 1.9, 0, Math.PI * 2);
      ctx.arc(dx + 7, dy - 2, 1.9, 0, Math.PI * 2);
      ctx.fill();
    } else if (petId === 'pet_owl') {
      // Wisdom Scholar Owl (brown body + round glasses + scholar cap)
      ctx.fillStyle = '#92400E';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(dx - 8, dy + flap * 0.5, 7, 5, -0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#B45309';
      ctx.beginPath();
      ctx.ellipse(dx + 2, dy + 1, 10.5, 11, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#FEF3C7';
      ctx.beginPath();
      ctx.ellipse(dx + 3, dy + 4, 6.5, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      // Glasses
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 1.6;
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(dx, dy - 4, 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(dx + 7, dy - 4, 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(dx + 0.5, dy - 4, 1.6, 0, Math.PI * 2);
      ctx.arc(dx + 7.5, dy - 4, 1.6, 0, Math.PI * 2);
      ctx.fill();

      // Beak
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.moveTo(dx + 2.5, dy - 2);
      ctx.lineTo(dx + 5.5, dy - 2);
      ctx.lineTo(dx + 4, dy + 1.5);
      ctx.closePath();
      ctx.fill();

      // Mini scholar mortarboard
      ctx.fillStyle = '#1E293B';
      ctx.beginPath();
      ctx.moveTo(dx - 6, dy - 12);
      ctx.lineTo(dx + 3, dy - 16);
      ctx.lineTo(dx + 12, dy - 12);
      ctx.lineTo(dx + 3, dy - 9);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#FACC15';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(dx + 10, dy - 12);
      ctx.lineTo(dx + 11, dy - 7);
      ctx.stroke();
    } else if (petId === 'vip_unicorn') {
      // Starlight Winged Unicorn (pearlescent white + pink mane + golden horn)
      ctx.fillStyle = '#FBCFE8';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(dx - 3, dy - 1);
      ctx.lineTo(dx - 15, dy - 11 + flap * 0.8);
      ctx.lineTo(dx - 7, dy + 3);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.ellipse(dx + 1, dy + 2, 10, 8.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Pink mane
      ctx.fillStyle = '#F472B6';
      ctx.beginPath();
      ctx.arc(dx - 2, dy - 7, 4.5, 0, Math.PI * 2);
      ctx.arc(dx - 5, dy - 2, 3.8, 0, Math.PI * 2);
      ctx.fill();

      // Head
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(dx + 5, dy - 7, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Golden spiral horn
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.moveTo(dx + 5, dy - 14);
      ctx.lineTo(dx + 9, dy - 23);
      ctx.lineTo(dx + 9.5, dy - 13);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Rosy blush & eye
      ctx.fillStyle = 'rgba(251, 113, 133, 0.55)';
      ctx.beginPath();
      ctx.arc(dx + 7, dy - 4, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(dx + 7.5, dy - 8, 2.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(dx + 8.1, dy - 8.8, 0.8, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // vip_dragon: Baby Fire Dragon
      ctx.strokeStyle = '#EA580C';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(dx - 8, dy + 4);
      ctx.quadraticCurveTo(dx - 16, dy + 6, dx - 18, dy - 1);
      ctx.stroke();
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(dx - 19, dy - 3, 4.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#FB923C';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(dx - 2, dy - 2);
      ctx.lineTo(dx - 14, dy - 13 + flap);
      ctx.lineTo(dx - 6, dy - 1);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.ellipse(dx, dy + 2, 10, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#FEF3C7';
      ctx.beginPath();
      ctx.ellipse(dx + 3, dy + 4, 5.5, 5, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.arc(dx + 4, dy - 7, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.moveTo(dx + 1, dy - 13);
      ctx.lineTo(dx - 2, dy - 20);
      ctx.lineTo(dx + 5, dy - 14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(dx + 7, dy - 8, 2.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(dx + 7.6, dy - 8.8, 0.8, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function drawDragonPetCanvas(ctx, dx, dy, elapsed) {
    drawPetCanvas(ctx, 'vip_dragon', 1, dx, dy, elapsed);
  }

  function drawHeroCanvas(ctx, hero, config, groundY, elapsed) {
    const lv = config.level || 1;
    const role = config.roleId || 'knight';
    const jumpHeight = Math.max(0, groundY - hero.y);
    drawGroundShadow(ctx, hero.x, groundY, 19, jumpHeight);

    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    if (hero.invulnTimer > 0 && Math.floor(hero.invulnTimer * 16) % 2 === 0) {
      ctx.globalAlpha = 0.48;
    }

    const bob = hero.y >= groundY - 1 ? Math.sin(hero.stride) * 2.4 : 0;
    const x = hero.x;
    const y = hero.y + bob;
    const lean = role === 'ninja' ? 0.14 : 0.04;
    const battling = hero.slashTimer > 0;

    ctx.translate(x, y);
    ctx.rotate(lean);

    // Companion Pet floating behind hero
    const activePet = config.petId !== undefined
      ? config.petId
      : (config.vipActive && config.dragonEquipped ? 'vip_dragon' : '');
    if (activePet) {
      drawPetCanvas(ctx, activePet, config.petLevel || 1, -28, -50 + Math.sin(elapsed * 5) * 4, elapsed);
    }

    // Back accessories (Cape, Twin Scarf, Quiver, Jetpack)
    if (role === 'mecha') {
      ctx.fillStyle = '#475569';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      rRect(ctx, -18, -32, 9, 16, 3);
      ctx.fill();
      ctx.stroke();
      if (jumpHeight > 4) {
        ctx.fillStyle = '#38BDF8';
        ctx.beginPath();
        ctx.moveTo(-16, -16);
        ctx.lineTo(-10, -16);
        ctx.lineTo(-13, -4 - Math.random() * 6);
        ctx.closePath();
        ctx.fill();
      }
    } else if (role === 'archer') {
      // Quiver + arrow feathers
      ctx.fillStyle = '#92400E';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      rRect(ctx, -16, -34, 8, 17, 3);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#EF4444';
      ctx.fillRect(-15, -39, 3, 5);
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(-11, -38, 3, 4);
    } else if (role === 'ninja') {
      // Flowing twin crimson headband tails
      const wave = Math.sin(hero.stride * 1.4) * 5;
      ctx.fillStyle = '#EF4444';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-11, -46);
      ctx.quadraticCurveTo(-24, -49 + wave, -32, -41 - wave);
      ctx.lineTo(-27, -36 - wave);
      ctx.quadraticCurveTo(-19, -42 + wave, -10, -41);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (lv >= 3 || config.capeEquipped || role === 'mage') {
      const wave = Math.sin(hero.stride * 1.3) * 4;
      ctx.fillStyle = role === 'mage' ? '#0284C7' : lv >= 5 ? '#DC2626' : '#EA580C';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-9, -30);
      ctx.quadraticCurveTo(-24, -22 + wave, -27, -9 + wave);
      ctx.lineTo(-9, -11);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Chibi Rounded Boots
    const legSwing = Math.sin(hero.stride * 1.35) * 6;
    const bootColor =
      role === 'archer' ? '#78350F' :
      role === 'mage' ? '#0369A1' :
      role === 'mecha' ? '#0284C7' :
      role === 'panda' ? '#0F172A' : '#334155';

    ctx.lineWidth = 2.2;
    ctx.strokeStyle = INK;
    [-4 - legSwing * 0.5, 4 + legSwing * 0.5].forEach((bx, idx) => {
      const by = idx === 0 ? -7 + Math.max(0, legSwing * 0.4) : -7 + Math.max(0, -legSwing * 0.4);
      ctx.fillStyle = bootColor;
      rRect(ctx, bx - 4.5, by, 10, 7.5, 3.5);
      ctx.fill();
      ctx.stroke();
    });

    // Chibi Body
    const bodyColors = {
      knight: lv >= 5 ? '#F59E0B' : lv >= 3 ? '#0EA5E9' : '#3B82F6',
      archer: '#16A34A',
      mage: '#0EA5E9',
      mecha: '#E2E8F0',
      ninja: '#1E293B',
      panda: '#FFFFFF'
    };
    ctx.fillStyle = bodyColors[role] || '#3B82F6';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    rRect(ctx, -12, -31, 24, 21, 7);
    ctx.fill();
    ctx.stroke();

    // Body details
    if (role === 'panda') {
      // Red/Gold Chinese Kung-Fu vest + Jade belt
      ctx.fillStyle = '#DC2626';
      rRect(ctx, -11, -30, 22, 14, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(-11, -17, 22, 4);
      ctx.fillStyle = '#10B981';
      ctx.beginPath();
      ctx.arc(2, -15, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (role === 'mecha') {
      ctx.fillStyle = '#0284C7';
      rRect(ctx, -8, -28, 17, 9, 3);
      ctx.fill();
      ctx.fillStyle = '#22D3EE';
      ctx.beginPath();
      ctx.arc(2, -23, 3.2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Belt + buckle
      ctx.fillStyle = role === 'ninja' ? '#EF4444' : '#92400E';
      ctx.fillRect(-11, -17, 22, 4);
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(0, -18, 5, 6);
    }

    // Left shield / left hand for Knight
    if (role === 'knight') {
      ctx.fillStyle = lv >= 5 ? '#FACC15' : '#0EA5E9';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(-9, -20, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FEF3C7';
      ctx.beginPath();
      ctx.arc(-9, -20, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Chibi Head (big expressive 2-head-tall ratio!)
    const headY = -44;
    if (role === 'panda') {
      // Fluffy black ears
      ctx.fillStyle = '#0F172A';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(-10, headY - 12, 5.5, 0, Math.PI * 2);
      ctx.arc(10, headY - 12, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // White chubby head
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.ellipse(0, headY, 15.5, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Green martial headband
      ctx.fillStyle = '#16A34A';
      rRect(ctx, -14, headY - 10, 28, 4.5, 2);
      ctx.fill();
      ctx.stroke();

      // Black eye patches + sparkling eyes + cute nose
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.ellipse(-2, headY - 1, 4.4, 5.2, -0.2, 0, Math.PI * 2);
      ctx.ellipse(8.5, headY - 1, 4.2, 5.0, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(-1, headY - 2, 1.5, 0, Math.PI * 2);
      ctx.arc(9, headY - 2, 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(251, 113, 133, 0.6)';
      ctx.beginPath();
      ctx.ellipse(-6, headY + 5, 3, 2, 0, 0, Math.PI * 2);
      ctx.ellipse(11, headY + 5, 3, 2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.ellipse(3.5, headY + 3, 2.2, 1.5, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (role === 'mecha') {
      // Gundam Chibi Helmet
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.4;
      rRect(ctx, -14, headY - 13, 28, 25, 9);
      ctx.fill();
      ctx.stroke();
      // Dark glowing visor
      ctx.fillStyle = '#0F172A';
      rRect(ctx, -8, headY - 5, 20, 9, 3);
      ctx.fill();
      ctx.fillStyle = '#22D3EE';
      ctx.fillRect(-3, headY - 2, 5, 3.5);
      ctx.fillRect(5, headY - 2, 5, 3.5);
      // Golden V-fin antenna
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.moveTo(0, headY - 9);
      ctx.lineTo(-13, headY - 21);
      ctx.lineTo(-2, headY - 13);
      ctx.lineTo(13, headY - 21);
      ctx.lineTo(3, headY - 9);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      // Elf ears for archer
      if (role === 'archer') {
        ctx.fillStyle = '#FDE68A';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-12, headY);
        ctx.lineTo(-20, headY - 5);
        ctx.lineTo(-13, headY + 5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      // Chibi skin head
      ctx.fillStyle = '#FDE68A';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, headY, 14.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Ninja lower face mask
      if (role === 'ninja') {
        ctx.fillStyle = '#1E293B';
        ctx.beginPath();
        ctx.arc(0, headY + 1, 14, 0.15, Math.PI - 0.15);
        ctx.fill();
      }

      drawChibiEyesAndBlush(ctx, -1, headY, elapsed, battling || role === 'ninja');

      // Hats / Helmets / Hair
      if (role === 'mage') {
        // Honey-gold twin curls
        ctx.fillStyle = '#FBBF24';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(-13, headY + 3, 5, 0, Math.PI * 2);
        ctx.arc(11, headY + 3, 4.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Pointed starry witch hat
        ctx.fillStyle = '#1D4ED8';
        ctx.beginPath();
        ctx.moveTo(-19, headY - 7);
        ctx.lineTo(18, headY - 7);
        ctx.quadraticCurveTo(6, headY - 22, -5, headY - 32);
        ctx.quadraticCurveTo(-12, headY - 18, -19, headY - 7);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#FACC15';
        ctx.fillRect(-13, headY - 11, 26, 4);
      } else if (role === 'archer') {
        // Chestnut bangs
        ctx.fillStyle = '#92400E';
        ctx.beginPath();
        ctx.arc(0, headY - 5, 13, Math.PI, 0);
        ctx.fill();
        // Green Robin Hood cap + red feather
        ctx.fillStyle = '#15803D';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(-16, headY - 6);
        ctx.quadraticCurveTo(0, headY - 23, 15, headY - 7);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#EF4444';
        ctx.beginPath();
        ctx.ellipse(-10, headY - 18, 7, 3, -0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (role === 'ninja') {
        ctx.fillStyle = '#0F172A';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(0, headY - 4, 14.5, Math.PI, 0);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#EF4444';
        ctx.fillRect(-14, headY - 11, 28, 4.5);
        ctx.fillStyle = '#CBD5E1';
        rRect(ctx, -4, headY - 11, 10, 4.5, 1);
        ctx.fill();
      } else {
        // Knight Helmet + Wing + Gem + Lv.3+ Crown
        ctx.fillStyle = lv >= 5 ? '#D97706' : '#2563EB';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(0, headY - 4, 14.5, Math.PI, 0);
        ctx.fill();
        ctx.stroke();
        // Gloss highlight
        ctx.strokeStyle = 'rgba(255,255,255,0.65)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(-2, headY - 6, 10, Math.PI * 1.15, Math.PI * 1.55);
        ctx.stroke();
        // Side silver wing
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(-13, headY - 7);
        ctx.lineTo(-22, headY - 15);
        ctx.lineTo(-15, headY - 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        if (lv >= 3) {
          ctx.fillStyle = '#FACC15';
          ctx.beginPath();
          ctx.moveTo(-6, headY - 16);
          ctx.lineTo(-4, headY - 24);
          ctx.lineTo(0, headY - 18);
          ctx.lineTo(4, headY - 24);
          ctx.lineTo(6, headY - 16);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
      }
    }

    // Winter Scholar Exam Gear Overlay (🎓 學士方帽 + ❄️ 冰藍狀元圍巾)
    if (config && config.examTheme) {
      const scarfWave = Math.sin(elapsed * 11) * 3.5;
      // Fluttering ice-cyan & gold scholar scarf around neck
      ctx.save();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.8;
      ctx.fillStyle = '#0EA5E9';
      ctx.beginPath();
      ctx.moveTo(-10, headY + 11);
      ctx.quadraticCurveTo(-24, headY + 13 + scarfWave, -30, headY + 21 + scarfWave);
      ctx.lineTo(-22, headY + 25 + scarfWave);
      ctx.quadraticCurveTo(-16, headY + 19, -8, headY + 16);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Gold trim stripe on scarf tail
      ctx.strokeStyle = '#FACC15';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-25, headY + 20 + scarfWave);
      ctx.lineTo(-20, headY + 23 + scarfWave);
      ctx.stroke();
      // Neck collar
      ctx.fillStyle = '#38BDF8';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.8;
      rRect(ctx, -11, headY + 10, 22, 6, 3);
      ctx.fill();
      ctx.stroke();

      // Graduation mortarboard cap perched atop hero head
      const capY = headY - 14;
      ctx.fillStyle = '#0F172A';
      rRect(ctx, -10, capY - 2, 20, 6, 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0369A1';
      ctx.beginPath();
      ctx.moveTo(0, capY - 10);
      ctx.lineTo(18, capY - 4);
      ctx.lineTo(0, capY + 2);
      ctx.lineTo(-18, capY - 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Golden center button & swinging tassel
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(0, capY - 4, 2.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FACC15';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, capY - 4);
      ctx.lineTo(14, capY - 3);
      ctx.lineTo(16 + Math.sin(elapsed * 9) * 1.5, capY + 6);
      ctx.stroke();
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.arc(16 + Math.sin(elapsed * 9) * 1.5, capY + 7, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Weapons & Slash Arc
    const hasThunder = config.vipActive && config.thunderSwordEquipped;
    ctx.save();
    ctx.translate(12, -21);
    ctx.rotate(battling ? 1.18 : -0.4);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;

    if (config && config.examTheme) {
      // ✏️ 金色神筆巨劍 (Golden Exam Pencil-Sword with ice-crystal tip)
      // Pink eraser end
      ctx.fillStyle = '#FB7185';
      rRect(ctx, -3.5, 0, 7, 6, 2);
      ctx.fill();
      ctx.stroke();
      // Silver ferrule
      ctx.fillStyle = '#CBD5E1';
      ctx.fillRect(-3.5, -3, 7, 4);
      ctx.strokeRect(-3.5, -3, 7, 4);
      // Golden barrel
      ctx.fillStyle = '#FACC15';
      rRect(ctx, -3.5, -24, 7, 22, 1.5);
      ctx.fill();
      ctx.stroke();
      // Wood cone tip
      ctx.fillStyle = '#FDE68A';
      ctx.beginPath();
      ctx.moveTo(-3.5, -24);
      ctx.lineTo(0, -33);
      ctx.lineTo(3.5, -24);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Glowing cyan crystal graphite tip
      ctx.fillStyle = '#0EA5E9';
      ctx.beginPath();
      ctx.moveTo(-1.5, -29);
      ctx.lineTo(0, -34);
      ctx.lineTo(1.5, -29);
      ctx.closePath();
      ctx.fill();
      // Guard crossbar
      ctx.fillStyle = '#0284C7';
      rRect(ctx, -6, -5, 12, 4, 2);
      ctx.fill();
      ctx.stroke();
    } else if (role === 'archer') {
      ctx.strokeStyle = '#92400E';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(0, -6, 14, -Math.PI * 0.45, Math.PI * 0.45);
      ctx.stroke();
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(2, -19);
      ctx.lineTo(2, 7);
      ctx.stroke();
    } else if (role === 'mage') {
      ctx.fillStyle = '#92400E';
      rRect(ctx, -2, -22, 4.5, 24, 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(0.5, -25, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (role === 'mecha') {
      ctx.fillStyle = '#06B6D4';
      rRect(ctx, -2, -16, 10, 18, 3);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FEF08A';
      ctx.beginPath();
      ctx.arc(3, -17, 3.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (role === 'panda') {
      ctx.fillStyle = '#22C55E';
      rRect(ctx, -2.5, -26, 5, 30, 2.5);
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.fillStyle = hasThunder ? '#FACC15' : role === 'ninja' ? '#FB923C' : lv >= 4 ? '#F97316' : '#F1F5F9';
      ctx.beginPath();
      ctx.moveTo(-3, 0);
      ctx.lineTo(-3, -23);
      ctx.lineTo(0.5, -29);
      ctx.lineTo(4, -23);
      ctx.lineTo(4, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#B45309';
      rRect(ctx, -5, -3, 11, 5, 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();

    if (battling) {
      const arcColor = (config && config.examTheme)
        ? '#38BDF8'
        : role === 'archer' ? '#22C55E' : role === 'mage' ? '#38BDF8' : role === 'mecha' ? '#06B6D4' : role === 'ninja' ? '#F97316' : '#FACC15';
      ctx.strokeStyle = arcColor;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(16, -24, 34, -Math.PI * 0.45, Math.PI * 0.42);
      ctx.stroke();
      ctx.strokeStyle = (config && config.examTheme) ? '#FEF08A' : '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(17, -24, 30, -Math.PI * 0.38, Math.PI * 0.35);
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawMonsterCanvas(ctx, m, groundY, elapsed) {
    const jumpH = m.type === 'bat' ? Math.max(0, groundY - m.y) : Math.max(0, groundY - m.y);
    drawGroundShadow(ctx, m.x, groundY, m.w * 0.46, jumpH);

    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    if (m.hitFlash > 0) ctx.globalAlpha = 0.65;
    const x = m.x;
    const y = m.y;

    if (m.type === 'hurdle') {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.2;
      ctx.fillStyle = '#92400E';
      rRect(ctx, x - 12, y - 35, 7, 35, 2);
      ctx.fill();
      ctx.stroke();
      rRect(ctx, x + 5, y - 35, 7, 35, 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#F59E0B';
      rRect(ctx, x - 17, y - 31, 34, 10, 3);
      ctx.fill();
      ctx.stroke();
      // Vine leaf
      ctx.fillStyle = '#22C55E';
      ctx.beginPath();
      ctx.ellipse(x - 10, y - 16, 5, 3, -0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      return;
    }

    if (m.type === 'slime') {
      const sq = Math.sin(m.anim) * 3;
      ctx.fillStyle = '#22C55E';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.3;
      ctx.beginPath();
      ctx.ellipse(x, y - 14, 19 + sq, 16 - sq * 0.5, 0, Math.PI, 0);
      ctx.lineTo(x + 19 + sq, y);
      ctx.quadraticCurveTo(x, y + 2, x - 19 - sq, y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Glossy jelly highlight
      ctx.strokeStyle = 'rgba(255,255,255,0.75)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(x - 4, y - 15, 11, Math.PI * 1.15, Math.PI * 1.55);
      ctx.stroke();
      // Cute face + ω mouth
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(x - 7, y - 14, 2.4, 0, Math.PI * 2);
      ctx.arc(x + 3, y - 14, 2.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(x - 7.5, y - 15, 0.9, 0, Math.PI * 2);
      ctx.arc(x + 2.5, y - 15, 0.9, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(x - 4, y - 10, 2, 0, Math.PI);
      ctx.arc(x, y - 10, 2, 0, Math.PI);
      ctx.stroke();
    } else if (m.type === 'mushroom') {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.2;
      ctx.fillStyle = '#FEF3C7';
      rRect(ctx, x - 11, y - 22, 22, 22, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.ellipse(x, y - 22, 20, 15, 0, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(x - 8, y - 29, 3.8, 0, Math.PI * 2);
      ctx.arc(x + 6, y - 28, 3.2, 0, Math.PI * 2);
      ctx.arc(x, y - 33, 2.5, 0, Math.PI * 2);
      ctx.fill();
      // Angry brows & fang
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(x - 5, y - 13, 2.2, 0, Math.PI * 2);
      ctx.arc(x + 4, y - 13, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(x - 8, y - 17);
      ctx.lineTo(x - 2, y - 15);
      ctx.moveTo(x + 7, y - 17);
      ctx.lineTo(x + 1, y - 15);
      ctx.stroke();
    } else if (m.type === 'bat') {
      const wing = Math.sin(m.anim * 2.2) * 11;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.2;
      ctx.fillStyle = '#4C1D95';
      ctx.beginPath();
      ctx.moveTo(x, y - 16);
      ctx.quadraticCurveTo(x - 14, y - 28 + wing, x - 24, y - 18 + wing);
      ctx.lineTo(x - 10, y - 9);
      ctx.lineTo(x + 10, y - 9);
      ctx.lineTo(x + 24, y - 18 + wing);
      ctx.quadraticCurveTo(x + 14, y - 28 + wing, x, y - 16);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#312E81';
      ctx.beginPath();
      ctx.arc(x, y - 16, 11.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Horns
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.moveTo(x - 7, y - 25);
      ctx.lineTo(x - 11, y - 33);
      ctx.lineTo(x - 3, y - 27);
      ctx.moveTo(x + 7, y - 25);
      ctx.lineTo(x + 11, y - 33);
      ctx.lineTo(x + 3, y - 27);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(x - 4, y - 17, 2.3, 0, Math.PI * 2);
      ctx.arc(x + 3, y - 17, 2.3, 0, Math.PI * 2);
      ctx.fill();
      // Little white fangs
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(x - 4, y - 11);
      ctx.lineTo(x - 2, y - 7);
      ctx.lineTo(x, y - 11);
      ctx.moveTo(x + 1, y - 11);
      ctx.lineTo(x + 3, y - 7);
      ctx.lineTo(x + 5, y - 11);
      ctx.fill();
    } else if (m.type === 'goblin') {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.3;
      // Body
      ctx.fillStyle = '#15803D';
      rRect(ctx, x - 15, y - 34, 30, 34, 7);
      ctx.fill();
      ctx.stroke();
      // Head + ears
      ctx.fillStyle = '#22C55E';
      ctx.beginPath();
      ctx.moveTo(x + 10, y - 44);
      ctx.lineTo(x + 20, y - 48);
      ctx.lineTo(x + 11, y - 39);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, y - 42, 12.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Iron Helmet
      ctx.fillStyle = '#64748B';
      ctx.beginPath();
      ctx.arc(x, y - 45, 13, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      // Eyes & Tusk
      ctx.fillStyle = '#FEF08A';
      ctx.beginPath();
      ctx.arc(x - 5, y - 42, 2.4, 0, Math.PI * 2);
      ctx.arc(x + 3, y - 42, 2.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(x - 5, y - 34);
      ctx.lineTo(x - 3, y - 39);
      ctx.lineTo(x - 1, y - 34);
      ctx.fill();
      // Riveted Iron Shield
      ctx.fillStyle = '#94A3B8';
      ctx.beginPath();
      ctx.arc(x - 14, y - 20, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#CBD5E1';
      ctx.beginPath();
      ctx.arc(x - 14, y - 20, 4, 0, Math.PI * 2);
      ctx.fill();
    } else if (m.type === 'penguin') {
      // Ice Crystal Penguin
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.2;
      ctx.fillStyle = '#1E3A8A';
      ctx.beginPath();
      ctx.ellipse(x, y - 18, 15, 18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.ellipse(x - 2, y - 15, 10, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      // Ice Crystal Crown
      ctx.fillStyle = '#38BDF8';
      ctx.beginPath();
      ctx.moveTo(x - 6, y - 34);
      ctx.lineTo(x, y - 44);
      ctx.lineTo(x + 6, y - 34);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Rosy blush, eyes & orange beak
      ctx.fillStyle = 'rgba(251, 113, 133, 0.58)';
      ctx.beginPath();
      ctx.arc(x - 8, y - 20, 2.5, 0, Math.PI * 2);
      ctx.arc(x + 4, y - 20, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(x - 6, y - 24, 2.3, 0, Math.PI * 2);
      ctx.arc(x + 2, y - 24, 2.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#F97316';
      ctx.beginPath();
      ctx.moveTo(x - 6, y - 20);
      ctx.lineTo(x - 1, y - 20);
      ctx.lineTo(x - 4, y - 15);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (m.type === 'scorpion') {
      // Desert Amethyst Scorpion
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.2;
      // Tail + glowing amber stinger
      ctx.fillStyle = '#7E22CE';
      ctx.beginPath();
      ctx.arc(x + 12, y - 24, 9, -Math.PI * 0.4, Math.PI * 0.5);
      ctx.lineWidth = 6;
      ctx.strokeStyle = '#7E22CE';
      ctx.stroke();
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = INK;
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(x + 12, y - 34, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Crystal body + pincers
      ctx.fillStyle = '#9333EA';
      rRect(ctx, x - 16, y - 22, 30, 20, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#A855F7';
      ctx.beginPath();
      ctx.arc(x - 18, y - 14, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(x - 9, y - 14, 2.2, 0, Math.PI * 2);
      ctx.arc(x - 2, y - 14, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    if (m.hp < m.maxHp || m.type === 'goblin') {
      const bw = 36;
      const bx = x - bw / 2;
      const by = y - m.h - 12;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.65)';
      rRect(ctx, bx - 1, by - 1, bw + 2, 7, 3);
      ctx.fill();
      ctx.fillStyle = '#EF4444';
      rRect(ctx, bx, by, bw * Math.max(0, m.hp / m.maxHp), 5, 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawBossCanvas(ctx, b, groundY, elapsed) {
    drawGroundShadow(ctx, b.x, groundY, b.w * 0.52, Math.max(0, groundY - b.y));
    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    if (b.hitFlash > 0) ctx.globalAlpha = 0.6;
    const x = b.x;
    const y = b.y + Math.sin(b.anim) * 3;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.8;

    if (b.kind === 'boss_slime') {
      // Giant Royal Slime King
      ctx.fillStyle = '#16A34A';
      ctx.beginPath();
      ctx.ellipse(x, y - 28, 38, 32, 0, Math.PI, 0);
      ctx.lineTo(x + 38, y);
      ctx.quadraticCurveTo(x, y + 4, x - 38, y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255,255,255,0.65)';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(x - 10, y - 30, 20, Math.PI * 1.12, Math.PI * 1.52);
      ctx.stroke();

      // Jeweled Golden Crown
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.5;
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.moveTo(x - 20, y - 56);
      ctx.lineTo(x - 16, y - 76);
      ctx.lineTo(x - 5, y - 62);
      ctx.lineTo(x, y - 79);
      ctx.lineTo(x + 5, y - 62);
      ctx.lineTo(x + 16, y - 76);
      ctx.lineTo(x + 20, y - 56);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.arc(x, y - 63, 3.5, 0, Math.PI * 2);
      ctx.fill();

      // Fierce eyes & Curly royal mustache
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(x - 14, y - 36, 4.2, 0, Math.PI * 2);
      ctx.arc(x + 4, y - 36, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.ellipse(x - 12, y - 24, 9, 4, -0.2, 0, Math.PI * 2);
      ctx.ellipse(x + 2, y - 24, 9, 4, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (b.kind === 'boss_bull') {
      // Minotaur Warlord
      ctx.fillStyle = '#B91C1C';
      rRect(ctx, x - 30, y - 62, 60, 62, 12);
      ctx.fill();
      ctx.stroke();
      // Flame mane
      ctx.fillStyle = '#F97316';
      ctx.beginPath();
      ctx.arc(x + 12, y - 60, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Head & Curved Horns
      ctx.fillStyle = '#7F1D1D';
      rRect(ctx, x - 22, y - 82, 44, 28, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FEF3C7';
      ctx.beginPath();
      ctx.moveTo(x - 18, y - 76);
      ctx.quadraticCurveTo(x - 38, y - 86, x - 32, y - 102);
      ctx.lineTo(x - 12, y - 80);
      ctx.moveTo(x + 18, y - 76);
      ctx.quadraticCurveTo(x + 38, y - 86, x + 32, y - 102);
      ctx.lineTo(x + 12, y - 80);
      ctx.fill();
      ctx.stroke();
      // Eyes & Golden Nose Ring
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(x - 11, y - 71, 3.5, 0, Math.PI * 2);
      ctx.arc(x + 4, y - 71, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FACC15';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(x - 4, y - 58, 5.5, 0, Math.PI * 2);
      ctx.stroke();
      // Battle Axe
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.4;
      ctx.fillStyle = '#94A3B8';
      ctx.beginPath();
      ctx.ellipse(x - 34, y - 40 + Math.sin(elapsed * 6) * 4, 10, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (b.kind === 'boss_ice') {
      // Crystal Ice Golem King
      ctx.fillStyle = '#0284C7';
      rRect(ctx, x - 34, y - 66, 68, 66, 14);
      ctx.fill();
      ctx.stroke();
      // Frost belly armor
      ctx.fillStyle = '#BAE6FD';
      rRect(ctx, x - 22, y - 48, 44, 34, 8);
      ctx.fill();
      ctx.stroke();
      // Icicle Crown + Faceted Head
      ctx.fillStyle = '#38BDF8';
      rRect(ctx, x - 24, y - 88, 48, 28, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#E0F2FE';
      ctx.beginPath();
      ctx.moveTo(x - 18, y - 88);
      ctx.lineTo(x - 12, y - 104);
      ctx.lineTo(x - 4, y - 88);
      ctx.lineTo(x, y - 108);
      ctx.lineTo(x + 4, y - 88);
      ctx.lineTo(x + 12, y - 104);
      ctx.lineTo(x + 18, y - 88);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Glowing Cyan Eyes
      ctx.fillStyle = '#0F172A';
      rRect(ctx, x - 18, y - 80, 36, 10, 4);
      ctx.fill();
      ctx.fillStyle = '#22D3EE';
      ctx.beginPath();
      ctx.arc(x - 8, y - 75, 3.2, 0, Math.PI * 2);
      ctx.arc(x + 6, y - 75, 3.2, 0, Math.PI * 2);
      ctx.fill();
      // Floating Ice Fist
      ctx.fillStyle = '#7DD3FC';
      rRect(ctx, x - 48, y - 46 + Math.sin(elapsed * 5) * 6, 18, 20, 6);
      ctx.fill();
      ctx.stroke();
    } else if (b.kind === 'boss_sphinx') {
      // Golden Pharaoh Sphinx Golem
      ctx.fillStyle = '#D97706';
      rRect(ctx, x - 32, y - 64, 64, 64, 14);
      ctx.fill();
      ctx.stroke();
      // Blue-Gold Nemes Headdress
      ctx.fillStyle = '#1D4ED8';
      ctx.beginPath();
      ctx.moveTo(x - 28, y - 84);
      ctx.lineTo(x + 28, y - 84);
      ctx.lineTo(x + 36, y - 50);
      ctx.lineTo(x - 36, y - 50);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(x - 28, y - 74, 56, 5);
      ctx.fillRect(x - 32, y - 62, 64, 5);
      // Golden Face & Ruby Forehead Jewel
      ctx.fillStyle = '#FBBF24';
      rRect(ctx, x - 20, y - 84, 40, 30, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.arc(x, y - 82, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Glowing Emerald Eyes
      ctx.fillStyle = '#10B981';
      ctx.beginPath();
      ctx.arc(x - 8, y - 70, 3.6, 0, Math.PI * 2);
      ctx.arc(x + 6, y - 70, 3.6, 0, Math.PI * 2);
      ctx.fill();
      // Royal Gold Chestplate
      ctx.fillStyle = '#FEF08A';
      ctx.beginPath();
      ctx.arc(x - 2, y - 34, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (b.kind === 'boss_dragon') {
      const wing = Math.sin(b.anim * 1.8) * 14;
      ctx.fillStyle = '#475569';
      ctx.beginPath();
      ctx.moveTo(x + 4, y - 50);
      ctx.quadraticCurveTo(x + 36, y - 92 + wing, x + 46, y - 62 + wing);
      ctx.lineTo(x + 26, y - 34);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#334155';
      rRect(ctx, x - 26, y - 64, 52, 64, 12);
      ctx.fill();
      ctx.stroke();
      // Glowing Cyan Chest Core
      ctx.fillStyle = '#22D3EE';
      ctx.beginPath();
      ctx.arc(x - 8, y - 36, 9, 0, Math.PI * 2);
      ctx.fill();
      // Bone Skull Head
      ctx.fillStyle = '#E2E8F0';
      rRect(ctx, x - 34, y - 84, 42, 26, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.arc(x - 21, y - 72, 4, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Chaos Mecha Titan
      ctx.fillStyle = '#334155';
      rRect(ctx, x - 34, y - 78, 68, 78, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#F59E0B';
      rRect(ctx, x - 26, y - 94, 52, 24, 7);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0F172A';
      rRect(ctx, x - 20, y - 88, 36, 10, 3);
      ctx.fill();
      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.arc(x - 10 + Math.sin(elapsed * 5) * 6, y - 83, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(x - 6, y - 44, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    ctx.restore();
  }

  function buildPetBadgeMarkup(opts = {}) {
    const pid = opts.petId !== undefined
      ? opts.petId
      : (opts.vipActive && opts.dragonEquipped ? 'vip_dragon' : '');
    if (!pid) return '';
    if (pid === 'pet_fairy') {
      return '<circle cx="11" cy="17" r="6" fill="#86EFAC" stroke="#1E293B" stroke-width="1.5"/><ellipse cx="14" cy="9" rx="3.5" ry="1.8" fill="#22C55E" stroke="#1E293B" stroke-width="1"/><circle cx="13" cy="16" r="1.4" fill="#0F172A"/>';
    }
    if (pid === 'pet_owl') {
      return '<circle cx="11" cy="17" r="6" fill="#B45309" stroke="#1E293B" stroke-width="1.5"/><polygon points="5,11 11,8 17,11 11,13" fill="#1E293B"/><circle cx="9.5" cy="16.5" r="2" fill="#FFFFFF" stroke="#0F172A" stroke-width="1"/><circle cx="13" cy="16.5" r="2" fill="#FFFFFF" stroke="#0F172A" stroke-width="1"/>';
    }
    if (pid === 'vip_unicorn') {
      return '<circle cx="11" cy="17" r="6" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.5"/><polygon points="10,12 13,5 14,12" fill="#FACC15" stroke="#1E293B" stroke-width="1"/><circle cx="13" cy="16" r="1.4" fill="#0F172A"/>';
    }
    return '<circle cx="11" cy="17" r="6" fill="#EF4444" stroke="#1E293B" stroke-width="1.5"/><polygon points="7,13 3,6 10,10" fill="#FACC15" stroke="#1E293B" stroke-width="1"/><circle cx="13" cy="15.5" r="1.5" fill="#0F172A"/>';
  }

  function buildScholarOverlayMarkup() {
    // 🎓 學士方帽 + ❄️ 冰藍金邊圍巾 + ✏️ 神筆法杖
    return (
      '<rect x="21" y="36" width="22" height="5.5" rx="2.7" fill="#38BDF8" stroke="#1E293B" stroke-width="1.6"/>' +
      '<path d="M24 41 L19 49 L25 50 L28 41 Z" fill="#0EA5E9" stroke="#1E293B" stroke-width="1.5"/>' +
      '<line x1="21" y1="47" x2="25" y2="48" stroke="#FACC15" stroke-width="1.8"/>' +
      '<rect x="23" y="10" width="18" height="5" rx="1.8" fill="#0F172A" stroke="#1E293B" stroke-width="1.5"/>' +
      '<polygon points="32,2 49,9 32,15 15,9" fill="#0369A1" stroke="#1E293B" stroke-width="1.8"/>' +
      '<circle cx="32" cy="9" r="2" fill="#FACC15"/>' +
      '<polyline points="32,9 45,10 47,19" fill="none" stroke="#FACC15" stroke-width="2" stroke-linecap="round"/>' +
      '<circle cx="47" cy="20" r="2.3" fill="#F59E0B" stroke="#1E293B" stroke-width="1"/>' +
      '<g transform="translate(52,36) rotate(14)">' +
        '<rect x="-3" y="-14" width="6" height="19" rx="1.2" fill="#FACC15" stroke="#1E293B" stroke-width="1.6"/>' +
        '<rect x="-3" y="5" width="6" height="4.5" rx="1.2" fill="#FB7185" stroke="#1E293B" stroke-width="1.5"/>' +
        '<rect x="-3" y="3" width="6" height="2.6" fill="#CBD5E1" stroke="#1E293B" stroke-width="1.2"/>' +
        '<polygon points="-3,-14 0,-22 3,-14" fill="#FDE68A" stroke="#1E293B" stroke-width="1.5"/>' +
        '<polygon points="-1.4,-18 0,-22.5 1.4,-18" fill="#0EA5E9"/>' +
      '</g>' +
      '<path d="M12 7 l1.3 2.8 3 .4-2.2 2.1.5 3-2.6-1.4-2.6 1.4.5-3-2.2-2.1 3-.4z" fill="#38BDF8" stroke="#0369A1" stroke-width="0.8"/>'
    );
  }

  function buildRoleSvg(roleId, size = 50, opts = {}) {
    const lv = opts.level || 1;
    const petBadge = buildPetBadgeMarkup(opts);
    const examOverlay = opts.examTheme ? buildScholarOverlayMarkup() : '';
    let inner = '';
    if (roleId === 'archer') {
      inner = `<polygon points="18,24 10,18 17,30" fill="#FDE68A" stroke="#1E293B" stroke-width="1.8"/><circle cx="32" cy="25" r="12.5" fill="#FDE68A" stroke="#1E293B" stroke-width="2.2"/><path d="M18 22 Q32 7 46 21 Z" fill="#15803D" stroke="#1E293B" stroke-width="2"/><ellipse cx="22" cy="11" rx="6" ry="2.6" transform="rotate(-25 22 11)" fill="#EF4444" stroke="#1E293B" stroke-width="1.5"/><circle cx="29" cy="25" r="2.2" fill="#0F172A"/><circle cx="37" cy="25" r="2.2" fill="#0F172A"/><ellipse cx="26" cy="29" rx="2.5" ry="1.5" fill="#FB7185" opacity="0.6"/><ellipse cx="40" cy="29" rx="2.5" ry="1.5" fill="#FB7185" opacity="0.6"/><rect x="22" y="38" width="20" height="18" rx="6" fill="#16A34A" stroke="#1E293B" stroke-width="2.2"/>${opts.examTheme ? '' : '<path d="M47 17 Q57 31 47 45" fill="none" stroke="#92400E" stroke-width="3" stroke-linecap="round"/><line x1="43" y1="31" x2="56" y2="31" stroke="#F59E0B" stroke-width="2.5"/>'}`;
    } else if (roleId === 'mage') {
      inner = `<circle cx="19" cy="30" r="4.5" fill="#FBBF24" stroke="#1E293B" stroke-width="1.8"/><circle cx="44" cy="30" r="4.5" fill="#FBBF24" stroke="#1E293B" stroke-width="1.8"/><circle cx="32" cy="27" r="12" fill="#FDE68A" stroke="#1E293B" stroke-width="2.2"/>${opts.examTheme ? '' : '<path d="M13 20 L49 20 Q39 9 27 3 Q20 12 13 20 Z" fill="#1D4ED8" stroke="#1E293B" stroke-width="2"/><rect x="20" y="16" width="24" height="4" fill="#FACC15"/>'}<circle cx="29" cy="27" r="2.2" fill="#0F172A"/><circle cx="36" cy="27" r="2.2" fill="#0F172A"/><ellipse cx="26" cy="31" rx="2.6" ry="1.5" fill="#FB7185" opacity="0.6"/><ellipse cx="39" cy="31" rx="2.6" ry="1.5" fill="#FB7185" opacity="0.6"/><rect x="22" y="39" width="20" height="17" rx="6" fill="#0EA5E9" stroke="#1E293B" stroke-width="2.2"/>${opts.examTheme ? '' : '<line x1="49" y1="22" x2="49" y2="49" stroke="#92400E" stroke-width="3" stroke-linecap="round"/><circle cx="49" cy="19" r="5.5" fill="#FACC15" stroke="#1E293B" stroke-width="1.8"/>'}`;
    } else if (roleId === 'mecha') {
      inner = `<rect x="18" y="14" width="28" height="22" rx="8" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.2"/><rect x="23" y="21" width="20" height="8" rx="3" fill="#0F172A"/><rect x="26" y="23.5" width="5" height="3.5" fill="#22D3EE"/><rect x="34" y="23.5" width="5" height="3.5" fill="#22D3EE"/>${opts.examTheme ? '' : '<polygon points="32,16 19,5 30,12 45,5 34,16" fill="#FACC15" stroke="#1E293B" stroke-width="1.8"/>'}<rect x="19" y="37" width="26" height="19" rx="6" fill="#E2E8F0" stroke="#1E293B" stroke-width="2.2"/><rect x="24" y="40" width="16" height="8" rx="2" fill="#0284C7"/>${opts.examTheme ? '' : '<rect x="46" y="37" width="11" height="9" rx="3" fill="#06B6D4" stroke="#1E293B" stroke-width="1.8"/>'}`;
    } else if (roleId === 'ninja') {
      inner = `<path d="M19 20 Q9 16 4 24 L8 28 Q14 22 20 24 Z" fill="#EF4444" stroke="#1E293B" stroke-width="1.8"/><circle cx="32" cy="25" r="12.5" fill="#FDE68A" stroke="#1E293B" stroke-width="2.2"/><path d="M20 27 A12 12 0 0 0 44 27 Z" fill="#1E293B"/><path d="M20 21 A12 12 0 0 1 44 21 Z" fill="#0F172A" stroke="#1E293B" stroke-width="2"/><rect x="20" y="17" width="24" height="4.5" fill="#EF4444"/><rect x="28" y="17" width="9" height="4.5" rx="1" fill="#CBD5E1"/><circle cx="29" cy="25" r="2.1" fill="#0F172A"/><circle cx="37" cy="25" r="2.1" fill="#0F172A"/><rect x="22" y="38" width="20" height="18" rx="6" fill="#1E293B" stroke="#1E293B" stroke-width="2.2"/>${opts.examTheme ? '' : '<polygon points="51,24 53,30 59,30 54,34 56,40 51,36 46,40 48,34 43,30 49,30" fill="#F97316" stroke="#1E293B" stroke-width="1.4"/>'}`;
    } else if (roleId === 'panda') {
      inner = `<circle cx="21" cy="14" r="5.5" fill="#0F172A" stroke="#1E293B" stroke-width="2"/><circle cx="43" cy="14" r="5.5" fill="#0F172A" stroke="#1E293B" stroke-width="2"/><ellipse cx="32" cy="26" rx="14" ry="12.5" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.2"/><rect x="19" y="17" width="26" height="4.5" rx="2" fill="#16A34A" stroke="#1E293B" stroke-width="1.6"/><ellipse cx="27" cy="26" rx="3.8" ry="4.6" fill="#0F172A"/><ellipse cx="37" cy="26" rx="3.8" ry="4.6" fill="#0F172A"/><circle cx="28" cy="24.5" r="1.3" fill="#FFFFFF"/><circle cx="38" cy="24.5" r="1.3" fill="#FFFFFF"/><ellipse cx="32" cy="29.5" rx="2.2" ry="1.4" fill="#0F172A"/><rect x="21" y="38" width="22" height="18" rx="6" fill="#DC2626" stroke="#1E293B" stroke-width="2.2"/><rect x="21" y="49" width="22" height="4" fill="#FACC15"/><circle cx="32" cy="51" r="3" fill="#10B981" stroke="#1E293B" stroke-width="1.4"/>${opts.examTheme ? '' : '<rect x="47" y="18" width="5" height="29" rx="2.5" fill="#22C55E" stroke="#1E293B" stroke-width="1.8"/>'}`;
    } else {
      const ac = opts.examTheme ? '#0284C7' : lv >= 5 ? '#F59E0B' : lv >= 3 ? '#0EA5E9' : '#3B82F6';
      const hc = opts.examTheme ? '#0369A1' : lv >= 5 ? '#D97706' : '#2563EB';
      const sc = opts.vipActive && opts.thunderSwordEquipped ? '#FACC15' : lv >= 4 ? '#F97316' : '#F1F5F9';
      const cr = (!opts.examTheme && lv >= 3) ? '<polygon points="24,11 27,4 32,9 37,4 40,11" fill="#FACC15" stroke="#1E293B" stroke-width="1.6"/>' : '';
      inner = `${cr}<polygon points="18,22 10,14 17,27" fill="#F8FAFC" stroke="#1E293B" stroke-width="1.8"/><circle cx="32" cy="25" r="12.5" fill="#FDE68A" stroke="#1E293B" stroke-width="2.2"/><path d="M19 22 A13 13 0 0 1 45 22 Z" fill="${hc}" stroke="#1E293B" stroke-width="2"/><circle cx="29" cy="25" r="2.1" fill="#0F172A"/><circle cx="37" cy="25" r="2.1" fill="#0F172A"/><ellipse cx="26" cy="29" rx="2.5" ry="1.5" fill="#FB7185" opacity="0.6"/><ellipse cx="40" cy="29" rx="2.5" ry="1.5" fill="#FB7185" opacity="0.6"/><rect x="22" y="38" width="20" height="18" rx="6" fill="${ac}" stroke="#1E293B" stroke-width="2.2"/><circle cx="21" cy="46" r="7" fill="#0EA5E9" stroke="#1E293B" stroke-width="1.8"/>${opts.examTheme ? '' : `<polygon points="46,18 49,13 52,18 52,40 46,40" fill="${sc}" stroke="#1E293B" stroke-width="1.8"/><rect x="43" y="39" width="12" height="4.5" rx="2" fill="#B45309" stroke="#1E293B" stroke-width="1.5"/>`}`;
    }
    return `<svg width="${size}" height="${size}" viewBox="0 0 64 64">${petBadge}${inner}${examOverlay}</svg>`;
  }

  function buildPetSvg(petId, size = 48, petLevel = 1) {
    const halo = petLevel >= 5 ? '<ellipse cx="32" cy="9" rx="11" ry="3.5" fill="none" stroke="#FACC15" stroke-width="2.5"/>' : '';
    if (petId === 'pet_fairy') {
      return `<svg width="${size}" height="${size}" viewBox="0 0 64 64">${halo}<ellipse cx="18" cy="30" rx="10" ry="6" transform="rotate(-25 18 30)" fill="#BAE6FD" stroke="#1E293B" stroke-width="2"/><line x1="33" y1="20" x2="33" y2="12" stroke="#15803D" stroke-width="2.5"/><ellipse cx="39" cy="11" rx="7" ry="3.5" transform="rotate(-20 39 11)" fill="#22C55E" stroke="#1E293B" stroke-width="1.8"/><circle cx="33" cy="35" r="15" fill="#86EFAC" stroke="#1E293B" stroke-width="2.4"/><ellipse cx="34" cy="41" rx="8" ry="6" fill="#ECFDF5"/><circle cx="28" cy="33" r="2.6" fill="#0F172A"/><circle cx="38" cy="33" r="2.6" fill="#0F172A"/><circle cx="25" cy="38" r="3" fill="#FB7185" opacity="0.6"/><circle cx="41" cy="38" r="3" fill="#FB7185" opacity="0.6"/></svg>`;
    }
    if (petId === 'pet_owl') {
      return `<svg width="${size}" height="${size}" viewBox="0 0 64 64">${halo}<polygon points="18,17 32,11 46,17 32,22" fill="#1E293B" stroke="#0F172A" stroke-width="1.5"/><line x1="43" y1="18" x2="46" y2="26" stroke="#FACC15" stroke-width="2"/><ellipse cx="32" cy="36" rx="15" ry="16" fill="#B45309" stroke="#1E293B" stroke-width="2.4"/><ellipse cx="32" cy="42" rx="9" ry="9" fill="#FEF3C7"/><circle cx="26" cy="31" r="5" fill="#FFFFFF" stroke="#0F172A" stroke-width="2"/><circle cx="38" cy="31" r="5" fill="#FFFFFF" stroke="#0F172A" stroke-width="2"/><circle cx="26" cy="31" r="2.2" fill="#0F172A"/><circle cx="38" cy="31" r="2.2" fill="#0F172A"/><polygon points="30,35 34,35 32,39" fill="#F59E0B"/></svg>`;
    }
    if (petId === 'vip_unicorn') {
      return `<svg width="${size}" height="${size}" viewBox="0 0 64 64">${halo}<polygon points="15,34 6,21 20,27" fill="#FBCFE8" stroke="#1E293B" stroke-width="2"/><polygon points="31,18 35,7 38,18" fill="#FACC15" stroke="#1E293B" stroke-width="2"/><circle cx="25" cy="24" r="6" fill="#F472B6"/><ellipse cx="31" cy="41" rx="13" ry="10" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.3"/><circle cx="35" cy="27" r="10.5" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.3"/><circle cx="38" cy="26" r="2.5" fill="#0F172A"/><circle cx="37" cy="30" r="2.6" fill="#FB7185" opacity="0.6"/></svg>`;
    }
    return `<svg width="${size}" height="${size}" viewBox="0 0 64 64">${halo}<polygon points="17,33 7,20 20,27" fill="#FB923C" stroke="#1E293B" stroke-width="2"/><polygon points="29,18 25,9 35,17" fill="#FACC15" stroke="#1E293B" stroke-width="1.8"/><ellipse cx="31" cy="41" rx="13" ry="10.5" fill="#EF4444" stroke="#1E293B" stroke-width="2.3"/><ellipse cx="34" cy="43" rx="7" ry="6" fill="#FEF3C7"/><circle cx="35" cy="26" r="10" fill="#EF4444" stroke="#1E293B" stroke-width="2.3"/><circle cx="38" cy="25" r="2.4" fill="#0F172A"/><circle cx="15" cy="43" r="4.5" fill="#FACC15"/></svg>`;
  }

  function buildExamBossSvg(kind, size = 56, locked = false) {
    const filter = locked ? ' style="filter:brightness(0) opacity(0.35);"' : '';
    const auraMap = {
      boss_slime: '#14B8A6',
      boss_bull: '#F43F5E',
      boss_ice: '#0EA5E9',
      boss_sphinx: '#F59E0B',
      boss_dragon: '#6366F1',
      boss_mecha: '#0284C7'
    };
    const accent = auraMap[kind] || '#0EA5E9';
    return (
      `<svg width="${size}" height="${size}" viewBox="0 0 64 64"${filter}>` +
        // Icy glow & alarm-clock boss crown (nod to Math Ch.16 Time Interval!)
        `<circle cx="22" cy="11" r="6" fill="${accent}" stroke="#1E293B" stroke-width="2"/>` +
        `<circle cx="42" cy="11" r="6" fill="${accent}" stroke="#1E293B" stroke-width="2"/>` +
        `<circle cx="32" cy="14" r="9.5" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.2"/>` +
        `<line x1="32" y1="14" x2="32" y2="8.5" stroke="#DC2626" stroke-width="2" stroke-linecap="round"/>` +
        `<line x1="32" y1="14" x2="36.5" y2="14" stroke="#0F172A" stroke-width="2" stroke-linecap="round"/>` +
        // Exam Scroll Body
        `<rect x="13" y="21" width="38" height="35" rx="7" fill="#F8FAFC" stroke="#1E293B" stroke-width="2.5"/>` +
        `<rect x="13" y="21" width="38" height="8" rx="4" fill="${accent}" stroke="#1E293B" stroke-width="2"/>` +
        // Fierce cartoon brows & glowing eyes
        `<line x1="20" y1="33" x2="28" y2="36" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round"/>` +
        `<line x1="44" y1="33" x2="36" y2="36" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round"/>` +
        `<circle cx="24.5" cy="39" r="3" fill="#0F172A"/>` +
        `<circle cx="39.5" cy="39" r="3" fill="#0F172A"/>` +
        `<circle cx="25.3" cy="38" r="1" fill="#38BDF8"/>` +
        `<circle cx="40.3" cy="38" r="1" fill="#38BDF8"/>` +
        // Red exam lines & A+ stamp grin
        `<path d="M25 48 Q32 43 39 48" fill="none" stroke="#DC2626" stroke-width="2.3" stroke-linecap="round"/>` +
        `<text x="17" y="53" font-size="8.5" font-weight="900" fill="#DC2626" font-family="sans-serif">A+</text>` +
        `<text x="41" y="53" font-size="8.5" font-weight="900" fill="#0369A1" font-family="sans-serif">?</text>` +
        // Floating red marking pen on right
        `<rect x="52" y="27" width="6" height="20" rx="2.5" fill="#EF4444" stroke="#1E293B" stroke-width="1.8"/>` +
        `<polygon points="52,47 55,54 58,47" fill="#FEF08A" stroke="#1E293B" stroke-width="1.4"/>` +
      `</svg>`
    );
  }

  function buildMonsterSvg(kind, size = 56, locked = false, opts = {}) {
    if (opts && opts.examTheme && String(kind || '').startsWith('boss_')) {
      return buildExamBossSvg(kind, size, locked);
    }
    const filter = locked ? ' style="filter:brightness(0) opacity(0.35);"' : '';
    if (kind === 'slime') return `<svg width="${size}" height="${size}" viewBox="0 0 64 64"${filter}><path d="M10 46 Q12 20 32 18 Q52 20 54 46 Q32 52 10 46 Z" fill="#22C55E" stroke="#1E293B" stroke-width="2.6"/><path d="M18 32 Q23 23 31 23" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/><circle cx="25" cy="34" r="3" fill="#0F172A"/><circle cx="38" cy="34" r="3" fill="#0F172A"/></svg>`;
    if (kind === 'mushroom') return `<svg width="${size}" height="${size}" viewBox="0 0 64 64"${filter}><rect x="21" y="32" width="22" height="20" rx="6" fill="#FEF3C7" stroke="#1E293B" stroke-width="2.5"/><path d="M11 34 Q32 8 53 34 Z" fill="#EF4444" stroke="#1E293B" stroke-width="2.6"/><circle cx="24" cy="24" r="4" fill="#FFFFFF"/><circle cx="39" cy="25" r="3.5" fill="#FFFFFF"/><circle cx="27" cy="41" r="2.4" fill="#0F172A"/><circle cx="37" cy="41" r="2.4" fill="#0F172A"/></svg>`;
    if (kind === 'bat') return `<svg width="${size}" height="${size}" viewBox="0 0 64 64"${filter}><path d="M32 32 Q18 16 6 28 L18 40 L46 40 L58 28 Q46 16 32 32 Z" fill="#4C1D95" stroke="#1E293B" stroke-width="2.4"/><circle cx="32" cy="32" r="12" fill="#312E81" stroke="#1E293B" stroke-width="2.4"/><circle cx="28" cy="31" r="2.5" fill="#FACC15"/><circle cx="36" cy="31" r="2.5" fill="#FACC15"/></svg>`;
    if (kind === 'penguin') return `<svg width="${size}" height="${size}" viewBox="0 0 64 64"${filter}><polygon points="24,18 32,7 40,18" fill="#38BDF8" stroke="#1E293B" stroke-width="2"/><ellipse cx="32" cy="37" rx="16" ry="18" fill="#1E3A8A" stroke="#1E293B" stroke-width="2.4"/><ellipse cx="32" cy="40" rx="10.5" ry="13" fill="#FFFFFF"/><circle cx="27" cy="31" r="2.5" fill="#0F172A"/><circle cx="37" cy="31" r="2.5" fill="#0F172A"/><polygon points="29,36 35,36 32,41" fill="#F97316" stroke="#1E293B" stroke-width="1.5"/></svg>`;
    if (kind === 'scorpion') return `<svg width="${size}" height="${size}" viewBox="0 0 64 64"${filter}><path d="M36 30 Q48 20 42 12" fill="none" stroke="#7E22CE" stroke-width="5" stroke-linecap="round"/><circle cx="41" cy="11" r="5" fill="#FACC15" stroke="#1E293B" stroke-width="2"/><rect x="16" y="30" width="28" height="20" rx="8" fill="#9333EA" stroke="#1E293B" stroke-width="2.4"/><circle cx="14" cy="40" r="6" fill="#A855F7" stroke="#1E293B" stroke-width="2"/><circle cx="24" cy="38" r="2.5" fill="#FACC15"/><circle cx="31" cy="38" r="2.5" fill="#FACC15"/></svg>`;
    if (kind === 'goblin') return `<svg width="${size}" height="${size}" viewBox="0 0 64 64"${filter}><rect x="19" y="31" width="26" height="23" rx="6" fill="#15803D" stroke="#1E293B" stroke-width="2.4"/><circle cx="32" cy="25" r="12" fill="#22C55E" stroke="#1E293B" stroke-width="2.4"/><path d="M19 22 A13 13 0 0 1 45 22 Z" fill="#64748B" stroke="#1E293B" stroke-width="2.2"/><circle cx="17" cy="42" r="8" fill="#94A3B8" stroke="#1E293B" stroke-width="2.2"/></svg>`;
    if (kind === 'boss_slime') return `<svg width="${size}" height="${size}" viewBox="0 0 64 64"${filter}><polygon points="18,22 22,8 28,17 32,6 36,17 42,8 46,22" fill="#FACC15" stroke="#1E293B" stroke-width="2.2"/><path d="M8 49 Q10 21 32 19 Q54 21 56 49 Q32 55 8 49 Z" fill="#16A34A" stroke="#1E293B" stroke-width="2.6"/><circle cx="25" cy="35" r="3" fill="#0F172A"/><circle cx="39" cy="35" r="3" fill="#0F172A"/><ellipse cx="26" cy="42" rx="6" ry="3" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.6"/><ellipse cx="38" cy="42" rx="6" ry="3" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.6"/></svg>`;
    if (kind === 'boss_bull') return `<svg width="${size}" height="${size}" viewBox="0 0 64 64"${filter}><path d="M18 20 Q8 12 12 4 L23 18 Z" fill="#FEF3C7" stroke="#1E293B" stroke-width="2.2"/><path d="M46 20 Q56 12 52 4 L41 18 Z" fill="#FEF3C7" stroke="#1E293B" stroke-width="2.2"/><rect x="16" y="34" width="32" height="22" rx="7" fill="#B91C1C" stroke="#1E293B" stroke-width="2.4"/><rect x="18" y="16" width="28" height="20" rx="8" fill="#7F1D1D" stroke="#1E293B" stroke-width="2.4"/><circle cx="27" cy="25" r="2.6" fill="#FACC15"/><circle cx="37" cy="25" r="2.6" fill="#FACC15"/><circle cx="32" cy="32" r="4" fill="none" stroke="#FACC15" stroke-width="2.4"/></svg>`;
    if (kind === 'boss_ice') return `<svg width="${size}" height="${size}" viewBox="0 0 64 64"${filter}><polygon points="18,19 24,7 32,16 40,7 46,19" fill="#E0F2FE" stroke="#1E293B" stroke-width="2"/><rect x="14" y="28" width="36" height="28" rx="9" fill="#0284C7" stroke="#1E293B" stroke-width="2.4"/><rect x="18" y="16" width="28" height="16" rx="5" fill="#38BDF8" stroke="#1E293B" stroke-width="2.2"/><rect x="21" y="20" width="22" height="6" rx="2" fill="#0F172A"/><circle cx="27" cy="23" r="2.2" fill="#22D3EE"/><circle cx="37" cy="23" r="2.2" fill="#22D3EE"/><rect x="22" y="36" width="20" height="14" rx="4" fill="#BAE6FD" stroke="#1E293B" stroke-width="1.8"/></svg>`;
    if (kind === 'boss_sphinx') return `<svg width="${size}" height="${size}" viewBox="0 0 64 64"${filter}><polygon points="14,34 18,14 46,14 50,34" fill="#1D4ED8" stroke="#1E293B" stroke-width="2.2"/><rect x="16" y="32" width="32" height="24" rx="8" fill="#D97706" stroke="#1E293B" stroke-width="2.4"/><rect x="21" y="15" width="22" height="18" rx="6" fill="#FBBF24" stroke="#1E293B" stroke-width="2.2"/><circle cx="32" cy="17" r="3" fill="#EF4444"/><circle cx="27" cy="24" r="2.5" fill="#10B981"/><circle cx="37" cy="24" r="2.5" fill="#10B981"/></svg>`;
    if (kind === 'boss_dragon') return `<svg width="${size}" height="${size}" viewBox="0 0 64 64"${filter}><polygon points="36,30 58,12 50,38" fill="#475569" stroke="#1E293B" stroke-width="2.2"/><rect x="18" y="29" width="26" height="26" rx="7" fill="#334155" stroke="#1E293B" stroke-width="2.4"/><circle cx="30" cy="42" r="5.5" fill="#22D3EE"/><rect x="13" y="13" width="28" height="19" rx="6" fill="#E2E8F0" stroke="#1E293B" stroke-width="2.4"/><circle cx="23" cy="22" r="3" fill="#EF4444"/></svg>`;
    return `<svg width="${size}" height="${size}" viewBox="0 0 64 64"${filter}><rect x="14" y="26" width="36" height="30" rx="8" fill="#334155" stroke="#1E293B" stroke-width="2.4"/><rect x="18" y="10" width="28" height="18" rx="5" fill="#F59E0B" stroke="#1E293B" stroke-width="2.4"/><rect x="22" y="15" width="20" height="7" rx="2" fill="#0F172A"/><circle cx="32" cy="18.5" r="3" fill="#EF4444"/><circle cx="32" cy="41" r="7" fill="#FACC15" stroke="#1E293B" stroke-width="2"/></svg>`;
  }

  return {
    drawGroundShadow,
    drawHeroCanvas,
    drawPetCanvas,
    drawDragonPetCanvas,
    drawMonsterCanvas,
    drawBossCanvas,
    buildRoleSvg,
    buildMonsterSvg,
    buildPetSvg
  };
})();
