/**
 * 《小二勇者遠征團》01–25 號跨機雲端成績表 ＆ 存檔同步後端 (Google Apps Script)
 *
 * 安裝方法（2 分鐘搞掂，永久免費）：
 * 1. 開一個新 Google Sheet（試算表），按頂部選單「擴充功能 (Extensions)」→「Apps Script」。
 * 2. 刪走入面原本嘅幾行字，貼上呢份完整程式碼，按 💾 儲存。
 * 3. 按右上角藍色「部署 (Deploy)」→「新增部署作業 (New deployment)」。
 * 4. 左上齒輪揀「網頁應用程式 (Web app)」：
 *    - 執行身分 (Execute as)：我 (Me)
 *    - 誰可以存取 (Who has access)：所有人 (Anyone)   <-- 必揀「所有人」，25 位同學先可以免登入同步！
 * 5. 按「部署」並授權，複製條 `https://script.google.com/macros/s/.../exec` 網址即可！
 */

var SHEET_NAME = '01-25號成績表';
var SLOT_COUNT = 25;

function padSlot(n) {
  var s = String(n || '').replace(/\D/g, '');
  var num = parseInt(s, 10);
  if (!num || num < 1 || num > SLOT_COUNT) return '';
  return num < 10 ? '0' + num : String(num);
}

function getOrInitSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME, 0);
  }
  if (sheet.getLastRow() < SLOT_COUNT + 1) {
    var headers = [[
      '學號',
      '勇者名稱',
      '等級',
      '1月考題已溫 (159題)',
      '五科已溫細數',
      '總答啱題數',
      '答題準確率',
      '最高遠征 (米)',
      '目前章節',
      '最後更新 (香港時間)',
      'updatedAtMs',
      '存檔資料 JSON (請勿手動修改)'
    ]];
    sheet.getRange(1, 1, 1, headers[0].length).setValues(headers);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, headers[0].length)
      .setFontWeight('bold')
      .setBackground('#E0F2FE')
      .setFontColor('#0C4A6E');

    var existing = sheet.getLastRow() > 1
      ? sheet.getRange(2, 1, sheet.getLastRow() - 1, 12).getValues()
      : [];
    var bySlot = {};
    for (var i = 0; i < existing.length; i++) {
      var k = padSlot(existing[i][0]);
      if (k) bySlot[k] = existing[i];
    }

    var rows = [];
    for (var s = 1; s <= SLOT_COUNT; s++) {
      var code = padSlot(s);
      if (bySlot[code]) {
        bySlot[code][0] = "'" + code;
        rows.push(bySlot[code]);
      } else {
        rows.push([
          "'" + code,
          code + '號勇者',
          code === '25' ? 'Lv.30' : 'Lv.1',
          '0 / 159 (0%)',
          '中0 · 英0 · 數0 · 人0 · 科0',
          0,
          '未作答',
          0,
          '第 1 章',
          '-',
          0,
          ''
        ]);
      }
    }
    sheet.getRange(2, 1, SLOT_COUNT, 12).setValues(rows);
    sheet.setColumnWidth(1, 62);
    sheet.setColumnWidth(2, 120);
    sheet.setColumnWidth(3, 68);
    sheet.setColumnWidth(4, 145);
    sheet.setColumnWidth(5, 220);
    sheet.setColumnWidth(6, 95);
    sheet.setColumnWidth(7, 130);
    sheet.setColumnWidth(8, 110);
    sheet.setColumnWidth(9, 88);
    sheet.setColumnWidth(10, 165);
    sheet.hideColumns(11, 2); // Hide internal timestamp & raw JSON so the gradebook stays tidy!
  }
  return sheet;
}

function initSheet() {
  getOrInitSheet();
}

function uniqArr(a, b) {
  var map = {};
  var out = [];
  var list = (Array.isArray(a) ? a : []).concat(Array.isArray(b) ? b : []);
  for (var i = 0; i < list.length; i++) {
    var v = list[i];
    if (v !== null && v !== undefined && v !== '' && !map[v]) {
      map[v] = true;
      out.push(v);
    }
  }
  return out;
}

