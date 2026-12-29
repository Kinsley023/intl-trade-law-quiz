/* =====================================================================
   Intl Trade Law 期末衝刺站 — SPA Application Engine
   Features:
   - 6-Day Sprint Roadmap & 19 English Modules with 2-Min Plain Guides
   - Practice Room with Toggleable Keyword Hints (H), Plain Question Guide (G),
     and 3-Layer Beginner Explanations
   - 55-Question Stratified Final Mock Exam + 19-Module Weakness Analysis
   - Mistake Bank, Bookmarks, & Progress Persistence (localStorage)
   - Searchable Glossary & Landmark Cases Slide-Over Drawer
   ===================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "intl_trade_law_sprint_v2";
  const LETTERS = ["A", "B", "C", "D", "E"];

  // Combine core question banks & authentic past quizzes
  const ALL_QUESTIONS = [
    ...(window.QUIZ_QUESTIONS_PART1 || []),
    ...(window.QUIZ_QUESTIONS_PART2 || [])
  ];
  const PAST_QUIZZES = window.PAST_QUIZZES || [];
  const PAST_QUIZ_QUESTIONS = window.PAST_QUIZ_QUESTIONS || [];
  const OPTION_TRANSLATIONS = window.OPTION_TRANSLATIONS || {};
  const ALL_BANK_QUESTIONS = [...ALL_QUESTIONS, ...PAST_QUIZ_QUESTIONS];

  const MODULES = window.STUDY_MODULES || [];
  const CONCEPT_CARDS = window.CONCEPT_CARDS || {};
  const SPRINT_DAYS = window.SPRINT_DAYS || [];
  const GLOSSARY = window.GLOSSARY_ITEMS || [];

  const QUESTION_MAP = new Map(ALL_BANK_QUESTIONS.map(q => [q.id, q]));
  const MODULE_MAP = new Map(MODULES.map(m => [m.id, m]));
  const PAST_QUIZ_MAP = new Map(PAST_QUIZZES.map(pq => [pq.id, pq]));

  // ---------------- Persistent State ----------------
  function defaultProgress() {
    return {
      // qId -> { correct: number, wrong: number, lastSelected: number, lastCorrect: boolean }
      records: {},
      // qId -> mistakeCount
      mistakes: {},
      // array of qIds
      bookmarks: [],
      // array of { id, en, zh, source, mastered, addedAt }
      vocabBank: [],
      // array of manually checked module ids
      manualDoneModules: [],
      // array of past mock exam summaries
      examHistory: [],
      // preferences
      showHints: true,
      showQuestionZh: true,
      showOptionZh: true,
      theme: "light"
    };
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultProgress();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultProgress(), parsed);
    } catch (e) {
      return defaultProgress();
    }
  }

  let progress = loadProgress();

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      // ignore storage quota issues
    }
  }

  // ---------------- Runtime View State ----------------
  let currentView = "dashboard";
  let selectedDayFilter = "all"; // "all" or 1..6
  let activeGuideModuleId = 1;
  let activeCardsModuleId = 1;
  let guideReturnView = "dashboard";
  let cardsReturnView = "dashboard";
  let flippedCardIndices = new Set();
  let smartNextModuleId = 1;

  // Practice session state
  let practice = {
    title: "",
    moduleId: null, // if practicing a single module
    returnView: "dashboard",
    questions: [],
    index: 0,
    answers: {}, // index -> chosen option index (number) or sorted array for multi
    pendingMulti: [], // temporary multi-select picks before clicking submit
    showPlainForCurrent: false,
    isMistakeMode: false,
    showingSummary: false
  };

  // Mock exam state
  let exam = {
    active: false,
    title: "",
    scope: "all",
    questions: [],
    index: 0,
    answers: {}, // index -> option index
    flagged: new Set(),
    disableHints: true,
    timeLimitSec: 3600,
    elapsedSec: 0,
    timerId: null,
    lastResult: null,
    resultFilter: "wrong"
  };

  // Notebook & Glossary state
  let notebookTab = "mistakes";
  let vocabMaskChinese = false;
  let vocabHideMastered = false;
  let vocabRevealedIds = new Set();
  let vocabEditingId = null;
  let vocabPendingSource = "";
  let wordPickMode = false;
  let glossaryFilter = "all";
  let toastTimer = null;

  // Built-in offline dictionary for tough English exam words (supplements keywords + glossary + flashcards)
  const COMMON_LEGAL_WORDS = {
    derogate: "偏離／減損（暫時不受某項條約義務拘束）",
    derogates: "偏離／減損（義務）",
    exhaustive: "窮盡的／封閉列舉的（清單外不算）",
    "non-exhaustive": "非窮盡的／開放例示的",
    conjecture: "臆測／推測（無事實根據的猜測）",
    allegation: "單方面指控／主張（尚未證實）",
    predecessor: "前身／前任組織",
    remuneration: "補償金／報酬（TRIPS Art. 31 強制授權補償）",
    contingent: "以……為條件的／附條件的",
    prevalent: "普遍的／盛行的",
    prohibitive: "禁止性的（高到讓人買不起的稅率）",
    arbitrary: "恣意的／武斷的",
    unjustifiable: "不當的／無正當理由的",
    disguised: "偽裝的／變相的",
    substantive: "實體的（相對於程序的）",
    permissible: "被允許的／合法的",
    proprietary: "專屬的／專有的（智慧財產）",
    undisclosed: "未公開的／保密的",
    undertaking: "企業／營業主體；或「承諾／具結」",
    undertakings: "企業／營業主體；或「價格具結」",
    predatory: "掠奪性的（故意壓價趕走對手）",
    concession: "減讓／讓步（關稅承諾）",
    concessions: "關稅減讓承諾",
    ceiling: "天花板／上限",
    reciprocity: "互惠原則",
    unilateral: "單邊的／單方面的",
    multilateral: "多邊的（全體會員參與）",
    plurilateral: "複邊的（僅部分自願會員參與）",
    accession: "入會／加入條約",
    waiver: "義務豁免（特准暫免遵守）",
    consensus: "共識決（無人正式反對即通過）",
    retaliation: "報復措施（中止減讓）",
    remand: "發回更審（上訴機構無此權限）",
    standing: "當事人適格／訴訟資格",
    jurisdiction: "管轄權",
    provisional: "暫時性的／臨時的",
    definitive: "確定性的／終局的",
    affirmative: "肯定的（初判／終判認定成立）",
    attribution: "歸責／歸因",
    "non-attribution": "不歸責原則（不能把其他原因算在進口頭上）",
    specificity: "特定性（補貼僅針對特定企業／產業／地區）",
    adverse: "不利的／負面的",
    prejudice: "損害／嚴重損害（serious prejudice）",
    unforeseen: "無法預見的",
    prudential: "審慎監理的（確保金融體系穩定）",
    counterfeiting: "仿冒（商標仿冒）",
    piracy: "盜版（著作權盜版）",
    infringement: "侵權行為",
    willful: "故意的",
    wilful: "故意的",
    compulsory: "強制的（如 compulsory license 強制授權）",
    exhaustion: "權利耗盡（平行輸入議題）",
    parallel: "平行的（parallel imports 平行輸入／水貨）",
    diagnostic: "診斷的",
    therapeutic: "治療的",
    surgical: "外科手術的",
    nullification: "剝奪／無效化（條約利益）",
    impairment: "減損（條約利益）",
    chapeau: "前言／本文（Art. XX 開頭防濫用條款）",
    autarky: "自給自足／閉關自守（無貿易狀態）",
    oligopolistic: "寡占的",
    endowments: "稟賦（天然擁有的土地／勞力／資本）",
    tariffication: "關稅化（把配額改為關稅）",
    escalation: "升級（tariff escalation 關稅升級）",
    harmonization: "調和化／標準一致化",
    conformity: "符合性／合格評定",
    precautionary: "預防性的（科學證據不足時）",
    sanitary: "衛生檢疫的（人與動物健康）",
    phytosanitary: "植物檢疫的（植物健康）",
    contaminants: "污染物",
    toxins: "毒素",
    additives: "添加物",
    quarantine: "檢疫／隔離",
    epidemic: "流行病／疫病",
    nutritious: "有營養的",
    sovereignty: "國家主權",
    encroaches: "侵蝕／侵犯",
    exploitation: "剝削／利用",
    inequality: "不平等／貧富差距",
    diversification: "多角化／多樣化",
    provisions: "條文／規定",
    prevails: "優先適用／凌駕",
    annexed: "附屬於……的",
    integral: "不可分割的／構成整體一部的",
    stipulates: "明文規定",
    accorded: "給予／賦予（待遇）",
    favourable: "有利的／優惠的",
    favorable: "有利的／優惠的",
    substitutable: "可替代的",
    legitimate: "正當的／合法的",
    rationale: "根本理由／法理依據",
    comprise: "包含／由……組成",
    pertaining: "屬於／與……有關的",
    condemn: "譴責",
    contemplates: "設想／規定",
    constructed: "推算的（constructed value 推算價格）",
    exempted: "豁免的／免除的",
    threshold: "門檻／標準",
    criteria: "標準／要件（複數）",
    eligible: "有資格的／符合條件的",
    perceptible: "可感知的",
    overhauled: "徹底翻修／全面重建",
    avail: "利用／享有（過渡期等權利）",
    transitional: "過渡時期的",
    generic: "學名藥／非專利藥",
    patent: "專利",
    trademark: "商標",
    copyright: "著作權",
    geographical: "地理的（geographical indications 地理標示）",
    indications: "標示",
    sole: "唯一的（sole cause 唯一原因）",
    margin: "差額／幅度（margin of dumping 傾銷差額）",
    surge: "激增／暴增",
    subsidies: "補貼",
    subsidy: "補貼",
    countervailing: "平衡的（countervailing duties 平衡稅）",
    safeguard: "防衛措施（針對公平貿易進口激增）",
    safeguards: "防衛措施",
    dumping: "傾銷（低於正常價格出口）",
    quota: "配額（數量限制）",
    quotas: "配額",
    tariff: "關稅",
    tariffs: "關稅",
    bound: "約束的（bound tariff 關稅上限）",
    unbound: "未約束的／不作承諾的",
    applied: "實際執行的（applied tariff）",
    schedule: "減讓表／承諾表",
    schedules: "減讓表／承諾表",
    licensing: "許可制（自動／非自動輸入許可）",
    discrimination: "歧視／差別待遇",
    protectionism: "保護主義",
    domestic: "國內的／本國的",
    bilateral: "雙邊的（兩國之間）",
    regional: "區域的",
    customs: "海關／關稅",
    valuation: "估價（海關估價）",
    origin: "原產地",
    mandatory: "強制性的",
    voluntary: "自願性的",
    enforcement: "執法／強制執行",
    maintenance: "維持（權利維持）",
    acquisition: "取得（權利取得）",
    availability: "可取得性",
    mandates: "授權／任務（談判授權）",
    disciplines: "紀律／規範",
    integrity: "穩健性／完整性",
    monetary: "貨幣的",
    incentives: "誘因／獎勵",
    statutory: "法定的",
    retroactively: "溯及既往地",
    prospective: "面向未來的（不溯及既往）",
    remedies: "救濟措施",
    remedy: "救濟措施"
  };

  // Build unified offline lookup map (Full 1,865-word exam dictionary + Glossary + Module terms + Flashcards + Question keywords)
  const OFFLINE_WORD_DICT = new Map();
  Object.entries(window.WORD_DICTIONARY || {}).forEach(([k, v]) => OFFLINE_WORD_DICT.set(k.toLowerCase(), v));
  Object.entries(COMMON_LEGAL_WORDS).forEach(([k, v]) => {
    const key = k.toLowerCase();
    if (!OFFLINE_WORD_DICT.has(key)) OFFLINE_WORD_DICT.set(key, v);
  });
  ALL_BANK_QUESTIONS.forEach(q => {
    (q.keywords || []).forEach(([en, zh]) => {
      const key = String(en).trim().toLowerCase();
      if (key && zh && !OFFLINE_WORD_DICT.has(key)) OFFLINE_WORD_DICT.set(key, zh);
    });
  });
  MODULES.forEach(m => {
    (m.terms || []).forEach(([en, zh]) => {
      const key = String(en).trim().toLowerCase();
      if (key && zh && !OFFLINE_WORD_DICT.has(key)) OFFLINE_WORD_DICT.set(key, zh);
    });
  });
  Object.values(CONCEPT_CARDS).forEach(cc => {
    (cc.flashcards || []).forEach(fc => {
      const key = String(fc.term).trim().toLowerCase();
      if (key && fc.zh && !OFFLINE_WORD_DICT.has(key)) OFFLINE_WORD_DICT.set(key, fc.zh);
    });
  });
  GLOSSARY.forEach(g => {
    const key = String(g.title).trim().toLowerCase();
    if (key && g.desc && !OFFLINE_WORD_DICT.has(key)) OFFLINE_WORD_DICT.set(key, g.desc);
  });

  function lookupSingleToken(raw) {
    if (!raw) return "";
    if (OFFLINE_WORD_DICT.has(raw)) return OFFLINE_WORD_DICT.get(raw);
    const cleaned = raw.replace(/^'+|'+$/g, "").replace(/'s$/, "");
    if (cleaned && OFFLINE_WORD_DICT.has(cleaned)) return OFFLINE_WORD_DICT.get(cleaned);
    const base = cleaned || raw;
    const variants = [
      base.replace(/ies$/, "y"),
      base.replace(/ied$/, "y"),
      base.replace(/ves$/, "f"),
      base.replace(/es$/, ""),
      base.replace(/s$/, ""),
      base.replace(/ed$/, ""),
      base.replace(/ed$/, "e"),
      base.replace(/([a-z])\1ed$/, "$1"),
      base.replace(/ing$/, ""),
      base.replace(/ing$/, "e"),
      base.replace(/([a-z])\1ing$/, "$1")
    ];
    for (const v of variants) {
      if (v.length >= 2 && OFFLINE_WORD_DICT.has(v)) return OFFLINE_WORD_DICT.get(v);
    }
    return "";
  }

  function lookupWordZh(word) {
    const raw = String(word || "").trim().toLowerCase().replace(/^['-]+|['-]+$/g, "");
    if (!raw) return "";
    const direct = lookupSingleToken(raw);
    if (direct) return direct;
    // Handle hyphenated compound words (e.g. non-discriminatory, free-trade, case-by-case)
    if (raw.includes("-")) {
      const parts = raw.split("-").filter(Boolean);
      const translated = parts.map(p => lookupSingleToken(p)).filter(Boolean);
      if (translated.length) {
        return translated.map(t => t.split("（")[0]).join(" ＋ ");
      }
    }
    // Partial phrase fallback (clearly labeled)
    for (const [k, v] of OFFLINE_WORD_DICT.entries()) {
      if (raw.length >= 5 && (k.startsWith(raw + " ") || k.includes(" " + raw + " ") || k.endsWith(" " + raw) || k.includes("(" + raw + ")"))) {
        return `相關片語「${k}」：${v}`;
      }
    }
    return "";
  }

  function isWordInVocab(en) {
    const key = String(en || "").trim().toLowerCase();
    return (progress.vocabBank || []).some(item => item.en.trim().toLowerCase() === key);
  }

  function addOrToggleVocabQuick(en, zh, source) {
    if (!Array.isArray(progress.vocabBank)) progress.vocabBank = [];
    const cleanEn = String(en || "").trim();
    if (!cleanEn) return false;
    const key = cleanEn.toLowerCase();
    const idx = progress.vocabBank.findIndex(v => v.en.trim().toLowerCase() === key);
    if (idx >= 0) {
      progress.vocabBank.splice(idx, 1);
      saveProgress();
      updateGlobalCounters();
      showToast(`已從「我要背的單字」移除：${cleanEn}`);
      return false;
    }
    progress.vocabBank.unshift({
      id: "v_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
      en: cleanEn,
      zh: String(zh || lookupWordZh(cleanEn) || "").trim(),
      source: source || "",
      mastered: false,
      addedAt: new Date().toLocaleDateString("zh-TW", { month: "2-digit", day: "2-digit" })
    });
    saveProgress();
    updateGlobalCounters();
    showToast(`★ 已收進「我要背的單字」：${cleanEn}`);
    return true;
  }

  function openVocabModal(word, presetZh, source, editingId) {
    vocabEditingId = editingId || null;
    vocabPendingSource = source || "";
    const cleanWord = String(word || "").trim();
    const existing = editingId
      ? (progress.vocabBank || []).find(v => v.id === editingId)
      : (progress.vocabBank || []).find(v => v.en.trim().toLowerCase() === cleanWord.toLowerCase());

    const displayEn = existing ? existing.en : cleanWord;
    const autoZh = presetZh || lookupWordZh(displayEn);
    const displayZh = existing ? (existing.zh || autoZh) : autoZh;

    $("vocabModalTitle").textContent = existing ? "即時翻譯（已收進必背單字）" : "即時中文翻譯";
    const instantBox = $("vocabInstantBox");
    if (displayEn) {
      instantBox.classList.remove("hidden");
      $("vocabInstantWord").textContent = displayEn;
      $("vocabInstantZh").textContent = displayZh || "（查無內建詞條，可在下方自行補充中文筆記）";
    } else {
      instantBox.classList.add("hidden");
    }

    $("vocabInputEn").value = displayEn;
    $("vocabInputZh").value = displayZh;
    $("vocabSourcePreview").textContent = existing && existing.source
      ? `出處：${existing.source}`
      : (vocabPendingSource ? `出處：${vocabPendingSource}` : "提示：按下右側按鈕即可收進「錯題本與書籤 → 🔤 我要背的單字」集中背誦");
    $("btnSaveVocabModal").textContent = existing ? "✓ 更新單字筆記" : "★ 收進「我要背的單字」";

    $("vocabModalBackdrop").classList.remove("hidden");
    $("vocabModal").classList.remove("hidden");
  }

  function closeVocabModal() {
    $("vocabModalBackdrop").classList.add("hidden");
    $("vocabModal").classList.add("hidden");
    vocabEditingId = null;
  }

  function renderPickableText(str) {
    // Tokenize English words safely while preserving punctuation & HTML escaping
    const tokens = String(str || "").split(/([A-Za-z][A-Za-z0-9'-]*)/g);
    return tokens.map(tok => {
      if (/^[A-Za-z][A-Za-z0-9'-]*$/.test(tok) && tok.length >= 2) {
        const saved = isWordInVocab(tok);
        return `<span class="pick-word ${saved ? "is-saved" : ""}" data-pick-word="${escHtml(tok)}" role="button" tabindex="0">${escHtml(tok)}</span>`;
      }
      return escHtml(tok);
    }).join("");
  }

  // ---------------- Helpers ----------------
  const $ = id => document.getElementById(id);

  function escHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const mins = Math.floor(s / 60);
    const rem = s % 60;
    return String(mins).padStart(2, "0") + ":" + String(rem).padStart(2, "0");
  }

  function showToast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2300);
  }

  function getQuestionsByModule(modId) {
    return ALL_QUESTIONS.filter(q => q.module === modId);
  }

  function getQuestionsByPastQuiz(quizId) {
    return PAST_QUIZ_QUESTIONS.filter(q => q.quiz === quizId);
  }

  function getQuestionZh(q) {
    if (!q || !q.plainQuestion) return "";
    return q.plainQuestion.replace(/^這題在問：/, "").trim();
  }

  function getOptionZh(q, idx) {
    if (!q) return "";
    const list = q.optionsZh || OPTION_TRANSLATIONS[q.id];
    return Array.isArray(list) && list[idx] ? list[idx] : "";
  }

  function isMultiQuestion(q) {
    return Boolean(q && q.type === "multi" && Array.isArray(q.answers));
  }

  function isAnswerCorrect(q, chosen) {
    if (chosen === undefined || chosen === null) return false;
    if (isMultiQuestion(q)) {
      if (!Array.isArray(chosen) || chosen.length !== q.answers.length) return false;
      const a = chosen.slice().sort((x, y) => x - y);
      const b = q.answers.slice().sort((x, y) => x - y);
      return a.every((v, i) => v === b[i]);
    }
    return chosen === q.answer;
  }

  function formatChosenText(q, chosen) {
    if (chosen === undefined || chosen === null || (Array.isArray(chosen) && !chosen.length)) {
      return "（未作答）";
    }
    if (Array.isArray(chosen)) {
      return chosen.slice().sort((a, b) => a - b).map(i => LETTERS[i]).join("、");
    }
    return `${LETTERS[chosen]}. ${q.options[chosen] || ""}`;
  }

  function formatCorrectText(q) {
    if (isMultiQuestion(q)) {
      return q.answers.slice().sort((a, b) => a - b).map(i => LETTERS[i]).join("、") + "（多選全對）";
    }
    return `${LETTERS[q.answer]}. ${q.options[q.answer] || ""}`;
  }

  function getPastQuizStats(quizId) {
    const qs = getQuestionsByPastQuiz(quizId);
    let answered = 0;
    let correctLast = 0;
    qs.forEach(q => {
      const rec = progress.records[q.id];
      if (rec) {
        answered++;
        if (rec.lastCorrect) correctLast++;
      }
    });
    const pct = qs.length ? Math.round((correctLast / qs.length) * 100) : 0;
    return {
      total: qs.length,
      answered,
      correctLast,
      pct,
      isMastered: qs.length > 0 && pct >= 80
    };
  }

  function getModuleStats(modId) {
    const qs = getQuestionsByModule(modId);
    let answered = 0;
    let correctLast = 0;
    qs.forEach(q => {
      const rec = progress.records[q.id];
      if (rec) {
        answered++;
        if (rec.lastCorrect) correctLast++;
      }
    });
    const pct = qs.length ? Math.round((correctLast / qs.length) * 100) : 0;
    const isManual = progress.manualDoneModules.includes(modId);
    const isAutoMastered = qs.length > 0 && pct >= 80;
    return {
      total: qs.length,
      answered,
      correctLast,
      pct,
      isManual,
      isMastered: isManual || isAutoMastered
    };
  }

  // ---------------- Theme & Global Hint Toggle ----------------
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", progress.theme);
    $("themeIcon").textContent = progress.theme === "dark" ? "☀️" : "🌙";
  }

  function syncHintControls() {
    $("globalHintToggle").checked = progress.showHints;
    if (currentView === "practice") {
      renderPracticeHints();
    } else if (currentView === "exam-run") {
      renderExamHints();
    }
  }

  // ---------------- Navigation ----------------
  function switchView(viewId) {
    currentView = viewId;
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    const target = $("view-" + viewId);
    if (target) target.classList.add("active");

    // Highlight top nav
    document.querySelectorAll(".nav-btn").forEach(btn => {
      const v = btn.getAttribute("data-view");
      const active =
        v === viewId ||
        (v === "past-quizzes" && viewId === "practice" && practice.returnView === "past-quizzes") ||
        (v === "dashboard" && (viewId === "module-guide" || (viewId === "practice" && practice.returnView !== "past-quizzes" && practice.returnView !== "notebook" && practice.returnView !== "exam-result"))) ||
        (v === "notebook" && viewId === "practice" && practice.returnView === "notebook") ||
        (v === "exam-setup" && (viewId === "exam-run" || viewId === "exam-result" || (viewId === "practice" && practice.returnView === "exam-result")));
      btn.classList.toggle("active", active);
    });

    updateGlobalCounters();
    if (viewId === "dashboard") renderDashboard();
    if (viewId === "concept-cards") renderConceptCardsView(activeCardsModuleId);
    if (viewId === "past-quizzes") renderPastQuizzes();
    if (viewId === "exam-setup") {
      syncExamSetupUI();
      renderExamHistory();
    }
    if (viewId === "notebook") renderNotebook();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function getReturnLabel(view) {
    if (view === "practice" && practice.questions.length) {
      if (practice.showingSummary) return "← 返回本輪刷題總結";
      return `← 返回刷題（第 ${practice.index + 1}/${practice.questions.length} 題）`;
    }
    if (view === "past-quizzes") return "← 返回歷屆小考";
    if (view === "exam-result") return "← 返回模考報告";
    if (view === "notebook") return "← 返回錯題本與書籤";
    return "← 返回模組總覽";
  }

  function updateGlobalCounters() {
    const mistakeCount = Object.keys(progress.mistakes).length;
    const unmasteredVocab = (progress.vocabBank || []).filter(v => !v.mastered).length;
    $("navMistakeCount").textContent = mistakeCount + unmasteredVocab;
  }

  // ---------------- VIEW 1: DASHBOARD ----------------
  function renderDashboard() {
    const totalQ = ALL_QUESTIONS.length;
    const highlightCount = ALL_QUESTIONS.filter(q => q.isHighlighted).length;
    $("heroTotalQ").textContent = totalQ;
    $("heroHighlightCount").textContent = highlightCount;

    // Aggregate stats
    let totalAnswered = 0;
    let totalCorrectAttempts = 0;
    let totalAttempts = 0;
    ALL_QUESTIONS.forEach(q => {
      const rec = progress.records[q.id];
      if (rec) {
        totalAnswered++;
        totalCorrectAttempts += rec.correct || 0;
        totalAttempts += (rec.correct || 0) + (rec.wrong || 0);
      }
    });

    let masteredModules = 0;
    MODULES.forEach(m => {
      if (getModuleStats(m.id).isMastered) masteredModules++;
    });

    const sprintPct = MODULES.length ? Math.round((masteredModules / MODULES.length) * 100) : 0;
    $("sprintProgressText").textContent = `${masteredModules} / ${MODULES.length} 模組完成 (${sprintPct}%)`;
    $("sprintBarFill").style.width = `${sprintPct}%`;

    $("statModulesDone").textContent = `${masteredModules} / ${MODULES.length}`;
    $("statAnswered").textContent = `${totalAnswered} / ${totalQ}`;
    $("statAccuracy").textContent = totalAttempts ? `${Math.round((totalCorrectAttempts / totalAttempts) * 100)}%` : "--%";
    $("statMistakes").textContent = Object.keys(progress.mistakes).length;

    // Dynamic beginner-friendly Smart Start CTA
    const nextMod = MODULES.find(m => !getModuleStats(m.id).isMastered);
    const smartBtn = $("btnSmartStart");
    if (nextMod) {
      smartNextModuleId = nextMod.id;
      if (masteredModules === 0 && totalAnswered === 0) {
        smartBtn.textContent = `🚀 新手第 1 步：${nextMod.code} 白話導讀`;
      } else {
        smartBtn.textContent = `🚀 繼續學習：${nextMod.code} ${nextMod.titleZh}`;
      }
    } else {
      smartNextModuleId = null;
      smartBtn.textContent = "🎯 19 模組全達標！開打 55 題期末模考";
    }

    renderDayTabs();
    renderDayCallout();
    renderModuleGrid();
  }

  function renderDayTabs() {
    const container = $("dayTabs");
    let html = `<button class="day-tab ${selectedDayFilter === "all" ? "active" : ""}" data-day="all">全部 19 模組</button>`;
    SPRINT_DAYS.forEach(d => {
      const doneCount = d.modules.filter(id => getModuleStats(id).isMastered).length;
      const allDone = doneCount === d.modules.length;
      const active = selectedDayFilter === d.day;
      html += `<button class="day-tab ${active ? "active" : ""} ${allDone ? "day-done" : ""}" data-day="${d.day}">
        <span>${escHtml(d.label)}</span>
        <span style="opacity:.75;font-size:11.5px;">${allDone ? "✓" : `${doneCount}/${d.modules.length}`}</span>
      </button>`;
    });
    container.innerHTML = html;

    container.querySelectorAll(".day-tab").forEach(btn => {
      btn.addEventListener("click", () => {
        const val = btn.getAttribute("data-day");
        selectedDayFilter = val === "all" ? "all" : Number(val);
        renderDayTabs();
        renderDayCallout();
        renderModuleGrid();
      });
    });
  }

  function renderDayCallout() {
    const box = $("dayCallout");
    if (selectedDayFilter === "all") {
      box.innerHTML = `
        <div><strong>6 天衝刺攻略：</strong>每天點選上方 Day 1～Day 6，對每個模組先花 <strong>2 分鐘看白話導讀</strong>，再刷完當日英文題目（正確率達 80% 自動達標）。</div>
        <button class="btn btn-sm btn-secondary" id="btnCalloutDay1">從 Day 1 開始 →</button>
      `;
      const btn = $("btnCalloutDay1");
      if (btn) {
        btn.addEventListener("click", () => {
          selectedDayFilter = 1;
          renderDayTabs();
          renderDayCallout();
          renderModuleGrid();
        });
      }
      return;
    }

    const dayObj = SPRINT_DAYS.find(d => d.day === selectedDayFilter);
    if (!dayObj) return;
    const highlightOnly = $("optHighlightOnly").checked;
    const allDayQuestions = ALL_QUESTIONS.filter(q => dayObj.modules.includes(q.module));
    const hlDayQuestions = allDayQuestions.filter(q => q.isHighlighted);
    const activeQuestions = highlightOnly && hlDayQuestions.length ? hlDayQuestions : allDayQuestions;
    const btnLabel = highlightOnly && hlDayQuestions.length
      ? `一次刷完本日 ⭐ 劃記 ${hlDayQuestions.length} 題 →`
      : highlightOnly && !hlDayQuestions.length
        ? `本日無劃記題（改刷全 ${allDayQuestions.length} 題 →）`
        : `一次刷完本日 ${allDayQuestions.length} 題 →`;

    box.innerHTML = `
      <div>
        <strong>${escHtml(dayObj.label)} · ${escHtml(dayObj.title)}：</strong>
        ${escHtml(dayObj.goal)}
      </div>
      <button class="btn btn-sm btn-primary" id="btnPracticeDayAll">${escHtml(btnLabel)}</button>
    `;
    const btnDay = $("btnPracticeDayAll");
    if (btnDay) {
      btnDay.addEventListener("click", () => {
        let qs = activeQuestions.slice();
        if ($("optShuffle").checked) qs = shuffleArray(qs);
        const sessionTitle = highlightOnly && hlDayQuestions.length
          ? `${dayObj.label} ⭐ 劃記重點：${dayObj.title}`
          : `${dayObj.label}：${dayObj.title}`;
        startPracticeSession(sessionTitle, qs, null, "dashboard", false);
      });
    }
  }

  function renderModuleGrid() {
    const grid = $("moduleGrid");
    const highlightOnly = $("optHighlightOnly").checked;
    let list = MODULES.filter(m => selectedDayFilter === "all" || m.day === selectedDayFilter);
    if (highlightOnly) {
      list = list.filter(m => m.isHighlighted || getQuestionsByModule(m.id).some(q => q.isHighlighted));
    }

    if (!list.length) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">
        <h3>這一天沒有標註 ⭐ 劃記考點的模組</h3>
        <p>取消勾選右上角「只看 ⭐ 劃記考點」即可瀏覽本日所有模組。</p>
      </div>`;
      return;
    }

    grid.innerHTML = list.map(m => {
      const st = getModuleStats(m.id);
      return `
        <div class="module-card ${st.isMastered ? "is-mastered" : ""}" data-mod-id="${m.id}">
          <div class="mod-top">
            <div class="mod-top-left">
              <span class="badge badge-day">${escHtml(m.code)} · Day ${m.day}</span>
              <span class="badge badge-page">${escHtml(m.pages)}</span>
              ${m.isHighlighted ? `<span class="badge badge-hl">⭐ 劃記考點</span>` : ""}
              ${st.isMastered ? `<span class="badge badge-done">✓ 已達標</span>` : ""}
            </div>
            <button class="mod-check-btn ${st.isManual ? "checked" : ""}" data-toggle-done="${m.id}" title="手動標記本模組已完成">
              ✓
            </button>
          </div>
          <h3 class="mod-title-en">${escHtml(m.titleEn)}</h3>
          <div class="mod-title-zh">${escHtml(m.titleZh)}</div>
          <p class="mod-tldr">💡 ${escHtml(m.analogy)}</p>
          <div class="mod-progress">
            <div class="mod-progress-meta">
              <span>題庫 ${st.total} 題 · 已答 ${st.answered} 題</span>
              <strong>掌握度 ${st.pct}%</strong>
            </div>
            <div class="mini-bar">
              <div class="mini-bar-fill ${st.isMastered ? "done" : ""}" style="width:${st.pct}%"></div>
            </div>
          </div>
          <div class="mod-actions">
            <button class="btn btn-ghost btn-sm" data-open-guide="${m.id}">📖 白話導讀</button>
            <button class="btn btn-secondary btn-sm" data-open-cards="${m.id}">🗂️ 知識圖卡</button>
            <button class="btn btn-primary btn-sm" data-start-mod="${m.id}">✏️ 刷題 (${st.total})</button>
          </div>
        </div>
      `;
    }).join("");

    grid.querySelectorAll("[data-open-guide]").forEach(btn => {
      btn.addEventListener("click", () => openModuleGuide(Number(btn.getAttribute("data-open-guide")), "dashboard"));
    });
    grid.querySelectorAll("[data-open-cards]").forEach(btn => {
      btn.addEventListener("click", () => openConceptCards(Number(btn.getAttribute("data-open-cards")), "dashboard"));
    });
    grid.querySelectorAll("[data-start-mod]").forEach(btn => {
      btn.addEventListener("click", () => startModulePractice(Number(btn.getAttribute("data-start-mod")), "dashboard"));
    });
    grid.querySelectorAll("[data-toggle-done]").forEach(btn => {
      btn.addEventListener("click", e => {
        e.stopPropagation();
        const id = Number(btn.getAttribute("data-toggle-done"));
        const idx = progress.manualDoneModules.indexOf(id);
        if (idx >= 0) {
          progress.manualDoneModules.splice(idx, 1);
          showToast(`已取消手動完成：M${String(id).padStart(2, "0")}`);
        } else {
          progress.manualDoneModules.push(id);
          showToast(`已標記完成：M${String(id).padStart(2, "0")} ✓`);
        }
        saveProgress();
        renderDashboard();
      });
    });
  }

  // ---------------- VIEW 2: BEGINNER 2-MINUTE MODULE GUIDE ----------------
  function openModuleGuide(modId, returnView) {
    const m = MODULE_MAP.get(modId);
    if (!m) return;
    activeGuideModuleId = modId;
    if (returnView !== undefined) {
      guideReturnView = returnView;
    }

    const qs = getQuestionsByModule(modId);
    $("btnGuideBack").textContent = getReturnLabel(guideReturnView);
    $("guideDayBadge").textContent = `Day ${m.day}`;
    $("guidePageBadge").textContent = `簡報 ${m.pages}`;
    $("guideHlBadge").classList.toggle("hidden", !m.isHighlighted);
    $("guideCode").textContent = `MODULE ${String(m.id).padStart(2, "0")} / 19`;
    $("guideTitleEn").textContent = m.titleEn;
    $("guideTitleZh").textContent = m.titleZh;
    $("guideAnalogy").textContent = m.analogy;
    $("guideTakeaways").innerHTML = m.takeaways.map(t => `<li>${escHtml(t)}</li>`).join("");
    $("guideTerms").innerHTML = m.terms.map(([en, zh]) => `
      <div class="term-row">
        <strong>${escHtml(en)}</strong>
        <span>${escHtml(zh)}</span>
      </div>
    `).join("");

    if (m.cases && m.cases.length) {
      $("guideCasesSection").classList.remove("hidden");
      $("guideCases").innerHTML = m.cases.map(([name, story]) => `
        <div class="case-mini-card">
          <strong>${escHtml(name)}</strong>
          <div>${escHtml(story)}</div>
        </div>
      `).join("");
    } else {
      $("guideCasesSection").classList.add("hidden");
    }

    $("guideTrap").textContent = m.trap;
    $("guideQuizCount").textContent = qs.length;

    $("btnGuidePrevMod").disabled = modId <= 1;
    $("btnGuideNextMod").disabled = modId >= MODULES.length;

    switchView("module-guide");
  }

  // ---------------- VIEW 2B: INTERACTIVE CONCEPT & RULE CARDS ----------------
  function openConceptCards(modId, returnView) {
    if (!MODULE_MAP.has(modId)) return;
    activeCardsModuleId = modId;
    if (returnView !== undefined) {
      cardsReturnView = returnView;
    }
    flippedCardIndices = new Set();
    switchView("concept-cards");
  }

  function renderConceptCardsView(modId) {
    const m = MODULE_MAP.get(modId);
    const data = CONCEPT_CARDS[modId];
    if (!m || !data) return;
    activeCardsModuleId = modId;

    const qs = getQuestionsByModule(modId);

    // Top badges & headers
    $("btnCardsBack").textContent = getReturnLabel(cardsReturnView);
    $("ccDayBadge").textContent = `Day ${m.day}`;
    $("ccPageBadge").textContent = `簡報 ${m.pages}`;
    $("ccHlBadge").classList.toggle("hidden", !m.isHighlighted);
    $("ccCode").textContent = `CONCEPT & RULE CARDS · MODULE ${String(m.id).padStart(2, "0")} / ${MODULES.length}`;
    $("ccTitleEn").textContent = m.titleEn;
    $("ccTitleZh").textContent = m.titleZh;
    $("ccQuizCount").textContent = qs.length;

    $("btnCardsPrevMod").disabled = modId <= 1;
    $("btnCardsNextMod").disabled = modId >= MODULES.length;

    // Module switcher pill strip (shows mastered state too)
    const strip = $("ccModuleStrip");
    strip.innerHTML = MODULES.map(mod => {
      const done = getModuleStats(mod.id).isMastered;
      return `
        <button class="cc-mod-pill ${mod.id === modId ? "active" : ""} ${mod.isHighlighted ? "is-hl" : ""} ${done ? "is-done" : ""}" data-cc-mod="${mod.id}" title="${escHtml(mod.titleZh)}${done ? "（已達標）" : ""}">
          ${escHtml(mod.code)}${mod.isHighlighted ? "⭐" : ""}${done ? "✓" : ""}
        </button>
      `;
    }).join("");
    strip.querySelectorAll("[data-cc-mod]").forEach(btn => {
      btn.addEventListener("click", () => {
        const nextId = Number(btn.getAttribute("data-cc-mod"));
        activeCardsModuleId = nextId;
        flippedCardIndices = new Set();
        renderConceptCardsView(nextId);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    // (a) Collapsible Rule Tree
    const t = data.tree;
    const treeEl = $("ccRuleTree");
    treeEl.innerHTML = `
      <div class="tree-node node-rule" data-tree-node="rule">
        <span class="tree-node-dot" aria-hidden="true"></span>
        <button class="tree-trigger" type="button" aria-expanded="true">
          <span class="tree-trigger-left">
            <span class="tree-step-pill">1 · RULE 原則</span>
            <span class="tree-trigger-title">${escHtml(t.rule.title)}</span>
          </span>
          <span class="tree-chevron" aria-hidden="true">▾</span>
        </button>
        <div class="tree-body">
          <p class="tree-summary">${escHtml(t.rule.summary)}</p>
        </div>
      </div>

      <div class="tree-node node-elements" data-tree-node="elements">
        <span class="tree-node-dot" aria-hidden="true"></span>
        <button class="tree-trigger" type="button" aria-expanded="true">
          <span class="tree-trigger-left">
            <span class="tree-step-pill">2 · ELEMENTS 構成要件</span>
            <span class="tree-trigger-title">必須掌握的核心要件與步驟（共 ${t.elements.length} 項）</span>
          </span>
          <span class="tree-chevron" aria-hidden="true">▾</span>
        </button>
        <div class="tree-body">
          <ul class="tree-sublist">
            ${t.elements.map((el, i) => `
              <li>
                <span class="tree-sub-num">${i + 1}</span>
                <span>${escHtml(el)}</span>
              </li>
            `).join("")}
          </ul>
        </div>
      </div>

      <div class="tree-node node-exceptions" data-tree-node="exceptions">
        <span class="tree-node-dot" aria-hidden="true"></span>
        <button class="tree-trigger" type="button" aria-expanded="true">
          <span class="tree-trigger-left">
            <span class="tree-step-pill">3 · EXCEPTIONS 例外與抗辯</span>
            <span class="tree-trigger-title">適用例外、特殊情形與彈性條款（共 ${t.exceptions.length} 項）</span>
          </span>
          <span class="tree-chevron" aria-hidden="true">▾</span>
        </button>
        <div class="tree-body">
          <ul class="tree-sublist">
            ${t.exceptions.map((ex, i) => `
              <li>
                <span class="tree-sub-num">${i + 1}</span>
                <span>${escHtml(ex)}</span>
              </li>
            `).join("")}
          </ul>
        </div>
      </div>

      <div class="tree-node node-trap" data-tree-node="trap">
        <span class="tree-node-dot" aria-hidden="true"></span>
        <button class="tree-trigger" type="button" aria-expanded="true">
          <span class="tree-trigger-left">
            <span class="tree-step-pill">4 · EXAM TRAP 常見陷阱</span>
            <span class="tree-trigger-title">期末選擇題最常挖的坑（務必避雷！）</span>
          </span>
          <span class="tree-chevron" aria-hidden="true">▾</span>
        </button>
        <div class="tree-body">
          <p class="tree-summary" style="color:var(--text);font-weight:600;">⚠️ ${escHtml(t.trap)}</p>
        </div>
      </div>
    `;

    treeEl.querySelectorAll(".tree-trigger").forEach(btn => {
      btn.addEventListener("click", () => {
        const node = btn.closest(".tree-node");
        const isCollapsed = node.classList.toggle("collapsed");
        btn.setAttribute("aria-expanded", String(!isCollapsed));
      });
    });

    // (b) 3D Flip English Legal Term Flashcards
    const fcGrid = $("ccFlashcardGrid");
    fcGrid.innerHTML = data.flashcards.map((fc, idx) => `
      <button type="button" class="flip-card ${flippedCardIndices.has(idx) ? "flipped" : ""}" data-fc-idx="${idx}" aria-label="翻轉字卡：${escHtml(fc.term)}">
        <div class="flip-card-inner">
          <div class="flip-face flip-front">
            <div class="flip-front-top">
              <span class="flip-micro">TERM ${idx + 1} / ${data.flashcards.length}</span>
              <span class="badge badge-morandi">${escHtml(fc.tag)}</span>
            </div>
            <div class="flip-term">${escHtml(fc.term)}</div>
            <div class="flip-prompt">↻ 點擊翻面看中文解釋與考點線索</div>
          </div>
          <div class="flip-face flip-back">
            <div class="flip-back-term">${escHtml(fc.term)}</div>
            <p class="flip-back-zh">${escHtml(fc.zh)}</p>
            <div class="flip-back-cue"><strong>🎯 考點線索：</strong>${escHtml(fc.cue)}</div>
            <button type="button" class="fc-save-btn ${isWordInVocab(fc.term) ? "is-saved" : ""}" data-fc-save="${idx}">
              ${isWordInVocab(fc.term) ? "★ 已收進必背單字" : "☆ 收進我要背的單字"}
            </button>
          </div>
        </div>
      </button>
    `).join("");

    updateFlipCounter(data.flashcards.length);

    fcGrid.querySelectorAll("[data-fc-save]").forEach(btn => {
      btn.addEventListener("click", e => {
        e.stopPropagation();
        const idx = Number(btn.getAttribute("data-fc-save"));
        const fc = data.flashcards[idx];
        if (!fc) return;
        const added = addOrToggleVocabQuick(fc.term, `${fc.zh}（考點：${fc.cue}）`, `知識圖卡 ${m.code}`);
        btn.classList.toggle("is-saved", added);
        btn.textContent = added ? "★ 已收進必背單字" : "☆ 收進我要背的單字";
      });
    });

    fcGrid.querySelectorAll(".flip-card").forEach(card => {
      card.addEventListener("click", () => {
        const idx = Number(card.getAttribute("data-fc-idx"));
        if (flippedCardIndices.has(idx)) {
          flippedCardIndices.delete(idx);
          card.classList.remove("flipped");
        } else {
          flippedCardIndices.add(idx);
          card.classList.add("flipped");
        }
        updateFlipCounter(data.flashcards.length);
      });
    });

    // (c) Side-by-Side Comparison Table
    const comp = data.comparison;
    $("ccCompTitle").textContent = comp.title;
    $("ccCompTableWrap").innerHTML = `
      <table class="comp-table">
        <thead>
          <tr>${comp.headers.map(h => `<th>${escHtml(h)}</th>`).join("")}</tr>
        </thead>
        <tbody>
          ${comp.rows.map(row => `
            <tr>${row.map(cell => `<td>${escHtml(cell)}</td>`).join("")}</tr>
          `).join("")}
        </tbody>
      </table>
    `;
    $("ccCompTip").textContent = `💡 考場一秒區分口訣：${comp.tip}`;
  }

  function updateFlipCounter(total) {
    $("ccFlipCounter").textContent = `已翻開 ${flippedCardIndices.size} / ${total} 張`;
  }

  // ---------------- VIEW 2C: AUTHENTIC PAST QUIZZES (9 QUIZZES, 90 QUESTIONS) ----------------
  function renderPastQuizzes() {
    const totalQ = PAST_QUIZ_QUESTIONS.length;
    let answered = 0;
    let correctAttempts = 0;
    let totalAttempts = 0;
    let mistakesCount = 0;

    PAST_QUIZ_QUESTIONS.forEach(q => {
      const rec = progress.records[q.id];
      if (rec) {
        answered++;
        correctAttempts += rec.correct || 0;
        totalAttempts += (rec.correct || 0) + (rec.wrong || 0);
      }
      if (progress.mistakes[q.id]) mistakesCount++;
    });

    let masteredQuizzes = 0;
    PAST_QUIZZES.forEach(pq => {
      if (getPastQuizStats(pq.id).isMastered) masteredQuizzes++;
    });

    const pct = PAST_QUIZZES.length ? Math.round((masteredQuizzes / PAST_QUIZZES.length) * 100) : 0;
    $("pqProgressText").textContent = `${masteredQuizzes} / ${PAST_QUIZZES.length} 次小考達標 (${pct}%)`;
    $("pqBarFill").style.width = `${pct}%`;

    $("pqStatQuizzesDone").textContent = `${masteredQuizzes} / ${PAST_QUIZZES.length}`;
    $("pqStatAnswered").textContent = `${answered} / ${totalQ}`;
    $("pqStatAccuracy").textContent = totalAttempts ? `${Math.round((correctAttempts / totalAttempts) * 100)}%` : "--%";
    $("pqStatMistakes").textContent = mistakesCount;

    const grid = $("pastQuizGrid");
    grid.innerHTML = PAST_QUIZZES.map(pq => {
      const st = getPastQuizStats(pq.id);
      const hasMulti = getQuestionsByPastQuiz(pq.id).some(q => isMultiQuestion(q));
      return `
        <div class="module-card ${st.isMastered ? "is-mastered" : ""}">
          <div class="mod-top">
            <div class="mod-top-left">
              <span class="badge badge-day">${escHtml(pq.label)}</span>
              <span class="badge badge-page">${escHtml(pq.date)}</span>
              ${hasMulti ? `<span class="badge badge-hl">☑️ 含多選</span>` : `<span class="badge badge-morandi">${escHtml(pq.note)}</span>`}
              ${st.isMastered ? `<span class="badge badge-done">✓ 已達標</span>` : ""}
            </div>
          </div>
          <h3 class="mod-title-en">${escHtml(pq.titleEn)}</h3>
          <div class="mod-title-zh">${escHtml(pq.title)}</div>
          <p class="mod-tldr">📝 ${escHtml(pq.desc)}</p>
          <div class="mod-progress">
            <div class="mod-progress-meta">
              <span>原題 ${st.total} 題 · 已答 ${st.answered} 題</span>
              <strong>掌握度 ${st.pct}%</strong>
            </div>
            <div class="mini-bar">
              <div class="mini-bar-fill ${st.isMastered ? "done" : ""}" style="width:${st.pct}%"></div>
            </div>
          </div>
          <div class="pq-card-actions">
            <button class="btn btn-ghost btn-sm" data-pq-guide="${pq.guideModule}">📖 對應導讀</button>
            <button class="btn btn-primary btn-sm" data-pq-start="${pq.id}">✏️ 刷 ${escHtml(pq.label)} (${st.total})</button>
          </div>
        </div>
      `;
    }).join("");

    grid.querySelectorAll("[data-pq-guide]").forEach(btn => {
      btn.addEventListener("click", () => openModuleGuide(Number(btn.getAttribute("data-pq-guide")), "past-quizzes"));
    });
    grid.querySelectorAll("[data-pq-start]").forEach(btn => {
      btn.addEventListener("click", () => {
        const qId = Number(btn.getAttribute("data-pq-start"));
        const pq = PAST_QUIZ_MAP.get(qId);
        if (!pq) return;
        const qs = getQuestionsByPastQuiz(qId);
        startPracticeSession(`📝 ${pq.label} · ${pq.title}`, qs, null, "past-quizzes", false);
      });
    });
  }

  // ---------------- VIEW 3: PRACTICE ROOM ----------------
  function startModulePractice(modId, returnView) {
    const m = MODULE_MAP.get(modId);
    if (!m) return;
    let qs = getQuestionsByModule(modId);
    if ($("optHighlightOnly").checked) {
      const hl = qs.filter(q => q.isHighlighted);
      if (hl.length) qs = hl;
    }
    if ($("optShuffle").checked) qs = shuffleArray(qs);
    startPracticeSession(`${m.code} · ${m.titleZh}`, qs, modId, returnView || "dashboard", false);
  }

  function startPracticeSession(title, questions, moduleId, returnView, isMistakeMode) {
    if (!questions || !questions.length) {
      showToast("目前沒有符合條件的題目！");
      return;
    }
    practice = {
      title,
      moduleId,
      returnView: returnView || "dashboard",
      questions,
      index: 0,
      answers: {},
      pendingMulti: [],
      showPlainForCurrent: false,
      isMistakeMode: !!isMistakeMode,
      showingSummary: false
    };
    $("practiceDrawer").classList.add("hidden");
    $("practiceSummaryCard").classList.add("hidden");
    $("practiceQuestionCard").classList.remove("hidden");
    wordPickMode = false;
    $("btnPracticeBack").textContent = getReturnLabel(practice.returnView);
    switchView("practice");
    renderPracticeQuestion();
  }

  function showPracticeSummary() {
    practice.showingSummary = true;
    $("practiceDrawer").classList.add("hidden");
    $("practiceQuestionCard").classList.add("hidden");
    $("practiceSummaryCard").classList.remove("hidden");

    const total = practice.questions.length;
    let correct = 0;
    let wrong = 0;
    let skipped = 0;
    const wrongQuestions = [];

    practice.questions.forEach((q, i) => {
      const ans = practice.answers[i];
      if (ans === undefined) {
        skipped++;
      } else if (isAnswerCorrect(q, ans)) {
        correct++;
      } else {
        wrong++;
        wrongQuestions.push(q);
      }
    });

    const answered = correct + wrong;
    const acc = answered ? Math.round((correct / answered) * 100) : 0;

    $("sumCorrect").textContent = correct;
    $("sumWrong").textContent = wrong;
    $("sumSkipped").textContent = skipped;
    $("sumAccuracy").textContent = answered ? `${acc}%` : "--%";

    if (skipped === total) {
      $("summaryHeadline").textContent = "本輪尚未作答任何題目";
      $("summarySubtext").textContent = `${practice.title}（共 ${total} 題）—— 可以點下方按鈕回頭作答，或先看白話導讀與知識圖卡！`;
    } else if (wrong === 0 && skipped === 0) {
      $("summaryHeadline").textContent = "🎉 本輪全對！表現太棒了！";
      $("summarySubtext").textContent = `${practice.title} · 共答對 ${correct} / ${total} 題（100%）。`;
    } else if (acc >= 80) {
      $("summaryHeadline").textContent = "👍 掌握度很穩，繼續前進！";
      $("summarySubtext").textContent = `${practice.title} · 共答對 ${correct} 題、答錯 ${wrong} 題${skipped ? `、略過 ${skipped} 題` : ""}。`;
    } else {
      $("summaryHeadline").textContent = "本輪完成！把錯題清掉就會大進步";
      $("summarySubtext").textContent = `${practice.title} · 所有答錯題目都已自動存進「錯題本」，建議立刻重練一次加深印象。`;
    }

    // Module mastery banner
    const masteryBanner = $("summaryMasteryBanner");
    if (practice.moduleId) {
      const mod = MODULE_MAP.get(practice.moduleId);
      const st = getModuleStats(practice.moduleId);
      masteryBanner.classList.remove("hidden");
      if (st.isMastered) {
        masteryBanner.className = "summary-mastery-banner is-done";
        masteryBanner.textContent = `✓ ${mod.code} ${mod.titleZh} 已達標（累計掌握度 ${st.pct}%）！可以放心往下一個模組前進。`;
      } else {
        masteryBanner.className = "summary-mastery-banner is-progress";
        masteryBanner.textContent = `📌 ${mod.code} 目前累計掌握度 ${st.pct}%（達 80% 自動達標）—— 建議重練本輪錯題或複習知識圖卡！`;
      }
    } else {
      masteryBanner.classList.add("hidden");
    }

    // Retry wrong button
    const retryBtn = $("btnSummaryRetryWrong");
    if (wrongQuestions.length) {
      retryBtn.classList.remove("hidden");
      retryBtn.textContent = `🔁 立刻重練本輪錯題 (${wrongQuestions.length} 題)`;
    } else {
      retryBtn.classList.add("hidden");
    }

    // Next module CTA
    const nextModBtn = $("btnSummaryNextMod");
    const openCardsBtn = $("btnSummaryOpenCards");
    if (practice.moduleId) {
      openCardsBtn.classList.remove("hidden");
      const nextMod = MODULE_MAP.get(practice.moduleId + 1);
      if (nextMod) {
        nextModBtn.classList.remove("hidden");
        nextModBtn.textContent = `➡️ 下一模組：${nextMod.code} 白話導讀`;
      } else {
        nextModBtn.classList.add("hidden");
      }
    } else {
      openCardsBtn.classList.add("hidden");
      nextModBtn.classList.add("hidden");
    }

    $("btnSummaryReviewRound").textContent = skipped > 0
      ? `🔍 回頭檢視／補完未答題目 (${skipped} 題)`
      : "🔍 回頭檢視本輪題目與解析";
    $("btnSummaryDone").textContent = getReturnLabel(practice.returnView);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function hidePracticeSummary() {
    practice.showingSummary = false;
    $("practiceSummaryCard").classList.add("hidden");
    $("practiceQuestionCard").classList.remove("hidden");
    renderPracticeQuestion();
  }

  function renderPracticeQuestion() {
    const q = practice.questions[practice.index];
    const total = practice.questions.length;
    const mod = MODULE_MAP.get(q.module);
    const chosen = practice.answers[practice.index];
    const hasAnswered = chosen !== undefined;

    $("practiceTitle").textContent = practice.title;
    $("practiceCounter").textContent = `${practice.index + 1} / ${total}`;
    $("practiceProgressBar").style.width = `${Math.round(((practice.index + 1) / total) * 100)}%`;

    // Show "back to module guide / concept cards" buttons
    const guideBtn = $("btnPracticeOpenGuide");
    const cardsBtn = $("btnPracticeOpenCards");
    if (mod) {
      guideBtn.classList.remove("hidden");
      guideBtn.textContent = `📖 ${mod.code} 導讀`;
      cardsBtn.classList.remove("hidden");
      cardsBtn.textContent = `🗂️ ${mod.code} 圖卡`;
    } else {
      guideBtn.classList.add("hidden");
      cardsBtn.classList.add("hidden");
    }

    // Badges
    let badgesHtml = "";
    if (q.isPastQuiz) {
      const pq = PAST_QUIZ_MAP.get(q.quiz);
      badgesHtml += `<span class="badge badge-day">📝 ${escHtml(pq ? pq.label : `小考(${q.quiz})`)} Q${q.num}</span>`;
    } else {
      badgesHtml += `<span class="badge badge-day">${escHtml(mod ? mod.code : "")} · ${escHtml(mod ? mod.titleZh : "")}</span>`;
    }
    badgesHtml += `<span class="badge badge-page">${q.isPastQuiz ? escHtml(mod ? `${mod.code} ${mod.titleZh}` : q.pages) : `簡報 ${escHtml(q.pages)}`}</span>`;
    if (isMultiQuestion(q)) {
      badgesHtml += `<span class="badge badge-hl">☑️ 多選題</span>`;
    } else if (q.isHighlighted) {
      badgesHtml += `<span class="badge badge-hl">⭐ 劃記考點</span>`;
    }
    $("practiceBadges").innerHTML = badgesHtml;

    // Bookmark button
    const isBookmarked = progress.bookmarks.includes(q.id);
    const bmBtn = $("btnBookmark");
    bmBtn.textContent = isBookmarked ? "★ 已收書籤" : "☆ 書籤";
    bmBtn.classList.toggle("active", isBookmarked);

    // Toggleable Traditional Chinese Question Stem Translation (persisted!)
    const plainBtn = $("btnPlainToggle");
    const showQZh = Boolean(progress.showQuestionZh);
    const qZhText = getQuestionZh(q);
    plainBtn.classList.toggle("active-blue", showQZh);
    plainBtn.textContent = showQZh ? "🈶 題目翻譯：開" : "🈶 題目翻譯：關";
    $("practicePlainText").textContent = qZhText;
    $("practicePlainPanel").classList.toggle("hidden", !(showQZh && qZhText));

    // Word Pick Mode button & banner
    const pickBtn = $("btnWordPickMode");
    pickBtn.classList.toggle("active", wordPickMode);
    pickBtn.textContent = wordPickMode ? "🖍️ 標記生字：開" : "🖍️ 標記生字";
    $("wordPickBanner").classList.toggle("hidden", !wordPickMode);

    // Stem (normal text OR clickable English words in Word Pick Mode)
    const stemEl = $("practiceQuestion");
    const qSourceLabel = q.isPastQuiz ? `小考(${q.quiz}) Q${q.num}` : `${mod ? mod.code : ""} ${q.id.toUpperCase()}`;
    if (wordPickMode) {
      stemEl.innerHTML = renderPickableText(q.question);
    } else {
      stemEl.textContent = q.question;
    }

    // Keywords hint
    renderPracticeHints();

    // Option translation toggle button state
    const optZhBtn = $("btnOptionZhToggle");
    optZhBtn.classList.toggle("active-blue", progress.showOptionZh);
    optZhBtn.textContent = progress.showOptionZh ? "🈶 選項翻譯：開" : "🈶 選項翻譯：關";

    // Options (supports single-choice 3–5 options AND multi-select, with toggleable ZH translation & word pick!)
    const multi = isMultiQuestion(q);
    const showOptZh = Boolean(progress.showOptionZh);
    const optList = $("practiceOptions");
    const multiWrap = $("practiceMultiSubmitWrap");

    optList.innerHTML = q.options.map((opt, idx) => {
      let cls = "option-btn";
      if (wordPickMode) cls += " is-pick-mode";
      if (multi) {
        if (hasAnswered) {
          const picked = Array.isArray(chosen) && chosen.includes(idx);
          const isTrue = q.answers.includes(idx);
          if (picked && isTrue) cls += " correct";
          else if (picked && !isTrue) cls += " wrong";
          else if (!picked && isTrue) cls += " missed";
        } else if (practice.pendingMulti.includes(idx)) {
          cls += " selected";
        }
      } else if (hasAnswered) {
        if (idx === q.answer) cls += " correct";
        else if (idx === chosen && idx !== q.answer) cls += " wrong";
      }
      const badgeLabel = multi && !hasAnswered
        ? (practice.pendingMulti.includes(idx) ? "✓" : LETTERS[idx])
        : LETTERS[idx];
      const zhText = showOptZh ? getOptionZh(q, idx) : "";
      const enHtml = wordPickMode ? renderPickableText(opt) : escHtml(opt);
      const tag = wordPickMode ? "div" : "button";
      const extraAttr = wordPickMode
        ? ""
        : `type="button" ${hasAnswered ? "disabled" : ""}`;
      return `
        <${tag} class="${cls}" data-opt-idx="${idx}" ${extraAttr}>
          <span class="option-letter">${badgeLabel}</span>
          <span class="option-content">
            <span class="option-en">${enHtml}</span>
            ${zhText ? `<span class="option-zh">${escHtml(zhText)}</span>` : ""}
          </span>
        </${tag}>
      `;
    }).join("");

    if (wordPickMode) {
      $("practiceQuestionCard").querySelectorAll("[data-pick-word]").forEach(span => {
        span.addEventListener("click", e => {
          e.stopPropagation();
          e.preventDefault();
          const w = span.getAttribute("data-pick-word");
          openVocabModal(w, "", qSourceLabel);
        });
      });
    } else if (!hasAnswered) {
      optList.querySelectorAll(".option-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-opt-idx"));
          if (multi) togglePracticeMultiOption(idx);
          else selectPracticeOption(idx);
        });
      });
    }

    if (multi && !hasAnswered) {
      multiWrap.classList.remove("hidden");
      const pickedLetters = practice.pendingMulti.slice().sort((a, b) => a - b).map(i => LETTERS[i]).join("、");
      $("practiceMultiHint").textContent = pickedLetters
        ? `☑️ 多選題已勾選：${pickedLetters}（點選項可取消，選完按右方確認）`
        : "☑️ 本題為多選題：請勾選所有正確選項後按「確認多選答案」";
      $("btnSubmitMulti").disabled = practice.pendingMulti.length === 0;
    } else {
      multiWrap.classList.add("hidden");
    }

    // Explanation panel
    const expPanel = $("practiceExplanation");
    if (hasAnswered) {
      const isRight = isAnswerCorrect(q, chosen);
      expPanel.classList.remove("hidden");
      const banner = $("practiceExpBanner");
      banner.className = "exp-banner " + (isRight ? "correct" : "wrong");
      const correctStr = multi
        ? q.answers.map(i => LETTERS[i]).join("、")
        : LETTERS[q.answer];
      const chosenStr = multi
        ? (Array.isArray(chosen) ? chosen.map(i => LETTERS[i]).join("、") : "")
        : LETTERS[chosen];
      banner.textContent = isRight
        ? `✓ 答對了！正確答案是 ${correctStr}`
        : `✕ 答錯囉！你選了 ${chosenStr}，正確答案是 ${correctStr}（已自動收進錯題本）`;

      $("practiceExpPlain").textContent = q.expPlain;
      $("practiceExpTrap").textContent = q.expTrap;
      $("practiceExpEn").textContent = q.expEn;

      const metaTags = [
        `<span class="badge badge-page">${q.isPastQuiz ? escHtml(q.pages) : `簡報 ${escHtml(q.pages)}`}</span>`,
        ...(q.tags || []).map(t => `<span class="badge badge-morandi">${escHtml(t)}</span>`)
      ];
      $("practiceExpMeta").innerHTML = metaTags.join("");

      // Offer remove from mistake bank if currently in mistakes & answered right
      const inMistakes = Boolean(progress.mistakes[q.id]);
      $("practiceRemoveMistakeWrap").classList.toggle("hidden", !(isRight && inMistakes));
    } else {
      expPanel.classList.add("hidden");
    }

    // Nav buttons
    $("btnPrevQ").disabled = practice.index === 0;
    $("btnNextQ").textContent = practice.index === total - 1 ? "完成本輪 ✓" : "下一題 →";

    renderPracticeDrawer();
  }

  function renderPracticeHints() {
    const q = practice.questions[practice.index];
    if (!q) return;
    const panel = $("practiceHintPanel");
    const cardBtn = $("btnCardHintToggle");
    cardBtn.classList.toggle("active-blue", progress.showHints);
    cardBtn.textContent = progress.showHints ? "💡 關鍵詞：開" : "💡 關鍵詞：關";

    if (!progress.showHints || !q.keywords || !q.keywords.length) {
      panel.classList.add("hidden");
      return;
    }
    panel.classList.remove("hidden");
    const mod = MODULE_MAP.get(q.module);
    const srcLabel = q.isPastQuiz ? `小考(${q.quiz}) Q${q.num}` : `${mod ? mod.code : ""} ${q.id.toUpperCase()}`;
    const chipsEl = $("practiceHintChips");
    chipsEl.innerHTML = q.keywords
      .map(([en, zh], idx) => {
        const saved = isWordInVocab(en);
        return `<button type="button" class="hint-chip is-clickable ${saved ? "is-saved" : ""}" data-kw-save="${idx}" title="點擊收藏／取消「我要背的單字」">
          <span class="hint-chip-star">${saved ? "★" : "☆"}</span>
          <strong>${escHtml(en)}</strong>
          <span>${escHtml(zh)}</span>
        </button>`;
      })
      .join("");
    chipsEl.querySelectorAll("[data-kw-save]").forEach(btn => {
      btn.addEventListener("click", () => {
        const pair = q.keywords[Number(btn.getAttribute("data-kw-save"))];
        if (!pair) return;
        addOrToggleVocabQuick(pair[0], pair[1], srcLabel);
        renderPracticeHints();
      });
    });
  }

  function selectPracticeOption(optIdx) {
    if (practice.answers[practice.index] !== undefined) return;
    const q = practice.questions[practice.index];
    if (optIdx < 0 || optIdx >= q.options.length) return;
    practice.answers[practice.index] = optIdx;
    const isRight = isAnswerCorrect(q, optIdx);

    recordAnswer(q.id, optIdx, isRight);
    renderPracticeQuestion();
  }

  function togglePracticeMultiOption(optIdx) {
    if (practice.answers[practice.index] !== undefined) return;
    const q = practice.questions[practice.index];
    if (!isMultiQuestion(q) || optIdx < 0 || optIdx >= q.options.length) return;
    const pos = practice.pendingMulti.indexOf(optIdx);
    if (pos >= 0) practice.pendingMulti.splice(pos, 1);
    else practice.pendingMulti.push(optIdx);
    renderPracticeQuestion();
  }

  function submitPracticeMulti() {
    if (practice.answers[practice.index] !== undefined) return;
    const q = practice.questions[practice.index];
    if (!isMultiQuestion(q) || !practice.pendingMulti.length) {
      showToast("請至少勾選一個選項！");
      return;
    }
    const finalPick = practice.pendingMulti.slice().sort((a, b) => a - b);
    practice.answers[practice.index] = finalPick;
    practice.pendingMulti = [];
    const isRight = isAnswerCorrect(q, finalPick);
    recordAnswer(q.id, finalPick, isRight);
    renderPracticeQuestion();
  }

  function recordAnswer(qId, chosenIdx, isRight) {
    if (!progress.records[qId]) {
      progress.records[qId] = { correct: 0, wrong: 0, lastSelected: chosenIdx, lastCorrect: isRight };
    }
    const rec = progress.records[qId];
    if (isRight) rec.correct++;
    else rec.wrong++;
    rec.lastSelected = chosenIdx;
    rec.lastCorrect = isRight;

    if (!isRight) {
      progress.mistakes[qId] = (progress.mistakes[qId] || 0) + 1;
    }
    saveProgress();
    updateGlobalCounters();
  }

  function renderPracticeDrawer() {
    const grid = $("practiceDrawerGrid");
    grid.innerHTML = practice.questions.map((q, i) => {
      const ans = practice.answers[i];
      let cls = "num-pill";
      if (i === practice.index) cls += " current";
      else if (ans !== undefined) cls += isAnswerCorrect(q, ans) ? " correct" : " wrong";
      return `<button class="${cls}" data-jump="${i}">${i + 1}</button>`;
    }).join("");

    grid.querySelectorAll("[data-jump]").forEach(btn => {
      btn.addEventListener("click", () => {
        practice.index = Number(btn.getAttribute("data-jump"));
        practice.pendingMulti = [];
        practice.showPlainForCurrent = false;
        hidePracticeSummary();
      });
    });
  }

  // ---------------- VIEW 4 & 5: 55-QUESTION STRATIFIED MOCK EXAM ----------------
  function getExamScopePool(scope) {
    if (scope === "highlighted") return ALL_QUESTIONS.filter(q => q.isHighlighted);
    if (scope === "days1to3") return ALL_QUESTIONS.filter(q => q.module >= 1 && q.module <= 10);
    if (scope === "days4to6") return ALL_QUESTIONS.filter(q => q.module >= 11 && q.module <= 19);
    if (scope === "past") return PAST_QUIZ_QUESTIONS.slice();
    return ALL_QUESTIONS.slice();
  }

  let examAutoAdjustedCount = null;
  let examAutoAdjustedTime = null;

  function syncExamSetupUI(autoAdjustForScope) {
    $("scopePoolAll").textContent = getExamScopePool("all").length;
    $("scopePoolHl").textContent = getExamScopePool("highlighted").length;
    $("scopePoolD13").textContent = getExamScopePool("days1to3").length;
    $("scopePoolD46").textContent = getExamScopePool("days4to6").length;
    $("scopePoolPast").textContent = getExamScopePool("past").length;

    const scopeRadio = document.querySelector('input[name="examScope"]:checked');
    const scope = scopeRadio ? scopeRadio.value : "all";
    const poolSize = getExamScopePool(scope).length;
    const countSelect = $("examCountSelect");
    const timeSelect = $("examTimeSelect");

    if (autoAdjustForScope) {
      if (Number(countSelect.value) > poolSize) {
        examAutoAdjustedCount = countSelect.value;
        countSelect.value = "20";
        if (timeSelect.value === "60" || timeSelect.value === "75" || timeSelect.value === "90") {
          examAutoAdjustedTime = timeSelect.value;
          timeSelect.value = "30";
        }
      } else if (examAutoAdjustedCount && Number(examAutoAdjustedCount) <= poolSize) {
        countSelect.value = examAutoAdjustedCount;
        examAutoAdjustedCount = null;
        if (examAutoAdjustedTime) {
          timeSelect.value = examAutoAdjustedTime;
          examAutoAdjustedTime = null;
        }
      }
    } else {
      examAutoAdjustedCount = null;
      examAutoAdjustedTime = null;
    }

    const reqCount = Number(countSelect.value);
    const actualCount = Math.min(reqCount, poolSize);
    const hintEl = $("examSetupHint");
    const startBtn = $("btnStartMockExam");

    if (reqCount > poolSize) {
      hintEl.className = "setup-live-hint is-warn";
      hintEl.textContent = `提醒：此範圍題庫共有 ${poolSize} 題（少於所選 ${reqCount} 題），開考時將自動全數抽出 ${actualCount} 題。`;
    } else {
      hintEl.className = "setup-live-hint";
      const minVal = Number(timeSelect.value);
      const timeDesc = minVal > 0 ? `限時 ${minVal} 分鐘（平均每題約 ${(minVal / actualCount).toFixed(1)} 分鐘）` : "不限時（僅計時）";
      hintEl.textContent = `本次模擬考將從 ${poolSize} 題題庫均衡抽出 ${actualCount} 題，${timeDesc}。`;
    }
    startBtn.textContent = `開始 ${actualCount} 題模擬考`;
  }

  function pickStratifiedQuestions(scope, requestedCount) {
    const pool = getExamScopePool(scope);
    const count = Math.min(requestedCount, pool.length);

    // Group by quiz (for past quizzes) or module (for core bank) for balanced coverage
    const byGroup = new Map();
    pool.forEach(q => {
      const grpKey = scope === "past" ? q.quiz : q.module;
      if (!byGroup.has(grpKey)) byGroup.set(grpKey, []);
      byGroup.get(grpKey).push(q);
    });
    const groupIds = shuffleArray(Array.from(byGroup.keys()));
    byGroup.forEach((arr, k) => byGroup.set(k, shuffleArray(arr)));

    const picked = [];
    const pickedIds = new Set();

    // Round-robin pick from every group in scope so all modules/quizzes appear evenly
    let round = 0;
    while (picked.length < count) {
      let addedThisRound = false;
      for (const gId of groupIds) {
        if (picked.length >= count) break;
        const arr = byGroup.get(gId);
        if (arr && arr[round]) {
          const candidate = arr[round];
          if (!pickedIds.has(candidate.id)) {
            picked.push(candidate);
            pickedIds.add(candidate.id);
            addedThisRound = true;
          }
        }
      }
      if (!addedThisRound) break;
      round++;
    }

    return shuffleArray(picked);
  }

  function startMockExam(overrideScope, overrideCount, overrideMinutes, overrideDisableHints) {
    const scopeRadio = document.querySelector('input[name="examScope"]:checked');
    const scope = overrideScope || (scopeRadio ? scopeRadio.value : "all");
    const reqCount = overrideCount || Number($("examCountSelect").value);
    const minutes = overrideMinutes !== undefined ? overrideMinutes : Number($("examTimeSelect").value);
    const disableHints = overrideDisableHints !== undefined ? overrideDisableHints : $("examDisableHints").checked;

    const questions = pickStratifiedQuestions(scope, reqCount);
    if (!questions.length) {
      showToast("該範圍題數不足，請重新選擇。");
      return;
    }

    const scopeLabels = {
      all: "全冊 19 模組",
      highlighted: "⭐ 高頻劃記考點",
      days1to3: "Day 1–3（M01–M10）",
      days4to6: "Day 4–6（M11–M19）",
      past: "📝 歷屆小考原題（9 次）"
    };

    clearInterval(exam.timerId);
    exam = {
      active: true,
      title: `${questions.length} 題模擬考 · ${scopeLabels[scope] || "自訂"}`,
      scope,
      questions,
      index: 0,
      answers: {},
      flagged: new Set(),
      disableHints,
      timeLimitSec: minutes * 60,
      elapsedSec: 0,
      timerId: null,
      lastResult: null,
      resultFilter: "wrong"
    };

    $("examRunTitle").textContent = exam.title;
    switchView("exam-run");
    renderExamQuestion();
    startExamTimer();
  }

  function startExamTimer() {
    updateExamTimerDisplay();
    exam.timerId = setInterval(() => {
      exam.elapsedSec++;
      updateExamTimerDisplay();
      if (exam.timeLimitSec > 0 && exam.elapsedSec >= exam.timeLimitSec) {
        clearInterval(exam.timerId);
        showToast("時間到！系統已自動交卷批改。");
        finishMockExam();
      }
    }, 1000);
  }

  function updateExamTimerDisplay() {
    const el = $("examTimerDisplay");
    if (exam.timeLimitSec > 0) {
      const remain = Math.max(0, exam.timeLimitSec - exam.elapsedSec);
      el.textContent = formatTime(remain);
      el.classList.toggle("urgent", remain <= 300);
    } else {
      el.textContent = "已用 " + formatTime(exam.elapsedSec);
      el.classList.remove("urgent");
    }
  }

  function renderExamQuestion() {
    const q = exam.questions[exam.index];
    const total = exam.questions.length;
    const answeredCount = Object.keys(exam.answers).length;
    const chosen = exam.answers[exam.index];

    const multi = isMultiQuestion(q);
    $("examAnsweredCount").textContent = `已作答 ${answeredCount} / ${total}`;
    $("examBadges").innerHTML = `
      <span class="badge badge-day">第 ${exam.index + 1} / ${total} 題</span>
      ${multi ? `<span class="badge badge-hl">☑️ 多選題</span>` : ""}
      ${q.isPastQuiz ? `<span class="badge badge-morandi">📝 小考(${q.quiz}) Q${q.num}</span>` : ""}
      ${q.isHighlighted ? `<span class="badge badge-hl">⭐ 劃記考點</span>` : ""}
    `;

    const isFlagged = exam.flagged.has(exam.index);
    const flagBtn = $("btnExamFlag");
    flagBtn.textContent = isFlagged ? "🚩 已標記" : "🚩 標記待檢查";
    flagBtn.classList.toggle("active", isFlagged);

    $("examQuestion").textContent = q.question;

    // Toggleable Question Stem ZH translation in Exam (hidden in pure-English mode)
    const examQZhBtn = $("btnExamQuestionZhToggle");
    const examQZhText = getQuestionZh(q);
    if (exam.disableHints) {
      examQZhBtn.classList.add("hidden");
      $("examStemZhPanel").classList.add("hidden");
    } else {
      examQZhBtn.classList.remove("hidden");
      examQZhBtn.classList.toggle("active-blue", progress.showQuestionZh);
      examQZhBtn.textContent = progress.showQuestionZh ? "🈶 題目翻譯：開" : "🈶 題目翻譯：關";
      $("examStemZhText").textContent = examQZhText;
      $("examStemZhPanel").classList.toggle("hidden", !(progress.showQuestionZh && examQZhText));
    }

    renderExamHints();

    $("examMultiHint").classList.toggle("hidden", !multi);

    const examOptZhBtn = $("btnExamOptionZhToggle");
    if (exam.disableHints) {
      examOptZhBtn.classList.add("hidden");
    } else {
      examOptZhBtn.classList.remove("hidden");
      examOptZhBtn.classList.toggle("active-blue", progress.showOptionZh);
      examOptZhBtn.textContent = progress.showOptionZh ? "🈶 選項翻譯：開" : "🈶 選項翻譯：關";
    }

    const showExamOptZh = !exam.disableHints && Boolean(progress.showOptionZh);
    const optList = $("examOptions");
    optList.innerHTML = q.options.map((opt, idx) => {
      const isSelected = multi
        ? (Array.isArray(chosen) && chosen.includes(idx))
        : (chosen === idx);
      const zhText = showExamOptZh ? getOptionZh(q, idx) : "";
      return `
        <button class="option-btn ${isSelected ? "selected" : ""}" data-exam-opt="${idx}">
          <span class="option-letter">${multi && isSelected ? "✓" : LETTERS[idx]}</span>
          <span class="option-content">
            <span class="option-en">${escHtml(opt)}</span>
            ${zhText ? `<span class="option-zh">${escHtml(zhText)}</span>` : ""}
          </span>
        </button>
      `;
    }).join("");

    optList.querySelectorAll("[data-exam-opt]").forEach(btn => {
      btn.addEventListener("click", () => {
        const optIdx = Number(btn.getAttribute("data-exam-opt"));
        selectExamOption(optIdx);
      });
    });

    $("btnExamPrev").disabled = exam.index === 0;
    $("btnExamNext").textContent = exam.index === total - 1 ? "前往交卷批改 ✓" : "下一題 →";

    renderExamNavGrid();
  }

  function selectExamOption(optIdx) {
    const q = exam.questions[exam.index];
    if (!q || optIdx < 0 || optIdx >= q.options.length) return;
    if (isMultiQuestion(q)) {
      const cur = Array.isArray(exam.answers[exam.index]) ? exam.answers[exam.index].slice() : [];
      const pos = cur.indexOf(optIdx);
      if (pos >= 0) cur.splice(pos, 1);
      else cur.push(optIdx);
      cur.sort((a, b) => a - b);
      if (cur.length) exam.answers[exam.index] = cur;
      else delete exam.answers[exam.index];
    } else {
      exam.answers[exam.index] = optIdx;
    }
    renderExamQuestion();
  }

  function renderExamHints() {
    const q = exam.questions[exam.index];
    const panel = $("examHintPanel");
    if (!q || exam.disableHints || !progress.showHints || !q.keywords || !q.keywords.length) {
      panel.classList.add("hidden");
      return;
    }
    panel.classList.remove("hidden");
    $("examHintChips").innerHTML = q.keywords
      .map(([en, zh]) => `<span class="hint-chip"><strong>${escHtml(en)}</strong><span>${escHtml(zh)}</span></span>`)
      .join("");
  }

  function renderExamNavGrid() {
    const grid = $("examNavGrid");
    grid.innerHTML = exam.questions.map((_, i) => {
      let cls = "num-pill";
      if (i === exam.index) cls += " current";
      else if (exam.answers[i] !== undefined) cls += " answered";
      if (exam.flagged.has(i)) cls += " flagged";
      return `<button class="${cls}" data-ex-jump="${i}">${i + 1}</button>`;
    }).join("");

    grid.querySelectorAll("[data-ex-jump]").forEach(btn => {
      btn.addEventListener("click", () => {
        exam.index = Number(btn.getAttribute("data-ex-jump"));
        renderExamQuestion();
      });
    });
  }

  function confirmAndSubmitExam() {
    const total = exam.questions.length;
    const answered = Object.keys(exam.answers).length;
    const unanswered = total - answered;
    const msg = unanswered > 0
      ? `還有 ${unanswered} 題尚未作答，確定要現在交卷批改嗎？`
      : `全部 ${total} 題皆已作答，確定交卷批改嗎？`;
    if (!window.confirm(msg)) return;
    finishMockExam();
  }

  function finishMockExam() {
    clearInterval(exam.timerId);
    exam.active = false;

    let correct = 0;
    let wrong = 0;
    let unanswered = 0;
    const modBreakdown = new Map();
    const wrongQuestionObjs = [];

    exam.questions.forEach((q, idx) => {
      const chosen = exam.answers[idx];
      const isEmpty = chosen === undefined || (Array.isArray(chosen) && !chosen.length);
      const isRight = !isEmpty && isAnswerCorrect(q, chosen);
      if (!modBreakdown.has(q.module)) {
        modBreakdown.set(q.module, { moduleId: q.module, total: 0, correct: 0 });
      }
      const stat = modBreakdown.get(q.module);
      stat.total++;

      if (isEmpty) {
        unanswered++;
        progress.mistakes[q.id] = (progress.mistakes[q.id] || 0) + 1;
        wrongQuestionObjs.push(q);
      } else if (isRight) {
        correct++;
        stat.correct++;
        recordAnswer(q.id, chosen, true);
      } else {
        wrong++;
        recordAnswer(q.id, chosen, false);
        wrongQuestionObjs.push(q);
      }
    });

    const total = exam.questions.length;
    const score = total ? Math.round((correct / total) * 100) : 0;

    // Save to history (keep latest 10)
    progress.examHistory.unshift({
      date: new Date().toLocaleString("zh-TW", { month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }),
      title: exam.title,
      score,
      correct,
      total,
      time: formatTime(exam.elapsedSec)
    });
    if (progress.examHistory.length > 10) progress.examHistory.pop();
    saveProgress();

    exam.lastResult = {
      score,
      correct,
      wrong,
      unanswered,
      total,
      time: formatTime(exam.elapsedSec),
      breakdown: Array.from(modBreakdown.values()).sort((a, b) => (a.correct / a.total) - (b.correct / b.total)),
      wrongQuestions: wrongQuestionObjs
    };

    renderExamResult();
    switchView("exam-result");
  }

  function renderExamResult() {
    const r = exam.lastResult;
    if (!r) return;

    $("resultScoreNum").textContent = r.score;
    const circle = $("resultScoreCircle");
    circle.className = "score-circle " + (r.score >= 80 ? "high" : r.score >= 60 ? "mid" : "low");

    let grade = "再衝一下！優先補紅區模組";
    let headline = "發現弱點正是提分最快的時候";
    if (r.score >= 90) {
      grade = "A+ 實力超穩！";
      headline = "表現非常出色，期末考勝券在握！";
    } else if (r.score >= 80) {
      grade = "A 穩健過關";
      headline = "觀念很紮實，把剩餘錯題清零就能拿高分！";
    } else if (r.score >= 65) {
      grade = "B 基礎到位";
      headline = "已達及格線以上，針對下方弱點模組補強即可衝上 85+！";
    }

    $("resultGradeLabel").textContent = grade;
    $("resultHeadline").textContent = headline;
    $("resultSubtext").textContent = `${exam.title} · 共答對 ${r.correct} / ${r.total} 題。`;
    $("resCorrect").textContent = r.correct;
    $("resWrong").textContent = r.wrong;
    $("resUnanswered").textContent = r.unanswered;
    $("resTime").textContent = r.time;

    $("btnReviewExamMistakes").disabled = r.wrongQuestions.length === 0;

    // Sync filter tabs & counts so 2nd+ exam always highlights active filter accurately
    $("resWrongTabCount").textContent = r.wrongQuestions.length;
    $("resAllTabCount").textContent = r.total;
    document.querySelectorAll("[data-res-filter]").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-res-filter") === exam.resultFilter);
    });

    // 19-Module Weakness List
    $("resultWeaknessList").innerHTML = r.breakdown.map(b => {
      const mod = MODULE_MAP.get(b.moduleId);
      const pct = Math.round((b.correct / b.total) * 100);
      const level = pct < 60 ? "weak" : pct < 85 ? "medium" : "strong";
      return `
        <div class="weakness-row">
          <div class="weakness-name">${escHtml(mod ? `${mod.code} ${mod.titleZh}` : `Module ${b.moduleId}`)}</div>
          <div class="weakness-bar"><div class="weakness-bar-fill ${level}" style="width:${pct}%"></div></div>
          <div class="weakness-stat">${b.correct}/${b.total} (${pct}%)</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn btn-ghost btn-sm" data-weak-guide="${b.moduleId}">導讀</button>
            <button class="btn btn-ghost btn-sm" data-weak-cards="${b.moduleId}">知識圖卡</button>
            <button class="btn btn-secondary btn-sm" data-weak-drill="${b.moduleId}">刷本模組</button>
          </div>
        </div>
      `;
    }).join("");

    $("resultWeaknessList").querySelectorAll("[data-weak-guide]").forEach(btn => {
      btn.addEventListener("click", () => openModuleGuide(Number(btn.getAttribute("data-weak-guide")), "exam-result"));
    });
    $("resultWeaknessList").querySelectorAll("[data-weak-cards]").forEach(btn => {
      btn.addEventListener("click", () => openConceptCards(Number(btn.getAttribute("data-weak-cards")), "exam-result"));
    });
    $("resultWeaknessList").querySelectorAll("[data-weak-drill]").forEach(btn => {
      btn.addEventListener("click", () => startModulePractice(Number(btn.getAttribute("data-weak-drill")), "exam-result"));
    });

    renderResultReviewList();
  }

  function renderResultReviewList() {
    const filter = exam.resultFilter;
    const items = exam.questions
      .map((q, idx) => ({ q, idx, chosen: exam.answers[idx] }))
      .filter(item => filter === "all" || !isAnswerCorrect(item.q, item.chosen));

    const listEl = $("resultReviewList");
    if (!items.length) {
      listEl.innerHTML = `<div class="empty-state"><h3>🎉 太強了！本次測驗完全沒有錯題！</h3></div>`;
      return;
    }

    listEl.innerHTML = items.map(({ q, idx, chosen }) => {
      const isRight = isAnswerCorrect(q, chosen);
      const mod = MODULE_MAP.get(q.module);
      const chosenText = formatChosenText(q, chosen);
      const correctText = formatCorrectText(q);
      return `
        <div class="review-item ${isRight ? "is-correct" : "is-wrong"}">
          <div class="q-badges">
            <span class="badge ${isRight ? "badge-done" : "badge-hl"}">${isRight ? "✓ 答對" : "✕ 錯題"} · 第 ${idx + 1} 題</span>
            ${q.isPastQuiz ? `<span class="badge badge-day">📝 小考(${q.quiz}) Q${q.num}</span>` : `<span class="badge badge-day">${escHtml(mod ? `${mod.code} ${mod.titleZh}` : "")}</span>`}
            ${isMultiQuestion(q) ? `<span class="badge badge-hl">☑️ 多選題</span>` : ""}
            <span class="badge badge-page">${q.isPastQuiz ? escHtml(mod ? `${mod.code} ${mod.titleZh}` : q.pages) : `簡報 ${escHtml(q.pages)}`}</span>
          </div>
          <div class="review-q-text">${escHtml(q.question)}</div>
          <div class="review-answers">
            <div><strong>你的選擇：</strong>${escHtml(chosenText)}</div>
            <div style="color:var(--sage);"><strong>正確答案：</strong>${escHtml(correctText)}</div>
          </div>
          <div class="exp-block exp-plain" style="margin-bottom:8px;">
            <div class="exp-block-label">💡 白話秒懂</div>
            <p>${escHtml(q.expPlain)}</p>
          </div>
          <div class="exp-block exp-trap">
            <div class="exp-block-label">⚠️ 易錯排雷</div>
            <p>${escHtml(q.expTrap)}</p>
          </div>
        </div>
      `;
    }).join("");
  }

  function renderExamHistory() {
    const list = $("examHistoryList");
    if (!progress.examHistory.length) {
      list.innerHTML = `<div style="color:var(--text-soft);font-size:13px;">尚無模擬考紀錄，建議完成 Day 1–6 或想自我檢測時隨時開考！</div>`;
      return;
    }
    list.innerHTML = progress.examHistory.map(h => `
      <div class="history-item">
        <div><strong>${escHtml(h.title)}</strong> <span style="color:var(--text-soft);margin-left:6px;">${escHtml(h.date)}</span></div>
        <div>
          <span class="badge ${h.score >= 80 ? "badge-done" : h.score >= 60 ? "badge-hl" : "badge-morandi"}">${h.score} 分（${h.correct}/${h.total}）</span>
          <span style="color:var(--text-muted);margin-left:8px;">用時 ${escHtml(h.time)}</span>
        </div>
      </div>
    `).join("");
  }

  // ---------------- VIEW 7: NOTEBOOK (MISTAKES, KNOWLEDGE DIAGNOSIS & BOOKMARKS) ----------------
  function buildMistakeDiagnosisData(mistakeIds) {
    const byMod = new Map();
    const vocabMap = new Map();

    mistakeIds.forEach(id => {
      const q = QUESTION_MAP.get(id);
      if (!q) return;
      const errCount = progress.mistakes[id] || 1;
      if (!byMod.has(q.module)) {
        byMod.set(q.module, {
          moduleId: q.module,
          questions: [],
          totalErrors: 0,
          tags: new Set()
        });
      }
      const entry = byMod.get(q.module);
      entry.questions.push({ q, errCount });
      entry.totalErrors += errCount;
      (q.tags || []).forEach(t => {
        if (!String(t).startsWith("小考(") && t !== "多選題") entry.tags.add(t);
      });
      (q.keywords || []).forEach(([en, zh]) => {
        const key = String(en).trim().toLowerCase();
        if (key && !vocabMap.has(key)) {
          vocabMap.set(key, [en, zh]);
        }
      });
    });

    const groups = Array.from(byMod.values()).sort((a, b) => {
      const scoreA = a.questions.length * 10 + a.totalErrors;
      const scoreB = b.questions.length * 10 + b.totalErrors;
      return scoreB - scoreA || a.moduleId - b.moduleId;
    });

    return {
      groups,
      vocabList: Array.from(vocabMap.values())
    };
  }

  function buildCramPlainText(groups, vocabList, totalMistakes) {
    const lines = [];
    lines.push("【Intl Trade Law 期末考前急救｜我的錯題必補知識點清單】");
    lines.push(`待清零錯題：${totalMistakes} 題｜涵蓋弱點模組：${groups.length} 個`);
    lines.push("========================================");

    groups.forEach((g, idx) => {
      const mod = MODULE_MAP.get(g.moduleId);
      const card = CONCEPT_CARDS[g.moduleId];
      const urgent = g.questions.length >= 2 || g.totalErrors >= 3 ? "🔴 緊急必補" : "🟠 建議補強";
      lines.push("");
      lines.push(`${idx + 1}. [${urgent}] ${mod ? `${mod.code} ${mod.titleZh} (${mod.titleEn})` : `Module ${g.moduleId}`} — 錯 ${g.questions.length} 題（累計錯 ${g.totalErrors} 次）`);
      if (card && card.tree && card.tree.rule) {
        lines.push(`   ★ 核心原則：${card.tree.rule.title} — ${card.tree.rule.summary}`);
      }
      lines.push("   📌 必補觀念：");
      g.questions.forEach(({ q }) => {
        lines.push(`   - ${q.expPlain}`);
      });
      lines.push("   ⚠️ 踩雷避坑：");
      g.questions.forEach(({ q }) => {
        lines.push(`   - ${q.expTrap}`);
      });
    });

    if (vocabList.length) {
      lines.push("");
      lines.push("========================================");
      lines.push(`🔤 錯題必背英文關鍵字（共 ${vocabList.length} 個）：`);
      vocabList.forEach(([en, zh]) => {
        lines.push(`- ${en}：${zh}`);
      });
    }
    return lines.join("\n");
  }

  function copyTextToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(() => true).catch(() => fallbackCopy(text));
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  function renderNotebook() {
    const mistakeIds = Object.keys(progress.mistakes).filter(id => QUESTION_MAP.has(id));
    const bookmarkIds = progress.bookmarks.filter(id => QUESTION_MAP.has(id));
    const vocabList = Array.isArray(progress.vocabBank) ? progress.vocabBank : [];
    const diag = buildMistakeDiagnosisData(mistakeIds);

    $("nbMistakeCount").textContent = mistakeIds.length;
    $("nbDiagCount").textContent = diag.groups.length;
    $("nbVocabCount").textContent = vocabList.filter(v => !v.mastered).length;
    $("nbBookmarkCount").textContent = bookmarkIds.length;

    document.querySelectorAll(".nb-tab").forEach(tab => {
      tab.classList.toggle("active", tab.getAttribute("data-nb-tab") === notebookTab);
    });

    const actionBar = $("nbActionBar");
    const listEl = $("nbList");

    // Tab: My Vocabulary Bank (Words I need to memorize!)
    if (notebookTab === "vocab") {
      const unmasteredCount = vocabList.filter(v => !v.mastered).length;
      const filteredVocab = vocabHideMastered ? vocabList.filter(v => !v.mastered) : vocabList;

      actionBar.innerHTML = `
        <div style="font-size:13.5px;color:var(--text-muted);">
          共收藏 <strong>${vocabList.length}</strong> 個單字（待背熟 <strong>${unmasteredCount}</strong> 個）
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-secondary btn-sm" id="btnVocabMaskToggle">
            ${vocabMaskChinese ? "👁️ 顯示全部中文" : "👁️ 隱藏中文自測"}
          </button>
          <button class="btn btn-ghost btn-sm" id="btnVocabFilterMastered">
            ${vocabHideMastered ? "顯示全部單字" : "只看待背熟"}
          </button>
          ${vocabList.length ? `<button class="btn btn-ghost btn-sm" id="btnCopyVocabList">📋 複製單字表</button>` : ""}
          ${vocabList.length ? `<button class="btn btn-ghost btn-sm danger-text" id="btnClearVocab">清空單字本</button>` : ""}
        </div>
      `;

      $("btnVocabMaskToggle").addEventListener("click", () => {
        vocabMaskChinese = !vocabMaskChinese;
        vocabRevealedIds.clear();
        renderNotebook();
      });
      $("btnVocabFilterMastered").addEventListener("click", () => {
        vocabHideMastered = !vocabHideMastered;
        renderNotebook();
      });
      if ($("btnCopyVocabList")) {
        $("btnCopyVocabList").addEventListener("click", () => {
          const lines = ["【Intl Trade Law 我要背的英文單字表】", ""];
          vocabList.forEach((v, i) => {
            lines.push(`${i + 1}. ${v.en}${v.mastered ? " [已背熟]" : ""} — ${v.zh || "（待補中文）"}${v.source ? `（${v.source}）` : ""}`);
          });
          copyTextToClipboard(lines.join("\n")).then(ok => {
            showToast(ok ? "已複製必背單字表！可直接貼進備忘錄 📋" : "複製失敗，請手動選取複製");
          });
        });
      }
      if ($("btnClearVocab")) {
        $("btnClearVocab").addEventListener("click", () => {
          if (!window.confirm("確定要清空所有「我要背的單字」嗎？")) return;
          progress.vocabBank = [];
          saveProgress();
          updateGlobalCounters();
          renderNotebook();
          showToast("已清空單字本");
        });
      }

      const quickAddHtml = `
        <form class="vocab-quick-add" id="vocabQuickAddForm">
          <input type="text" id="quickVocabEn" class="search-input" placeholder="手動輸入英文單字／片語（如 derogate）..." />
          <input type="text" id="quickVocabZh" class="search-input" placeholder="中文意思（留空則自動查內建字典）..." />
          <button type="submit" class="btn btn-primary btn-sm">＋ 加入必背</button>
        </form>
      `;

      if (!filteredVocab.length) {
        listEl.innerHTML = quickAddHtml + (vocabList.length
          ? `<div class="empty-state"><h3>🎉 太強了！全部單字都已經標記「已背熟」！</h3><p>點上方「顯示全部單字」可再次總複習。</p></div>`
          : `<div class="empty-state">
              <h3>還沒有標記任何必背單字</h3>
              <p>刷題時點右上角 <strong>「🖍️ 標記生字」</strong> 即可點擊題目或選項裡任何看不懂的英文單字收進來；也可以直接點關鍵詞膠囊、知識圖卡或上方快速新增！</p>
            </div>`);
      } else {
        listEl.innerHTML = quickAddHtml + `<div class="vocab-grid">` + filteredVocab.map(v => {
          const masked = vocabMaskChinese && !vocabRevealedIds.has(v.id);
          const meaningText = v.zh || "（尚未填寫中文解釋，點下方「編輯筆記」可補上）";
          return `
            <article class="vocab-card ${v.mastered ? "is-mastered" : ""}">
              <div class="vocab-card-head">
                <div class="vocab-word">${escHtml(v.en)}</div>
                <span class="badge ${v.mastered ? "badge-done" : "badge-hl"}">${v.mastered ? "✓ 已背熟" : "待背熟"}</span>
              </div>
              <div class="vocab-meaning ${masked ? "is-masked" : ""}" data-vocab-reveal="${escHtml(v.id)}" title="${masked ? "點擊顯示中文解釋" : ""}">
                ${masked ? "🙈 點擊偷看中文解釋" : escHtml(meaningText)}
              </div>
              <div class="vocab-card-meta">
                ${v.source ? `出處：${escHtml(v.source)}` : "手動加入"}${v.addedAt ? ` · ${escHtml(v.addedAt)}` : ""}
              </div>
              <div class="vocab-card-actions">
                <button type="button" class="btn btn-sm ${v.mastered ? "btn-ghost" : "btn-secondary"}" data-vocab-master="${escHtml(v.id)}">
                  ${v.mastered ? "↺ 移回待背" : "✓ 我背起來了"}
                </button>
                <div style="display:flex;gap:6px;">
                  <button type="button" class="btn btn-ghost btn-sm" data-vocab-edit="${escHtml(v.id)}">編輯</button>
                  <button type="button" class="btn btn-ghost btn-sm danger-text" data-vocab-del="${escHtml(v.id)}">移除</button>
                </div>
              </div>
            </article>
          `;
        }).join("") + `</div>`;
      }

      const quickForm = $("vocabQuickAddForm");
      if (quickForm) {
        quickForm.addEventListener("submit", e => {
          e.preventDefault();
          const enVal = ($("quickVocabEn").value || "").trim();
          const zhVal = ($("quickVocabZh").value || "").trim();
          if (!enVal) {
            showToast("請先輸入英文單字或片語！");
            return;
          }
          const key = enVal.toLowerCase();
          const existing = (progress.vocabBank || []).find(v => v.en.trim().toLowerCase() === key);
          if (existing) {
            if (zhVal) existing.zh = zhVal;
            existing.mastered = false;
            showToast(`已更新單字：${enVal}`);
          } else {
            progress.vocabBank.unshift({
              id: "v_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
              en: enVal,
              zh: zhVal || lookupWordZh(enVal),
              source: "手動新增",
              mastered: false,
              addedAt: new Date().toLocaleDateString("zh-TW", { month: "2-digit", day: "2-digit" })
            });
            showToast(`★ 已收進「我要背的單字」：${enVal}`);
          }
          saveProgress();
          updateGlobalCounters();
          renderNotebook();
        });
      }

      listEl.querySelectorAll("[data-vocab-reveal]").forEach(el => {
        el.addEventListener("click", () => {
          if (!vocabMaskChinese) return;
          const id = el.getAttribute("data-vocab-reveal");
          if (vocabRevealedIds.has(id)) vocabRevealedIds.delete(id);
          else vocabRevealedIds.add(id);
          renderNotebook();
        });
      });

      listEl.querySelectorAll("[data-vocab-master]").forEach(btn => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-vocab-master");
          const item = (progress.vocabBank || []).find(v => v.id === id);
          if (!item) return;
          item.mastered = !item.mastered;
          saveProgress();
          updateGlobalCounters();
          renderNotebook();
          showToast(item.mastered ? `太棒了！已背熟：${item.en} ✓` : `已移回待背清單：${item.en}`);
        });
      });

      listEl.querySelectorAll("[data-vocab-edit]").forEach(btn => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-vocab-edit");
          openVocabModal("", "", "", id);
        });
      });

      listEl.querySelectorAll("[data-vocab-del]").forEach(btn => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-vocab-del");
          progress.vocabBank = (progress.vocabBank || []).filter(v => v.id !== id);
          saveProgress();
          updateGlobalCounters();
          renderNotebook();
          showToast("已移除該單字");
        });
      });
      return;
    }

    // Tab: Real-Time Mistake Knowledge-Point Diagnosis
    if (notebookTab === "diagnosis") {
      if (!mistakeIds.length) {
        actionBar.innerHTML = "";
        listEl.innerHTML = `
          <div class="empty-state">
            <h3>🎉 目前沒有待補弱點！</h3>
            <p>當你在刷題或模擬考答錯題目時，系統會即時在這裡歸納「最危險章節、必補法條觀念、避雷陷阱與英文關鍵字總表」。</p>
            <div style="margin-top:14px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
              <button class="btn btn-primary btn-sm" id="btnDiagGoPast">📝 去刷歷屆小考原題 (90 題)</button>
              <button class="btn btn-secondary btn-sm" id="btnDiagGoMock">🎯 打 55 題模擬考測弱點</button>
            </div>
          </div>
        `;
        if ($("btnDiagGoPast")) $("btnDiagGoPast").addEventListener("click", () => switchView("past-quizzes"));
        if ($("btnDiagGoMock")) $("btnDiagGoMock").addEventListener("click", () => switchView("exam-setup"));
        return;
      }

      actionBar.innerHTML = `
        <div style="font-size:13.5px;color:var(--text-muted);">
          已從 <strong>${mistakeIds.length}</strong> 題錯題即時診斷出 <strong>${diag.groups.length}</strong> 個待補強模組與 <strong>${diag.vocabList.length}</strong> 個必背英文關鍵字（由最緊急排序）
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-secondary btn-sm" id="btnCopyCramNotes">📋 一鍵複製考前急救筆記</button>
          <button class="btn btn-primary btn-sm" id="btnDiagDrillAll">🔁 重練全部錯題 (${mistakeIds.length} 題)</button>
        </div>
      `;

      $("btnCopyCramNotes").addEventListener("click", () => {
        const text = buildCramPlainText(diag.groups, diag.vocabList, mistakeIds.length);
        copyTextToClipboard(text).then(ok => {
          showToast(ok ? "已複製考前急救筆記！可直接貼到備忘錄 📋" : "複製失敗，請改用手動選取複製");
        });
      });

      $("btnDiagDrillAll").addEventListener("click", () => {
        const qs = mistakeIds.map(id => QUESTION_MAP.get(id)).filter(Boolean);
        startPracticeSession("🎯 錯題弱點總清零", shuffleArray(qs), null, "notebook", true);
      });

      const vocabHtml = diag.vocabList.length ? `
        <div class="diag-vocab-panel">
          <div class="diag-vocab-head">
            <h3>🔤 錯題必背英文關鍵字總表（共 ${diag.vocabList.length} 個，點任一詞收進「我要背的單字」★）</h3>
            <span class="badge badge-morandi">專背會卡住你的法條詞</span>
          </div>
          <div class="hint-chips">
            ${diag.vocabList.map(([en, zh], idx) => {
              const saved = isWordInVocab(en);
              return `<button type="button" class="hint-chip is-clickable ${saved ? "is-saved" : ""}" data-diag-kw="${idx}">
                <span class="hint-chip-star">${saved ? "★" : "☆"}</span>
                <strong>${escHtml(en)}</strong>
                <span>${escHtml(zh)}</span>
              </button>`;
            }).join("")}
          </div>
        </div>
      ` : "";

      const cardsHtml = diag.groups.map((g, idx) => {
        const mod = MODULE_MAP.get(g.moduleId);
        const card = CONCEPT_CARDS[g.moduleId];
        const isUrgent = g.questions.length >= 2 || g.totalErrors >= 3;
        const tagBadges = Array.from(g.tags).slice(0, 6).map(t => `<span class="badge badge-morandi">${escHtml(t)}</span>`).join("");
        return `
          <article class="diag-card ${isUrgent ? "is-urgent" : ""}">
            <div class="diag-card-top">
              <div>
                <div class="q-badges">
                  <span class="badge ${isUrgent ? "badge-urgent" : "badge-hl"}">${isUrgent ? "🔴 緊急必補" : "🟠 建議補強"} · 第 ${idx + 1} 順位</span>
                  <span class="badge badge-day">${escHtml(mod ? `${mod.code} · Day ${mod.day}` : `M${g.moduleId}`)}</span>
                  <span class="badge badge-page">錯 ${g.questions.length} 題 · 累計錯 ${g.totalErrors} 次</span>
                </div>
                <h3 class="diag-mod-title">${escHtml(mod ? `${mod.titleZh}（${mod.titleEn}）` : `Module ${g.moduleId}`)}</h3>
              </div>
            </div>

            ${tagBadges ? `<div class="q-badges">${tagBadges}</div>` : ""}

            ${card && card.tree && card.tree.rule ? `
              <div class="diag-rule-box">
                <strong>🏛️ 本章核心原則：${escHtml(card.tree.rule.title)}</strong><br />
                <span>${escHtml(card.tree.rule.summary)}</span>
              </div>
            ` : ""}

            <div>
              <div class="diag-section-title">📌 必須補足的具體知識點（依你的錯題提煉）</div>
              <ul class="diag-list">
                ${g.questions.map(({ q }) => `<li><strong>[${escHtml(q.isPastQuiz ? `小考(${q.quiz}) Q${q.num}` : q.id.toUpperCase())}]</strong> ${escHtml(q.expPlain)}</li>`).join("")}
              </ul>
            </div>

            <div>
              <div class="diag-section-title is-trap">⚠️ 你踩過的陷阱排雷（考前最後 5 分鐘必看）</div>
              <ul class="diag-trap-list">
                ${g.questions.map(({ q }) => `<li>${escHtml(q.expTrap)}</li>`).join("")}
              </ul>
            </div>

            <div class="diag-card-actions">
              <button class="btn btn-ghost btn-sm" data-diag-guide="${g.moduleId}">📖 看本章白話導讀</button>
              <button class="btn btn-secondary btn-sm" data-diag-cards="${g.moduleId}">🗂️ 翻本章知識圖卡</button>
              <button class="btn btn-primary btn-sm" data-diag-drill="${g.moduleId}">🔁 只重練本章錯題 (${g.questions.length} 題)</button>
            </div>
          </article>
        `;
      }).join("");

      listEl.innerHTML = vocabHtml + cardsHtml;

      listEl.querySelectorAll("[data-diag-kw]").forEach(btn => {
        btn.addEventListener("click", () => {
          const pair = diag.vocabList[Number(btn.getAttribute("data-diag-kw"))];
          if (!pair) return;
          addOrToggleVocabQuick(pair[0], pair[1], "錯題弱點關鍵字");
          renderNotebook();
        });
      });

      listEl.querySelectorAll("[data-diag-guide]").forEach(btn => {
        btn.addEventListener("click", () => openModuleGuide(Number(btn.getAttribute("data-diag-guide")), "notebook"));
      });
      listEl.querySelectorAll("[data-diag-cards]").forEach(btn => {
        btn.addEventListener("click", () => openConceptCards(Number(btn.getAttribute("data-diag-cards")), "notebook"));
      });
      listEl.querySelectorAll("[data-diag-drill]").forEach(btn => {
        btn.addEventListener("click", () => {
          const modId = Number(btn.getAttribute("data-diag-drill"));
          const mod = MODULE_MAP.get(modId);
          const qs = mistakeIds.map(id => QUESTION_MAP.get(id)).filter(q => q && q.module === modId);
          if (qs.length) {
            startPracticeSession(`🔁 ${mod ? mod.code : `M${modId}`} 錯題專攻清零`, qs, modId, "notebook", true);
          }
        });
      });
      return;
    }

    const ids = notebookTab === "mistakes" ? mistakeIds : bookmarkIds;

    if (!ids.length) {
      actionBar.innerHTML = "";
      listEl.innerHTML = notebookTab === "mistakes"
        ? `<div class="empty-state"><h3>🎉 錯題本目前空空如也！</h3><p>練習或模擬考答錯的題目會自動記錄在這裡，方便考前集中清零。</p></div>`
        : `<div class="empty-state"><h3>尚未收藏任何書籤</h3><p>刷題時按「☆ 書籤」或快捷鍵 <strong>S</strong>，即可把重點考題存進這裡。</p></div>`;
      return;
    }

    actionBar.innerHTML = `
      <div style="font-size:13.5px;color:var(--text-muted);">
        共 <strong>${ids.length}</strong> 題待複習（點擊右方按鈕可立刻進入互動重練）
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${notebookTab === "mistakes" ? `<button class="btn btn-secondary btn-sm" id="btnOpenDiagFromMistakes">🎯 查看必補知識點清單</button>` : ""}
        <button class="btn btn-primary btn-sm" id="btnStartNotebookDrill">
          🔁 開始重練全部 (${ids.length} 題)
        </button>
        ${notebookTab === "mistakes" ? `<button class="btn btn-ghost btn-sm danger-text" id="btnClearMistakes">清空錯題本</button>` : ""}
      </div>
    `;

    if (notebookTab === "mistakes" && $("btnOpenDiagFromMistakes")) {
      $("btnOpenDiagFromMistakes").addEventListener("click", () => {
        notebookTab = "diagnosis";
        renderNotebook();
      });
    }

    $("btnStartNotebookDrill").addEventListener("click", () => {
      const qs = ids.map(id => QUESTION_MAP.get(id)).filter(Boolean);
      const label = notebookTab === "mistakes" ? "錯題本清零複習" : "書籤精選複習";
      startPracticeSession(label, shuffleArray(qs), null, "notebook", notebookTab === "mistakes");
    });

    if (notebookTab === "mistakes" && $("btnClearMistakes")) {
      $("btnClearMistakes").addEventListener("click", () => {
        if (!window.confirm("確定要清空錯題本嗎？")) return;
        progress.mistakes = {};
        saveProgress();
        updateGlobalCounters();
        renderNotebook();
        showToast("已清空錯題本");
      });
    }

    listEl.innerHTML = ids.map(id => {
      const q = QUESTION_MAP.get(id);
      const mod = MODULE_MAP.get(q.module);
      const errCount = progress.mistakes[id] || 0;
      return `
        <div class="nb-card">
          <div class="nb-card-top">
            <div class="q-badges">
              ${q.isPastQuiz ? `<span class="badge badge-day">📝 小考(${q.quiz}) Q${q.num}</span>` : `<span class="badge badge-day">${escHtml(mod ? `${mod.code} ${mod.titleZh}` : "")}</span>`}
              <span class="badge badge-page">${q.isPastQuiz ? escHtml(mod ? `${mod.code} ${mod.titleZh}` : q.pages) : `簡報 ${escHtml(q.pages)}`}</span>
              ${isMultiQuestion(q) ? `<span class="badge badge-hl">☑️ 多選題</span>` : ""}
              ${q.isHighlighted ? `<span class="badge badge-hl">⭐ 劃記考點</span>` : ""}
              ${notebookTab === "mistakes" ? `<span class="badge badge-morandi">錯 ${errCount} 次</span>` : ""}
            </div>
            <div style="display:flex;gap:6px;">
              <button class="btn btn-secondary btn-sm" data-nb-practice="${q.id}">單題重練</button>
              <button class="btn btn-ghost btn-sm" data-nb-remove="${q.id}">移除</button>
            </div>
          </div>
          <div class="review-q-text" style="margin:4px 0;">${escHtml(q.question)}</div>
          <div style="font-size:13px;color:var(--sage);font-weight:600;">正解：${escHtml(formatCorrectText(q))}</div>
          <div style="font-size:13px;color:var(--text-muted);">💡 ${escHtml(q.expPlain)}</div>
        </div>
      `;
    }).join("");

    listEl.querySelectorAll("[data-nb-practice]").forEach(btn => {
      btn.addEventListener("click", () => {
        const q = QUESTION_MAP.get(btn.getAttribute("data-nb-practice"));
        if (q) startPracticeSession("單題重點複習", [q], q.module, "notebook", notebookTab === "mistakes");
      });
    });

    listEl.querySelectorAll("[data-nb-remove]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-nb-remove");
        if (notebookTab === "mistakes") {
          delete progress.mistakes[id];
          showToast("已從錯題本移除 ✓");
        } else {
          progress.bookmarks = progress.bookmarks.filter(x => x !== id);
          showToast("已取消書籤");
        }
        saveProgress();
        updateGlobalCounters();
        renderNotebook();
      });
    });
  }

  // ---------------- GLOSSARY & CASES DRAWER ----------------
  function openGlossary() {
    $("glossaryBackdrop").classList.remove("hidden");
    $("glossaryDrawer").classList.remove("hidden");
    renderGlossaryList();
    setTimeout(() => $("glossarySearch").focus(), 50);
  }

  function closeGlossary() {
    $("glossaryBackdrop").classList.add("hidden");
    $("glossaryDrawer").classList.add("hidden");
  }

  function renderGlossaryList() {
    const q = ($("glossarySearch").value || "").trim().toLowerCase();
    const items = GLOSSARY.filter(item => {
      if (glossaryFilter !== "all" && item.type !== glossaryFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q)
      );
    });

    const el = $("glossaryList");
    if (!items.length) {
      el.innerHTML = `<div class="empty-state"><h3>找不到相符的術語或判例</h3><p>試試搜尋 MFN、Asbestos、Shrimp、Bolar、DSU 等關鍵字。</p></div>`;
      return;
    }

    el.innerHTML = items.map((item, idx) => {
      const saved = isWordInVocab(item.title);
      return `
        <div class="gl-item">
          <div class="gl-item-head">
            <strong>${escHtml(item.title)}</strong>
            <div style="display:flex;align-items:center;gap:6px;">
              <span class="badge ${item.type === "case" ? "badge-hl" : "badge-morandi"}">${escHtml(item.tag)}</span>
              <button type="button" class="fc-save-btn ${saved ? "is-saved" : ""}" style="margin-top:0;" data-gl-save="${idx}">
                ${saved ? "★ 已收必背" : "☆ 必背"}
              </button>
            </div>
          </div>
          <p>${escHtml(item.desc)}</p>
        </div>
      `;
    }).join("");

    el.querySelectorAll("[data-gl-save]").forEach(btn => {
      btn.addEventListener("click", () => {
        const item = items[Number(btn.getAttribute("data-gl-save"))];
        if (!item) return;
        addOrToggleVocabQuick(item.title, item.desc, "辭典／判例速查");
        renderGlossaryList();
      });
    });
  }

  // ---------------- Wire Up Event Listeners ----------------
  function bindEvents() {
    // Brand home (click + keyboard accessibility)
    const goHome = () => {
      if (exam.active && !window.confirm("模擬考仍在進行中，確定要離開並放棄本次測驗嗎？")) return;
      if (exam.active) { clearInterval(exam.timerId); exam.active = false; }
      switchView("dashboard");
    };
    $("brandHome").addEventListener("click", goHome);
    $("brandHome").addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        goHome();
      }
    });

    // Main nav
    document.querySelectorAll(".nav-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const v = btn.getAttribute("data-view");
        if (exam.active && !window.confirm("模擬考仍在進行中，確定要離開並放棄本次測驗嗎？")) return;
        if (exam.active) { clearInterval(exam.timerId); exam.active = false; }
        if (v === "concept-cards") cardsReturnView = "dashboard";
        switchView(v);
      });
    });

    // Global hint toggle
    $("globalHintToggle").addEventListener("change", e => {
      progress.showHints = e.target.checked;
      saveProgress();
      syncHintControls();
      if (currentView === "exam-run" && exam.disableHints) {
        showToast("目前為純英文實戰模擬考，考中已鎖定隱藏提示（練習模式仍生效）");
      } else {
        showToast(progress.showHints ? "已開啟中文關鍵詞提示" : "已關閉關鍵詞提示（純英文模式）");
      }
    });

    // Dark mode toggle
    $("themeToggle").addEventListener("click", () => {
      progress.theme = progress.theme === "dark" ? "light" : "dark";
      saveProgress();
      applyTheme();
    });

    // Dashboard quick actions
    $("btnSmartStart").addEventListener("click", () => {
      if (smartNextModuleId) {
        openModuleGuide(smartNextModuleId, "dashboard");
      } else {
        startMockExam("all", 55, 60, true);
      }
    });

    $("btnQuickMock55").addEventListener("click", () => {
      startMockExam("all", 55, 60, true);
    });

    $("btnStartHighlighted").addEventListener("click", () => {
      let qs = ALL_QUESTIONS.filter(q => q.isHighlighted);
      if ($("optShuffle").checked) qs = shuffleArray(qs);
      startPracticeSession("⭐ 簡報劃記高頻考點專區", qs, null, "dashboard", false);
    });

    $("btnStartAllRandom").addEventListener("click", () => {
      startPracticeSession("🎲 全冊 19 模組隨機刷題", shuffleArray(ALL_QUESTIONS), null, "dashboard", false);
    });

    $("btnStartUnanswered").addEventListener("click", () => {
      const qs = ALL_QUESTIONS.filter(q => !progress.records[q.id]);
      if (!qs.length) {
        showToast("太厲害了！全冊 115 題你都已經練習過一輪囉！");
        return;
      }
      startPracticeSession("🆕 尚未作答題目專區", $("optShuffle").checked ? shuffleArray(qs) : qs, null, "dashboard", false);
    });

    $("optHighlightOnly").addEventListener("change", () => {
      renderDayCallout();
      renderModuleGrid();
    });

    // Module Guide actions (preserves return context!)
    $("btnGuideBack").addEventListener("click", () => {
      const target = guideReturnView || "dashboard";
      if (target === "practice" && practice.questions.length) {
        switchView("practice");
      } else {
        switchView(target);
      }
    });
    $("btnGuideToCards").addEventListener("click", () => openConceptCards(activeGuideModuleId, guideReturnView));
    $("btnGuideNextCards").addEventListener("click", () => openConceptCards(activeGuideModuleId, guideReturnView));
    $("btnGuideStartTop").addEventListener("click", () => startModulePractice(activeGuideModuleId, guideReturnView === "exam-result" ? "exam-result" : "dashboard"));
    $("btnGuideStartQuiz").addEventListener("click", () => startModulePractice(activeGuideModuleId, guideReturnView === "exam-result" ? "exam-result" : "dashboard"));
    $("guideStep2").addEventListener("click", () => openConceptCards(activeGuideModuleId, guideReturnView));
    $("guideStep3").addEventListener("click", () => startModulePractice(activeGuideModuleId, guideReturnView === "exam-result" ? "exam-result" : "dashboard"));
    $("btnGuidePrevMod").addEventListener("click", () => {
      if (activeGuideModuleId > 1) openModuleGuide(activeGuideModuleId - 1);
    });
    $("btnGuideNextMod").addEventListener("click", () => {
      if (activeGuideModuleId < MODULES.length) openModuleGuide(activeGuideModuleId + 1);
    });

    // Interactive Concept & Rule Cards actions (preserves return context!)
    $("btnCardsBack").addEventListener("click", () => {
      const target = cardsReturnView || "dashboard";
      if (target === "practice" && practice.questions.length) {
        switchView("practice");
      } else {
        switchView(target);
      }
    });
    $("btnCardsToGuide").addEventListener("click", () => openModuleGuide(activeCardsModuleId, cardsReturnView));
    $("ccStep1").addEventListener("click", () => openModuleGuide(activeCardsModuleId, cardsReturnView));
    $("ccStep3").addEventListener("click", () => startModulePractice(activeCardsModuleId, cardsReturnView === "exam-result" ? "exam-result" : "dashboard"));
    $("btnCardsStartQuiz").addEventListener("click", () => startModulePractice(activeCardsModuleId, cardsReturnView === "exam-result" ? "exam-result" : "dashboard"));
    $("btnCardsBottomQuiz").addEventListener("click", () => startModulePractice(activeCardsModuleId, cardsReturnView === "exam-result" ? "exam-result" : "dashboard"));
    $("btnCardsPrevMod").addEventListener("click", () => {
      if (activeCardsModuleId > 1) openConceptCards(activeCardsModuleId - 1);
    });
    $("btnCardsNextMod").addEventListener("click", () => {
      if (activeCardsModuleId < MODULES.length) openConceptCards(activeCardsModuleId + 1);
    });
    $("btnTreeExpandAll").addEventListener("click", () => {
      $("ccRuleTree").querySelectorAll(".tree-node").forEach(node => {
        node.classList.remove("collapsed");
        const trig = node.querySelector(".tree-trigger");
        if (trig) trig.setAttribute("aria-expanded", "true");
      });
    });
    $("btnTreeCollapseAll").addEventListener("click", () => {
      $("ccRuleTree").querySelectorAll(".tree-node").forEach(node => {
        node.classList.add("collapsed");
        const trig = node.querySelector(".tree-trigger");
        if (trig) trig.setAttribute("aria-expanded", "false");
      });
    });
    $("btnFlipAllBack").addEventListener("click", () => {
      const cards = $("ccFlashcardGrid").querySelectorAll(".flip-card");
      cards.forEach((c, idx) => {
        c.classList.add("flipped");
        flippedCardIndices.add(idx);
      });
      updateFlipCounter(cards.length);
    });
    $("btnFlipAllFront").addEventListener("click", () => {
      const cards = $("ccFlashcardGrid").querySelectorAll(".flip-card");
      cards.forEach(c => c.classList.remove("flipped"));
      flippedCardIndices.clear();
      updateFlipCounter(cards.length);
    });

    // Past Quizzes view actions
    $("btnPqStartAll").addEventListener("click", () => {
      startPracticeSession("📝 歷屆小考原題全冊（90 題）", PAST_QUIZ_QUESTIONS.slice(), null, "past-quizzes", false);
    });
    $("btnPqMock55").addEventListener("click", () => {
      startMockExam("past", 55, 60, true);
    });
    $("btnPqStartMulti").addEventListener("click", () => {
      const special = PAST_QUIZ_QUESTIONS.filter(q => isMultiQuestion(q) || q.id === "PQ2-10");
      startPracticeSession("☑️ 歷屆多選與排序魔王題（5 題）", special, null, "past-quizzes", false);
    });
    $("btnPqStartRandom").addEventListener("click", () => {
      startPracticeSession("🎲 歷屆小考原題隨機打亂（90 題）", shuffleArray(PAST_QUIZ_QUESTIONS), null, "past-quizzes", false);
    });
    $("btnPqStartUnanswered").addEventListener("click", () => {
      const qs = PAST_QUIZ_QUESTIONS.filter(q => !progress.records[q.id]);
      if (!qs.length) {
        showToast("太棒了！全部 90 題歷屆小考原題你都寫過一輪囉！");
        return;
      }
      startPracticeSession("🆕 尚未作答之歷屆原題", qs, null, "past-quizzes", false);
    });

    // Multi-select submit button in Practice room
    $("btnSubmitMulti").addEventListener("click", submitPracticeMulti);

    // Practice view controls
    $("btnPracticeBack").addEventListener("click", () => switchView(practice.returnView || "dashboard"));
    $("btnPracticeOpenCards").addEventListener("click", () => {
      const q = practice.questions[practice.index];
      if (q) openConceptCards(q.module, "practice");
    });
    $("btnPracticeOpenGuide").addEventListener("click", () => {
      const q = practice.questions[practice.index];
      if (q) openModuleGuide(q.module, "practice");
    });
    $("btnToggleDrawer").addEventListener("click", () => {
      $("practiceDrawer").classList.toggle("hidden");
    });

    // Word Pick Mode & Vocab Modal controls
    $("btnWordPickMode").addEventListener("click", () => {
      wordPickMode = !wordPickMode;
      renderPracticeQuestion();
      if (wordPickMode) showToast("已開啟標記生字模式：直接點看不懂的英文單字！");
    });
    $("btnExitWordPick").addEventListener("click", () => {
      wordPickMode = false;
      renderPracticeQuestion();
    });
    $("btnCloseVocabModal").addEventListener("click", closeVocabModal);
    $("btnCancelVocabModal").addEventListener("click", closeVocabModal);
    $("vocabModalBackdrop").addEventListener("click", closeVocabModal);
    $("btnSaveVocabModal").addEventListener("click", () => {
      const enVal = ($("vocabInputEn").value || "").trim();
      const zhVal = ($("vocabInputZh").value || "").trim();
      if (!enVal) {
        showToast("請輸入英文單字或片語！");
        return;
      }
      if (!Array.isArray(progress.vocabBank)) progress.vocabBank = [];
      const key = enVal.toLowerCase();
      let target = vocabEditingId
        ? progress.vocabBank.find(v => v.id === vocabEditingId)
        : progress.vocabBank.find(v => v.en.trim().toLowerCase() === key);

      if (target) {
        target.en = enVal;
        target.zh = zhVal;
        target.mastered = false;
        showToast(`✓ 已更新單字筆記：${enVal}`);
      } else {
        progress.vocabBank.unshift({
          id: "v_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
          en: enVal,
          zh: zhVal,
          source: vocabPendingSource || "",
          mastered: false,
          addedAt: new Date().toLocaleDateString("zh-TW", { month: "2-digit", day: "2-digit" })
        });
        showToast(`★ 已收進「我要背的單字」：${enVal}`);
      }
      saveProgress();
      updateGlobalCounters();
      closeVocabModal();
      if (currentView === "practice") renderPracticeQuestion();
      if (currentView === "notebook") renderNotebook();
    });

    const toggleQuestionZh = () => {
      progress.showQuestionZh = !progress.showQuestionZh;
      saveProgress();
      if (currentView === "practice") renderPracticeQuestion();
      else if (currentView === "exam-run") renderExamQuestion();
      showToast(progress.showQuestionZh ? "已開啟題目中文翻譯 🈶" : "已關閉題目中文翻譯（純英文題幹）");
    };

    $("btnPlainToggle").addEventListener("click", toggleQuestionZh);
    $("btnExamQuestionZhToggle").addEventListener("click", () => {
      if (exam.disableHints) return;
      toggleQuestionZh();
    });

    const toggleOptionZh = () => {
      progress.showOptionZh = !progress.showOptionZh;
      saveProgress();
      if (currentView === "practice") renderPracticeQuestion();
      else if (currentView === "exam-run") renderExamQuestion();
      showToast(progress.showOptionZh ? "已開啟選項中文翻譯 🈶" : "已關閉選項中文翻譯（純英文選項）");
    };

    $("btnOptionZhToggle").addEventListener("click", toggleOptionZh);
    $("btnExamOptionZhToggle").addEventListener("click", () => {
      if (exam.disableHints) return;
      toggleOptionZh();
    });

    $("btnCardHintToggle").addEventListener("click", () => {
      progress.showHints = !progress.showHints;
      saveProgress();
      syncHintControls();
    });

    $("btnBookmark").addEventListener("click", () => {
      const q = practice.questions[practice.index];
      if (!q) return;
      const idx = progress.bookmarks.indexOf(q.id);
      if (idx >= 0) {
        progress.bookmarks.splice(idx, 1);
        showToast("已取消書籤");
      } else {
        progress.bookmarks.push(q.id);
        showToast("已加入書籤收藏 ★");
      }
      saveProgress();
      renderPracticeQuestion();
    });

    $("btnRemoveMistake").addEventListener("click", () => {
      const q = practice.questions[practice.index];
      if (!q) return;
      delete progress.mistakes[q.id];
      saveProgress();
      updateGlobalCounters();
      $("practiceRemoveMistakeWrap").classList.add("hidden");
      showToast("已從錯題本移除，繼續保持！✓");
    });

    $("btnPrevQ").addEventListener("click", () => {
      if (practice.index > 0) {
        practice.index--;
        practice.pendingMulti = [];
        practice.showPlainForCurrent = false;
        renderPracticeQuestion();
      }
    });

    $("btnNextQ").addEventListener("click", () => {
      if (practice.index < practice.questions.length - 1) {
        practice.index++;
        practice.pendingMulti = [];
        practice.showPlainForCurrent = false;
        renderPracticeQuestion();
      } else {
        showPracticeSummary();
      }
    });

    // Practice summary actions
    $("btnSummaryRetryWrong").addEventListener("click", () => {
      const wrongQs = practice.questions.filter((q, i) => practice.answers[i] !== undefined && !isAnswerCorrect(q, practice.answers[i]));
      if (wrongQs.length) {
        startPracticeSession(`🔁 錯題即時重練：${practice.title}`, wrongQs, practice.moduleId, practice.returnView, true);
      }
    });
    $("btnSummaryNextMod").addEventListener("click", () => {
      if (practice.moduleId && MODULE_MAP.has(practice.moduleId + 1)) {
        openModuleGuide(practice.moduleId + 1, "dashboard");
      }
    });
    $("btnSummaryOpenCards").addEventListener("click", () => {
      if (practice.moduleId) {
        openConceptCards(practice.moduleId, "practice");
      }
    });
    $("btnSummaryReviewRound").addEventListener("click", () => {
      const firstUnanswered = practice.questions.findIndex((_, i) => practice.answers[i] === undefined);
      if (firstUnanswered >= 0) practice.index = firstUnanswered;
      hidePracticeSummary();
    });
    $("btnSummaryDone").addEventListener("click", () => switchView(practice.returnView || "dashboard"));

    // Exam setup radio card visual sync + live pool check
    $("examScopeOptions").querySelectorAll(".radio-card").forEach(card => {
      card.addEventListener("click", () => {
        $("examScopeOptions").querySelectorAll(".radio-card").forEach(c => c.classList.remove("selected"));
        card.classList.add("selected");
        const input = card.querySelector("input");
        if (input) input.checked = true;
        syncExamSetupUI(true);
      });
    });
    $("examCountSelect").addEventListener("change", () => syncExamSetupUI(false));
    $("examTimeSelect").addEventListener("change", () => syncExamSetupUI(false));

    $("btnStartMockExam").addEventListener("click", () => startMockExam());

    // Exam run controls
    $("btnExamFlag").addEventListener("click", () => {
      if (exam.flagged.has(exam.index)) exam.flagged.delete(exam.index);
      else exam.flagged.add(exam.index);
      renderExamQuestion();
    });

    $("btnExamPrev").addEventListener("click", () => {
      if (exam.index > 0) {
        exam.index--;
        renderExamQuestion();
      }
    });

    $("btnExamNext").addEventListener("click", () => {
      if (exam.index < exam.questions.length - 1) {
        exam.index++;
        renderExamQuestion();
      } else {
        confirmAndSubmitExam();
      }
    });

    $("btnExamSubmit").addEventListener("click", confirmAndSubmitExam);

    $("btnExamAbort").addEventListener("click", () => {
      if (!window.confirm("確定要放棄本次模擬考嗎？（本次進度將不會計入成績）")) return;
      clearInterval(exam.timerId);
      exam.active = false;
      switchView("exam-setup");
    });

    // Exam result controls
    $("btnReviewExamMistakes").addEventListener("click", () => {
      if (exam.lastResult && exam.lastResult.wrongQuestions.length) {
        startPracticeSession("🔁 本次模擬考錯題重練", exam.lastResult.wrongQuestions, null, "exam-result", true);
      }
    });
    $("btnRetakeExam").addEventListener("click", () => switchView("exam-setup"));
    $("btnResultToDash").addEventListener("click", () => switchView("dashboard"));

    document.querySelectorAll("[data-res-filter]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-res-filter]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        exam.resultFilter = btn.getAttribute("data-res-filter");
        renderResultReviewList();
      });
    });

    // Notebook controls
    document.querySelectorAll(".nb-tab").forEach(tab => {
      tab.addEventListener("click", () => {
        notebookTab = tab.getAttribute("data-nb-tab");
        renderNotebook();
      });
    });

    $("btnResetProgress").addEventListener("click", () => {
      if (!window.confirm("確定要清除所有作答紀錄、模組完成狀態、錯題本、書籤、必背單字本與模擬考紀錄嗎？此動作無法復原。")) return;
      const keepTheme = progress.theme;
      const keepHints = progress.showHints;
      const keepQZh = progress.showQuestionZh;
      const keepOptZh = progress.showOptionZh;
      progress = defaultProgress();
      progress.theme = keepTheme;
      progress.showHints = keepHints;
      progress.showQuestionZh = keepQZh;
      progress.showOptionZh = keepOptZh;
      saveProgress();
      updateGlobalCounters();
      renderNotebook();
      showToast("已重設所有學習紀錄");
    });

    // Glossary drawer
    $("btnOpenGlossary").addEventListener("click", openGlossary);
    $("btnCloseGlossary").addEventListener("click", closeGlossary);
    $("glossaryBackdrop").addEventListener("click", closeGlossary);
    $("glossarySearch").addEventListener("input", renderGlossaryList);
    document.querySelectorAll("[data-gl-filter]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-gl-filter]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        glossaryFilter = btn.getAttribute("data-gl-filter");
        renderGlossaryList();
      });
    });

    // Keyboard shortcuts
    document.addEventListener("keydown", e => {
      const vocabModalOpen = !$("vocabModal").classList.contains("hidden");
      if (e.key === "Escape" && vocabModalOpen) {
        closeVocabModal();
        return;
      }
      if (vocabModalOpen) {
        if (e.key === "Enter") {
          e.preventDefault();
          $("btnSaveVocabModal").click();
        }
        return;
      }
      const glossaryOpen = !$("glossaryDrawer").classList.contains("hidden");
      if (e.key === "Escape" && glossaryOpen) {
        closeGlossary();
        return;
      }
      if (glossaryOpen) return;
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.tagName === "SELECT")) return;

      const key = e.key.toLowerCase();

      if (currentView === "practice" && !practice.showingSummary) {
        const map = { "1": 0, "2": 1, "3": 2, "4": 3, "5": 4, a: 0, b: 1, c: 2, d: 3, e: 4 };
        const curQ = practice.questions[practice.index];
        if (key === "v") {
          $("btnWordPickMode").click();
          return;
        }
        if (wordPickMode) {
          if (e.key === "Escape") {
            wordPickMode = false;
            renderPracticeQuestion();
          }
          return;
        }
        if (key === "h") {
          progress.showHints = !progress.showHints;
          saveProgress();
          syncHintControls();
          return;
        }
        if (key === "g") {
          $("btnPlainToggle").click();
          return;
        }
        if (key === "t") {
          $("btnOptionZhToggle").click();
          return;
        }
        if (key === "s") {
          $("btnBookmark").click();
          return;
        }
        if (practice.answers[practice.index] === undefined && key in map && curQ && map[key] < curQ.options.length) {
          if (isMultiQuestion(curQ)) togglePracticeMultiOption(map[key]);
          else selectPracticeOption(map[key]);
          return;
        }
        if (e.key === "Enter") {
          if (practice.answers[practice.index] === undefined) {
            if (curQ && isMultiQuestion(curQ) && practice.pendingMulti.length) {
              submitPracticeMulti();
            } else {
              showToast("請先選一個答案（A–E / 1–5），或按 → 跳過本題");
            }
          } else {
            $("btnNextQ").click();
          }
        } else if (e.key === "ArrowRight") {
          $("btnNextQ").click();
        } else if (e.key === "ArrowLeft") {
          $("btnPrevQ").click();
        }
      } else if (currentView === "exam-run") {
        const map = { "1": 0, "2": 1, "3": 2, "4": 3, "5": 4, a: 0, b: 1, c: 2, d: 3, e: 4 };
        if (key in map) {
          selectExamOption(map[key]);
        } else if (key === "g" && !exam.disableHints) {
          $("btnExamQuestionZhToggle").click();
        } else if (key === "t" && !exam.disableHints) {
          $("btnExamOptionZhToggle").click();
        } else if (key === "f") {
          $("btnExamFlag").click();
        } else if (e.key === "ArrowRight") {
          $("btnExamNext").click();
        } else if (e.key === "ArrowLeft") {
          $("btnExamPrev").click();
        }
      }
    });
  }

  // ---------------- Boot ----------------
  function init() {
    applyTheme();
    syncHintControls();
    bindEvents();
    syncExamSetupUI(false);
    updateGlobalCounters();
    renderDashboard();
  }

  init();
})();
