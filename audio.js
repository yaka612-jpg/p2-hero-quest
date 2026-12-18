/**
 * GameAudio: Zero-dependency Web Audio API SFX + Web Speech API Cantonese/English TTS
 */
window.GameAudio = (function () {
  let ctx = null;
  let muted = false;

  function ensureContext() {
    if (muted) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, type, startTime, duration, volume = 0.14, endFreq = null) {
    const ac = ensureContext();
    if (!ac) return;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), startTime + duration);
    }
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  function playCorrect() {
    const ac = ensureContext();
    if (!ac) return;
    const t = ac.currentTime;
    tone(523.25, 'triangle', t, 0.12, 0.16);
    tone(659.25, 'triangle', t + 0.08, 0.12, 0.16);
    tone(783.99, 'triangle', t + 0.16, 0.22, 0.18);
  }

  function playWrongAlert() {
    const ac = ensureContext();
    if (!ac) return;
    const t = ac.currentTime;
    // Upbeat battle-sortie horn instead of sad buzzer!
    tone(330, 'sawtooth', t, 0.12, 0.09);
    tone(392, 'sawtooth', t + 0.11, 0.12, 0.10);
    tone(523.25, 'triangle', t + 0.22, 0.24, 0.14);
  }

  function playLevelUp() {
    const ac = ensureContext();
    if (!ac) return;
    const t = ac.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => {
      tone(f, 'triangle', t + i * 0.09, i === 3 ? 0.36 : 0.13, 0.18);
    });
  }

  function playJump() {
    const ac = ensureContext();
    if (!ac) return;
    const t = ac.currentTime;
    tone(280, 'sine', t, 0.16, 0.12, 560);
  }

  function playSlash(level = 1) {
    const ac = ensureContext();
    if (!ac) return;
    const t = ac.currentTime;
    tone(480 + Math.min(level, 6) * 40, 'triangle', t, 0.09, 0.11, 160);
    if (level >= 2) {
      tone(760, 'sine', t + 0.03, 0.12, 0.08, 1180);
    }
  }

  function playCoin() {
    const ac = ensureContext();
    if (!ac) return;
    const t = ac.currentTime;
    tone(987.77, 'sine', t, 0.07, 0.11);
    tone(1318.51, 'sine', t + 0.06, 0.16, 0.11);
  }

  function playMonsterHit() {
    const ac = ensureContext();
    if (!ac) return;
    const t = ac.currentTime;
    tone(210, 'square', t, 0.07, 0.07, 110);
  }

  function playMonsterDefeat() {
    const ac = ensureContext();
    if (!ac) return;
    const t = ac.currentTime;
    tone(320, 'triangle', t, 0.08, 0.12, 580);
    tone(660, 'triangle', t + 0.07, 0.14, 0.12);
  }

  function playHurt() {
    const ac = ensureContext();
    if (!ac) return;
    const t = ac.currentTime;
    tone(190, 'sawtooth', t, 0.16, 0.11, 95);
  }

  function playNewRecord() {
    const ac = ensureContext();
    if (!ac) return;
    const t = ac.currentTime;
    [587.33, 739.99, 880, 1174.66].forEach((f, idx) => {
      tone(f, 'triangle', t + idx * 0.08, 0.2, 0.16);
    });
  }

  function playBossAlert() {
    const ac = ensureContext();
    if (!ac) return;
    const t = ac.currentTime;
    tone(220, 'sawtooth', t, 0.16, 0.12, 180);
    tone(220, 'sawtooth', t + 0.20, 0.16, 0.12, 180);
    tone(165, 'sawtooth', t + 0.40, 0.30, 0.15, 110);
  }

  function playSkill() {
    const ac = ensureContext();
    if (!ac) return;
    const t = ac.currentTime;
    tone(440, 'triangle', t, 0.14, 0.15, 880);
    tone(659.25, 'sine', t + 0.08, 0.18, 0.14, 1318.5);
    tone(880, 'triangle', t + 0.16, 0.24, 0.14, 1760);
  }

  function sanitizeSpeechText(text, isEnglish) {
    let s = String(text || '').replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '');
    if (isEnglish) {
      s = s
        .replace(/（\s*）/g, ' blank ')
        .replace(/_{2,}/g, ' blank ')
        .replace(/×/g, ' times ')
        .replace(/÷/g, ' divided by ')
        .replace(/−/g, ' minus ');
    } else {
      s = s
        .replace(/（\s*）/g, '乜嘢')
        .replace(/_{2,}/g, ' 空格 ')
        .replace(/×/g, ' 乘 ')
        .replace(/÷/g, ' 除 ')
        .replace(/−/g, ' 減 ');
    }
    return s.replace(/\s+/g, ' ').trim();
  }

  function speakQuestion(text, lang = 'zh-HK') {
    if (muted || !('speechSynthesis' in window)) return false;
    try {
      const isEnglish = Boolean(lang && (lang === 'en-GB' || lang.startsWith('en')));
      const cleaned = sanitizeSpeechText(text, isEnglish);
      if (!cleaned) return false;
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(cleaned);
      const voices = window.speechSynthesis.getVoices();

      if (isEnglish) {
        utter.lang = 'en-GB';
        const v = voices.find((x) => x.lang === 'en-GB') || voices.find((x) => x.lang.startsWith('en'));
        if (v) utter.voice = v;
        utter.rate = 0.88;
      } else {
        utter.lang = 'zh-HK';
        const v =
          voices.find((x) => x.lang === 'zh-HK') ||
          voices.find((x) => x.lang.toLowerCase().includes('hk')) ||
          voices.find((x) => x.lang.startsWith('zh'));
        if (v) utter.voice = v;
        utter.rate = 0.92;
      }
      window.speechSynthesis.speak(utter);
      return true;
    } catch (_) {
      return false;
    }
  }

  function speakHint(text, fallbackLang = 'zh-HK') {
    const raw = String(text || '').trim();
    if (!raw) return false;
    const hasCjk = /[\u4e00-\u9fff]/.test(raw);
    const resolvedLang = hasCjk ? 'zh-HK' : (fallbackLang || 'zh-HK');
    return speakQuestion(raw, resolvedLang);
  }

  function stopSpeech() {
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
  }

  function setMuted(val) {
    muted = Boolean(val);
    if (muted) stopSpeech();
  }

  function isMuted() {
    return muted;
  }

  return {
    playCorrect,
    playWrongAlert,
    playLevelUp,
    playJump,
    playSlash,
    playCoin,
    playMonsterHit,
    playMonsterDefeat,
    playHurt,
    playNewRecord,
    playBossAlert,
    playSkill,
    speakQuestion,
    speakHint,
    stopSpeech,
    setMuted,
    isMuted
  };
})();
