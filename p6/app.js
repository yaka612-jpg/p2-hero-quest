/**
 * 《呈分覺醒：星穹學園戰紀》P.6 SSPA Main Controller
 * Features:
 * - 300 Curated HK P.6 SSPA Questions (1★基礎固本 / 2★呈分實戰 / 3★Band 1 挑戰) + Infinite Generator
 * - Tactical Quiz Hub: Speed Crit Timer, Combo Multiplier, Overdrive Tiers, 3 Tactical Skills (破妄/時停/拆招)
 * - Nemesis Rift Revenge Loop (2x EXP Re-Quiz upon breaking Nemesis Elite in Action Combat)
 * - Weighted Mock SSPA Ranked Exam (中9:英9:數9:常6 -> Band 1A..Band 3 Predictor)
 * - 6 Cyber-Anime Warzones + Endless Void Rift + Boss Shield-Break Quiz Duel
 * - Quantum Armory Forging (+1 ~ +10) & 4 Evolvable Mythic Summons (Lv.1 ~ Lv.10)
 * - Shared Family VIP Pass (HK$8/月 · HK$48/年) across P.2 & P.6 editions + Offline PWA
 */
(function () {
  const SAVE_KEY = 'hk_p6_sspa_save_v1';
  const P2_SAVE_KEY = 'hk_p2_hero_save_v1';
  const SHARED_VIP_KEY = 'hk_shared_vip_v1';
  const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

  const SUBJECT_LABELS = {
    chinese: '📖 中文',
    english: '🔤 English',
    math: '🔢 數學',
    gs: '🌍 常識',
    custom: '⭐ 家長自訂'
  };

  const HERO_ROLES = [
    {
      id: 'blade',
      name: '⚡ 蒼雷劍豪',
      perk: '均衡突襲 · 雙刀雷電連斬 · 攻速穩定',
      skill: '蒼雷·瞬獄千鳥斬',
      cost: 0,
      vipOnly: false,
      hpBonus: 0,
      atkBonus: 0,
      speedBonus: 10,
      expMult: 1
    },
    {
      id: 'sniper',
      name: '🎯 量子狙擊手',
      perk: '跑速 +25 · 攻擊 +5 · 遠程量子貫穿砲',
      skill: '零式量子貫穿砲',
      cost: 120,
      vipOnly: false,
      hpBonus: 0,
      atkBonus: 5,
      speedBonus: 25,
      expMult: 1
    },
    {
      id: 'pyro',
      name: '🔥 紅蓮魔導師',
      perk: '攻擊 +12 · 業火高爆法球 (+15 🛡️)',
      skill: '紅蓮業火流星陣',
      cost: 0,
      vipOnly: true,
      hpBonus: 15,
      atkBonus: 12,
      speedBonus: 10,
      expMult: 1
    },
    {
      id: 'valkyrie',
      name: '🦾 幻影機甲師',
      perk: '護盾 +45 · 攻擊 +10 · 極限光翼裝甲',
      skill: '極限光翼超載斬',
      cost: 0,
      vipOnly: true,
      hpBonus: 45,
      atkBonus: 10,
      speedBonus: 15,
      expMult: 1
    },
    {
      id: 'assassin',
      name: '🌙 暗影刺客',
      perk: '跑速 +45 · 攻擊 +12 · 瞬步高暴擊暗刃',
      skill: '虛空影舞·破界刃',
      cost: 0,
      vipOnly: true,
      hpBonus: 15,
      atkBonus: 12,
      speedBonus: 45,
      expMult: 1
    },
    {
      id: 'dragon',
      name: '🐉 星穹龍騎士',
      perk: '攻擊 +14 · 護盾 +30 · 答題 EXP 再 +25%！',
      skill: '星穹真龍破陣槍',
      cost: 0,
      vipOnly: true,
      hpBonus: 30,
      atkBonus: 14,
      speedBonus: 20,
      expMult: 1.25
    }
  ];

  const WARZONES = [
    {
      id: 1,
      title: '第 1 戰區：🌃 霓虹維港天台',
      startMeter: 0,
      perSubjectTarget: 2,
      targetAnswers: 8,
      quizUnlockAnswers: 3,
      targetMeters: 140,
      bossKind: 'boss_neon',
      bossName: '⚡ 維港霓虹幻影王',
      quizHits: 4,
      quizStars: 1,
      rewardCoins: 140,
      rewardExp: 70
    },
    {
      id: 2,
      title: '第 2 戰區：💾 量子數據迷宮',
      startMeter: 140,
      perSubjectTarget: 5,
      targetAnswers: 20,
      quizUnlockAnswers: 10,
      targetMeters: 300,
      bossKind: 'boss_matrix',
      bossName: '🔮 量子矩陣支配者',
      quizHits: 4,
      quizStars: 1,
      rewardCoins: 200,
      rewardExp: 110
    },
    {
      id: 3,
      title: '第 3 戰區：🌊 深海軌道電梯',
      startMeter: 300,
      perSubjectTarget: 9,
      targetAnswers: 36,
      quizUnlockAnswers: 24,
      targetMeters: 480,
      bossKind: 'boss_abyss',
      bossName: '🔱 深淵泰坦機神',
      quizHits: 4,
      quizStars: 2,
      rewardCoins: 280,
      rewardExp: 160
    },
    {
      id: 4,
      title: '第 4 戰區：🌋 赤紅熔核要塞',
      startMeter: 480,
      perSubjectTarget: 14,
      targetAnswers: 56,
      quizUnlockAnswers: 40,
      targetMeters: 680,
      bossKind: 'boss_magma',
      bossName: '🔥 煉獄災厄炎帝',
      quizHits: 4,
      quizStars: 2,
      rewardCoins: 360,
      rewardExp: 220
    },
    {
      id: 5,
      title: '第 5 戰區：🕰️ 時空圖書聖殿',
      startMeter: 680,
      perSubjectTarget: 20,
      targetAnswers: 80,
      quizUnlockAnswers: 60,
      targetMeters: 920,
      bossKind: 'boss_chrono',
      bossName: '⏳ 時序裂隙審判者',
      quizHits: 4,
      quizStars: 3,
      rewardCoins: 460,
      rewardExp: 300
    },
    {
      id: 6,
      title: '第 6 戰區：🌌 星穹狀元神域',
      startMeter: 920,
      perSubjectTarget: 27,
      targetAnswers: 108,
      quizUnlockAnswers: 84,
      targetMeters: 1200,
      bossKind: 'boss_astral',
      bossName: '👑 星穹終焉魔神皇',
      quizHits: 4,
      quizStars: 3,
      rewardCoins: 650,
      rewardExp: 450
    }
  ];

  const SHOP_ITEMS = [
    {
      id: 'cyber_blade',
      name: '⚡ 電漿光子武士刀',
      type: 'weapon',
      cost: 90,
      atkPerLv: 4,
      hpPerLv: 0,
      spdPerLv: 2,
      vipOnly: false
    },
    {
      id: 'aegis_rig',
      name: '🛡️ 賽博防禦立場甲',
      type: 'armor',
      cost: 100,
      atkPerLv: 1,
      hpPerLv: 18,
      spdPerLv: 0,
      vipOnly: false
    },
    {
      id: 'quantum_core',
      name: '💠 量子超導反應爐',
      type: 'core',
      cost: 130,
      atkPerLv: 5,
      hpPerLv: 10,
      spdPerLv: 4,
      vipOnly: false
    },
    {
      id: 'vip_railblade',
      name: '🌟 天翔星穹神劍（VIP）',
      type: 'weapon',
      cost: 0,
      atkPerLv: 7,
      hpPerLv: 12,
      spdPerLv: 5,
      vipOnly: true
    }
  ];

  const SUMMON_DEFS = [
    { id: 'tiger', name: '⚡ 蒼雷白虎', perk: 'Lv.1–10 提升戰術攻擊與暴擊', cost: 110, atkBase: 4, hpBase: 10, expMult: 1.0, vipOnly: false },
    { id: 'phoenix', name: '🔥 赤焰朱雀', perk: 'Lv.1–10 提升護盾上限與回復', cost: 140, atkBase: 3, hpBase: 22, expMult: 1.05, vipOnly: false },
    { id: 'mechadrake', name: '💠 量子機械龍（VIP）', perk: 'VIP 神獸 · EXP +12% 兼高攻防', cost: 0, atkBase: 6, hpBase: 24, expMult: 1.12, vipOnly: true },
    { id: 'ninetails', name: '🌌 星穹九尾（VIP）', perk: 'VIP 神獸 · EXP +18% 兼爆裂傷害', cost: 0, atkBase: 8, hpBase: 18, expMult: 1.18, vipOnly: true }
  ];

  const BESTIARY_DEFS = [
    { kind: 'drone', name: '偵查無人機', bio: '空中巡邏並發射單發紅光粒子彈，彈反即可反射擊墜。' },
    { kind: 'hound', name: '電磁獵犬', bio: '高速地面突進單位，留意跳躍或正面揮斬。' },
    { kind: 'phantom', name: '幽影劍士', bio: '揮舞高周波太刀的賽博武者，近距離出手前會亮起紅光。' },
    { kind: 'golem', name: '重裝機甲傀儡', bio: '護甲極厚，建議用連斬三段或完美彈反破防。' },
    { kind: 'wyvern', name: '虛空飛龍', bio: '盤旋於高空射擊，二段跳連斬或量子砲可輕鬆擊落。' },
    { kind: 'nemesis', name: '【破】心魔裂隙精英', bio: '答錯題目時實體化追擊的精英！擊破後可奪回雙倍 EXP 重答！' },
    { kind: 'boss_neon', name: '維港霓虹幻影王', bio: '第 1 戰區首領，擅長高壓電磁彈，把握紅光閃爍按「彈反」。' },
    { kind: 'boss_matrix', name: '量子矩陣支配者', bio: '第 2 戰區首領，掌握量子干擾場。' },
    { kind: 'boss_abyss', name: '深淵泰坦機神', bio: '第 3 戰區守門巨神，護甲厚重。' },
    { kind: 'boss_magma', name: '煉獄災厄炎帝', bio: '第 4 戰區烈焰魔神，考驗節奏與二段跳躲避。' },
    { kind: 'boss_chrono', name: '時序裂隙審判者', bio: '第 5 戰區守護者，攻擊頻率極高。' },
    { kind: 'boss_astral', name: '星穹終焉魔神皇', bio: '最終呈分試煉大魔王！唯有全科 Band 1 戰士能正面彈反壓制。' }
  ];

  const ACHIEVEMENTS = [
    { id: 'ach_ans_10', title: '📘 初探呈分', desc: '累計答中 10 條呈分試題', rewardCoins: 50, rewardExp: 40, check: (st) => (st.totalAnsweredRight || 0) >= 10, progress: (st) => `${Math.min(10, st.totalAnsweredRight || 0)}/10` },
    { id: 'ach_ans_60', title: '⚡ 試場戰術家', desc: '累計答中 60 條呈分試題', rewardCoins: 140, rewardExp: 110, check: (st) => (st.totalAnsweredRight || 0) >= 60, progress: (st) => `${Math.min(60, st.totalAnsweredRight || 0)}/60` },
    { id: 'ach_ans_150', title: '🏆 呈分百戰王', desc: '累計答中 150 條呈分試題', rewardCoins: 300, rewardExp: 240, check: (st) => (st.totalAnsweredRight || 0) >= 150, progress: (st) => `${Math.min(150, st.totalAnsweredRight || 0)}/150` },
    { id: 'ach_ans_300', title: '👑 三百題全通狀元', desc: '累計答中 300 條呈分試題', rewardCoins: 600, rewardExp: 500, check: (st) => (st.totalAnsweredRight || 0) >= 300, progress: (st) => `${Math.min(300, st.totalAnsweredRight || 0)}/300` },
    { id: 'ach_streak_10', title: '🔥 零失誤十連擊', desc: '最高答題 Combo 達到 10 連中', rewardCoins: 120, rewardExp: 90, check: (st) => (st.maxQuizStreak || 0) >= 10, progress: (st) => `${Math.min(10, st.maxQuizStreak || 0)}/10` },
    { id: 'ach_parry_5', title: '💨 瞬步彈反大師', desc: '戰鬥累計發動 5 次完美彈反 (Parry)', rewardCoins: 120, rewardExp: 90, check: (st) => (st.totalParries || 0) >= 5, progress: (st) => `${Math.min(5, st.totalParries || 0)}/5` },
    { id: 'ach_parry_25', title: '⚡ 絕對反擊領域', desc: '戰鬥累計發動 25 次完美彈反', rewardCoins: 320, rewardExp: 220, check: (st) => (st.totalParries || 0) >= 25, progress: (st) => `${Math.min(25, st.totalParries || 0)}/25` },
    { id: 'ach_mock_finish', title: '📝 模擬試完成者', desc: '完成至少 1 次全真模擬呈分試', rewardCoins: 100, rewardExp: 80, check: (st) => (st.mockExamsDone || 0) >= 1, progress: (st) => `${Math.min(1, st.mockExamsDone || 0)}/1` },
    { id: 'ach_mock_b1', title: '🎓 Band 1 預備生', desc: '於模擬呈分試獲得 Band 1（≥74%）', rewardCoins: 350, rewardExp: 280, check: (st) => (st.bestMockScore || 0) >= 74, progress: (st) => `${Math.min(74, st.bestMockScore || 0)}/74%` },
    { id: 'ach_dist_140', title: '🌃 維港破風者', desc: '最遠突進距離達 140 米', rewardCoins: 80, rewardExp: 60, check: (st) => (st.bestMeters || 0) >= 140, progress: (st) => `${Math.min(140, st.bestMeters || 0)}/140m` },
    { id: 'ach_dist_480', title: '🌊 深淵突破手', desc: '最遠突進距離達 480 米', rewardCoins: 200, rewardExp: 150, check: (st) => (st.bestMeters || 0) >= 480, progress: (st) => `${Math.min(480, st.bestMeters || 0)}/480m` },
    { id: 'ach_dist_920', title: '🌌 星穹遠征傳奇', desc: '最遠突進距離達 920 米', rewardCoins: 480, rewardExp: 360, check: (st) => (st.bestMeters || 0) >= 920, progress: (st) => `${Math.min(920, st.bestMeters || 0)}/920m` },
    { id: 'ach_lv_5', title: '⚔️ 一階覺醒', desc: '角色等級達到 Lv.5', rewardCoins: 80, rewardExp: 0, check: (st) => (st.level || 1) >= 5, progress: (st) => `Lv.${Math.min(5, st.level || 1)}/5` },
    { id: 'ach_lv_20', title: '🐉 龍騎士降臨', desc: '角色等級達到 Lv.20', rewardCoins: 260, rewardExp: 0, check: (st) => (st.level || 1) >= 20, progress: (st) => `Lv.${Math.min(20, st.level || 1)}/20` },
    { id: 'ach_forge_5', title: '🔧 量子工匠', desc: '任意武裝強化至 +5 級', rewardCoins: 150, rewardExp: 110, check: (st) => Math.max(0, ...Object.values(st.gearLevels || {})) >= 5, progress: (st) => `Lv.${Math.min(5, Math.max(0, ...Object.values(st.gearLevels || {})))}/5` },
    { id: 'ach_chap_6', title: '🌠 星穹狀元王座', desc: '擊敗第 6 戰區魔神問答戰', rewardCoins: 650, rewardExp: 450, check: (st) => Boolean((st.bossQuizCleared || {})[6]), progress: (st) => (st.bossQuizCleared || {})[6] ? '1/1' : '0/1' }
  ];

  const DAILY_QUEST_DEFS = [
    { id: 'p6_q_ans8', title: '📝 今日答中 8 條呈分題', target: 8, metric: 'answeredRight', rewardCoins: 60, rewardExp: 45 },
    { id: 'p6_q_parry2', title: '💨 今日戰鬥發動 2 次完美彈反', target: 2, metric: 'parries', rewardCoins: 75, rewardExp: 60 },
    { id: 'p6_q_run140', title: '🏃 單次出擊衝過 140 米', target: 140, metric: 'bestRunMeters', rewardCoins: 80, rewardExp: 60 }
  ];

  function getTodayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function getYesterdayKey() {
    const d = new Date(Date.now() - 86400000);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function computeVipChecksum(plan, body) {
    const input = 'HKP2-STORYBOOK-2026:' + plan + ':' + body;
    let hash = 5381;
    for (let i = 0; i < input.length; i++) {
      hash = ((hash * 33) ^ input.charCodeAt(i)) >>> 0;
    }
    return CODE_ALPHABET[hash % CODE_ALPHABET.length] + CODE_ALPHABET[Math.floor(hash / CODE_ALPHABET.length) % CODE_ALPHABET.length];
  }

  function validateVipCode(raw) {
    const code = String(raw || '').trim().toUpperCase();
    if (code === 'VIP8') return { valid: true, plan: 'monthly', days: 30, label: 'HK$8 月費體驗碼（雙版通用）' };
    if (code === 'VIP48') return { valid: true, plan: 'yearly', days: 365, label: 'HK$48 全年體驗碼（雙版通用）' };
    const m = code.match(/^HKP[26]-([MY])-([A-Z2-9]{4})-([A-Z2-9]{2})$/);
    if (!m) return { valid: false };
    if (m[3] !== computeVipChecksum(m[1], m[2])) return { valid: false };
    return {
      valid: true,
      plan: m[1] === 'Y' ? 'yearly' : 'monthly',
      days: m[1] === 'Y' ? 365 : 30,
      label: m[1] === 'Y' ? 'HK$48 全年通行證（雙版通用）' : 'HK$8 月費通行證（雙版通用）'
    };
  }

  const SHARED_NAME_KEY = 'hk_shared_player_name_v1';

  function readSharedPlayerName() {
    try {
      return String(localStorage.getItem(SHARED_NAME_KEY) || '').trim();
    } catch (_) {
      return '';
    }
  }

  function writeSharedPlayerName(name) {
    try {
      localStorage.setItem(SHARED_NAME_KEY, String(name || '').trim());
    } catch (_) {}
  }

  function readSiblingVip() {
    try {
      const shared = JSON.parse(localStorage.getItem(SHARED_VIP_KEY) || 'null');
      if (shared && shared.vipActive && (!shared.vipExpiresAt || Date.now() < shared.vipExpiresAt)) {
        return shared;
      }
      const p2 = JSON.parse(localStorage.getItem(P2_SAVE_KEY) || 'null');
      if (p2 && p2.vipActive && (!p2.vipExpiresAt || Date.now() < p2.vipExpiresAt)) {
        return { vipActive: true, vipPlanLabel: p2.vipPlanLabel || '雙版通用通行證', vipExpiresAt: p2.vipExpiresAt || null };
      }
    } catch (_) {}
    return null;
  }

  function defaultState() {
    const today = getTodayKey();
    return {
      playerName: readSharedPlayerName(),
      level: 1,
      exp: 0,
      coins: 0,
      streak: 0,
      maxQuizStreak: 0,
      totalAnsweredRight: 0,
      totalParries: 0,
      tp: 3,
      sortieCharge: 0,
      bestMeters: 0,
      studyStreak: 1,
      lastStudyDate: today,
      selectedRole: 'blade',
      ownedRoles: ['blade'],
      ownedGear: [],
      gearLevels: {},
      ownedSummons: [],
      equippedSummon: '',
      summonLevels: {},
      vipActive: false,
      vipPlanLabel: '',
      vipExpiresAt: null,
      selectedStartChapter: 1,
      bossQuizCleared: {},
      bossReadyNotified: {},
      chaptersClaimed: [],
      achievementsClaimed: [],
      difficultyMode: 'auto',
      tutorialSeen: false,
      mockExamsDone: 0,
      bestMockScore: null,
      statsBySubject: {
        chinese: { right: 0, total: 0 },
        english: { right: 0, total: 0 },
        math: { right: 0, total: 0 },
        gs: { right: 0, total: 0 }
      },
      weaknessLog: [],
      reviewDeckIds: [],
      dynamicReviewQuestions: [],
      bestiaryKills: {},
      bestiaryClaimed: [],
      daily: {
        date: today,
        answeredRight: 0,
        parries: 0,
        bestRunMeters: 0,
        claimed: []
      },
      customQuestions: []
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      const st = raw ? Object.assign(defaultState(), JSON.parse(raw)) : defaultState();
      if (typeof st.playerName !== 'string' || !st.playerName.trim()) {
        st.playerName = readSharedPlayerName();
      }
      const today = getTodayKey();
      if (!st.daily || st.daily.date !== today) {
        st.daily = { date: today, answeredRight: 0, parries: 0, bestRunMeters: 0, claimed: [] };
        if (st.lastStudyDate === getYesterdayKey()) st.studyStreak = (st.studyStreak || 0) + 1;
        else if (st.lastStudyDate !== today) st.studyStreak = 1;
        st.lastStudyDate = today;
      }
      if (st.vipExpiresAt && Date.now() > st.vipExpiresAt) {
        st.vipActive = false;
        st.vipPlanLabel = '';
        st.vipExpiresAt = null;
      }
      if (!st.vipActive) {
        const sibling = readSiblingVip();
        if (sibling) {
          st.vipActive = true;
          st.vipPlanLabel = sibling.vipPlanLabel || '雙版通用通行證';
          st.vipExpiresAt = sibling.vipExpiresAt || null;
        }
      }
      if (!st.bossReadyNotified || typeof st.bossReadyNotified !== 'object') {
        st.bossReadyNotified = {};
      }
      return st;
    } catch (_) {
      return defaultState();
    }
  }

  let state = loadState();
  let activeSubject = 'all';
  let currentQuestion = null;
  let lastMissedQuestion = null;
  let isRevengeMode = false;
  let quizLocked = false;
  let speedMaxTime = 35;
  let speedTimeLeft = 35;
  let speedTimerId = null;
  let freezeSeconds = 0;
  let currentSpeedMult = 1.5;
  let recentIds = [];
  let parentUnlocked = false;
  let parentGatePair = [123, 456];
  let resetGatePair = [123, 456];
  let activeShopTab = 'gear';
  let activeBestiaryTab = 'monsters';

  // Mock Exam state
  let mockState = {
    active: false,
    questions: [],
    idx: 0,
    answers: [],
    timeLeft: 720,
    timerId: null
  };

  // Boss Quiz state
  let bqState = {
    active: false,
    chapter: null,
    bossHp: 4,
    bossMaxHp: 4,
    heroHearts: 3,
    timerId: null,
    timeLeft: 40,
    maxTime: 40,
    locked: false,
    question: null,
    usedIds: [],
    subjectQueue: ['chinese', 'english', 'math', 'gs'],
    clearedSubjects: []
  };

  function saveState() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  const el = {
    heroAvatarBox: document.getElementById('hero-avatar-box'),
    btnEditName: document.getElementById('btn-edit-name'),
    playerNameText: document.getElementById('player-name-text'),
    heroLevelBadge: document.getElementById('hero-level-badge'),
    heroTitleText: document.getElementById('hero-title-text'),
    sspaBandBadge: document.getElementById('sspa-band-badge'),
    dailyStreakBadge: document.getElementById('daily-streak-badge'),
    vipStatusBadge: document.getElementById('vip-status-badge'),
    btnOpenShowoff: document.getElementById('btn-open-showoff'),
    btnFullscreen: document.getElementById('btn-fullscreen'),
    btnOpenMore: document.getElementById('btn-open-more'),
    btnLaunchSortie: document.getElementById('btn-launch-sortie'),
    sortieBtnCharge: document.getElementById('sortie-btn-charge'),
    sortieReadyDot: document.getElementById('sortie-ready-dot'),
    btnMockExam: document.getElementById('btn-mock-exam'),
    btnOpenRoles: document.getElementById('btn-open-roles'),
    btnRoleReset: document.getElementById('btn-role-reset'),
    btnOpenShop: document.getElementById('btn-open-shop'),
    btnOpenBestiary: document.getElementById('btn-open-bestiary'),
    bestiaryDot: document.getElementById('bestiary-dot'),
    btnOpenDaily: document.getElementById('btn-open-daily'),
    dailyDot: document.getElementById('daily-dot'),
    btnOpenParent: document.getElementById('btn-open-parent'),
    btnMute: document.getElementById('btn-mute'),
    moreModal: document.getElementById('more-modal'),
    btnCloseMore: document.getElementById('btn-close-more'),
    btnMoreFullscreen: document.getElementById('btn-more-fullscreen'),
    btnMoreRename: document.getElementById('btn-more-rename'),
    btnOpenReset: document.getElementById('btn-open-reset'),
    resetModal: document.getElementById('reset-modal'),
    btnCloseReset: document.getElementById('btn-close-reset'),
    resetGatePrompt: document.getElementById('reset-gate-prompt'),
    resetGateInput: document.getElementById('reset-gate-input'),
    btnConfirmReset: document.getElementById('btn-confirm-reset'),
    resetGateError: document.getElementById('reset-gate-error'),
    showoffModal: document.getElementById('showoff-modal'),
    btnCloseShowoff: document.getElementById('btn-close-showoff'),
    playerNameInput: document.getElementById('player-name-input'),
    btnSaveName: document.getElementById('btn-save-name'),
    showoffCanvas: document.getElementById('showoff-canvas'),
    btnDownloadShowoff: document.getElementById('btn-download-showoff'),
    btnShareShowoff: document.getElementById('btn-share-showoff'),
    statMaxHp: document.getElementById('stat-max-hp'),
    statAtk: document.getElementById('stat-atk'),
    statBestMeters: document.getElementById('stat-best-meters'),
    statCoins: document.getElementById('stat-coins'),
    expText: document.getElementById('exp-text'),
    expBar: document.getElementById('exp-bar'),
    chargeText: document.getElementById('charge-text'),
    chargeBar: document.getElementById('charge-bar'),
    heroWeaponTier: document.getElementById('hero-weapon-tier'),
    chapterBanner: document.getElementById('chapter-banner'),
    chapterBannerTitle: document.getElementById('chapter-banner-title'),
    chapterStartPill: document.getElementById('chapter-start-pill'),
    btnBossQuiz: document.getElementById('btn-boss-quiz'),
    p6BossBtnLabel: document.getElementById('p6-boss-btn-label'),
    bossReadyDot: document.getElementById('boss-ready-dot'),
    btnOpenMap: document.getElementById('btn-open-map'),
    mapDot: document.getElementById('map-dot'),
    chapterProgAns: document.getElementById('chapter-prog-ans'),
    chapterProgMeters: document.getElementById('chapter-prog-meters'),
    chapterProgBoss: document.getElementById('chapter-prog-boss'),
    quizScreen: document.getElementById('quiz-screen'),
    runnerScreen: document.getElementById('runner-screen'),
    weaknessCountPill: document.getElementById('weakness-count-pill'),
    weaknessTabBtn: document.getElementById('subject-filter-weakness'),
    customTabBtn: document.getElementById('subject-filter-custom'),
    weaknessModeBanner: document.getElementById('weakness-mode-banner'),
    retryBanner: document.getElementById('retry-banner'),
    speedTimerText: document.getElementById('speed-timer-text'),
    streakPill: document.getElementById('streak-pill'),
    speedTimerBar: document.getElementById('speed-timer-bar'),
    tpCount: document.getElementById('tp-count'),
    btnSkill5050: document.getElementById('btn-skill-5050'),
    btnSkillFreeze: document.getElementById('btn-skill-freeze'),
    btnSkillInsight: document.getElementById('btn-skill-insight'),
    questionTopicTag: document.getElementById('question-topic-tag'),
    questionStarsTag: document.getElementById('question-stars-tag'),
    questionCountBadge: document.getElementById('question-count-badge'),
    btnDifficultyMode: document.getElementById('btn-difficulty-mode'),
    btnSpeakQuestion: document.getElementById('btn-speak-question'),
    questionText: document.getElementById('question-text'),
    optionsGrid: document.getElementById('options-grid'),
    optionBtns: [
      document.getElementById('option-btn-0'),
      document.getElementById('option-btn-1'),
      document.getElementById('option-btn-2'),
      document.getElementById('option-btn-3')
    ],
    breakdownBox: document.getElementById('breakdown-box'),
    breakdownText: document.getElementById('breakdown-text'),
    btnSpeakHint: document.getElementById('btn-speak-hint'),
    quizFeedback: document.getElementById('quiz-feedback'),
    hudBiomePill: document.getElementById('hud-biome-pill'),
    runnerOverdriveBadge: document.getElementById('runner-overdrive-badge'),
    hudMeters: document.getElementById('hud-meters'),
    hudBest: document.getElementById('hud-best'),
    hudHpText: document.getElementById('hud-hp-text'),
    hudHpBar: document.getElementById('hud-hp-bar'),
    hudParries: document.getElementById('hud-parries'),
    hudKills: document.getElementById('hud-kills'),
    hudBosses: document.getElementById('hud-bosses'),
    hudCoins: document.getElementById('hud-coins'),
    runnerCanvas: document.getElementById('runner-canvas'),
    btnEndSortie: document.getElementById('btn-end-sortie'),
    vbtnJump: document.getElementById('vbtn-jump'),
    vbtnParry: document.getElementById('vbtn-parry'),
    vbtnUlt: document.getElementById('vbtn-ult'),
    vbtnUltPct: document.getElementById('vbtn-ult-pct'),
    vbtnAttack: document.getElementById('vbtn-attack'),
    runSummaryModal: document.getElementById('run-summary-modal'),
    summaryRecordBadge: document.getElementById('summary-record-badge'),
    summaryLead: document.getElementById('summary-lead'),
    summaryMeters: document.getElementById('summary-meters'),
    summaryKills: document.getElementById('summary-kills'),
    summaryParries: document.getElementById('summary-parries'),
    summaryBosses: document.getElementById('summary-bosses'),
    summaryCoins: document.getElementById('summary-coins'),
    summaryPowerTip: document.getElementById('summary-power-tip'),
    btnRevengeQuiz: document.getElementById('btn-revenge-quiz'),
    btnReturnRetry: document.getElementById('btn-return-retry'),
    mockExamModal: document.getElementById('mock-exam-modal'),
    btnCloseMock: document.getElementById('btn-close-mock'),
    mockIntroPane: document.getElementById('mock-intro-pane'),
    btnStartMockExam: document.getElementById('btn-start-mock-exam'),
    mockActivePane: document.getElementById('mock-active-pane'),
    mockProgressPill: document.getElementById('mock-progress-pill'),
    btnMockSpeak: document.getElementById('btn-mock-speak'),
    mockTimerPill: document.getElementById('mock-timer-pill'),
    mockQuestionText: document.getElementById('mock-question-text'),
    mockOptBtns: [
      document.getElementById('mock-opt-0'),
      document.getElementById('mock-opt-1'),
      document.getElementById('mock-opt-2'),
      document.getElementById('mock-opt-3')
    ],
    mockResultPane: document.getElementById('mock-result-pane'),
    mockBandHeadline: document.getElementById('mock-band-headline'),
    mockScoreSub: document.getElementById('mock-score-sub'),
    mockSubjectBars: document.getElementById('mock-subject-bars'),
    mockReviewList: document.getElementById('mock-review-list'),
    btnRetryMockExam: document.getElementById('btn-retry-mock-exam'),
    bestiaryModal: document.getElementById('bestiary-modal'),
    btnCloseBestiary: document.getElementById('btn-close-bestiary'),
    bestiaryTabMonsters: document.getElementById('bestiary-tab-monsters'),
    bestiaryTabAch: document.getElementById('bestiary-tab-ach'),
    bestiaryGrid: document.getElementById('bestiary-grid'),
    dailyModal: document.getElementById('daily-modal'),
    btnCloseDaily: document.getElementById('btn-close-daily'),
    dailyStreakInfo: document.getElementById('daily-streak-info'),
    dailyQuestsList: document.getElementById('daily-quests-list'),
    roleModal: document.getElementById('role-modal'),
    roleCoinsDisplay: document.getElementById('role-coins-display'),
    btnCloseRole: document.getElementById('btn-close-role'),
    roleCardsGrid: document.getElementById('role-cards-grid'),
    shopModal: document.getElementById('shop-modal'),
    shopCoinsDisplay: document.getElementById('shop-coins-display'),
    btnCloseShop: document.getElementById('btn-close-shop'),
    shopTabGear: document.getElementById('shop-tab-gear'),
    shopTabPets: document.getElementById('shop-tab-pets'),
    shopItemsGrid: document.getElementById('shop-items-grid'),
    parentModal: document.getElementById('parent-modal'),
    btnCloseParent: document.getElementById('btn-close-parent'),
    parentGate: document.getElementById('parent-gate'),
    parentGatePrompt: document.getElementById('parent-gate-prompt'),
    parentGateInput: document.getElementById('parent-gate-input'),
    btnUnlockParent: document.getElementById('btn-unlock-parent'),
    parentGateError: document.getElementById('parent-gate-error'),
    parentDashboard: document.getElementById('parent-dashboard'),
    toggleVipDemo: document.getElementById('toggle-vip-demo'),
    vipCodeInput: document.getElementById('vip-code-input'),
    btnActivateVipCode: document.getElementById('btn-activate-vip-code'),
    vipCodeStatus: document.getElementById('vip-code-status'),
    accuracyBars: document.getElementById('accuracy-bars'),
    weaknessList: document.getElementById('weakness-list'),
    customQForm: document.getElementById('custom-q-form'),
    customSubject: document.getElementById('custom-subject'),
    customTopic: document.getElementById('custom-topic'),
    customQ: document.getElementById('custom-q'),
    customAns: document.getElementById('custom-ans'),
    customD1: document.getElementById('custom-d1'),
    customD2: document.getElementById('custom-d2'),
    customD3: document.getElementById('custom-d3'),
    customHint: document.getElementById('custom-hint'),
    customQList: document.getElementById('custom-q-list'),
    btnResetSave: document.getElementById('btn-reset-save'),
    mapModal: document.getElementById('map-modal'),
    btnCloseMap: document.getElementById('btn-close-map'),
    mapChaptersList: document.getElementById('map-chapters-list'),
    bossQuizModal: document.getElementById('boss-quiz-modal'),
    bqTitle: document.getElementById('bq-title'),
    btnCloseBossQuiz: document.getElementById('btn-close-boss-quiz'),
    bqHeroSvg: document.getElementById('bq-hero-svg'),
    bqHeroHearts: document.getElementById('bq-hero-hearts'),
    bqBossSvg: document.getElementById('bq-boss-svg'),
    bqBossName: document.getElementById('bq-boss-name'),
    bqBossHpBar: document.getElementById('bq-boss-hp-bar'),
    bqBossHpText: document.getElementById('bq-boss-hp-text'),
    bqSubjectShields: document.getElementById('bq-subject-shields'),
    bqQuestionTopic: document.getElementById('bq-question-topic'),
    bqQuestionStars: document.getElementById('bq-question-stars'),
    btnBqSpeak: document.getElementById('btn-bq-speak'),
    bqTimerText: document.getElementById('bq-timer-text'),
    bqTimerBar: document.getElementById('bq-timer-bar'),
    bqQuestionText: document.getElementById('bq-question-text'),
    bqOptBtns: [
      document.getElementById('bq-opt-0'),
      document.getElementById('bq-opt-1'),
      document.getElementById('bq-opt-2'),
      document.getElementById('bq-opt-3')
    ],
    bqFeedback: document.getElementById('bq-feedback'),
    levelupToast: document.getElementById('levelup-toast')
  };

  const combatArena = new window.P6CombatArena(el.runnerCanvas, {
    onHudUpdate(data) {
      el.hudBiomePill.textContent = data.biomeName;
      el.hudMeters.textContent = `${data.meters} 米`;
      el.hudBest.textContent = `${Math.max(state.bestMeters, data.meters)} 米`;
      el.hudHpText.textContent = `${data.hp}/${data.maxHp}`;
      const hpPct = Math.max(0, Math.round((data.hp / data.maxHp) * 100));
      el.hudHpBar.style.width = `${hpPct}%`;
      el.hudHpBar.classList.toggle('low', hpPct <= 30);
      el.hudParries.textContent = String(data.parries);
      el.hudKills.textContent = String(data.kills);
      el.hudBosses.textContent = String(data.bossesDefeated);
      el.hudCoins.textContent = String(data.coins);
      el.vbtnUltPct.textContent = data.ultPct >= 100 ? 'READY' : `${data.ultPct}%`;
      el.vbtnUlt.classList.toggle('ready', data.ultPct >= 100);
      el.vbtnParry.classList.toggle('telegraph-alert', Boolean(data.parryAlert));
      el.vbtnParry.classList.toggle('cooldown', data.parryCdRatio > 0.05);
    },
    onRunEnd(res) {
      document.body.classList.remove('runner-active');
      const isNewRecord = !res.isNemesisRun && res.meters > state.bestMeters;
      if (isNewRecord) state.bestMeters = res.meters;
      state.coins += res.coins;
      state.totalParries += res.parries || 0;
      state.daily.parries = (state.daily.parries || 0) + (res.parries || 0);
      if (!res.isNemesisRun && res.meters > (state.daily.bestRunMeters || 0)) {
        state.daily.bestRunMeters = res.meters;
      }
      for (const [k, cnt] of Object.entries(res.killsByType || {})) {
        state.bestiaryKills[k] = (state.bestiaryKills[k] || 0) + cnt;
      }
      const bonusExp = Math.round(res.kills * 4 + (res.parries || 0) * 10 + (res.bossesDefeated || 0) * 28);
      if (bonusExp > 0) grantExp(bonusExp);

      if (res.isNemesisRun) {
        saveState();
        renderHeader();
        returnToQuizScreen();
        if (res.nemesisDefeated && lastMissedQuestion) {
          loadNextQuestion(lastMissedQuestion);
          showToast('⚔️ 已擊破心魔！即刻重答剛才錯題奪回雙倍 EXP！');
        } else {
          loadNextQuestion();
          showToast('🛡️ 心魔試煉結束，返回答題廳繼續溫習充能！');
        }
        return;
      }

      saveState();
      renderHeader();
      checkBossReadyToast();

      el.summaryRecordBadge.classList.toggle('hidden', !isNewRecord);
      el.summaryMeters.textContent = `${res.meters} 米`;
      el.summaryKills.textContent = `${res.kills} 敵`;
      el.summaryParries.textContent = String(res.parries || 0);
      el.summaryBosses.textContent = `${res.bossesDefeated} 王`;
      el.summaryCoins.textContent = `+${res.coins} 💠`;
      el.summaryLead.textContent = `作戰完成！戰場表現額外獲得 +${bonusExp} ⭐ EXP！`;
      const activeWz = getActiveWarzone();
      if (isWarzoneBossReady(activeWz)) {
        el.summaryPowerTip.textContent = `🔥 戰區條件已達標！返答題廳撳發光「🔥 可破魔神！」挑戰「${activeWz.bossName}」（非強制）！`;
      } else {
        el.summaryPowerTip.textContent = `戰術提示：答題速度越快疊加高連擊倍率，出擊即可解鎖 Tier III–IV 貫穿劍氣；見敵人紅光時按下「💨 彈反」可慢動作破盾並即時回盾！`;
      }

      const canRevenge = Boolean(lastMissedQuestion && (res.nemesisDefeated || isRevengeMode));
      el.btnRevengeQuiz.classList.toggle('hidden', !canRevenge);
      el.runSummaryModal.classList.remove('hidden');
      if (isNewRecord && window.GameAudio) window.GameAudio.playNewRecord();
    }
  });

  function showToast(msg) {
    el.levelupToast.textContent = msg;
    el.levelupToast.classList.remove('hidden');
    clearTimeout(showToast._tid);
    showToast._tid = setTimeout(() => el.levelupToast.classList.add('hidden'), 3200);
  }

  function getExpNeeded(lv) {
    return 60 + (lv - 1) * 32;
  }

  function grantExp(amount) {
    state.exp += amount;
    let leveled = 0;
    while (state.level < 50 && state.exp >= getExpNeeded(state.level)) {
      state.exp -= getExpNeeded(state.level);
      state.level += 1;
      leveled += 1;
    }
    if (leveled > 0) {
      if (window.GameAudio) window.GameAudio.playLevelUp();
      showToast(`⚡ 覺醒突破 Lv.${state.level}！攻防屬性全面躍升！`);
    }
  }

  function getActiveRole() {
    const r = HERO_ROLES.find((x) => x.id === state.selectedRole) || HERO_ROLES[0];
    if (r.vipOnly && !state.vipActive) return HERO_ROLES[0];
    return r;
  }

  function getActiveSummon() {
    if (!state.equippedSummon) return null;
    const s = SUMMON_DEFS.find((x) => x.id === state.equippedSummon);
    if (!s || (s.vipOnly && !state.vipActive)) return null;
    const lv = Math.min(10, Math.max(1, (state.summonLevels || {})[s.id] || 1));
    return { summon: s, level: lv };
  }

  function getHeroStats() {
    const role = getActiveRole();
    const sum = getActiveSummon();
    let gearHp = 0;
    let gearAtk = 0;
    let gearSpd = 0;
    SHOP_ITEMS.forEach((item) => {
      const owned = item.vipOnly ? state.vipActive : state.ownedGear.includes(item.id);
      if (!owned) return;
      const lv = Math.min(10, Math.max(1, (state.gearLevels || {})[item.id] || 1));
      gearHp += item.hpPerLv * lv;
      gearAtk += item.atkPerLv * lv;
      gearSpd += item.spdPerLv * lv;
    });
    const sumAtk = sum ? sum.summon.atkBase + (sum.level - 1) * 2 : 0;
    const sumHp = sum ? sum.summon.hpBase + (sum.level - 1) * 6 : 0;

    return {
      role,
      summonInfo: sum,
      maxHp: 110 + (state.level - 1) * 8 + role.hpBonus + gearHp + sumHp,
      atk: 16 + (state.level - 1) * 2 + role.atkBonus + gearAtk + sumAtk,
      speed: 200 + Math.round((role.speedBonus + gearSpd) * 0.7),
      armorLevel: Math.max(1, (state.gearLevels || {}).aegis_rig || 0)
    };
  }

  function getOverdriveInfo() {
    const tier = state.sortieCharge >= 5 ? 4 : state.sortieCharge >= 3 ? 3 : state.sortieCharge >= 1 ? 2 : 1;
    const critMult = Number((1 + Math.min(0.8, (state.streak || 0) * 0.08)).toFixed(2));
    const tierLabels = ['Tier I', 'Tier II', 'Tier III', 'Tier IV MAX'];
    return { tier, critMult, label: tierLabels[tier - 1] };
  }

  function computePredictedBand() {
    if (typeof state.bestMockScore === 'number') {
      const s = state.bestMockScore;
      if (s >= 90) return { tag: '👑 Band 1A 狀元', pct: s };
      if (s >= 82) return { tag: '🌟 Band 1B 精英', pct: s };
      if (s >= 74) return { tag: '💠 Band 1C 達標', pct: s };
      if (s >= 58) return { tag: '🎯 Band 2 穩健', pct: s };
      return { tag: '🛡️ Band 3 衝刺', pct: s };
    }
    const weights = { chinese: 9, english: 9, math: 9, gs: 6 };
    let wSum = 0;
    let totalW = 0;
    Object.keys(weights).forEach((sub) => {
      const stat = (state.statsBySubject || {})[sub] || { right: 0, total: 0 };
      if (stat.total > 0) {
        wSum += (stat.right / stat.total) * 100 * weights[sub];
        totalW += weights[sub];
      }
    });
    const pct = totalW > 0 ? Math.round(wSum / totalW) : 65;
    if (pct >= 90) return { tag: '👑 Band 1A 預備', pct };
    if (pct >= 82) return { tag: '🌟 Band 1B 預備', pct };
    if (pct >= 74) return { tag: '💠 Band 1C 預備', pct };
    if (pct >= 58) return { tag: '🎯 Band 2 穩健', pct };
    return { tag: '🛡️ Band 3 衝刺', pct };
  }

  function getActiveWarzone() {
    const startId = Math.min(6, Math.max(1, state.selectedStartChapter || 1));
    return WARZONES.find((w) => w.id === startId) || WARZONES[0];
  }

  const CORE_SUBJECTS = ['chinese', 'english', 'math', 'gs'];
  const SHORT_SUBJ_NAMES = { chinese: '中', english: '英', math: '數', gs: '常' };
  const FULL_SUBJ_NAMES = { chinese: '中文', english: '英文', math: '數學', gs: '常識' };

  function shuffleList(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function getWarzoneSubjectProgress(wz) {
    const perTarget = (wz && wz.perSubjectTarget) || Math.max(1, Math.ceil(((wz && wz.targetAnswers) || 8) / 4));
    const counts = {};
    const missing = [];
    let cappedSum = 0;
    CORE_SUBJECTS.forEach((s) => {
      const right = ((state.statsBySubject && state.statsBySubject[s] && state.statsBySubject[s].right) || 0);
      counts[s] = right;
      cappedSum += Math.min(perTarget, right);
      if (right < perTarget) {
        missing.push(`${FULL_SUBJ_NAMES[s]}欠 ${perTarget - right} 題`);
      }
    });
    return {
      perTarget,
      counts,
      cappedSum,
      totalTarget: perTarget * 4,
      allOk: missing.length === 0,
      missingText: missing.join('、')
    };
  }

  function formatWarzoneAnsPill(wz, prog) {
    if (prog.allOk) return '📝 四科達標 ✅';
    const parts = CORE_SUBJECTS.map((s) => `${SHORT_SUBJ_NAMES[s]}${Math.min(prog.perTarget, prog.counts[s])}`).join('·');
    return `📝 ${parts} (各${prog.perTarget})`;
  }

  function isWarzoneCleared(wz) {
    const prog = getWarzoneSubjectProgress(wz);
    const bossDone = Boolean((state.bossQuizCleared || {})[wz.id]);
    const ansSatisfied = prog.allOk || (bossDone && (state.totalAnsweredRight || 0) >= wz.targetAnswers);
    return (
      ansSatisfied &&
      (state.bestMeters || 0) >= wz.targetMeters &&
      bossDone
    );
  }

  function countUnclaimedAchievements() {
    return ACHIEVEMENTS.filter((a) => a.check(state) && !state.achievementsClaimed.includes(a.id)).length;
  }

  function countClaimableDaily() {
    return DAILY_QUEST_DEFS.filter((q) => (state.daily[q.metric] || 0) >= q.target && !state.daily.claimed.includes(q.id)).length;
  }

  function countClaimableWarzones() {
    return WARZONES.filter((w) => isWarzoneCleared(w) && !state.chaptersClaimed.includes(w.id)).length;
  }

  function isWarzoneBossReady(wz) {
    if (!wz) return false;
    const prog = getWarzoneSubjectProgress(wz);
    const metOk = (state.bestMeters || 0) >= wz.targetMeters;
    const bossDone = Boolean((state.bossQuizCleared || {})[wz.id]);
    return prog.allOk && metOk && !bossDone;
  }

  function checkBossReadyToast() {
    const wz = getActiveWarzone();
    if (!wz || !isWarzoneBossReady(wz)) return false;
    if (!state.bossReadyNotified || typeof state.bossReadyNotified !== 'object') {
      state.bossReadyNotified = {};
    }
    if (state.bossReadyNotified[wz.id]) return false;
    state.bossReadyNotified[wz.id] = true;
    saveState();
    showToast(`🔥 四科條件已達標！可隨時撳發光「🔥 可破魔神！」挑戰「${wz.bossName}」（非強制）！`);
    return true;
  }

  function renderHeader() {
    const stats = getHeroStats();
    const od = getOverdriveInfo();
    const band = computePredictedBand();

    el.heroAvatarBox.innerHTML = window.P6Sprites.getRoleSvg(stats.role.id, 44);
    el.playerNameText.textContent = (state.playerName && state.playerName.trim()) || '星穹學員';
    el.heroLevelBadge.textContent = `Lv.${state.level}`;
    el.heroTitleText.textContent = `${stats.role.name} · 呈分覺醒者`;
    el.sspaBandBadge.textContent = band.tag;
    el.dailyStreakBadge.textContent = `🔥 ${state.studyStreak || 1}日`;
    el.vipStatusBadge.classList.toggle('hidden', !state.vipActive);

    el.statMaxHp.textContent = String(stats.maxHp);
    el.statAtk.textContent = String(stats.atk);
    el.statBestMeters.textContent = `${state.bestMeters}米`;
    el.statCoins.textContent = String(state.coins);

    const need = getExpNeeded(state.level);
    el.expText.textContent = `${state.exp}/${need}`;
    el.expBar.style.width = `${Math.min(100, Math.round((state.exp / need) * 100))}%`;

    const sortieLocked = state.sortieCharge < 3;
    const sortieReady = !sortieLocked;
    el.chargeText.textContent = `${Math.min(5, state.sortieCharge)}/5 · ${od.label}`;
    el.chargeBar.style.width = `${Math.min(100, Math.round((state.sortieCharge / 5) * 100))}%`;
    el.chargeBar.classList.toggle('charge-ready', sortieReady);
    el.btnLaunchSortie.firstChild.nodeValue = sortieLocked
      ? '🔒 出擊 '
      : state.sortieCharge >= 5
        ? '🔥 滿載 '
        : '🔥 出擊！ ';
    el.sortieBtnCharge.textContent = sortieLocked
      ? `(${state.sortieCharge}/3)`
      : state.sortieCharge >= 5
        ? '(MAX)'
        : `(${state.sortieCharge}/5)`;
    el.btnLaunchSortie.classList.toggle('sortie-locked', sortieLocked);
    el.btnLaunchSortie.classList.toggle('sortie-ready-glow', sortieReady);
    el.btnLaunchSortie.style.opacity = '';
    if (el.sortieReadyDot) {
      el.sortieReadyDot.classList.toggle('hidden', sortieLocked);
    }
    el.heroWeaponTier.textContent = `連擊倍率 x${od.critMult} · 武裝型態 ${od.label}`;
    el.runnerOverdriveBadge.textContent = `⚡ ${od.label} · 暴擊 x${od.critMult}`;

    // Warzone Banner
    const wz = getActiveWarzone();
    const prog = getWarzoneSubjectProgress(wz);
    const metOk = state.bestMeters >= wz.targetMeters;
    const bossDone = Boolean((state.bossQuizCleared || {})[wz.id]);
    const bossReady = prog.allOk && metOk && !bossDone;

    el.chapterBannerTitle.textContent = `📍 ${wz.title}`;
    el.chapterStartPill.textContent = `🚩 傳送座標：${wz.startMeter} 米`;
    el.chapterProgAns.textContent = formatWarzoneAnsPill(wz, prog);
    el.chapterProgAns.classList.toggle('done', prog.allOk);
    el.chapterProgMeters.textContent = `🏃 ${Math.min(wz.targetMeters, state.bestMeters)}/${wz.targetMeters}m`;
    el.chapterProgMeters.classList.toggle('done', metOk);
    el.chapterProgBoss.textContent = bossDone ? '👹 ✅' : bossReady ? '🔥 條件已齊！' : '👹 未破盾';
    el.chapterProgBoss.classList.toggle('done', bossDone);

    el.chapterBanner.classList.toggle('boss-ready-banner', bossReady);
    el.btnBossQuiz.classList.toggle('boss-ready-glow', bossReady);
    if (el.p6BossBtnLabel) {
      el.p6BossBtnLabel.textContent = bossReady ? '🔥 可破魔神！' : '👹 魔神戰';
    }
    if (el.bossReadyDot) {
      el.bossReadyDot.classList.toggle('hidden', !bossReady);
    }

    // Pure Red Notification Dots & Weakness/Custom Tabs
    const achReady = countUnclaimedAchievements();
    el.bestiaryDot.textContent = '';
    el.bestiaryDot.classList.toggle('hidden', achReady === 0);

    const dailyReady = countClaimableDaily();
    el.dailyDot.textContent = '';
    el.dailyDot.classList.toggle('hidden', dailyReady === 0);

    const mapReady = countClaimableWarzones();
    el.mapDot.textContent = '';
    el.mapDot.classList.toggle('hidden', mapReady === 0);

    const weakCount = (state.reviewDeckIds || []).length;
    el.weaknessCountPill.textContent = String(weakCount);
    el.weaknessTabBtn.classList.toggle('hidden', weakCount === 0);
    el.customTabBtn.classList.toggle('hidden', (state.customQuestions || []).length === 0);
  }

  function pickQuestion() {
    const bank = [...(window.P6_QUESTIONS || []), ...(state.customQuestions || [])];
    if (activeSubject === 'weakness' && (state.reviewDeckIds || []).length > 0) {
      const targetId = state.reviewDeckIds[0];
      const found =
        bank.find((q) => q.id === targetId) ||
        (state.dynamicReviewQuestions || []).find((q) => q.id === targetId);
      if (found) return found;
    }
    if (activeSubject === 'custom' && (state.customQuestions || []).length > 0) {
      return state.customQuestions[Math.floor(Math.random() * state.customQuestions.length)];
    }

    const starPref =
      state.difficultyMode === 'auto'
        ? state.level >= 8
          ? 3
          : state.level >= 3
          ? 2
          : 1
        : Number(state.difficultyMode);

    let chosenSubj = activeSubject;
    if (activeSubject === 'all') {
      const wz = getActiveWarzone();
      const prog = getWarzoneSubjectProgress(wz);
      const underQuota = CORE_SUBJECTS.filter((s) => prog.counts[s] < prog.perTarget);
      let subjPool = underQuota.length > 0 ? underQuota : CORE_SUBJECTS;
      const lastSubj = currentQuestion && currentQuestion.subject;
      if (lastSubj && subjPool.length > 1) {
        const alt = subjPool.filter((s) => s !== lastSubj);
        if (alt.length > 0) subjPool = alt;
      }
      chosenSubj = subjPool[Math.floor(Math.random() * subjPool.length)];
    }

    // 35% procedural dynamic question chance strictly for math / english
    if (
      window.P6QuestionGenerator &&
      (chosenSubj === 'math' || chosenSubj === 'english') &&
      Math.random() < 0.35
    ) {
      const gq = window.P6QuestionGenerator.generate(chosenSubj, starPref);
      if (gq && gq.subject === chosenSubj) return gq;
    }

    let pool = bank.filter((q) => q.subject === chosenSubj);
    if (pool.length === 0) pool = bank;
    if (state.difficultyMode !== 'auto') {
      const starPool = pool.filter((q) => q.stars === starPref);
      if (starPool.length > 0) pool = starPool;
    }
    const fresh = pool.filter((q) => !recentIds.includes(q.id));
    const finalPool = fresh.length > 0 ? fresh : pool;
    const chosen = finalPool[Math.floor(Math.random() * finalPool.length)] || bank[0];
    if (chosen && chosen.id) {
      recentIds.push(chosen.id);
      if (recentIds.length > 30) recentIds.shift();
    }
    return chosen;
  }

  const QUIZ_TIME_BY_SUBJECT = {
    math:    { 1: 35, 2: 45, 3: 55 },
    english: { 1: 30, 2: 40, 3: 50 },
    chinese: { 1: 28, 2: 35, 3: 45 },
    gs:      { 1: 25, 2: 32, 3: 40 },
    custom:  { 1: 25, 2: 32, 3: 40 }
  };

  const BOSS_TIME_BY_SUBJECT = {
    math:    { 1: 40, 2: 55, 3: 70 },
    english: { 1: 35, 2: 45, 3: 55 },
    chinese: { 1: 30, 2: 40, 3: 50 },
    gs:      { 1: 28, 2: 35, 3: 45 },
    custom:  { 1: 28, 2: 35, 3: 45 }
  };

  function getQuestionMaxTime(q) {
    if (!q) return 35;
    const stars = q.stars === 3 ? 3 : q.stars === 2 ? 2 : 1;
    const table = QUIZ_TIME_BY_SUBJECT[q.subject] || QUIZ_TIME_BY_SUBJECT.gs;
    const longBonus = String(q.q || '').length >= 42 ? 5 : 0;
    return (table[stars] || 35) + longBonus;
  }

  function getBossQuestionMaxTime(q) {
    if (!q) return 40;
    const stars = q.stars === 3 ? 3 : q.stars === 2 ? 2 : 1;
    const table = BOSS_TIME_BY_SUBJECT[q.subject] || BOSS_TIME_BY_SUBJECT.gs;
    const longBonus = String(q.q || '').length >= 42 ? 5 : 0;
    return (table[stars] || 40) + longBonus;
  }

  function startSpeedTimer() {
    clearInterval(speedTimerId);
    speedMaxTime = getQuestionMaxTime(currentQuestion);
    speedTimeLeft = speedMaxTime;
    freezeSeconds = 0;
    currentSpeedMult = 1.5;
    el.speedTimerBar.classList.remove('urgent', 'frozen');
    updateSpeedBar();
    speedTimerId = setInterval(() => {
      if (quizLocked) return;
      if (freezeSeconds > 0) {
        freezeSeconds = Math.max(0, freezeSeconds - 0.25);
        currentSpeedMult = 1.5;
        el.speedTimerText.textContent = `❄️ 時停 x1.5 (${Math.ceil(freezeSeconds)}s)`;
        el.speedTimerBar.classList.add('frozen');
        el.speedTimerBar.classList.remove('urgent');
        return;
      }
      el.speedTimerBar.classList.remove('frozen');
      speedTimeLeft = Math.max(0, speedTimeLeft - 0.25);
      const ratio = speedTimeLeft / speedMaxTime;
      currentSpeedMult = ratio >= 0.5 ? 1.5 : ratio >= 0.2 ? 1.25 : speedTimeLeft > 0 ? 1.1 : 1.0;
      updateSpeedBar();
    }, 250);
  }

  function updateSpeedBar() {
    const pct = Math.max(0, Math.round((speedTimeLeft / speedMaxTime) * 100));
    el.speedTimerBar.style.width = `${pct}%`;
    el.speedTimerBar.classList.remove('urgent');
    if (speedTimeLeft <= 0) {
      el.speedTimerText.textContent = '📘 安心計 x1.0 (慢慢思考)';
      return;
    }
    const label =
      currentSpeedMult >= 1.5
        ? '⚡ 速答 x1.5'
        : currentSpeedMult >= 1.25
          ? '🔥 穩定 x1.25'
          : '📘 細心 x1.1';
    el.speedTimerText.textContent = `${label} · ${Math.ceil(speedTimeLeft)}s`;
  }

  function syncOptionsGridColumns(options) {
    if (!el.optionsGrid || !Array.isArray(options)) return;
    const maxUnits = options.reduce((mx, opt) => {
      const units = Array.from(String(opt || '')).reduce((s, ch) => s + (ch.charCodeAt(0) > 255 ? 2 : 1.05), 0);
      return Math.max(mx, units);
    }, 0);
    el.optionsGrid.classList.toggle('options-long', maxUnits > 20);
  }

  function loadNextQuestion(forceQuestion = null) {
    quizLocked = false;
    currentQuestion = forceQuestion || pickQuestion();
    isRevengeMode = Boolean(forceQuestion);

    el.retryBanner.classList.toggle('hidden', !isRevengeMode);
    el.weaknessModeBanner.classList.toggle('hidden', activeSubject !== 'weakness');
    el.breakdownBox.classList.add('hidden');
    el.quizFeedback.classList.add('hidden');

    const starNames = { 1: '⭐ 基礎固本', 2: '⭐⭐ 呈分實戰', 3: '⭐⭐⭐ Band 1' };
    el.questionTopicTag.textContent = `${SUBJECT_LABELS[currentQuestion.subject] || '📘'} · ${currentQuestion.topic}`;
    el.questionStarsTag.textContent = starNames[currentQuestion.stars || 1];
    el.questionCountBadge.textContent = String((window.P6_QUESTIONS || []).length + (state.customQuestions || []).length);
    el.streakPill.textContent = `🔥 ${state.streak}`;
    el.tpCount.textContent = String(state.tp);

    el.btnSkill5050.disabled = state.tp < 1;
    el.btnSkillFreeze.disabled = state.tp < 1;
    el.btnSkillInsight.disabled = state.tp < 1;

    el.questionText.textContent = currentQuestion.q;
    syncOptionsGridColumns(currentQuestion.options);
    el.optionBtns.forEach((btn, idx) => {
      btn.disabled = false;
      btn.classList.remove('correct', 'wrong', 'eliminated');
      btn.querySelector('.option-label').textContent = currentQuestion.options[idx] || '';
    });

    startSpeedTimer();
  }

  function handleOptionAnswer(selectedIdx) {
    if (quizLocked || !currentQuestion) return;
    quizLocked = true;
    clearInterval(speedTimerId);

    const isRight = selectedIdx === currentQuestion.answer;
    const subj = currentQuestion.subject in state.statsBySubject ? currentQuestion.subject : 'gs';
    state.statsBySubject[subj].total += 1;

    el.optionBtns.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === currentQuestion.answer) btn.classList.add('correct');
      else if (idx === selectedIdx && !isRight) btn.classList.add('wrong');
    });

    el.breakdownText.textContent = currentQuestion.hint || '緊記審題關鍵詞與公式步驟！';
    el.breakdownBox.classList.remove('hidden');

    if (isRight) {
      state.statsBySubject[subj].right += 1;
      state.streak += 1;
      if (state.streak > state.maxQuizStreak) state.maxQuizStreak = state.streak;
      state.totalAnsweredRight += 1;
      state.daily.answeredRight += 1;
      state.sortieCharge = Math.min(5, state.sortieCharge + 1);
      if (state.streak % 2 === 0 && state.tp < 5) state.tp += 1;

      // Remove from weakness deck if solved cleanly
      if (state.reviewDeckIds.includes(currentQuestion.id)) {
        state.reviewDeckIds = state.reviewDeckIds.filter((id) => id !== currentQuestion.id);
        state.dynamicReviewQuestions = (state.dynamicReviewQuestions || []).filter((dq) => dq.id !== currentQuestion.id);
      }

      const role = getActiveRole();
      const sum = getActiveSummon();
      const starMult = currentQuestion.stars === 3 ? 1.5 : currentQuestion.stars === 2 ? 1.25 : 1.0;
      const vipMult = state.vipActive ? 1.25 : 1.0;
      const sumMult = sum ? sum.summon.expMult : 1.0;
      const revMult = isRevengeMode || activeSubject === 'weakness' ? 2.0 : 1.0;
      const earnedExp = Math.round((24 + Math.min(24, (state.streak - 1) * 4)) * currentSpeedMult * starMult * vipMult * (role.expMult || 1) * sumMult * revMult);
      const earnedCoins = Math.round(12 * currentSpeedMult * (currentQuestion.stars || 1));

      state.coins += earnedCoins;
      grantExp(earnedExp);
      saveState();
      renderHeader();
      const bossJustReady = checkBossReadyToast();

      if (window.GameAudio) {
        if (state.streak >= 2) window.GameAudio.playComboHit(state.streak);
        else window.GameAudio.playCorrect();
      }

      el.quizFeedback.className = 'quiz-feedback good';
      el.quizFeedback.textContent = `✅ 精準破題！+${earnedExp} EXP · +${earnedCoins} 💠 晶幣（速答 x${currentSpeedMult}${revMult > 1 ? ' · 2x 復仇加倍！' : ''}）`;
      el.quizFeedback.classList.remove('hidden');

      if (!bossJustReady) {
        if (state.sortieCharge === 3) {
          showToast('🔥 已儲夠 3/5 題！可隨時按發光「🔥 出擊！」殺入戰場！');
        } else if (state.sortieCharge >= 5) {
          showToast('⚡ 出擊充能已滿 MAX！可隨時按上方「🔥 滿載」全火力出擊！');
        }
      }

      setTimeout(() => {
        if (activeSubject === 'weakness' && state.reviewDeckIds.length === 0) {
          activeSubject = 'all';
          document.querySelectorAll('.subject-tab').forEach((t) => t.classList.toggle('active', t.dataset.subject === 'all'));
        }
        loadNextQuestion();
      }, 2400);
    } else {
      state.streak = 0;
      lastMissedQuestion = currentQuestion;
      if (currentQuestion.isDynamic) {
        if (!(state.dynamicReviewQuestions || []).some((dq) => dq.id === currentQuestion.id)) {
          state.dynamicReviewQuestions.push(currentQuestion);
          if (state.dynamicReviewQuestions.length > 25) state.dynamicReviewQuestions.shift();
        }
      }
      if (!state.reviewDeckIds.includes(currentQuestion.id)) {
        state.reviewDeckIds.unshift(currentQuestion.id);
      }
      state.weaknessLog.unshift({
        q: currentQuestion.q,
        ans: currentQuestion.options[currentQuestion.answer],
        topic: currentQuestion.topic
      });
      if (state.weaknessLog.length > 25) state.weaknessLog.pop();

      saveState();
      renderHeader();
      if (window.GameAudio) window.GameAudio.playWrongAlert();

      el.quizFeedback.className = 'quiz-feedback miss';
      el.quizFeedback.textContent = `❌ 裂隙心魔出現！正確答案：${currentQuestion.options[currentQuestion.answer]} — 即將進入 15 秒 1 對 1 心魔速決試煉（擊破即返重答）！`;
      el.quizFeedback.classList.remove('hidden');

      setTimeout(() => {
        launchCombatSortie(true);
      }, 3000);
    }
  }

  function launchCombatSortie(isNemesis = false) {
    const stats = getHeroStats();
    const od = getOverdriveInfo();
    const wz = getActiveWarzone();

    el.quizScreen.classList.add('hidden');
    el.chapterBanner.classList.add('hidden');
    el.runnerScreen.classList.remove('hidden');
    document.body.classList.add('runner-active');

    if (isNemesis) state.sortieCharge = Math.max(0, state.sortieCharge - 1);
    else state.sortieCharge = 0;
    saveState();
    renderHeader();

    combatArena.startRun({
      role: stats.role.id,
      roleSkill: stats.role.skill,
      level: state.level,
      maxHp: stats.maxHp,
      atk: stats.atk,
      speed: stats.speed,
      bestMeters: state.bestMeters,
      startMeter: wz.startMeter,
      armorLevel: stats.armorLevel,
      summonId: stats.summonInfo ? stats.summonInfo.summon.id : '',
      summonLevel: stats.summonInfo ? stats.summonInfo.level : 1,
      overdriveTier: od.tier,
      critMult: od.critMult,
      isNemesisRun: isNemesis
    });
  }

  function returnToQuizScreen() {
    el.runSummaryModal.classList.add('hidden');
    el.runnerScreen.classList.add('hidden');
    document.body.classList.remove('runner-active');
    el.chapterBanner.classList.remove('hidden');
    el.quizScreen.classList.remove('hidden');
  }

  // ==================== 3 Tactical Assist Skills ====================
  el.btnSkill5050.addEventListener('click', () => {
    if (quizLocked || state.tp < 1 || !currentQuestion) return;
    const wrongIdxs = [0, 1, 2, 3].filter((i) => i !== currentQuestion.answer && !el.optionBtns[i].classList.contains('eliminated'));
    if (wrongIdxs.length <= 1) return;
    state.tp -= 1;
    // Shuffle & eliminate 2
    wrongIdxs.sort(() => Math.random() - 0.5).slice(0, 2).forEach((idx) => {
      el.optionBtns[idx].disabled = true;
      el.optionBtns[idx].classList.add('eliminated');
    });
    el.tpCount.textContent = String(state.tp);
    el.btnSkill5050.disabled = true;
    if (window.GameAudio) window.GameAudio.playTacticalSkill();
    saveState();
    showToast('✂️ 已發動【破妄】：消除 2 個錯誤陷阱選項！');
  });

  el.btnSkillFreeze.addEventListener('click', () => {
    if (quizLocked || state.tp < 1) return;
    state.tp -= 1;
    freezeSeconds = 20;
    currentSpeedMult = 1.5;
    el.tpCount.textContent = String(state.tp);
    el.btnSkillFreeze.disabled = true;
    if (window.GameAudio) window.GameAudio.playTacticalSkill();
    saveState();
    showToast('❄️ 已發動【時停領域】：凍結計時 20 秒並鎖定 x1.5 速答暴擊！');
  });

  el.btnSkillInsight.addEventListener('click', () => {
    if (quizLocked || state.tp < 1 || !currentQuestion) return;
    state.tp -= 1;
    el.tpCount.textContent = String(state.tp);
    el.btnSkillInsight.disabled = true;
    el.breakdownText.textContent = currentQuestion.hint || '緊記題目核心定義與單位轉換！';
    el.breakdownBox.classList.remove('hidden');
    if (window.GameAudio) window.GameAudio.playTacticalSkill();
    saveState();
    showToast('👁️ 已發動【拆招解析】：立即查閱呈分拆題秘笈！');
  });

  // ==================== Mock SSPA Exam (中9:英9:數9:常6) ====================
  function openMockExam() {
    el.mockIntroPane.classList.remove('hidden');
    el.mockActivePane.classList.add('hidden');
    el.mockResultPane.classList.add('hidden');
    el.mockExamModal.classList.remove('hidden');
  }

  function startMockExam() {
    const pickN = (subj, n) => {
      const pool = (window.P6_QUESTIONS || []).filter((q) => q.subject === subj).sort(() => Math.random() - 0.5);
      return pool.slice(0, n);
    };
    mockState.questions = [...pickN('chinese', 3), ...pickN('english', 3), ...pickN('math', 4), ...pickN('gs', 2)];
    mockState.idx = 0;
    mockState.answers = [];
    mockState.timeLeft = 720;
    mockState.active = true;
    el.mockTimerPill.textContent = '⏱️ 12:00';

    el.mockIntroPane.classList.add('hidden');
    el.mockResultPane.classList.add('hidden');
    el.mockActivePane.classList.remove('hidden');

    clearInterval(mockState.timerId);
    mockState.timerId = setInterval(() => {
      if (!mockState.active) return;
      mockState.timeLeft -= 1;
      const m = String(Math.floor(Math.max(0, mockState.timeLeft) / 60)).padStart(2, '0');
      const s = String(Math.max(0, mockState.timeLeft) % 60).padStart(2, '0');
      el.mockTimerPill.textContent = `⏱️ ${m}:${s}`;
      if (mockState.timeLeft <= 0) finishMockExam();
    }, 1000);

    renderMockQuestion();
  }

  function renderMockQuestion() {
    const q = mockState.questions[mockState.idx];
    if (!q) return finishMockExam();
    el.mockProgressPill.textContent = `${SUBJECT_LABELS[q.subject]} · 第 ${mockState.idx + 1} / ${mockState.questions.length} 題`;
    el.mockQuestionText.textContent = q.q;
    el.mockOptBtns.forEach((btn, i) => {
      btn.disabled = false;
      btn.querySelector('.option-label').textContent = q.options[i] || '';
    });
  }

  function finishMockExam() {
    mockState.active = false;
    clearInterval(mockState.timerId);

    const weights = { chinese: 9, english: 9, math: 9, gs: 6 };
    const counts = { chinese: { r: 0, t: 0 }, english: { r: 0, t: 0 }, math: { r: 0, t: 0 }, gs: { r: 0, t: 0 } };
    const missed = [];

    mockState.questions.forEach((q, idx) => {
      const picked = mockState.answers[idx];
      counts[q.subject].t += 1;
      if (picked === q.answer) counts[q.subject].r += 1;
      else missed.push({ q, picked });
    });

    let weightedEarned = 0;
    let weightedMax = 0;
    Object.keys(weights).forEach((s) => {
      if (counts[s].t > 0) {
        weightedEarned += (counts[s].r / counts[s].t) * weights[s];
        weightedMax += weights[s];
      }
    });
    const pct = weightedMax > 0 ? Math.round((weightedEarned / weightedMax) * 100) : 0;
    const totalRight = Object.values(counts).reduce((a, b) => a + b.r, 0);

    state.mockExamsDone = (state.mockExamsDone || 0) + 1;
    if (state.bestMockScore === null || pct > state.bestMockScore) state.bestMockScore = pct;
    const coinsReward = 50 + totalRight * 15;
    const expReward = 40 + totalRight * 12;
    state.coins += coinsReward;
    grantExp(expReward);
    saveState();
    renderHeader();

    const bandHeadline =
      pct >= 90 ? '👑 Band 1A 狀元殿堂' : pct >= 82 ? '🌟 Band 1B 精英組別' : pct >= 74 ? '💠 Band 1C 達標穩入' : pct >= 58 ? '🎯 Band 2 穩健水準' : '🛡️ Band 3 急起直追';

    el.mockBandHeadline.textContent = `${bandHeadline}（${pct}%）`;
    el.mockScoreSub.textContent = `答中 ${totalRight} / 12 題 · 獎勵 +${coinsReward} 💠 · +${expReward} EXP`;

    el.mockSubjectBars.innerHTML = Object.keys(weights)
      .map((s) => {
        const c = counts[s];
        const sp = c.t > 0 ? Math.round((c.r / c.t) * 100) : 0;
        return `<div class="acc-row">
          <span class="acc-label">${SUBJECT_LABELS[s]}</span>
          <div class="progress-track" style="flex:1;"><div class="progress-fill" style="width:${sp}%;"></div></div>
          <span class="acc-val">${c.r}/${c.t} (${sp}%)</span>
        </div>`;
      })
      .join('');

    mockState.lastMissed = missed;
    el.mockReviewList.innerHTML = missed.length === 0
      ? '<div class="weakness-item" style="color:#059669;">🎉 全卷 12 題全對滿分！呈分試準備狀態極佳！</div>'
      : missed
          .map(
            (m, idx) => `<div class="weakness-item">
            <div><strong>${SUBJECT_LABELS[m.q.subject]}：</strong>${m.q.q}</div>
            <div style="color:#059669;margin-top:3px;">✅ 正解：${m.q.options[m.q.answer]}</div>
            <div class="weakness-hint-row" style="color:#0369a1;margin-top:4px;">
              <span>📘 ${m.q.hint}</span>
              <button type="button" class="btn-speak-inline no-float" data-mock-hint="${idx}" aria-label="朗讀提示" title="朗讀提示">🔊 讀提示</button>
            </div>
          </div>`
          )
          .join('');

    el.mockActivePane.classList.add('hidden');
    el.mockResultPane.classList.remove('hidden');
    if (window.GameAudio) window.GameAudio.playLevelUp();
  }

  // ==================== Boss Shield-Break Quiz Duel ====================
  function clearBossTimers() {
    if (bqState.timerId) {
      clearInterval(bqState.timerId);
      bqState.timerId = null;
    }
    if (bqState.nextTimerId) {
      clearTimeout(bqState.nextTimerId);
      bqState.nextTimerId = null;
    }
    if (bqState.closeTimerId) {
      clearTimeout(bqState.closeTimerId);
      bqState.closeTimerId = null;
    }
  }

  function closeBossQuizModal() {
    clearBossTimers();
    bqState.active = false;
    el.bossQuizModal.classList.add('hidden');
    if (window.GameAudio && window.GameAudio.stopSpeech) {
      window.GameAudio.stopSpeech();
    }
  }

  function pickBossQuestion(wz, targetSubject) {
    const subj = CORE_SUBJECTS.includes(targetSubject) ? targetSubject : CORE_SUBJECTS[0];
    const maxStars = (wz && wz.quizStars) || 2;
    if ((subj === 'math' || subj === 'english') && window.P6QuestionGenerator && Math.random() < 0.35) {
      const gq = window.P6QuestionGenerator.generate(subj, maxStars);
      if (gq && gq.subject === subj) return gq;
    }
    const subjPool = (window.P6_QUESTIONS || []).filter((q) => q.subject === subj && (q.stars || 1) <= maxStars);
    const basePool = subjPool.length > 0 ? subjPool : (window.P6_QUESTIONS || []).filter((q) => q.subject === subj);
    const minStar = Math.max(1, maxStars - 1);
    const freshHigh = basePool.filter((q) => (q.stars || 1) >= minStar && !bqState.usedIds.includes(q.id));
    const fresh = basePool.filter((q) => !bqState.usedIds.includes(q.id));
    const pool = freshHigh.length > 0 ? freshHigh : fresh.length > 0 ? fresh : basePool;
    const chosen = pool[Math.floor(Math.random() * pool.length)] || (window.P6_QUESTIONS || [])[0];
    if (chosen && chosen.id) bqState.usedIds.push(chosen.id);
    return chosen;
  }

  function renderBossSubjectShields() {
    if (!el.bqSubjectShields) return;
    const cleared = bqState.clearedSubjects || [];
    const currentSubj = bqState.question && bqState.bossHp > 0 ? bqState.question.subject : null;
    el.bqSubjectShields.innerHTML = CORE_SUBJECTS.map((s) => {
      const name = SHORT_SUBJ_NAMES[s];
      if (cleared.includes(s)) {
        return `<span class="bq-shield-pill cleared">✅${name}</span>`;
      }
      if (s === currentSubj) {
        return `<span class="bq-shield-pill current">🎯${name}</span>`;
      }
      return `<span class="bq-shield-pill">🛡️${name}</span>`;
    }).join('');
  }

  function openBossQuizModal(wzId) {
    const wz = WARZONES.find((w) => w.id === wzId) || getActiveWarzone();
    if (wz.id > 1 && !isWarzoneCleared(WARZONES[wz.id - 2])) {
      showToast('🔒 請先完成上一戰區所有目標！');
      return;
    }
    const prog = getWarzoneSubjectProgress(wz);
    const metOk = (state.bestMeters || 0) >= wz.targetMeters;
    if ((!prog.allOk || !metOk) && !(state.bossQuizCleared || {})[wz.id]) {
      showToast(`👹 挑戰「${wz.bossName}」唔可以偏科！四科需各答啱 ${prog.perTarget} 題（${prog.allOk ? '已達標 ✅' : prog.missingText}）及突進 ${Math.min(state.bestMeters || 0, wz.targetMeters)}/${wz.targetMeters}m！`);
      return;
    }
    clearBossTimers();
    const stats = getHeroStats();
    const deck = shuffleList(CORE_SUBJECTS);
    bqState = {
      active: true,
      chapter: wz,
      bossHp: deck.length,
      bossMaxHp: deck.length,
      heroHearts: 3,
      timerId: null,
      nextTimerId: null,
      closeTimerId: null,
      timeLeft: 40,
      maxTime: 40,
      locked: false,
      question: null,
      usedIds: [],
      subjectQueue: deck,
      clearedSubjects: []
    };

    el.bqTitle.textContent = `👹 ${wz.title} · 破盾決戰`;
    el.bqHeroSvg.innerHTML = window.P6Sprites.getRoleSvg(stats.role.id, 52);
    el.bqBossSvg.innerHTML = window.P6Sprites.getMonsterSvg(wz.bossKind, 54);
    el.bqBossName.textContent = wz.bossName;
    el.bqFeedback.classList.add('hidden');
    el.bqFeedback.innerHTML = '';
    el.bossQuizModal.classList.remove('hidden');
    loadBossQuestion();
  }

  function loadBossQuestion() {
    if (!bqState.active) return;
    clearBossTimers();
    bqState.locked = false;
    el.bqFeedback.classList.add('hidden');
    el.bqFeedback.innerHTML = '';
    const targetSubj = (bqState.subjectQueue && bqState.subjectQueue[0]) || CORE_SUBJECTS[0];
    const q = pickBossQuestion(bqState.chapter, targetSubj);
    bqState.question = q;

    const maxSec = getBossQuestionMaxTime(q);
    bqState.maxTime = maxSec;
    bqState.timeLeft = maxSec;

    el.bqHeroHearts.textContent = '🛡️'.repeat(bqState.heroHearts) + '⬛'.repeat(3 - bqState.heroHearts);
    el.bqBossHpBar.style.width = `${Math.round((bqState.bossHp / bqState.bossMaxHp) * 100)}%`;
    el.bqBossHpText.textContent = `SHIELD ${bqState.bossHp} / ${bqState.bossMaxHp}`;
    renderBossSubjectShields();
    el.bqQuestionTopic.textContent = `${SUBJECT_LABELS[q.subject]} · ${q.topic}`;
    if (el.bqQuestionStars) {
      const starNames = { 1: '⭐ 基礎固本', 2: '⭐⭐ 呈分實戰', 3: '⭐⭐⭐ Band 1' };
      el.bqQuestionStars.textContent = starNames[q.stars || 1] || starNames[1];
    }
    el.bqTimerText.textContent = `⏱️ ${maxSec} 秒`;
    el.bqTimerBar.style.width = '100%';
    el.bqTimerBar.classList.remove('urgent');
    el.bqQuestionText.textContent = q.q;
    el.bqOptBtns.forEach((btn, i) => {
      btn.disabled = false;
      btn.classList.remove('correct', 'wrong');
      btn.querySelector('.option-label').textContent = q.options[i];
    });

    bqState.timerId = setInterval(() => {
      if (bqState.locked || !bqState.active) return;
      bqState.timeLeft -= 0.25;
      el.bqTimerText.textContent = `⏱️ ${Math.ceil(Math.max(0, bqState.timeLeft))} 秒`;
      el.bqTimerBar.style.width = `${Math.max(0, Math.round((bqState.timeLeft / bqState.maxTime) * 100))}%`;
      el.bqTimerBar.classList.toggle('urgent', bqState.timeLeft <= 7);
      if (bqState.timeLeft <= 0) handleBossAnswer(-1);
    }, 250);
  }

  function handleBossAnswer(idx) {
    if (bqState.locked || !bqState.active) return;
    bqState.locked = true;
    clearBossTimers();

    const q = bqState.question;
    const isRight = idx === q.answer;
    el.bqOptBtns.forEach((b, i) => {
      b.disabled = true;
      if (i === q.answer) b.classList.add('correct');
      else if (i === idx && !isRight) b.classList.add('wrong');
    });

    const subjKey = q.subject && state.statsBySubject && state.statsBySubject[q.subject] ? q.subject : null;
    if (subjKey) state.statsBySubject[subjKey].total += 1;

    if (isRight) {
      if (subjKey) state.statsBySubject[subjKey].right += 1;
      state.totalAnsweredRight = (state.totalAnsweredRight || 0) + 1;
      if (!Array.isArray(bqState.subjectQueue)) bqState.subjectQueue = [];
      if (!Array.isArray(bqState.clearedSubjects)) bqState.clearedSubjects = [];
      const qSubjIdx = bqState.subjectQueue.indexOf(q.subject);
      if (qSubjIdx !== -1) bqState.subjectQueue.splice(qSubjIdx, 1);
      if (q.subject && !bqState.clearedSubjects.includes(q.subject)) {
        bqState.clearedSubjects.push(q.subject);
      }
      bqState.bossHp = bqState.subjectQueue.length;
      el.bqBossHpBar.style.width = `${Math.round((bqState.bossHp / bqState.bossMaxHp) * 100)}%`;
      el.bqBossHpText.textContent = `SHIELD ${bqState.bossHp} / ${bqState.bossMaxHp}`;
      renderBossSubjectShields();

      if (window.GameAudio) window.GameAudio.playParryCounter();
      el.bqFeedback.className = 'quiz-feedback good';
      el.bqFeedback.innerHTML = `<div class="bq-feedback-row"><span>⚡ 擊破「${FULL_SUBJ_NAMES[q.subject] || ''}」護盾！剩餘 ${bqState.bossHp} / ${bqState.bossMaxHp} 盾！${q.hint ? `（${q.hint}）` : ''}</span>${q.hint ? '<button type="button" class="btn-speak-inline no-float" data-speak-bq-hint aria-label="朗讀提示">🔊 聽提示</button>' : ''}</div>`;
      el.bqFeedback.classList.remove('hidden');

      if (bqState.bossHp <= 0) {
        state.bossQuizCleared[bqState.chapter.id] = true;
        if (!state.chaptersClaimed.includes(bqState.chapter.id)) {
          state.chaptersClaimed.push(bqState.chapter.id);
          state.coins += bqState.chapter.rewardCoins;
          grantExp(bqState.chapter.rewardExp);
        }
        const nextWz = WARZONES.find((w) => w.id === bqState.chapter.id + 1);
        if (nextWz && isWarzoneCleared(bqState.chapter) && state.selectedStartChapter < nextWz.id) {
          state.selectedStartChapter = nextWz.id;
        }
        saveState();
        renderHeader();
        bqState.closeTimerId = setTimeout(() => {
          const chName = bqState.chapter ? bqState.chapter.bossName : '魔神';
          const reward = bqState.chapter ? bqState.chapter.rewardCoins : 0;
          closeBossQuizModal();
          showToast(`🏆 四科全破！擊破 ${chName}，獲得 +${reward} 💠！`);
        }, 1500);
        return;
      }
      saveState();
      renderHeader();
    } else {
      bqState.heroHearts -= 1;
      if (Array.isArray(bqState.subjectQueue) && bqState.subjectQueue.length > 1) {
        bqState.subjectQueue.push(bqState.subjectQueue.shift());
      }
      el.bqHeroHearts.textContent = '🛡️'.repeat(Math.max(0, bqState.heroHearts)) + '⬛'.repeat(Math.max(0, 3 - bqState.heroHearts));
      saveState();
      if (window.GameAudio) window.GameAudio.playHurt();
      el.bqFeedback.className = 'quiz-feedback miss';
      el.bqFeedback.innerHTML = `<div class="bq-feedback-row"><span>❌ 遭魔神反擊！「${FULL_SUBJ_NAMES[q.subject] || ''}」護盾稍後會再考一題！正解：${q.options[q.answer]}${q.hint ? `（${q.hint}）` : ''}</span>${q.hint ? '<button type="button" class="btn-speak-inline no-float" data-speak-bq-hint aria-label="朗讀提示">🔊 聽提示</button>' : ''}</div>`;
      el.bqFeedback.classList.remove('hidden');
      if (bqState.heroHearts <= 0) {
        bqState.closeTimerId = setTimeout(() => {
          closeBossQuizModal();
          showToast('🛡️ 護盾歸零！返答題廳儲夠實力再挑戰魔神！');
        }, 1500);
        return;
      }
    }
    bqState.nextTimerId = setTimeout(loadBossQuestion, 2200);
  }

  // ==================== Modals Rendering (Map, Roles, Shop, Bestiary, Daily, Parent) ====================
  function renderMapModal() {
    el.mapChaptersList.innerHTML = '';
    WARZONES.forEach((wz, idx) => {
      const prevCleared = idx === 0 || isWarzoneCleared(WARZONES[idx - 1]);
      const prog = getWarzoneSubjectProgress(wz);
      const bossDone = Boolean((state.bossQuizCleared || {})[wz.id]);
      const bossReady = isWarzoneBossReady(wz);
      const isSelected = state.selectedStartChapter === wz.id;

      const mapSubjText = prog.allOk
        ? `四科各 ${prog.perTarget} 題 ✅`
        : `四科各 ${prog.perTarget} 題（中${Math.min(prog.perTarget, prog.counts.chinese)}·英${Math.min(prog.perTarget, prog.counts.english)}·數${Math.min(prog.perTarget, prog.counts.math)}·常${Math.min(prog.perTarget, prog.counts.gs)}）`;

      const card = document.createElement('div');
      card.className = 'chapter-card' + (isSelected ? ' active-start' : '') + (!prevCleared ? ' locked' : '');
      card.innerHTML = `
        <div class="shop-item-title">${wz.title}</div>
        <div class="shop-item-desc">魔神：${wz.bossName} · 出發點 ${wz.startMeter}m · 魔神四科 4 盾</div>
        <div class="chapter-goal-list">
          <span class="chapter-pill ${prog.allOk ? 'done' : ''}">📝 ${mapSubjText}</span>
          <span class="chapter-pill ${state.bestMeters >= wz.targetMeters ? 'done' : ''}">距離 ${wz.targetMeters}m</span>
          <span class="chapter-pill ${bossDone ? 'done' : ''}">${bossDone ? '✅ 已破盾' : '👹 待破盾'}</span>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;">
          <button type="button" class="btn btn-sm btn-cyan" data-map-select="${wz.id}" ${!prevCleared ? 'disabled' : ''}>${isSelected ? '✅ 當前出發點' : '🚩 設為出發點'}</button>
          <button type="button" class="btn btn-sm btn-rose${bossReady ? ' boss-ready-glow' : ''}" data-map-boss="${wz.id}" ${!prevCleared ? 'disabled' : ''}>${bossDone ? '👹 再戰魔神' : bossReady ? '🔥 可破魔神！' : '👹 挑戰魔神'}</button>
        </div>`;
      el.mapChaptersList.appendChild(card);
    });
  }

  function renderRoleModal() {
    el.roleCoinsDisplay.textContent = String(state.coins);
    el.roleCardsGrid.innerHTML = '';
    HERO_ROLES.forEach((role) => {
      const owned = state.ownedRoles.includes(role.id);
      const selected = state.selectedRole === role.id;
      const card = document.createElement('div');
      card.className = 'shop-item' + (role.vipOnly ? ' vip-item' : '') + (selected ? ' selected-role' : '');
      let btnHtml = '';
      if (selected) btnHtml = `<button type="button" class="btn btn-sm btn-green" disabled>✅ 出戰中</button>`;
      else if (role.vipOnly) {
        btnHtml = state.vipActive
          ? `<button type="button" class="btn btn-sm btn-cyan" data-role-id="${role.id}">⚡ 切換覺醒職業</button>`
          : `<button type="button" class="btn btn-sm btn-amber" data-role-id="${role.id}">👑 VIP 解鎖</button>`;
      } else if (owned) {
        btnHtml = `<button type="button" class="btn btn-sm btn-cyan" data-role-id="${role.id}">⚡ 切換職業</button>`;
      } else {
        btnHtml = `<button type="button" class="btn btn-sm btn-amber" data-role-id="${role.id}" ${state.coins < role.cost ? 'disabled' : ''}>💠 ${role.cost} 解鎖</button>`;
      }
      card.innerHTML = `
        <div class="shop-item-top">
          ${window.P6Sprites.getRoleSvg(role.id, 52)}
          <div>
            <div class="shop-item-title">${role.name}</div>
            <div class="shop-item-desc">${role.perk}</div>
            <div class="shop-item-desc" style="color:#0284c7;">奧義：${role.skill}</div>
          </div>
        </div>
        ${btnHtml}`;
      el.roleCardsGrid.appendChild(card);
    });
  }

  function renderShopModal() {
    el.shopCoinsDisplay.textContent = String(state.coins);
    el.shopTabGear.classList.toggle('active', activeShopTab === 'gear');
    el.shopTabPets.classList.toggle('active', activeShopTab === 'pets');
    el.shopItemsGrid.innerHTML = '';

    if (activeShopTab === 'pets') {
      SUMMON_DEFS.forEach((s) => {
        const unlocked = s.vipOnly ? state.vipActive : (state.ownedSummons || []).includes(s.id);
        const equipped = state.equippedSummon === s.id;
        const lv = Math.min(10, Math.max(1, (state.summonLevels || {})[s.id] || 1));
        const evoCost = 120 * lv;
        const card = document.createElement('div');
        card.className = 'shop-item' + (s.vipOnly ? ' vip-item' : '') + (equipped ? ' selected-role' : '');
        let actHtml = '';
        if (!unlocked) {
          actHtml = s.vipOnly
            ? `<button type="button" class="btn btn-sm btn-amber" data-summon-unlock="${s.id}">👑 VIP 喚醒</button>`
            : `<button type="button" class="btn btn-sm btn-amber" data-summon-unlock="${s.id}" ${state.coins < s.cost ? 'disabled' : ''}>💠 ${s.cost} 召喚契約</button>`;
        } else {
          actHtml = `<div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btn btn-sm ${equipped ? 'btn-green' : 'btn-cyan'}" data-summon-equip="${s.id}">${equipped ? '✅ 隨行出擊' : '⚡ 攜帶出擊'}</button>
            <button type="button" class="btn btn-sm btn-violet" data-summon-evo="${s.id}" ${lv >= 10 || state.coins < evoCost ? 'disabled' : ''}>${lv >= 10 ? '🌟 終極進化 MAX' : `⬆️ 進化 Lv.${lv + 1} (${evoCost}💠)`}</button>
          </div>`;
        }
        card.innerHTML = `
          <div class="shop-item-top">
            ${window.P6Sprites.getSummonSvg(s.id, lv, 52)}
            <div>
              <div class="shop-item-title">${s.name} (Lv.${lv})</div>
              <div class="shop-item-desc">${s.perk}</div>
            </div>
          </div>
          ${actHtml}`;
        el.shopItemsGrid.appendChild(card);
      });
      return;
    }

    SHOP_ITEMS.forEach((item) => {
      const owned = item.vipOnly ? state.vipActive : state.ownedGear.includes(item.id);
      const lv = Math.min(10, Math.max(1, (state.gearLevels || {})[item.id] || 1));
      const cost = 80 * lv;
      const card = document.createElement('div');
      card.className = 'shop-item' + (item.vipOnly ? ' vip-item' : '');
      let actHtml = '';
      if (!owned) {
        actHtml = item.vipOnly
          ? `<button type="button" class="btn btn-sm btn-amber" data-gear-buy="${item.id}">👑 VIP 領取神裝</button>`
          : `<button type="button" class="btn btn-sm btn-amber" data-gear-buy="${item.id}" ${state.coins < item.cost ? 'disabled' : ''}>💠 ${item.cost} 鍛造</button>`;
      } else {
        actHtml = `<button type="button" class="btn btn-sm btn-cyan" data-gear-up="${item.id}" ${lv >= 10 || state.coins < cost ? 'disabled' : ''}>${lv >= 10 ? '👑 強化 +10 MAX' : `🔨 強化 +${lv + 1} (${cost}💠)`}</button>`;
      }
      card.innerHTML = `
        <div>
          <div class="shop-item-title">${item.name} ${owned ? `+${lv}` : ''}</div>
          <div class="shop-item-desc">每級 +${item.atkPerLv} ⚔️ 攻擊 / +${item.hpPerLv} 🛡️ 護盾</div>
        </div>
        ${actHtml}`;
      el.shopItemsGrid.appendChild(card);
    });
  }

  function renderBestiaryModal() {
    el.bestiaryTabMonsters.classList.toggle('active', activeBestiaryTab === 'monsters');
    el.bestiaryTabAch.classList.toggle('active', activeBestiaryTab === 'ach');
    el.bestiaryGrid.innerHTML = '';

    if (activeBestiaryTab === 'ach') {
      ACHIEVEMENTS.forEach((a) => {
        const done = a.check(state);
        const claimed = state.achievementsClaimed.includes(a.id);
        const card = document.createElement('div');
        card.className = 'shop-item' + (done && !claimed ? ' selected-role' : '');
        card.innerHTML = `
          <div>
            <div class="shop-item-title">${a.title} (${a.progress(state)})</div>
            <div class="shop-item-desc">${a.desc} · 獎勵 ${a.rewardCoins}💠 ${a.rewardExp ? `+ ${a.rewardExp} EXP` : ''}</div>
          </div>
          ${claimed ? '<button class="btn btn-sm" disabled>✅ 已領取</button>' : done ? `<button type="button" class="btn btn-sm btn-green" data-claim-ach="${a.id}">🎁 領取獎賞</button>` : '<button class="btn btn-sm" disabled>🔒 進行中</button>'}`;
        el.bestiaryGrid.appendChild(card);
      });
      return;
    }

    BESTIARY_DEFS.forEach((m) => {
      const k = (state.bestiaryKills || {})[m.kind] || 0;
      const card = document.createElement('div');
      card.className = 'shop-item' + (k === 0 ? ' locked' : '');
      card.innerHTML = `
        <div class="shop-item-top">
          ${window.P6Sprites.getMonsterSvg(m.kind, 48)}
          <div>
            <div class="shop-item-title">${m.name}</div>
            <div class="shop-item-desc">${m.bio}</div>
            <div class="shop-item-desc" style="color:#0284c7;">討伐紀錄：${k} 次</div>
          </div>
        </div>`;
      el.bestiaryGrid.appendChild(card);
    });
  }

  function renderDailyModal() {
    el.dailyStreakInfo.textContent = `🔥 連續呈分登入備戰第 ${state.studyStreak || 1} 天！`;
    el.dailyQuestsList.innerHTML = '';
    DAILY_QUEST_DEFS.forEach((q) => {
      const val = state.daily[q.metric] || 0;
      const done = val >= q.target;
      const claimed = state.daily.claimed.includes(q.id);
      const row = document.createElement('div');
      row.className = 'daily-quest-card';
      row.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <div>
            <div class="shop-item-title">${q.title} (${Math.min(q.target, val)}/${q.target})</div>
            <div class="shop-item-desc">獎勵：+${q.rewardCoins} 💠 · +${q.rewardExp} EXP</div>
          </div>
          ${claimed ? '<button class="btn btn-sm" disabled>✅ 已領取</button>' : done ? `<button type="button" class="btn btn-sm btn-green" data-daily-id="${q.id}">🎁 領獎</button>` : '<button class="btn btn-sm" disabled>進行中</button>'}
        </div>`;
      el.dailyQuestsList.appendChild(row);
    });
  }

  function activateVipBenefits(planLabel, expiresAt) {
    state.vipActive = true;
    state.vipPlanLabel = planLabel;
    state.vipExpiresAt = expiresAt;
    if (!state.equippedSummon) state.equippedSummon = 'ninetails';
    saveState();
    try {
      localStorage.setItem(SHARED_VIP_KEY, JSON.stringify({ vipActive: true, vipPlanLabel: planLabel, vipExpiresAt: expiresAt }));
    } catch (_) {}
  }

  function generate3DigitPair() {
    const pick = () => {
      let n = 112 + Math.floor(Math.random() * 788);
      if (n % 10 === 0) n += 3;
      return n;
    };
    return [pick(), pick()];
  }

  function openResetModal() {
    if (!el.resetModal) return;
    resetGatePair = generate3DigitPair();
    el.resetGatePrompt.textContent = `${resetGatePair[0]} × ${resetGatePair[1]} = ?`;
    el.resetGateInput.value = '';
    el.resetGateError.classList.add('hidden');
    el.resetModal.classList.remove('hidden');
  }

  function openParentModal() {
    if (!parentUnlocked) {
      parentGatePair = generate3DigitPair();
      el.parentGatePrompt.textContent = `請計算：${parentGatePair[0]} × ${parentGatePair[1]} = ?`;
      el.parentGateInput.value = '';
      el.parentGateError.classList.add('hidden');
      el.parentGate.classList.remove('hidden');
      el.parentDashboard.classList.add('hidden');
    } else {
      renderParentDashboard();
      el.parentGate.classList.add('hidden');
      el.parentDashboard.classList.remove('hidden');
    }
    el.parentModal.classList.remove('hidden');
  }

  function renderParentDashboard() {
    el.toggleVipDemo.textContent = state.vipActive ? '👑 VIP 體驗已開啟（點此關閉）' : '🔓 一鍵試開 VIP (Demo)';
    if (state.vipActive && state.vipPlanLabel) {
      const expStr = state.vipExpiresAt ? `（有效期至 ${new Date(state.vipExpiresAt).toLocaleDateString('zh-HK')}）` : '';
      el.vipCodeStatus.textContent = `✅ 已開通：${state.vipPlanLabel}${expStr}`;
      el.vipCodeStatus.style.color = '#059669';
      el.vipCodeStatus.classList.remove('hidden');
    } else {
      el.vipCodeStatus.classList.add('hidden');
    }

    const band = computePredictedBand();
    const barsHtml = ['chinese', 'english', 'math', 'gs']
      .map((s) => {
        const st = state.statsBySubject[s] || { right: 0, total: 0 };
        const pct = st.total > 0 ? Math.round((st.right / st.total) * 100) : 0;
        return `<div class="acc-row">
          <span class="acc-label">${SUBJECT_LABELS[s]}</span>
          <div class="progress-track" style="flex:1;"><div class="progress-fill" style="width:${pct}%;"></div></div>
          <span class="acc-val">${st.right}/${st.total} (${pct}%)</span>
        </div>`;
      })
      .join('');
    el.accuracyBars.innerHTML = `<div class="weakness-item" style="color:#b45309;font-weight:800;">🎯 綜合呈分預測段位：${band.tag}（${band.pct}%）</div>` + barsHtml;

    el.weaknessList.innerHTML =
      state.weaknessLog.length === 0
        ? '<div class="weakness-item">暫無錯題紀錄！</div>'
        : state.weaknessLog
            .slice(0, 6)
            .map((w) => `<div class="weakness-item"><strong>[${w.topic}]</strong> ${w.q}<br/><span style="color:#059669;">正解：${w.ans}</span></div>`)
            .join('');

    el.customQList.innerHTML = (state.customQuestions || [])
      .map(
        (cq, i) => `<div class="weakness-item" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
        <span>${SUBJECT_LABELS[cq.subject]} · ${cq.topic}：${cq.q}</span>
        <button type="button" class="btn btn-sm" data-del-cq="${i}">刪除</button>
      </div>`
      )
      .join('');
  }

  // ==================== Event Bindings (Pure Touch / Click) ====================
  document.querySelectorAll('.subject-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSubject = btn.dataset.subject;
      document.querySelectorAll('.subject-tab').forEach((b) => b.classList.toggle('active', b === btn));
      loadNextQuestion();
    });
  });

  el.optionBtns.forEach((btn) => {
    btn.addEventListener('click', () => handleOptionAnswer(Number(btn.dataset.index)));
  });

  el.btnDifficultyMode.addEventListener('click', () => {
    const order = ['auto', '1', '2', '3'];
    const labels = { auto: '🎯 自動', 1: '⭐ 1★', 2: '⭐⭐ 2★', 3: '⭐⭐⭐ 3★' };
    const next = order[(order.indexOf(String(state.difficultyMode)) + 1) % order.length];
    state.difficultyMode = next;
    el.btnDifficultyMode.textContent = labels[next];
    saveState();
    loadNextQuestion();
  });

  function triggerVoice(fn) {
    if (!window.GameAudio) return;
    if (window.GameAudio.isMuted()) {
      showToast('🔇 目前音效已關閉，請先按頂部「🔇 音效」開啟語音！');
      return;
    }
    const ok = fn();
    if (!ok && !('speechSynthesis' in window)) {
      showToast('🔇 呢個瀏覽器暫未支援語音朗讀功能！');
    }
  }

  el.btnSpeakQuestion.addEventListener('click', () => {
    if (!currentQuestion) return;
    triggerVoice(() => window.GameAudio.speakQuestion(currentQuestion.q, currentQuestion.lang || 'zh-HK'));
  });

  el.btnSpeakHint.addEventListener('click', () => {
    if (!currentQuestion || !currentQuestion.hint) return;
    triggerVoice(() => window.GameAudio.speakHint(currentQuestion.hint, currentQuestion.lang || 'zh-HK'));
  });

  el.btnMute.addEventListener('click', () => {
    if (!window.GameAudio) return;
    const next = !window.GameAudio.isMuted();
    window.GameAudio.setMuted(next);
    el.btnMute.textContent = next ? '🔇 音效：關' : '🔊 音效：開';
  });

  el.btnLaunchSortie.addEventListener('click', () => {
    if (state.sortieCharge < 3) {
      showToast(`🔒 需答啱至少 3 題儲滿出擊能量先可以主動出擊（目前 ${state.sortieCharge}/3）！`);
      return;
    }
    launchCombatSortie(false);
  });
  if (el.btnEndSortie) {
    el.btnEndSortie.addEventListener('click', () => combatArena.endSortieEarly());
  }
  el.btnReturnRetry.addEventListener('click', () => {
    returnToQuizScreen();
    loadNextQuestion();
  });
  el.btnRevengeQuiz.addEventListener('click', () => {
    returnToQuizScreen();
    loadNextQuestion(lastMissedQuestion);
  });

  // 4 Pure-Touch Combat Controls
  const bindTouchHold = (btn, handler) => {
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      btn.classList.add('pressed');
      handler();
    });
    const up = () => btn.classList.remove('pressed');
    btn.addEventListener('pointerup', up);
    btn.addEventListener('pointercancel', up);
  };
  bindTouchHold(el.vbtnJump, () => combatArena.jump());
  bindTouchHold(el.vbtnAttack, () => combatArena.attack());
  bindTouchHold(el.vbtnParry, () => combatArena.parry());
  bindTouchHold(el.vbtnUlt, () => combatArena.castUltimate());

  // Mock Exam Bindings
  el.btnMockExam.addEventListener('click', openMockExam);
  el.btnCloseMock.addEventListener('click', () => {
    mockState.active = false;
    clearInterval(mockState.timerId);
    el.mockExamModal.classList.add('hidden');
    if (window.GameAudio && window.GameAudio.stopSpeech) {
      window.GameAudio.stopSpeech();
    }
  });
  el.btnStartMockExam.addEventListener('click', startMockExam);
  el.btnRetryMockExam.addEventListener('click', startMockExam);
  el.btnMockSpeak.addEventListener('click', () => {
    const q = (mockState.questions || [])[mockState.idx];
    if (!q) return;
    triggerVoice(() => window.GameAudio.speakQuestion(q.q, q.lang || 'zh-HK'));
  });
  el.mockReviewList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-mock-hint]');
    if (!btn) return;
    const item = (mockState.lastMissed || [])[Number(btn.dataset.mockHint)];
    if (!item || !item.q || !item.q.hint) return;
    triggerVoice(() => window.GameAudio.speakHint(item.q.hint, item.q.lang || 'zh-HK'));
  });
  el.mockOptBtns.forEach((b) => {
    b.addEventListener('click', () => {
      if (!mockState.active) return;
      mockState.answers[mockState.idx] = Number(b.dataset.mockIdx);
      mockState.idx += 1;
      renderMockQuestion();
    });
  });

  // Map & Boss Quiz Bindings
  el.btnOpenMap.addEventListener('click', () => {
    renderMapModal();
    el.mapModal.classList.remove('hidden');
  });
  el.btnCloseMap.addEventListener('click', () => el.mapModal.classList.add('hidden'));
  el.mapChaptersList.addEventListener('click', (e) => {
    const sel = e.target.closest('[data-map-select]');
    if (sel) {
      state.selectedStartChapter = Number(sel.dataset.mapSelect);
      saveState();
      renderHeader();
      renderMapModal();
      return;
    }
    const bos = e.target.closest('[data-map-boss]');
    if (bos) {
      el.mapModal.classList.add('hidden');
      openBossQuizModal(Number(bos.dataset.mapBoss));
    }
  });
  el.btnBossQuiz.addEventListener('click', () => openBossQuizModal(state.selectedStartChapter));
  el.btnCloseBossQuiz.addEventListener('click', closeBossQuizModal);
  el.btnBqSpeak.addEventListener('click', () => {
    if (!bqState.question) return;
    triggerVoice(() => window.GameAudio.speakQuestion(bqState.question.q, bqState.question.lang || 'zh-HK'));
  });
  el.bqFeedback.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-speak-bq-hint]');
    if (!btn || !bqState.question || !bqState.question.hint) return;
    if (bqState.nextTimerId) {
      clearTimeout(bqState.nextTimerId);
      bqState.nextTimerId = setTimeout(loadBossQuestion, 5500);
    } else if (bqState.closeTimerId) {
      const won = bqState.bossHp <= 0;
      const chName = bqState.chapter ? bqState.chapter.bossName : '魔神';
      const reward = bqState.chapter ? bqState.chapter.rewardCoins : 0;
      clearTimeout(bqState.closeTimerId);
      bqState.closeTimerId = setTimeout(() => {
        closeBossQuizModal();
        showToast(won ? `🏆 擊破 ${chName}！獲得 +${reward} 💠！` : '🛡️ 護盾歸零！返答題廳儲夠實力再挑戰魔神！');
      }, 5500);
    }
    triggerVoice(() => window.GameAudio.speakHint(bqState.question.hint, bqState.question.lang || 'zh-HK'));
  });
  el.bqOptBtns.forEach((b) => {
    b.addEventListener('click', () => handleBossAnswer(Number(b.dataset.bqIdx)));
  });

  // Roles Bindings
  el.btnOpenRoles.addEventListener('click', () => {
    renderRoleModal();
    el.roleModal.classList.remove('hidden');
  });
  el.btnCloseRole.addEventListener('click', () => el.roleModal.classList.add('hidden'));
  el.roleCardsGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-role-id]');
    if (!btn) return;
    const role = HERO_ROLES.find((r) => r.id === btn.dataset.roleId);
    if (!role) return;
    if (role.vipOnly && !state.vipActive) {
      el.roleModal.classList.add('hidden');
      openParentModal();
      showToast('👑 去家長專區輸入雙版通用 VIP 激活碼（如 VIP48）即可解鎖！');
      return;
    }
    if (!state.ownedRoles.includes(role.id) && !role.vipOnly) {
      if (state.coins < role.cost) return;
      state.coins -= role.cost;
      state.ownedRoles.push(role.id);
    }
    state.selectedRole = role.id;
    saveState();
    renderHeader();
    renderRoleModal();
    if (window.GameAudio) window.GameAudio.playCorrect();
  });

  // Shop & Summons Bindings
  el.btnOpenShop.addEventListener('click', () => {
    renderShopModal();
    el.shopModal.classList.remove('hidden');
  });
  el.btnCloseShop.addEventListener('click', () => el.shopModal.classList.add('hidden'));
  el.shopTabGear.addEventListener('click', () => {
    activeShopTab = 'gear';
    renderShopModal();
  });
  el.shopTabPets.addEventListener('click', () => {
    activeShopTab = 'pets';
    renderShopModal();
  });
  el.shopItemsGrid.addEventListener('click', (e) => {
    const gBuy = e.target.closest('[data-gear-buy]');
    if (gBuy) {
      const item = SHOP_ITEMS.find((x) => x.id === gBuy.dataset.gearBuy);
      if (!item) return;
      if (item.vipOnly && !state.vipActive) {
        el.shopModal.classList.add('hidden');
        openParentModal();
        return;
      }
      if (!item.vipOnly && state.coins < item.cost) return;
      if (!item.vipOnly) state.coins -= item.cost;
      state.ownedGear.push(item.id);
      state.gearLevels[item.id] = 1;
      saveState();
      renderHeader();
      renderShopModal();
      return;
    }
    const gUp = e.target.closest('[data-gear-up]');
    if (gUp) {
      const id = gUp.dataset.gearUp;
      const lv = state.gearLevels[id] || 1;
      const cost = 80 * lv;
      if (lv >= 10 || state.coins < cost) return;
      state.coins -= cost;
      state.gearLevels[id] = lv + 1;
      saveState();
      renderHeader();
      renderShopModal();
      if (window.GameAudio) window.GameAudio.playLevelUp();
      return;
    }
    const sUnlock = e.target.closest('[data-summon-unlock]');
    if (sUnlock) {
      const s = SUMMON_DEFS.find((x) => x.id === sUnlock.dataset.summonUnlock);
      if (!s) return;
      if (s.vipOnly && !state.vipActive) {
        el.shopModal.classList.add('hidden');
        openParentModal();
        return;
      }
      if (!s.vipOnly && state.coins < s.cost) return;
      if (!s.vipOnly) state.coins -= s.cost;
      if (!state.ownedSummons.includes(s.id)) state.ownedSummons.push(s.id);
      state.summonLevels[s.id] = 1;
      state.equippedSummon = s.id;
      saveState();
      renderHeader();
      renderShopModal();
      return;
    }
    const sEquip = e.target.closest('[data-summon-equip]');
    if (sEquip) {
      state.equippedSummon = sEquip.dataset.summonEquip;
      saveState();
      renderHeader();
      renderShopModal();
      return;
    }
    const sEvo = e.target.closest('[data-summon-evo]');
    if (sEvo) {
      const id = sEvo.dataset.summonEvo;
      const lv = state.summonLevels[id] || 1;
      const cost = 120 * lv;
      if (lv >= 10 || state.coins < cost) return;
      state.coins -= cost;
      state.summonLevels[id] = lv + 1;
      saveState();
      renderHeader();
      renderShopModal();
      if (window.GameAudio) window.GameAudio.playLevelUp();
    }
  });

  // Bestiary & Daily Bindings
  el.btnOpenBestiary.addEventListener('click', () => {
    renderBestiaryModal();
    el.bestiaryModal.classList.remove('hidden');
  });
  el.btnCloseBestiary.addEventListener('click', () => el.bestiaryModal.classList.add('hidden'));
  el.bestiaryTabMonsters.addEventListener('click', () => {
    activeBestiaryTab = 'monsters';
    renderBestiaryModal();
  });
  el.bestiaryTabAch.addEventListener('click', () => {
    activeBestiaryTab = 'ach';
    renderBestiaryModal();
  });
  el.bestiaryGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-claim-ach]');
    if (!btn) return;
    const ach = ACHIEVEMENTS.find((x) => x.id === btn.dataset.claimAch);
    if (!ach || state.achievementsClaimed.includes(ach.id) || !ach.check(state)) return;
    state.achievementsClaimed.push(ach.id);
    state.coins += ach.rewardCoins;
    if (ach.rewardExp) grantExp(ach.rewardExp);
    saveState();
    renderHeader();
    renderBestiaryModal();
    showToast(`🏆 成就達成「${ach.title}」！+${ach.rewardCoins} 💠`);
  });

  el.btnOpenDaily.addEventListener('click', () => {
    renderDailyModal();
    el.dailyModal.classList.remove('hidden');
  });
  el.btnCloseDaily.addEventListener('click', () => el.dailyModal.classList.add('hidden'));
  el.dailyQuestsList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-daily-id]');
    if (!btn) return;
    const q = DAILY_QUEST_DEFS.find((x) => x.id === btn.dataset.dailyId);
    if (!q || state.daily.claimed.includes(q.id)) return;
    state.daily.claimed.push(q.id);
    state.coins += q.rewardCoins;
    grantExp(q.rewardExp);
    saveState();
    renderHeader();
    renderDailyModal();
  });

  // Parent Modal Bindings
  el.btnOpenParent.addEventListener('click', () => {
    if (el.moreModal) el.moreModal.classList.add('hidden');
    openParentModal();
  });
  el.btnCloseParent.addEventListener('click', () => el.parentModal.classList.add('hidden'));
  el.btnUnlockParent.addEventListener('click', () => {
    const raw = el.parentGateInput.value.trim();
    const ans = Number(raw);
    if (raw !== '' && Number.isFinite(ans) && ans === parentGatePair[0] * parentGatePair[1]) {
      parentUnlocked = true;
      el.parentGate.classList.add('hidden');
      el.parentDashboard.classList.remove('hidden');
      renderParentDashboard();
    } else {
      el.parentGateError.textContent = `計算唔啱，請確認 ${parentGatePair[0]} × ${parentGatePair[1]} 的積！（可用直式或計數機）`;
      el.parentGateError.classList.remove('hidden');
    }
  });

  el.btnActivateVipCode.addEventListener('click', () => {
    const res = validateVipCode(el.vipCodeInput.value);
    if (!res.valid) {
      el.vipCodeStatus.textContent = '❌ 激活碼無效（試開體驗請輸入 VIP8 或 VIP48）';
      el.vipCodeStatus.style.color = '#e11d48';
      el.vipCodeStatus.classList.remove('hidden');
      return;
    }
    const expAt = Date.now() + res.days * 86400000;
    activateVipBenefits(res.label, expAt);
    if (window.GameAudio) window.GameAudio.playLevelUp();
    renderHeader();
    renderParentDashboard();
    showToast(`👑 已開通「${res.label}」！小二及小六版 VIP 同步解鎖！`);
  });

  el.toggleVipDemo.addEventListener('click', () => {
    if (!state.vipActive) {
      activateVipBenefits('VIP Demo 體驗', null);
      if (window.GameAudio) window.GameAudio.playLevelUp();
      showToast('👑 已開啟 VIP 體驗！限定職業與神獸已解鎖！');
    } else {
      state.vipActive = false;
      state.vipPlanLabel = '';
      state.vipExpiresAt = null;
      if (getActiveRole().vipOnly) state.selectedRole = 'blade';
      try {
        localStorage.removeItem(SHARED_VIP_KEY);
      } catch (_) {}
      saveState();
    }
    renderHeader();
    renderParentDashboard();
  });

  el.customQForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const opts = [el.customAns.value.trim(), el.customD1.value.trim(), el.customD2.value.trim(), el.customD3.value.trim()];
    if (opts.some((x) => !x)) return;
    state.customQuestions.push({
      id: `p6-cust-${Date.now()}`,
      subject: el.customSubject.value,
      topic: el.customTopic.value.trim(),
      lang: el.customSubject.value === 'english' ? 'en-US' : 'zh-HK',
      stars: 2,
      q: el.customQ.value.trim(),
      options: opts,
      answer: 0,
      hint: el.customHint.value.trim() || '家長精選重點題！'
    });
    el.customQForm.reset();
    saveState();
    renderHeader();
    renderParentDashboard();
    showToast('➕ 已加入呈分自訂題庫！');
  });

  el.customQList.addEventListener('click', (e) => {
    const del = e.target.closest('[data-del-cq]');
    if (!del) return;
    state.customQuestions.splice(Number(del.dataset.delCq), 1);
    saveState();
    renderHeader();
    renderParentDashboard();
  });

  el.btnResetSave.addEventListener('click', () => {
    el.parentModal.classList.add('hidden');
    openResetModal();
  });

  if (el.btnOpenReset) {
    el.btnOpenReset.addEventListener('click', () => {
      if (el.moreModal) el.moreModal.classList.add('hidden');
      openResetModal();
    });
  }

  if (el.btnRoleReset) {
    el.btnRoleReset.addEventListener('click', () => {
      if (el.roleModal) el.roleModal.classList.add('hidden');
      openResetModal();
    });
  }

  if (el.btnCloseReset) {
    el.btnCloseReset.addEventListener('click', () => {
      el.resetModal.classList.add('hidden');
    });
  }

  if (el.btnConfirmReset) {
    el.btnConfirmReset.addEventListener('click', () => {
      const raw = el.resetGateInput.value.trim();
      const val = Number(raw);
      const expected = resetGatePair[0] * resetGatePair[1];
      if (raw === '' || !Number.isFinite(val) || val !== expected) {
        el.resetGateError.textContent = `❌ 答案唔啱！請重新計算 ${resetGatePair[0]} × ${resetGatePair[1]} 先可以重設角色！`;
        el.resetGateError.classList.remove('hidden');
        if (window.GameAudio) window.GameAudio.playHurt();
        return;
      }
      el.resetModal.classList.add('hidden');
      localStorage.removeItem(SAVE_KEY);
      state = defaultState();
      lastMissedQuestion = null;
      isRevengeMode = false;
      activeSubject = 'all';
      document.querySelectorAll('.subject-tab').forEach((b) => b.classList.toggle('active', b.dataset.subject === 'all'));
      saveState();
      renderHeader();
      if (el.parentDashboard && !el.parentDashboard.classList.contains('hidden')) {
        renderParentDashboard();
      }
      loadNextQuestion();
      if (window.GameAudio) window.GameAudio.playLevelUp();
      showToast('🗑️ 驗證通過！小六呈分版角色進度已重設為 Lv.1');
    });
  }

  // ==================== More Menu & Showoff Poster (Rename + Local PNG) ====================
  function drawShowoffRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x, y, w, h, r);
    else ctx.rect(x, y, w, h);
  }

  function renderShowoffCanvas() {
    if (!el.showoffCanvas) return;
    const ctx = el.showoffCanvas.getContext('2d');
    const w = 720;
    const h = 920;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, w, h);

    // Bright Daylight Aero-Glass Background
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#BAE6FD');
    bg.addColorStop(0.35, '#E0F2FE');
    bg.addColorStop(0.75, '#F0F7FF');
    bg.addColorStop(1, '#DBEAFE');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#0284C7';
    ctx.lineWidth = 6;
    drawShowoffRect(ctx, 18, 18, w - 36, h - 36, 24);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#93C5FD';
    ctx.lineWidth = 2.5;
    drawShowoffRect(ctx, 28, 28, w - 56, h - 56, 18);
    ctx.stroke();

    // Championship Header Ribbon
    const hdrGrad = ctx.createLinearGradient(36, 36, w - 36, 90);
    hdrGrad.addColorStop(0, '#0284C7');
    hdrGrad.addColorStop(0.65, '#0EA5E9');
    hdrGrad.addColorStop(1, '#F59E0B');
    ctx.fillStyle = hdrGrad;
    drawShowoffRect(ctx, 36, 36, w - 72, 54, 14);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 23px "Inter", "PingFang HK", "Noto Sans TC", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🏆 呈分覺醒：星穹學園 · 榮譽成績證書 🏆', w / 2, 71);

    // Hero Aero Showcase Banner
    const stats = getHeroStats();
    const od = getOverdriveInfo();
    const band = computePredictedBand();

    ctx.fillStyle = '#F0F7FF';
    ctx.strokeStyle = '#7DD3FC';
    ctx.lineWidth = 2.5;
    drawShowoffRect(ctx, 36, 104, w - 72, 182, 18);
    ctx.fill();
    ctx.stroke();

    // Mini 3D Sky-Bridge Pedestal + Live P6 Hero & Summon
    ctx.fillStyle = '#BAE6FD';
    drawShowoffRect(ctx, 56, 244, 162, 18, 9);
    ctx.fill();
    ctx.strokeStyle = '#0284C7';
    ctx.lineWidth = 2;
    drawShowoffRect(ctx, 56, 244, 162, 18, 9);
    ctx.stroke();

    if (window.P6Sprites && window.P6Sprites.drawHeroCanvas) {
      ctx.save();
      ctx.translate(142, 246);
      ctx.scale(1.45, 1.45);
      if (stats.summonInfo && window.P6Sprites.drawSummonCanvas) {
        window.P6Sprites.drawSummonCanvas(ctx, stats.summonInfo.summon.id, stats.summonInfo.level, -32, -50, 0.9);
      }
      window.P6Sprites.drawHeroCanvas(ctx, stats.role.id, state.level, 0, 0, {
        elapsed: 0.9,
        groundY: 0,
        grounded: true,
        overdriveTier: od.tier
      });
      ctx.restore();
    }

    const displayName = (state.playerName && state.playerName.trim()) || '星穹學員';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#0F172A';
    ctx.font = '900 32px "Inter", "PingFang HK", "Noto Sans TC", sans-serif';
    ctx.fillText(displayName, 242, 148);

    // Banding Badge Pill
    ctx.fillStyle = '#FEF3C7';
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 2;
    drawShowoffRect(ctx, 242, 162, 206, 32, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#B45309';
    ctx.font = '900 17px "Inter", "PingFang HK", "Noto Sans TC", sans-serif';
    ctx.fillText(`${band.tag} (${band.pct}%)`, 254, 184);

    ctx.fillStyle = '#0369A1';
    ctx.font = '800 18px "Inter", "PingFang HK", "Noto Sans TC", sans-serif';
    ctx.fillText(`Lv.${state.level} ${stats.role.name} · 攻擊 ${stats.atk} · 護盾 ${stats.maxHp}`, 242, 224);

    ctx.fillStyle = '#475569';
    ctx.font = '700 15px ui-monospace, "PingFang HK", sans-serif';
    ctx.fillText(`🔥 連續備戰 ${state.studyStreak || 1} 日${state.vipActive ? ' · 👑 星穹 VIP' : ''} · 📅 ${getTodayKey()}`, 242, 258);

    // 4 KPI Metric Tiles
    const kpis = [
      { lbl: '預測段位', val: `${band.pct}%`, bg: '#FEF3C7', bd: '#F59E0B', fg: '#B45309' },
      { lbl: '累計破題', val: `${state.totalAnsweredRight || 0} 題`, bg: '#DCFCE7', bd: '#10B981', fg: '#047857' },
      { lbl: '最高連擊', val: `x${Math.max(state.maxQuizStreak || 0, state.streak || 0)}`, bg: '#E0F2FE', bd: '#38BDF8', fg: '#0369A1' },
      { lbl: '突進/彈反', val: `${state.bestMeters || 0}m·${state.totalParries || 0}反`, bg: '#FFE4E6', bd: '#FB7185', fg: '#BE123C' }
    ];
    const cardW = 152;
    kpis.forEach((k, idx) => {
      const cx = 36 + idx * (cardW + 14);
      const cy = 302;
      ctx.fillStyle = k.bg;
      ctx.strokeStyle = k.bd;
      ctx.lineWidth = 2;
      drawShowoffRect(ctx, cx, cy, cardW, 100, 14);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = '#475569';
      ctx.font = '800 15px "Inter", "PingFang HK", "Noto Sans TC", sans-serif';
      ctx.fillText(k.lbl, cx + cardW / 2, cy + 34);
      ctx.fillStyle = k.fg;
      ctx.font = '900 22px ui-monospace, "PingFang HK", sans-serif';
      ctx.fillText(k.val, cx + cardW / 2, cy + 72);
    });

    // Weighted SSPA 4-Subject Mastery Panel
    ctx.fillStyle = '#F8FAFC';
    ctx.strokeStyle = '#BAE6FD';
    ctx.lineWidth = 2;
    drawShowoffRect(ctx, 36, 418, w - 72, 214, 16);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#0F172A';
    ctx.font = '900 19px "Inter", "PingFang HK", "Noto Sans TC", sans-serif';
    ctx.fillText('📊 香港呈分四科實戰表現（中9 : 英9 : 數9 : 常6）', 56, 452);

    const subjMeta = [
      { k: 'chinese', name: '📖 中文 (×9)', col: '#0EA5E9' },
      { k: 'english', name: '🔤 English (×9)', col: '#2563EB' },
      { k: 'math', name: '🔢 數學 (×9)', col: '#F59E0B' },
      { k: 'gs', name: '🌍 常識 (×6)', col: '#10B981' }
    ];
    subjMeta.forEach((m, i) => {
      const s = (state.statsBySubject || {})[m.k] || { right: 0, total: 0 };
      const pct = s.total > 0 ? Math.round((s.right / s.total) * 100) : 0;
      const ry = 472 + i * 38;
      ctx.fillStyle = '#1E293B';
      ctx.font = '800 16px "Inter", "PingFang HK", "Noto Sans TC", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(m.name, 56, ry + 18);

      ctx.fillStyle = '#E2E8F0';
      drawShowoffRect(ctx, 204, ry + 4, 344, 18, 9);
      ctx.fill();
      if (pct > 0) {
        ctx.fillStyle = m.col;
        drawShowoffRect(ctx, 204, ry + 4, Math.max(18, (344 * pct) / 100), 18, 9);
        ctx.fill();
      }

      ctx.textAlign = 'right';
      ctx.fillStyle = '#0F172A';
      ctx.font = '800 15px ui-monospace, "PingFang HK", sans-serif';
      ctx.fillText(s.total > 0 ? `${pct}% (${s.right}/${s.total})` : '未作答', w - 56, ry + 18);
    });

    // Unlocked Achievements Showcase
    const unlockedAch = ACHIEVEMENTS.filter((a) => a.check(state));
    const unlockedBestiary = BESTIARY_DEFS.filter((m) => ((state.bestiaryKills || {})[m.kind] || 0) > 0).length;

    ctx.fillStyle = '#F0F9FF';
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 2;
    drawShowoffRect(ctx, 36, 648, w - 72, 212, 16);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#0369A1';
    ctx.font = '900 19px "Inter", "PingFang HK", "Noto Sans TC", sans-serif';
    ctx.fillText(`🏆 學園成就 (${unlockedAch.length}/${ACHIEVEMENTS.length}) · 📡 魔神圖鑑 (${unlockedBestiary}/${BESTIARY_DEFS.length}) · 模擬考 ${state.mockExamsDone || 0} 次`, 56, 682);

    if (unlockedAch.length === 0) {
      ctx.fillStyle = '#475569';
      ctx.font = '700 17px "Inter", "PingFang HK", "Noto Sans TC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('⚡ 持續答題、彈反魔神與完成模擬呈分試，解鎖全套 16 項榮譽勳章！', w / 2, 764);
    } else {
      unlockedAch.slice(0, 6).forEach((ach, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const bx = 56 + col * 312;
        const by = 700 + row * 48;
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#7DD3FC';
        ctx.lineWidth = 2;
        drawShowoffRect(ctx, bx, by, 298, 40, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#0F172A';
        ctx.font = '800 16px "Inter", "PingFang HK", "Noto Sans TC", sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(ach.title, bx + 12, by + 26);
      });
    }

    // Footer Seal
    ctx.textAlign = 'center';
    ctx.fillStyle = '#0369A1';
    ctx.font = '800 15px "Inter", "PingFang HK", "Noto Sans TC", sans-serif';
    ctx.fillText('🎖️ 香港小六呈分試《呈分覺醒：星穹學園》專屬紀念成績證書', w / 2, 886);
  }

  function openShowoffModal(focusName = false) {
    if (el.moreModal) el.moreModal.classList.add('hidden');
    if (el.playerNameInput) {
      el.playerNameInput.value = state.playerName || '';
    }
    renderShowoffCanvas();
    if (el.btnShareShowoff) {
      const canNativeShare = Boolean(navigator.share && navigator.canShare);
      el.btnShareShowoff.classList.toggle('hidden', !canNativeShare);
    }
    el.showoffModal.classList.remove('hidden');
    if (focusName && el.playerNameInput) {
      setTimeout(() => el.playerNameInput.focus(), 60);
    }
  }

  function savePlayerName() {
    if (!el.playerNameInput) return;
    const cleaned = el.playerNameInput.value.trim().slice(0, 12);
    state.playerName = cleaned;
    writeSharedPlayerName(cleaned);
    saveState();
    renderHeader();
    renderShowoffCanvas();
    if (window.GameAudio) window.GameAudio.playCorrect();
    showToast(`✏️ 已更新名字為「${cleaned || '星穹學員'}」！`);
  }

  function downloadShowoffPng() {
    renderShowoffCanvas();
    const safeName = ((state.playerName && state.playerName.trim()) || '星穹學員').replace(/[\\/:*?"<>|]/g, '_');
    const filename = `呈分覺醒_${safeName}_成績證書.png`;
    const triggerDownload = (href, revokeLater) => {
      const link = document.createElement('a');
      link.download = filename;
      link.href = href;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      if (revokeLater) setTimeout(() => URL.revokeObjectURL(href), 2000);
      if (window.GameAudio) window.GameAudio.playLevelUp();
      showToast('📸 已將成績炫耀相片儲存到本地！');
    };
    if (el.showoffCanvas.toBlob) {
      el.showoffCanvas.toBlob((blob) => {
        if (blob) {
          triggerDownload(URL.createObjectURL(blob), true);
        } else {
          triggerDownload(el.showoffCanvas.toDataURL('image/png'), false);
        }
      }, 'image/png');
    } else {
      triggerDownload(el.showoffCanvas.toDataURL('image/png'), false);
    }
  }

  function getFullscreenElement() {
    return document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement || null;
  }

  function syncFullscreenUI() {
    const active = Boolean(getFullscreenElement());
    if (el.btnFullscreen) {
      el.btnFullscreen.innerHTML = active
        ? '🗗<span class="top-btn-lbl"> 退出</span>'
        : '⛶<span class="top-btn-lbl"> 全屏</span>';
      el.btnFullscreen.classList.toggle('btn-green', active);
      el.btnFullscreen.setAttribute('aria-pressed', active ? 'true' : 'false');
      el.btnFullscreen.title = active ? '退出全螢幕' : '開啟全螢幕';
    }
    if (el.btnMoreFullscreen) {
      el.btnMoreFullscreen.textContent = active ? '🗗 退出全螢幕模式' : '⛶ 開啟全螢幕模式';
      el.btnMoreFullscreen.classList.toggle('btn-green', active);
    }
  }

  function notifyFullscreenUnavailable() {
    showToast('📲 如瀏覽器限制全螢幕（例如 iPhone Safari），可點選「分享 ⬆️ → 加入主畫面」全螢幕遊玩！');
  }

  function toggleFullscreen() {
    try {
      if (getFullscreenElement()) {
        const exitFn = document.exitFullscreen || document.webkitExitFullscreen || document.mozCancelFullScreen || document.msExitFullscreen;
        if (!exitFn) return notifyFullscreenUnavailable();
        const result = exitFn.call(document);
        if (result && typeof result.catch === 'function') result.catch(notifyFullscreenUnavailable);
      } else {
        const root = document.documentElement;
        const reqFn = root.requestFullscreen || root.webkitRequestFullscreen || root.mozRequestFullScreen || root.msRequestFullscreen;
        if (!reqFn) return notifyFullscreenUnavailable();
        const result = reqFn.call(root);
        if (result && typeof result.catch === 'function') result.catch(notifyFullscreenUnavailable);
      }
    } catch (_) {
      notifyFullscreenUnavailable();
    }
  }

  function handleFullscreenChange() {
    syncFullscreenUI();
    window.dispatchEvent(new Event('resize'));
    setTimeout(() => window.dispatchEvent(new Event('resize')), 120);
  }

  document.addEventListener('fullscreenchange', handleFullscreenChange);
  document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
  if (el.btnFullscreen) {
    el.btnFullscreen.addEventListener('click', toggleFullscreen);
  }
  if (el.btnMoreFullscreen) {
    el.btnMoreFullscreen.addEventListener('click', () => {
      if (el.moreModal) el.moreModal.classList.add('hidden');
      toggleFullscreen();
    });
  }
  syncFullscreenUI();

  if (el.btnOpenMore) {
    el.btnOpenMore.addEventListener('click', () => el.moreModal.classList.remove('hidden'));
  }
  if (el.btnCloseMore) {
    el.btnCloseMore.addEventListener('click', () => el.moreModal.classList.add('hidden'));
  }
  if (el.btnMoreRename) {
    el.btnMoreRename.addEventListener('click', () => openShowoffModal(true));
  }
  if (el.btnEditName) {
    el.btnEditName.addEventListener('click', () => openShowoffModal(true));
  }
  if (el.btnOpenShowoff) {
    el.btnOpenShowoff.addEventListener('click', () => openShowoffModal(false));
  }
  if (el.btnCloseShowoff) {
    el.btnCloseShowoff.addEventListener('click', () => el.showoffModal.classList.add('hidden'));
  }
  if (el.btnSaveName) {
    el.btnSaveName.addEventListener('click', savePlayerName);
  }
  if (el.btnDownloadShowoff) {
    el.btnDownloadShowoff.addEventListener('click', downloadShowoffPng);
  }
  if (el.btnShareShowoff) {
    el.btnShareShowoff.addEventListener('click', () => {
      renderShowoffCanvas();
      if (!el.showoffCanvas.toBlob || !navigator.share) {
        downloadShowoffPng();
        return;
      }
      el.showoffCanvas.toBlob((blob) => {
        if (!blob) return downloadShowoffPng();
        const file = new File([blob], 'p6_sspa_showoff.png', { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], title: '呈分覺醒：星穹學園 · 成績證書' }).catch(() => downloadShowoffPng());
        } else {
          downloadShowoffPng();
        }
      }, 'image/png');
    });
  }

  const tutBtn = document.getElementById('btn-open-tutorial');
  if (tutBtn) {
    tutBtn.addEventListener('click', () => {
      if (el.moreModal) el.moreModal.classList.add('hidden');
      if (window.P6Tutorial) window.P6Tutorial.open();
    });
  }

  // Service Worker Registration
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }

  // Initial Render
  renderHeader();
  loadNextQuestion();
  if (!state.tutorialSeen && window.P6Tutorial) {
    state.tutorialSeen = true;
    saveState();
    window.P6Tutorial.open();
  }
})();
