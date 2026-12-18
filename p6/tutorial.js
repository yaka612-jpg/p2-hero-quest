/**
 * P6Tutorial: 60fps In-Game Interactive Animated Tutorial Modal for 《呈分覺醒：星穹學園戰紀》
 * Renders 4 animated cyber-anime walkthrough scenes using window.P6Sprites + Cantonese narration toggle.
 */
window.P6Tutorial = (function () {
  const SCENE_DURATION = 6.0;
  const SCENES = [
    {
      title: '1. 戰術速答',
      caption: '第一招：每題有 35 至 45 秒充足思考（超時後仍可不限時慢慢計 x1.0），答啱 3 至 5 題儲滿能量即可出擊！遇到難題仲可以撳「破妄」、「時停（20秒）」同「拆招」幫手！'
    },
    {
      title: '2. 瞬步彈反',
      caption: '第二招：進入戰場後戰術能量會隨時間消耗，左手撳跳躍、右手撳連斬。見到魔神閃起紅光預警嗰陣準時撳「彈反」，就會觸發慢動作破盾反擊兼回充能量！'
    },
    {
      title: '3. 奧義復仇',
      caption: '第三招：儲滿氣撳「奧義」施放全屏必殺技！答錯題目會進入 15 秒 1 對 1「心魔速決試煉」，一打贏心魔就即刻自動出返嚟重答奪回雙倍經驗值！'
    },
    {
      title: '4. 呈分模擬',
      caption: '第四招：隨時挑戰 12 分鐘「全真模擬呈分試」，按中英數常真實比重計分預測 Banding，仲有呈分拆題秘笈幫你衝上 Band 1A！'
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
    if (ctx.roundRect) {
      ctx.roundRect(x, y, w, h, r);
    } else {
      ctx.rect(x, y, w, h);
    }
  }

  function drawTouchCursor(ctx, x, y, pressing, label) {
    ctx.save();
    if (pressing) {
      ctx.strokeStyle = '#FACC15';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = 'rgba(250, 204, 21, 0.25)';
      ctx.beginPath();
      ctx.arc(x, y, 16, 0, Math.PI * 2);
      ctx.fill();
    }
    // Crisp glowing touch finger badge
    ctx.fillStyle = pressing ? '#FACC15' : '#FFFFFF';
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y + (pressing ? 2 : 0), 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (label) {
      ctx.fillStyle = '#070B14';
      ctx.strokeStyle = '#22D3EE';
      ctx.lineWidth = 1.5;
      rRect(ctx, x - 44, y + 15, 88, 20, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#67E8F9';
      ctx.font = '800 11px "Noto Sans TC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(label, x, y + 29);
    }
    ctx.restore();
  }

  function drawScene0(ctx, w, h, t) {
    // Cyber backdrop
    ctx.fillStyle = '#070B14';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(6, 182, 212, 0.16)';
    ctx.lineWidth = 1;
    for (let gx = 0; gx < w; gx += 40) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, h);
      ctx.stroke();
    }

    // Mock Tactical Quiz Card
    ctx.fillStyle = '#0F172A';
    ctx.strokeStyle = '#06B6D4';
    ctx.lineWidth = 2;
    rRect(ctx, 26, 20, w - 52, h - 40, 14);
    ctx.fill();
    ctx.stroke();

    // Speed Timer Bar
    const speedFrac = Math.max(0.45, 1 - Math.min(t, 3.2) * 0.11);
    ctx.fillStyle = '#1E293B';
    rRect(ctx, 44, 34, w - 88, 12, 6);
    ctx.fill();
    ctx.fillStyle = '#22D3EE';
    rRect(ctx, 44, 34, (w - 88) * speedFrac, 12, 6);
    ctx.fill();
    ctx.fillStyle = '#67E8F9';
    ctx.font = '800 12px "Noto Sans TC", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('⚡ 速答暴擊 x1.5', 46, 64);

    // Skill Pill: ✂️ 破妄
    const cutPressed = t >= 1.2 && t <= 1.75;
    ctx.fillStyle = cutPressed ? '#06B6D4' : 'rgba(6, 182, 212, 0.18)';
    ctx.strokeStyle = '#22D3EE';
    rRect(ctx, w - 166, 50, 120, 24, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = cutPressed ? '#070B14' : '#67E8F9';
    ctx.textAlign = 'center';
    ctx.fillText('✂️ 破妄 -1TP', w - 106, 66);

    // Question Prompt
    ctx.fillStyle = '#F8FAFC';
    ctx.font = '900 16px "Noto Sans TC", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('🔢 速率題：去程 60 km/h，回程 40 km/h，平均速率是？', 46, 102);

    // 4 Options Grid
    const opts = ['A. 50 km/h', 'B. 48 km/h', 'C. 45 km/h', 'D. 52 km/h'];
    const cutActive = t >= 1.5;
    const ansSelected = t >= 3.2;

    opts.forEach((txt, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const bx = 46 + col * ((w - 104) / 2 + 12);
      const by = 122 + row * 56;
      const bw = (w - 104) / 2;
      const isEliminated = cutActive && (i === 0 || i === 2);
      const isWinner = ansSelected && i === 1;

      ctx.save();
      if (isEliminated) ctx.globalAlpha = 0.28;
      ctx.fillStyle = isWinner ? 'rgba(16, 185, 129, 0.25)' : '#172036';
      ctx.strokeStyle = isWinner ? '#10B981' : '#334155';
      ctx.lineWidth = 2;
      rRect(ctx, bx, by, bw, 44, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isWinner ? '#6EE7B7' : '#F8FAFC';
      ctx.font = '800 14px "Noto Sans TC", sans-serif';
      ctx.fillText(txt, bx + 14, by + 27);
      if (isEliminated) {
        ctx.strokeStyle = '#F43F5E';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(bx + 10, by + 22);
        ctx.lineTo(bx + bw - 14, by + 22);
        ctx.stroke();
      }
      ctx.restore();
    });

    // Reward Pop + Overdrive Charge Bar
    if (t >= 3.35) {
      ctx.fillStyle = 'rgba(16, 185, 129, 0.2)';
      ctx.strokeStyle = '#10B981';
      rRect(ctx, 46, 240, w - 92, 42, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FACC15';
      ctx.font = '900 15px "Noto Sans TC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('⚡ +45 EXP · 🔥 COMBO x5 · 出擊充能 5/5 (Tier IV MAX!)', w / 2, 266);
    }

    // Animated Finger Cursor
    if (t < 2.2) {
      const p = Math.min(1, t / 1.2);
      drawTouchCursor(ctx, (w - 106) * p + 120 * (1 - p), 62 * p + 220 * (1 - p), cutPressed, t > 0.9 ? '撳破妄除錯!' : '');
    } else if (t < 4.4) {
      const fx = 46 + (w - 104) / 2 + 12 + (w - 104) / 4;
      const fy = 144;
      const p = Math.min(1, (t - 2.2) / 0.8);
      drawTouchCursor(ctx, fx * p + (w - 106) * (1 - p), fy * p + 62 * (1 - p), t >= 3.05 && t <= 3.5, t >= 2.8 ? '秒答賺高倍率!' : '');
    }
  }

  function drawScene1(ctx, w, h, t) {
    const groundY = Math.round(h * 0.77);
    const sky = ctx.createLinearGradient(0, 0, 0, groundY);
    sky.addColorStop(0, '#070B14');
    sky.addColorStop(1, '#0F294A');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Neon skyline + ground
    const shift = (t * 95) % 90;
    ctx.fillStyle = '#0E1F38';
    for (let x = -90; x < w + 90; x += 65) {
      ctx.fillRect(x - shift, groundY - 82, 46, 82);
    }
    ctx.fillStyle = '#050814';
    ctx.fillRect(0, groundY, w, h - groundY);
    ctx.fillStyle = '#06B6D4';
    ctx.fillRect(0, groundY, w, 4);

    // Hero & Boss with Parry Telegraph Sequence
    const bossX = w - 115;
    const heroX = 118 + (t >= 3.0 && t <= 3.5 ? 55 : 0);
    const telegraph = t >= 1.8 && t <= 3.1;
    const parrySuccess = t >= 3.1;

    if (window.P6Sprites) {
      window.P6Sprites.drawBossCanvas(ctx, 'boss_neon', bossX, groundY, totalElapsed, telegraph);
      window.P6Sprites.drawHeroCanvas(ctx, 'blade', 8, heroX, groundY, {
        elapsed: totalElapsed,
        grounded: true,
        groundY,
        dashTimer: t >= 3.0 && t <= 3.6 ? 0.2 : 0,
        parryTriggered: parrySuccess,
        slashTimer: t >= 3.5 && t <= 4.1 ? 0.2 : 0,
        comboStage: 3,
        overdriveTier: 4
      });
    }

    // Enemy bolt pre-parry -> reflected post-parry!
    if (t >= 2.2 && t < 3.1) {
      const p = (t - 2.2) / 0.9;
      const bx = (bossX - 40) * (1 - p) + (heroX + 36) * p;
      ctx.fillStyle = '#F43F5E';
      ctx.strokeStyle = '#FDE047';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(bx, groundY - 52, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (t >= 3.1 && t <= 4.1) {
      const p = (t - 3.1) / 0.8;
      const bx = (heroX + 36) * (1 - p) + bossX * p;
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.ellipse(bx, groundY - 52, 22, 8, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Virtual button icons preview on bottom right
    const parryBtnX = w - 122;
    const parryBtnY = h - 42;
    ctx.save();
    ctx.fillStyle = telegraph ? '#0E7490' : '#083344';
    ctx.strokeStyle = telegraph ? '#FACC15' : '#22D3EE';
    ctx.lineWidth = telegraph ? 3 : 2;
    ctx.beginPath();
    ctx.arc(parryBtnX, parryBtnY, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 12px "Noto Sans TC", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('💨 彈反', parryBtnX, parryBtnY + 4);
    ctx.restore();

    if (t >= 2.3 && t <= 3.7) {
      drawTouchCursor(ctx, parryBtnX, parryBtnY, t >= 2.95 && t <= 3.35, telegraph ? '見紅光撳彈反!' : '');
    }

    if (parrySuccess) {
      ctx.fillStyle = '#FACC15';
      ctx.font = '900 18px "Noto Sans TC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('⚡ PERFECT PARRY! 慢動作破盾反擊 +6🛡️!', w * 0.45, 52);
    }
  }

  function drawScene2(ctx, w, h, t) {
    const groundY = Math.round(h * 0.77);
    ctx.fillStyle = '#1E1B4B';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#090D16';
    ctx.fillRect(0, groundY, w, h - groundY);
    ctx.fillStyle = '#C084FC';
    ctx.fillRect(0, groundY, w, 4);

    if (window.P6Sprites) {
      if (t < 3.6) {
        window.P6Sprites.drawEnemyCanvas(ctx, { kind: 'nemesis', groundY }, w - 135, groundY, totalElapsed);
      }
      window.P6Sprites.drawHeroCanvas(ctx, 'dragon', 12, 118, groundY, {
        elapsed: totalElapsed,
        grounded: true,
        groundY,
        slashTimer: t >= 2.2 ? 0.2 : 0,
        comboStage: 3,
        overdriveTier: 4
      });
      if (t >= 1.8 && t <= 3.5) {
        window.P6Sprites.drawCutInBanner(ctx, w, h, 'dragon', '星穹真龍破陣槍', (t - 1.8) / 1.7);
      }
    }

    // Ult button demo
    const ultX = w - 62;
    const ultY = h - 44;
    ctx.fillStyle = t >= 1.2 ? '#7C3AED' : '#312E81';
    ctx.strokeStyle = t >= 1.2 ? '#FACC15' : '#A855F7';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(ultX, ultY, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 12px "Noto Sans TC", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🌟 奧義', ultX, ultY + 4);

    if (t >= 1.1 && t <= 2.3) {
      drawTouchCursor(ctx, ultX, ultY, t >= 1.65 && t <= 2.05, '100% 滿氣必殺!');
    }

    if (t >= 3.6) {
      ctx.fillStyle = 'rgba(245, 158, 11, 0.2)';
      ctx.strokeStyle = '#FACC15';
      ctx.lineWidth = 2;
      rRect(ctx, w * 0.16, 48, w * 0.68, 86, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FACC15';
      ctx.font = '900 17px "Noto Sans TC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🔥 心魔精英擊破！', w * 0.5, 82);
      ctx.fillStyle = '#6EE7B7';
      ctx.font = '800 14px "Noto Sans TC", sans-serif';
      ctx.fillText('⚡ 觸發「破綻復仇重答」➔ 答啱贏返 2x EXP！', w * 0.5, 112);
    }
  }

  function drawScene3(ctx, w, h, t) {
    ctx.fillStyle = '#070B14';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#0F172A';
    ctx.strokeStyle = '#8B5CF6';
    ctx.lineWidth = 2;
    rRect(ctx, 28, 22, w - 56, h - 44, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#F8FAFC';
    ctx.font = '900 16px "Noto Sans TC", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('🏆 全真模擬呈分試報告（比重 中9：英9：數9：常6）', 48, 56);

    const prog = Math.min(1, t / 2.2);
    const bars = [
      { lbl: '📖 中文 (×9)', target: 92, color: '#06B6D4' },
      { lbl: '🔤 English (×9)', target: 90, color: '#38BDF8' },
      { lbl: '🔢 數學 (×9)', target: 95, color: '#A855F7' },
      { lbl: '🌍 常識 (×6)', target: 88, color: '#10B981' }
    ];
    bars.forEach((b, i) => {
      const y = 84 + i * 38;
      const val = Math.round(b.target * prog);
      ctx.fillStyle = '#CBD5E1';
      ctx.font = '800 13px "Noto Sans TC", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(b.lbl, 48, y + 14);
      ctx.fillStyle = '#1E293B';
      rRect(ctx, 178, y, w - 290, 18, 9);
      ctx.fill();
      ctx.fillStyle = b.color;
      rRect(ctx, 178, y, (w - 290) * (val / 100), 18, 9);
      ctx.fill();
      ctx.fillStyle = '#FACC15';
      ctx.textAlign = 'right';
      ctx.fillText(`${val}%`, w - 54, y + 14);
    });

    if (t >= 2.4) {
      ctx.fillStyle = 'rgba(250, 204, 21, 0.16)';
      ctx.strokeStyle = '#FACC15';
      ctx.lineWidth = 2;
      rRect(ctx, 48, 240, w - 96, 42, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FACC15';
      ctx.font = '900 16px "Noto Sans TC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('👑 預測段位：Band 1A 狀元殿堂 (92%) ＋ 📘 拆題秘笈解析！', w / 2, 266);
    }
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