function mergeStates(older, newer) {
  if (!older || typeof older !== 'object') return newer;
  if (!newer || typeof newer !== 'object') return older;

  var rOld = Number(older.resetEpoch || 0);
  var rNew = Number(newer.resetEpoch || 0);
  if (rNew > rOld) return newer;
  if (rOld > rNew) return older;

  var maxLv = Math.max(Number(older.level || 1), Number(newer.level || 1));
  var oldEmpty = !Number(older.totalAnsweredRight || 0) && !Number(older.bestMeters || 0) && !(older.masteredIds && older.masteredIds.length);
  var newEmpty = !Number(newer.totalAnsweredRight || 0) && !Number(newer.bestMeters || 0) && !(newer.masteredIds && newer.masteredIds.length);
  if (oldEmpty && !newEmpty) {
    newer.level = Math.max(Number(newer.level || 1), maxLv);
    return newer;
  }
  if (newEmpty && !oldEmpty) {
    older.level = Math.max(Number(older.level || 1), maxLv);
    return older;
  }

  var rankOf = function (s) {
    return [
      Number(s.level || 1),
      Number(s.exp || 0),
      Number(s.totalAnsweredRight || 0),
      (s.masteredIds && s.masteredIds.length) ? s.masteredIds.length : 0,
      Number(s.bestMeters || 0),
      Number(s.coins || 0),
      Number(s.updatedAt || 0)
    ];
  };
  var cmpRank = function (a, b) {
    var ra = rankOf(a), rb = rankOf(b);
    for (var idx = 0; idx < ra.length; idx++) {
      if (ra[idx] !== rb[idx]) return ra[idx] - rb[idx];
    }
    return 0;
  };

  var base = cmpRank(newer, older) >= 0 ? newer : older;
  var other = base === newer ? older : newer;
  var merged = JSON.parse(JSON.stringify(base));

  // Strictly keep highest level/exp, coins & records so progress never goes backwards across devices
  var lvA = Number(base.level || 1), lvB = Number(other.level || 1);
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

  merged.masteredIds = uniqArr(base.masteredIds, other.masteredIds);
  merged.ownedRoles = uniqArr(base.ownedRoles, other.ownedRoles);
  merged.ownedPets = uniqArr(base.ownedPets, other.ownedPets);
  merged.chaptersClaimed = uniqArr(base.chaptersClaimed, other.chaptersClaimed);
  merged.achievementsClaimed = uniqArr(base.achievementsClaimed, other.achievementsClaimed);
  merged.bestiaryClaimed = uniqArr(base.bestiaryClaimed, other.bestiaryClaimed);

  merged.bossQuizCleared = Object.assign({}, other.bossQuizCleared || {}, base.bossQuizCleared || {});
  if (other.vipActive && !merged.vipActive) {
    merged.vipActive = true;
    merged.vipPlanLabel = other.vipPlanLabel || merged.vipPlanLabel || '';
    merged.vipExpiresAt = other.vipExpiresAt || merged.vipExpiresAt || null;
  }

  if (other.statsBySubject && typeof other.statsBySubject === 'object') {
    merged.statsBySubject = merged.statsBySubject || {};
    var subjs = ['chinese', 'english', 'math', 'gs', 'humanities', 'science'];
    for (var i = 0; i < subjs.length; i++) {
      var k = subjs[i];
      var sA = merged.statsBySubject[k] || { right: 0, total: 0 };
      var sB = other.statsBySubject[k] || { right: 0, total: 0 };
      var maxR = Math.max(Number(sA.right || 0), Number(sB.right || 0));
      var maxT = Math.max(Number(sA.total || 0), Number(sB.total || 0), maxR);
      merged.statsBySubject[k] = { right: maxR, total: maxT };
    }
  }
  return merged;
}

function summarizeSlotRow(code, row) {
  var rawJson = String(row[11] || '').trim();
  var hasData = Boolean(rawJson);
  var st = null;
  if (hasData) {
    try { st = JSON.parse(rawJson); } catch (_) { st = null; }
  }
  var exDone = 0;
  if (st && Array.isArray(st.masteredIds)) {
    for (var i = 0; i < st.masteredIds.length; i++) {
      if (String(st.masteredIds[i]).indexOf('ex-') === 0) exDone++;
    }
  }
  var defaultLv = code === '25' ? 30 : 1;
  var lvNum = st ? Math.max(defaultLv, Number(st.level || defaultLv)) : defaultLv;
  if (st && Number(st.resetEpoch || 0) > 0) lvNum = Number(st.level || 1);
  return {
    slot: code,
    playerName: (st && st.playerName) ? String(st.playerName) : String(row[1] || (code + '號勇者')),
    level: lvNum,
    selectedRole: (st && st.selectedRole) ? String(st.selectedRole) : 'knight',
    examMastered: exDone,
    totalAnsweredRight: st ? Number(st.totalAnsweredRight || 0) : Number(row[5] || 0),
    bestMeters: st ? Number(st.bestMeters || 0) : Number(row[7] || 0),
    updatedAt: Number(row[10] || (st && st.updatedAt) || 0),
    hasData: Boolean(lvNum > 1 || (st && (Number(st.totalAnsweredRight || 0) > 0 || Number(st.bestMeters || 0) > 0 || (st.playerName && st.playerName !== code + '號勇者'))))
  };
}

function buildAllSummaries(sheet) {
  var values = sheet.getRange(2, 1, SLOT_COUNT, 12).getValues();
  var slots = {};
  for (var i = 0; i < values.length; i++) {
    var code = padSlot(i + 1);
    slots[code] = summarizeSlotRow(code, values[i]);
  }
  return slots;
}

