/**
 * GameAudio: Cyber-Anime Web Audio SFX + Cantonese/British-English Web Speech TTS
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

  function tone(freq, type, startTime, duration, volume = 0.13, endFreq = null) {
    const ac = ensureContext();
    if (!ac) return;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(25, endFreq), startTime + duration);
    }
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.012);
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
    tone(587.33, 'triangle', t, 0.09, 0.14);
    tone(880, 'triangle', t + 0.06, 0.12, 0.15);
    tone(1174.66, 'sine', t + 0.12, 0.18, 0.13);
  }

  function playComboHit(combo = 1) {
    const ac = ensureContext();
    if (!ac) return;
    const t = ac.currentTime;
    const pitchBoost = Math.min(combo, 12) * 35;
    tone(520 + pitchBoost, 'triangle', t, 0.09, 0.14);
    tone(780 + pitchBoost * 1.2, 'sine', t + 0.06, 0.15, 0.14);
  }

  function playWrongAlert() {
    const ac = ensureContext();
    if (!ac) return;
    const t = ac.currentTime;
    // Cyber rift breach warning chord
    tone(293.66, 'sawtooth', t, 0.11, 0.09, 240);
    tone(349.23, 'sawtooth', t + 0.10, 0.12, 0.10);
    tone(440, 'triangle', t + 0.21, 0.22, 0.13);
  }

  function playLevelUp() {
    const ac = ensureContext();
    if (!ac) return;
    const t = ac.currentTime;
    [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((f, i) => {
      tone(f, 'triangle', t + i * 0.075, i === 4 ? 0.34 : 0.12, 0.16);
    });
  }

  function playJump() {
    const ac = ensureContext();
    if (!ac) return;
    const t = ac.currentTime;
    tone(320, 'sine', t, 0.14, 0.11, 680);
  }

  function playSlash(tier = 1) {
    const ac = ensureContext();
    if (!ac) return;
    const t = ac.currentTime;
    tone(540 + Math.min(tier, 4) * 70, 'sawtooth', t, 0.08, 0.09, 170);
    tone(920 + Math.min(tier, 4) * 90, 'sine', t + 0.02, 0.11, 0.09, 1480);
  }

  function playDash() {
    const ac = ensureContext();
    if (!ac) return;
    const t = ac.currentTime;
    tone(620, 'sine', t, 0.11, 0.10, 190);
    tone(980, 'triangle', t + 0.02, 0.09, 0.07, 420);
  }

  function playParryCounter() {
    const ac = ensureContext();
    if (!ac) return;
    const t = ac.currentTime;
    // Metallic katana clang + sub-bass impact + cyber shimmer
    tone(1480, 'square', t, 0.09, 0.13, 980);
    tone(110, 'sawtooth', t, 0.24, 0.18, 52);
    tone(1174.66, 'sine', t + 0.05, 0.22, 0.15, 1975.5);
    tone(1567.98, 'triangle', t + 0.11, 0.28, 0.14);
  }

  function playUltimateCutIn() {
    const ac = ensureContext();
    if (!ac) return;
    const t = ac.currentTime;
    tone(164.81, 'sawtooth', t, 0.22, 0.16, 82.41);
    tone(440, 'triangle', t + 0.04, 0.16, 0.15, 880);
    tone(659.25, 'sine', t + 0.11, 0.20, 0.15, 1318.5);
    tone(987.77, 'triangle', t + 0.19, 0.30, 0.17, 1975.5);
  }

  function playTacticalSkill() {
    const ac = ensureContext();
    if (!ac) return;
    const t = ac.currentTime;
    tone(740, 'sine', t, 0.08, 0.12);
    tone(1108.73, 'triangle', t + 0.07, 0.14, 0.13);
  }

  function playCoin() {
    const ac = ensureContext();
    if (!ac) return;
    const t = ac.currentTime;
    tone(1046.5, 'sine', t, 0.06, 0.10);
    tone(1396.91, 'sine', t + 0.05, 0.14, 0.10);
  }

  function playMonsterHit() {
    const ac = ensureContext();
    if (!ac) return;
    const t = ac.currentTime;
    tone(220, 'square', t, 0.06, 0.07, 120);
  }

  function playMonsterDefeat() {
    const ac = ensureContext();
    if (!ac) return;
    const t = ac.currentTime;
    tone(380, 'triangle', t, 0.08, 0.12, 760);
    tone(784, 'sine', t + 0.06, 0.15, 0.12);
  }

  function playHurt() {
    const ac = ensureContext();
    if (!ac) return;
    const t = ac.currentTime;
    tone(185, 'sawtooth', t, 0.16, 0.12, 85);
  }

  function playNewRecord() {
    const ac = ensureContext();
    if (!ac) return;
    const t = ac.currentTime;
    [587.33, 739.99, 880, 1174.66].forEach((f, idx) => {
      tone(f, 'triangle', t + idx * 0.07, 0.2, 0.15);
    });
  }

  function playBossAlert() {
    const ac = ensureContext();
    if (!ac) return;
    const t = ac.currentTime;
    tone(220, 'sawtooth', t, 0.15, 0.12, 165);
    tone(220, 'sawtooth', t + 0.19, 0.15, 0.12, 165);
    tone(146.83, 'sawtooth', t + 0.38, 0.32, 0.15, 98);
  }

  function sanitizeSpeechText(text, isEnglish) {
    return String(text || '')
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{23E9}-\u{23FA}\u{FE00}-\u{FE0F}\u200D]/gu, '')
      .replace(/（\s*）/g, isEnglish ? ' blank ' : '乜嘢')
      .replace(/_{2,}/g, isEnglish ? ' blank ' : '乜嘢')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function speakQuestion(text, lang = 'zh-HK') {
    if (muted || !('speechSynthesis' in window)) return false;
    try {
      window.speechSynthesis.cancel();
      const isEnglish = lang === 'en-GB' || String(lang).startsWith('en');
      const cleaned = sanitizeSpeechText(text, isEnglish);
      if (!cleaned) return false;
      const utter = new SpeechSynthesisUtterance(cleaned);
      const voices = window.speechSynthesis.getVoices();

      if (isEnglish) {
        utter.lang = 'en-GB';
        const v = voices.find((x) => x.lang === 'en-GB') || voices.find((x) => x.lang.startsWith('en'));
        if (v) utter.voice = v;
        utter.rate = 0.92;
      } else {
        utter.lang = 'zh-HK';
        const v =
          voices.find((x) => x.lang === 'zh-HK') ||
          voices.find((x) => x.lang.toLowerCase().includes('hk')) ||
          voices.find((x) => x.lang.startsWith('zh'));
        if (v) utter.voice = v;
        utter.rate = 0.95;
      }
      window.speechSynthesis.speak(utter);
      return true;
    } catch (_) {
      return false;
    }
  }

  function speakHint(text, fallbackLang = 'zh-HK') {
    const raw = String(text || '');
    const hasCjk = /[\u4e00-\u9fff]/.test(raw);
    return speakQuestion(raw, hasCjk ? 'zh-HK' : (fallbackLang || 'zh-HK'));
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
    if (muted) {
      stopSpeech();
    }
  }

  function isMuted() {
    return muted;
  }

  return {
    playCorrect,
    playComboHit,
    playWrongAlert,
    playLevelUp,
    playJump,
    playSlash,
    playDash,
    playParryCounter,
    playUltimateCutIn,
    playTacticalSkill,
    playSkill: playUltimateCutIn,
    playCoin,
    playMonsterHit,
    playMonsterDefeat,
    playHurt,
    playNewRecord,
    playBossAlert,
    speakQuestion,
    speakHint,
    stopSpeech,
    setMuted,
    isMuted
  };
})();
