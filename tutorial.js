/**
 * P2Tutorial: 60fps Q版 Storybook Interactive Animated Tutorial Modal for 《小二勇者遠征團》
 * Renders 4 playful animated scenes using window.HeroSprites + Cantonese voiceover toggle.
 */
window.P2Tutorial = (function () {
  const SCENE_DURATION = 6.0;
  const SCENES = [
    {
      title: '1. 答題升級',
      caption: '第一步：先揀科目（中、英、數、常識，考試特訓仲有人文同科學），唔識睇仲可以撳「🔊 讀出題目」！答啱問題即刻賺經驗值升級，加強勇者攻擊力！'
    },
    {
      title: '2. 儲能打怪',
      caption: '第二步：答啱夠 3 題滿格亮燈就可以出擊森林打怪獸！左手撳「⬆️ 跳躍（連撳二段跳）」跨過障礙，右手撳「⚔️ 攻擊」射劍氣！'
    },
    {
      title: '3. 思考補答',
      caption: '第三步：答錯一題會即刻顯示「💡 小貼士」並等 20 秒思考，倒數完再補答呢題過關！條件齊備後仲會亮燈提示挑戰魔王！'
    },
    {
      title: '4. 換角闖關',
      caption: '第四步：答題升 Lv 會自動加血加攻同升級劍氣！儲到金幣仲可以一鍵換新勇者角色同可愛小拍檔，齊齊闖蕩六大世界！'
    }
  ];

  let rafId = null;
  let isOpen = false;
  let sceneIdx = 0;
  let sceneElapsed = 0;
  let totalElapsed = 0;
  let voiceOn = false;
  let lastSpokenScene = -1;

  function getEls() {
    return {
      modal: document.getElementById('tutorial-modal'),
      canvas: document.getElementById('tutorial-canvas'),
      caption: document.getElementById('tutorial-caption'),
      voiceBtn: document.getElementById('btn-tutorial-voice'),
      stepBtns: Array.from(document.querySelectorAll('#tutorial-modal [data-tut-step]')),
      closeBtn: document.getElementById('btn-close-tutorial'),
      startBtn: document.getElementById('btn-tutorial-start')
    };
  }

  function rRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x, y, w, h, r);
    else ctx.rect(x, y, w, h);
  }

  function drawTouchCursor(ctx, x, y, pressing, label) {
    ctx.save();
    if (pressing) {
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = 'rgba(245, 158, 11, 0.25)';
      ctx.beginPath();
      ctx.arc(x, y, 16, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = pressing ? '#FACC15' : '#FFFFFF';
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(x, y + (pressing ? 2 : 0), 10.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (label) {
      ctx.fillStyle = '#FFFBEB';
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 1.6;
      rRect(ctx, x - 44, y + 15, 88, 21, 7);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#92400E';
      ctx.font = '800 11px "Noto Sans TC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(label, x, y + 29);
    }
    ctx.restore();
  }

  function drawScene0(ctx, w, h, t) {
    ctx.fillStyle = '#FFFBEB';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 2.5;
    rRect(ctx, 26, 20, w - 52, h - 40, 16);
    ctx.fill();
    ctx.stroke();

    // Speak button pill
    const speakPress = t >= 0.9 && t <= 1.5;
    ctx.fillStyle = speakPress ? '#0284C7' : '#E0F2FE';
    ctx.strokeStyle = '#0284C7';
    ctx.lineWidth = 1.8;
    rRect(ctx, w - 152, 34, 108, 26, 9);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = speakPress ? '#FFFFFF' : '#0C4A6E';
    ctx.font = '800 12px "Noto Sans TC", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🔊 讀出題目', w - 98, 51);

    ctx.fillStyle = '#1E293B';
    ctx.font = '900 17px "Noto Sans TC", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('🔢 小二數學：每盒西餅有 6 件，買 4 盒共有幾件？', 44, 92);

    const opts = ['A. 10 件', 'B. 18 件', 'C. 24 件', 'D. 28 件'];
    const solved = t >= 2.8;
    opts.forEach((txt, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const bx = 44 + col * ((w - 100) / 2 + 12);
      const by = 114 + row * 56;
      const bw = (w - 100) / 2;
      const win = solved && i === 2;
      ctx.fillStyle = win ? '#DCFCE7' : '#FFFDF8';
      ctx.strokeStyle = win ? '#16A34A' : '#E5DEC9';
      ctx.lineWidth = 2;
      rRect(ctx, bx, by, bw, 44, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = win ? '#166534' : '#1E293B';
      ctx.font = '800 15px "Noto Sans TC", sans-serif';
      ctx.fillText(txt, bx + 14, by + 27);
    });

    if (solved) {
      ctx.fillStyle = '#FEF3C7';
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 2;
      rRect(ctx, 44, 236, w - 88, 44, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#B45309';
      ctx.font = '900 16px "Noto Sans TC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🎉 答啱升級 Lv.2！解鎖遠程劍氣波！', w / 2, 263);
    }

    if (t < 2.0) {
      drawTouchCursor(ctx, w - 98, 47, speakPress, '唔識睇撳朗讀!');
    } else if (t < 4.2) {
      const cx = 44 + (w - 100) / 4;
      const cy = 192;
      drawTouchCursor(ctx, cx, cy, t >= 2.6 && t <= 3.0, '輕觸答題升級!');
    }
  }

  function drawScene1(ctx, w, h, t) {
    const groundY = Math.round(h * 0.77);
    const sky = ctx.createLinearGradient(0, 0, 0, groundY);
    sky.addColorStop(0, '#38BDF8');
    sky.addColorStop(1, '#BAE6FD');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Meadow hills & dirt ground
    ctx.fillStyle = '#4ADE80';
    ctx.beginPath();
    ctx.arc(140, groundY, 120, Math.PI, 0);
    ctx.arc(430, groundY, 150, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#78350F';
    ctx.fillRect(0, groundY, w, h - groundY);
    ctx.fillStyle = '#22C55E';
    ctx.fillRect(0, groundY, w, 10);

    // Jump curve over wooden hurdle + sword wave hitting slime!
    const jumpOff = t >= 1.5 && t <= 2.9 ? Math.sin(((t - 1.5) / 1.4) * Math.PI) * 95 : 0;
    const heroY = groundY - jumpOff;
    const slimeX = Math.max(240, w - 60 - t * 65);
    const hurdleX = Math.max(-50, 380 - t * 110);

    if (window.HeroSprites) {
      if (hurdleX > 40) {
        window.HeroSprites.drawMonsterCanvas(ctx, { type: 'hurdle', x: hurdleX, y: groundY, anim: totalElapsed * 4 }, groundY, totalElapsed);
      }
      if (t < 4.5) {
        window.HeroSprites.drawMonsterCanvas(ctx, { type: 'slime', x: slimeX, y: groundY, anim: totalElapsed * 7 }, groundY, totalElapsed);
      }
      window.HeroSprites.drawHeroCanvas(
        ctx,
        { x: 132, y: heroY, stride: totalElapsed * 14, slashTimer: t >= 3.2 && t <= 3.7 ? 0.2 : 0, invulnTimer: 0 },
        { level: 3, roleId: 'knight', vipActive: true, dragonEquipped: true, petId: 'vip_dragon', petLevel: 3, thunderSwordEquipped: true },
        groundY,
        totalElapsed
      );
    }

    if (t >= 3.3 && t <= 4.5) {
      const p = (t - 3.3) / 1.0;
      const wx = 165 * (1 - p) + slimeX * p;
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(wx, groundY - 30, 12, -1.1, 1.1);
      ctx.fill();
    }

    // Virtual button touch demos
    const jx = 58;
    const jy = h - 42;
    const ax = w - 58;
    const ay = h - 42;
    ctx.fillStyle = '#0EA5E9';
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(jx, jy, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 12px "Noto Sans TC", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('⬆️ 跳', jx, jy + 4);

    ctx.fillStyle = '#EF4444';
    ctx.beginPath();
    ctx.arc(ax, ay, 25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText('⚔️ 斬', ax, ay + 4);

    if (t >= 1.3 && t <= 2.3) drawTouchCursor(ctx, jx, jy, t >= 1.45 && t <= 1.85, '撳跳躍跨過!');
    else if (t >= 3.0 && t <= 4.1) drawTouchCursor(ctx, ax, ay, t >= 3.15 && t <= 3.55, '撳攻擊打怪!');
  }

  function drawScene2(ctx, w, h, t) {
    const groundY = Math.round(h * 0.77);
    ctx.fillStyle = '#FEF3C7';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#F59E0B';
    ctx.fillRect(0, groundY, w, h - groundY);

    if (window.HeroSprites) {
      window.HeroSprites.drawHeroCanvas(
        ctx,
        { x: 118, y: groundY, stride: totalElapsed * 8, slashTimer: t > 3.2 ? 0.2 : 0, invulnTimer: 0 },
        { level: 5, roleId: 'mage', vipActive: true, dragonEquipped: true, petId: 'vip_unicorn', petLevel: 5 },
        groundY,
        totalElapsed
      );
      window.HeroSprites.drawBossCanvas(
        ctx,
        { kind: 'boss_slime', x: w - 125, y: groundY, w: 76, anim: totalElapsed * 4, hitFlash: t > 3.4 ? 0.2 : 0 },
        groundY,
        totalElapsed
      );
    }

    // Hint card banner + Boss HP bar
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#D97706';
    ctx.lineWidth = 2;
    rRect(ctx, 28, 22, w - 56, 76, 12);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#92400E';
    ctx.font = '900 14px "Noto Sans TC", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('💡 小貼士：答錯睇貼士等 20 秒補答；答啱 3 題亮燈即可出擊！', 44, 52);
    ctx.fillStyle = '#16A34A';
    ctx.fillText('🏰 魔王問答戰：跑步＋答題條件齊備即亮燈提示挑機！', 44, 78);
  }

  function drawScene3(ctx, w, h, t) {
    ctx.fillStyle = '#FFFDF7';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#FFFBEB';
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 2.5;
    rRect(ctx, 28, 20, w - 56, h - 40, 16);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#92400E';
    ctx.font = '900 16px "Noto Sans TC", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🎭 一鍵換角色 & 🐣 小拍檔 · 答題升 Lv 自動變強！', w / 2, 54);

    if (window.HeroSprites) {
      const groundY = 186;
      window.HeroSprites.drawHeroCanvas(
        ctx,
        { x: w * 0.25, y: groundY, stride: totalElapsed * 4, slashTimer: 0, invulnTimer: 0 },
        { level: 3, roleId: 'knight', vipActive: false, dragonEquipped: false, petId: '' },
        groundY,
        totalElapsed
      );
      window.HeroSprites.drawHeroCanvas(
        ctx,
        { x: w * 0.50, y: groundY, stride: totalElapsed * 4, slashTimer: t > 2.4 ? 0.2 : 0, invulnTimer: 0 },
        { level: 6, roleId: 'mage', vipActive: true, dragonEquipped: false, petId: '' },
        groundY,
        totalElapsed
      );
      window.HeroSprites.drawPetCanvas(ctx, 'vip_dragon', 8, w * 0.75, 146, totalElapsed);
    }

    const lv = Math.min(10, Math.floor(t * 1.8) + 1);
    ctx.fillStyle = '#DCFCE7';
    ctx.strokeStyle = '#16A34A';
    ctx.lineWidth = 2;
    rRect(ctx, 54, 214, w - 108, 44, 12);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#166534';
    ctx.font = '900 15px "Noto Sans TC", sans-serif';
    ctx.fillText(`⚡ Lv.${lv} 自動強化體力攻擊！答問題再衝出去打怪獸就夠好玩！`, w / 2, 241);
  }

  function renderFrame() {
    const els = getEls();
    if (!els.canvas) return;
    const ctx = els.canvas.getContext('2d');
    const w = 600;
    const h = 300;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (els.canvas.width !== Math.round(w * dpr) || els.canvas.height !== Math.round(h * dpr)) {
      els.canvas.width = Math.round(w * dpr);
      els.canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (sceneIdx === 0) drawScene0(ctx, w, h, sceneElapsed);
    else if (sceneIdx === 1) drawScene1(ctx, w, h, sceneElapsed);
    else if (sceneIdx === 2) drawScene2(ctx, w, h, sceneElapsed);
    else drawScene3(ctx, w, h, sceneElapsed);
  }

  function syncUi() {
    const els = getEls();
    const sc = SCENES[sceneIdx] || SCENES[0];
    if (els.caption) els.caption.textContent = sc.caption;
    els.stepBtns.forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.tutStep) === sceneIdx);
    });
    if (els.voiceBtn) {
      els.voiceBtn.textContent = voiceOn ? '🔊 粵語旁白：開' : '🔇 粵語旁白：關';
    }
    if (voiceOn && lastSpokenScene !== sceneIdx && window.GameAudio) {
      lastSpokenScene = sceneIdx;
      window.GameAudio.speakQuestion(sc.caption, 'zh-HK');
    }
  }

  function selectScene(idx) {
    sceneIdx = ((idx % SCENES.length) + SCENES.length) % SCENES.length;
    sceneElapsed = 0;
    lastSpokenScene = -1;
    syncUi();
  }

  function open() {
    const els = getEls();
    if (!els.modal) return;
    isOpen = true;
    sceneIdx = 0;
    sceneElapsed = 0;
    lastSpokenScene = -1;
    els.modal.classList.remove('hidden');
    syncUi();

    if (rafId) cancelAnimationFrame(rafId);
    let lastTs = performance.now();
    const loop = (now) => {
      if (!isOpen) return;
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      totalElapsed += dt;
      sceneElapsed += dt;
      if (sceneElapsed >= SCENE_DURATION) {
        sceneIdx = (sceneIdx + 1) % SCENES.length;
        sceneElapsed = 0;
        syncUi();
      }
      renderFrame();
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
  }

  function close() {
    isOpen = false;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
    const els = getEls();
    if (els.modal) els.modal.classList.add('hidden');
  }

  function bindEvents() {
    const els = getEls();
    if (els.closeBtn) els.closeBtn.addEventListener('click', close);
    if (els.startBtn) els.startBtn.addEventListener('click', close);
    if (els.voiceBtn) {
      els.voiceBtn.addEventListener('click', () => {
        voiceOn = !voiceOn;
        lastSpokenScene = -1;
        if (!voiceOn && 'speechSynthesis' in window) {
          try {
            window.speechSynthesis.cancel();
          } catch (_) {}
        }
        syncUi();
      });
    }
    els.stepBtns.forEach((b) => {
      b.addEventListener('click', () => selectScene(Number(b.dataset.tutStep)));
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindEvents);
  } else {
    bindEvents();
  }

  return { open, close, selectScene };
})();
