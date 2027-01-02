/**
 * 《小二勇者遠征團》Main Game Controller
 * Features:
 * - 300 Curated HK P.2 Questions (3-Star Difficulty) + Infinite Procedural Generator
 * - 6 Campaign Chapters + Endless Time Rift + Boss Quiz Duel Modal
 * - Blacksmith Gear Forging (+1 ~ +10) & 4 Evolvable Q版 Companion Pets (Lv.1 ~ Lv.10)
 * - Monster Bestiary (12) + Hero Achievements (16) + Daily Quests + 2x EXP Weakness Drill
 * - Lv.50 Progression Curve, VIP Activation Codes (HK$8/月 · HK$48/年), Pure Touch Controls, & PWA
 */
(function () {
  const SAVE_KEY = 'hk_p2_hero_save_v1';
  const SLOT_COUNT = 25;
  const ACTIVE_SLOT_KEY = 'hk_p2_active_slot_v1';
  const SLOT_KEY_PREFIX = 'hk_p2_hero_save_v1_slot_';
  const LEGACY_IMPORTED_KEY = 'hk_p2_legacy_imported_v1';
  const CLOUD_URL_KEY = 'hk_p2_cloud_sync_url_v1';
  const DEFAULT_CLOUD_SYNC_URL = 'https://json.extendsclass.com/bin/77a5cf6bf1e1';

  function isJsonBinSyncUrl(url) {
    return /json\.extendsclass\.com\/bin\//i.test(String(url || ''));
  }

  function normalizeSlotCode(raw) {
    const digits = String(raw || '').replace(/\D/g, '');
    if (!digits) return '';
    const n = parseInt(digits, 10);
    if (!Number.isFinite(n) || n < 1 || n > SLOT_COUNT) return '';
    return n < 10 ? `0${n}` : String(n);
  }
  const ALL_SLOTS = Array.from({ length: SLOT_COUNT }, (_, i) => normalizeSlotCode(i + 1));
  const SLOT_PRESET_LEVELS = { '25': 30 };

  function getSlotPresetLevel(rawCode) {
    const c = normalizeSlotCode(rawCode);
    return (c && SLOT_PRESET_LEVELS[c]) || 1;
  }

  function applySlotPreset(rawCode, st) {
    const c = normalizeSlotCode(rawCode);
    const presetLv = getSlotPresetLevel(c);
    if (presetLv > 1 && st && typeof st === 'object' && !st.slot25Lv30Seeded && Number(st.resetEpoch || 0) === 0) {
      if (Number(st.level || 1) < presetLv) {
        st.level = presetLv;
      }
      st.slot25Lv30Seeded = true;
      return true;
    }
    return false;
  }

  const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

  const SUBJECT_LABELS = {
    chinese: '📖 中文',
    english: '🔤 English',
    math: '🔢 數學',
    gs: '🌍 常識',
    humanities: '🏛️ 人文',
    science: '🔬 科學',
    custom: '⭐ 家長自訂'
  };

  const HERO_ROLES = [
    {
      id: 'knight',
      name: '🗡️ 見習小劍士',
      perk: '均衡勇者 · Lv.2 起解鎖劍氣波',
      skill: '必殺：🌪️ 旋風聖劍斬',
      cost: 0,
      vipOnly: false,
      hpBonus: 0,
      atkBonus: 0,
      speedBonus: 0,
      expMult: 1
    },
    {
      id: 'archer',
      name: '🏹 森林小遊俠',
      perk: '跑速 +25 · Lv.1 即射翠綠羽箭',
      skill: '必殺：🏹 漫天箭雨',
      cost: 100,
      vipOnly: false,
      hpBonus: 0,
      atkBonus: 4,
      speedBonus: 25,
      expMult: 1
    },
    {
      id: 'mage',
      name: '🪄 星光小魔女',
      perk: '攻擊 +10 · 星光遠程魔法彈',
      skill: '必殺：🌠 流星雨轟炸 (+15 ❤️)',
      cost: 0,
      vipOnly: true,
      hpBonus: 15,
      atkBonus: 10,
      speedBonus: 10,
      expMult: 1
    },
    {
      id: 'mecha',
      name: '🤖 未來機甲戰士',
      perk: '體力 +40 · 攻擊 +8 · 貫穿雷射',
      skill: '必殺：⚡ 超載粒子巨炮',
      cost: 0,
      vipOnly: true,
      hpBonus: 40,
      atkBonus: 8,
      speedBonus: 15,
      expMult: 1
    },
    {
      id: 'ninja',
      name: '🥷 烈焰小忍者',
      perk: '跑速 +45 · 攻擊 +10 · 極速手裏劍',
      skill: '必殺：🔥 影分身烈焰斬',
      cost: 0,
      vipOnly: true,
      hpBonus: 10,
      atkBonus: 10,
      speedBonus: 45,
      expMult: 1
    },
    {
      id: 'panda',
      name: '🐼 功夫熊貓大俠',
      perk: '攻擊 +12 · 答題 EXP 再 +25%！',
      skill: '必殺：🐾 太極氣功波 (+12 ❤️)',
      cost: 0,
      vipOnly: true,
      hpBonus: 25,
      atkBonus: 12,
      speedBonus: 15,
      expMult: 1.25
    }
  ];

  const CHAPTER_DEFS = [
    {
      id: 1,
      title: '第 1 章：☀️ 陽光綠野森林',
      startMeter: 0,
      perSubjectTarget: 2,
      targetAnswers: 8,
      quizUnlockAnswers: 3,
      targetMeters: 100,
      bossKind: 'boss_slime',
      bossName: '👑 巨型史萊姆國王',
      quizHits: 4,
      quizStars: 1,
      rewardCoins: 120,
      rewardExp: 60
    },
    {
      id: 2,
      title: '第 2 章：🍂 黃昏蘑菇峽谷',
      startMeter: 110,
      perSubjectTarget: 5,
      targetAnswers: 20,
      quizUnlockAnswers: 10,
      targetMeters: 230,
      bossKind: 'boss_bull',
      bossName: '🐂 烈焰牛頭魔王',
      quizHits: 4,
      quizStars: 1,
      rewardCoins: 180,
      rewardExp: 100
    },
    {
      id: 3,
      title: '第 3 章：❄️ 冰雪水晶洞窟',
      startMeter: 240,
      perSubjectTarget: 9,
      targetAnswers: 36,
      quizUnlockAnswers: 24,
      targetMeters: 380,
      bossKind: 'boss_ice',
      bossName: '🧊 寒冰巨像王',
      quizHits: 4,
      quizStars: 2,
      rewardCoins: 260,
      rewardExp: 150
    },
    {
      id: 4,
      title: '第 4 章：🏜️ 黃金沙漠遺跡',
      startMeter: 400,
      perSubjectTarget: 14,
      targetAnswers: 56,
      quizUnlockAnswers: 40,
      targetMeters: 560,
      bossKind: 'boss_sphinx',
      bossName: '🏺 法老獅身魔像',
      quizHits: 4,
      quizStars: 2,
      rewardCoins: 360,
      rewardExp: 220
    },
    {
      id: 5,
      title: '第 5 章：🌋 烈焰熔岩城堡',
      startMeter: 580,
      perSubjectTarget: 20,
      targetAnswers: 80,
      quizUnlockAnswers: 60,
      targetMeters: 780,
      bossKind: 'boss_dragon',
      bossName: '🐉 暗影骨龍王',
      quizHits: 4,
      quizStars: 3,
      rewardCoins: 500,
      rewardExp: 320
    },
    {
      id: 6,
      title: '第 6 章：🌌 星夜魔龍神殿',
      startMeter: 800,
      perSubjectTarget: 27,
      targetAnswers: 108,
      quizUnlockAnswers: 84,
      targetMeters: 1050,
      bossKind: 'boss_mecha',
      bossName: '🤖 混沌機械魔神',
      quizHits: 4,
      quizStars: 3,
      rewardCoins: 800,
      rewardExp: 500
    },
    {
      id: 7,
      title: '第 7 章：♾️ 無盡時空裂縫',
      startMeter: 800,
      perSubjectTarget: 35,
      targetAnswers: 140,
      quizUnlockAnswers: 108,
      targetMeters: 1600,
      bossKind: 'boss_mecha',
      bossName: '⚡ 無盡狂暴魔神',
      quizHits: 4,
      quizStars: 3,
      rewardCoins: 1200,
      rewardExp: 800,
      isEndless: true
    }
  ];

  const PET_DEFS = [
    { id: 'pet_fairy', name: '🐣 森林小精靈', cost: 150, vipOnly: false, expMult: 1.0, desc: '每 3 秒自動為勇者回復體力，隨勇者升 Lv 自動變強！' },
    { id: 'pet_owl', name: '🦉 智慧貓頭鷹', cost: 280, vipOnly: false, expMult: 1.1, desc: '自動發射魔法羽箭助戰 ＋ 答題 EXP +10%！' },
    { id: 'vip_dragon', name: '🐉 神獸小火龍', cost: 0, vipOnly: true, expMult: 1.0, desc: 'VIP專屬！高速噴射烈焰火球助戰，火力超猛！' },
    { id: 'vip_unicorn', name: '🦄 星光獨角獸', cost: 0, vipOnly: true, expMult: 1.15, desc: 'VIP專屬！發射星光射線並定期回血 ＋ 答題 EXP +15%！' }
  ];

  const BESTIARY_ENTRIES = [
    { id: 'slime', name: '💧 果凍史萊姆', zone: '0m+ 陽光綠野森林', rewardCoins: 15, bio: '森林裏最常見嘅彈性果凍怪，最鍾意成群彈跳出沒！' },
    { id: 'mushroom', name: '🍄 頑皮毒傘菇', zone: '45m+ 森林與峽谷', rewardCoins: 20, bio: '會突然跳起嚇人嘅蘑菇精，用跳躍或劍氣波擊飛佢！' },
    { id: 'boss_slime', name: '👑 巨型史萊姆國王', zone: '90m 首領 BOSS', rewardCoins: 35, bio: '戴住鑲寶石金皇冠嘅森林領主，每隔 2 秒吐出貼地泡泡波！' },
    { id: 'bat', name: '🦇 夜影小惡魔蝠', zone: '110m+ 黃昏峽谷半空', rewardCoins: 25, bio: '喺半空飛舞嘅小惡魔蝠，用二段跳或者遠程攻擊最剋制佢！' },
    { id: 'boss_bull', name: '🐂 烈焰牛頭魔王', zone: '210m 首領 BOSS', rewardCoins: 50, bio: '守護黃昏蘑菇峽谷嘅戰斧牛魔王，發怒時會擲出火球！' },
    { id: 'penguin', name: '🐧 冰晶小企鵝', zone: '240m+ 冰雪水晶洞窟', rewardCoins: 30, bio: '戴住冰晶皇冠喺冰地上高速滑行嘅小企鵝，小心迎面衝撞！' },
    { id: 'boss_ice', name: '🧊 寒冰巨像王', zone: '350m 首領 BOSS', rewardCoins: 65, bio: '冰雪洞窟深處嘅冰晶巨人，會發射極寒冰彈阻擋勇者！' },
    { id: 'scorpion', name: '🦂 沙漠紫晶蠍', zone: '400m+ 黃金沙漠遺跡', rewardCoins: 35, bio: '披住紫色晶甲嘅沙漠蠍子，尾針閃耀住耀眼黃金光芒！' },
    { id: 'boss_sphinx', name: '🏺 法老獅身魔像', zone: '520m 首領 BOSS', rewardCoins: 80, bio: '守衛沙漠金字塔嘅黃金法老魔像，攻防兼備極具挑戰性！' },
    { id: 'goblin', name: '🛡️ 重甲小獸人', zone: '580m+ 烈焰熔岩城堡', rewardCoins: 40, bio: '舉住鉚釘鐵盾嘅重甲獸人，強化裝備或必殺技最容易破防！' },
    { id: 'boss_dragon', name: '🐉 暗影骨龍王', zone: '730m 首領 BOSS', rewardCoins: 100, bio: '熔岩城堡深處嘅白骨飛龍，胸口閃耀冰藍龍心！' },
    { id: 'boss_mecha', name: '🤖 混沌機械魔神', zone: '980m+ 星夜魔龍神殿', rewardCoins: 150, bio: '星夜神殿嘅終極機械魔神，擊破佢證明你係最強小二勇者！' }
  ];

  const ACHIEVEMENT_DEFS = [
    { id: 'ach_ans_15', title: '📖 初試啼聲', desc: '累計答中 15 題', rewardCoins: 40, rewardExp: 30, check: (st) => (st.totalAnsweredRight || 0) >= 15, progress: (st) => `${Math.min(15, st.totalAnsweredRight || 0)}/15` },
    { id: 'ach_ans_50', title: '🎓 勤學小標兵', desc: '累計答中 50 題', rewardCoins: 80, rewardExp: 60, check: (st) => (st.totalAnsweredRight || 0) >= 50, progress: (st) => `${Math.min(50, st.totalAnsweredRight || 0)}/50` },
    { id: 'ach_ans_120', title: '📚 小二大學士', desc: '累計答中 120 題', rewardCoins: 150, rewardExp: 120, check: (st) => (st.totalAnsweredRight || 0) >= 120, progress: (st) => `${Math.min(120, st.totalAnsweredRight || 0)}/120` },
    { id: 'ach_ans_250', title: '🏛️ 博學勇者王', desc: '累計答中 250 題', rewardCoins: 300, rewardExp: 250, check: (st) => (st.totalAnsweredRight || 0) >= 250, progress: (st) => `${Math.min(250, st.totalAnsweredRight || 0)}/250` },
    { id: 'ach_streak_5', title: '🔥 漸入佳境', desc: '答題連中達到 5 題', rewardCoins: 40, rewardExp: 25, check: (st) => Math.max(st.maxQuizStreak || 0, st.streak || 0) >= 5, progress: (st) => `${Math.min(5, Math.max(st.maxQuizStreak || 0, st.streak || 0))}/5` },
    { id: 'ach_streak_15', title: '⚡ 無敵頭腦', desc: '答題連中達到 15 題', rewardCoins: 120, rewardExp: 90, check: (st) => Math.max(st.maxQuizStreak || 0, st.streak || 0) >= 15, progress: (st) => `${Math.min(15, Math.max(st.maxQuizStreak || 0, st.streak || 0))}/15` },
    { id: 'ach_dist_100', title: '🏃 森林探險家', desc: '最遠紀錄達到 100 米', rewardCoins: 50, rewardExp: 30, check: (st) => (st.bestMeters || 0) >= 100, progress: (st) => `${Math.min(100, st.bestMeters || 0)}/100m` },
    { id: 'ach_dist_380', title: '❄️ 冰原破陣手', desc: '最遠紀錄達到 380 米', rewardCoins: 130, rewardExp: 90, check: (st) => (st.bestMeters || 0) >= 380, progress: (st) => `${Math.min(380, st.bestMeters || 0)}/380m` },
    { id: 'ach_dist_780', title: '🌋 熔岩征服者', desc: '最遠紀錄達到 780 米', rewardCoins: 260, rewardExp: 200, check: (st) => (st.bestMeters || 0) >= 780, progress: (st) => `${Math.min(780, st.bestMeters || 0)}/780m` },
    { id: 'ach_dist_1050', title: '🌌 星夜傳說', desc: '最遠紀錄達到 1,050 米', rewardCoins: 500, rewardExp: 400, check: (st) => (st.bestMeters || 0) >= 1050, progress: (st) => `${Math.min(1050, st.bestMeters || 0)}/1050m` },
    { id: 'ach_lv_5', title: '⚔️ 劍聖覺醒', desc: '勇者等級達到 Lv.5', rewardCoins: 60, rewardExp: 0, check: (st) => (st.level || 1) >= 5, progress: (st) => `Lv.${Math.min(5, st.level || 1)}/5` },
    { id: 'ach_lv_15', title: '🐉 龍騎士降臨', desc: '勇者等級達到 Lv.15', rewardCoins: 180, rewardExp: 0, check: (st) => (st.level || 1) >= 15, progress: (st) => `Lv.${Math.min(15, st.level || 1)}/15` },
    { id: 'ach_lv_30', title: '👑 至尊戰神', desc: '勇者等級達到 Lv.30', rewardCoins: 420, rewardExp: 0, check: (st) => (st.level || 1) >= 30, progress: (st) => `Lv.${Math.min(30, st.level || 1)}/30` },
    { id: 'ach_partner_1', title: '🎭 勇者好拍檔', desc: '解鎖任意新角色或隨行小拍檔', rewardCoins: 140, rewardExp: 100, check: (st) => (st.ownedRoles || []).length > 1 || (st.ownedPets || []).length > 0 || Boolean(st.vipActive), progress: (st) => ((st.ownedRoles || []).length > 1 || (st.ownedPets || []).length > 0 || st.vipActive ? '1/1' : '0/1') },
    { id: 'ach_chap_1', title: '🏰 初破魔王關', desc: '通過第 1 章魔王問答戰', rewardCoins: 80, rewardExp: 60, check: (st) => Boolean((st.bossQuizCleared || {})[1]), progress: (st) => (st.bossQuizCleared || {})[1] ? '1/1' : '0/1' },
    { id: 'ach_chap_6', title: '🌠 六大世界救世主', desc: '通過第 6 章魔王問答戰', rewardCoins: 600, rewardExp: 450, check: (st) => Boolean((st.bossQuizCleared || {})[6]), progress: (st) => (st.bossQuizCleared || {})[6] ? '1/1' : '0/1' }
  ];

  function getTodayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function getYesterdayKey() {
    const d = new Date(Date.now() - 86400000);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function computeVipChecksum(plan, body) {
    const input = 'HKP2-STORYBOOK-2026:' + plan + ':' + body;
    let hash = 5381;
    for (let i = 0; i < input.length; i++) {
      hash = ((hash * 33) ^ input.charCodeAt(i)) >>> 0;
    }
    return CODE_ALPHABET[hash % CODE_ALPHABET.length] + CODE_ALPHABET[Math.floor(hash / CODE_ALPHABET.length) % CODE_ALPHABET.length];
  }

  function readSharedVipForP2() {
    try {
      const shared = JSON.parse(localStorage.getItem('hk_shared_vip_v1') || 'null');
      if (shared && shared.vipActive && (!shared.vipExpiresAt || Date.now() < shared.vipExpiresAt)) {
        return shared;
      }
      const p6 = JSON.parse(localStorage.getItem('hk_p6_sspa_save_v1') || 'null');
      if (p6 && p6.vipActive && (!p6.vipExpiresAt || Date.now() < p6.vipExpiresAt)) {
        return { vipActive: true, vipPlanLabel: p6.vipPlanLabel || '雙版通用通行證', vipExpiresAt: p6.vipExpiresAt || null };
      }
    } catch (_) {}
    return null;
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

  function defaultState() {
    const today = getTodayKey();
    return {
      playerName: '',
      level: 1,
      exp: 0,
      coins: 0,
      streak: 0,
      wrongStreak: 0,
      sortieCharge: 0,
      sortieSubjects: [],
      restUntil: 0,
      pendingMakeupQuestion: null,
      eliminatedIndices: [],
      bossReadyNotified: {},
      maxQuizStreak: 0,
      totalAnsweredRight: 0,
      studyStreak: 1,
      lastStudyDate: today,
      bestMeters: 0,
      selectedRole: 'knight',
      ownedRoles: ['knight'],
      ownedGear: [],
      equippedGear: [],
      gearLevels: {},
      ownedPets: [],
      equippedPet: '',
      petLevels: {},
      vipActive: false,
      vipPlanLabel: '',
      vipExpiresAt: null,
      dragonEquipped: true,
      thunderSwordEquipped: true,
      aegisEquipped: true,
      selectedStartChapter: 1,
      bossQuizCleared: {},
      chaptersClaimed: [],
      achievementsClaimed: [],
      difficultyMode: 'auto',
      examMode: Boolean(window.P2_EXAM_PACK),
      tutorialSeen: false,
      statsBySubject: {
        chinese: { right: 0, total: 0 },
        english: { right: 0, total: 0 },
        math: { right: 0, total: 0 },
        gs: { right: 0, total: 0 },
        humanities: { right: 0, total: 0 },
        science: { right: 0, total: 0 }
      },
      weaknessLog: [],
      reviewDeckIds: [],
      dynamicReviewQuestions: [],
      masteredIds: [],
      orderLockedPrefix: 0,
      bestiaryKills: {},
      bestiaryClaimed: [],
      daily: {
        date: today,
        answeredRight: 0,
        bestRunMeters: 0,
        bossesDefeated: 0,
        claimed: []
      },
      customQuestions: [],
      updatedAt: 0,
      resetEpoch: 0
    };
  }

  function syncDailyRollover(st) {
    const today = getTodayKey();
    if (!st.daily || st.daily.date !== today) {
      st.daily = { date: today, answeredRight: 0, bestRunMeters: 0, bossesDefeated: 0, claimed: [] };
      if (st.lastStudyDate === getYesterdayKey()) {
        st.studyStreak = (st.studyStreak || 0) + 1;
      } else if (st.lastStudyDate !== today) {
        st.studyStreak = 1;
      }
      st.lastStudyDate = today;
    }
    if (st.vipExpiresAt && Date.now() > st.vipExpiresAt) {
      st.vipActive = false;
      st.vipPlanLabel = '';
      st.vipExpiresAt = null;
    }
  }

  function migrateState(st) {
    if (typeof st.playerName !== 'string') {
      st.playerName = '';
    }
    if (typeof st.updatedAt !== 'number' || !Number.isFinite(st.updatedAt)) st.updatedAt = 0;
    if (typeof st.resetEpoch !== 'number' || !Number.isFinite(st.resetEpoch)) st.resetEpoch = 0;
    if (typeof st.wrongStreak !== 'number') st.wrongStreak = 0;
    if (typeof st.sortieCharge !== 'number') st.sortieCharge = 0;
    st.sortieCharge = Math.max(0, Math.min(3, st.sortieCharge));
    if (!Array.isArray(st.sortieSubjects)) st.sortieSubjects = [];
    if (typeof st.restUntil !== 'number') st.restUntil = 0;
    if (
      !st.pendingMakeupQuestion ||
      typeof st.pendingMakeupQuestion !== 'object' ||
      (!Array.isArray(st.pendingMakeupQuestion.options) && !Array.isArray(st.pendingMakeupQuestion.segments))
    ) {
      st.pendingMakeupQuestion = null;
    }
    if (!Array.isArray(st.eliminatedIndices)) st.eliminatedIndices = [];
    if (!Array.isArray(st.masteredIds)) st.masteredIds = [];
    if (typeof st.orderLockedPrefix !== 'number' || st.orderLockedPrefix < 0) st.orderLockedPrefix = 0;
    if (!st.bossReadyNotified || typeof st.bossReadyNotified !== 'object') {
      st.bossReadyNotified = {};
    }
    if (!st.gearLevels || typeof st.gearLevels !== 'object') st.gearLevels = {};
    (st.ownedGear || []).forEach((id) => {
      if (!st.gearLevels[id]) st.gearLevels[id] = 1;
    });
    if (!Array.isArray(st.ownedPets)) st.ownedPets = [];
    if (!st.petLevels || typeof st.petLevels !== 'object') st.petLevels = {};
    if (typeof st.equippedPet !== 'string') {
      st.equippedPet = st.vipActive && st.dragonEquipped ? 'vip_dragon' : '';
    }
    if (!st.bossQuizCleared || typeof st.bossQuizCleared !== 'object') st.bossQuizCleared = {};
    if (!Array.isArray(st.chaptersClaimed)) st.chaptersClaimed = [];
    if (!Array.isArray(st.achievementsClaimed)) st.achievementsClaimed = [];
    if (!Array.isArray(st.dynamicReviewQuestions)) st.dynamicReviewQuestions = [];
    if (!st.selectedStartChapter || st.selectedStartChapter < 1) st.selectedStartChapter = 1;
    if (!st.difficultyMode) st.difficultyMode = 'auto';
    if (typeof st.examMode !== 'boolean') st.examMode = Boolean(window.P2_EXAM_PACK);
    if (!st.statsBySubject || typeof st.statsBySubject !== 'object') st.statsBySubject = {};
    ['chinese', 'english', 'math', 'gs', 'humanities', 'science'].forEach((k) => {
      if (!st.statsBySubject[k] || typeof st.statsBySubject[k] !== 'object') {
        st.statsBySubject[k] = { right: 0, total: 0 };
      }
    });
    if (typeof st.totalAnsweredRight !== 'number') {
      const sum = Object.values(st.statsBySubject || {}).reduce((acc, s) => acc + ((s && s.right) || 0), 0);
      st.totalAnsweredRight = sum;
    }
    if (typeof st.maxQuizStreak !== 'number') st.maxQuizStreak = st.streak || 0;
    if (typeof st.aegisEquipped !== 'boolean') st.aegisEquipped = true;
    if (!st.simplifiedV2Migrated) {
      let refund = (st.ownedGear || []).length * 140;
      refund += Object.values(st.gearLevels || {}).reduce((s, lv) => s + Math.max(0, (lv || 1) - 1) * 90, 0);
      refund += Object.values(st.petLevels || {}).reduce((s, lv) => s + Math.max(0, (lv || 1) - 1) * 110, 0);
      if (refund > 0) st.coins = (st.coins || 0) + refund;
      st.simplifiedV2Migrated = true;
    }
    return st;
  }

  function isStateUntouched(st, slotCode) {
    if (!st || typeof st !== 'object') return true;
    const customNamed = Boolean(st.playerName && st.playerName.trim() && !/^\d{2}號勇者$/.test(st.playerName.trim()));
    const baseLv = slotCode ? getSlotPresetLevel(slotCode) : 1;
    return (
      !customNamed &&
      Number(st.totalAnsweredRight || 0) === 0 &&
      Number(st.bestMeters || 0) === 0 &&
      (!Array.isArray(st.masteredIds) || st.masteredIds.length === 0) &&
      Number(st.level || 1) <= baseLv &&
      Number(st.exp || 0) === 0
    );
  }

  function mergeProfileStates(localSt, remoteSt, slotCode) {
    if (!remoteSt || typeof remoteSt !== 'object') return localSt;
    if (!localSt || typeof localSt !== 'object') return Object.assign(defaultState(), remoteSt);

    const preserveLocalTransient = (dst) => {
      if (localSt && typeof localSt === 'object') {
        if (localSt.pendingMakeupQuestion && !dst.pendingMakeupQuestion) {
          dst.pendingMakeupQuestion = localSt.pendingMakeupQuestion;
        }
        if (Number(localSt.restUntil || 0) > Number(dst.restUntil || 0)) {
          dst.restUntil = localSt.restUntil;
        }
        if (Number(localSt.sortieCharge || 0) > Number(dst.sortieCharge || 0)) {
          dst.sortieCharge = localSt.sortieCharge;
        }
        if (Array.isArray(localSt.sortieSubjects) && localSt.sortieSubjects.length && (!Array.isArray(dst.sortieSubjects) || !dst.sortieSubjects.length)) {
          dst.sortieSubjects = localSt.sortieSubjects.slice();
        }
        if (Array.isArray(localSt.customQuestions) && localSt.customQuestions.length && (!Array.isArray(dst.customQuestions) || !dst.customQuestions.length)) {
          dst.customQuestions = localSt.customQuestions.slice();
        }
        if (Array.isArray(localSt.dynamicReviewQuestions) && localSt.dynamicReviewQuestions.length && (!Array.isArray(dst.dynamicReviewQuestions) || !dst.dynamicReviewQuestions.length)) {
          dst.dynamicReviewQuestions = localSt.dynamicReviewQuestions.slice();
        }
      }
      return dst;
    };

    const rLoc = Number(localSt.resetEpoch || 0);
    const rRem = Number(remoteSt.resetEpoch || 0);
    if (rRem > rLoc) return migrateState(Object.assign(defaultState(), remoteSt));
    if (rLoc > rRem) return localSt;

    const maxLv = Math.max(Number(localSt.level || 1), Number(remoteSt.level || 1));
    const seeded = Boolean(localSt.slot25Lv30Seeded || remoteSt.slot25Lv30Seeded);
    const locEmpty = isStateUntouched(localSt, slotCode);
    const remEmpty = isStateUntouched(remoteSt, slotCode);
    if (locEmpty && !remEmpty) {
      const next = migrateState(preserveLocalTransient(Object.assign(defaultState(), remoteSt)));
      next.level = Math.max(Number(next.level || 1), maxLv);
      if (seeded) next.slot25Lv30Seeded = true;
      return next;
    }
    if (remEmpty && !locEmpty) {
      localSt.level = Math.max(Number(localSt.level || 1), maxLv);
      if (seeded) localSt.slot25Lv30Seeded = true;
      return localSt;
    }

    const progressTuple = (st) => [
      Number(st.level || 1),
      Number(st.exp || 0),
      Number(st.totalAnsweredRight || 0),
      Array.isArray(st.masteredIds) ? st.masteredIds.length : 0,
      Number(st.bestMeters || 0),
      Number(st.coins || 0),
      Number(st.updatedAt || 0)
    ];
    const cmpProgress = (a, b) => {
      const ta = progressTuple(a);
      const tb = progressTuple(b);
      for (let i = 0; i < ta.length; i += 1) {
        if (ta[i] !== tb[i]) return ta[i] - tb[i];
      }
      return 0;
    };

    const base = cmpProgress(remoteSt, localSt) >= 0 ? remoteSt : localSt;
    const other = base === remoteSt ? localSt : remoteSt;
    const merged = Object.assign(defaultState(), JSON.parse(JSON.stringify(base)));

    const lvA = Number(base.level || 1);
    const lvB = Number(other.level || 1);
    if (lvB > lvA || (lvB === lvA && Number(other.exp || 0) > Number(base.exp || 0))) {
      merged.level = lvB;
      merged.exp = Number(other.exp || 0);
    }
    merged.coins = Math.max(Number(base.coins || 0), Number(other.coins || 0));
    merged.bestMeters = Math.max(Number(base.bestMeters || 0), Number(other.bestMeters || 0));
    merged.maxQuizStreak = Math.max(Number(base.maxQuizStreak || 0), Number(other.maxQuizStreak || 0));
    merged.totalAnsweredRight = Math.max(Number(base.totalAnsweredRight || 0), Number(other.totalAnsweredRight || 0));
    merged.studyStreak = Math.max(Number(base.studyStreak || 1), Number(other.studyStreak || 1));
    merged.selectedStartChapter = Math.max(Number(base.selectedStartChapter || 1), Number(other.selectedStartChapter || 1));
    merged.updatedAt = Math.max(Number(base.updatedAt || 0), Number(other.updatedAt || 0));

    const uniq = (a, b) => Array.from(new Set([].concat(Array.isArray(a) ? a : [], Array.isArray(b) ? b : []).filter(Boolean)));
    merged.masteredIds = uniq(base.masteredIds, other.masteredIds);
    merged.ownedRoles = uniq(base.ownedRoles, other.ownedRoles);
    merged.ownedPets = uniq(base.ownedPets, other.ownedPets);
    merged.chaptersClaimed = uniq(base.chaptersClaimed, other.chaptersClaimed);
    merged.achievementsClaimed = uniq(base.achievementsClaimed, other.achievementsClaimed);
    merged.bestiaryClaimed = uniq(base.bestiaryClaimed, other.bestiaryClaimed);
    merged.bossQuizCleared = Object.assign({}, other.bossQuizCleared || {}, base.bossQuizCleared || {});
    if (other.petLevels && typeof other.petLevels === 'object') {
      merged.petLevels = Object.assign({}, merged.petLevels || {});
      Object.keys(other.petLevels).forEach((k) => {
        merged.petLevels[k] = Math.max(Number(merged.petLevels[k] || 1), Number(other.petLevels[k] || 1));
      });
    }
    if (other.bestiaryKills && typeof other.bestiaryKills === 'object') {
      merged.bestiaryKills = Object.assign({}, merged.bestiaryKills || {});
      Object.keys(other.bestiaryKills).forEach((k) => {
        merged.bestiaryKills[k] = Math.max(Number(merged.bestiaryKills[k] || 0), Number(other.bestiaryKills[k] || 0));
      });
    }

    if (other.statsBySubject && typeof other.statsBySubject === 'object') {
      merged.statsBySubject = merged.statsBySubject || {};
      ['chinese', 'english', 'math', 'gs', 'humanities', 'science'].forEach((k) => {
        const sA = merged.statsBySubject[k] || { right: 0, total: 0 };
        const sB = other.statsBySubject[k] || { right: 0, total: 0 };
        const maxR = Math.max(Number(sA.right || 0), Number(sB.right || 0));
        const maxT = Math.max(Number(sA.total || 0), Number(sB.total || 0), maxR);
        merged.statsBySubject[k] = { right: maxR, total: maxT };
      });
    }
    if (other.vipActive && !merged.vipActive) {
      merged.vipActive = true;
      merged.vipPlanLabel = other.vipPlanLabel || merged.vipPlanLabel || '';
      merged.vipExpiresAt = other.vipExpiresAt || merged.vipExpiresAt || null;
    }
    // Keep custom name; if both have custom names, prefer the newer rename
    const cleanCustomName = (st) => {
      const n = String((st && st.playerName) || '').trim();
      return n && !/^\d{2}號勇者$/.test(n) ? n : '';
    };
    const nameBase = cleanCustomName(base);
    const nameOther = cleanCustomName(other);
    if (nameBase && nameOther) {
      merged.playerName = Number(other.updatedAt || 0) > Number(base.updatedAt || 0) ? nameOther : nameBase;
    } else {
      merged.playerName = nameBase || nameOther || '';
    }
    if (seeded) merged.slot25Lv30Seeded = true;
    preserveLocalTransient(merged);
    migrateState(merged);
    syncDailyRollover(merged);
    return merged;
  }

  function packStateForCloud(st) {
    if (!st || typeof st !== 'object') return {};
    return {
      playerName: String(st.playerName || '').trim().slice(0, 12),
      level: Number(st.level || 1),
      exp: Number(st.exp || 0),
      coins: Number(st.coins || 0),
      bestMeters: Number(st.bestMeters || 0),
      streak: Number(st.streak || 0),
      maxQuizStreak: Number(st.maxQuizStreak || 0),
      totalAnsweredRight: Number(st.totalAnsweredRight || 0),
      studyStreak: Number(st.studyStreak || 1),
      lastStudyDate: String(st.lastStudyDate || ''),
      selectedRole: String(st.selectedRole || 'knight'),
      ownedRoles: Array.isArray(st.ownedRoles) ? st.ownedRoles : ['knight'],
      equippedPet: String(st.equippedPet || ''),
      ownedPets: Array.isArray(st.ownedPets) ? st.ownedPets : [],
      petLevels: st.petLevels && typeof st.petLevels === 'object' ? st.petLevels : {},
      selectedStartChapter: Number(st.selectedStartChapter || 1),
      chaptersClaimed: Array.isArray(st.chaptersClaimed) ? st.chaptersClaimed : [],
      bossQuizCleared: st.bossQuizCleared && typeof st.bossQuizCleared === 'object' ? st.bossQuizCleared : {},
      achievementsClaimed: Array.isArray(st.achievementsClaimed) ? st.achievementsClaimed : [],
      bestiaryKills: st.bestiaryKills && typeof st.bestiaryKills === 'object' ? st.bestiaryKills : {},
      bestiaryClaimed: Array.isArray(st.bestiaryClaimed) ? st.bestiaryClaimed : [],
      statsBySubject: st.statsBySubject && typeof st.statsBySubject === 'object' ? st.statsBySubject : {},
      masteredIds: Array.isArray(st.masteredIds) ? st.masteredIds : [],
      wrongIds: Array.isArray(st.wrongIds) ? st.wrongIds.slice(0, 60) : [],
      examMode: Boolean(st.examMode),
      difficultyMode: String(st.difficultyMode || 'auto'),
      vipActive: Boolean(st.vipActive),
      vipPlanLabel: String(st.vipPlanLabel || ''),
      vipExpiresAt: st.vipExpiresAt || null,
      slot25Lv30Seeded: Boolean(st.slot25Lv30Seeded),
      updatedAt: Number(st.updatedAt || Date.now()),
      resetEpoch: Number(st.resetEpoch || 0)
    };
  }

  function isMergedAheadOfRemote(merged, remote) {
    if (!remote || typeof remote !== 'object') return true;
    if (Number(merged.resetEpoch || 0) > Number(remote.resetEpoch || 0)) return true;
    if (Number(merged.level || 1) > Number(remote.level || 1)) return true;
    if (Number(merged.level || 1) === Number(remote.level || 1) && Number(merged.exp || 0) > Number(remote.exp || 0)) return true;
    if (Number(merged.coins || 0) > Number(remote.coins || 0)) return true;
    if (Number(merged.totalAnsweredRight || 0) > Number(remote.totalAnsweredRight || 0)) return true;
    if (Number(merged.bestMeters || 0) > Number(remote.bestMeters || 0)) return true;
    if ((Array.isArray(merged.masteredIds) ? merged.masteredIds.length : 0) > (Array.isArray(remote.masteredIds) ? remote.masteredIds.length : 0)) return true;
    if ((Array.isArray(merged.ownedRoles) ? merged.ownedRoles.length : 0) > (Array.isArray(remote.ownedRoles) ? remote.ownedRoles.length : 0)) return true;
    if ((Array.isArray(merged.ownedPets) ? merged.ownedPets.length : 0) > (Array.isArray(remote.ownedPets) ? remote.ownedPets.length : 0)) return true;
    if ((Array.isArray(merged.chaptersClaimed) ? merged.chaptersClaimed.length : 0) > (Array.isArray(remote.chaptersClaimed) ? remote.chaptersClaimed.length : 0)) return true;
    if ((Array.isArray(merged.achievementsClaimed) ? merged.achievementsClaimed.length : 0) > (Array.isArray(remote.achievementsClaimed) ? remote.achievementsClaimed.length : 0)) return true;
    if (Boolean(merged.vipActive) && !Boolean(remote.vipActive)) return true;
    const mName = String(merged.playerName || '').trim();
    const rName = String(remote.playerName || '').trim();
    if (mName && mName !== rName && Number(merged.updatedAt || 0) > Number(remote.updatedAt || 0)) return true;
    return false;
  }

  function getCloudSyncUrl() {
    try {
      const saved = String(localStorage.getItem(CLOUD_URL_KEY) || '').trim();
      if (saved && /^https?:\/\//i.test(saved)) return saved;
    } catch (_) {}
    return String(DEFAULT_CLOUD_SYNC_URL || '').trim();
  }

  // Bootstrap ?sync=<GAS_URL> and ?slot=01..25 from URL if provided
  let urlPickedSlot = '';
  (function bootstrapUrlParams() {
    try {
      const sp = new URLSearchParams(window.location.search);
      const syncParam = (sp.get('sync') || '').trim();
      let dirty = false;
      if (syncParam && (/^https:\/\//i.test(syncParam) || /^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?\//i.test(syncParam))) {
        localStorage.setItem(CLOUD_URL_KEY, syncParam);
        sp.delete('sync');
        dirty = true;
      }
      const slotParam = normalizeSlotCode(sp.get('slot') || sp.get('acc') || '');
      if (slotParam) {
        urlPickedSlot = slotParam;
        localStorage.setItem(ACTIVE_SLOT_KEY, slotParam);
        sp.delete('slot');
        sp.delete('acc');
        dirty = true;
      }
      if (dirty && window.history && typeof window.history.replaceState === 'function') {
        const qs = sp.toString();
        const nextUrl = window.location.pathname + (qs ? `?${qs}` : '') + window.location.hash;
        window.history.replaceState(null, '', nextUrl);
      }
    } catch (_) {}
  })();

  let storedInitialSlot = '';
  try {
    storedInitialSlot = normalizeSlotCode(localStorage.getItem(ACTIVE_SLOT_KEY) || '');
  } catch (_) {}
  let hasPickedSlotOnce = Boolean(urlPickedSlot || storedInitialSlot);
  let activeSlot = urlPickedSlot || storedInitialSlot || '01';
  const inMemorySlotStore = {};
  let cloudSlotSummaries = {};
  let cloudSaveTimer = null;
  let cloudSyncBusy = false;
  let lastCloudPullAt = 0;

  function readRawSlotJson(code) {
    try {
      const raw = localStorage.getItem(SLOT_KEY_PREFIX + code);
      if (raw) return raw;
    } catch (_) {}
    if (inMemorySlotStore[code]) return inMemorySlotStore[code];
    if (!hasPickedSlotOnce && code === '01') {
      try {
        const legacy = localStorage.getItem(SAVE_KEY);
        if (legacy) return legacy;
      } catch (_) {}
    }
    return '';
  }

  function loadSlotState(slotCode) {
    const code = normalizeSlotCode(slotCode) || '01';
    try {
      const raw = readRawSlotJson(code);
      const st = raw ? Object.assign(defaultState(), JSON.parse(raw)) : defaultState();
      migrateState(st);
      const presetApplied = applySlotPreset(code, st);
      syncDailyRollover(st);
      if (!st.vipActive) {
        const shared = readSharedVipForP2();
        if (shared) {
          st.vipActive = true;
          st.vipPlanLabel = shared.vipPlanLabel || '雙版通用通行證';
          st.vipExpiresAt = shared.vipExpiresAt || null;
        }
      }
      if (presetApplied) {
        const ser = JSON.stringify(st);
        inMemorySlotStore[code] = ser;
        try {
          localStorage.setItem(SLOT_KEY_PREFIX + code, ser);
        } catch (_) {}
      }
      return st;
    } catch (_) {
      const fallback = defaultState();
      applySlotPreset(code, fallback);
      return fallback;
    }
  }

  let scheduleCloudSaveFn = null;

  function saveState(opts) {
    state.updatedAt = Date.now();
    const serialized = JSON.stringify(state);
    inMemorySlotStore[activeSlot] = serialized;
    try {
      localStorage.setItem(SLOT_KEY_PREFIX + activeSlot, serialized);
      if (!hasPickedSlotOnce && activeSlot === '01') {
        localStorage.setItem(SAVE_KEY, serialized);
      }
    } catch (_) {}
    if (typeof scheduleCloudSaveFn === 'function' && !(opts && opts.skipCloud)) {
      scheduleCloudSaveFn(Boolean(opts && opts.immediateCloud), Boolean(opts && opts.isReset));
    }
  }

  let state = loadSlotState(activeSlot);
  let activeSubject = 'all';
  let currentQuestion = null;
  let pendingRetryQuestion = null;
  let isRetryMode = false;
  let quizLocked = false;
  let sortieTimer = null;
  let toastTimer = null;
  let restTimerId = null;
  let nextAfterMissTimer = null;
  let recentQuestionIds = [];
  let parentUnlocked = false;
  let parentGatePair = [12, 3];
  let currentRunWasPenalty = false;
  let activeRoleTab = 'heroes';
  let activeBestiaryTab = 'monsters';
  let bqState = {
    active: false,
    chapter: null,
    bossHp: 4,
    bossMaxHp: 4,
    heroHearts: 3,
    timerId: null,
    timeLeft: 35,
    maxTime: 35,
    locked: false,
    question: null,
    usedIds: [],
    subjectQueue: ['chinese', 'english', 'math', 'gs'],
    clearedSubjects: []
  };

  const el = {
    brandTitleH1: document.getElementById('brand-title-h1'),
    heroAvatarBox: document.getElementById('hero-avatar-box'),
    btnEditName: document.getElementById('btn-edit-name'),
    playerSlotBadge: document.getElementById('player-slot-badge'),
    playerNameText: document.getElementById('player-name-text'),
    slotSyncDot: document.getElementById('slot-sync-dot'),
    heroLevelBadge: document.getElementById('hero-level-badge'),
    heroTitleText: document.getElementById('hero-title-text'),
    dailyStreakBadge: document.getElementById('daily-streak-badge'),
    vipStatusBadge: document.getElementById('vip-status-badge'),
    statMaxHp: document.getElementById('stat-max-hp'),
    statAtk: document.getElementById('stat-atk'),
    statBestMeters: document.getElementById('stat-best-meters'),
    statCoins: document.getElementById('stat-coins'),
    expText: document.getElementById('exp-text'),
    expBar: document.getElementById('exp-bar'),
    sortieBuffIcons: document.getElementById('sortie-buff-icons'),
    p2ChargeText: document.getElementById('p2-charge-text'),
    p2ChargeBar: document.getElementById('p2-charge-bar'),
    heroWeaponTier: document.getElementById('hero-weapon-tier'),

    chapterBanner: document.getElementById('chapter-banner'),
    chapterBannerTitle: document.getElementById('chapter-banner-title'),
    chapterStartPill: document.getElementById('chapter-start-pill'),
    chapterProgAns: document.getElementById('chapter-prog-ans'),
    chapterProgMeters: document.getElementById('chapter-prog-meters'),
    chapterProgBoss: document.getElementById('chapter-prog-boss'),
    examStarboard: document.getElementById('exam-starboard'),
    examStarGrid: document.getElementById('exam-star-grid'),
    examStarMeters: document.getElementById('exam-star-meters'),
    examStarBoss: document.getElementById('exam-star-boss'),
    examStarTrophy: document.getElementById('exam-star-trophy'),
    btnBossQuiz: document.getElementById('btn-boss-quiz'),
    p2BossBtnLabel: document.getElementById('p2-boss-btn-label'),
    bossReadyDot: document.getElementById('boss-ready-dot'),
    btnOpenMap: document.getElementById('btn-open-map'),

    btnOpenShowoff: document.getElementById('btn-open-showoff'),
    btnFullscreen: document.getElementById('btn-fullscreen'),
    btnOpenMore: document.getElementById('btn-open-more'),
    btnVoluntaryRun: document.getElementById('btn-voluntary-run'),
    p2SortieLabel: document.getElementById('p2-sortie-label'),
    sortieReadyDot: document.getElementById('sortie-ready-dot'),
    btnRoleReset: document.getElementById('btn-role-reset'),
    btnOpenReset: document.getElementById('btn-open-reset'),
    resetModal: document.getElementById('reset-modal'),
    btnCloseReset: document.getElementById('btn-close-reset'),
    resetGatePrompt: document.getElementById('reset-gate-prompt'),
    resetGateInput: document.getElementById('reset-gate-input'),
    btnConfirmReset: document.getElementById('btn-confirm-reset'),
    resetGateError: document.getElementById('reset-gate-error'),
    btnOpenRoles: document.getElementById('btn-open-roles'),
    btnOpenBestiary: document.getElementById('btn-open-bestiary'),
    bestiaryDot: document.getElementById('bestiary-dot'),
    btnOpenParent: document.getElementById('btn-open-parent'),
    btnMute: document.getElementById('btn-mute'),

    moreModal: document.getElementById('more-modal'),
    btnCloseMore: document.getElementById('btn-close-more'),
    btnMoreExamMode: document.getElementById('btn-more-exam-mode'),
    btnMoreSwitchSlot: document.getElementById('btn-more-switch-slot'),
    btnMoreFullscreen: document.getElementById('btn-more-fullscreen'),
    btnMoreRename: document.getElementById('btn-more-rename'),
    showoffModal: document.getElementById('showoff-modal'),
    btnCloseShowoff: document.getElementById('btn-close-showoff'),
    playerNameInput: document.getElementById('player-name-input'),
    btnSaveName: document.getElementById('btn-save-name'),
    showoffCanvas: document.getElementById('showoff-canvas'),
    btnDownloadShowoff: document.getElementById('btn-download-showoff'),
    btnShareShowoff: document.getElementById('btn-share-showoff'),

    quizScreen: document.getElementById('quiz-screen'),
    runnerScreen: document.getElementById('runner-screen'),
    examModeBar: document.getElementById('exam-mode-bar'),
    examModeLabel: document.getElementById('exam-mode-label'),
    btnToggleExamMode: document.getElementById('btn-toggle-exam-mode'),
    subjectStripWrap: document.getElementById('subject-strip-wrap'),
    subjectStrip: document.getElementById('subject-strip'),
    subjectStripCue: document.getElementById('subject-strip-cue'),
    subjectTabs: Array.from(document.querySelectorAll('.subject-tab')),
    subjectGsTab: document.getElementById('subject-filter-gs'),
    subjectHumanitiesTab: document.getElementById('subject-filter-humanities'),
    subjectScienceTab: document.getElementById('subject-filter-science'),
    subjectWeaknessTab: document.getElementById('subject-filter-weakness'),
    weaknessCountPill: document.getElementById('weakness-count-pill'),
    weaknessModeBanner: document.getElementById('weakness-mode-banner'),
    subjectCustomTab: document.getElementById('subject-filter-custom'),
    btnInlineMap: document.getElementById('btn-inline-map'),
    inlineMapLabel: document.getElementById('inline-map-label'),
    bankCountPill: document.getElementById('bank-count-pill'),
    questionCountBadge: document.getElementById('question-count-badge'),
    questionStarsTag: document.getElementById('question-stars-tag'),
    memoryReviewPill: document.getElementById('memory-review-pill'),
    btnDifficultyMode: document.getElementById('btn-difficulty-mode'),
    retryBanner: document.getElementById('retry-banner'),
    restCooldownBox: document.getElementById('rest-cooldown-box'),
    restTimerSec: document.getElementById('rest-timer-sec'),
    restTimerBar: document.getElementById('rest-timer-bar'),
    hintBox: document.getElementById('hint-box'),
    hintText: document.getElementById('hint-text'),
    btnSpeakHint: document.getElementById('btn-speak-hint'),
    questionTopicTag: document.getElementById('question-topic-tag'),
    streakPill: document.getElementById('streak-pill'),
    btnSpeakQuestion: document.getElementById('btn-speak-question'),
    passageBox: document.getElementById('passage-box'),
    passageTitle: document.getElementById('passage-title'),
    passageBody: document.getElementById('passage-body'),
    btnTitleExpandPassage: document.getElementById('btn-title-expand-passage'),
    btnSpeakPassage: document.getElementById('btn-speak-passage'),
    btnExpandPassage: document.getElementById('btn-expand-passage'),
    questionText: document.getElementById('question-text'),
    optionsGrid: document.getElementById('options-grid'),
    optionBtns: [0, 1, 2, 3].map((i) => document.getElementById(`option-btn-${i}`)),
    orderPuzzleBox: document.getElementById('order-puzzle-box'),
    orderAnswerZone: document.getElementById('order-answer-zone'),
    orderChipBank: document.getElementById('order-chip-bank'),
    btnOrderClear: document.getElementById('btn-order-clear'),
    btnOrderSubmit: document.getElementById('btn-order-submit'),
    quizFeedback: document.getElementById('quiz-feedback'),

    hudBiomePill: document.getElementById('hud-biome-pill'),
    hudBuffsPill: document.getElementById('hud-buffs-pill'),
    hudMeters: document.getElementById('hud-meters'),
    hudBest: document.getElementById('hud-best'),
    hudHpText: document.getElementById('hud-hp-text'),
    hudHpBar: document.getElementById('hud-hp-bar'),
    hudKills: document.getElementById('hud-kills'),
    hudBosses: document.getElementById('hud-bosses'),
    hudCoins: document.getElementById('hud-coins'),
    runnerCanvas: document.getElementById('runner-canvas'),
    vbtnJump: document.getElementById('vbtn-jump'),
    vbtnSkill: document.getElementById('vbtn-skill'),
    vbtnSkillPct: document.getElementById('vbtn-skill-pct'),
    vbtnAttack: document.getElementById('vbtn-attack'),

    runSummaryModal: document.getElementById('run-summary-modal'),
    summaryRecordBadge: document.getElementById('summary-record-badge'),
    summaryLead: document.getElementById('summary-lead'),
    summaryMeters: document.getElementById('summary-meters'),
    summaryKills: document.getElementById('summary-kills'),
    summaryBosses: document.getElementById('summary-bosses'),
    summaryCoins: document.getElementById('summary-coins'),
    summaryPowerTip: document.getElementById('summary-power-tip'),
    btnReturnRetry: document.getElementById('btn-return-retry'),

    bestiaryModal: document.getElementById('bestiary-modal'),
    btnCloseBestiary: document.getElementById('btn-close-bestiary'),
    bestiaryTabMonsters: document.getElementById('bestiary-tab-monsters'),
    bestiaryTabAch: document.getElementById('bestiary-tab-ach'),
    bestiaryGrid: document.getElementById('bestiary-grid'),

    roleModal: document.getElementById('role-modal'),
    btnCloseRole: document.getElementById('btn-close-role'),
    roleTabHeroes: document.getElementById('role-tab-heroes'),
    roleTabPets: document.getElementById('role-tab-pets'),
    roleCoinsDisplay: document.getElementById('role-coins-display'),
    roleCardsGrid: document.getElementById('role-cards-grid'),

    mapModal: document.getElementById('map-modal'),
    btnCloseMap: document.getElementById('btn-close-map'),
    mapChaptersList: document.getElementById('map-chapters-list'),

    bossQuizModal: document.getElementById('boss-quiz-modal'),
    btnCloseBossQuiz: document.getElementById('btn-close-boss-quiz'),
    bqConfettiCanvas: document.getElementById('bq-confetti-canvas'),
    bqBattleStage: document.getElementById('bq-battle-stage'),
    bqFxBeam: document.getElementById('bq-fx-beam'),
    bqFxFloater: document.getElementById('bq-fx-floater'),
    bqHeroFighter: document.getElementById('bq-hero-fighter'),
    bqBossFighter: document.getElementById('bq-boss-fighter'),
    bqTitle: document.getElementById('bq-title'),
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
    bqPassageBox: document.getElementById('bq-passage-box'),
    bqPassageTitle: document.getElementById('bq-passage-title'),
    bqPassageBody: document.getElementById('bq-passage-body'),
    btnBqTitleExpandPassage: document.getElementById('btn-bq-title-expand-passage'),
    btnBqSpeakPassage: document.getElementById('btn-bq-speak-passage'),
    btnBqExpandPassage: document.getElementById('btn-bq-expand-passage'),
    bqQuestionText: document.getElementById('bq-question-text'),
    bqOpts: [0, 1, 2, 3].map((i) => document.getElementById(`bq-opt-${i}`)),
    bqFeedback: document.getElementById('bq-feedback'),

    chestQuizModal: document.getElementById('chest-quiz-modal'),
    chestQuizTitle: document.getElementById('chest-quiz-title'),
    chestTimerText: document.getElementById('chest-timer-text'),
    chestTimerBar: document.getElementById('chest-timer-bar'),
    chestQuestionTopic: document.getElementById('chest-question-topic'),
    chestQuestionText: document.getElementById('chest-question-text'),
    chestOpts: [0, 1, 2, 3].map((i) => document.getElementById(`chest-opt-${i}`)),
    chestFeedback: document.getElementById('chest-feedback'),

    passageModal: document.getElementById('passage-modal'),
    passageModalTitle: document.getElementById('passage-modal-title'),
    passageModalBody: document.getElementById('passage-modal-body'),
    passageModalQPreview: document.getElementById('passage-modal-q-preview'),
    btnModalSpeakPassage: document.getElementById('btn-modal-speak-passage'),
    btnClosePassage: document.getElementById('btn-close-passage'),
    btnDonePassage: document.getElementById('btn-done-passage'),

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
    cloudSyncUrlInput: document.getElementById('cloud-sync-url-input'),
    btnSaveCloudUrl: document.getElementById('btn-save-cloud-url'),
    btnCopyClassSyncLink: document.getElementById('btn-copy-class-sync-link'),
    btnCopyGasCode: document.getElementById('btn-copy-gas-code'),
    cloudSyncSetupStatus: document.getElementById('cloud-sync-setup-status'),
    parentAccuracyHeading: document.getElementById('parent-accuracy-heading'),
    examCoverageSummary: document.getElementById('exam-coverage-summary'),
    accuracyBars: document.getElementById('accuracy-bars'),
    weaknessList: document.getElementById('weakness-list'),
    customSubjectSelect: document.getElementById('custom-subject'),
    customQForm: document.getElementById('custom-q-form'),
    customQList: document.getElementById('custom-q-list'),
    btnResetSave: document.getElementById('btn-reset-save'),

    profileSlotModal: document.getElementById('profile-slot-modal'),
    btnCloseProfileSlot: document.getElementById('btn-close-profile-slot'),
    slotCloudStatus: document.getElementById('slot-cloud-status'),
    btnSlotSyncNow: document.getElementById('btn-slot-sync-now'),
    slotCurrentBadge: document.getElementById('slot-current-badge'),
    slotQuickNameInput: document.getElementById('slot-quick-name-input'),
    btnSlotQuickRename: document.getElementById('btn-slot-quick-rename'),
    btnSlotOpenShowoff: document.getElementById('btn-slot-open-showoff'),
    legacyImportBox: document.getElementById('legacy-import-box'),
    btnImportLegacySave: document.getElementById('btn-import-legacy-save'),
    profileSlotsGrid: document.getElementById('profile-slots-grid'),

    levelupToast: document.getElementById('levelup-toast')
  };

  function expNeeded(level) {
    return Math.round(55 + (level - 1) * 30 + Math.pow(level - 1, 1.45) * 7);
  }

  function addExpAndCheckLevelUp(amount) {
    state.exp += amount;
    let leveledUp = false;
    while (state.exp >= expNeeded(state.level)) {
      state.exp -= expNeeded(state.level);
      state.level += 1;
      leveledUp = true;
    }
    return leveledUp;
  }

  function getActiveRole() {
    const found = HERO_ROLES.find((r) => r.id === state.selectedRole);
    if (!found) return HERO_ROLES[0];
    if (found.vipOnly && !state.vipActive) return HERO_ROLES[0];
    return found;
  }

  function getAutoPetLevel() {
    return Math.min(10, Math.max(4, Math.floor((state.level || 1) / 2) + 3));
  }

  function getActivePet() {
    const pid = state.equippedPet;
    const autoLv = getAutoPetLevel();
    if (pid) {
      const pet = PET_DEFS.find((p) => p.id === pid);
      if (pet) {
        if (pet.vipOnly && state.vipActive) {
          return { pet, level: autoLv };
        }
        if (!pet.vipOnly && state.ownedPets.includes(pet.id)) {
          return { pet, level: autoLv };
        }
      }
    }
    if (state.vipActive && state.dragonEquipped && state.equippedPet === '') {
      return { pet: PET_DEFS[2], level: autoLv };
    }
    return null;
  }

  function getGearBonuses() {
    const role = getActiveRole();
    const lv = Math.max(1, state.level || 1);
    const hpBonus = (role.hpBonus || 0) + (lv - 1) * 15 + (state.vipActive ? 35 : 0);
    const atkBonus = (role.atkBonus || 0) + (lv - 1) * 4 + (state.vipActive ? 10 : 0);
    const speedBonus = (role.speedBonus || 0) + Math.min(45, (lv - 1) * 3);
    const coinsPct = state.vipActive ? 15 : 0;
    return { hpBonus, atkBonus, speedBonus, coinsPct };
  }

  function getHeroStats() {
    const gear = getGearBonuses();
    const maxHp = 100 + (state.level - 1) * 30 + gear.hpBonus;
    const atk = 12 + (state.level - 1) * 7 + gear.atkBonus;
    return { maxHp, atk, gear };
  }

  function getHeroTitle(lv) {
    if (lv >= 45) return '小二至尊勇者王';
    if (lv >= 38) return '時空超越者';
    if (lv >= 30) return '聖光戰神';
    if (lv >= 24) return '星夜大魔導';
    if (lv >= 18) return '傳說龍騎士';
    if (lv >= 13) return '黃金守護者';
    if (lv >= 9) return '寒冰破陣師';
    if (lv >= 5) return '烈焰劍聖';
    if (lv >= 3) return '劍氣騎士';
    return '見習勇者';
  }

  function getWeaponTierLabel(lv) {
    const role = getActiveRole();
    const petInfo = getActivePet();
    const petText = petInfo ? ` · ${petInfo.pet.name}` : '';
    if (state.vipActive) return `${role.skill} · ⚡ 雷霆貫穿波${petText}`;
    if (role.id !== 'knight') return `${role.skill}${petText}`;
    if (lv >= 6) return `劍技：⚡ 金色雷霆貫穿波${petText}`;
    if (lv >= 4) return `劍技：🔥 烈焰雙重劍氣${petText}`;
    if (lv >= 2) return `劍技：🌊 新月遠程劍氣波${petText}`;
    return `劍技：基礎近戰斬擊（Lv.2 解鎖劍氣波！）${petText}`;
  }

  // ==================== Campaign Chapters (4/5-Subject Anti-Bias Balance) ====================
  const CORE_SUBJECTS = ['chinese', 'english', 'math', 'gs'];
  const EXAM_CORE_SUBJECTS = ['chinese', 'english', 'math', 'humanities', 'science'];
  const SHORT_SUBJ_NAMES = { chinese: '中', english: '英', math: '數', gs: '常', humanities: '人', science: '科' };
  const FULL_SUBJ_NAMES = { chinese: '中文', english: '英文', math: '數學', gs: '常識', humanities: '人文', science: '科學' };

  function isExamModeActive() {
    return Boolean(window.P2_EXAM_PACK && Array.isArray(window.P2_EXAM_PACK.questions) && state.examMode);
  }

  function getActiveCoreSubjects() {
    return isExamModeActive() ? EXAM_CORE_SUBJECTS : CORE_SUBJECTS;
  }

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

  function getChapterSubjectProgress(ch) {
    const activeSubjects = getActiveCoreSubjects();
    const perTarget = (ch && ch.perSubjectTarget) || Math.max(1, Math.ceil(((ch && ch.targetAnswers) || 8) / 4));
    const counts = {};
    const missing = [];
    let cappedSum = 0;
    activeSubjects.forEach((s) => {
      const right = ((state.statsBySubject && state.statsBySubject[s] && state.statsBySubject[s].right) || 0);
      counts[s] = right;
      cappedSum += Math.min(perTarget, right);
      if (right < perTarget) {
        missing.push(`${FULL_SUBJ_NAMES[s]}欠 ${perTarget - right} 題`);
      }
    });
    return {
      subjects: activeSubjects,
      subjectCountLabel: activeSubjects.length === 5 ? '五科' : '四科',
      perTarget,
      counts,
      cappedSum,
      totalTarget: perTarget * activeSubjects.length,
      allOk: missing.length === 0,
      missingText: missing.join('、')
    };
  }

  function formatChapterAnsPill(ch, prog) {
    if (prog.allOk) return `📝 ${prog.subjectCountLabel}達標 ✅`;
    const parts = prog.subjects.map((s) => `${SHORT_SUBJ_NAMES[s]}${Math.min(prog.perTarget, prog.counts[s])}`).join('·');
    return `📝 ${parts}（目標各${prog.perTarget}）`;
  }

  function isChapterCleared(ch) {
    const prog = getChapterSubjectProgress(ch);
    const bossDone = Boolean((state.bossQuizCleared || {})[ch.id]);
    const ansSatisfied = prog.allOk || (bossDone && (state.totalAnsweredRight || 0) >= ch.targetAnswers);
    return (
      ansSatisfied &&
      (state.bestMeters || 0) >= ch.targetMeters &&
      bossDone
    );
  }

  function isChapterUnlocked(ch) {
    if (ch.id === 1) return true;
    const prev = CHAPTER_DEFS.find((c) => c.id === ch.id - 1);
    return prev ? isChapterCleared(prev) : false;
  }

  function getFrontierChapter() {
    for (const ch of CHAPTER_DEFS) {
      if (isChapterUnlocked(ch) && !isChapterCleared(ch)) return ch;
    }
    return CHAPTER_DEFS[CHAPTER_DEFS.length - 1];
  }

  function getSelectedStartChapter() {
    const ch = CHAPTER_DEFS.find((c) => c.id === state.selectedStartChapter) || CHAPTER_DEFS[0];
    return isChapterUnlocked(ch) ? ch : CHAPTER_DEFS[0];
  }

  function countBestiaryClaimable() {
    const mCount = BESTIARY_ENTRIES.filter((b) => (state.bestiaryKills[b.id] || 0) > 0 && !state.bestiaryClaimed.includes(b.id)).length;
    const aCount = ACHIEVEMENT_DEFS.filter((a) => a.check(state) && !state.achievementsClaimed.includes(a.id)).length;
    return mCount + aCount;
  }

  function isChapterBossReady(ch) {
    if (!ch) return false;
    const prog = getChapterSubjectProgress(ch);
    const metOk = (state.bestMeters || 0) >= ch.targetMeters;
    const bossOk = Boolean((state.bossQuizCleared || {})[ch.id]);
    return prog.allOk && metOk && !bossOk;
  }

  function checkBossReadyToast() {
    const frontier = getFrontierChapter();
    if (!frontier || !isChapterBossReady(frontier)) return false;
    if (!state.bossReadyNotified || typeof state.bossReadyNotified !== 'object') {
      state.bossReadyNotified = {};
    }
    if (state.bossReadyNotified[frontier.id]) return false;
    state.bossReadyNotified[frontier.id] = true;
    saveState();
    showToast(`🔥 四科條件已達標！隨時可撳「🔥 可戰魔王！」挑戰「${frontier.bossName}」（非強制）！`);
    return true;
  }

  const EXAM_STAR_META = {
    chinese:    { icon: '📖', label: '中文' },
    english:    { icon: '🔤', label: '英文' },
    math:       { icon: '🔢', label: '數學' },
    humanities: { icon: '🏛️', label: '人文' },
    science:    { icon: '🔬', label: '科學' }
  };

  function renderChapterBanner() {
    const frontier = getFrontierChapter();
    const startCh = getSelectedStartChapter();
    const prog = getChapterSubjectProgress(frontier);
    const metOk = (state.bestMeters || 0) >= frontier.targetMeters;
    const bossOk = Boolean((state.bossQuizCleared || {})[frontier.id]);
    const bossReady = prog.allOk && metOk && !bossOk;
    const examOn = isExamModeActive();

    el.chapterBannerTitle.textContent = examOn
      ? `❄️ ${frontier.title.replace(/☀️\s*/g, '')}`
      : `📍 ${frontier.title}`;
    el.chapterStartPill.textContent = `🚩 出發點：${startCh.title.split('：')[1] || startCh.title}（${startCh.startMeter} 米）`;

    el.chapterProgAns.textContent = formatChapterAnsPill(frontier, prog);
    el.chapterProgAns.classList.toggle('done', prog.allOk);

    el.chapterProgMeters.textContent = `🏃 ${Math.min(state.bestMeters || 0, frontier.targetMeters)}/${frontier.targetMeters}m`;
    el.chapterProgMeters.classList.toggle('done', metOk);

    el.chapterProgBoss.textContent = bossOk ? '🏰 ✅' : bossReady ? '🔥 條件已齊！' : '🏰 待達標';
    el.chapterProgBoss.classList.toggle('done', bossOk);

    if (examOn && el.examStarGrid) {
      el.examStarGrid.innerHTML = prog.subjects.map((s) => {
        const meta = EXAM_STAR_META[s] || { icon: '📘', label: SHORT_SUBJ_NAMES[s] || s };
        const cnt = Math.min(prog.perTarget, prog.counts[s] || 0);
        const isDone = cnt >= prog.perTarget;
        const isActive = activeSubject === s;
        return `<button type="button" class="exam-star-tile${isDone ? ' done' : ''}${isActive ? ' active-subj' : ''}" data-star-subj="${s}" title="按此專練${meta.label}"><span class="exam-star-head">${meta.icon}${meta.label}</span><span class="exam-star-prog">${isDone ? '★' : '☆'} ${cnt}/${prog.perTarget}</span></button>`;
      }).join('');
      if (el.examStarMeters) {
        el.examStarMeters.textContent = `🏃 ${Math.min(state.bestMeters || 0, frontier.targetMeters)}/${frontier.targetMeters}m`;
        el.examStarMeters.classList.toggle('done', metOk);
      }
      if (el.examStarBoss) {
        el.examStarBoss.textContent = bossOk ? '📝 考卷魔王 ✅' : bossReady ? '🔥 可戰考卷魔王！' : '📝 考卷魔王 待達標';
        el.examStarBoss.classList.toggle('done', bossOk);
      }
      if (el.examStarTrophy) {
        el.examStarTrophy.textContent = `🏆 連中 ${state.streak || 0}`;
      }
    }

    el.chapterBanner.classList.toggle('boss-ready-banner', bossReady);
    el.btnBossQuiz.classList.toggle('boss-ready-glow', bossReady);
    if (el.p2BossBtnLabel) {
      el.p2BossBtnLabel.textContent = bossReady
        ? (examOn ? '🔥 戰考卷王！' : '🔥 可戰魔王！')
        : (examOn ? '📝 考卷魔王' : '🏰 魔王戰');
    }
    if (el.bossReadyDot) {
      el.bossReadyDot.classList.toggle('hidden', !bossReady);
    }
  }

  function getDifficultyButtonLabel() {
    if (state.difficultyMode === '1') return '🎯 初階';
    if (state.difficultyMode === '2') return '🎯 進階';
    if (state.difficultyMode === '3') return '🎯 挑戰';
    return '🎯 自動';
  }

  function renderHeader() {
    syncDailyRollover(state);
    const role = getActiveRole();
    const petInfo = getActivePet();
    const { maxHp, atk } = getHeroStats();
    const needed = expNeeded(state.level);
    const pct = Math.min(100, Math.round((state.exp / needed) * 100));
    const charge = Math.min(3, Math.max(0, state.sortieCharge || 0));
    const sortieReady = charge >= 3;

    if (el.playerSlotBadge) {
      el.playerSlotBadge.textContent = `${activeSlot}號`;
    }
    const rawName = (state.playerName && state.playerName.trim()) || '';
    el.playerNameText.textContent = rawName || `${activeSlot}號勇者`;
    if (el.slotSyncDot) {
      const hasCloud = Boolean(getCloudSyncUrl());
      el.slotSyncDot.classList.toggle('hidden', !hasCloud);
      el.slotSyncDot.textContent = cloudSyncBusy ? '⏳' : '☁️';
    }
    el.heroLevelBadge.textContent = `Lv.${state.level}`;
    el.heroTitleText.textContent = `${role.name} · ${getHeroTitle(state.level)}`;
    el.dailyStreakBadge.textContent = `🔥 ${state.studyStreak || 1}日`;
    el.vipStatusBadge.classList.toggle('hidden', !state.vipActive);

    el.statMaxHp.textContent = String(maxHp);
    el.statAtk.textContent = String(atk);
    el.statBestMeters.textContent = `${state.bestMeters}米`;
    el.statCoins.textContent = String(state.coins);

    el.expText.textContent = `${state.exp}/${needed}`;
    el.expBar.style.width = `${pct}%`;

    const SUBJECT_BUFF_META = {
      chinese:    { icon: '📜', label: '詩詞闊劍' },
      english:    { icon: '⚡', label: '閃電攻速' },
      math:       { icon: '🛡️', label: '算術護盾' },
      humanities: { icon: '🧲', label: '吸金磁鐵' },
      gs:         { icon: '🧲', label: '吸金磁鐵' },
      science:    { icon: '🌱', label: '光合回血' }
    };

    const subs = Array.isArray(state.sortieSubjects) ? state.sortieSubjects.slice(0, charge) : [];
    const hasResonance = charge >= 3 && new Set(subs).size >= 3;
    if (el.sortieBuffIcons) {
      el.sortieBuffIcons.innerHTML = subs.map((s) => {
        const m = SUBJECT_BUFF_META[s] || { icon: '✨', label: '勇者加持' };
        return `<span class="sortie-orb" title="${m.label}">${m.icon}</span>`;
      }).join('') + (hasResonance ? '<span class="sortie-orb" title="三科共鳴：開局無敵衝刺＋攻擊+20%！">🌈</span>' : '');
    }

    el.p2ChargeText.textContent = sortieReady
      ? (hasResonance ? '3/3🌈' : '3/3⚡')
      : `${charge}/3`;
    el.p2ChargeBar.style.width = `${Math.min(100, Math.round((charge / 3) * 100))}%`;
    el.p2ChargeBar.classList.toggle('charge-ready', sortieReady);
    if (el.p2SortieLabel) {
      el.p2SortieLabel.textContent = sortieReady ? '🔥 出擊！ (3/3)' : `🔒 出擊 (${charge}/3)`;
    }
    el.btnVoluntaryRun.classList.toggle('sortie-locked', !sortieReady);
    el.btnVoluntaryRun.classList.toggle('sortie-ready-glow', sortieReady);
    el.btnVoluntaryRun.style.opacity = '';
    if (el.sortieReadyDot) {
      el.sortieReadyDot.classList.toggle('hidden', !sortieReady);
    }

    el.heroWeaponTier.textContent = getWeaponTierLabel(state.level);
    el.btnDifficultyMode.textContent = getDifficultyButtonLabel();

    const examActive = isExamModeActive();
    const mStats = getBankMasteryStats(examActive);
    el.questionCountBadge.textContent = `已溫 ${mStats.done}/${mStats.total}`;

    const frontier = getFrontierChapter();
    if (el.inlineMapLabel && frontier) {
      const bossReady = isChapterBossReady(frontier);
      el.inlineMapLabel.textContent = bossReady ? `第${frontier.id}章⚡` : `第${frontier.id}章`;
    }

    const weakCount = (state.reviewDeckIds || []).length;
    el.weaknessCountPill.textContent = String(weakCount);
    el.subjectWeaknessTab.classList.toggle('hidden', weakCount === 0);
    el.subjectCustomTab.classList.toggle('hidden', state.customQuestions.length === 0);

    const bClaim = countBestiaryClaimable();
    el.bestiaryDot.textContent = '';
    el.bestiaryDot.classList.toggle('hidden', bClaim === 0);

    const feverOn = (state.streak || 0) >= 5;
    el.heroAvatarBox.classList.toggle('fever-aura', feverOn);
    el.heroAvatarBox.innerHTML = window.HeroSprites.buildRoleSvg(role.id, 46, {
      level: state.level,
      vipActive: state.vipActive,
      petId: petInfo ? petInfo.pet.id : '',
      thunderSwordEquipped: state.vipActive,
      examTheme: examActive
    });

    if (el.streakPill) {
      el.streakPill.textContent = feverOn ? `🔥 ${state.streak} FEVER` : `🔥 ${state.streak}`;
      el.streakPill.classList.toggle('streak-fever-badge', feverOn);
    }

    syncExamModeUI();
    renderChapterBanner();
    requestAnimationFrame(syncSubjectStripCue);
  }

  function recordMasteredQuestion(q) {
    if (!q || !q.id || q.isDynamic) return false;
    if (!Array.isArray(state.masteredIds)) state.masteredIds = [];
    if (!state.masteredIds.includes(q.id)) {
      state.masteredIds.push(q.id);
      return true;
    }
    return false;
  }

  function getBankMasteryStats(forExamMode) {
    const useExam = Boolean(forExamMode && window.P2_EXAM_PACK && Array.isArray(window.P2_EXAM_PACK.questions));
    const coreSubjs = useExam
      ? ['chinese', 'english', 'math', 'humanities', 'science']
      : ['chinese', 'english', 'math', 'gs'];
    const baseList = useExam ? window.P2_EXAM_PACK.questions : (window.P2_QUESTIONS || []);
    const matchingCustom = (state.customQuestions || []).filter((q) => q && coreSubjs.includes(q.subject));
    const fullList = baseList.concat(matchingCustom);
    const mSet = new Set(state.masteredIds || []);
    const bySubj = {};
    coreSubjs.forEach((s) => { bySubj[s] = { done: 0, total: 0 }; });
    let done = 0;
    fullList.forEach((q) => {
      if (!q || !q.id) return;
      if (bySubj[q.subject]) bySubj[q.subject].total += 1;
      if (mSet.has(q.id)) {
        done += 1;
        if (bySubj[q.subject]) bySubj[q.subject].done += 1;
      }
    });
    return { total: fullList.length, done, bySubj, coreSubjs, useExam };
  }

  function syncSubjectStripCue() {
    if (!el.subjectStrip || !el.subjectStripWrap || !el.subjectStripCue) return;
    const moreRight = (el.subjectStrip.scrollWidth - el.subjectStrip.scrollLeft - el.subjectStrip.clientWidth) > 6;
    el.subjectStripWrap.classList.toggle('has-more-right', moreRight);
    el.subjectStripCue.classList.toggle('hidden', !moreRight);
  }

  function playAvatarReaction(isWin) {
    if (!el.heroAvatarBox) return;
    el.heroAvatarBox.classList.remove('avatar-cheer', 'avatar-wobble');
    void el.heroAvatarBox.offsetWidth;
    el.heroAvatarBox.classList.add(isWin ? 'avatar-cheer' : 'avatar-wobble');
    if (isWin) {
      const icons = ['⭐', '✨', '🌟', '💫'];
      for (let i = 0; i < 5; i++) {
        const sp = document.createElement('span');
        sp.className = 'avatar-sparkle';
        sp.textContent = icons[i % icons.length];
        const ang = (-Math.PI * 0.85) + (i * Math.PI * 0.38);
        sp.style.left = '18px';
        sp.style.top = '10px';
        sp.style.setProperty('--sx', `${Math.round(Math.cos(ang) * 28)}px`);
        sp.style.setProperty('--sy', `${Math.round(Math.sin(ang) * 26 - 8)}px`);
        el.heroAvatarBox.appendChild(sp);
        setTimeout(() => { if (sp.parentNode) sp.parentNode.removeChild(sp); }, 700);
      }
    }
  }

  function formatQuestionWithTraps(rawText) {
    let html = escapeHtml(String(rawText || ''));
    html = html.replace(
      /\b(NOT|FALSE|TRUE|CAN&#39;T|CAN'T|cannot|don&#39;t|don't|doesn&#39;t|doesn't|BOTH|ONE|BUY)\b/g,
      '<span class="trap-word">$1</span>'
    );
    html = html.replace(
      /(不正確|不是|沒有|第三次|第三班|前 1 天|下午|上午|最先|除了|共通點|最少|最多|最早|最遲|最短|最長)/g,
      '<span class="trap-word">$1</span>'
    );
    return html;
  }

  function syncExamModeUI() {
    const hasPack = Boolean(window.P2_EXAM_PACK && Array.isArray(window.P2_EXAM_PACK.questions));
    const examOn = isExamModeActive();
    document.body.classList.toggle('exam-theme', examOn);
    if (el.brandTitleH1) {
      el.brandTitleH1.textContent = examOn ? '❄️ 冬日學霸遠征團' : '小二勇者遠征團';
    }
    if (el.examModeBar) {
      el.examModeBar.classList.toggle('hidden', !hasPack);
      el.examModeBar.classList.toggle('exam-inactive', !examOn);
    }
    if (el.examModeLabel) {
      el.examModeLabel.textContent = examOn
        ? `❄️ 1月考試特訓（冬日學霸 · ${window.P2_EXAM_PACK.examDates || '7/1–12/1'}）`
        : '🌟 一般題庫模式（可隨時開啟冬日學霸特訓）';
    }
    if (el.btnToggleExamMode) {
      el.btnToggleExamMode.textContent = examOn ? '切回一般題庫' : '❄️ 開啟考試特訓';
      el.btnToggleExamMode.classList.toggle('btn-amber', examOn);
      el.btnToggleExamMode.classList.toggle('btn-primary', !examOn);
    }
    if (el.btnMoreExamMode) {
      el.btnMoreExamMode.classList.toggle('hidden', !hasPack);
      el.btnMoreExamMode.textContent = examOn ? '❄️ 1月考試特訓：開（按此切回一般題庫）' : '❄️ 開啟 1月考試特訓（冬日學霸五科）';
      el.btnMoreExamMode.classList.toggle('btn-amber', examOn);
    }
    if (el.subjectGsTab) el.subjectGsTab.classList.toggle('hidden', examOn);
    if (el.subjectHumanitiesTab) el.subjectHumanitiesTab.classList.toggle('hidden', !examOn);
    if (el.subjectScienceTab) el.subjectScienceTab.classList.toggle('hidden', !examOn);
    if (el.subjectStrip) el.subjectStrip.classList.toggle('exam-5subj', examOn);
  }

  function showToast(msg) {
    if (toastTimer) clearTimeout(toastTimer);
    el.levelupToast.textContent = msg;
    el.levelupToast.classList.remove('hidden');
    toastTimer = setTimeout(() => {
      el.levelupToast.classList.add('hidden');
    }, 3400);
  }

  // While the 20s wrong-answer wait or the hint is showing, mark the quiz card so CSS
  // can hide the subject tabs / meta row and keep the question + options A–D on screen.
  function syncQuizHelpMode() {
    if (!el.quizScreen) return;
    const hintOn = el.hintBox && !el.hintBox.classList.contains('hidden');
    const restOn = el.restCooldownBox && !el.restCooldownBox.classList.contains('hidden');
    el.quizScreen.classList.toggle('help-mode', Boolean(hintOn || restOn));
    requestAnimationFrame(syncSubjectStripCue);
  }
  if (typeof MutationObserver === 'function') {
    const helpObserver = new MutationObserver(syncQuizHelpMode);
    [el.hintBox, el.restCooldownBox].forEach((node) => {
      if (node) helpObserver.observe(node, { attributes: true, attributeFilter: ['class'] });
    });
  }
  syncQuizHelpMode();

  function getAllQuestions() {
    const examList = (window.P2_EXAM_PACK && Array.isArray(window.P2_EXAM_PACK.questions))
      ? window.P2_EXAM_PACK.questions
      : [];
    return (window.P2_QUESTIONS || [])
      .concat(examList)
      .concat(state.customQuestions || [])
      .concat(state.dynamicReviewQuestions || []);
  }

  function pickTargetStarsForAuto() {
    const r = Math.random();
    if (state.level <= 3) return r < 0.8 ? 1 : 2;
    if (state.level <= 8) return r < 0.35 ? 1 : r < 0.8 ? 2 : 3;
    return r < 0.15 ? 1 : r < 0.55 ? 2 : 3;
  }

  let questionsSinceAutoReview = 0;

  function pickNextQuestion() {
    if (activeSubject === 'weakness') {
      const idSet = new Set(state.reviewDeckIds || []);
      const weakPool = getAllQuestions().filter((q) => idSet.has(q.id));
      if (weakPool.length > 0) {
        return weakPool[Math.floor(Math.random() * weakPool.length)];
      }
      activeSubject = 'all';
      updateSubjectTabUI();
    }

    if (activeSubject === 'custom') {
      const customPool = state.customQuestions || [];
      if (customPool.length > 0) {
        return customPool[Math.floor(Math.random() * customPool.length)];
      }
      activeSubject = 'all';
      updateSubjectTabUI();
    }

    const examOn = isExamModeActive();
    const activeCore = getActiveCoreSubjects();
    if (activeSubject !== 'all' && !activeCore.includes(activeSubject)) {
      activeSubject = 'all';
      updateSubjectTabUI();
    }

    // 🧠 Ebbinghaus Spaced Repetition: Auto-interleave 1 missed question every 4 questions
    if (questionsSinceAutoReview >= 4 && (state.reviewDeckIds || []).length > 0) {
      const idSet = new Set(state.reviewDeckIds);
      const reviewMatches = getAllQuestions().filter((q) => {
        if (!q || !idSet.has(q.id)) return false;
        const idStr = String(q.id);
        const isCustomQ = idStr.startsWith('custom-');
        const isExamQ = idStr.startsWith('ex-') || idStr.startsWith('exgen-');
        if (!isCustomQ && examOn !== isExamQ) return false;
        if (!activeCore.includes(q.subject)) return false;
        if (activeSubject !== 'all' && q.subject !== activeSubject) return false;
        return !currentQuestion || q.id !== currentQuestion.id;
      });
      if (reviewMatches.length > 0) {
        questionsSinceAutoReview = 0;
        const pickedRev = reviewMatches[Math.floor(Math.random() * reviewMatches.length)];
        return Object.assign({}, pickedRev, { _isAutoReview: true });
      }
    }
    questionsSinceAutoReview += 1;

    const fixedStar = state.difficultyMode === '1' ? 1 : state.difficultyMode === '2' ? 2 : state.difficultyMode === '3' ? 3 : null;
    const desiredStar = fixedStar || pickTargetStarsForAuto();

    const baseList = examOn ? window.P2_EXAM_PACK.questions : (window.P2_QUESTIONS || []);
    const matchingCustom = (state.customQuestions || []).filter((q) => q && activeCore.includes(q.subject));
    const allStatic = baseList.concat(matchingCustom);
    const masteredSet = new Set(state.masteredIds || []);

    let chosenSubj = activeSubject;
    if (activeSubject === 'all') {
      const frontier = getFrontierChapter();
      const prog = getChapterSubjectProgress(frontier);
      const underQuota = activeCore.filter((s) => prog.counts[s] < prog.perTarget);
      let subjPool = underQuota;
      if (subjPool.length === 0) {
        // Once chapter quota is met, prefer subjects that still have unmastered questions
        const withUnseen = activeCore.filter((s) => allStatic.some((q) => q.subject === s && !masteredSet.has(q.id)));
        subjPool = withUnseen.length > 0 ? withUnseen : activeCore;
      }
      const lastSubj = currentQuestion && currentQuestion.subject;
      if (lastSubj && subjPool.length > 1) {
        const alt = subjPool.filter((s) => s !== lastSubj);
        if (alt.length > 0) subjPool = alt;
      }
      chosenSubj = subjPool[Math.floor(Math.random() * subjPool.length)];
    }

    let pool = allStatic.filter((q) => q.subject === chosenSubj);
    if (pool.length === 0) pool = allStatic;
    const hasUnmasteredInPool = pool.some((q) => !masteredSet.has(q.id));

    if (examOn) {
      // Only mix in procedural math often once static exam math is covered (or 12% variety sprinkle)
      const genChance = hasUnmasteredInPool ? 0.12 : 0.35;
      if (chosenSubj === 'math' && typeof window.P2_EXAM_PACK.generate === 'function' && Math.random() < genChance) {
        const dyn = window.P2_EXAM_PACK.generate('math', desiredStar);
        if (dyn && dyn.subject === 'math') return dyn;
      }
    } else if (window.P2QuestionGenerator && (chosenSubj === 'math' || chosenSubj === 'english')) {
      const genChance = hasUnmasteredInPool ? 0.18 : 0.35;
      if (Math.random() < genChance) {
        const dyn = window.P2QuestionGenerator.generate(chosenSubj, desiredStar);
        if (dyn && dyn.subject === chosenSubj) return dyn;
      }
    }

    const starred = pool.filter((q) => (q.stars || 1) === desiredStar);
    const tierPool = starred.length > 0 ? starred : pool;

    // 1) Prefer unmastered questions in desired star tier
    let unseenTier = tierPool.filter((q) => !masteredSet.has(q.id) && !recentQuestionIds.includes(q.id));
    if (unseenTier.length === 0) {
      unseenTier = tierPool.filter((q) => !masteredSet.has(q.id));
    }
    // 2) In Auto difficulty, if this star tier is 100% mastered, advance to unmastered questions of other stars in this subject
    if (unseenTier.length === 0 && !fixedStar) {
      unseenTier = pool.filter((q) => !masteredSet.has(q.id) && !recentQuestionIds.includes(q.id));
      if (unseenTier.length === 0) {
        unseenTier = pool.filter((q) => !masteredSet.has(q.id));
      }
    }
    // 3) Once all static questions in this subject are mastered, cycle avoiding recent 50
    let candidates = unseenTier;
    if (candidates.length === 0) {
      const fresh = tierPool.filter((q) => !recentQuestionIds.includes(q.id));
      candidates = fresh.length > 0 ? fresh : tierPool;
    }

    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    recentQuestionIds.push(chosen.id);
    if (recentQuestionIds.length > 50) recentQuestionIds.shift();
    return chosen;
  }

  function updateSubjectTabUI() {
    el.subjectTabs.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.subject === activeSubject);
    });
    el.weaknessModeBanner.classList.toggle('hidden', activeSubject !== 'weakness');
    if (isExamModeActive()) renderChapterBanner();
  }

  function renderStarBadge(stars) {
    const s = stars === 3 ? 3 : stars === 2 ? 2 : 1;
    el.questionStarsTag.textContent = s === 3 ? '⭐⭐⭐ 挑戰' : s === 2 ? '⭐⭐ 進階' : '⭐ 初階';
  }

  function hasActiveMakeup() {
    const pm = state.pendingMakeupQuestion;
    return Boolean(pm && (Array.isArray(pm.options) || Array.isArray(pm.segments)));
  }

  function isResting() {
    return (state.restUntil || 0) > Date.now();
  }

  function clearRestCooldown() {
    if (restTimerId) {
      clearInterval(restTimerId);
      restTimerId = null;
    }
    el.restCooldownBox.classList.add('hidden');
  }

  function startRestCooldown() {
    if (restTimerId) clearInterval(restTimerId);
    if (nextAfterMissTimer) {
      clearTimeout(nextAfterMissTimer);
      nextAfterMissTimer = null;
    }
    el.restCooldownBox.classList.remove('hidden');
    el.retryBanner.classList.add('hidden');
    el.optionBtns.forEach((btn) => { btn.disabled = true; });
    if (el.btnOrderSubmit) el.btnOrderSubmit.disabled = true;
    if (el.btnOrderClear) el.btnOrderClear.disabled = true;
    const tick = () => {
      const remMs = Math.max(0, (state.restUntil || 0) - Date.now());
      const sec = Math.ceil(remMs / 1000);
      el.restTimerSec.textContent = `${sec}s`;
      el.restTimerBar.style.width = `${Math.max(0, Math.min(100, (remMs / 20000) * 100))}%`;
      if (remMs <= 0) {
        clearRestCooldown();
        state.restUntil = 0;
        saveState();
        renderHeader();
        window.GameAudio.playCorrect();
        if (hasActiveMakeup()) {
          showToast('💡 20 秒提示思考完畢！請補答呢題過關！');
          renderQuestion(state.pendingMakeupQuestion, true);
        } else {
          showToast('✨ 休息完畢，繼續答題吧！');
          renderQuestion(pickNextQuestion(), false);
        }
      }
    };
    tick();
    restTimerId = setInterval(tick, 250);
  }

  function syncOptionsGridColumns(options) {
    if (!el.optionsGrid || !Array.isArray(options)) return;
    const maxUnits = options.reduce((mx, opt) => {
      const units = Array.from(String(opt || '')).reduce((s, ch) => s + (ch.charCodeAt(0) > 255 ? 2 : 1.05), 0);
      return Math.max(mx, units);
    }, 0);
    el.optionsGrid.classList.toggle('options-long', maxUnits > 20);
  }

  let activeModalPassageQuestion = null;
  let passageClueRevealed = false;
  let nextQuestionAutoTimer = null;
  let orderScrambledIndices = [];
  let orderChosenIndices = [];
  let orderLockedCount = 0;

  function resolveQuestionPassage(q) {
    if (!q) return null;
    if (q.passage && q.passage.text) return q.passage;
    if (q.id) {
      const found = getAllQuestions().find((item) => item && item.id === q.id);
      if (found && found.passage && found.passage.text) return found.passage;
    }
    return null;
  }

  function resolveQuestionClues(q) {
    if (!q) return [];
    let raw = q.clue;
    if (!raw && q.id) {
      const found = getAllQuestions().find((item) => item && item.id === q.id);
      if (found && found.clue) raw = found.clue;
    }
    if (!raw) return [];
    return Array.isArray(raw) ? raw.filter(Boolean) : [raw];
  }

  function highlightPassageEvidence(q, bodyEl) {
    const passage = resolveQuestionPassage(q);
    if (!passage || !bodyEl) return;
    const clues = resolveQuestionClues(q);
    if (clues.length === 0) return;

    let escaped = escapeHtml(passage.text);
    let matchedAny = false;
    clues.forEach((phrase) => {
      const escPhrase = escapeHtml(phrase);
      if (escPhrase && escaped.includes(escPhrase)) {
        escaped = escaped.split(escPhrase).join(`<mark class="clue-mark">${escPhrase}</mark>`);
        matchedAny = true;
      }
    });
    if (!matchedAny) return;
    bodyEl.innerHTML = escaped;
    const firstMark = bodyEl.querySelector('mark.clue-mark');
    if (firstMark) {
      const bodyRect = bodyEl.getBoundingClientRect();
      const markRect = firstMark.getBoundingClientRect();
      const relTop = (markRect.top - bodyRect.top) + bodyEl.scrollTop;
      const targetTop = Math.max(0, Math.round(relTop - bodyEl.clientHeight * 0.25));
      if (typeof bodyEl.scrollTo === 'function') {
        bodyEl.scrollTo({ top: targetTop, behavior: 'smooth' });
      } else {
        bodyEl.scrollTop = targetTop;
      }
    }
  }

  function openPassageModal(q) {
    const targetQ = q || currentQuestion;
    const passage = resolveQuestionPassage(targetQ);
    if (!passage || !el.passageModal) return;
    activeModalPassageQuestion = targetQ;
    if (el.passageModalTitle) {
      el.passageModalTitle.textContent = `📖 ${passage.title || '閱讀原文'}`;
    }
    if (el.passageModalBody) {
      el.passageModalBody.textContent = passage.text;
      el.passageModalBody.scrollTop = 0;
      if (passageClueRevealed || (bqState.active && bqState.locked)) {
        highlightPassageEvidence(targetQ, el.passageModalBody);
      }
    }
    if (el.passageModalQPreview) {
      el.passageModalQPreview.textContent = `❓ 今題問題：${targetQ.q || ''}`;
    }
    el.passageModal.classList.remove('hidden');
  }

  function closePassageModal() {
    if (el.passageModal) el.passageModal.classList.add('hidden');
    activeModalPassageQuestion = null;
  }

  function buildScrambledIndices(len) {
    const idx = Array.from({ length: len }, (_, i) => i);
    for (let attempt = 0; attempt < 6; attempt++) {
      for (let i = idx.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = idx[i];
        idx[i] = idx[j];
        idx[j] = tmp;
      }
      if (!idx.every((v, pos) => v === pos)) break;
    }
    return idx;
  }

  function renderOrderPuzzleState(q, restingNow, markWrongTail = false) {
    if (!el.orderPuzzleBox || !Array.isArray(q.segments)) return;
    el.orderAnswerZone.classList.remove('order-correct', 'order-wrong');
    el.orderAnswerZone.innerHTML = orderChosenIndices.map((segIdx, pos) => {
      const isLockedRight = pos < orderLockedCount && segIdx === pos;
      const isWrongTail = markWrongTail && !isLockedRight;
      const extraCls = isLockedRight ? ' locked-correct' : (isWrongTail ? ' chip-wrong' : '');
      const checkPrefix = isLockedRight ? '✓ ' : '';
      return `<button type="button" class="order-chip in-answer${extraCls}" data-ans-pos="${pos}" ${(restingNow || isLockedRight) ? 'disabled' : ''}>${checkPrefix}${escapeHtml(q.segments[segIdx])}</button>`;
    }).join('');

    const chosenSet = new Set(orderChosenIndices);
    el.orderChipBank.innerHTML = orderScrambledIndices.map((segIdx) => {
      const used = chosenSet.has(segIdx);
      return `<button type="button" class="order-chip${used ? ' used-bank' : ''}" data-bank-seg="${segIdx}" ${(restingNow || used) ? 'disabled' : ''}>${escapeHtml(q.segments[segIdx])}</button>`;
    }).join('');

    if (el.btnOrderClear) {
      el.btnOrderClear.disabled = restingNow || orderChosenIndices.length <= orderLockedCount;
    }
    if (el.btnOrderSubmit) {
      el.btnOrderSubmit.disabled = restingNow || orderChosenIndices.length !== q.segments.length;
    }
  }

  function advanceToNextQuizQuestion() {
    if (nextQuestionAutoTimer) {
      clearTimeout(nextQuestionAutoTimer);
      nextQuestionAutoTimer = null;
    }
    if (!el.quizScreen.classList.contains('hidden') && !isResting()) {
      if (activeSubject === 'weakness' && state.reviewDeckIds.length === 0) {
        activeSubject = 'all';
        updateSubjectTabUI();
      }
      renderQuestion(pickNextQuestion(), false);
    }
  }

  function renderQuestion(q, retryFlag = false) {
    if (nextAfterMissTimer) {
      clearTimeout(nextAfterMissTimer);
      nextAfterMissTimer = null;
    }
    if (nextQuestionAutoTimer) {
      clearTimeout(nextQuestionAutoTimer);
      nextQuestionAutoTimer = null;
    }
    closePassageModal();
    currentQuestion = q;
    const makeupMode = Boolean(retryFlag || hasActiveMakeup());
    isRetryMode = makeupMode;
    const restingNow = isResting();
    quizLocked = restingNow;
    passageClueRevealed = Boolean(makeupMode || restingNow);

    const subjLabel = q.isCustom ? '⭐ 家長自訂' : (SUBJECT_LABELS[q.subject] || q.subject);
    el.questionTopicTag.textContent = `${subjLabel} · ${q.topic}`;
    renderStarBadge(q.stars || 1);
    const feverOn = (state.streak || 0) >= 5;
    el.streakPill.textContent = feverOn ? `🔥 ${state.streak} FEVER` : `🔥 ${state.streak}`;
    el.streakPill.classList.toggle('streak-fever-badge', feverOn);

    if (el.memoryReviewPill) {
      const isMemReview = Boolean(q._isAutoReview || activeSubject === 'weakness');
      el.memoryReviewPill.classList.toggle('hidden', !isMemReview);
    }

    const passage = resolveQuestionPassage(q);
    if (el.passageBox) {
      el.passageBox.classList.toggle('hidden', !passage);
      if (el.quizScreen) el.quizScreen.classList.toggle('has-passage', Boolean(passage));
      document.body.classList.toggle('passage-q', Boolean(passage));
      if (passage) {
        if (el.passageTitle) el.passageTitle.textContent = `📖 ${passage.title || '閱讀原文'}`;
        if (el.passageBody) {
          el.passageBody.textContent = passage.text;
          el.passageBody.scrollTop = 0;
          if (passageClueRevealed) {
            highlightPassageEvidence(q, el.passageBody);
          }
        }
      }
    }

    el.questionText.innerHTML = formatQuestionWithTraps(q.q);

    el.retryBanner.textContent = '💡 補答時間！睇實下面小貼士，揀選正確答案過關！';
    el.retryBanner.classList.toggle('hidden', restingNow || !makeupMode);
    el.weaknessModeBanner.classList.toggle('hidden', activeSubject !== 'weakness' || makeupMode);
    const showHint = Boolean(makeupMode || restingNow);
    el.hintBox.classList.toggle('hidden', !showHint);
    if (showHint) {
      el.hintText.textContent = q.hint || '再細心諗一諗題目關鍵字！';
    }

    el.quizFeedback.classList.add('hidden');
    el.quizFeedback.className = 'quiz-feedback hidden';
    el.quizFeedback.innerHTML = '';
    if (el.quizScreen) el.quizScreen.classList.remove('has-feedback');

    const isOrder = q.type === 'order' && Array.isArray(q.segments);
    if (el.optionsGrid) el.optionsGrid.classList.toggle('hidden', isOrder);
    if (el.orderPuzzleBox) el.orderPuzzleBox.classList.toggle('hidden', !isOrder);

    if (isOrder) {
      orderScrambledIndices = buildScrambledIndices(q.segments.length);
      if (makeupMode) {
        orderLockedCount = Math.max(0, Math.min(q.segments.length - 1, state.orderLockedPrefix || 0));
        orderChosenIndices = Array.from({ length: orderLockedCount }, (_, i) => i);
      } else {
        orderLockedCount = 0;
        state.orderLockedPrefix = 0;
        orderChosenIndices = [];
      }
      renderOrderPuzzleState(q, restingNow);
    } else {
      syncOptionsGridColumns(q.options);
      const letters = ['A', 'B', 'C', 'D'];
      const eliminated = makeupMode && Array.isArray(state.eliminatedIndices) ? state.eliminatedIndices : [];
      el.optionBtns.forEach((btn, idx) => {
        const wasWrong = eliminated.includes(idx);
        btn.classList.remove('correct', 'wrong');
        if (wasWrong) btn.classList.add('wrong');
        btn.disabled = restingNow || wasWrong;
        btn.querySelector('.option-letter').textContent = letters[idx];
        btn.querySelector('.option-label').textContent = (q.options && q.options[idx]) || '';
      });
    }
  }

  function processQuizAnswerOutcome(q, isCorrect, selectedMcqIndex) {
    const subjKey = q.subject && state.statsBySubject[q.subject] ? q.subject : null;
    if (subjKey) state.statsBySubject[subjKey].total += 1;

    passageClueRevealed = true;

    if (isCorrect) {
      if (el.quizScreen) el.quizScreen.classList.add('has-feedback');
      if (el.passageBody && !el.passageBox.classList.contains('hidden')) {
        highlightPassageEvidence(q, el.passageBody);
      }
      if (subjKey) state.statsBySubject[subjKey].right += 1;
      if (!isRetryMode) {
        recordMasteredQuestion(q);
      }
      window.GameAudio.playCorrect();
      playAvatarReaction(true);

      state.streak += 1;
      state.wrongStreak = 0;
      state.pendingMakeupQuestion = null;
      state.eliminatedIndices = [];
      state.orderLockedPrefix = 0;
      orderLockedCount = 0;
      state.restUntil = 0;
      pendingRetryQuestion = null;

      if (!Array.isArray(state.sortieSubjects)) state.sortieSubjects = [];
      if ((state.sortieCharge || 0) < 3) {
        state.sortieCharge = Math.min(3, (state.sortieCharge || 0) + 1);
        state.sortieSubjects.push(q.subject || 'math');
        if (state.sortieSubjects.length > 3) state.sortieSubjects = state.sortieSubjects.slice(-3);
      }

      state.maxQuizStreak = Math.max(state.maxQuizStreak || 0, state.streak);
      state.totalAnsweredRight = (state.totalAnsweredRight || 0) + 1;
      syncDailyRollover(state);
      state.daily.answeredRight += 1;

      const role = getActiveRole();
      const petInfo = getActivePet();
      const { gear } = getHeroStats();

      const baseExp = 25 + Math.min((state.streak - 1) * 5, 25);
      const vipMult = state.vipActive ? 1.25 : 1;
      const roleMult = role.expMult || 1;
      const petMult = petInfo ? (petInfo.pet.expMult || 1) : 1;
      const starMult = q.stars === 3 ? 1.5 : q.stars === 2 ? 1.25 : 1.0;
      const isWeaknessDrill = Boolean(activeSubject === 'weakness' || q._isAutoReview);
      const drillMult = isWeaknessDrill ? 2 : 1;
      const feverMult = state.streak >= 5 ? 1.5 : 1;
      const earnedExp = Math.round(baseExp * vipMult * roleMult * petMult * starMult * drillMult * feverMult);

      const baseCoins = 10 + Math.min((state.streak - 1) * 2, 10);
      const earnedCoins = Math.round(baseCoins * starMult * feverMult * (1 + (gear.coinsPct || 0) / 100));

      state.coins += earnedCoins;
      const leveledUp = addExpAndCheckLevelUp(earnedExp);

      if (pendingRetryQuestion && pendingRetryQuestion.id === q.id) {
        pendingRetryQuestion = null;
      }

      let clearedDeck = false;
      if (isWeaknessDrill && (state.reviewDeckIds || []).includes(q.id)) {
        state.reviewDeckIds = (state.reviewDeckIds || []).filter((id) => id !== q.id);
        state.dynamicReviewQuestions = (state.dynamicReviewQuestions || []).filter((dq) => dq.id !== q.id);
        if (state.reviewDeckIds.length === 0 && activeSubject === 'weakness') clearedDeck = true;
      }

      saveState();
      renderHeader();
      const bossJustReady = checkBossReadyToast();

      el.quizFeedback.className = 'quiz-feedback success';
      const prefix = isWeaknessDrill
        ? '🧠 記憶重溫雙倍 EXP！'
        : (state.streak >= 5 ? '🔥 FEVER 1.5x 加成！' : '✅ 答啱咗！');
      const mainLine = leveledUp
        ? `🎉 ${prefix}獲得 +${earnedExp} EXP、+${earnedCoins} 金幣，勇者升到 Lv.${state.level} 啦！`
        : `${prefix}+${earnedExp} EXP、+${earnedCoins} 💰`;
      const quickHint = q.hint ? `<div class="quiz-quick-note">💡 速記：${escapeHtml(q.hint)}</div>` : '';
      el.quizFeedback.innerHTML = `<div>${escapeHtml(mainLine)}<span class="quiz-skip-tip">撳此下一題 ▸</span></div>${quickHint}`;
      el.quizFeedback.classList.remove('hidden');

      if (leveledUp) {
        window.GameAudio.playLevelUp();
        showToast(`🌟 恭喜升級！Lv.${state.level} ${getHeroTitle(state.level)}（體力與劍氣全面提升！）`);
      } else if (state.streak === 5) {
        window.GameAudio.playNewRecord();
        showToast('🔥 5 連中「學霸 FEVER 覺醒」！答題 1.5 倍獎勵 ＋ 出擊滿必殺能量！');
      } else if (clearedDeck) {
        showToast('🎉 錯題本已經清零晒！所有弱點全部掌握！');
      } else if (state.sortieCharge >= 3 && !bossJustReady) {
        const resBonus = new Set(state.sortieSubjects || []).size >= 3 ? '（🌈 三科共鳴已激活！）' : '';
        showToast(`🔥 已儲滿 3 格元素出擊能量${resBonus}！隨時撳「🔥 出擊！」衝去打怪獸！`);
      }

      nextQuestionAutoTimer = setTimeout(() => {
        advanceToNextQuizQuestion();
      }, q.hint ? 1650 : 980);
    } else {
      if (el.passageBody && !el.passageBox.classList.contains('hidden')) {
        highlightPassageEvidence(q, el.passageBody);
      }
      window.GameAudio.playWrongAlert();
      playAvatarReaction(false);

      state.streak = 0;
      state.wrongStreak = (state.wrongStreak || 0) + 1;
      pendingRetryQuestion = null;

      if (typeof selectedMcqIndex === 'number' && selectedMcqIndex >= 0) {
        if (!Array.isArray(state.eliminatedIndices)) state.eliminatedIndices = [];
        if (!state.eliminatedIndices.includes(selectedMcqIndex)) {
          state.eliminatedIndices.push(selectedMcqIndex);
        }
      } else if (q && q.type === 'order' && Array.isArray(q.segments)) {
        let matchedPrefix = 0;
        while (matchedPrefix < orderChosenIndices.length && orderChosenIndices[matchedPrefix] === matchedPrefix) {
          matchedPrefix += 1;
        }
        // Highlight whichever leading chips were right in green and misplaced tail chips in red during the 20s hint
        orderLockedCount = matchedPrefix;
        renderOrderPuzzleState(q, true, true);
        if (el.orderAnswerZone) el.orderAnswerZone.classList.add('order-wrong');
        // For the upcoming makeup after 20s, keep all leading right chips locked (or give chip #1 if 0 matched)
        const nextLock = matchedPrefix > 0 ? matchedPrefix : (q.segments.length >= 3 ? 1 : 0);
        state.orderLockedPrefix = Math.min(q.segments.length - 1, Math.max(state.orderLockedPrefix || 0, nextLock));
      }
      state.pendingMakeupQuestion = q;
      state.restUntil = Date.now() + 20000;

      if (!state.reviewDeckIds.includes(q.id)) {
        state.reviewDeckIds.push(q.id);
      }
      if (q.isDynamic && !(state.dynamicReviewQuestions || []).some((dq) => dq.id === q.id)) {
        state.dynamicReviewQuestions.unshift(q);
        if (state.dynamicReviewQuestions.length > 30) state.dynamicReviewQuestions.length = 30;
      }
      if (!state.weaknessLog[0] || state.weaknessLog[0].id !== q.id) {
        state.weaknessLog.unshift({
          id: q.id,
          subject: q.subject,
          topic: q.topic,
          q: q.q,
          timestamp: Date.now()
        });
        if (state.weaknessLog.length > 25) state.weaknessLog.length = 25;
      }

      el.hintText.textContent = q.hint || '再細心諗一諗題目關鍵字！';
      el.hintBox.classList.remove('hidden');
      el.retryBanner.classList.add('hidden');
      el.quizFeedback.classList.add('hidden');
      el.quizFeedback.className = 'quiz-feedback hidden';
      el.quizFeedback.innerHTML = '';

      saveState();
      renderHeader();
      startRestCooldown();
    }
  }

  function handleOptionClick(selectedIndex) {
    if (quizLocked || !currentQuestion || isResting()) return;
    quizLocked = true;
    const q = currentQuestion;
    const isCorrect = selectedIndex === q.answer;
    el.optionBtns.forEach((btn) => { btn.disabled = true; });
    el.optionBtns[selectedIndex].classList.add(isCorrect ? 'correct' : 'wrong');
    processQuizAnswerOutcome(q, isCorrect, selectedIndex);
  }

  function handleOrderSubmit() {
    if (quizLocked || !currentQuestion || isResting()) return;
    const q = currentQuestion;
    if (q.type !== 'order' || !Array.isArray(q.segments)) return;
    if (orderChosenIndices.length !== q.segments.length) return;
    quizLocked = true;
    const isCorrect = orderChosenIndices.every((segIdx, pos) => segIdx === pos);
    if (el.orderAnswerZone) {
      el.orderAnswerZone.classList.add(isCorrect ? 'order-correct' : 'order-wrong');
    }
    if (el.btnOrderSubmit) el.btnOrderSubmit.disabled = true;
    if (el.btnOrderClear) el.btnOrderClear.disabled = true;
    processQuizAnswerOutcome(q, isCorrect, -1);
  }

  if (el.quizFeedback) {
    el.quizFeedback.addEventListener('click', () => {
      if (el.quizFeedback.classList.contains('success') && nextQuestionAutoTimer) {
        advanceToNextQuizQuestion();
      }
    });
  }

  if (el.orderChipBank) {
    el.orderChipBank.addEventListener('click', (e) => {
      if (quizLocked || isResting() || !currentQuestion || currentQuestion.type !== 'order') return;
      const btn = e.target.closest('button[data-bank-seg]');
      if (!btn) return;
      const segIdx = Number(btn.dataset.bankSeg);
      if (!orderChosenIndices.includes(segIdx)) {
        orderChosenIndices.push(segIdx);
        renderOrderPuzzleState(currentQuestion, false);
      }
    });
  }

  if (el.orderAnswerZone) {
    el.orderAnswerZone.addEventListener('click', (e) => {
      if (quizLocked || isResting() || !currentQuestion || currentQuestion.type !== 'order') return;
      const btn = e.target.closest('button[data-ans-pos]');
      if (!btn) return;
      const pos = Number(btn.dataset.ansPos);
      if (pos >= orderLockedCount && pos < orderChosenIndices.length) {
        orderChosenIndices.splice(pos, 1);
        renderOrderPuzzleState(currentQuestion, false);
      }
    });
  }

  if (el.btnOrderClear) {
    el.btnOrderClear.addEventListener('click', () => {
      if (quizLocked || isResting() || !currentQuestion || currentQuestion.type !== 'order') return;
      orderChosenIndices = orderChosenIndices.slice(0, orderLockedCount);
      renderOrderPuzzleState(currentQuestion, false);
    });
  }

  if (el.btnOrderSubmit) {
    el.btnOrderSubmit.addEventListener('click', handleOrderSubmit);
  }

  // ==================== Mid-Run Golden Chest 10s Blitz Quiz ====================
  const chestState = {
    active: false,
    locked: false,
    question: null,
    timeLeft: 10,
    maxTime: 10,
    timerId: null,
    resumeTimerId: null
  };

  function clearChestQuizTimers() {
    if (chestState.timerId) {
      clearInterval(chestState.timerId);
      chestState.timerId = null;
    }
    if (chestState.resumeTimerId) {
      clearTimeout(chestState.resumeTimerId);
      chestState.resumeTimerId = null;
    }
  }

  function closeChestQuizModal() {
    clearChestQuizTimers();
    chestState.active = false;
    chestState.locked = false;
    if (el.chestQuizModal) {
      el.chestQuizModal.classList.add('hidden');
    }
  }

  function pickChestQuestion() {
    const examOn = isExamModeActive();
    const sourceBank = examOn ? window.P2_EXAM_PACK.questions : (window.P2_QUESTIONS || []);
    const mcqPool = sourceBank.filter(
      (q) =>
        q &&
        q.type !== 'order' &&
        Array.isArray(q.options) &&
        q.options.length === 4 &&
        !resolveQuestionPassage(q) &&
        String(q.q || '').length <= 42
    );
    const snappyPool = mcqPool.filter((q) => {
      const qLen = String(q.q || '').length;
      const optTotal = q.options.reduce((s, o) => s + String(o || '').length, 0);
      const maxOpt = Math.max(...q.options.map((o) => String(o || '').length));
      return (qLen + optTotal) <= 68 && maxOpt <= 18 && (q.stars || 1) <= 2;
    });
    const fastPool = snappyPool.length > 0 ? snappyPool : mcqPool.filter((q) => (q.stars || 1) <= 2);
    const base = fastPool.length > 0 ? fastPool : mcqPool;
    const masteredSet = new Set(state.masteredIds || []);
    const unmastered = base.filter((q) => !masteredSet.has(q.id) && !recentQuestionIds.includes(q.id));
    const fresh = unmastered.length > 0 ? unmastered : base.filter((q) => !recentQuestionIds.includes(q.id));
    const list = fresh.length > 0 ? fresh : base;
    return list[Math.floor(Math.random() * list.length)] || mcqPool[0] || sourceBank[0];
  }

  function openChestQuizModal() {
    if (!el.chestQuizModal) {
      runner.resolveChestQuiz(true);
      return;
    }
    const q = pickChestQuestion();
    if (!q || !Array.isArray(q.options) || q.options.length < 4) {
      runner.resolveChestQuiz(true);
      return;
    }
    clearChestQuizTimers();
    const totalChars = String(q.q || '').length + q.options.reduce((s, o) => s + String(o || '').length, 0);
    const blitzSec = totalChars > 56 ? 16 : 14;
    chestState.active = true;
    chestState.locked = false;
    chestState.question = q;
    chestState.maxTime = blitzSec;
    chestState.timeLeft = blitzSec;

    if (el.chestQuizTitle) {
      el.chestQuizTitle.textContent = `🎁 黃金學霸寶箱 · ${blitzSec}秒必殺快問！`;
    }
    const subjLabel = SUBJECT_LABELS[q.subject] || '⚡ 必殺快問';
    if (el.chestQuestionTopic) {
      el.chestQuestionTopic.textContent = `${subjLabel} · ${q.topic || '寶箱快問'}`;
    }
    if (el.chestQuestionText) {
      el.chestQuestionText.innerHTML = formatQuestionWithTraps(q.q);
    }
    const letters = ['A', 'B', 'C', 'D'];
    el.chestOpts.forEach((btn, idx) => {
      if (!btn) return;
      btn.disabled = false;
      btn.classList.remove('correct', 'wrong');
      const letEl = btn.querySelector('.option-letter');
      const lblEl = btn.querySelector('.option-label');
      if (letEl) letEl.textContent = letters[idx];
      if (lblEl) lblEl.textContent = q.options[idx] || '';
    });
    if (el.chestFeedback) {
      el.chestFeedback.className = 'quiz-feedback hidden';
      el.chestFeedback.innerHTML = '';
    }
    if (el.chestTimerText) el.chestTimerText.textContent = `⏱️ ${blitzSec}s`;
    if (el.chestTimerBar) {
      el.chestTimerBar.style.width = '100%';
      el.chestTimerBar.classList.remove('urgent');
    }

    el.chestQuizModal.classList.remove('hidden');
    window.GameAudio.playCoin();

    chestState.timerId = setInterval(() => {
      if (!chestState.active || chestState.locked) return;
      chestState.timeLeft = Math.max(0, chestState.timeLeft - 0.2);
      const sec = Math.ceil(chestState.timeLeft);
      if (el.chestTimerText) el.chestTimerText.textContent = `⏱️ ${sec}s`;
      if (el.chestTimerBar) {
        el.chestTimerBar.style.width = `${Math.max(0, (chestState.timeLeft / chestState.maxTime) * 100)}%`;
        el.chestTimerBar.classList.toggle('urgent', chestState.timeLeft <= 3.5);
      }
      if (chestState.timeLeft <= 0) {
        handleChestQuizAnswer(-1);
      }
    }, 200);
  }

  function handleChestQuizAnswer(selectedIndex) {
    if (!chestState.active || chestState.locked || !chestState.question) return;
    chestState.locked = true;
    clearChestQuizTimers();

    const q = chestState.question;
    const isCorrect = selectedIndex === q.answer;
    el.chestOpts.forEach((btn, idx) => {
      if (!btn) return;
      btn.disabled = true;
      if (idx === q.answer) btn.classList.add('correct');
      else if (idx === selectedIndex && !isCorrect) btn.classList.add('wrong');
    });

    const subjKey = q.subject && state.statsBySubject[q.subject] ? q.subject : null;
    if (subjKey) state.statsBySubject[subjKey].total += 1;
    if (isCorrect) {
      if (subjKey) state.statsBySubject[subjKey].right += 1;
      recordMasteredQuestion(q);
      state.totalAnsweredRight = (state.totalAnsweredRight || 0) + 1;
      window.GameAudio.playNewRecord();
      if (el.chestFeedback) {
        el.chestFeedback.className = 'quiz-feedback success';
        el.chestFeedback.innerHTML = '<span>💥 答啱咗！天降神筆聖劍清場 ＋28❤️ ＋25💰 ＋滿氣必殺！</span>';
      }
    } else {
      if (q.id && !String(q.id).startsWith('dyn-') && !String(q.id).startsWith('exdyn-')) {
        if (!Array.isArray(state.reviewDeckIds)) state.reviewDeckIds = [];
        if (!state.reviewDeckIds.includes(q.id)) {
          state.reviewDeckIds.push(q.id);
          if (state.reviewDeckIds.length > 25) state.reviewDeckIds.shift();
        }
      }
      window.GameAudio.playCorrect();
      if (el.chestFeedback) {
        el.chestFeedback.className = 'quiz-feedback sortie';
        el.chestFeedback.innerHTML = `<span>🛡️ ${selectedIndex === -1 ? '夠鐘啦！' : ''}正確係「${escapeHtml(q.options[q.answer])}」— 寶箱送你守護護盾 ＋5💰 繼續衝！</span>`;
      }
    }
    saveState();

    chestState.resumeTimerId = setTimeout(() => {
      closeChestQuizModal();
      runner.resolveChestQuiz(isCorrect);
    }, 680);
  }

  el.chestOpts.forEach((btn) => {
    if (!btn) return;
    btn.addEventListener('click', () => {
      handleChestQuizAnswer(Number(btn.dataset.chestIdx));
    });
  });

  // ==================== Monster Runner Integration ====================
  const runner = new window.MonsterRunner(el.runnerCanvas, {
    onChestQuiz() {
      openChestQuizModal();
    },
    onHudUpdate(hud) {
      const bName = hud.biomeName || '☀️ 陽光綠野森林';
      el.hudBiomePill.textContent = window.innerWidth <= 640 ? bName : `🗺️ ${bName}`;
      el.hudMeters.textContent = `${hud.meters} 米`;
      el.hudBest.textContent = `${hud.bestMeters} 米`;
      el.hudHpText.textContent = `${hud.hp}/${hud.maxHp}`;
      const hpPct = Math.max(0, Math.min(100, (hud.hp / hud.maxHp) * 100));
      el.hudHpBar.style.width = `${hpPct}%`;
      el.hudHpBar.classList.toggle('low', hpPct <= 30);
      el.hudKills.textContent = String(hud.kills);
      el.hudBosses.textContent = String(hud.bossesDefeated || 0);
      el.hudCoins.textContent = String(hud.coinsEarned);

      const ready = hud.skillCharge >= 100;
      el.vbtnSkill.classList.toggle('ready', ready);
      el.vbtnSkillPct.textContent = ready ? 'READY' : `${hud.skillCharge}%`;
    },
    onRunEnd(result) {
      closeChestQuizModal();
      syncDailyRollover(state);
      const prevBest = state.bestMeters;
      if (result.meters > state.bestMeters) {
        state.bestMeters = result.meters;
      }
      state.coins += result.coinsEarned;
      state.daily.bestRunMeters = Math.max(state.daily.bestRunMeters || 0, result.meters);
      state.daily.bossesDefeated = (state.daily.bossesDefeated || 0) + (result.bossesDefeated || 0);

      if (result.killsByType) {
        Object.keys(result.killsByType).forEach((k) => {
          state.bestiaryKills[k] = (state.bestiaryKills[k] || 0) + result.killsByType[k];
        });
      }

      saveState();
      renderHeader();
      checkBossReadyToast();

      el.summaryMeters.textContent = `${result.meters} 米`;
      el.summaryKills.textContent = `${result.kills} 隻`;
      el.summaryBosses.textContent = `${result.bossesDefeated || 0} 隻`;
      el.summaryCoins.textContent = `+${result.coinsEarned} 💰`;
      el.summaryRecordBadge.classList.toggle('hidden', !(result.meters > prevBest && result.meters > 0));

      const nextHp = 100 + state.level * 30 + getGearBonuses().hpBonus;
      const nextAtk = 12 + state.level * 7 + getGearBonuses().atkBonus;
      const frontier = getFrontierChapter();
      if (isChapterBossReady(frontier)) {
        el.summaryPowerTip.textContent = `🔥 跑步與答題條件已齊備！返學堂撳發光「🔥 可戰魔王！」挑戰「${frontier.bossName}」（非強制）！`;
      } else {
        el.summaryPowerTip.textContent = `🏃 出擊完成！再答啱 3 題儲元素珠又可以出擊（升下一級體力 ${nextHp} · 攻擊 ${nextAtk}），儲夠金幣仲可以撳「🎭 換角色」換新造型或小拍檔！`;
      }

      el.summaryLead.textContent = `勇者今次衝咗 ${result.meters} 米！返學堂繼續答題賺 EXP 升級啦！`;

      el.btnReturnRetry.textContent = '📚 返去學堂繼續答題！';

      el.runSummaryModal.classList.remove('hidden');
    }
  });

  function startMonsterRun(isPenaltyRun) {
    currentRunWasPenalty = isPenaltyRun;
    if (sortieTimer) {
      clearTimeout(sortieTimer);
      sortieTimer = null;
    }
    const wasMaxCharge = (state.sortieCharge || 0) >= 3;
    const runSubjects = Array.isArray(state.sortieSubjects) ? state.sortieSubjects.slice(0, 3) : [];
    const feverActive = (state.streak || 0) >= 5;
    state.sortieCharge = 0;
    state.sortieSubjects = [];
    saveState();
    renderHeader();

    if (el.hudBuffsPill) {
      const compact = window.innerWidth <= 640;
      const buffParts = [];
      if (runSubjects.includes('chinese')) buffParts.push('📜闊劍');
      if (runSubjects.includes('english')) buffParts.push('⚡閃電');
      const mathCnt = runSubjects.filter((s) => s === 'math').length;
      if (mathCnt > 0) buffParts.push(mathCnt > 1 ? `🛡️盾×${mathCnt}` : '🛡️護盾');
      if (runSubjects.includes('humanities') || runSubjects.includes('gs')) buffParts.push('🧲磁鐵');
      if (runSubjects.includes('science')) buffParts.push('🌱回血');
      if (new Set(runSubjects).size >= 3) buffParts.push(compact ? '🌈共鳴' : '🌈三科共鳴');
      if (feverActive) buffParts.push('🔥FEVER');
      el.hudBuffsPill.textContent = buffParts.join(compact ? '·' : ' · ');
      el.hudBuffsPill.classList.toggle('hidden', buffParts.length === 0);
    }

    if (toastTimer) {
      clearTimeout(toastTimer);
      toastTimer = null;
    }
    el.levelupToast.classList.add('hidden');
    document.body.classList.add('runner-active');
    el.chapterBanner.classList.add('hidden');
    el.quizScreen.classList.add('hidden');
    el.runnerScreen.classList.remove('hidden');

    const role = getActiveRole();
    const { gear } = getHeroStats();
    const petInfo = getActivePet();
    const startCh = getSelectedStartChapter();

    runner.start({
      level: state.level,
      bestMeters: state.bestMeters,
      gearHpBonus: gear.hpBonus,
      gearAtkBonus: gear.atkBonus,
      gearSpeedBonus: gear.speedBonus,
      vipActive: state.vipActive,
      dragonEquipped: state.dragonEquipped,
      thunderSwordEquipped: state.vipActive,
      capeEquipped: state.level >= 4 || state.vipActive,
      roleId: role.id,
      petId: petInfo ? petInfo.pet.id : '',
      petLevel: petInfo ? petInfo.level : 1,
      startMeter: startCh.startMeter,
      initialSkillCharge: (wasMaxCharge || feverActive) ? 100 : 50,
      examTheme: isExamModeActive(),
      sortieSubjects: runSubjects,
      feverActive
    });
  }

  // ==================== Chapter Map Modal ====================
  function renderChapterMap() {
    el.mapChaptersList.innerHTML = '';
    const examOn = isExamModeActive();
    const mStats = getBankMasteryStats(examOn);
    const mPct = mStats.total > 0 ? Math.round((mStats.done / mStats.total) * 100) : 0;
    const covBox = document.createElement('div');
    covBox.className = 'exam-coverage-summary map-coverage-box';
    const covPills = mStats.coreSubjs
      .map((s) => {
        const b = mStats.bySubj[s] || { done: 0, total: 0 };
        return `<span class="cov-subj-pill">${SUBJECT_LABELS[s]} ${b.done}/${b.total}</span>`;
      })
      .join('');
    covBox.innerHTML = `
      <div class="cov-head">
        <strong>${examOn ? '❄️ 1月考題溫習完成度' : '📚 一般題庫溫習完成度'}：${mStats.done} / ${mStats.total} 題（${mPct}%）</strong>
        <span class="cov-tip">未溫題目優先出</span>
      </div>
      <div class="progress-track" style="margin:5px 0 6px;">
        <div class="progress-fill exp" style="width:${mPct}%;"></div>
      </div>
      <div class="cov-pills-row">${covPills}</div>
    `;
    el.mapChaptersList.appendChild(covBox);
    CHAPTER_DEFS.forEach((ch) => {
      const unlocked = isChapterUnlocked(ch);
      const cleared = isChapterCleared(ch);
      const claimed = state.chaptersClaimed.includes(ch.id);
      const isStart = state.selectedStartChapter === ch.id;

      const card = document.createElement('div');
      card.className = 'chapter-card' + (isStart ? ' active-start' : '') + (!unlocked ? ' locked' : '');

      const prog = getChapterSubjectProgress(ch);
      const ansOk = prog.allOk;
      const metOk = (state.bestMeters || 0) >= ch.targetMeters;
      const bossOk = Boolean((state.bossQuizCleared || {})[ch.id]);

      let actionsHtml = '';
      if (!unlocked) {
        actionsHtml = `<span style="font-size:0.8rem;font-weight:800;color:var(--text-muted);">🔒 需完成第 ${ch.id - 1} 章所有目標解鎖</span>`;
      } else {
        const startBtn = isStart
          ? '<span class="chapter-pill done">🚩 目前出發點</span>'
          : `<button type="button" class="btn btn-sm btn-primary" data-set-start="${ch.id}">🚩 設為出發點 (${ch.startMeter}m)</button>`;
        const bossReady = ansOk && metOk && !bossOk;
        const duelBtn = `<button type="button" class="btn btn-sm btn-coral${bossReady ? ' boss-ready-glow' : ''}" data-start-duel="${ch.id}">${bossOk ? (examOn ? '📝 再戰考卷王' : '🏰 再戰魔王') : bossReady ? (examOn ? '🔥 戰考卷王！' : '🔥 可戰魔王！') : (examOn ? '📝 挑戰考卷魔王' : '🏰 挑戰魔王問答')}</button>`;
        const claimBtn = cleared && !claimed
          ? `<button type="button" class="btn btn-sm btn-amber" data-claim-chapter="${ch.id}">🎁 領取通關大獎 +${ch.rewardCoins}💰</button>`
          : cleared
            ? '<span style="font-size:0.78rem;font-weight:800;color:var(--green);">✅ 已通關領賞</span>'
            : '';
        actionsHtml = `${startBtn} ${duelBtn} ${claimBtn}`;
      }

      const mapSubjParts = prog.subjects.map((s) => `${SHORT_SUBJ_NAMES[s]}${Math.min(prog.perTarget, prog.counts[s])}`).join('·');
      const mapSubjText = ansOk
        ? `${prog.subjectCountLabel}各 ${prog.perTarget} 題 ✅`
        : `目標：${prog.subjectCountLabel}各 ${prog.perTarget} 題｜而家 ${mapSubjParts}`;

      const bossLabel = examOn ? `${ch.bossName}（考試題）` : ch.bossName;
      card.innerHTML = `
        <div class="role-card-top">
          <div class="role-portrait">${window.HeroSprites.buildMonsterSvg(ch.bossKind, 46, !unlocked)}</div>
          <div>
            <div class="shop-item-title">${ch.title}</div>
            <div class="shop-item-desc">守關首領：${bossLabel} · 出發點 ${ch.startMeter}m · 魔王${prog.subjectCountLabel} ${prog.subjects.length} 盾</div>
          </div>
        </div>
        <div class="chapter-goal-list">
          <span class="chapter-pill ${ansOk ? 'done' : ''}">📝 ${mapSubjText}</span>
          <span class="chapter-pill ${metOk ? 'done' : ''}">🏃 遠征 ${Math.min(state.bestMeters || 0, ch.targetMeters)}/${ch.targetMeters}m</span>
          <span class="chapter-pill ${bossOk ? 'done' : ''}">🏰 魔王戰 ${bossOk ? '✅' : '未通過'}</span>
        </div>
        <div class="upgrade-row">${actionsHtml}</div>
      `;
      el.mapChaptersList.appendChild(card);
    });
  }

  el.mapChaptersList.addEventListener('click', (e) => {
    const startBtn = e.target.closest('button[data-set-start]');
    if (startBtn) {
      const id = Number(startBtn.dataset.setStart);
      const ch = CHAPTER_DEFS.find((c) => c.id === id);
      if (ch && isChapterUnlocked(ch)) {
        state.selectedStartChapter = ch.id;
        window.GameAudio.playCorrect();
        saveState();
        renderHeader();
        renderChapterMap();
        showToast(`🚩 已設定從「${ch.title}」(${ch.startMeter}m) 出發！`);
      }
      return;
    }

    const duelBtn = e.target.closest('button[data-start-duel]');
    if (duelBtn) {
      const id = Number(duelBtn.dataset.startDuel);
      const ch = CHAPTER_DEFS.find((c) => c.id === id);
      if (ch) {
        el.mapModal.classList.add('hidden');
        openBossQuiz(ch);
      }
      return;
    }

    const claimBtn = e.target.closest('button[data-claim-chapter]');
    if (claimBtn) {
      const id = Number(claimBtn.dataset.claimChapter);
      const ch = CHAPTER_DEFS.find((c) => c.id === id);
      if (!ch || !isChapterCleared(ch) || state.chaptersClaimed.includes(ch.id)) return;
      state.chaptersClaimed.push(ch.id);
      state.coins += ch.rewardCoins;
      const leveledUp = addExpAndCheckLevelUp(ch.rewardExp);
      window.GameAudio.playNewRecord();
      saveState();
      renderHeader();
      renderChapterMap();
      showToast(leveledUp ? `🎉 通關「${ch.title}」升級 Lv.${state.level}！` : `🎁 獲得章節通關大獎 +${ch.rewardCoins} 💰、+${ch.rewardExp} EXP！`);
    }
  });

  // ==================== Boss Quiz Duel Modal ====================
  let bqConfettiRaf = null;
  let bqFxTimer = null;

  function stopBossConfetti() {
    if (bqConfettiRaf) {
      cancelAnimationFrame(bqConfettiRaf);
      bqConfettiRaf = null;
    }
    if (el.bqConfettiCanvas) {
      const ctx = el.bqConfettiCanvas.getContext('2d');
      if (ctx) ctx.clearRect(0, 0, el.bqConfettiCanvas.width, el.bqConfettiCanvas.height);
    }
  }

  function launchBossVictoryConfetti() {
    stopBossConfetti();
    const canvas = el.bqConfettiCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const w = Math.max(300, canvas.clientWidth || 440);
    const h = Math.max(260, canvas.clientHeight || 500);
    canvas.width = w;
    canvas.height = h;

    const palette = ['#facc15', '#38bdf8', '#34d399', '#f43f5e', '#a78bfa', '#fb923c'];
    const pieces = Array.from({ length: 56 }, (_, i) => ({
      x: w * (0.18 + Math.random() * 0.64),
      y: h * 0.28 + (Math.random() - 0.5) * 30,
      vx: (Math.random() - 0.5) * 260,
      vy: -170 - Math.random() * 210,
      size: 6 + (i % 5) * 1.6,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 9,
      color: palette[i % palette.length]
    }));

    const startTs = performance.now();
    let prevTs = startTs;
    const step = (now) => {
      const dt = Math.min(0.05, (now - prevTs) / 1000);
      prevTs = now;
      const elapsed = (now - startTs) / 1000;
      ctx.clearRect(0, 0, w, h);
      if (elapsed > 2.7) {
        bqConfettiRaf = null;
        return;
      }
      const alpha = elapsed > 2.0 ? Math.max(0, 1 - (elapsed - 2.0) / 0.7) : 1;
      ctx.save();
      ctx.globalAlpha = alpha;
      pieces.forEach((p) => {
        p.vy += 420 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vrot * dt;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size * 0.6, -p.size * 0.35, p.size * 1.2, p.size * 0.7);
        ctx.restore();
      });
      ctx.restore();
      bqConfettiRaf = requestAnimationFrame(step);
    };
    bqConfettiRaf = requestAnimationFrame(step);
  }

  function playBossDuelAnim(isHeroHit) {
    if (bqFxTimer) {
      clearTimeout(bqFxTimer);
      bqFxTimer = null;
    }
    const heroEl = el.bqHeroFighter;
    const bossEl = el.bqBossFighter;
    const beamEl = el.bqFxBeam;
    const floatEl = el.bqFxFloater;
    if (heroEl) heroEl.classList.remove('hero-attack-lunge', 'hero-hit-shake');
    if (bossEl) bossEl.classList.remove('boss-attack-lunge', 'boss-hit-shake');
    if (beamEl) beamEl.classList.remove('hero-shot', 'boss-shot');
    if (floatEl) floatEl.className = 'bq-fx-floater hidden';

    if (heroEl) void heroEl.offsetWidth;

    if (isHeroHit) {
      if (heroEl) heroEl.classList.add('hero-attack-lunge');
      if (beamEl) beamEl.classList.add('hero-shot');
      if (bossEl) bossEl.classList.add('boss-hit-shake');
      if (floatEl) {
        floatEl.textContent = '💥 破盾暴擊 -1！';
        floatEl.className = 'bq-fx-floater hit-boss';
      }
    } else {
      if (bossEl) bossEl.classList.add('boss-attack-lunge');
      if (beamEl) beamEl.classList.add('boss-shot');
      if (heroEl) heroEl.classList.add('hero-hit-shake');
      if (floatEl) {
        floatEl.textContent = '💔 魔王反擊 -1❤️';
        floatEl.className = 'bq-fx-floater hit-hero';
      }
    }

    bqFxTimer = setTimeout(() => {
      if (heroEl) heroEl.classList.remove('hero-attack-lunge', 'hero-hit-shake');
      if (bossEl) bossEl.classList.remove('boss-attack-lunge', 'boss-hit-shake');
      if (beamEl) beamEl.classList.remove('hero-shot', 'boss-shot');
      if (floatEl) floatEl.classList.add('hidden');
    }, 880);
  }

  function clearBossQuizTimer() {
    if (bqState.timerId) {
      clearInterval(bqState.timerId);
      bqState.timerId = null;
    }
    if (bqState.nextTimerId) {
      clearTimeout(bqState.nextTimerId);
      bqState.nextTimerId = null;
    }
  }

  function closeBossQuizModal() {
    clearBossQuizTimer();
    stopBossConfetti();
    bqState.active = false;
    closePassageModal();
    el.bossQuizModal.classList.add('hidden');
    if (window.GameAudio && window.GameAudio.stopSpeech) {
      window.GameAudio.stopSpeech();
    }
  }

  function pickBossQuestion(ch, targetSubject) {
    const examOn = isExamModeActive();
    const activeCore = getActiveCoreSubjects();
    const subj = activeCore.includes(targetSubject) ? targetSubject : activeCore[0];
    if (examOn) {
      if (subj === 'math' && typeof window.P2_EXAM_PACK.generate === 'function' && Math.random() < 0.35) {
        const dyn = window.P2_EXAM_PACK.generate('math', ch.quizStars);
        if (dyn && dyn.subject === 'math') return dyn;
      }
    } else if ((subj === 'math' || subj === 'english') && window.P2QuestionGenerator && Math.random() < 0.35) {
      const dyn = window.P2QuestionGenerator.generate(subj, ch.quizStars);
      if (dyn && dyn.subject === subj) return dyn;
    }
    const rawBank = examOn ? window.P2_EXAM_PACK.questions : (window.P2_QUESTIONS || []);
    const sourceBank = rawBank.filter((q) => q && q.type !== 'order' && Array.isArray(q.options) && q.options.length === 4);
    const subjPool = sourceBank.filter((q) => q.subject === subj && (q.stars || 1) <= ch.quizStars);
    const basePool = subjPool.length > 0 ? subjPool : sourceBank.filter((q) => q.subject === subj);
    const minStar = Math.max(1, (ch.quizStars || 1) - 1);
    const freshHigh = basePool.filter((q) => (q.stars || 1) >= minStar && !bqState.usedIds.includes(q.id));
    const fresh = basePool.filter((q) => !bqState.usedIds.includes(q.id));
    const list = freshHigh.length > 0 ? freshHigh : fresh.length > 0 ? fresh : basePool;
    const chosen = list[Math.floor(Math.random() * list.length)] || sourceBank[0];
    if (chosen && chosen.id) bqState.usedIds.push(chosen.id);
    return chosen;
  }

  function renderBossSubjectShields() {
    if (!el.bqSubjectShields) return;
    const cleared = bqState.clearedSubjects || [];
    const currentSubj = bqState.question && bqState.bossHp > 0 ? bqState.question.subject : null;
    const shieldSubjects = (bqState.allSubjects && bqState.allSubjects.length > 0) ? bqState.allSubjects : getActiveCoreSubjects();
    el.bqSubjectShields.innerHTML = shieldSubjects.map((s) => {
      const name = SHORT_SUBJ_NAMES[s] || s;
      if (cleared.includes(s)) {
        return `<span class="bq-shield-pill cleared">✅${name}</span>`;
      }
      if (s === currentSubj) {
        return `<span class="bq-shield-pill current">🎯${name}</span>`;
      }
      return `<span class="bq-shield-pill">🛡️${name}</span>`;
    }).join('');
  }

  function renderBossQuizHud() {
    const ch = bqState.chapter;
    if (!ch) return;
    const role = getActiveRole();
    const petInfo = getActivePet();
    const examOn = isExamModeActive();
    el.bqTitle.textContent = examOn ? `❄️ 第 ${ch.id} 章 時間考卷大魔王戰` : `🏰 第 ${ch.id} 章魔王問答決戰`;
    el.bqHeroSvg.innerHTML = window.HeroSprites.buildRoleSvg(role.id, 52, {
      level: state.level,
      vipActive: state.vipActive,
      petId: petInfo ? petInfo.pet.id : '',
      examTheme: examOn
    });
    el.bqHeroHearts.textContent = '❤️'.repeat(Math.max(0, bqState.heroHearts)) + '🤍'.repeat(Math.max(0, 3 - bqState.heroHearts));
    el.bqBossSvg.innerHTML = window.HeroSprites.buildMonsterSvg(ch.bossKind, 56, false, { examTheme: examOn });
    el.bqBossName.textContent = examOn ? `📝 時間考卷大魔王 · ${ch.bossName}` : ch.bossName;
    const hpPct = Math.max(0, Math.round((bqState.bossHp / bqState.bossMaxHp) * 100));
    el.bqBossHpBar.style.width = `${hpPct}%`;
    el.bqBossHpText.textContent = `HP ${Math.max(0, bqState.bossHp)} / ${bqState.bossMaxHp}`;
    renderBossSubjectShields();
  }

  const BOSS_TIME_BY_SUBJECT = {
    math:       { 1: 35, 2: 45, 3: 60 },
    english:    { 1: 30, 2: 40, 3: 50 },
    chinese:    { 1: 25, 2: 35, 3: 45 },
    gs:         { 1: 25, 2: 32, 3: 40 },
    humanities: { 1: 25, 2: 32, 3: 40 },
    science:    { 1: 25, 2: 32, 3: 40 },
    custom:     { 1: 25, 2: 32, 3: 40 }
  };

  function getBossQuestionMaxTime(q) {
    if (!q) return 35;
    const stars = q.stars === 3 ? 3 : q.stars === 2 ? 2 : 1;
    const table = BOSS_TIME_BY_SUBJECT[q.subject] || BOSS_TIME_BY_SUBJECT.gs;
    const baseSec = table[stars] || 35;
    const longBonus = String(q.q || '').length >= 36 ? 5 : 0;
    const passageBonus = resolveQuestionPassage(q) ? 25 : 0;
    return baseSec + longBonus + passageBonus;
  }

  function nextBossQuizQuestion() {
    if (!bqState.active) return;
    clearBossQuizTimer();
    closePassageModal();
    if (el.bqFxFloater) el.bqFxFloater.classList.add('hidden');
    const targetSubj = (bqState.subjectQueue && bqState.subjectQueue[0]) || CORE_SUBJECTS[0];
    const q = pickBossQuestion(bqState.chapter, targetSubj);
    const maxSec = getBossQuestionMaxTime(q);
    bqState.question = q;
    bqState.locked = false;
    bqState.maxTime = maxSec;
    bqState.timeLeft = maxSec;
    renderBossSubjectShields();

    const subjLabel = SUBJECT_LABELS[q.subject] || q.subject;
    el.bqQuestionTopic.textContent = `${subjLabel} · ${q.topic}`;
    if (el.bqQuestionStars) {
      const s = q.stars === 3 ? 3 : q.stars === 2 ? 2 : 1;
      el.bqQuestionStars.textContent = s === 3 ? '⭐⭐⭐ 挑戰' : s === 2 ? '⭐⭐ 進階' : '⭐ 初階';
    }

    const bqPassage = resolveQuestionPassage(q);
    if (el.bqPassageBox) {
      el.bqPassageBox.classList.toggle('hidden', !bqPassage);
      if (bqPassage) {
        if (el.bqPassageTitle) el.bqPassageTitle.textContent = `📖 ${bqPassage.title || '閱讀原文'}`;
        if (el.bqPassageBody) {
          el.bqPassageBody.textContent = bqPassage.text;
          el.bqPassageBody.scrollTop = 0;
        }
      }
    }

    el.bqQuestionText.innerHTML = formatQuestionWithTraps(q.q);
    el.bqFeedback.classList.add('hidden');
    el.bqFeedback.className = 'quiz-feedback hidden';
    el.bqFeedback.innerHTML = '';

    const letters = ['A', 'B', 'C', 'D'];
    el.bqOpts.forEach((btn, idx) => {
      btn.disabled = false;
      btn.classList.remove('correct', 'wrong');
      btn.querySelector('.option-letter').textContent = letters[idx];
      btn.querySelector('.option-label').textContent = q.options[idx] || '';
    });

    el.bqTimerText.textContent = `⏱️ ${maxSec} 秒`;
    el.bqTimerBar.style.width = '100%';
    el.bqTimerBar.classList.remove('urgent');

    bqState.timerId = setInterval(() => {
      if (!bqState.active || bqState.locked) return;
      bqState.timeLeft = Math.max(0, bqState.timeLeft - 0.2);
      const sec = Math.ceil(bqState.timeLeft);
      el.bqTimerText.textContent = `⏱️ ${sec} 秒`;
      el.bqTimerBar.style.width = `${Math.max(0, (bqState.timeLeft / bqState.maxTime) * 100)}%`;
      el.bqTimerBar.classList.toggle('urgent', bqState.timeLeft <= 6);
      if (bqState.timeLeft <= 0) {
        handleBossQuizAnswer(-1);
      }
    }, 200);
  }

  function handleBossQuizAnswer(selectedIndex) {
    if (!bqState.active || bqState.locked || !bqState.question) return;
    bqState.locked = true;
    clearBossQuizTimer();

    const q = bqState.question;
    const ch = bqState.chapter;
    const isCorrect = selectedIndex === q.answer;
    el.bqOpts.forEach((btn) => { btn.disabled = true; });

    if (el.bqPassageBody && el.bqPassageBox && !el.bqPassageBox.classList.contains('hidden')) {
      highlightPassageEvidence(q, el.bqPassageBody);
    }
    playBossDuelAnim(isCorrect);

    const subjKey = q.subject && state.statsBySubject[q.subject] ? q.subject : null;
    if (subjKey) state.statsBySubject[subjKey].total += 1;

    if (isCorrect) {
      el.bqOpts[selectedIndex].classList.add('correct');
      if (subjKey) state.statsBySubject[subjKey].right += 1;
      recordMasteredQuestion(q);
      state.totalAnsweredRight = (state.totalAnsweredRight || 0) + 1;
      if (!Array.isArray(bqState.subjectQueue)) bqState.subjectQueue = [];
      if (!Array.isArray(bqState.clearedSubjects)) bqState.clearedSubjects = [];
      const qSubjIdx = bqState.subjectQueue.indexOf(q.subject);
      if (qSubjIdx !== -1) bqState.subjectQueue.splice(qSubjIdx, 1);
      if (q.subject && !bqState.clearedSubjects.includes(q.subject)) {
        bqState.clearedSubjects.push(q.subject);
      }
      bqState.bossHp = bqState.subjectQueue.length;
      renderBossQuizHud();

      if (bqState.bossHp <= 0) {
        // Boss Victory!
        state.bossQuizCleared[ch.id] = true;
        syncDailyRollover(state);
        state.daily.bossesDefeated = (state.daily.bossesDefeated || 0) + 1;
        let winCoins = 50 * ch.id;
        let winExp = 40 * ch.id;
        const firstClear = isChapterCleared(ch) && !state.chaptersClaimed.includes(ch.id);
        if (firstClear) {
          state.chaptersClaimed.push(ch.id);
          winCoins += ch.rewardCoins;
          winExp += ch.rewardExp;
        }
        state.coins += winCoins;
        const leveledUp = addExpAndCheckLevelUp(winExp);

        // Auto advance selectedStartChapter if newly unlocked
        const nextCh = CHAPTER_DEFS.find((c) => c.id === ch.id + 1);
        if (nextCh && isChapterUnlocked(nextCh) && state.selectedStartChapter < nextCh.id) {
          state.selectedStartChapter = nextCh.id;
        }

        window.GameAudio.playNewRecord();
        launchBossVictoryConfetti();
        saveState();
        renderHeader();

        const subjCountTxt = (bqState.allSubjects && bqState.allSubjects.length === 5) ? '五科' : '四科';
        el.bqFeedback.className = 'quiz-feedback success';
        el.bqFeedback.innerHTML = `
          <span>🏆 ${subjCountTxt}全破！恭喜擊敗「${ch.bossName}」！${firstClear ? '連同通關大獎 ' : ''}獲得 +${winCoins} 💰、+${winExp} EXP${leveledUp ? `（升到 Lv.${state.level}！）` : '！'}</span>
          <button id="btn-bq-finish" type="button" class="btn btn-green btn-sm">🎉 完成試煉！</button>
        `;
        el.bqFeedback.classList.remove('hidden');
        document.getElementById('btn-bq-finish').addEventListener('click', closeBossQuizModal);
        return;
      }

      window.GameAudio.playMonsterHit();
      saveState();
      renderHeader();
      el.bqFeedback.className = 'quiz-feedback success';
      el.bqFeedback.innerHTML = `<div class="bq-feedback-actions"><span>💥 擊破「${FULL_SUBJ_NAMES[q.subject] || ''}」護盾！剩餘 ${bqState.bossHp} / ${bqState.bossMaxHp} 盾！${q.hint ? `💡 ${escapeHtml(q.hint)}` : ''}</span>${q.hint ? '<button type="button" class="btn-speak-inline no-float" data-speak-bq-hint aria-label="朗讀貼士">🔊 聽貼士</button>' : ''}</div>`;
      el.bqFeedback.classList.remove('hidden');
      clearBossQuizTimer();
      bqState.nextTimerId = setTimeout(() => nextBossQuizQuestion(), q.hint ? 1650 : 900);
    } else {
      if (selectedIndex >= 0 && el.bqOpts[selectedIndex]) {
        el.bqOpts[selectedIndex].classList.add('wrong');
      }
      if (el.bqOpts[q.answer]) {
        el.bqOpts[q.answer].classList.add('correct');
      }
      if (Array.isArray(bqState.subjectQueue) && bqState.subjectQueue.length > 1) {
        bqState.subjectQueue.push(bqState.subjectQueue.shift());
      }
      window.GameAudio.playHurt();
      bqState.heroHearts -= 1;
      saveState();
      renderBossQuizHud();

      if (bqState.heroHearts <= 0) {
        el.bqFeedback.className = 'quiz-feedback sortie';
        el.bqFeedback.innerHTML = `
          <div class="bq-feedback-actions">
            <span>💔 勇者體力耗盡！正確答案係「${escapeHtml(q.options[q.answer])}」。💡 ${escapeHtml(q.hint || '')}</span>
            ${q.hint ? '<button type="button" class="btn-speak-inline no-float" data-speak-bq-hint aria-label="朗讀貼士">🔊 聽貼士</button>' : ''}
            <button id="btn-bq-retreat" type="button" class="btn btn-coral btn-sm">🔄 返去繼續練功！</button>
          </div>
        `;
        el.bqFeedback.classList.remove('hidden');
        document.getElementById('btn-bq-retreat').addEventListener('click', closeBossQuizModal);
        return;
      }

      el.bqFeedback.className = 'quiz-feedback sortie';
      el.bqFeedback.innerHTML = `<div class="bq-feedback-actions"><span>${selectedIndex === -1 ? '⏰ 超時啦！' : '❌ 魔王護盾未破！'}「${FULL_SUBJ_NAMES[q.subject] || ''}」稍後會再考一題！💡 貼士：${escapeHtml(q.hint || '')}</span>${q.hint ? '<button type="button" class="btn-speak-inline no-float" data-speak-bq-hint aria-label="朗讀貼士">🔊 聽貼士</button>' : ''}</div>`;
      el.bqFeedback.classList.remove('hidden');
      clearBossQuizTimer();
      bqState.nextTimerId = setTimeout(() => nextBossQuizQuestion(), 1850);
    }
  }

  function openBossQuiz(targetChapter) {
    if (isResting()) {
      showToast(`🛌 睇緊提示思考中，仲有 ${Math.ceil((state.restUntil - Date.now()) / 1000)} 秒，倒數完再補答先可以挑戰魔王戰！`);
      return;
    }
    if (hasActiveMakeup()) {
      showToast('💡 請先完成目前呢題補答，再挑戰魔王戰！');
      return;
    }
    const ch = targetChapter || getFrontierChapter();
    if (!isChapterUnlocked(ch)) {
      showToast(`🔒 請先解鎖「${ch.title}」！`);
      return;
    }
    const prog = getChapterSubjectProgress(ch);
    const metOk = (state.bestMeters || 0) >= ch.targetMeters;
    if ((!prog.allOk || !metOk) && !(state.bossQuizCleared || {})[ch.id]) {
      showToast(`🏰 挑戰「${ch.bossName}」唔可以偏科！${prog.subjectCountLabel}需各答啱 ${prog.perTarget} 題（${prog.allOk ? '已達標 ✅' : prog.missingText}）及遠征 ${Math.min(state.bestMeters || 0, ch.targetMeters)}/${ch.targetMeters}m！`);
      return;
    }
    clearBossQuizTimer();
    stopBossConfetti();
    const activeCore = getActiveCoreSubjects();
    const deck = shuffleList(activeCore);
    bqState = {
      active: true,
      chapter: ch,
      bossHp: deck.length,
      bossMaxHp: deck.length,
      heroHearts: 3,
      timerId: null,
      nextTimerId: null,
      timeLeft: 35,
      maxTime: 35,
      locked: false,
      question: null,
      usedIds: [],
      allSubjects: activeCore.slice(),
      subjectQueue: deck,
      clearedSubjects: []
    };
    renderBossQuizHud();
    el.bossQuizModal.classList.remove('hidden');
    nextBossQuizQuestion();
  }

  // ==================== Bestiary & Achievements Modal ====================
  function renderBestiaryModal() {
    el.bestiaryTabMonsters.classList.toggle('active', activeBestiaryTab === 'monsters');
    el.bestiaryTabAch.classList.toggle('active', activeBestiaryTab === 'ach');
    el.bestiaryGrid.innerHTML = '';

    if (activeBestiaryTab === 'ach') {
      ACHIEVEMENT_DEFS.forEach((ach) => {
        const done = ach.check(state);
        const claimed = state.achievementsClaimed.includes(ach.id);
        const card = document.createElement('div');
        card.className = 'shop-item' + (done ? ' vip-item' : '');

        let btnHtml = '';
        if (claimed) {
          btnHtml = '<span style="font-size:0.8rem;font-weight:800;color:var(--green);">✅ 已領取成就賞</span>';
        } else if (done) {
          btnHtml = `<button type="button" class="btn btn-sm btn-amber" data-claim-ach="${ach.id}">🎁 領取 +${ach.rewardCoins} 💰${ach.rewardExp > 0 ? ` · +${ach.rewardExp} EXP` : ''}</button>`;
        } else {
          btnHtml = `<span style="font-size:0.8rem;font-weight:800;color:var(--text-muted);">進度：${ach.progress(state)}</span>`;
        }

        card.innerHTML = `
          <div>
            <div class="shop-item-title">${ach.title}</div>
            <div class="shop-item-desc">${ach.desc}（賞 +${ach.rewardCoins} 💰${ach.rewardExp > 0 ? ` +${ach.rewardExp} EXP` : ''}）</div>
          </div>
          <div>${btnHtml}</div>
        `;
        el.bestiaryGrid.appendChild(card);
      });
      return;
    }

    BESTIARY_ENTRIES.forEach((entry) => {
      const kills = state.bestiaryKills[entry.id] || 0;
      const unlocked = kills > 0;
      const claimed = state.bestiaryClaimed.includes(entry.id);
      const card = document.createElement('div');
      card.className = 'shop-item' + (unlocked && entry.id.startsWith('boss_') ? ' vip-item' : '');

      let btnHtml = '';
      if (!unlocked) {
        btnHtml = `<span style="font-size:0.78rem;font-weight:700;color:var(--text-muted);">🔒 條件：${entry.zone}</span>`;
      } else if (!claimed) {
        btnHtml = `<button type="button" class="btn btn-sm btn-amber" data-claim-bestiary="${entry.id}">🎁 領取首勝賞 +${entry.rewardCoins} 💰</button>`;
      } else {
        btnHtml = `<span style="font-size:0.8rem;font-weight:800;color:var(--green);">✅ 已收錄（已擊敗 ${kills} 次）</span>`;
      }

      card.innerHTML = `
        <div class="role-card-top">
          <div class="role-portrait">${window.HeroSprites.buildMonsterSvg(entry.id, 46, !unlocked)}</div>
          <div>
            <div class="shop-item-title">${unlocked ? entry.name : '❓ 神秘怪獸 (' + entry.zone + ')'}</div>
            <div class="shop-item-desc">${unlocked ? entry.bio : '衝鋒遇見並擊敗一次即可點亮彩色圖鑑卡！'}</div>
          </div>
        </div>
        <div>${btnHtml}</div>
      `;
      el.bestiaryGrid.appendChild(card);
    });
  }

  el.bestiaryGrid.addEventListener('click', (e) => {
    const bBtn = e.target.closest('button[data-claim-bestiary]');
    if (bBtn) {
      const entry = BESTIARY_ENTRIES.find((b) => b.id === bBtn.dataset.claimBestiary);
      if (!entry || state.bestiaryClaimed.includes(entry.id) || (state.bestiaryKills[entry.id] || 0) <= 0) return;
      state.bestiaryClaimed.push(entry.id);
      state.coins += entry.rewardCoins;
      window.GameAudio.playLevelUp();
      saveState();
      renderHeader();
      renderBestiaryModal();
      showToast(`📖 圖鑑首勝賞！獲得 +${entry.rewardCoins} 💰！`);
      return;
    }

    const aBtn = e.target.closest('button[data-claim-ach]');
    if (aBtn) {
      const ach = ACHIEVEMENT_DEFS.find((a) => a.id === aBtn.dataset.claimAch);
      if (!ach || state.achievementsClaimed.includes(ach.id) || !ach.check(state)) return;
      state.achievementsClaimed.push(ach.id);
      state.coins += ach.rewardCoins;
      const leveledUp = ach.rewardExp > 0 ? addExpAndCheckLevelUp(ach.rewardExp) : false;
      window.GameAudio.playNewRecord();
      saveState();
      renderHeader();
      renderBestiaryModal();
      showToast(leveledUp ? `🎉 完成「${ach.title}」並升級 Lv.${state.level}！` : `🏆 領取成就賞 +${ach.rewardCoins} 💰！`);
    }
  });

  // ==================== Role & Companion Buddy Gallery Modal ====================
  function renderRoles() {
    el.roleCoinsDisplay.textContent = String(state.coins);
    if (el.roleTabHeroes) el.roleTabHeroes.classList.toggle('active', activeRoleTab === 'heroes');
    if (el.roleTabPets) el.roleTabPets.classList.toggle('active', activeRoleTab === 'pets');
    el.roleCardsGrid.innerHTML = '';

    if (activeRoleTab === 'pets') {
      const activePet = getActivePet();
      const autoLv = getAutoPetLevel();
      PET_DEFS.forEach((pet) => {
        const card = document.createElement('div');
        const unlocked = pet.vipOnly ? state.vipActive : state.ownedPets.includes(pet.id);
        const equipped = Boolean(activePet && activePet.pet.id === pet.id);
        card.className = 'shop-item' + (pet.vipOnly ? ' vip-item' : '') + (equipped ? ' selected-role' : '');

        let actionHtml = '';
        if (!unlocked) {
          actionHtml = pet.vipOnly
            ? `<button type="button" class="btn btn-sm btn-amber" data-pet-id="${pet.id}">👑 VIP 解鎖（HK$8/月起）</button>`
            : `<button type="button" class="btn btn-sm btn-amber" data-pet-id="${pet.id}">收養拍檔 · ${pet.cost} 💰</button>`;
        } else {
          actionHtml = `<button type="button" class="btn btn-sm ${equipped ? 'btn-green' : 'btn-primary'}" data-pet-id="${pet.id}">${equipped ? '✅ 拍檔出戰中（點擊休息）' : '點擊攜帶出戰'}</button>`;
        }

        card.innerHTML = `
          <div class="role-card-top">
            <div class="role-portrait">${window.HeroSprites.buildPetSvg(pet.id, 46, unlocked ? autoLv : 4)}</div>
            <div>
              <div class="shop-item-title">${pet.name}</div>
              <div class="shop-item-desc">${pet.desc}</div>
            </div>
          </div>
          <div>${actionHtml}</div>
        `;
        el.roleCardsGrid.appendChild(card);
      });
      return;
    }

    const activeRole = getActiveRole();

    HERO_ROLES.forEach((role) => {
      const card = document.createElement('div');
      const isSelected = activeRole.id === role.id;
      const owned = !role.vipOnly && state.ownedRoles.includes(role.id);
      card.className = 'shop-item' + (role.vipOnly ? ' vip-item' : '') + (isSelected ? ' selected-role' : '');

      let btnHtml = '';
      if (isSelected) {
        btnHtml = `<button type="button" class="btn btn-sm btn-green" data-role-id="${role.id}" disabled>✅ 使用中</button>`;
      } else if (role.vipOnly) {
        if (state.vipActive) {
          btnHtml = `<button type="button" class="btn btn-sm btn-primary" data-role-id="${role.id}">點擊切換使用</button>`;
        } else {
          btnHtml = `<button type="button" class="btn btn-sm btn-amber" data-role-id="${role.id}">👑 VIP 解鎖（HK$8/月起）</button>`;
        }
      } else if (owned) {
        btnHtml = `<button type="button" class="btn btn-sm btn-primary" data-role-id="${role.id}">點擊切換使用</button>`;
      } else {
        btnHtml = `<button type="button" class="btn btn-sm btn-amber" data-role-id="${role.id}">解鎖角色 · ${role.cost} 💰</button>`;
      }

      const examOn = isExamModeActive();
      card.innerHTML = `
        <div class="role-card-top">
          <div class="role-portrait">${window.HeroSprites.buildRoleSvg(role.id, 46, { level: state.level, examTheme: examOn })}</div>
          <div>
            <div class="shop-item-title">${examOn ? '🎓 ' : ''}${role.name}</div>
            <div class="shop-item-desc">${role.perk}</div>
            <div class="shop-item-desc" style="color:var(--coral);font-weight:700;">${role.skill}</div>
          </div>
        </div>
        <div>${btnHtml}</div>
      `;
      el.roleCardsGrid.appendChild(card);
    });
  }

  el.roleCardsGrid.addEventListener('click', (e) => {
    const petBtn = e.target.closest('button[data-pet-id]');
    if (petBtn) {
      const pet = PET_DEFS.find((p) => p.id === petBtn.dataset.petId);
      if (!pet) return;
      if (pet.vipOnly && !state.vipActive) {
        el.roleModal.classList.add('hidden');
        openParentModal();
        showToast('👑 去家長專區輸入激活碼（如 VIP48）或試開 VIP Demo 即可解鎖神獸小拍檔！');
        return;
      }
      if (!pet.vipOnly && !state.ownedPets.includes(pet.id)) {
        if (state.coins < pet.cost) {
          window.GameAudio.playHurt();
          showToast(`💰 金幣唔夠呀（仲差 ${pet.cost - state.coins} 💰），答啱問題或打 Boss 就可以賺好多金幣！`);
          return;
        }
        state.coins -= pet.cost;
        state.ownedPets.push(pet.id);
        state.equippedPet = pet.id;
        state.dragonEquipped = false;
        window.GameAudio.playLevelUp();
        saveState();
        renderHeader();
        renderRoles();
        showToast(`🎉 成功收養「${pet.name}」並伴隨出戰！`);
        return;
      }
      const activePet = getActivePet();
      const currentlyEquipped = Boolean(activePet && activePet.pet.id === pet.id);
      state.equippedPet = currentlyEquipped ? '__none__' : pet.id;
      state.dragonEquipped = !currentlyEquipped && pet.id === 'vip_dragon';
      window.GameAudio.playCorrect();
      saveState();
      renderHeader();
      renderRoles();
      showToast(currentlyEquipped ? `已讓「${pet.name}」先休息一陣。` : `🐣 已帶上「${pet.name}」並肩出戰！`);
      return;
    }

    const btn = e.target.closest('button[data-role-id]');
    if (!btn) return;
    const role = HERO_ROLES.find((r) => r.id === btn.dataset.roleId);
    if (!role) return;

    if (role.vipOnly) {
      if (!state.vipActive) {
        el.roleModal.classList.add('hidden');
        openParentModal();
        showToast('👑 去家長專區輸入激活碼（如 VIP48）或試開 VIP Demo 即可解鎖全部角色！');
        return;
      }
      state.selectedRole = role.id;
      window.GameAudio.playLevelUp();
      saveState();
      renderHeader();
      renderRoles();
      showToast(`🎭 已切換角色為「${role.name}」！`);
      return;
    }

    if (state.ownedRoles.includes(role.id)) {
      state.selectedRole = role.id;
      window.GameAudio.playCorrect();
      saveState();
      renderHeader();
      renderRoles();
      showToast(`🎭 已切換角色為「${role.name}」！`);
    } else if (state.coins >= role.cost) {
      state.coins -= role.cost;
      state.ownedRoles.push(role.id);
      state.selectedRole = role.id;
      window.GameAudio.playLevelUp();
      saveState();
      renderHeader();
      renderRoles();
      showToast(`🎉 成功解鎖並切換「${role.name}」！`);
    } else {
      window.GameAudio.playHurt();
      showToast(`💰 金幣唔夠呀（仲差 ${role.cost - state.coins} 💰），答啱問題或打 Boss 就可以賺好多金幣！`);
    }
  });

  // ==================== Parent Zone & Character Reset Lock (3-digit x 3-digit) ====================
  let resetGatePair = [123, 456];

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
      el.parentGatePrompt.textContent = `${parentGatePair[0]} × ${parentGatePair[1]} = ?`;
      el.parentGateInput.value = '';
      el.parentGateError.classList.add('hidden');
      el.parentGate.classList.remove('hidden');
      el.parentDashboard.classList.add('hidden');
    } else {
      el.parentGate.classList.add('hidden');
      el.parentDashboard.classList.remove('hidden');
      renderParentDashboard();
    }
    el.parentModal.classList.remove('hidden');
  }

  function renderParentDashboard() {
    el.toggleVipDemo.textContent = state.vipActive
      ? '👑 VIP 體驗已開啟（點此關閉）'
      : '🔓 一鍵試開 VIP 效果 (Demo)';

    if (state.vipActive && state.vipPlanLabel) {
      const expStr = state.vipExpiresAt ? `（有效期至 ${new Date(state.vipExpiresAt).toLocaleDateString('zh-HK')}）` : '';
      el.vipCodeStatus.textContent = `✅ 已開通：${state.vipPlanLabel}${expStr}`;
      el.vipCodeStatus.style.color = '#15803d';
      el.vipCodeStatus.classList.remove('hidden');
    } else {
      el.vipCodeStatus.classList.add('hidden');
    }

    if (el.cloudSyncUrlInput) {
      const cUrl = getCloudSyncUrl();
      el.cloudSyncUrlInput.value = isJsonBinSyncUrl(cUrl) ? '' : cUrl;
    }
    if (el.cloudSyncSetupStatus) {
      const cUrl = getCloudSyncUrl();
      if (!cUrl) {
        el.cloudSyncSetupStatus.textContent = '📱 目前狀態：未設定雲端網址（使用本機 01–25 號獨立存檔）';
      } else if (isJsonBinSyncUrl(cUrl)) {
        el.cloudSyncSetupStatus.textContent = `☁️ 內置跨機雲端同步已自動啟用（目前學號：${activeSlot}號 · 所有手機／iPad 免設定自動同步等級與進度！如想改用自家 Google Sheet，可喺上面貼上 /exec 網址）`;
      } else {
        el.cloudSyncSetupStatus.textContent = `☁️ 已啟用 Google Sheet 跨機雲端同步（目前學號：${activeSlot}號）`;
      }
      el.cloudSyncSetupStatus.classList.toggle('cloud-on', Boolean(cUrl));
    }

    const examActive = isExamModeActive();
    const keys = getActiveCoreSubjects();
    const mStats = getBankMasteryStats(examActive);
    if (el.parentAccuracyHeading) {
      el.parentAccuracyHeading.textContent = examActive
        ? '📊 五科答題準確率與 1月考題完成度'
        : '📊 四科答題準確率與題庫溫習完成度';
    }
    if (el.examCoverageSummary) {
      const exStats = getBankMasteryStats(true);
      const exPct = exStats.total > 0 ? Math.round((exStats.done / exStats.total) * 100) : 0;
      const pillsHtml = exStats.coreSubjs
        .map((s) => {
          const b = exStats.bySubj[s] || { done: 0, total: 0 };
          return `<span class="cov-subj-pill">${SUBJECT_LABELS[s]} ${b.done}/${b.total}</span>`;
        })
        .join('');
      el.examCoverageSummary.innerHTML = `
        <div class="cov-head">
          <strong>❄️ 1月考試題庫進度：已溫熟 ${exStats.done} / ${exStats.total} 題（${exPct}%）</strong>
          <span class="cov-tip">未溫過嘅考題會自動優先抽出</span>
        </div>
        <div class="progress-track" style="margin:5px 0 6px;">
          <div class="progress-fill exp" style="width:${exPct}%;"></div>
        </div>
        <div class="cov-pills-row">${pillsHtml}</div>
      `;
    }
    if (el.customSubjectSelect && examActive && el.customSubjectSelect.value === 'gs') {
      el.customSubjectSelect.value = 'humanities';
    }

    el.accuracyBars.innerHTML = keys
      .map((k) => {
        const s = state.statsBySubject[k] || { right: 0, total: 0 };
        const pct = s.total > 0 ? Math.round((s.right / s.total) * 100) : 0;
        const mSub = (mStats.bySubj && mStats.bySubj[k]) || { done: 0, total: 0 };
        const accStr = s.total > 0 ? `${pct}% (${s.right}/${s.total})` : '未作答';
        return `
          <div class="acc-row">
            <span class="acc-label">${SUBJECT_LABELS[k]}</span>
            <div class="progress-track" style="flex:1;">
              <div class="progress-fill hp" style="width:${pct}%;"></div>
            </div>
            <span class="acc-val">已溫 ${mSub.done}/${mSub.total} · ${accStr}</span>
          </div>
        `;
      })
      .join('');

    if (state.weaknessLog.length === 0) {
      el.weaknessList.innerHTML = '<p style="margin:0;color:var(--text-muted);font-size:0.86rem;">暫時未有答錯紀錄，表現非常出色！</p>';
    } else {
      el.weaknessList.innerHTML = state.weaknessLog
        .slice(0, 6)
        .map(
          (w) => `
          <div class="weakness-item">
            <strong>${SUBJECT_LABELS[w.subject] || '⭐ 自訂'} · ${escapeHtml(w.topic)}</strong>
            <div style="color:var(--text-muted);margin-top:2px;">${escapeHtml(w.q)}</div>
          </div>`
        )
        .join('');
    }

    if (state.customQuestions.length === 0) {
      el.customQList.innerHTML = '<p style="margin:0;color:var(--text-muted);font-size:0.84rem;">未加入自訂題目。新增後題庫會出現「⭐ 家長自訂」分類！</p>';
    } else {
      el.customQList.innerHTML = state.customQuestions
        .map(
          (cq, idx) => `
          <div class="weakness-item" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <div>
              <strong>${SUBJECT_LABELS[cq.subject] || '自訂'} · ${escapeHtml(cq.topic)}</strong>
              <div>${escapeHtml(cq.q)}（答案：${escapeHtml(cq.options[cq.answer])}）</div>
            </div>
            <button type="button" class="btn btn-sm" data-del-custom="${idx}">刪除</button>
          </div>`
        )
        .join('');
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ==================== Event Bindings ====================
  el.optionBtns.forEach((btn) => {
    btn.addEventListener('click', () => handleOptionClick(Number(btn.dataset.index)));
  });

  el.bqOpts.forEach((btn) => {
    btn.addEventListener('click', () => handleBossQuizAnswer(Number(btn.dataset.bqIdx)));
  });

  el.subjectTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      if (isResting()) {
        showToast(`🛌 睇緊提示思考中，仲有 ${Math.ceil((state.restUntil - Date.now()) / 1000)} 秒，倒數完再補答先轉科！`);
        return;
      }
      if (hasActiveMakeup() || (isRetryMode && pendingRetryQuestion)) {
        showToast('💡 請先完成目前呢題補答再轉科喔！');
        return;
      }
      activeSubject = tab.dataset.subject;
      updateSubjectTabUI();
      renderQuestion(pickNextQuestion(), false);
    });
  });

  el.btnDifficultyMode.addEventListener('click', () => {
    if (isResting() || hasActiveMakeup()) {
      showToast('💡 請先完成目前題目補答再切換難度喔！');
      return;
    }
    const order = ['auto', '1', '2', '3'];
    const next = order[(order.indexOf(state.difficultyMode) + 1) % order.length];
    state.difficultyMode = next;
    saveState();
    renderHeader();
    if (!isRetryMode && !isResting()) {
      renderQuestion(pickNextQuestion(), false);
    }
    showToast(`切換出題難度：${getDifficultyButtonLabel().replace('🎯 ', '')}`);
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

  el.btnBqSpeak.addEventListener('click', () => {
    if (!bqState.question) return;
    triggerVoice(() => window.GameAudio.speakQuestion(bqState.question.q, bqState.question.lang || 'zh-HK'));
  });

  function speakPassageForQuestion(q) {
    const passage = resolveQuestionPassage(q);
    if (!passage) return;
    triggerVoice(() => window.GameAudio.speakQuestion(passage.text, passage.lang || (q && q.lang) || 'zh-HK'));
  }

  if (el.btnSpeakPassage) {
    el.btnSpeakPassage.addEventListener('click', () => speakPassageForQuestion(currentQuestion));
  }
  if (el.btnExpandPassage) {
    el.btnExpandPassage.addEventListener('click', () => openPassageModal(currentQuestion));
  }
  if (el.btnTitleExpandPassage) {
    el.btnTitleExpandPassage.addEventListener('click', () => openPassageModal(currentQuestion));
  }
  if (el.btnBqSpeakPassage) {
    el.btnBqSpeakPassage.addEventListener('click', () => speakPassageForQuestion(bqState.question));
  }
  if (el.btnBqExpandPassage) {
    el.btnBqExpandPassage.addEventListener('click', () => openPassageModal(bqState.question));
  }
  if (el.btnBqTitleExpandPassage) {
    el.btnBqTitleExpandPassage.addEventListener('click', () => openPassageModal(bqState.question));
  }
  if (el.btnModalSpeakPassage) {
    el.btnModalSpeakPassage.addEventListener('click', () => {
      speakPassageForQuestion(activeModalPassageQuestion || (bqState.active ? bqState.question : currentQuestion));
    });
  }
  if (el.btnClosePassage) {
    el.btnClosePassage.addEventListener('click', closePassageModal);
  }
  if (el.btnDonePassage) {
    el.btnDonePassage.addEventListener('click', closePassageModal);
  }
  if (el.passageModal) {
    el.passageModal.addEventListener('click', (e) => {
      if (e.target === el.passageModal) closePassageModal();
    });
  }

  el.bqFeedback.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-speak-bq-hint]');
    if (!btn || !bqState.question || !bqState.question.hint) return;
    if (bqState.nextTimerId) {
      clearTimeout(bqState.nextTimerId);
      bqState.nextTimerId = setTimeout(() => nextBossQuizQuestion(), 5500);
    }
    triggerVoice(() => window.GameAudio.speakHint(bqState.question.hint, bqState.question.lang || 'zh-HK'));
  });

  el.btnMute.addEventListener('click', () => {
    const nextMuted = !window.GameAudio.isMuted();
    window.GameAudio.setMuted(nextMuted);
    el.btnMute.textContent = nextMuted ? '🔇 音效：關' : '🔊 音效：開';
  });

  el.btnVoluntaryRun.addEventListener('click', () => {
    if (!el.runnerScreen.classList.contains('hidden')) return;
    if (isResting()) {
      showToast(`🛌 睇緊提示思考中（仲有 ${Math.ceil((state.restUntil - Date.now()) / 1000)} 秒），倒數完補答先可以出擊！`);
      return;
    }
    if (hasActiveMakeup()) {
      showToast('💡 請先完成呢一題補答再出擊打怪獸呀！');
      return;
    }
    if ((state.sortieCharge || 0) < 3) {
      window.GameAudio.playWrongAlert();
      showToast(`🔒 答啱夠 3 題儲滿能量先可以衝出去打怪獸啦！（目前 ${state.sortieCharge || 0}/3）`);
      return;
    }
    startMonsterRun(false);
  });

  function bindVirtualBtn(btn, action) {
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      btn.classList.add('pressed');
      action();
    });
    const release = () => btn.classList.remove('pressed');
    btn.addEventListener('pointerup', release);
    btn.addEventListener('pointercancel', release);
    btn.addEventListener('pointerleave', release);
    btn.addEventListener('click', (e) => {
      if (e.detail === 0) action();
    });
  }

  bindVirtualBtn(el.vbtnJump, () => runner.jump());
  bindVirtualBtn(el.vbtnAttack, () => runner.attack());
  bindVirtualBtn(el.vbtnSkill, () => runner.useSkill());

  el.btnReturnRetry.addEventListener('click', () => {
    document.body.classList.remove('runner-active');
    el.runSummaryModal.classList.add('hidden');
    el.runnerScreen.classList.add('hidden');
    el.chapterBanner.classList.remove('hidden');
    el.quizScreen.classList.remove('hidden');

    if (hasActiveMakeup()) {
      renderQuestion(state.pendingMakeupQuestion, true);
    } else if (currentRunWasPenalty && pendingRetryQuestion) {
      renderQuestion(pendingRetryQuestion, true);
    } else if (!currentQuestion || quizLocked) {
      renderQuestion(pickNextQuestion(), false);
    }
  });

  el.btnOpenMap.addEventListener('click', () => {
    if (el.moreModal) el.moreModal.classList.add('hidden');
    renderChapterMap();
    el.mapModal.classList.remove('hidden');
  });
  if (el.btnInlineMap) {
    el.btnInlineMap.addEventListener('click', () => {
      renderChapterMap();
      el.mapModal.classList.remove('hidden');
    });
  }
  if (el.bankCountPill) {
    el.bankCountPill.addEventListener('click', () => {
      const mStats = getBankMasteryStats(isExamModeActive());
      const parts = mStats.coreSubjs.map((s) => {
        const b = mStats.bySubj[s] || { done: 0, total: 0 };
        return `${SUBJECT_LABELS[s]} ${b.done}/${b.total}`;
      });
      showToast(`📚 已溫熟 ${mStats.done}/${mStats.total} 題（${parts.join(' · ')}）— 未溫過優先出！`);
    });
  }
  if (el.subjectStrip) {
    el.subjectStrip.addEventListener('scroll', syncSubjectStripCue, { passive: true });
    window.addEventListener('resize', syncSubjectStripCue);
  }
  if (el.subjectStripCue && el.subjectStrip) {
    el.subjectStripCue.addEventListener('click', () => {
      el.subjectStrip.scrollBy({ left: 130, behavior: 'smooth' });
    });
  }
  if (el.examStarGrid) {
    el.examStarGrid.addEventListener('click', (e) => {
      const tile = e.target.closest('button[data-star-subj]');
      if (!tile) return;
      e.stopPropagation();
      if (isResting()) {
        showToast(`🛌 睇緊提示思考中，仲有 ${Math.ceil((state.restUntil - Date.now()) / 1000)} 秒，倒數完再補答先轉科！`);
        return;
      }
      if (hasActiveMakeup() || (isRetryMode && pendingRetryQuestion)) {
        showToast('💡 請先完成目前呢題補答再轉科喔！');
        return;
      }
      const subj = tile.dataset.starSubj;
      if (!subj) return;
      activeSubject = activeSubject === subj ? 'all' : subj;
      updateSubjectTabUI();
      renderQuestion(pickNextQuestion(), false);
    });
  }
  if (el.chapterBanner) {
    el.chapterBanner.addEventListener('click', (e) => {
      if (e.target.closest('#exam-star-grid')) return;
      renderChapterMap();
      el.mapModal.classList.remove('hidden');
    });
  }
  el.btnCloseMap.addEventListener('click', () => el.mapModal.classList.add('hidden'));

  el.btnBossQuiz.addEventListener('click', () => openBossQuiz(getFrontierChapter()));
  el.btnCloseBossQuiz.addEventListener('click', closeBossQuizModal);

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

  el.btnOpenRoles.addEventListener('click', () => {
    activeRoleTab = 'heroes';
    renderRoles();
    el.roleModal.classList.remove('hidden');
  });
  el.btnCloseRole.addEventListener('click', () => el.roleModal.classList.add('hidden'));
  if (el.roleTabHeroes) {
    el.roleTabHeroes.addEventListener('click', () => {
      activeRoleTab = 'heroes';
      renderRoles();
    });
  }
  if (el.roleTabPets) {
    el.roleTabPets.addEventListener('click', () => {
      activeRoleTab = 'pets';
      renderRoles();
    });
  }

  el.btnOpenParent.addEventListener('click', () => {
    el.moreModal.classList.add('hidden');
    openParentModal();
  });
  el.btnCloseParent.addEventListener('click', () => el.parentModal.classList.add('hidden'));

  el.btnUnlockParent.addEventListener('click', () => {
    const raw = el.parentGateInput.value.trim();
    const val = Number(raw);
    const expected = parentGatePair[0] * parentGatePair[1];
    if (raw !== '' && Number.isFinite(val) && val === expected) {
      parentUnlocked = true;
      el.parentGate.classList.add('hidden');
      el.parentDashboard.classList.remove('hidden');
      renderParentDashboard();
    } else {
      el.parentGateError.textContent = `答案唔啱呀，請確認 ${parentGatePair[0]} × ${parentGatePair[1]} 的積！（可用直式或計數機）`;
      el.parentGateError.classList.remove('hidden');
    }
  });

  function activateVipBenefits(planLabel, expiresAt) {
    state.vipActive = true;
    state.vipPlanLabel = planLabel;
    state.vipExpiresAt = expiresAt;
    state.dragonEquipped = true;
    state.thunderSwordEquipped = true;
    state.aegisEquipped = true;
    if (!state.equippedPet || state.equippedPet === '__none__') state.equippedPet = 'vip_dragon';
    try {
      localStorage.setItem('hk_shared_vip_v1', JSON.stringify({ vipActive: true, vipPlanLabel: planLabel, vipExpiresAt: expiresAt }));
    } catch (_) {}
  }

  el.btnActivateVipCode.addEventListener('click', () => {
    const res = validateVipCode(el.vipCodeInput.value);
    if (!res.valid) {
      el.vipCodeStatus.textContent = '❌ 激活碼無效，請檢查大細階或測試碼 VIP8 / VIP48。';
      el.vipCodeStatus.style.color = '#dc2626';
      el.vipCodeStatus.classList.remove('hidden');
      window.GameAudio.playHurt();
      return;
    }
    activateVipBenefits(res.label, Date.now() + res.days * 86400000);
    el.vipCodeInput.value = '';
    window.GameAudio.playLevelUp();
    saveState();
    renderHeader();
    renderParentDashboard();
    showToast(`👑 已透過激活碼開通「${res.label}」！全套英雄與神獸已解鎖！`);
  });

  el.toggleVipDemo.addEventListener('click', () => {
    if (!state.vipActive) {
      activateVipBenefits('VIP Demo 試用體驗', null);
      window.GameAudio.playLevelUp();
      showToast('👑 已開啟 VIP 體驗！4 位限定英雄角色及雙神獸已解鎖！');
    } else {
      state.vipActive = false;
      state.vipPlanLabel = '';
      state.vipExpiresAt = null;
      const currentRole = HERO_ROLES.find((r) => r.id === state.selectedRole);
      if (currentRole && currentRole.vipOnly) state.selectedRole = 'knight';
      const currentPet = PET_DEFS.find((p) => p.id === state.equippedPet);
      if (currentPet && currentPet.vipOnly) state.equippedPet = '';
      try {
        localStorage.removeItem('hk_shared_vip_v1');
      } catch (_) {}
      showToast('已關閉 VIP Demo 預覽，恢復免費版狀態。');
    }
    saveState();
    renderHeader();
    renderParentDashboard();
  });

  el.customQForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const subject = document.getElementById('custom-subject').value;
    const topic = document.getElementById('custom-topic').value.trim();
    const qText = document.getElementById('custom-q').value.trim();
    const ans = document.getElementById('custom-ans').value.trim();
    const d1 = document.getElementById('custom-d1').value.trim();
    const d2 = document.getElementById('custom-d2').value.trim();
    const d3 = document.getElementById('custom-d3').value.trim();
    const hint = document.getElementById('custom-hint').value.trim() || '加油呀！回想一下學校溫習過嘅內容！';

    if (!topic || !qText || !ans || !d1 || !d2 || !d3) return;

    const rawOptions = [
      { text: ans, correct: true },
      { text: d1, correct: false },
      { text: d2, correct: false },
      { text: d3, correct: false }
    ];
    for (let i = rawOptions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [rawOptions[i], rawOptions[j]] = [rawOptions[j], rawOptions[i]];
    }
    const answerIdx = rawOptions.findIndex((o) => o.correct);

    const newQ = {
      id: 'custom-' + Date.now(),
      subject,
      topic,
      lang: subject === 'english' ? 'en-GB' : 'zh-HK',
      stars: 2,
      q: qText,
      options: rawOptions.map((o) => o.text),
      answer: answerIdx,
      hint,
      isCustom: true
    };

    state.customQuestions.unshift(newQ);
    saveState();
    renderHeader();
    renderParentDashboard();
    el.customQForm.reset();
    showToast('✅ 已成功加入家長自訂題目！可點選「⭐ 家長自訂」即刻試玩！');
  });

  el.customQList.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-del-custom]');
    if (!btn) return;
    const idx = Number(btn.dataset.delCustom);
    state.customQuestions.splice(idx, 1);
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
        window.GameAudio.playHurt();
        return;
      }
      el.resetModal.classList.add('hidden');
      document.body.classList.remove('runner-active');
      clearRestCooldown();
      const nextEpoch = Date.now();
      state = defaultState();
      state.resetEpoch = nextEpoch;
      state.tutorialSeen = true;
      pendingRetryQuestion = null;
      activeSubject = 'all';
      saveState({ immediateCloud: true, isReset: true });
      renderHeader();
      updateSubjectTabUI();
      renderQuestion(pickNextQuestion(), false);
      if (el.parentDashboard && !el.parentDashboard.classList.contains('hidden')) {
        renderParentDashboard();
      }
      window.GameAudio.playLevelUp();
      showToast(`🗑️ 驗證通過！已重設 ${activeSlot} 號進度為 Lv.1`);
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
    const examOn = isExamModeActive();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, w, h);

    // Certificate Background & Outer Frame (Winter Glacier in Exam Mode, Warm Storybook in Normal Mode)
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    if (examOn) {
      bg.addColorStop(0, '#7DD3FC');
      bg.addColorStop(0.32, '#E0F2FE');
      bg.addColorStop(0.7, '#ECFEFF');
      bg.addColorStop(1, '#D1FAE5');
    } else {
      bg.addColorStop(0, '#BAE6FD');
      bg.addColorStop(0.28, '#E0F2FE');
      bg.addColorStop(0.68, '#FEF9C3');
      bg.addColorStop(1, '#FFFBEB');
    }
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = examOn ? '#F8FDFF' : '#FFFDF7';
    ctx.strokeStyle = examOn ? '#0284C7' : '#D97706';
    ctx.lineWidth = 8;
    drawShowoffRect(ctx, 18, 18, w - 36, h - 36, 28);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = examOn ? '#7DD3FC' : '#FCD34D';
    ctx.lineWidth = 3;
    drawShowoffRect(ctx, 28, 28, w - 56, h - 56, 22);
    ctx.stroke();

    // Header Ribbon
    const hdrGrad = ctx.createLinearGradient(34, 34, w - 34, 88);
    if (examOn) {
      hdrGrad.addColorStop(0, '#0284C7');
      hdrGrad.addColorStop(1, '#0D9488');
    } else {
      hdrGrad.addColorStop(0, '#F59E0B');
      hdrGrad.addColorStop(1, '#EA580C');
    }
    ctx.fillStyle = hdrGrad;
    drawShowoffRect(ctx, 36, 36, w - 72, 54, 16);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 24px "PingFang HK", "Noto Sans TC", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      examOn ? '❄️ 冬日學霸遠征團 · 1月考試成就證書 ❄️' : '🌟 小二勇者遠征團 · 學習成就證書 🌟',
      w / 2,
      71
    );

    // Hero Showcase Banner
    ctx.fillStyle = examOn ? '#E0F2FE' : '#EFF6FF';
    ctx.strokeStyle = examOn ? '#38BDF8' : '#7DD3FC';
    ctx.lineWidth = 3;
    drawShowoffRect(ctx, 36, 104, w - 72, 178, 20);
    ctx.fill();
    ctx.stroke();

    if (examOn) {
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      [
        [68, 128, 4], [198, 134, 3], [630, 130, 5], [658, 164, 3], [592, 124, 3.5], [218, 250, 3.5]
      ].forEach(([sx, sy, sr]) => {
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // Mini Meadow / Ice Pedestal + Live Vector Chibi Hero & Companion Pet
    ctx.fillStyle = examOn ? '#BAE6FD' : '#86EFAC';
    ctx.beginPath();
    ctx.ellipse(134, 246, 76, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    const role = getActiveRole();
    const petInfo = getActivePet();
    if (window.HeroSprites && window.HeroSprites.drawHeroCanvas) {
      ctx.save();
      ctx.translate(134, 242);
      ctx.scale(1.65, 1.65);
      window.HeroSprites.drawHeroCanvas(
        ctx,
        { x: 0, y: 0, stride: 0.35, slashTimer: 0, invulnTimer: 0 },
        {
          level: state.level,
          roleId: role.id,
          vipActive: state.vipActive,
          dragonEquipped: state.dragonEquipped,
          petId: petInfo ? petInfo.pet.id : '',
          petLevel: petInfo ? petInfo.level : 1,
          thunderSwordEquipped: state.vipActive,
          examTheme: examOn
        },
        0,
        0.9
      );
      ctx.restore();
    }

    const displayName = (state.playerName && state.playerName.trim()) || '小勇者';
    ctx.textAlign = 'left';
    ctx.fillStyle = examOn ? '#0C4A6E' : '#451A03';
    ctx.font = '900 32px "PingFang HK", "Noto Sans TC", sans-serif';
    ctx.fillText(displayName, 236, 152);

    ctx.fillStyle = examOn ? '#0369A1' : '#B45309';
    ctx.font = '800 19px "PingFang HK", "Noto Sans TC", sans-serif';
    ctx.fillText(
      `Lv.${state.level} ${examOn ? '🎓 ' : ''}${role.name} · ${getHeroTitle(state.level)}`,
      236,
      188
    );

    ctx.fillStyle = '#0369A1';
    ctx.font = '800 17px "PingFang HK", "Noto Sans TC", sans-serif';
    ctx.fillText(`🔥 連續溫習 ${state.studyStreak || 1} 日${state.vipActive ? '  ·  👑 星級 VIP' : ''}`, 236, 222);

    ctx.fillStyle = '#64748B';
    ctx.font = '700 15px ui-monospace, Menlo, sans-serif';
    ctx.fillText(`📅 ${getTodayKey()}  ·  第 ${getFrontierChapter().id} 章冒險中`, 236, 254);

    // Compute Accuracy & KPI Cards
    const subjKeys = getActiveCoreSubjects();
    const totals = subjKeys.reduce(
      (acc, k) => {
        const s = (state.statsBySubject || {})[k] || { right: 0, total: 0 };
        acc.r += s.right || 0;
        acc.t += s.total || 0;
        return acc;
      },
      { r: 0, t: 0 }
    );
    const totalAcc = totals.t > 0 ? `${Math.round((totals.r / totals.t) * 100)}%` : '--%';
    const kpis = [
      { lbl: '累計答啱', val: `${state.totalAnsweredRight || 0} 題`, bg: '#DCFCE7', bd: '#22C55E', fg: '#15803D' },
      { lbl: '總準確率', val: totalAcc, bg: '#E0F2FE', bd: '#38BDF8', fg: '#0369A1' },
      { lbl: '最高連中', val: `${Math.max(state.maxQuizStreak || 0, state.streak || 0)} 題`, bg: '#FFEDD5', bd: '#FB923C', fg: '#C2410C' },
      { lbl: '最遠紀錄', val: `${state.bestMeters || 0} 米`, bg: '#FEF9C3', bd: '#FACC15', fg: '#A16207' }
    ];
    const cardW = 152;
    kpis.forEach((k, idx) => {
      const cx = 36 + idx * (cardW + 14);
      const cy = 298;
      ctx.fillStyle = k.bg;
      ctx.strokeStyle = k.bd;
      ctx.lineWidth = 2.5;
      drawShowoffRect(ctx, cx, cy, cardW, 102, 16);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = '#475569';
      ctx.font = '800 15px "PingFang HK", "Noto Sans TC", sans-serif';
      ctx.fillText(k.lbl, cx + cardW / 2, cy + 34);
      ctx.fillStyle = k.fg;
      ctx.font = '900 26px ui-monospace, "PingFang HK", sans-serif';
      ctx.fillText(k.val, cx + cardW / 2, cy + 74);
    });

    // 4/5 Subject Progress Panel
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#FCD34D';
    ctx.lineWidth = 2.5;
    drawShowoffRect(ctx, 36, 416, w - 72, 214, 18);
    ctx.fill();
    ctx.stroke();

    const examPoster = isExamModeActive();
    ctx.textAlign = 'left';
    ctx.fillStyle = '#78350F';
    ctx.font = '900 20px "PingFang HK", "Noto Sans TC", sans-serif';
    ctx.fillText(examPoster ? '📝 1月考試特訓 · 五科成績表現' : '📊 中・英・數・常 四科成績表現', 56, 450);

    const subjMeta = examPoster
      ? [
          { k: 'chinese', name: '📖 中文', col: '#F59E0B' },
          { k: 'english', name: '🔤 English', col: '#0EA5E9' },
          { k: 'math', name: '🔢 數學', col: '#8B5CF6' },
          { k: 'humanities', name: '🏛️ 人文', col: '#EC4899' },
          { k: 'science', name: '🔬 科學', col: '#10B981' }
        ]
      : [
          { k: 'chinese', name: '📖 中文', col: '#F59E0B' },
          { k: 'english', name: '🔤 English', col: '#0EA5E9' },
          { k: 'math', name: '🔢 數學', col: '#8B5CF6' },
          { k: 'gs', name: '🌍 常識', col: '#10B981' }
        ];
    const rowStep = examPoster ? 32 : 38;
    const rowStart = examPoster ? 464 : 472;
    subjMeta.forEach((m, i) => {
      const s = (state.statsBySubject || {})[m.k] || { right: 0, total: 0 };
      const pct = s.total > 0 ? Math.round((s.right / s.total) * 100) : 0;
      const ry = rowStart + i * rowStep;
      ctx.fillStyle = '#334155';
      ctx.font = '800 16px "PingFang HK", "Noto Sans TC", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(m.name, 56, ry + 18);

      ctx.fillStyle = '#F1F5F9';
      drawShowoffRect(ctx, 180, ry + 4, 370, 18, 9);
      ctx.fill();
      if (pct > 0) {
        ctx.fillStyle = m.col;
        drawShowoffRect(ctx, 180, ry + 4, Math.max(18, (370 * pct) / 100), 18, 9);
        ctx.fill();
      }

      ctx.textAlign = 'right';
      ctx.fillStyle = '#0F172A';
      ctx.font = '800 15px ui-monospace, "PingFang HK", sans-serif';
      ctx.fillText(s.total > 0 ? `${pct}% (${s.right}/${s.total})` : '未作答', w - 56, ry + 18);
    });

    // Unlocked Achievements Showcase
    const unlockedAch = ACHIEVEMENT_DEFS.filter((a) => a.check(state));
    const unlockedBestiary = BESTIARY_ENTRIES.filter((b) => (state.bestiaryKills[b.id] || 0) > 0).length;

    ctx.fillStyle = '#FFFBEB';
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 2.5;
    drawShowoffRect(ctx, 36, 646, w - 72, 214, 18);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#78350F';
    ctx.font = '900 20px "PingFang HK", "Noto Sans TC", sans-serif';
    ctx.fillText(`🏆 勇者成就 (${unlockedAch.length}/${ACHIEVEMENT_DEFS.length}) · 📖 怪獸圖鑑 (${unlockedBestiary}/${BESTIARY_ENTRIES.length})`, 56, 682);

    if (unlockedAch.length === 0) {
      ctx.fillStyle = '#64748B';
      ctx.font = '700 17px "PingFang HK", "Noto Sans TC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('✨ 繼續答題儲經驗值，逐一解鎖 16 項小二勇者榮譽成就！', w / 2, 764);
    } else {
      unlockedAch.slice(0, 6).forEach((ach, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const bx = 56 + col * 312;
        const by = 700 + row * 48;
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#FCD34D';
        ctx.lineWidth = 2;
        drawShowoffRect(ctx, bx, by, 298, 40, 12);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#92400E';
        ctx.font = '800 16px "PingFang HK", "Noto Sans TC", sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(ach.title, bx + 12, by + 26);
      });
    }

    // Footer Seal
    ctx.textAlign = 'center';
    ctx.fillStyle = '#92400E';
    ctx.font = '800 15px "PingFang HK", "Noto Sans TC", sans-serif';
    ctx.fillText('🎖️ 香港小二教學遊戲《小二勇者遠征團》官方榮譽成績卡', w / 2, 886);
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
    if (el.slotQuickNameInput) el.slotQuickNameInput.value = cleaned;
    saveState({ immediateCloud: true });
    renderHeader();
    renderShowoffCanvas();
    window.GameAudio.playCorrect();
    showToast(`✏️ 已更新 ${activeSlot} 號名字為「${cleaned || '小勇者'}」！`);
  }

  function downloadShowoffPng() {
    renderShowoffCanvas();
    const safeName = `${activeSlot}號_${((state.playerName && state.playerName.trim()) || '小勇者')}`.replace(/[\\/:*?"<>|]/g, '_');
    const filename = `小二勇者_${safeName}_成績海報.png`;
    const triggerDownload = (href, revokeLater) => {
      const link = document.createElement('a');
      link.download = filename;
      link.href = href;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      if (revokeLater) setTimeout(() => URL.revokeObjectURL(href), 2000);
      window.GameAudio.playLevelUp();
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

  function toggleExamMode() {
    if (!window.P2_EXAM_PACK || !Array.isArray(window.P2_EXAM_PACK.questions)) return;
    if (isResting()) {
      showToast(`🛌 睇緊提示思考中，仲有 ${Math.ceil((state.restUntil - Date.now()) / 1000)} 秒，倒數完再補答先切換模式！`);
      return;
    }
    if (hasActiveMakeup()) {
      showToast('💡 請先完成目前呢題補答再切換題庫模式喔！');
      return;
    }
    state.examMode = !isExamModeActive();
    const activeCore = getActiveCoreSubjects();
    if (activeSubject !== 'all' && activeSubject !== 'weakness' && activeSubject !== 'custom' && !activeCore.includes(activeSubject)) {
      activeSubject = 'all';
    }
    recentQuestionIds = [];
    saveState();
    renderHeader();
    updateSubjectTabUI();
    renderQuestion(pickNextQuestion(), false);
    showToast(
      state.examMode
        ? '📝 已開啟「1月考試特訓」！中・英・數・人文・科學五科全面出題！'
        : '🌟 已切回一般小二題庫（300 多題，仲會自動出新題目）！'
    );
  }

  if (el.btnToggleExamMode) {
    el.btnToggleExamMode.addEventListener('click', toggleExamMode);
  }
  if (el.btnMoreExamMode) {
    el.btnMoreExamMode.addEventListener('click', () => {
      if (el.moreModal) el.moreModal.classList.add('hidden');
      toggleExamMode();
    });
  }

  // ==================== 01–25 Passwordless Profiles & Google Sheet Cloud Sync ====================
  const ROLE_ICON_BY_ID = {
    knight: '🗡️',
    archer: '🏹',
    mage: '🪄',
    mecha: '🤖',
    ninja: '🥷',
    panda: '🐼'
  };

  function buildCloudMetaForState(stSnapshot) {
    const mSet = new Set((stSnapshot && stSnapshot.masteredIds) || []);
    const examPackQs = (window.P2_EXAM_PACK && window.P2_EXAM_PACK.questions) || [];
    const examBySubj = { chinese: 0, english: 0, math: 0, humanities: 0, science: 0 };
    let examDone = 0;
    examPackQs.forEach((q) => {
      if (q && q.id && mSet.has(q.id)) {
        examDone += 1;
        if (examBySubj[q.subject] !== undefined) examBySubj[q.subject] += 1;
      }
    });
    const frontier = getFrontierChapter();
    return {
      examDone,
      examTotal: examPackQs.length || 159,
      examBySubj,
      frontierChapter: frontier ? frontier.id : 1
    };
  }

  function summarizeLocalSlot(code) {
    let st = null;
    if (code === activeSlot) {
      st = state;
    } else {
      try {
        const raw = readRawSlotJson(code);
        if (raw) st = JSON.parse(raw);
      } catch (_) {
        st = null;
      }
    }
    const presetLv = getSlotPresetLevel(code);
    if (!st) {
      if (presetLv > 1) {
        return {
          slot: code,
          playerName: '',
          level: presetLv,
          selectedRole: 'knight',
          examMastered: 0,
          totalAnsweredRight: 0,
          bestMeters: 0,
          updatedAt: 0,
          hasData: true
        };
      }
      return null;
    }
    applySlotPreset(code, st);
    const mIds = Array.isArray(st.masteredIds) ? st.masteredIds : [];
    const exDone = mIds.filter((id) => String(id).startsWith('ex-')).length;
    const hasData = !isStateUntouched(st, code) || Number(st.level || 1) > 1;
    return {
      slot: code,
      playerName: (st.playerName && st.playerName.trim()) || '',
      level: Number(st.level || 1),
      selectedRole: st.selectedRole || 'knight',
      examMastered: exDone,
      totalAnsweredRight: Number(st.totalAnsweredRight || 0),
      bestMeters: Number(st.bestMeters || 0),
      updatedAt: Number(st.updatedAt || 0),
      hasData
    };
  }

  function getCombinedSlotSummary(code) {
    const loc = summarizeLocalSlot(code);
    const rem = cloudSlotSummaries && cloudSlotSummaries[code];
    if (!loc && !rem) {
      return {
        slot: code,
        playerName: '',
        level: 1,
        selectedRole: 'knight',
        examMastered: 0,
        totalAnsweredRight: 0,
        bestMeters: 0,
        hasData: false
      };
    }
    if (loc && !rem) return loc;
    if (rem && !loc) {
      const rName = (rem.playerName && rem.playerName !== `${code}號勇者`) ? rem.playerName : '';
      return Object.assign({}, rem, { playerName: rName });
    }
    const rName = (rem.playerName && rem.playerName !== `${code}號勇者`) ? rem.playerName : '';
    const pickRem = Number(rem.updatedAt || 0) >= Number(loc.updatedAt || 0) && rem.hasData;
    return {
      slot: code,
      playerName: (pickRem ? (rName || loc.playerName) : (loc.playerName || rName)) || '',
      level: Math.max(Number(loc.level || 1), Number(rem.level || 1)),
      selectedRole: (pickRem ? rem.selectedRole : loc.selectedRole) || 'knight',
      examMastered: Math.max(Number(loc.examMastered || 0), Number(rem.examMastered || 0)),
      totalAnsweredRight: Math.max(Number(loc.totalAnsweredRight || 0), Number(rem.totalAnsweredRight || 0)),
      bestMeters: Math.max(Number(loc.bestMeters || 0), Number(rem.bestMeters || 0)),
      hasData: Boolean(loc.hasData || rem.hasData)
    };
  }

  function updateSlotModalStatusText(customMsg) {
    const cUrl = getCloudSyncUrl();
    if (el.btnSlotSyncNow) {
      el.btnSlotSyncNow.classList.toggle('hidden', !cUrl);
      el.btnSlotSyncNow.disabled = cloudSyncBusy;
    }
    if (el.slotCloudStatus) {
      if (customMsg) {
        el.slotCloudStatus.textContent = customMsg;
      } else if (cUrl) {
        if (cloudSyncBusy) {
          el.slotCloudStatus.textContent = `⏳ 同步緊 ${activeSlot} 號雲端紀錄…`;
        } else if (isJsonBinSyncUrl(cUrl)) {
          el.slotCloudStatus.textContent = '☁️ 跨機雲端同步已開啟（所有手機／iPad 自動同步等級）';
        } else {
          el.slotCloudStatus.textContent = '☁️ Google Sheet 雲端已連線（跨機免密碼自動同步）';
        }
      } else {
        el.slotCloudStatus.textContent = '📱 本機 01–25 號存檔（家長專區貼上 Google Sheet 網址即可跨機同步）';
      }
    }
  }

  function applyCloudSlotsObjectToSummaries(slotsObj) {
    if (!slotsObj || typeof slotsObj !== 'object') return;
    const next = {};
    ALL_SLOTS.forEach((code) => {
      const st = slotsObj[code];
      const defaultLv = getSlotPresetLevel(code);
      if (st && typeof st === 'object') {
        const mIds = Array.isArray(st.masteredIds) ? st.masteredIds : [];
        const lvNum = Number(st.resetEpoch || 0) > 0
          ? Number(st.level || 1)
          : Math.max(defaultLv, Number(st.level || defaultLv));
        next[code] = {
          slot: code,
          playerName: String(st.playerName || '').trim(),
          level: lvNum,
          selectedRole: st.selectedRole || 'knight',
          examMastered: mIds.filter((id) => String(id).startsWith('ex-')).length,
          totalAnsweredRight: Number(st.totalAnsweredRight || 0),
          bestMeters: Number(st.bestMeters || 0),
          updatedAt: Number(st.updatedAt || 0),
          hasData: Boolean(!isStateUntouched(st, code) || lvNum > 1)
        };
      } else if (defaultLv > 1) {
        next[code] = {
          slot: code,
          playerName: '',
          level: defaultLv,
          selectedRole: 'knight',
          examMastered: 0,
          totalAnsweredRight: 0,
          bestMeters: 0,
          updatedAt: 0,
          hasData: true
        };
      }
    });
    cloudSlotSummaries = next;
  }

  function hasUnimportedLegacySave() {
    try {
      if (localStorage.getItem(LEGACY_IMPORTED_KEY) === '1') return false;
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return false;
      const legacy = JSON.parse(raw);
      return Boolean(legacy && !isStateUntouched(legacy));
    } catch (_) {
      return false;
    }
  }

  function renderProfileSlotsGrid() {
    if (!el.profileSlotsGrid) return;
    if (el.slotCurrentBadge) {
      el.slotCurrentBadge.textContent = `目前：${activeSlot}號`;
    }
    if (el.slotQuickNameInput && document.activeElement !== el.slotQuickNameInput) {
      const curName = (state.playerName && state.playerName.trim()) || '';
      el.slotQuickNameInput.value = curName === `${activeSlot}號勇者` ? '' : curName;
    }
    if (el.legacyImportBox) {
      el.legacyImportBox.classList.toggle('hidden', !hasUnimportedLegacySave());
    }
    updateSlotModalStatusText();

    el.profileSlotsGrid.innerHTML = ALL_SLOTS.map((code) => {
      const info = getCombinedSlotSummary(code);
      const isCurrent = hasPickedSlotOnce && code === activeSlot;
      const roleIco = ROLE_ICON_BY_ID[info.selectedRole] || '🗡️';
      const dispName = info.playerName || (info.hasData ? '小勇者' : '未改名');
      const metaTxt = info.hasData
        ? `Lv.${info.level}${info.examMastered > 0 ? `·溫${info.examMastered}` : ''}`
        : '直接載入';
      return `
        <button type="button" class="slot-tile${isCurrent ? ' active' : ''}${info.hasData ? ' has-data' : ''}" data-pick-slot="${code}" aria-pressed="${isCurrent ? 'true' : 'false'}">
          <span class="slot-tile-top"><strong class="slot-tile-num">${code}號</strong><span class="slot-tile-ico">${info.hasData ? roleIco : '➕'}</span></span>
          <span class="slot-tile-name">${escapeHtml(dispName)}</span>
          <span class="slot-tile-meta">${escapeHtml(metaTxt)}</span>
        </button>
      `;
    }).join('');
  }

  async function pushSlotToCloud(slotCode, stSnapshot, useKeepalive = false, isReset = false) {
    const url = getCloudSyncUrl();
    const code = normalizeSlotCode(slotCode);
    if (!url || !code || !stSnapshot) return null;
    try {
      cloudSyncBusy = true;
      renderHeader();
      updateSlotModalStatusText();

      if (isJsonBinSyncUrl(url)) {
        let toSave = stSnapshot;
        if (!useKeepalive && !isReset) {
          try {
            const sep = url.includes('?') ? '&' : '?';
            const preRes = await fetch(`${url}${sep}_t=${Date.now()}`, { method: 'GET', cache: 'no-store' });
            if (preRes.ok) {
              const preBin = await preRes.json();
              if (preBin && preBin.slots && typeof preBin.slots === 'object') {
                applyCloudSlotsObjectToSummaries(preBin.slots);
                if (preBin.slots[code] && typeof preBin.slots[code] === 'object') {
                  toSave = mergeProfileStates(stSnapshot, preBin.slots[code], code);
                }
              }
            }
          } catch (_) {}
        }

        if (isReset && !useKeepalive) {
          try {
            await fetch(url, {
              method: 'PATCH',
              headers: { 'Content-Type': 'application/merge-patch+json' },
              body: JSON.stringify({ slots: { [code]: null } })
            });
          } catch (_) {}
        }

        const packed = packStateForCloud(toSave);
        const res = await fetch(url, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/merge-patch+json' },
          body: JSON.stringify({ slots: { [code]: packed } }),
          keepalive: Boolean(useKeepalive)
        });
        const resp = await res.json();
        if (resp && resp.status === 0) {
          try {
            const parsedBin = typeof resp.data === 'string' ? JSON.parse(resp.data) : resp.data;
            if (parsedBin && parsedBin.slots) {
              applyCloudSlotsObjectToSummaries(parsedBin.slots);
            }
          } catch (_) {}
          if (code === activeSlot) {
            state = mergeProfileStates(state, packed, code);
            const ser = JSON.stringify(state);
            inMemorySlotStore[code] = ser;
            try {
              localStorage.setItem(SLOT_KEY_PREFIX + code, ser);
            } catch (_) {}
          }
          return { ok: true, slot: code, state: packed };
        }
        return null;
      }

      const payload = {
        action: 'save',
        slot: code,
        state: stSnapshot,
        meta: buildCloudMetaForState(stSnapshot)
      };
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
        redirect: 'follow',
        keepalive: Boolean(useKeepalive)
      });
      const data = await res.json();
      if (data && data.ok && data.state) {
        if (code === activeSlot) {
          state = mergeProfileStates(state, data.state, code);
          const ser = JSON.stringify(state);
          inMemorySlotStore[code] = ser;
          try {
            localStorage.setItem(SLOT_KEY_PREFIX + code, ser);
          } catch (_) {}
        }
        const mIds = Array.isArray(data.state.masteredIds) ? data.state.masteredIds : [];
        cloudSlotSummaries[code] = {
          slot: code,
          playerName: data.state.playerName || '',
          level: Number(data.state.level || 1),
          selectedRole: data.state.selectedRole || 'knight',
          examMastered: mIds.filter((id) => String(id).startsWith('ex-')).length,
          totalAnsweredRight: Number(data.state.totalAnsweredRight || 0),
          bestMeters: Number(data.state.bestMeters || 0),
          updatedAt: Number(data.updatedAt || Date.now()),
          hasData: !isStateUntouched(data.state, code) || Number(data.state.level || 1) > 1
        };
      }
      return data;
    } catch (_) {
      return null;
    } finally {
      cloudSyncBusy = false;
      renderHeader();
      if (el.profileSlotModal && !el.profileSlotModal.classList.contains('hidden')) {
        renderProfileSlotsGrid();
      }
    }
  }

  scheduleCloudSaveFn = function (immediate, isReset) {
    if (!getCloudSyncUrl() || !hasPickedSlotOnce) return;
    if (cloudSaveTimer) {
      clearTimeout(cloudSaveTimer);
      cloudSaveTimer = null;
    }
    if (immediate || isReset) {
      pushSlotToCloud(activeSlot, state, false, Boolean(isReset));
      return;
    }
    const targetSlot = activeSlot;
    cloudSaveTimer = setTimeout(() => {
      cloudSaveTimer = null;
      if (targetSlot === activeSlot) {
        pushSlotToCloud(activeSlot, state);
      }
    }, 900);
  };

  async function pullSlotFromCloud(slotCode, includeList = false) {
    const url = getCloudSyncUrl();
    const code = normalizeSlotCode(slotCode);
    if (!url || !code) return null;
    try {
      cloudSyncBusy = true;
      lastCloudPullAt = Date.now();
      renderHeader();
      updateSlotModalStatusText();
      const sep = url.includes('?') ? '&' : '?';

      let remoteState = null;
      let okResp = false;

      if (isJsonBinSyncUrl(url)) {
        const res = await fetch(`${url}${sep}_t=${Date.now()}`, { method: 'GET', cache: 'no-store' });
        if (!res.ok) return null;
        const bin = await res.json();
        if (!bin || typeof bin !== 'object') return null;
        okResp = true;
        if (bin.slots && typeof bin.slots === 'object') {
          applyCloudSlotsObjectToSummaries(bin.slots);
          if (bin.slots[code] && typeof bin.slots[code] === 'object') {
            remoteState = bin.slots[code];
          }
        }
      } else {
        const reqUrl = `${url}${sep}action=load&slot=${encodeURIComponent(code)}${includeList ? '&includeList=1' : ''}&_t=${Date.now()}`;
        const res = await fetch(reqUrl, { method: 'GET', redirect: 'follow', cache: 'no-store' });
        const data = await res.json();
        if (!data || !data.ok) return data;
        okResp = true;
        if (data.slots && typeof data.slots === 'object') {
          cloudSlotSummaries = data.slots;
        }
        if (data.state && typeof data.state === 'object') {
          remoteState = data.state;
        }
      }

      const localSnap = code === activeSlot ? state : loadSlotState(code);
      if (remoteState) {
        const merged = mergeProfileStates(localSnap, remoteState, code);
        const ser = JSON.stringify(merged);
        inMemorySlotStore[code] = ser;
        try {
          localStorage.setItem(SLOT_KEY_PREFIX + code, ser);
        } catch (_) {}
        if (code === activeSlot) {
          const prevLevel = state.level;
          const prevMastered = (state.masteredIds || []).length;
          state = merged;
          renderHeader();
          updateSubjectTabUI();
          if (
            !quizLocked &&
            !document.body.classList.contains('runner-active') &&
            (state.level !== prevLevel || (state.masteredIds || []).length !== prevMastered)
          ) {
            if (hasActiveMakeup()) {
              renderQuestion(state.pendingMakeupQuestion, true);
              if (isResting()) startRestCooldown();
            }
          }
          if (el.parentDashboard && !el.parentDashboard.classList.contains('hidden')) {
            renderParentDashboard();
          }
        }
        if (isMergedAheadOfRemote(merged, remoteState)) {
          await pushSlotToCloud(code, merged);
        }
      } else if (!isStateUntouched(localSnap, code) || Number(localSnap.level || 1) > 1) {
        // Cloud slot is blank while this device already has progress/preset for this slot -> upload it!
        await pushSlotToCloud(code, localSnap);
      }
      return okResp ? { ok: true, slot: code, state: remoteState } : null;
    } catch (_) {
      return null;
    } finally {
      cloudSyncBusy = false;
      renderHeader();
      if (el.profileSlotModal && !el.profileSlotModal.classList.contains('hidden')) {
        renderProfileSlotsGrid();
      }
    }
  }

  async function fetchCloudSlotList() {
    const url = getCloudSyncUrl();
    if (!url) return null;
    try {
      cloudSyncBusy = true;
      updateSlotModalStatusText();
      const sep = url.includes('?') ? '&' : '?';
      if (isJsonBinSyncUrl(url)) {
        const res = await fetch(`${url}${sep}_t=${Date.now()}`, { method: 'GET', cache: 'no-store' });
        if (!res.ok) return null;
        const bin = await res.json();
        if (bin && bin.slots && typeof bin.slots === 'object') {
          applyCloudSlotsObjectToSummaries(bin.slots);
          return { ok: true, slots: cloudSlotSummaries };
        }
        return null;
      }
      const res = await fetch(`${url}${sep}action=list&_t=${Date.now()}`, { method: 'GET', redirect: 'follow', cache: 'no-store' });
      const data = await res.json();
      if (data && data.ok && data.slots) {
        cloudSlotSummaries = data.slots;
      }
      return data;
    } catch (_) {
      return null;
    } finally {
      cloudSyncBusy = false;
      renderHeader();
      if (el.profileSlotModal && !el.profileSlotModal.classList.contains('hidden')) {
        renderProfileSlotsGrid();
      }
    }
  }

  function openProfileSlotModal(isFirstPick = false) {
    [el.moreModal, el.mapModal, el.roleModal, el.bestiaryModal, el.parentModal, el.showoffModal, el.resetModal].forEach((m) => {
      if (m) m.classList.add('hidden');
    });
    if (el.btnCloseProfileSlot) {
      el.btnCloseProfileSlot.textContent = isFirstPick && !hasPickedSlotOnce ? '先用 01號' : '關閉';
    }
    renderProfileSlotsGrid();
    if (el.profileSlotModal) {
      el.profileSlotModal.classList.remove('hidden');
    }
    if (getCloudSyncUrl()) {
      fetchCloudSlotList();
    }
  }

  function flashHeaderSlotSwitch() {
    [el.btnEditName, el.heroAvatarBox].forEach((node) => {
      if (!node) return;
      node.classList.remove('slot-switched-flash');
      void node.offsetWidth;
      node.classList.add('slot-switched-flash');
    });
  }

  function selectProfileSlot(rawCode, opts = {}) {
    const code = normalizeSlotCode(rawCode);
    if (!code) return;

    // Flush outgoing slot if it had a pending save
    if (cloudSaveTimer && hasPickedSlotOnce) {
      clearTimeout(cloudSaveTimer);
      cloudSaveTimer = null;
      pushSlotToCloud(activeSlot, JSON.parse(JSON.stringify(state)), true);
    }

    // Exit runner or active quiz modals cleanly before switching account
    if (document.body.classList.contains('runner-active')) {
      runner.stop();
      closeChestQuizModal();
      document.body.classList.remove('runner-active');
      el.runnerScreen.classList.add('hidden');
      el.quizScreen.classList.remove('hidden');
      el.chapterBanner.classList.remove('hidden');
    }
    if (bqState.active) {
      clearBossQuizTimer();
      bqState.active = false;
      if (el.bossQuizModal) el.bossQuizModal.classList.add('hidden');
    }
    closePassageModal();
    clearRestCooldown();

    hasPickedSlotOnce = true;
    activeSlot = code;
    try {
      localStorage.setItem(ACTIVE_SLOT_KEY, code);
    } catch (_) {}

    state = loadSlotState(code);
    state.tutorialSeen = true;
    recentQuestionIds = [];
    pendingRetryQuestion = null;
    isRetryMode = false;
    quizLocked = false;
    activeSubject = 'all';
    saveState({ skipCloud: true });

    renderHeader();
    updateSubjectTabUI();
    if (hasActiveMakeup()) {
      renderQuestion(state.pendingMakeupQuestion, true);
      if (isResting()) startRestCooldown();
    } else {
      if (isResting()) {
        state.restUntil = 0;
        saveState({ skipCloud: true });
      }
      renderQuestion(pickNextQuestion(), false);
    }

    if (el.profileSlotModal && !opts.keepModalOpen) {
      el.profileSlotModal.classList.add('hidden');
    } else {
      renderProfileSlotsGrid();
    }

    const disp = (state.playerName && state.playerName.trim()) || `${code}號勇者`;
    if (!opts.silent) {
      flashHeaderSlotSwitch();
      window.GameAudio.playCorrect();
      showToast(`🎒 已切換至 ${code} 號（${disp} · Lv.${state.level}）！`);
    }

    if (getCloudSyncUrl()) {
      pullSlotFromCloud(code, true);
    }
  }

  if (el.profileSlotsGrid) {
    el.profileSlotsGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-pick-slot]');
      if (!btn) return;
      selectProfileSlot(btn.dataset.pickSlot);
    });
  }
  if (el.btnCloseProfileSlot) {
    el.btnCloseProfileSlot.addEventListener('click', () => {
      if (!hasPickedSlotOnce) {
        selectProfileSlot('01');
        return;
      }
      el.profileSlotModal.classList.add('hidden');
    });
  }
  if (el.btnSlotQuickRename) {
    el.btnSlotQuickRename.addEventListener('click', () => {
      if (!el.slotQuickNameInput) return;
      if (!hasPickedSlotOnce) {
        hasPickedSlotOnce = true;
        try { localStorage.setItem(ACTIVE_SLOT_KEY, activeSlot); } catch (_) {}
      }
      const cleaned = el.slotQuickNameInput.value.trim().slice(0, 12);
      state.playerName = cleaned;
      if (el.playerNameInput) el.playerNameInput.value = cleaned;
      saveState({ immediateCloud: true });
      renderHeader();
      renderProfileSlotsGrid();
      window.GameAudio.playCorrect();
      showToast(`✏️ 已更新 ${activeSlot} 號名字為「${cleaned || '小勇者'}」！`);
    });
  }
  if (el.slotQuickNameInput) {
    el.slotQuickNameInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (el.btnSlotQuickRename) el.btnSlotQuickRename.click();
      }
    });
  }
  if (el.btnSlotOpenShowoff) {
    el.btnSlotOpenShowoff.addEventListener('click', () => {
      if (el.profileSlotModal) el.profileSlotModal.classList.add('hidden');
      openShowoffModal(false);
    });
  }
  if (el.btnSlotSyncNow) {
    el.btnSlotSyncNow.addEventListener('click', async () => {
      const res = await pullSlotFromCloud(activeSlot, true);
      if (res && res.ok) {
        showToast(`☁️ ${activeSlot} 號雲端紀錄已同步到最新！`);
      } else {
        showToast('⚠️ 雲端同步失敗，請檢查網絡或家長專區內嘅 Google Sheet 網址。');
      }
    });
  }
  if (el.btnImportLegacySave) {
    el.btnImportLegacySave.addEventListener('click', () => {
      try {
        const raw = localStorage.getItem(SAVE_KEY);
        if (!raw) return;
        const legacy = migrateState(Object.assign(defaultState(), JSON.parse(raw)));
        state = mergeProfileStates(state, legacy);
        hasPickedSlotOnce = true;
        localStorage.setItem(ACTIVE_SLOT_KEY, activeSlot);
        localStorage.setItem(LEGACY_IMPORTED_KEY, '1');
        saveState({ immediateCloud: true });
        renderHeader();
        updateSubjectTabUI();
        renderQuestion(pickNextQuestion(), false);
        renderProfileSlotsGrid();
        window.GameAudio.playLevelUp();
        showToast(`📥 已將舊版進度存入 ${activeSlot} 號（Lv.${state.level}）！`);
      } catch (_) {}
    });
  }

  // Parent Zone Google Sheet Cloud Sync controls
  if (el.btnSaveCloudUrl) {
    el.btnSaveCloudUrl.addEventListener('click', async () => {
      const raw = (el.cloudSyncUrlInput ? el.cloudSyncUrlInput.value : '').trim();
      if (!raw) {
        try { localStorage.removeItem(CLOUD_URL_KEY); } catch (_) {}
        renderHeader();
        renderParentDashboard();
        showToast('📱 已切換回本機存檔模式。');
        return;
      }
      if (!/^https?:\/\//i.test(raw)) {
        if (el.cloudSyncSetupStatus) {
          el.cloudSyncSetupStatus.textContent = '❌ 網址格式唔正確，請貼上以 https://script.google.com/macros/s/.../exec 開頭嘅網址！';
        }
        return;
      }
      try { localStorage.setItem(CLOUD_URL_KEY, raw); } catch (_) {}
      if (el.cloudSyncSetupStatus) {
        el.cloudSyncSetupStatus.textContent = '⏳ 正在連線至 Google Sheet 成績表…';
      }
      const res = await pullSlotFromCloud(activeSlot, true);
      renderParentDashboard();
      if (res && res.ok) {
        window.GameAudio.playLevelUp();
        if (el.cloudSyncSetupStatus) {
          el.cloudSyncSetupStatus.textContent = `✅ 連線成功！已同步 ${activeSlot} 號並載入全班 01–25 號成績表！`;
        }
        showToast('☁️ Google Sheet 雲端成績表連線成功！');
      } else if (el.cloudSyncSetupStatus) {
        el.cloudSyncSetupStatus.textContent = '⚠️ 網址已儲存，但暫時未能讀取回應（請確認部署權限已設為「所有人 Anyone」）。';
      }
    });
  }
  if (el.btnCopyClassSyncLink) {
    el.btnCopyClassSyncLink.addEventListener('click', async () => {
      const cUrl = (el.cloudSyncUrlInput && el.cloudSyncUrlInput.value.trim()) || getCloudSyncUrl();
      if (!cUrl || !/^https?:\/\//i.test(cUrl)) {
        showToast('💡 請先貼上並儲存 Google Sheet 網頁應用程式網址！');
        return;
      }
      try { localStorage.setItem(CLOUD_URL_KEY, cUrl); } catch (_) {}
      const shareLink = `${window.location.origin}${window.location.pathname}?sync=${encodeURIComponent(cUrl)}`;
      try {
        await navigator.clipboard.writeText(shareLink);
        showToast('📲 已複製全班雲端同步連結！發畀 25 位同學一開即自動連上同一份成績表！');
      } catch (_) {
        window.prompt('請複製以下全班雲端同步遊戲連結：', shareLink);
      }
    });
  }
  if (el.btnCopyGasCode) {
    el.btnCopyGasCode.addEventListener('click', async () => {
      try {
        const res = await fetch('./cloud_sync/google_sheet_sync.gs');
        const txt = await res.text();
        await navigator.clipboard.writeText(txt);
        showToast('📋 已複製 Google Sheet 程式碼！去 Google Sheet → 擴充功能 → Apps Script 貼上即可！');
      } catch (_) {
        showToast('⚠️ 無法自動複製，請打開 cloud_sync/google_sheet_sync.gs 複製程式碼。');
      }
    });
  }

  function maybeAutoPullCloud(minGapMs) {
    if (document.visibilityState !== 'visible' || !hasPickedSlotOnce || !getCloudSyncUrl() || cloudSyncBusy) return;
    if (document.body.classList.contains('runner-active') || bqState.active) return;
    if (Date.now() - lastCloudPullAt > minGapMs) {
      pullSlotFromCloud(activeSlot, false);
    }
  }
  document.addEventListener('visibilitychange', () => maybeAutoPullCloud(3500));
  window.addEventListener('focus', () => maybeAutoPullCloud(3500));
  setInterval(() => maybeAutoPullCloud(22000), 25000);
  window.addEventListener('beforeunload', () => {
    if (cloudSaveTimer && hasPickedSlotOnce && getCloudSyncUrl()) {
      clearTimeout(cloudSaveTimer);
      cloudSaveTimer = null;
      pushSlotToCloud(activeSlot, state, true);
    }
  });

  if (el.btnOpenMore) {
    el.btnOpenMore.addEventListener('click', () => el.moreModal.classList.remove('hidden'));
  }
  if (el.btnCloseMore) {
    el.btnCloseMore.addEventListener('click', () => el.moreModal.classList.add('hidden'));
  }
  if (el.btnMoreSwitchSlot) {
    el.btnMoreSwitchSlot.addEventListener('click', () => openProfileSlotModal(false));
  }
  if (el.btnMoreRename) {
    el.btnMoreRename.addEventListener('click', () => openShowoffModal(true));
  }
  if (el.btnEditName) {
    el.btnEditName.addEventListener('click', () => openProfileSlotModal(false));
  }
  if (el.heroAvatarBox) {
    el.heroAvatarBox.addEventListener('click', () => openProfileSlotModal(false));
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
        const file = new File([blob], 'p2_hero_showoff.png', { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], title: '小二勇者遠征團 · 學習成績表' }).catch(() => downloadShowoffPng());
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
      if (window.P2Tutorial) window.P2Tutorial.open();
    });
  }

  // Register PWA Service Worker when served over http/https (bypass HTTP cache for SW updates)
  if ('serviceWorker' in navigator && (location.protocol === 'http:' || location.protocol === 'https:')) {
    navigator.serviceWorker
      .register('./sw.js?v=29', { updateViaCache: 'none' })
      .then((reg) => {
        if (reg && typeof reg.update === 'function') reg.update().catch(() => {});
      })
      .catch(() => {});
  }

  // Boot Game
  renderHeader();
  updateSubjectTabUI();
  if (hasActiveMakeup()) {
    renderQuestion(state.pendingMakeupQuestion, true);
    if (isResting()) {
      startRestCooldown();
    }
  } else {
    if (isResting()) {
      state.restUntil = 0;
      saveState({ skipCloud: true });
    }
    renderQuestion(pickNextQuestion(), false);
  }

  if (!hasPickedSlotOnce) {
    // First open on this browser: pop up 01–25 passwordless account selector immediately!
    openProfileSlotModal(true);
  } else {
    if (!state.tutorialSeen && window.P2Tutorial) {
      state.tutorialSeen = true;
      saveState({ skipCloud: true });
      window.P2Tutorial.open();
    }
    if (getCloudSyncUrl()) {
      pullSlotFromCloud(activeSlot, true);
    }
  }
})();