function buildRowFromState(code, st, summaryMeta) {
  var name = String((st && st.playerName) || (code + '號勇者')).trim() || (code + '號勇者');
  var lv = 'Lv.' + Number((st && st.level) || 1);
  var mIds = (st && Array.isArray(st.masteredIds)) ? st.masteredIds : [];
  var exSubj = { chinese: 0, english: 0, math: 0, humanities: 0, science: 0 };
  var exTotal = 0;
  for (var i = 0; i < mIds.length; i++) {
    var id = String(mIds[i]);
    if (id.indexOf('ex-') === 0) {
      exTotal++;
      if (id.indexOf('ex-chi-') === 0 || id.indexOf('ex-ord-chi-') === 0) exSubj.chinese++;
      else if (id.indexOf('ex-eng-') === 0 || id.indexOf('ex-ord-eng-') === 0) exSubj.english++;
      else if (id.indexOf('ex-mat-') === 0 || id.indexOf('ex-math-') === 0 || id.indexOf('ex-ord-mat-') === 0) exSubj.math++;
      else if (id.indexOf('ex-hum-') === 0 || id.indexOf('ex-ord-hum-') === 0) exSubj.humanities++;
      else if (id.indexOf('ex-sci-') === 0 || id.indexOf('ex-ord-sci-') === 0) exSubj.science++;
    }
  }
  if (summaryMeta && summaryMeta.examBySubj) {
    exSubj = Object.assign(exSubj, summaryMeta.examBySubj);
    if (typeof summaryMeta.examDone === 'number') exTotal = summaryMeta.examDone;
  }
  var exCap = (summaryMeta && summaryMeta.examTotal) ? Number(summaryMeta.examTotal) : 159;
  var exPct = exCap > 0 ? Math.round((exTotal / exCap) * 100) : 0;
  var examCol = exTotal + ' / ' + exCap + ' (' + exPct + '%)';
  var subjCol = '中' + exSubj.chinese + ' · 英' + exSubj.english + ' · 數' + exSubj.math + ' · 人' + exSubj.humanities + ' · 科' + exSubj.science;

  var stats = (st && st.statsBySubject) || {};
  var sumR = 0, sumT = 0;
  var keys = ['chinese', 'english', 'math', 'gs', 'humanities', 'science'];
  for (var j = 0; j < keys.length; j++) {
    var sObj = stats[keys[j]];
    if (sObj) {
      sumR += Number(sObj.right || 0);
      sumT += Number(sObj.total || 0);
    }
  }
  var accCol = sumT > 0 ? (Math.round((sumR / sumT) * 100) + '% (' + sumR + '/' + sumT + ')') : '未作答';
  var totalRight = Math.max(sumR, Number((st && st.totalAnsweredRight) || 0));
  var bestM = Number((st && st.bestMeters) || 0);
  var chCol = '第 ' + Number((summaryMeta && summaryMeta.frontierChapter) || (st && st.selectedStartChapter) || 1) + ' 章';
  var nowMs = Date.now();
  st.updatedAt = nowMs;
  var hkTime = Utilities.formatDate(new Date(nowMs), 'Asia/Hong_Kong', 'yyyy-MM-dd HH:mm:ss');

  return [
    "'" + code,
    name,
    lv,
    examCol,
    subjCol,
    totalRight,
    accCol,
    bestM,
    chCol,
    hkTime,
    nowMs,
    JSON.stringify(st)
  ];
}

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  try {
    var sheet = getOrInitSheet();
    var params = (e && e.parameter) || {};
    var action = String(params.action || 'list');

    if (action === 'load') {
      var code = padSlot(params.slot);
      if (!code) return jsonOut({ ok: false, error: 'Invalid slot (01-25)' });
      var rowIdx = parseInt(code, 10) + 1;
      var row = sheet.getRange(rowIdx, 1, 1, 12).getValues()[0];
      var raw = String(row[11] || '').trim();
      var state = null;
      if (raw) {
        try { state = JSON.parse(raw); } catch (_) { state = null; }
      }
      var resp = {
        ok: true,
        slot: code,
        updatedAt: Number(row[10] || 0),
        state: state
      };
      if (String(params.includeList || '') === '1') {
        resp.slots = buildAllSummaries(sheet);
      }
      return jsonOut(resp);
    }

    return jsonOut({
      ok: true,
      slots: buildAllSummaries(sheet)
    });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err && err.message || err) });
  }
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    var body = e && e.postData && e.postData.contents ? JSON.parse(e.postData.contents) : {};
    var action = String(body.action || 'save');
    var code = padSlot(body.slot);
    if (!code) return jsonOut({ ok: false, error: 'Invalid slot (01-25)' });

    var sheet = getOrInitSheet();
    var rowIdx = parseInt(code, 10) + 1;

    if (action === 'save' && body.state && typeof body.state === 'object') {
      var currentRow = sheet.getRange(rowIdx, 1, 1, 12).getValues()[0];
      var currentRaw = String(currentRow[11] || '').trim();
      var existingState = null;
      if (currentRaw) {
        try { existingState = JSON.parse(currentRaw); } catch (_) { existingState = null; }
      }
      var merged = existingState ? mergeStates(existingState, body.state) : body.state;
      var newRow = buildRowFromState(code, merged, body.meta || null);
      sheet.getRange(rowIdx, 1, 1, 12).setValues([newRow]);
      return jsonOut({
        ok: true,
        slot: code,
        updatedAt: newRow[10],
        state: merged
      });
    }

    return jsonOut({ ok: false, error: 'Unsupported action' });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err && err.message || err) });
  } finally {
    try { lock.releaseLock(); } catch (_) {}
  }
}
