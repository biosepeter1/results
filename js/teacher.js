// ══════════════════════════════════════════════════════════════════════════════
// TEACHER PORTAL JAVASCRIPT
// ══════════════════════════════════════════════════════════════════════════════

function $(id) { return document.getElementById(id); }

// ══════════════════════════════════════════════════════════
// MODERN NOTIFICATION & TOAST SYSTEM
// ══════════════════════════════════════════════════════════
function showToast(options) {
  let opts = typeof options === "string" ? { message: options } : (options || {});
  const type = opts.type || "info"; // "error" | "warning" | "success" | "info"
  const title = opts.title || (type === "error" ? "Action Required" : type === "warning" ? "Attention" : type === "success" ? "Success" : "Notification");
  const message = opts.message || "";
  const list = Array.isArray(opts.list) ? opts.list : [];
  const duration = typeof opts.duration === "number" ? opts.duration : (type === "error" ? 7500 : 4500);

  let container = $("appToastContainer");
  if (!container) {
    container = document.createElement("div");
    container.id = "appToastContainer";
    container.className = "app-toast-container";
    document.body.appendChild(container);
  }

  const icons = {
    error: "❌",
    warning: "⚠️",
    success: "✅",
    info: "ℹ️"
  };

  const toast = document.createElement("div");
  toast.className = `app-toast toast-${type}`;

  const iconEl = document.createElement("div");
  iconEl.className = "app-toast-icon";
  iconEl.textContent = icons[type] || "ℹ️";
  toast.appendChild(iconEl);

  const contentEl = document.createElement("div");
  contentEl.className = "app-toast-content";

  const titleEl = document.createElement("div");
  titleEl.className = "app-toast-title";
  titleEl.textContent = title;
  contentEl.appendChild(titleEl);

  if (message) {
    const msgEl = document.createElement("div");
    msgEl.className = "app-toast-body";
    msgEl.textContent = message;
    contentEl.appendChild(msgEl);
  }

  if (list.length > 0) {
    const ul = document.createElement("ul");
    ul.className = "app-toast-list";
    list.forEach(item => {
      const li = document.createElement("li");
      li.textContent = item;
      ul.appendChild(li);
    });
    contentEl.appendChild(ul);
  }

  toast.appendChild(contentEl);

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "app-toast-close";
  closeBtn.innerHTML = "&times;";
  closeBtn.setAttribute("aria-label", "Close notification");
  closeBtn.onclick = () => dismissToast(toast);
  toast.appendChild(closeBtn);

  container.appendChild(toast);

  let timer = null;
  if (duration > 0) {
    timer = setTimeout(() => dismissToast(toast), duration);
  }

  function dismissToast(el) {
    if (timer) clearTimeout(timer);
    el.style.animation = "appToastFadeOut 200ms ease forwards";
    setTimeout(() => {
      if (el && el.parentNode) el.parentNode.removeChild(el);
    }, 200);
  }

  return toast;
}
window.showToast = showToast;

// ══════════════════════════════════════════════════════════
// ANTI-FOUC APP LOADER CONTROLLER
// ══════════════════════════════════════════════════════════
function hideAppLoader() {
  if (window.__appLoaderTimeout) {
    clearTimeout(window.__appLoaderTimeout);
    window.__appLoaderTimeout = null;
  }
  const loader = $("app-loader");
  if (loader) {
    loader.classList.add("app-loader-fade");
    setTimeout(() => {
      try { loader.remove(); } catch (_) { }
    }, 240);
  }
  document.documentElement.classList.remove("app-loading");
}
window.hideAppLoader = hideAppLoader;

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// Independent Supabase Engine Active (Zero Firebase Dependency)
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•

// ════════════════════════════════════════
// TEACHERS & PERMISSIONS (Fallback)
// ════════════════════════════════════════
const TEACHERS = {
  "admin": { "password": "admin", "name": "Administrator", "subjects": [], "classes": [] },
  "mrsitema": { "password": "MrSitema", "name": "Mr Sitema", "subjects": ["French Language"], "classes": ["Year 7", "Year 8", "Year 9"] },
  "ayomideadeyemi": { "password": "AyomideAdeyemi", "name": "Ayomide Adeyemi", "subjects": ["Civic Education", "Social and Citizenship Studies"], "classes": ["Year 8", "Year 9"] },
  "balogunmr": { "password": "BalogunMr", "name": "Balogun Mr", "subjects": ["Yoruba Language"], "classes": ["Year 7", "Year 9"] },
  "godwinawomoye": { "password": "GodwinAwomoye", "name": "Godwin Awomoye", "subjects": ["Cultural and Creative Art"], "classes": ["Year 7", "Year 8", "Year 9"] },
  "janetkura": { "password": "JanetKura", "name": "Janet Kura", "subjects": ["Christian Religious Studies"], "classes": ["Year 8"] },
  "missakinwale": { "password": "MissAkinwale", "name": "Miss Akinwale", "subjects": ["Home Economics"], "classes": ["Year 9"] },
  "misschristian": { "password": "MissChristian", "name": "Miss Christian", "subjects": ["Christian Religious Studies"], "classes": ["Year 8"] },
  "missodili": { "password": "Miss Odili", "name": "Miss Odili", "subjects": ["French Language"], "classes": ["Year 7", "Year 8"] },
  "mradegbite": { "password": "MrAdegbite", "name": "Mr Adegbite", "subjects": ["Biology (Checkpoint)"], "classes": ["Year 9"] },
  "mrandero": { "password": "MrAndero", "name": "Mr Andero", "subjects": ["Basic Science"], "classes": ["Year 7"] },
  "mrbada": { "password": "MrBada", "name": "Mr Bada", "subjects": ["Physical Health Education"], "classes": ["Year 7", "Year 8", "Year 9"] },
  "mremmanuel": { "password": "MrEmmanuel", "name": "Mr Emmanuel", "subjects": ["History"], "classes": ["Year 7", "Year 8", "Year 9"] },
  "mrhassan": { "password": "MrHassan", "name": "Mr Hassan", "subjects": ["English Language"], "classes": ["Year 8"] },
  "mrsaluko": { "password": "MrsAluko", "name": "Mrs Aluko", "subjects": ["Social Studies"], "classes": ["Year 7"] },
  "mrsanaba": { "password": "MrsAnaba", "name": "Mrs Anaba", "subjects": ["English Language"], "classes": ["Year 9"] },
  "mrsbakare": { "password": "MrsBakare", "name": "Mrs Bakare", "subjects": ["Christian Religious Studies"], "classes": ["Year 7", "Year 9"] },
  "mrseka": { "password": "MrsEka", "name": "Mrs Eka", "subjects": ["Civic Education"], "classes": ["Year 7"] },
  "mrsfalohun": { "password": "MrsFalohun", "name": "Mrs Falohun", "subjects": ["Horticulture and Crop Production"], "classes": ["Year 9"] },
  "mrsibitoye": { "password": "MrsIbitoye", "name": "Mrs Ibitoye", "subjects": ["Yoruba Language"], "classes": ["Year 8"] },
  "mrsmatohor": { "password": "MrsMatohor", "name": "Mrs Matohor", "subjects": ["Home Economics"], "classes": ["Year 7", "Year 8"] },
  "mrsnkem": { "password": "MrsNkem", "name": "Mrs Nkem", "subjects": ["Agricultural Science"], "classes": ["Year 7", "Year 8"] },
  "mrsodeyemi": { "password": "MrsOdeyemi", "name": "Mrs Odeyemi", "subjects": ["Islamic Religious Studies"], "classes": ["Year 7", "Year 8", "Year 9"] },
  "mrsolapoju": { "password": "MrsOlapoju", "name": "Mrs Olapoju", "subjects": ["Christian Religious Studies"], "classes": ["Year 7"] },
  "mrsolateju": { "password": "MrsOlateju", "name": "Mrs Olateju", "subjects": ["Basic Technology"], "classes": ["Year 9"] },
  "mrsonibiyo": { "password": "MrsOnibiyo", "name": "Mrs Onibiyo", "subjects": ["Basic Technology"], "classes": ["Year 7", "Year 8"] },
  "mrsoyerogba": { "password": "MrsOyerogba", "name": "Mrs Oyerogba", "subjects": ["Social Studies"], "classes": ["Year 8"] },
  "mrssekoni": { "password": "MrsSekoni", "name": "Mrs Sekoni", "subjects": ["Basic Science"], "classes": ["Year 8"] },
  "mrssunday": { "password": "MrsSunday", "name": "Mrs Sunday", "subjects": ["Christian Religious Studies"], "classes": ["Year 8"] },
  "olamideoribamise": { "password": "OlamideOribamise", "name": "Olamide Oribamise", "subjects": ["Mathematics"], "classes": ["Year 7"] },
  "olasojiolaposi": { "password": "OlasojiOlaposi", "name": "Olasoji Olaposi", "subjects": ["Basic Technology"], "classes": ["Year 9"] },
  "taiwoaguomba": { "password": "TaiwoAguomba", "name": "Taiwo Aguomba", "subjects": ["History"], "classes": ["Year 9"] }
};

const PASS_MARK = 50;
const PAGE_SIZE = 50;

let allRows = [], teacher = null, currentTerm = null;
let teacherManuallySelectedTerm = false;

/** Matches an admin-configured active term against available term labels. */
function findMatchingTeacherTerm(termsList, targetTerm) {
  if (!Array.isArray(termsList) || !termsList.length || !targetTerm) return null;
  const norm = s => String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  const normTarget = norm(targetTerm);
  if (!normTarget) return null;

  const exact = termsList.find(t => String(t).trim().toLowerCase() === String(targetTerm).trim().toLowerCase());
  if (exact) return exact;

  const normExact = termsList.find(t => norm(t) === normTarget);
  if (normExact) return normExact;

  const isFirstTest = normTarget.includes("firsttest");
  const isMidTerm = normTarget.includes("midterm");
  const isFirstTerm = normTarget.includes("firstterm") && !isFirstTest && !isMidTerm;
  const isSecondTerm = normTarget.includes("secondterm") && !normTarget.includes("firsttest") && !normTarget.includes("midterm");
  const isThirdTerm = normTarget.includes("thirdterm") && !normTarget.includes("firsttest") && !normTarget.includes("midterm");

  return termsList.find(t => {
    const nt = norm(t);
    if (isFirstTest && nt.includes("firsttest")) return true;
    if (isMidTerm && nt.includes("midterm")) return true;
    if (isFirstTerm && nt.includes("firstterm") && !nt.includes("firsttest") && !nt.includes("midterm")) return true;
    if (isSecondTerm && nt.includes("secondterm") && !nt.includes("firsttest") && !nt.includes("midterm")) return true;
    if (isThirdTerm && nt.includes("thirdterm") && !nt.includes("firsttest") && !nt.includes("midterm")) return true;
    return false;
  }) || null;
}
let activeFilteredRows = [];
let currentPage = 1;
let sortCol = "student", sortAsc = true;
let teacherActiveViewTab = "all"; // "all", "rewrite", or "retake"
let teacherRewriteCutoffPct = 25; // Default: <= 25%
let teacherRewriteStudents = [];
let teacherRetakeStudents = [];
let teacherStudentByIdMap = new Map();

// ── Teacher Score Conversion & Sync ─────────────────────────
const SCORE_CONVERSION_KEY = "SCORE_CONVERSION_SETTING_v1";

function getTeacherConversionConfig() {
  try {
    const raw = localStorage.getItem(SCORE_CONVERSION_KEY);
    if (!raw) return { terms: {} };
    const parsed = JSON.parse(raw);
    if (!parsed) return { terms: {} };
    let terms = parsed.terms || {};
    // Normalize legacy single-term setting
    if (parsed.originalMax && parsed.targetMax) {
      const tKey = parsed.targetTerm || "__ALL__";
      terms = {
        [tKey]: { originalMax: parsed.originalMax, targetMax: parsed.targetMax }
      };
    }
    // Deduplicate synonymous entries so localStorage stays clean
    const cleanTerms = {};
    const seenCats = new Set();
    for (const [k, c] of Object.entries(terms)) {
      if (!c) continue;
      const cat = (k === "__ALL__") ? "__ALL__" : getCanonicalTeacherTermCategory(k);
      const key = `${cat}_${c.targetMax}_${c.originalMax}`;
      if (!seenCats.has(key)) {
        seenCats.add(key);
        cleanTerms[k] = c;
      }
    }
    return { terms: cleanTerms };
  } catch (e) {
    return { terms: {} };
  }
}

function normalizeTeacherTermKey(str) {
  return String(str || "").toLowerCase().replace(/[^a-z0-9]/g, "");
}

function getCanonicalTeacherTermCategory(str) {
  const s = normalizeTeacherTermKey(str);
  if (!s) return "";
  const isSecond = s.includes("second") || s.includes("2nd");
  const isThird = s.includes("third") || s.includes("3rd");
  const prefix = isThird ? "t3_" : (isSecond ? "t2_" : "t1_");

  if (s.includes("midterm") || (s.includes("mid") && s.includes("term"))) return prefix + "midterm";
  if (s.includes("firsttest") || s.includes("1sttest") || s.includes("ca1") || s.includes("test1")) return prefix + "firsttest";
  if (s.includes("secondtest") || s.includes("2ndtest") || s.includes("ca2") || s.includes("test2")) return prefix + "secondtest";
  if (s.includes("exam") || s.includes("terminal") || s.includes("final")) return prefix + "exam";
  return prefix + s;
}

function getTeacherConversionForTerm(term) {
  const config = getTeacherConversionConfig();
  if (!config || !config.terms) return null;

  const effectiveTerm = term || (typeof currentTerm !== "undefined" ? currentTerm : "");
  if (!effectiveTerm) {
    if (config.terms["__ALL__"]) {
      const c = config.terms["__ALL__"];
      if (c.originalMax && c.targetMax && c.originalMax !== c.targetMax) return c;
    }
    return null;
  }

  // 1. Direct exact match
  if (config.terms[effectiveTerm]) {
    const c = config.terms[effectiveTerm];
    if (c.originalMax && c.targetMax && c.originalMax !== c.targetMax) return c;
  }

  // 2. Normalized case-insensitive and punctuation-insensitive match
  const tNorm = normalizeTeacherTermKey(effectiveTerm);
  if (tNorm) {
    for (const [k, c] of Object.entries(config.terms)) {
      if (k === "__ALL__" || !c) continue;
      const kNorm = normalizeTeacherTermKey(k);
      if (kNorm && (kNorm === tNorm || kNorm.includes(tNorm) || tNorm.includes(kNorm))) {
        if (c.originalMax && c.targetMax && c.originalMax !== c.targetMax) return c;
      }
    }
  }

  // 3. Semantic / canonical assessment matching (e.g. "Mid Term Test" matches "Mid Term Examination", "Mid Term", "midterm")
  const tCat = getCanonicalTeacherTermCategory(effectiveTerm);
  if (tCat) {
    for (const [k, c] of Object.entries(config.terms)) {
      if (k === "__ALL__" || !c) continue;
      const kCat = getCanonicalTeacherTermCategory(k);
      if (kCat && (kCat === tCat || (kCat.endsWith("midterm") && tCat.endsWith("midterm")) || (kCat.endsWith("firsttest") && tCat.endsWith("firsttest")) || (kCat.endsWith("exam") && tCat.endsWith("exam")))) {
        if (c.originalMax && c.targetMax && c.originalMax !== c.targetMax) return c;
      }
    }
  }

  // 4. Global "__ALL__" rule (applied across all terms ONLY if school explicitly set All Terms)
  if (config.terms["__ALL__"]) {
    const c = config.terms["__ALL__"];
    if (c.originalMax && c.targetMax && c.originalMax !== c.targetMax) return c;
  }

  return null;
}

function setTeacherScoreConversion(obj) {
  if (obj && !obj.disabled && (obj.terms || (obj.originalMax && obj.targetMax))) {
    localStorage.setItem(SCORE_CONVERSION_KEY, JSON.stringify(obj));
  } else {
    localStorage.removeItem(SCORE_CONVERSION_KEY);
  }
}

function parseTeacherRawScoreNum(val) {
  if (val === undefined || val === null || val === "") return NaN;
  if (typeof val === "number") return val;
  const str = String(val).trim();
  const m = str.match(/^([\d.]+)\s*(?:of|\/)/i);
  return m ? parseFloat(m[1]) : parseFloat(str);
}

function applyTeacherScoreConversion(rawScore, term) {
  const num = parseTeacherRawScoreNum(rawScore);
  if (isNaN(num)) return rawScore;
  const c = getTeacherConversionForTerm(term);
  if (!c || !c.originalMax || !c.targetMax || c.originalMax === c.targetMax) return num;
  const factor = c.targetMax / c.originalMax;
  return Math.round(num * factor * 100) / 100;
}

function applyTeacherPctConversion(rawScore, term) {
  const num = parseTeacherRawScoreNum(rawScore);
  if (isNaN(num)) return null;
  const c = getTeacherConversionForTerm(term);
  if (!c || !c.originalMax || !c.targetMax) return null;
  const converted = applyTeacherScoreConversion(num, term);
  return Math.round((converted / c.targetMax) * 100 * 10) / 10;
}

function getRowEffectivePct(r) {
  const rawScore = parseFloat(r.score) || 0;
  const conv = applyTeacherPctConversion(rawScore, r ? r.term : null);
  return conv !== null ? conv : (r.pct || 0);
}

function getTeacherSubjectMaxMark(subObj, termName) {
  const t = termName || currentTerm;
  const c = getTeacherConversionForTerm(t);
  if (c && c.targetMax) return Number(c.targetMax);

  if (subObj) {
    if (subObj.max) return Number(subObj.max);
    if (subObj.maxScore) return Number(subObj.maxScore);

    const s = parseFloat(subObj.score !== undefined ? subObj.score : subObj.rawScore);
    const p = parseFloat(subObj.pct);
    if (s > 0 && p > 0) {
      const derived = Math.round(s / (p / 100));
      if (derived > 0 && Number.isFinite(derived)) return derived;
    }
  }

  if (Array.isArray(allRows) && allRows.length > 0) {
    for (let i = 0; i < Math.min(allRows.length, 200); i++) {
      const r = allRows[i];
      if (!t || r.term === t) {
        const s = parseFloat(r.score);
        const p = parseFloat(r.pct);
        if (s > 0 && p > 0) {
          const derived = Math.round(s / (p / 100));
          if (derived > 0 && Number.isFinite(derived)) return derived;
        }
      }
    }
  }

  return null;
}

function updateTeacherConvNotice() {
  const notice = $("teacherConvNotice");
  if (notice) notice.style.display = "none";
}

async function syncTeacherScoreConversion(triggerRender = false) {
  const prevSetting = JSON.stringify(getTeacherConversionConfig());
  if (window.dbClient && window.dbClient.getScoreConversionCloud) {
    try {
      const cloudConv = await window.dbClient.getScoreConversionCloud();
      if (cloudConv && !cloudConv.disabled && ((cloudConv.terms && Object.keys(cloudConv.terms).length > 0) || (cloudConv.originalMax && cloudConv.targetMax))) {
        setTeacherScoreConversion(cloudConv);
      } else {
        setTeacherScoreConversion(null);
      }
    } catch (e) {
      console.warn("Teacher score conversion sync error:", e);
    }
  }
  updateTeacherConvNotice();
  const nextSetting = JSON.stringify(getTeacherConversionConfig());
  if ((triggerRender || prevSetting !== nextSetting) && typeof render === "function" && typeof allRows !== "undefined" && allRows.length > 0) {
    render();
  }
}

// Auto-sync scaling & real-time scores from admin in background and on window/mobile lifecycle
let teacherLastSyncedVersion = null;
let _teacherScoreSyncInFlight = null;

async function checkForTeacherScoreUpdates(silent = true) {
  if (!teacher || !window.dbClient || typeof window.dbClient.getVersion !== "function") return;
  if (_teacherScoreSyncInFlight) return _teacherScoreSyncInFlight;
  _teacherScoreSyncInFlight = (async () => {
    try {
      const cloudVer = await window.dbClient.getVersion();
      if (!cloudVer) return;

      const clean = (teacher.username || "").toLowerCase().replace(/[^a-z0-9]/g, '');
      const cached = getTeacherCache(clean);
      const meta = getTeacherCacheMeta(clean);
      const currentVer = cached?.version || meta?.version || teacherLastSyncedVersion;

      if (!currentVer || cloudVer !== currentVer || allRows.length === 0) {
        console.log("New examination records detected in Supabase cloud. Syncing teacher portal...");
        const prevTerms = new Set(scopedRows().map(r => r.term).filter(Boolean));
        await loadData({ force: true, knownCloudVersion: cloudVer });
        const nextTerms = [...new Set(scopedRows().map(r => r.term).filter(Boolean))].sort();
        if (!teacherManuallySelectedTerm) {
          const addedTerm = nextTerms.find(t => !prevTerms.has(t));
          if (addedTerm) currentTerm = addedTerm;
        }
        buildTermTabs();
        buildFilters();
        render();
        teacherLastSyncedVersion = cloudVer;
        if (!silent) {
          showToast({
            type: "info",
            title: "Scores Synchronized",
            message: "New examination scores have been updated on your dashboard."
          });
        }
      }
    } catch (e) {
      console.warn("checkForTeacherScoreUpdates error:", e);
    } finally {
      _teacherScoreSyncInFlight = null;
    }
  })();
  return _teacherScoreSyncInFlight;
}

function triggerTeacherCloudSyncIfVisible() {
  const appEl = $("app");
  if (appEl && appEl.style.display !== "none" && (!document.visibilityState || document.visibilityState === "visible")) {
    syncTeacherScoreConversion(true);
    if (typeof loadActiveCbtTerm === "function") loadActiveCbtTerm();
    if (teacher) checkForTeacherScoreUpdates(true);
  }
}

window.addEventListener("focus", triggerTeacherCloudSyncIfVisible);
window.addEventListener("pageshow", triggerTeacherCloudSyncIfVisible);
window.addEventListener("online", triggerTeacherCloudSyncIfVisible);

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") {
    triggerTeacherCloudSyncIfVisible();
  }
});

setInterval(triggerTeacherCloudSyncIfVisible, 12000);

let teacherParsedQuestions = [];
let teacherSubmissions = [];

const $login = $("login"), $app = $("app"), $u = $("u"), $p = $("p"), $go = $("go"), $msg = $("msg");
const $tb = $("tb"), $loader = $("loader"), $empty = $("empty"), $fs = $("fs"), $fc = $("fc"), $fa = $("fa"), $q = $("q");
const $activeFilterTags = $("activeFilterTags");
const $prevPageBtn = $("prevPageBtn"), $nextPageBtn = $("nextPageBtn");

// ── Password Visibility Toggle ──
$("togglePw").addEventListener("click", () => {
  const isPw = $p.type === "password";
  $p.type = isPw ? "text" : "password";
  $("togglePw").textContent = isPw ? "Hide" : "Show";
});

// ── Login ──
async function doLogin() {
  const user = $u.value.trim(), pass = $p.value;
  $msg.textContent = "";
  if (!user || !pass) {
    $msg.textContent = "Please enter username and password.";
    return;
  }
  const clean = user.toLowerCase().replace(/[^a-z0-9]/g, '');
  $go.disabled = true;
  $go.textContent = "Signing in...";

  let found = null;
  let supabaseChecked = false;
  // 1. Supabase teacher account check
  try {
    if (window.dbClient && window.dbClient.getTeacher) {
      found = await window.dbClient.getTeacher(clean);
      supabaseChecked = true;
    }
  } catch (e) {
    console.warn("Supabase teacher fetch error, checking backup:", e);
  }

  // 2. Fallback to embedded dictionary ONLY if Supabase could not be contacted (e.g. offline)
  // If Supabase was checked and returned null, this teacher account was deleted or does not exist.
  if (!found && !supabaseChecked) {
    found = TEACHERS[clean] || TEACHERS[user];
  }

  // Guard: password field may be undefined if admin didn't set one
  const storedPw = found ? (found.password || "") : "";
  const passMatch = found && (storedPw === pass || storedPw.toLowerCase() === pass.toLowerCase());
  if (!found || !passMatch) {
    $msg.textContent = "Invalid username or password.";
    $go.disabled = false;
    $go.textContent = "Sign in";
    return;
  }

  teacher = { ...found, username: user };

  // Persist session for seamless page reloads
  try {
    localStorage.setItem("teacher_session_v1", JSON.stringify({
      username: user,
      pass: pass,
      teacher: teacher
    }));
  } catch (err) {
    console.warn("Unable to save session to localStorage:", err);
  }

  try {
    await loadData();
    showApp();
    syncTeacherOneSignalTags();
  } catch (e) {
    $msg.textContent = e.message || "Unable to connect. Check your internet connection.";
    console.error(e);
  }
  $go.disabled = false;
  $go.textContent = "Sign in";
}

$go.addEventListener("click", doLogin);
[$u, $p].forEach(el => el.addEventListener("keydown", e => e.key === "Enter" && doLogin()));

// ── Data Loader & Local Storage + IndexedDB Cache ──
const TEACHER_CACHE_PREFIX = "teacher_cache_v3_";
const TEACHER_CACHE_META_PREFIX = "teacher_cache_meta_v1_";
const _memoryTeacherCache = {};

const idbTeacherStorage = {
  dbPromise: null,
  getDb() {
    if (typeof indexedDB === "undefined") return Promise.resolve(null);
    if (!this.dbPromise) {
      this.dbPromise = new Promise((resolve) => {
        try {
          const req = indexedDB.open("HoneylandTeacherCacheDB", 1);
          req.onupgradeneeded = (e) => {
            const db = e.target.result;
            if (!db.objectStoreNames.contains("scores_store")) db.createObjectStore("scores_store");
          };
          req.onsuccess = (e) => resolve(e.target.result);
          req.onerror = () => resolve(null);
        } catch (err) { resolve(null); }
      });
    }
    return this.dbPromise;
  },
  async set(key, val) {
    try {
      const db = await this.getDb();
      if (!db) return false;
      return new Promise(resolve => {
        const tx = db.transaction("scores_store", "readwrite");
        tx.objectStore("scores_store").put(val, key);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      });
    } catch (e) { return false; }
  },
  async get(key) {
    try {
      const db = await this.getDb();
      if (!db) return null;
      return new Promise(resolve => {
        const tx = db.transaction("scores_store", "readonly");
        const req = tx.objectStore("scores_store").get(key);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      });
    } catch (e) { return null; }
  },
  async del(key) {
    try {
      const db = await this.getDb();
      if (!db) return false;
      return new Promise(resolve => {
        const tx = db.transaction("scores_store", "readwrite");
        tx.objectStore("scores_store").delete(key);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      });
    } catch (e) { return false; }
  }
};

function getTeacherRetakeInfo(dateStr) {
  if (window.dbClient && typeof window.dbClient.parseRetakeDateInfo === "function") {
    return window.dbClient.parseRetakeDateInfo(dateStr);
  }
  const raw = String(dateStr || "").trim();
  const match = raw.match(/\s*·\s*\[Retake(?:\s*·\s*([^\]]+))?\]\s*$/i);
  if (!match) return { baseDate: raw || "-", isRetake: false, retakeNote: "" };
  return { baseDate: raw.slice(0, match.index).trim() || "-", isRetake: true, retakeNote: (match[1] || "").trim() };
}

function getTeacherRetakeBadgeHtml(dateStr, modalPayload) {
  if (window.dbClient && typeof window.dbClient.formatRetakeBadgeHtml === "function") {
    return window.dbClient.formatRetakeBadgeHtml(dateStr, esc, modalPayload);
  }
  const info = getTeacherRetakeInfo(dateStr);
  if (!info || !info.isRetake) return "";
  return `<span title="Retake attempt recorded" style="display:inline-flex;align-items:center;font-size:10px;padding:2px 6px;margin-left:5px;border-radius:4px;background:rgba(99,102,241,0.18);color:#818cf8;border:1px solid rgba(99,102,241,0.45);font-weight:700;letter-spacing:0.02em;vertical-align:middle;">&#8635; RETAKE</span>`;
}

function wrapHighlightedTeacherRetakeScore(scoreHtml, dateStr, modalPayload) {
  const info = getTeacherRetakeInfo(dateStr);
  if (!info || !info.isRetake) return scoreHtml;
  const id = (modalPayload && window.dbClient && typeof window.dbClient.registerRetakeModalEntry === "function")
    ? window.dbClient.registerRetakeModalEntry({ ...modalPayload, date: dateStr })
    : null;
  const clickAttr = id ? ` onclick="event.stopPropagation(); if(window.dbClient && window.dbClient.showRetakeDetailsModal) window.dbClient.showRetakeDetailsModal(${id});"` : "";
  return `<span${clickAttr} title="Retake score — click to view full attempt comparison" style="${id ? "cursor:pointer;" : ""}display:inline-block;padding:2px 7px;border-radius:6px;background:rgba(99,102,241,0.15);border:1px solid rgba(99,102,241,0.45);color:#a5b4fc;font-weight:800;">${scoreHtml}</span>`;
}

function deduplicateScoreRows(rows) {
  if (window.dbClient && typeof window.dbClient.deduplicateScoreRows === "function") {
    return window.dbClient.deduplicateScoreRows(rows);
  }
  if (!Array.isArray(rows) || !rows.length) return [];
  const norm = (v) => String(v || "").trim().toUpperCase().replace(/\s+/g, " ");
  const map = new Map();
  rows.forEach(r => {
    const reg = norm(r.reg || r.regNo || r.admNo || r.admissionNumber);
    const isValidReg = !!reg && reg !== "UNDEFINED" && reg !== "NULL" && reg !== "-";
    const st = norm(r.student || r.name);
    const sub = norm(r.subject);
    const cls = norm(r.class || r.className);
    const term = norm(r.term);
    const key = `${term}|${isValidReg ? ("R:" + reg) : ("S:" + st + "|" + cls)}|${sub}`;

    const rawScore = r.score !== undefined && r.score !== "" ? parseFloat(r.score) : NaN;
    const rawPct = r.pct !== undefined && r.pct !== "" ? parseFloat(r.pct) : NaN;
    const scoreVal = !isNaN(rawScore) ? rawScore : (!isNaN(rawPct) ? rawPct : -1);
    const pctVal = !isNaN(rawPct) ? rawPct : -1;

    if (!map.has(key)) {
      map.set(key, { row: r, score: scoreVal, pct: pctVal });
    } else {
      const existing = map.get(key);
      if (
        scoreVal > existing.score ||
        (scoreVal === existing.score && pctVal > existing.pct) ||
        (scoreVal === existing.score && pctVal === existing.pct && !existing.row.arm && r.arm)
      ) {
        map.set(key, { row: r, score: scoreVal, pct: pctVal });
      }
    }
  });
  return Array.from(map.values()).map(v => v.row);
}

function getTeacherCacheMeta(username) {
  try {
    const clean = (username || "").toLowerCase().replace(/[^a-z0-9]/g, '');
    const raw = localStorage.getItem(TEACHER_CACHE_META_PREFIX + clean);
    return raw ? JSON.parse(raw) : null;
  } catch (e) { return null; }
}

function getTeacherCache(username) {
  try {
    const clean = (username || "").toLowerCase().replace(/[^a-z0-9]/g, '');
    if (_memoryTeacherCache[clean] && Array.isArray(_memoryTeacherCache[clean].rows)) {
      return _memoryTeacherCache[clean];
    }
    const raw = localStorage.getItem(TEACHER_CACHE_PREFIX + clean);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const meta = getTeacherCacheMeta(clean);
    if (meta && parsed) {
      const staleByVer = meta.version && parsed.version && meta.version !== parsed.version && (meta.timestamp || 0) >= (parsed.timestamp || 0);
      const staleByTime = (meta.timestamp || 0) > (parsed.timestamp || 0) + 1000;
      if (staleByVer || staleByTime) return null;
    }
    if (parsed && Array.isArray(parsed.rows)) {
      parsed.rows = deduplicateScoreRows(parsed.rows);
      _memoryTeacherCache[clean] = parsed;
    }
    return parsed;
  } catch (e) { return null; }
}

async function getTeacherCacheAsync(username) {
  const syncCached = getTeacherCache(username);
  if (syncCached && Array.isArray(syncCached.rows) && syncCached.rows.length > 0) return syncCached;
  const clean = (username || "").toLowerCase().replace(/[^a-z0-9]/g, '');
  const idbData = await idbTeacherStorage.get("teacher_" + clean);
  if (idbData && Array.isArray(idbData.rows) && idbData.rows.length > 0) {
    const deduped = { ...idbData, rows: deduplicateScoreRows(idbData.rows) };
    _memoryTeacherCache[clean] = deduped;
    return deduped;
  }
  return syncCached;
}

function setTeacherCache(username, data) {
  const clean = (username || "").toLowerCase().replace(/[^a-z0-9]/g, '');
  const payload = {
    ...data,
    rows: deduplicateScoreRows(data && Array.isArray(data.rows) ? data.rows : [])
  };
  _memoryTeacherCache[clean] = payload;
  idbTeacherStorage.set("teacher_" + clean, payload).catch(() => { });
  try {
    localStorage.setItem(TEACHER_CACHE_META_PREFIX + clean, JSON.stringify({
      version: payload.version || "",
      timestamp: payload.timestamp || Date.now(),
      lastUpdatedText: payload.lastUpdatedText || ""
    }));
  } catch (_) { }
  try {
    localStorage.setItem(TEACHER_CACHE_PREFIX + clean, JSON.stringify(payload));
  } catch (err) {
    try { localStorage.removeItem(TEACHER_CACHE_PREFIX + clean); } catch (_) { }
    console.warn("localStorage quota exceeded; cleared stale local copy and stored in IndexedDB:", err);
  }
}

function clearTeacherCache(username) {
  try {
    const clean = (username || "").toLowerCase().replace(/[^a-z0-9]/g, '');
    delete _memoryTeacherCache[clean];
    localStorage.removeItem(TEACHER_CACHE_PREFIX + clean);
    localStorage.removeItem(TEACHER_CACHE_META_PREFIX + clean);
    idbTeacherStorage.del("teacher_" + clean).catch(() => { });
    // On shared school computers: clean up any other teacher traces
    Object.keys(localStorage).forEach(k => {
      if (k.startsWith(TEACHER_CACHE_PREFIX) || k.startsWith(TEACHER_CACHE_META_PREFIX)) {
        localStorage.removeItem(k);
      }
    });
  } catch (e) { }
}

function showTeacherFreshness(timeStr, isOffline = false) {
  const badge = $("teacherFreshnessBadge");
  if (!badge) return;
  if (isOffline) {
    badge.innerHTML = ` · <span style="color:var(--text-muted)">Saved device copy (${esc(timeStr)})</span>`;
  } else {
    badge.innerHTML = ` · <span>Last updated: ${esc(timeStr)}</span>`;
  }
}

async function loadData(opts = {}) {
  const forceRefresh = Boolean(opts && opts.force);
  const knownCloudVersion = (opts && opts.knownCloudVersion) ? opts.knownCloudVersion : null;
  await syncTeacherScoreConversion();
  const clean = (teacher.username || "").toLowerCase().replace(/[^a-z0-9]/g, '');
  const cached = await getTeacherCacheAsync(clean);
  const hasSubjectRestriction = teacher.subjects && teacher.subjects.length > 0;
  const hasClassRestriction = teacher.classes && teacher.classes.length > 0;

  // 1. Read the tiny version document from Supabase (reuse knownCloudVersion when provided)
  let cloudVersion = knownCloudVersion;
  let isCloudAvailable = Boolean(knownCloudVersion);
  if (!cloudVersion) {
    try {
      if (window.dbClient && window.dbClient.getVersion) {
        cloudVersion = await window.dbClient.getVersion();
        isCloudAvailable = true;
      }
    } catch (e) {
      console.warn("Version check failed:", e);
      isCloudAvailable = false;
    }
  }

  // 2. If cached data matches cloud version (and not forcing refresh), USE IT DIRECTLY!
  if (!forceRefresh && isCloudAvailable && cloudVersion && cached && cached.version && cached.version === cloudVersion && Array.isArray(cached.rows) && cached.rows.length > 0) {
    allRows = deduplicateScoreRows(cached.rows);
    teacherLastSyncedVersion = cached.version;
    showTeacherFreshness(cached.lastUpdatedText || new Date(cached.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), false);
    return;
  }

  // 3. Fallback: If offline, but this teacher loaded before:
  if (!isCloudAvailable && cached && Array.isArray(cached.rows) && cached.rows.length > 0) {
    allRows = deduplicateScoreRows(cached.rows);
    if (cached.version) teacherLastSyncedVersion = cached.version;
    showTeacherFreshness(cached.lastUpdatedText || "Earlier session", true);
    return;
  }

  // 4. Fetch latest scores from Supabase
  try {
    const rawScores = await window.dbClient.getScores(
      null,
      hasSubjectRestriction ? teacher.subjects : null,
      hasClassRestriction ? teacher.classes : null
    );

    // If Supabase returned empty results but device has saved scores, keep device copy!
    if ((!rawScores || rawScores.length === 0) && cached && Array.isArray(cached.rows) && cached.rows.length > 0) {
      allRows = deduplicateScoreRows(cached.rows);
      if (cached.version) teacherLastSyncedVersion = cached.version;
      showTeacherFreshness(cached.lastUpdatedText || "Earlier session", true);
      return;
    }

    const authorizedRows = [];
    (rawScores || []).forEach(r => {
      // Subject restriction filter
      if (hasSubjectRestriction && !teacher.subjects.includes(r.subject)) return;
      // Class restriction filter
      if (hasClassRestriction && teacher.classes.length > 0 && !teacher.classes.includes((r.class || "").trim())) return;

      const studentName = (r.student || r.name || "").toUpperCase();
      const regNum = r.reg || r.regNo || r.admNo || r.admissionNumber || "";
      const className = r.class || r.className || "";
      const armName = r.arm || "";
      const subjectName = r.subject || "";
      const scoreDisplay = r.score !== undefined ? String(r.score) : "";
      const pctVal = r.pct !== undefined ? Number(r.pct) : (parseFloat(scoreDisplay) || 0);
      const dateStr = r.date || r.dateTime || "-";

      authorizedRows.push({
        ...r,
        student: studentName,
        reg: regNum,
        class: className,
        arm: armName,
        subject: subjectName,
        score: scoreDisplay,
        pct: pctVal,
        date: dateStr,
        term: r.term || ""
      });
    });

    allRows = deduplicateScoreRows(authorizedRows);
    const now = new Date();
    const timeStr = now.toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });

    // Store ONLY this teacher's authorized rows in their private cache
    if (allRows.length > 0) {
      const savedVersion = cloudVersion || now.toISOString();
      teacherLastSyncedVersion = savedVersion;
      setTeacherCache(clean, {
        version: savedVersion,
        timestamp: Date.now(),
        lastUpdatedText: timeStr,
        rows: allRows
      });
    }

    showTeacherFreshness(timeStr, false);
  } catch (e) {
    console.warn("loadData fetch error:", e);
    if (cached && Array.isArray(cached.rows) && cached.rows.length > 0) {
      allRows = deduplicateScoreRows(cached.rows);
      if (cached.version) teacherLastSyncedVersion = cached.version;
      showTeacherFreshness(cached.lastUpdatedText || "Earlier session", true);
    } else {
      throw new Error("Unable to load examination scores from Supabase. Check your connection.");
    }
  }
}

// ── Tab Navigation ──
function switchTeacherPortalTab(target) {
  try {
    localStorage.setItem("teacher_active_tab_v1", target);
  } catch (e) { }
  const isCbt = (target === "cbt");
  const $paneScores = $("paneTeacherScores");
  const $paneCbt = $("paneTeacherCbt");

  if ($paneScores) $paneScores.style.display = isCbt ? "none" : "block";
  if ($paneCbt) $paneCbt.style.display = isCbt ? "block" : "none";

  // Sync desktop tabs
  document.querySelectorAll(".header-nav-bar .portal-nav-btn[data-tab]").forEach(el => {
    el.classList.toggle("active", el.dataset.tab === target);
  });
  if ($("btnTeacherNavScores")) $("btnTeacherNavScores").classList.toggle("active", !isCbt);
  if ($("btnTeacherNavCbt")) $("btnTeacherNavCbt").classList.toggle("active", isCbt);

  // Sync mobile drawer items
  document.querySelectorAll(".mobile-nav-item[data-tab]").forEach(el => {
    el.classList.toggle("active", el.dataset.tab === target);
  });
  document.querySelectorAll(".mobile-nav-item[data-teacher-tab]").forEach(el => {
    el.classList.toggle("active", el.dataset.teacherTab === target);
  });

  // Sync mobile bottom app bar tabs
  document.querySelectorAll(".mobile-bottom-tab[data-tab]").forEach(el => {
    el.classList.toggle("active", el.dataset.tab === target);
  });

  if (isCbt) {
    loadActiveCbtTerm();
    loadTeacherCbtDefaults();
    initTeacherCbtForm();
    loadTeacherSubmissions();
  }
}
window.switchTeacherPortalTab = switchTeacherPortalTab;

// Mobile Drawer & Bottom Navigation Wiring
function closeTeacherMobileDrawer() {
  $("teacherMobileDrawer")?.classList.remove("open");
  $("teacherDrawerOverlay")?.classList.remove("open");
}
function openTeacherMobileDrawer() {
  $("teacherMobileDrawer")?.classList.add("open");
  $("teacherDrawerOverlay")?.classList.add("open");
}

if ($("teacherMobileToggleBtn")) {
  $("teacherMobileToggleBtn").onclick = (e) => {
    e.stopPropagation();
    openTeacherMobileDrawer();
  };
}
if ($("teacherDrawerCloseBtn")) {
  $("teacherDrawerCloseBtn").onclick = (e) => {
    e.stopPropagation();
    closeTeacherMobileDrawer();
  };
}
if ($("teacherDrawerOverlay")) {
  $("teacherDrawerOverlay").onclick = closeTeacherMobileDrawer;
}
if ($("teacherDrawerSignOutBtn")) {
  $("teacherDrawerSignOutBtn").onclick = () => {
    closeTeacherMobileDrawer();
    doSignOut();
  };
}

// Mobile drawer navigation buttons
document.querySelectorAll(".mobile-nav-item[data-tab]").forEach(btn => {
  btn.onclick = () => {
    switchTeacherPortalTab(btn.dataset.tab);
    closeTeacherMobileDrawer();
  };
});
document.querySelectorAll(".mobile-nav-item[data-teacher-tab]").forEach(btn => {
  btn.onclick = () => {
    switchTeacherPortalTab(btn.dataset.teacherTab);
    closeTeacherMobileDrawer();
  };
});

// Mobile bottom bar tabs
document.querySelectorAll(".mobile-bottom-tab[data-tab]").forEach(btn => {
  btn.onclick = () => {
    switchTeacherPortalTab(btn.dataset.tab);
  };
});

if ($("btnTeacherNavScores")) $("btnTeacherNavScores").addEventListener("click", () => switchTeacherPortalTab("scores"));
if ($("btnTeacherNavCbt")) $("btnTeacherNavCbt").addEventListener("click", () => switchTeacherPortalTab("cbt"));

function updateTeacherViewTabs() {
  const isAll = (teacherActiveViewTab === "all");
  const isRewrite = (teacherActiveViewTab === "rewrite");
  const isRetake = (teacherActiveViewTab === "retake");
  const tabAll = $("tabTeacherViewAll");
  const tabRewrite = $("tabTeacherViewRewrite");
  const tabRetake = $("tabTeacherViewRetake");
  const rewriteToolbar = $("teacherRewriteToolbar");
  const retakeToolbar = $("teacherRetakeToolbar");
  const standardToolbar = $("teacherTableStandardActions");
  const headingText = $("tableHeadingText");

  if (tabAll) tabAll.classList.toggle("active", isAll);
  if (tabRewrite) tabRewrite.classList.toggle("active", isRewrite);
  if (tabRetake) tabRetake.classList.toggle("active", isRetake);
  if (rewriteToolbar) rewriteToolbar.style.display = isRewrite ? "flex" : "none";
  if (retakeToolbar) retakeToolbar.style.display = isRetake ? "flex" : "none";
  if (standardToolbar) standardToolbar.style.display = isAll ? "flex" : "none";
  if (headingText) {
    headingText.textContent = isAll
      ? "Student Examination Scores"
      : (isRetake
        ? "Students That Retook Examination (Attempt History)"
        : `Students That Need to Rewrite Examination (≤${teacherRewriteCutoffPct}%)`);
  }
}

function switchTeacherViewTab(tabName) {
  teacherActiveViewTab = tabName;
  updateTeacherViewTabs();
  renderTableOnly();
}

if ($("tabTeacherViewAll")) {
  $("tabTeacherViewAll").addEventListener("click", () => switchTeacherViewTab("all"));
}

if ($("tabTeacherViewRewrite")) {
  $("tabTeacherViewRewrite").addEventListener("click", () => switchTeacherViewTab("rewrite"));
}

if ($("tabTeacherViewRetake")) {
  $("tabTeacherViewRetake").addEventListener("click", () => switchTeacherViewTab("retake"));
}

if ($("cardTeacherRewrite")) {
  $("cardTeacherRewrite").addEventListener("click", () => {
    switchTeacherPortalTab("scores");
    switchTeacherViewTab("rewrite");
    const tbl = $("tabTeacherViewRewrite");
    if (tbl) tbl.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

if ($("cardTeacherRetake")) {
  $("cardTeacherRetake").addEventListener("click", () => {
    switchTeacherPortalTab("scores");
    switchTeacherViewTab("retake");
    const tbl = $("tabTeacherViewRetake");
    if (tbl) tbl.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

if ($("tRewriteCutoffSelect")) {
  $("tRewriteCutoffSelect").addEventListener("change", (e) => {
    teacherRewriteCutoffPct = Number(e.target.value) || 25;
    render();
  });
}

if ($("btnTeacherExportRewrite")) {
  $("btnTeacherExportRewrite").addEventListener("click", () => exportTeacherRewriteCSV());
}

if ($("btnTeacherExportRetake")) {
  $("btnTeacherExportRetake").addEventListener("click", () => exportTeacherRetakeCSV());
}

// ── Show App ──
function showApp() {
  document.documentElement.classList.add("restoring-teacher-session");
  $login.style.display = "none";
  $app.style.display = "block";
  if ($("who")) $("who").textContent = teacher.name;
  if ($("teacherDrawerWho")) $("teacherDrawerWho").textContent = teacher.name;
  const initials = (teacher.name || "TC")
    .split(" ")
    .map(w => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase() || "TC";
  if ($("teacherAvatar")) $("teacherAvatar").textContent = initials;
  if ($("teacherDrawerAvatar")) $("teacherDrawerAvatar").textContent = initials;
  const sl = (teacher.subjects && teacher.subjects.length) ? teacher.subjects.join(", ") : "All subjects";
  const cl = (teacher.classes && teacher.classes.length) ? teacher.classes.join(", ") : "All classes";
  const al = (teacher.arms && teacher.arms.length) ? ` (${teacher.arms.join(", ")})` : "";
  const subText = `${sl} · ${cl}${al}`;
  if ($("subinfo")) $("subinfo").textContent = subText;
  if ($("teacherDrawerSubinfo")) $("teacherDrawerSubinfo").textContent = subText;
  const activeTab = localStorage.getItem("teacher_active_tab_v1") || "scores";
  switchTeacherPortalTab(activeTab);
  loadActiveCbtTerm();
  buildTermTabs();
  initTeacherAnnouncements();
  loadTeacherAnnouncements();
  initTeacherPushNotifications();
}

// ── Sign Out ──
function doSignOut() {
  // Clear teacher data from memory
  teacher = null;
  allRows = [];
  activeFilteredRows = [];
  currentTerm = null;
  teacherManuallySelectedTerm = false;
  teacherManuallySelectedMyExamsTerm = false;
  currentPage = 1;

  // Clear teacher session and active tab from localStorage
  try {
    localStorage.removeItem("teacher_session_v1");
    localStorage.removeItem("teacher_active_tab_v1");
  } catch (e) { }

  document.documentElement.classList.remove("restoring-teacher-session");

  // Clear teacher caches from localStorage
  Object.keys(localStorage).forEach(function (k) {
    if (k.startsWith(TEACHER_CACHE_PREFIX)) localStorage.removeItem(k);
  });

  // Reset login form fields
  if ($u) $u.value = '';
  if ($p) $p.value = '';
  if ($msg) $msg.textContent = '';


  // Switch back to login screen
  $app.style.display = 'none';
  $login.style.display = 'flex';
  if ($u) setTimeout(function () { $u.focus(); }, 50);
}

// Wire Sign Out button at startup
(function wireSignOut() {
  var btn = document.getElementById('out');
  if (btn) btn.addEventListener('click', doSignOut);
})();

// ── Term Tabs ──
function buildTermTabs() {
  const scoped = scopedRows();
  const terms = [...new Set(scoped.map(r => r.term).filter(Boolean))].sort();
  if (activeCbtExamTerm && !findMatchingTeacherTerm(terms, activeCbtExamTerm)) {
    terms.unshift(activeCbtExamTerm);
  }
  const $tabs = $("termTabs");
  $tabs.innerHTML = "";

  if (!terms.length) {
    $tabs.innerHTML = `<span style="color:var(--text-muted);font-size:13px">No examination records uploaded yet. Use admin portal to upload.</span>`;
    render();
    return;
  }

  // All Terms Tab (Text only, no emojis)
  const allTab = document.createElement("button");
  allTab.type = "button";
  allTab.className = "term-tab" + (currentTerm === null ? " active" : "");
  allTab.textContent = "All terms";
  allTab.onclick = () => {
    teacherManuallySelectedTerm = true;
    currentTerm = null;
    currentPage = 1;
    updateTabs();
    buildFilters();
    render();
  };
  $tabs.appendChild(allTab);

  terms.forEach(term => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "term-tab" + (currentTerm === term ? " active" : "");
    btn.textContent = term;
    btn.onclick = () => {
      teacherManuallySelectedTerm = true;
      currentTerm = term;
      currentPage = 1;
      updateTabs();
      buildFilters();
      render();
    };
    $tabs.appendChild(btn);
  });

  if (!teacherManuallySelectedTerm && activeCbtExamTerm) {
    const matchedAdminTerm = findMatchingTeacherTerm(terms, activeCbtExamTerm);
    if (matchedAdminTerm) currentTerm = matchedAdminTerm;
  }
  if (!currentTerm && terms.length && !teacherManuallySelectedTerm) {
    currentTerm = terms[terms.length - 1];
  }
  updateTabs();
  buildFilters();
  render();
}

function updateTabs() {
  document.querySelectorAll(".term-tab").forEach(btn => {
    const isAll = btn.textContent === "All terms";
    btn.classList.toggle("active", isAll ? currentTerm === null : btn.textContent === currentTerm);
  });
  $("tableHeadingText").textContent = (currentTerm || "All terms") + " — Examination Scores";
}

function scopedRows() {
  return allRows.filter(r => {
    const sOk = !teacher.subjects || !teacher.subjects.length || teacher.subjects.includes(r.subject);
    const cOk = !teacher.classes || !teacher.classes.length || teacher.classes.includes(r.class);
    const aOk = !teacher.arms || !teacher.arms.length || teacher.arms.includes(r.arm);
    return sOk && cOk && aOk;
  });
}

function termRows() {
  const s = scopedRows();
  if (!currentTerm) return s;
  return s.filter(r => r.term === currentTerm);
}

function buildFilters() {
  const s = termRows();
  populate($fs, [...new Set(s.map(r => r.subject))].sort());
  populate($fc, [...new Set(s.map(r => r.class))].sort());
  populate($fa, [...new Set(s.map(r => r.arm))].sort());
}

function populate(sel, vals) {
  const currentVal = sel.value;
  const first = sel.options[0];
  sel.innerHTML = "";
  sel.appendChild(first);
  vals.forEach(v => {
    const o = document.createElement("option");
    o.value = o.textContent = v;
    sel.appendChild(o);
  });
  if (vals.includes(currentVal)) sel.value = currentVal;
}

// ── Sorting ──
if ($("teacherTableHead")) {
  $("teacherTableHead").addEventListener("click", (e) => {
    const th = e.target.closest("th.sortable");
    if (!th) return;
    const col = th.dataset.sort;
    if (!col) return;
    if (sortCol === col) {
      sortAsc = !sortAsc;
    } else {
      sortCol = col;
      sortAsc = true;
    }
    updateSortIndicators();
    renderTableOnly();
  });
}

function updateSortIndicators() {
  document.querySelectorAll(".sort-indicator").forEach(el => el.textContent = "");
  const activeIndicator = $("si-" + sortCol);
  if (activeIndicator) {
    activeIndicator.textContent = sortAsc ? " ↑" : " ↓";
  }
}

function getSortedRows() {
  return [...activeFilteredRows].sort((a, b) => {
    let va = a[sortCol];
    let vb = b[sortCol];
    if (sortCol === "pct") {
      va = getRowEffectivePct(a);
      vb = getRowEffectivePct(b);
    } else if (sortCol === "score") {
      va = applyTeacherScoreConversion(parseFloat(a.score) || 0, a.term);
      vb = applyTeacherScoreConversion(parseFloat(b.score) || 0, b.term);
    } else if (sortCol === "index") {
      return sortAsc ? 0 : 0;
    } else {
      va = String(va || "").toLowerCase();
      vb = String(vb || "").toLowerCase();
    }
    if (va < vb) return sortAsc ? -1 : 1;
    if (va > vb) return sortAsc ? 1 : -1;
    return 0;
  });
}

// ── Active Filter Tags ──
function updateActiveFilterTags() {
  const tags = [];
  if ($fs.value) tags.push({ label: `Subject: ${$fs.value}`, clear: () => { $fs.value = ""; onFilterChange(); } });
  if ($fc.value) tags.push({ label: `Class: ${$fc.value}`, clear: () => { $fc.value = ""; onFilterChange(); } });
  if ($fa.value) tags.push({ label: `Arm: ${$fa.value}`, clear: () => { $fa.value = ""; onFilterChange(); } });
  if ($q.value.trim()) tags.push({ label: `Search: "${$q.value.trim()}"`, clear: () => { $q.value = ""; onFilterChange(); } });

  if (!tags.length) {
    $activeFilterTags.style.display = "none";
    $activeFilterTags.innerHTML = "";
    return;
  }

  $activeFilterTags.style.display = "flex";
  $activeFilterTags.innerHTML = `<span class="active-filters-label">Active filters:</span>`;

  tags.forEach(t => {
    const span = document.createElement("span");
    span.className = "filter-tag";
    span.innerHTML = `${esc(t.label)} <button type="button" class="filter-tag-remove" aria-label="Remove filter">×</button>`;
    span.querySelector("button").onclick = t.clear;
    $activeFilterTags.appendChild(span);
  });

  const clearAll = document.createElement("button");
  clearAll.type = "button";
  clearAll.className = "btn-link";
  clearAll.style.marginLeft = "8px";
  clearAll.textContent = "Clear filters";
  clearAll.onclick = () => {
    $fs.value = ""; $fc.value = ""; $fa.value = ""; $q.value = "";
    onFilterChange();
  };
  $activeFilterTags.appendChild(clearAll);
}

function onFilterChange() {
  currentPage = 1;
  render();
}

// ── Main Render ──
function render() {
  $loader.style.display = "none";
  const sub = $fs.value, cls = $fc.value, arm = $fa.value, q = $q.value.toLowerCase().trim();

  activeFilteredRows = termRows().filter(r => {
    if (sub && r.subject !== sub) return false;
    if (cls && r.class !== cls) return false;
    if (arm && r.arm !== arm) return false;
    if (q && !r.student.toLowerCase().includes(q) && !r.reg.toLowerCase().includes(q)) return false;
    return true;
  });

  updateActiveFilterTags();

  updateTeacherConvNotice();

  // Metrics
  const total = activeFilteredRows.length;
  const uniq = new Set(activeFilteredRows.map(r => r.reg)).size;
  const avg = total ? Math.round(activeFilteredRows.reduce((s, r) => s + getRowEffectivePct(r), 0) / total) : 0;
  const highest = total ? Math.max(...activeFilteredRows.map(r => getRowEffectivePct(r))) : 0;
  const lowest = total ? Math.min(...activeFilteredRows.map(r => getRowEffectivePct(r))) : 0;

  // ── Compute Student Rewrite & Analysis for Authorized Teacher Scope ──
  const studentMap = new Map();
  activeFilteredRows.forEach(r => {
    const rawScore = parseFloat(r.score) || 0;
    const dispScore = applyTeacherScoreConversion(rawScore, r.term);
    const convPct = applyTeacherPctConversion(rawScore, r.term);
    const pctVal = convPct !== null ? convPct : (r.pct || 0);

    const sKey = (r.reg && r.reg.trim()) ? r.reg.trim().toLowerCase() : (r.student || "").trim().toLowerCase();
    if (!studentMap.has(sKey)) {
      studentMap.set(sKey, {
        id: "tstud_" + Math.abs(sKey.split("").reduce((a, b) => { a = ((a << 5) - a) + b.charCodeAt(0); return a & a; }, 0)).toString(36),
        name: (r.student || "").toUpperCase(),
        reg: r.reg || "",
        class: r.class || "",
        arm: r.arm || "",
        term: r.term || currentTerm || "",
        scores: []
      });
    }
    studentMap.get(sKey).scores.push({
      subject: r.subject,
      score: dispScore,
      rawScore: rawScore,
      pct: pctVal,
      term: r.term || currentTerm || "",
      date: r.date
    });
  });

  teacherRewriteStudents = [];
  teacherRetakeStudents = [];
  teacherStudentByIdMap = new Map();

  studentMap.forEach(s => {
    const sum = s.scores.reduce((acc, sc) => acc + sc.pct, 0);
    s.avgScore = s.scores.length ? Math.round(sum / s.scores.length) : 0;
    s.failedSubjects = s.scores.filter(sc => sc.pct < 50);
    s.rewriteSubjects = s.scores.filter(sc => sc.pct <= teacherRewriteCutoffPct && !getTeacherRetakeInfo(sc.date).isRetake);
    s.retakeSubjects = s.scores.filter(sc => getTeacherRetakeInfo(sc.date).isRetake);

    if (s.rewriteSubjects.length > 0) {
      teacherRewriteStudents.push(s);
    }
    if (s.retakeSubjects.length > 0) {
      teacherRetakeStudents.push(s);
    }
    teacherStudentByIdMap.set(s.id, s);
  });

  // Sort rewrite students by count of rewrite subjects descending, then lowest average
  teacherRewriteStudents.sort((a, b) => {
    if (b.rewriteSubjects.length !== a.rewriteSubjects.length) {
      return b.rewriteSubjects.length - a.rewriteSubjects.length;
    }
    return a.avgScore - b.avgScore;
  });

  // Sort retake students by number of retaken papers descending, then student name
  teacherRetakeStudents.sort((a, b) => {
    if (b.retakeSubjects.length !== a.retakeSubjects.length) {
      return b.retakeSubjects.length - a.retakeSubjects.length;
    }
    return (a.name || "").localeCompare(b.name || "");
  });

  $("st-total").textContent = total.toLocaleString();
  $("st-students").textContent = uniq.toLocaleString();
  $("st-avg").textContent = avg + "%";
  $("st-highest").textContent = highest + "%";
  $("st-lowest").textContent = lowest + "%";
  if ($("st-rewrite-count")) $("st-rewrite-count").textContent = teacherRewriteStudents.length.toLocaleString();
  if ($("st-retake-count")) $("st-retake-count").textContent = teacherRetakeStudents.length.toLocaleString();
  if ($("badgeTeacherAllCount")) $("badgeTeacherAllCount").textContent = total.toLocaleString();
  if ($("badgeTeacherRewriteCount")) $("badgeTeacherRewriteCount").textContent = teacherRewriteStudents.length.toLocaleString();
  if ($("badgeTeacherRetakeCount")) $("badgeTeacherRetakeCount").textContent = teacherRetakeStudents.length.toLocaleString();
  if ($("tBadgeRewriteNav")) $("tBadgeRewriteNav").textContent = teacherRewriteStudents.length.toLocaleString();

  updateTeacherViewTabs();

  // Update Score Distribution Chart
  updateChart(activeFilteredRows);

  updateSortIndicators();
  renderTableOnly();
}

// ── Chart Update (Minimal, Flat, Single-Colour) ──
function updateChart(rows) {
  const total = rows.length;
  $("chartTotalLabel").textContent = total ? `${total.toLocaleString()} records analyzed` : "No records";

  if (!total) {
    ["fail", "50", "60", "70", "80"].forEach(k => {
      $("bar-" + k).style.width = "0%";
      $("lbl-" + k).textContent = "0 (0%)";
    });
    return;
  }

  const fail = rows.filter(r => getRowEffectivePct(r) < 50).length;
  const p50 = rows.filter(r => getRowEffectivePct(r) >= 50 && getRowEffectivePct(r) < 60).length;
  const p60 = rows.filter(r => getRowEffectivePct(r) >= 60 && getRowEffectivePct(r) < 70).length;
  const p70 = rows.filter(r => getRowEffectivePct(r) >= 70 && getRowEffectivePct(r) < 80).length;
  const p80 = rows.filter(r => getRowEffectivePct(r) >= 80).length;

  const setB = (k, count) => {
    const pct = Math.round((count / total) * 100);
    $("bar-" + k).style.width = pct + "%";
    $("lbl-" + k).textContent = `${count.toLocaleString()} (${pct}%)`;
  };

  setB("fail", fail);
  setB("50", p50);
  setB("60", p60);
  setB("70", p70);
  setB("80", p80);
}

function buildTeacherGroupedBadgeHtml(s, subItem, isRetakeMode) {
  const maxMark = getTeacherSubjectMaxMark(subItem, subItem.term || s.term || currentTerm);
  const scoreDisplay = (subItem.score !== undefined && subItem.score !== null)
    ? (maxMark ? `${subItem.score} of ${maxMark}` : `${subItem.score}`)
    : (maxMark ? `${subItem.pct} of ${maxMark}` : `${subItem.pct}`);

  const rewriteBadgeScore = (subItem.score !== undefined && subItem.score !== null)
    ? (maxMark ? `${subItem.score}/${maxMark}` : `${subItem.score}`)
    : (maxMark ? `${subItem.pct}/${maxMark}` : `${subItem.pct}`);

  if (!isRetakeMode) {
    return `
      <span onclick="event.stopPropagation(); window.toggleTeacherStudentDrawer('${s.id}', '${esc(subItem.subject)}');"
        title="Click to reveal exact marks for ${esc(subItem.subject)}"
        style="cursor:pointer; display:inline-flex; align-items:center; gap:5px; margin:2px 4px 2px 0; padding:4px 9px; border-radius:4px; background:rgba(245,158,11,0.18); color:#d97706; font-size:11px; font-weight:700; border:1px solid rgba(245,158,11,0.45); transition:transform 0.15s, background 0.15s;">
        <span>${esc(subItem.subject)}</span>
        <strong style="background:rgba(245,158,11,0.3); padding:1px 6px; border-radius:3px; color:#b45309;">${rewriteBadgeScore}</strong>
      </span>
    `;
  }

  const conv = getTeacherConversionForTerm(subItem.term || s.term || currentTerm);
  const origMax = (conv && conv.originalMax) ? conv.originalMax : maxMark;
  const rtPayload = {
    student: s.name,
    subject: subItem.subject,
    term: subItem.term || s.term || currentTerm || "",
    score: subItem.score,
    rawScore: subItem.rawScore !== undefined ? subItem.rawScore : subItem.score,
    scaledScore: subItem.score,
    origMax,
    targetMax: maxMark,
    pct: subItem.pct,
    date: subItem.date
  };
  const modalId = (window.dbClient && typeof window.dbClient.registerRetakeModalEntry === "function")
    ? window.dbClient.registerRetakeModalEntry(rtPayload)
    : null;
  const clickHandler = modalId
    ? `event.stopPropagation(); if(window.dbClient && window.dbClient.showRetakeDetailsModal) window.dbClient.showRetakeDetailsModal(${modalId});`
    : `event.stopPropagation(); window.toggleTeacherStudentDrawer('${s.id}', '${esc(subItem.subject)}');`;
  const rtInfo = getTeacherRetakeInfo(subItem.date);
  let prevTag = "";
  if (window.dbClient && typeof window.dbClient.parseRetakeAttemptEntries === "function" && rtInfo.retakeNote) {
    const entries = window.dbClient.parseRetakeAttemptEntries(rtInfo.retakeNote, origMax, maxMark);
    if (entries.length && entries[0].rawScore !== null) {
      const otherDisp = (origMax && maxMark && origMax !== maxMark && entries[0].scaledScore !== null)
        ? `${entries[0].scaledScore}/${maxMark}`
        : `${entries[0].rawScore}${origMax ? "/" + origMax : ""}`;
      const lbl = entries[0].kind === "retake" ? "2nd" : "was";
      prevTag = ` · ${lbl}: ${otherDisp}${entries[0].pct !== null ? ` (${entries[0].pct}%)` : ""}`;
    }
  }

  return `
    <span onclick="${clickHandler}"
      title="Click for full retake vs previous attempt comparison"
      style="cursor:pointer; display:inline-flex; align-items:center; gap:5px; margin:2px 4px 2px 0; padding:4px 9px; border-radius:4px; background:rgba(99,102,241,0.16); color:#a5b4fc; font-size:11px; font-weight:700; border:1px solid rgba(99,102,241,0.42); transition:transform 0.15s, background 0.15s;">
      <span>&#8635; ${esc(subItem.subject)}</span>
      <strong style="background:rgba(16,185,129,0.22); padding:1px 6px; border-radius:3px; color:#34d399;">${scoreDisplay} (${subItem.pct}%)</strong>
      ${prevTag ? `<span style="font-size:10.5px;color:var(--text-muted,#94a3b8);font-weight:600;">${esc(prevTag)}</span>` : ""}
    </span>
  `;
}

function exportTeacherRetakeCSV() {
  if (!teacherRetakeStudents || !teacherRetakeStudents.length) {
    showToast({
      type: "info",
      title: "No Retake Records",
      message: "No retake records match your current filters."
    });
    return;
  }
  const activeTerm = currentTerm || (teacherRetakeStudents[0] && teacherRetakeStudents[0].term) || "All_Terms";
  const headers = ["#", "Student Name", "Reg Number", "Class", "Arm", "Subject", "Kept Score", "Percentage", "Attempt Comparison", "Date", "Term"];
  const rows = [headers.map(h => `"${h}"`).join(",")];
  let idx = 1;
  teacherRetakeStudents.forEach(s => {
    (s.retakeSubjects || []).forEach(sc => {
      const rtInfo = getTeacherRetakeInfo(sc.date);
      const maxMark = getTeacherSubjectMaxMark(sc, sc.term || s.term || currentTerm);
      const conv = getTeacherConversionForTerm(sc.term || s.term || currentTerm);
      const origMax = (conv && conv.originalMax) ? conv.originalMax : maxMark;
      let noteText = rtInfo.retakeNote || "Retake recorded";
      if (window.dbClient && typeof window.dbClient.parseRetakeAttemptEntries === "function" && rtInfo.retakeNote) {
        const entries = window.dbClient.parseRetakeAttemptEntries(rtInfo.retakeNote, origMax, maxMark);
        if (entries.length && entries[0].rawScore !== null && origMax && maxMark && origMax !== maxMark) {
          noteText = `${entries[0].kind === "retake" ? "2nd attempt" : "Prev attempt"}: ${entries[0].scaledScore} of ${maxMark} (raw ${entries[0].rawScore} of ${origMax}, ${entries[0].pct}%) ${entries[0].dateLabel ? "on " + entries[0].dateLabel : ""}`.trim();
        }
      }
      rows.push([
        idx++,
        s.name || "",
        s.reg || "",
        s.class || "",
        s.arm || "",
        sc.subject || "",
        maxMark ? `${sc.score} of ${maxMark}` : sc.score,
        `${sc.pct}%`,
        noteText,
        rtInfo.baseDate || "",
        sc.term || s.term || activeTerm
      ].map(v => `"${String(v).replace(/"/g, '""')}"`).join(","));
    });
  });
  const blob = new Blob([rows.join("\r\n")], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `Retake_Results_${String(activeTerm).replace(/[^a-zA-Z0-9]/g, "_")}_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
}

// ── Render Table & Pagination ──
function renderTableOnly() {
  const isRewrite = (teacherActiveViewTab === "rewrite");
  const isRetake = (teacherActiveViewTab === "retake");
  const thead = $("teacherTableHead");
  const q = $q.value.toLowerCase().trim();

  if (isRewrite || isRetake) {
    if ($("paginationBar")) $("paginationBar").style.display = "none";

    if (thead) {
      const subjectColHdr = isRetake
        ? "RETAKEN SUBJECTS (KEPT SCORE · PREVIOUS / OTHER ATTEMPT)"
        : "MANDATORY REWRITE SUBJECTS (WITH EXACT MARKS)";
      thead.innerHTML = `
        <tr>
          <th style="width:36px;">#</th>
          <th>STUDENT NAME</th>
          <th>REG NUMBER</th>
          <th>CLASS &amp; ARM</th>
          <th>${subjectColHdr}</th>
          <th style="text-align:center;">AVG SCORE</th>
        </tr>
      `;
    }

    const sourceList = isRetake ? teacherRetakeStudents : teacherRewriteStudents;
    const getTargetSubjects = (s) => isRetake ? (s.retakeSubjects || []) : (s.rewriteSubjects || []);
    const filteredGroup = sourceList.filter(s => {
      if (!q) return true;
      return s.name.toLowerCase().includes(q) ||
        s.reg.toLowerCase().includes(q) ||
        s.class.toLowerCase().includes(q) ||
        s.arm.toLowerCase().includes(q) ||
        getTargetSubjects(s).some(sub => sub.subject.toLowerCase().includes(q));
    });

    $("rowcount").textContent = isRetake
      ? ` · ${filteredGroup.length.toLocaleString()} student${filteredGroup.length !== 1 ? "s" : ""} with retakes`
      : ` · ${filteredGroup.length.toLocaleString()} student${filteredGroup.length !== 1 ? "s" : ""} needing rewrite`;

    if (!filteredGroup.length) {
      const emptyTxt = isRetake
        ? "No retake records found under the current subject, class, or search filters."
        : `No students currently require rewrite under the selected cutoff (&le;${teacherRewriteCutoffPct}%).`;
      $tb.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:28px;color:var(--text-muted);font-size:13px;">${emptyTxt}</td></tr>`;
      $empty.style.display = "none";
      return;
    }

    $empty.style.display = "none";
    const frag = document.createDocumentFragment();

    filteredGroup.forEach((s, idx) => {
      const targetSubs = getTargetSubjects(s);
      const subjectBadges = targetSubs.map(subItem => buildTeacherGroupedBadgeHtml(s, subItem, isRetake)).join("");
      const avgColor = s.avgScore >= 50 ? "#10b981" : "#ef4444";

      const tr = document.createElement("tr");
      tr.className = "dash-student-row";
      tr.style.cursor = "pointer";
      tr.style.borderBottom = "1px solid var(--border-subtle)";
      tr.title = "Click to reveal all assessment scores";
      tr.onclick = () => window.toggleTeacherStudentDrawer(s.id);
      tr.innerHTML = `
        <td data-label="#" style="padding:10px 8px;font-weight:700;color:var(--text-subtle);">${idx + 1}</td>
        <td data-label="Student Name" style="padding:10px 8px;font-weight:600;color:var(--text);">${esc(s.name)}</td>
        <td data-label="Reg Number" style="padding:10px 8px;font-family:monospace;font-size:12px;color:var(--text-muted);">${esc(s.reg || "-")}</td>
        <td data-label="Class &amp; Arm" style="padding:10px 8px;">${esc(s.class)} · ${esc(s.arm)}</td>
        <td data-label="${isRetake ? "Retaken Subjects" : "Mandatory Rewrite Subjects"}" style="padding:10px 8px;">${subjectBadges}</td>
        <td data-label="Avg Score" style="padding:10px 8px;text-align:center;font-weight:700;color:${avgColor};">${s.avgScore}%</td>
      `;
      frag.appendChild(tr);

      const drawerTitle = isRetake
        ? `Retake &amp; Assessment Breakdown: ${esc(s.name)}`
        : `Examination Rewrite Breakdown: ${esc(s.name)}`;
      const drawerChipHtml = isRetake
        ? `<span style="font-size:11px; padding:3px 8px; border-radius:4px; background:rgba(99,102,241,0.16); color:#818cf8; font-weight:700;">${targetSubs.length} Retake Paper(s) Recorded</span>
           <button type="button" onclick="event.stopPropagation(); window.openTeacherStudentScoreModal('${s.id}');" style="font-size:11px;padding:3px 9px;border-radius:4px;border:1px solid var(--border);background:var(--surface);color:var(--text);font-weight:600;cursor:pointer;">View Scorecard</button>`
        : `<span style="font-size:11px; padding:3px 8px; border-radius:4px; background:rgba(245,158,11,0.15); color:#d97706; font-weight:700;">${s.rewriteSubjects.length} Paper(s) Scheduled for Rewrite (&le;${teacherRewriteCutoffPct}%)</span>`;

      const drawerTr = document.createElement("tr");
      drawerTr.id = `t-drawer-${s.id}`;
      drawerTr.className = "dash-student-drawer";
      drawerTr.style.display = "none";
      drawerTr.style.background = "var(--surface-alt)";
      drawerTr.innerHTML = `
        <td colspan="6" style="padding:14px 18px; border-bottom:2px solid var(--border);">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px; padding-bottom:8px; border-bottom:1px solid var(--border);">
            <div>
              <span style="font-weight:700; font-size:13px; color:var(--text); display:inline-flex; align-items:center; gap:6px;">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                ${drawerTitle}
              </span>
              <span style="font-size:12px; color:var(--text-muted); margin-left:6px;">(${esc(s.class)} · ${esc(s.arm)} · Reg: ${esc(s.reg || "N/A")})</span>
            </div>
            <div style="display:flex; align-items:center; gap:8px;">
              ${drawerChipHtml}
            </div>
          </div>

          <div class="dash-drawer-grid" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:8px;">
            ${s.scores.map(sc => {
        const isPass = sc.pct >= 50;
        const rtInfo = getTeacherRetakeInfo(sc.date);
        const isRw = !rtInfo.isRetake && sc.pct <= teacherRewriteCutoffPct;
        const cardId = `t-card-${s.id}-${(sc.subject || '').replace(/[^a-zA-Z0-9]/g, '_')}`;
        const borderColor = isRw ? '#f59e0b' : (isPass ? (rtInfo.isRetake ? 'rgba(99,102,241,0.45)' : 'var(--border)') : (rtInfo.isRetake ? 'rgba(99,102,241,0.45)' : 'rgba(239,68,68,0.4)'));
        const borderLeftColor = isRw ? '#f59e0b' : (rtInfo.isRetake ? '#6366f1' : (isPass ? '#10b981' : '#ef4444'));
        const badgeText = isRw ? 'REWRITE REQUIRED' : (rtInfo.isRetake ? (isPass ? 'RETAKEN · PASS' : 'RETAKEN') : (isPass ? 'PASS' : 'FAIL'));
        const badgeBg = isRw ? 'rgba(245,158,11,0.2)' : (rtInfo.isRetake ? 'rgba(99,102,241,0.18)' : (isPass ? 'rgba(16,185,129,0.12)' : 'rgba(239,68,68,0.15)'));
        const badgeColor = isRw ? '#d97706' : (rtInfo.isRetake ? '#818cf8' : (isPass ? '#10b981' : '#ef4444'));

        const maxMark = getTeacherSubjectMaxMark(sc, sc.term || s.term || currentTerm);
        const conv = getTeacherConversionForTerm(sc.term || s.term || currentTerm);
        const origMax = (conv && conv.originalMax) ? conv.originalMax : maxMark;
        const exactScoreDisplay = sc.score !== undefined ? (maxMark ? `${sc.score}/${maxMark}` : sc.score) : (maxMark ? `${sc.pct}/${maxMark}` : sc.pct);
        const rtPayload = rtInfo.isRetake ? {
          student: s.name,
          subject: sc.subject,
          term: sc.term || s.term || currentTerm || "",
          score: sc.score,
          rawScore: sc.rawScore !== undefined ? sc.rawScore : sc.score,
          scaledScore: sc.score,
          origMax,
          targetMax: maxMark,
          pct: sc.pct,
          date: sc.date
        } : null;

        return `
                <div id="${cardId}" style="padding:10px 12px; background:var(--surface); border:1px solid ${borderColor}; border-left:4px solid ${borderLeftColor}; border-radius:var(--radius); transition:all 0.25s ease;">
                  <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:6px;">
                    <span style="font-weight:600; font-size:12px; color:var(--text); line-height:1.3;">${esc(sc.subject)}${getTeacherRetakeBadgeHtml(sc.date, rtPayload)}</span>
                    <span style="font-size:10px; font-weight:700; padding:1px 5px; border-radius:3px; background:${badgeBg}; color:${badgeColor}; white-space:nowrap;">
                      ${badgeText}
                    </span>
                  </div>
                  <div style="display:flex; justify-content:space-between; align-items:baseline; margin-top:6px;">
                    <span style="font-size:11px; color:var(--text-muted);">Exact Score: ${wrapHighlightedTeacherRetakeScore(`<strong style="color:var(--text); font-size:13px;">${esc(exactScoreDisplay)}</strong>`, sc.date, rtPayload)}</span>
                    <span style="font-size:13px; font-weight:700; color:${isPass ? '#10b981' : badgeColor};">${sc.pct}%</span>
                  </div>
                  <div style="height:4px; width:100%; background:var(--surface-alt); border-radius:2px; overflow:hidden; margin-top:5px;">
                    <div style="width:${Math.min(100, Math.max(0, sc.pct))}%; height:100%; background:${borderLeftColor};"></div>
                  </div>
                </div>
              `;
      }).join('')}
          </div>
        </td>
      `;
      frag.appendChild(drawerTr);
    });

    $tb.innerHTML = "";
    $tb.appendChild(frag);
    return;
  }

  // ── "All" View Mode (Original Standard Table) ──
  if (thead) {
    thead.innerHTML = `
      <tr>
        <th class="sortable" data-sort="index">#<span class="sort-indicator" id="si-index"></span></th>
        <th class="sortable" data-sort="student">STUDENT NAME<span class="sort-indicator" id="si-student"></span></th>
        <th class="sortable" data-sort="reg">REG NUMBER<span class="sort-indicator" id="si-reg"></span></th>
        <th class="sortable" data-sort="subject">SUBJECT<span class="sort-indicator" id="si-subject"></span></th>
        <th class="sortable" data-sort="class">CLASS<span class="sort-indicator" id="si-class"></span></th>
        <th class="sortable" data-sort="arm">ARM<span class="sort-indicator" id="si-arm"></span></th>
        <th class="sortable numeric" data-sort="score">SCORE<span class="sort-indicator" id="si-score"></span></th>
        <th class="sortable numeric" data-sort="pct">PERCENTAGE<span class="sort-indicator" id="si-pct"></span></th>
        <th class="sortable" data-sort="status">STATUS<span class="sort-indicator" id="si-status"></span></th>
        <th class="sortable" data-sort="date">DATE &amp; TIME<span class="sort-indicator" id="si-date"></span></th>
      </tr>
    `;
    updateSortIndicators();
  }

  const sorted = getSortedRows();
  const total = sorted.length;
  $("rowcount").textContent = ` · ${total.toLocaleString()} record${total !== 1 ? "s" : ""}`;

  if (!total) {
    $tb.innerHTML = "";
    $empty.style.display = "block";
    if ($("paginationBar")) $("paginationBar").style.display = "none";
    return;
  }
  $empty.style.display = "none";
  if ($("paginationBar")) $("paginationBar").style.display = "flex";

  const totalPages = Math.ceil(total / PAGE_SIZE) || 1;
  if (currentPage > totalPages) currentPage = totalPages;
  if (currentPage < 1) currentPage = 1;

  const startIdx = (currentPage - 1) * PAGE_SIZE;
  const endIdx = Math.min(startIdx + PAGE_SIZE, total);
  const pageRows = sorted.slice(startIdx, endIdx);

  $("paginationInfo").textContent = `Showing ${(startIdx + 1).toLocaleString()}–${endIdx.toLocaleString()} of ${total.toLocaleString()} records`;
  $("pageIndicator").textContent = `Page ${currentPage} of ${totalPages}`;
  $prevPageBtn.disabled = currentPage <= 1;
  $nextPageBtn.disabled = currentPage >= totalPages;

  const frag = document.createDocumentFragment();

  pageRows.forEach((r, idx) => {
    const globalIdx = startIdx + idx + 1;
    const rawScore = parseFloat(r.score) || 0;
    const dispScore = applyTeacherScoreConversion(rawScore, r.term);
    const convPct = applyTeacherPctConversion(rawScore, r.term);
    const pctVal = convPct !== null ? convPct : (r.pct || 0);

    // Status: Good >= 70%, Average 50-69%, Fail < 50%
    let statusClass = "status-good";
    let statusLabel = "Pass";
    if (pctVal < 50) {
      statusClass = "status-fail";
      statusLabel = "Fail";
    } else if (pctVal < 70) {
      statusClass = "status-avg";
      statusLabel = "Pass";
    }

    const rtInfo = getTeacherRetakeInfo(r.date);
    const conv = getTeacherConversionForTerm(r.term);
    const maxMark = getTeacherSubjectMaxMark(r, r.term);
    const origMax = (conv && conv.originalMax) ? conv.originalMax : maxMark;
    const rtPayload = rtInfo.isRetake ? {
      student: (r.student || "").toUpperCase(),
      subject: r.subject,
      term: r.term,
      score: dispScore,
      rawScore,
      scaledScore: dispScore,
      origMax,
      targetMax: (conv && conv.targetMax) ? conv.targetMax : maxMark,
      pct: pctVal,
      date: r.date
    } : null;
    const scoreDisplayCore = (dispScore !== rawScore)
      ? `${dispScore} <span style="font-size:10px;color:var(--text-muted,#8892b0)">(raw:${rawScore})</span>`
      : esc(r.score);
    const highlightedScore = wrapHighlightedTeacherRetakeScore(scoreDisplayCore, r.date, rtPayload);

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td data-label="#" class="muted-cell">${globalIdx}</td>
      <td data-label="Student Name" class="student-cell">${esc((r.student || "").toUpperCase())}</td>
      <td data-label="Reg Number" class="muted-cell">${esc(r.reg)}</td>
      <td data-label="Subject">${esc(r.subject)}</td>
      <td data-label="Class">${esc(r.class)}</td>
      <td data-label="Arm">${esc(r.arm)}</td>
      <td data-label="Score" class="numeric">${highlightedScore}${getTeacherRetakeBadgeHtml(r.date, rtPayload)}</td>
      <td data-label="Percentage" class="numeric">${pctVal}%</td>
      <td data-label="Status"><span class="status-text ${statusClass}">${statusLabel}</span></td>
      <td data-label="Date &amp; Time" class="muted-cell">${esc(rtInfo.baseDate)}</td>
    `;
    frag.appendChild(tr);
  });

  $tb.innerHTML = "";
  $tb.appendChild(frag);
}

// ── Teacher Student Drawer & Resit Slip Modal Handlers ──
window.toggleTeacherStudentDrawer = function (studentId, highlightSubject) {
  const drawer = $(`t-drawer-${studentId}`);
  const chevron = $(`t-chevron-${studentId}`);
  if (!drawer) return;

  const isClosed = (drawer.style.display === "none");
  if (isClosed) {
    drawer.style.display = "table-row";
    if (chevron) chevron.style.transform = "rotate(180deg)";
  } else if (!highlightSubject) {
    drawer.style.display = "none";
    if (chevron) chevron.style.transform = "rotate(0deg)";
    return;
  }

  if (highlightSubject) {
    const slug = highlightSubject.replace(/[^a-zA-Z0-9]/g, '_');
    const card = document.getElementById(`t-card-${studentId}-${slug}`);
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      card.style.outline = "2px solid #ef4444";
      card.style.boxShadow = "0 0 12px rgba(239,68,68,0.6)";
      card.style.transform = "scale(1.02)";
      setTimeout(() => {
        card.style.outline = "";
        card.style.boxShadow = "";
        card.style.transform = "";
      }, 2500);
    }
  }
};

window.openTeacherStudentScoreModal = function (studentId, isResit = false) {
  const s = teacherStudentByIdMap.get(studentId);
  if (!s) return;

  const schoolHdr = $("teacherModalSchoolHeader");
  const docTitle = $("teacherModalDocTitle");
  const resitNotice = $("teacherModalResitNotice");
  const sigBlock = $("teacherModalPrintSignatures");
  const issueDate = $("teacherModalIssueDate");
  const modalPrintBtn = $("teacherStudentModalPrintBtn");

  if (issueDate) issueDate.textContent = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

  if (isResit) {
    if ($("teacherStudentModalName")) $("teacherStudentModalName").textContent = `Examination Resit Authorization: ${s.name}`;
    if (docTitle) docTitle.textContent = "OFFICIAL EXAMINATION RESIT & REWRITE AUTHORIZATION SLIP";
    if (resitNotice) resitNotice.style.display = "block";
    if (sigBlock) sigBlock.style.display = "block";
    if (schoolHdr) schoolHdr.style.display = "block";
    if (modalPrintBtn) modalPrintBtn.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-1px;margin-right:5px;"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>Print Resit Authorization Slip`;
  } else {
    if ($("teacherStudentModalName")) $("teacherStudentModalName").textContent = `Student Academic Scorecard: ${s.name}`;
    if (docTitle) docTitle.textContent = "OFFICIAL STUDENT ACADEMIC RECORD";
    if (resitNotice) resitNotice.style.display = "none";
    if (sigBlock) sigBlock.style.display = "none";
    if (schoolHdr) schoolHdr.style.display = "block";
    if (modalPrintBtn) modalPrintBtn.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-1px;margin-right:5px;"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>Print Student Result Slip`;
  }

  if ($("teacherStudentModalMeta")) $("teacherStudentModalMeta").textContent = `${s.class} · ${s.arm} | Reg: ${s.reg || "N/A"} | Term: ${s.term || currentTerm || "All Terms"}`;
  if ($("teacherStudentModalAvg")) {
    $("teacherStudentModalAvg").textContent = `${s.avgScore}%`;
    $("teacherStudentModalAvg").style.color = s.avgScore >= 50 ? "#10b981" : "#ef4444";
  }

  if ($("teacherStudentModalTotalSubjects")) $("teacherStudentModalTotalSubjects").textContent = s.scores.length;
  if ($("teacherStudentModalPassed")) $("teacherStudentModalPassed").textContent = s.scores.length - s.failedSubjects.length;
  if ($("teacherStudentModalFailed")) $("teacherStudentModalFailed").textContent = s.failedSubjects.length;

  const tbody = $("teacherStudentModalTbody");
  if (tbody) {
    tbody.innerHTML = s.scores.map((sc, i) => {
      const isP = sc.pct >= 50;
      const rtInfo = getTeacherRetakeInfo(sc.date);
      const isRewrite = !rtInfo.isRetake && sc.pct <= teacherRewriteCutoffPct;
      let grade = "F";
      let remark = "Fail";
      if (sc.pct >= 75) { grade = "A"; remark = "Distinction"; }
      else if (sc.pct >= 60) { grade = "B"; remark = "Credit"; }
      else if (sc.pct >= 50) { grade = "C"; remark = "Pass"; }
      else if (rtInfo.isRetake) { grade = "F"; remark = "Retaken"; }
      else if (isRewrite) { grade = "F"; remark = "Mandatory Rewrite"; }

      const rowBg = (isResit && isRewrite) ? "background:rgba(245,158,11,0.08);" : "";

      const maxMark = getTeacherSubjectMaxMark(sc, sc.term || s.term || currentTerm);
      const conv = getTeacherConversionForTerm(sc.term || s.term || currentTerm);
      const origMax = (conv && conv.originalMax) ? conv.originalMax : maxMark;
      const modalScoreCore = sc.score !== undefined ? (maxMark ? `${esc(sc.score)} of ${maxMark}` : esc(sc.score)) : "-";
      const modalRawSub = (origMax && maxMark && maxMark !== origMax && sc.rawScore !== undefined)
        ? `<div style="font-size:10px;color:var(--text-muted);font-weight:normal;">(raw: ${esc(sc.rawScore)} of ${origMax})</div>`
        : "";
      const rtPayload = rtInfo.isRetake ? {
        student: s.name,
        subject: sc.subject,
        term: sc.term || s.term || currentTerm || "",
        score: sc.score,
        rawScore: sc.rawScore !== undefined ? sc.rawScore : sc.score,
        scaledScore: sc.score,
        origMax,
        targetMax: maxMark,
        pct: sc.pct,
        date: sc.date
      } : null;
      const modalScoreCell = wrapHighlightedTeacherRetakeScore(`${modalScoreCore}${modalRawSub}`, sc.date, rtPayload);

      return `
        <tr style="border-bottom:1px solid var(--border-subtle); ${rowBg}">
          <td style="padding:10px 8px;font-weight:600;color:var(--text-subtle);">${i + 1}</td>
          <td style="padding:10px 8px;font-weight:600;color:var(--text);">
            ${esc(sc.subject)}
            ${isRewrite ? `<span style="font-size:10px;padding:2px 6px;margin-left:6px;border-radius:3px;background:#f59e0b;color:#fff;font-weight:700;letter-spacing:0.02em;">REWRITE</span>` : ""}
            ${getTeacherRetakeBadgeHtml(sc.date, rtPayload)}
          </td>
          <td style="padding:10px 8px;text-align:center;font-weight:600;">
            ${modalScoreCell}
          </td>
          <td style="padding:10px 8px;text-align:center;font-weight:700;color:${isP ? '#10b981' : (isRewrite ? '#f59e0b' : '#ef4444')};">${sc.pct}%</td>
          <td style="padding:10px 8px;text-align:center;font-weight:700;">${grade}</td>
          <td style="padding:10px 8px;text-align:center;">
            <span style="padding:2px 8px;border-radius:4px;font-size:11px;font-weight:600;background:${isP ? 'rgba(16,185,129,0.12)' : (isRewrite ? 'rgba(245,158,11,0.15)' : 'rgba(239,68,68,0.12)')};color:${isP ? '#10b981' : (isRewrite ? '#f59e0b' : '#ef4444')};">
              ${remark}
            </span>
          </td>
        </tr>
      `;
    }).join("");
  }

  if ($("teacherStudentScoreModal")) $("teacherStudentScoreModal").classList.add("open");
};

window.openTeacherResitSlip = function (studentId) {
  window.openTeacherStudentScoreModal(studentId, true);
};

// Modal close handlers
function closeTeacherScoreModal() {
  if ($("teacherStudentScoreModal")) $("teacherStudentScoreModal").classList.remove("open");
}
if ($("teacherStudentModalCloseBtn")) $("teacherStudentModalCloseBtn").addEventListener("click", closeTeacherScoreModal);
if ($("teacherStudentModalCloseBottomBtn")) $("teacherStudentModalCloseBottomBtn").addEventListener("click", closeTeacherScoreModal);
if ($("teacherStudentScoreModal")) {
  $("teacherStudentScoreModal").addEventListener("click", (e) => {
    if (e.target === $("teacherStudentScoreModal")) closeTeacherScoreModal();
  });
}
if ($("teacherStudentModalPrintBtn")) {
  $("teacherStudentModalPrintBtn").addEventListener("click", () => {
    document.body.classList.add("printing-modal");
    window.print();
    setTimeout(() => {
      document.body.classList.remove("printing-modal");
    }, 1000);
  });
}

function exportTeacherRewriteCSV() {
  if (!teacherRewriteStudents || !teacherRewriteStudents.length) {
    showToast({
      type: "info",
      title: "No Rewrite Records",
      message: "No students currently require rewrite under the selected cutoff (≤" + teacherRewriteCutoffPct + "%)."
    });
    return;
  }

  const activeTerm = currentTerm || (teacherRewriteStudents[0] && teacherRewriteStudents[0].term) || "Current Academic Term";
  const conv = getTeacherConversionForTerm(activeTerm);
  const scalingDesc = conv ? `Scaled /${conv.targetMax} from /${conv.originalMax} (Multiplier: ×${(conv.targetMax / conv.originalMax).toFixed(2).replace(/\.00$/, "")})` : "Raw Scores (No scaling configured)";
  const now = new Date();
  const dateStr = now.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit" });
  const dateFile = now.toISOString().slice(0, 10);
  const termSlug = activeTerm.replace(/[^a-zA-Z0-9]/g, "_");

  let totalPapers = 0;
  teacherRewriteStudents.forEach(s => {
    totalPapers += (s.rewriteSubjects || []).length;
  });

  const rowsPdf = [];

  teacherRewriteStudents.forEach((s, idx) => {
    const sn = idx + 1;
    const rewriteList = s.rewriteSubjects || [];
    const paperCount = rewriteList.length;
    const paperCountLabel = `${paperCount} Paper${paperCount === 1 ? '' : 's'}`;

    // PDF Grouped Subject List (Clean responsive items)
    const pdfSubjectListHtml = rewriteList.map(rSub => {
      const maxMark = getTeacherSubjectMaxMark(rSub, s.term || activeTerm) || 20;
      const rawNum = parseTeacherRawScoreNum(rSub.score !== undefined ? rSub.score : rSub.pct);
      const scaledVal = conv ? applyTeacherScoreConversion(rawNum, activeTerm) : rawNum;
      const rawVal = !isNaN(rawNum) ? rawNum : scaledVal;
      const rawMax = conv ? conv.originalMax : maxMark;
      const hasConv = (rawMax !== maxMark || rawVal !== scaledVal);

      return `
        <div class="sub-item-row">
          <span class="sub-item-name">${esc(rSub.subject || "General")}</span>
          <span class="sub-item-metrics">
            <span class="mark-badge">${scaledVal} of ${maxMark}</span>
            ${hasConv ? `<span class="raw-label">(raw: ${rawVal} of ${rawMax})</span>` : ""}
          </span>
        </div>
      `;
    }).join("");

    const altClass = (sn % 2 === 0) ? "row-alt" : "";

    rowsPdf.push(`
      <tr class="${altClass}">
        <td class="cell-center" style="font-weight:700;color:#64748b;">${sn}</td>
        <td class="cell-left cell-bold" style="font-size:11.5px;color:#0f172a;">${esc(s.name || "")}</td>
        <td class="cell-center" style="font-family:Consolas,monospace;color:#475569;font-size:10.5px;">${esc(s.reg || "N/A")}</td>
        <td class="cell-center" style="font-weight:600;">${esc(formatClassAbbr(s.class) || s.class || "-")}</td>
        <td class="cell-center" style="font-weight:600;">${esc(formatArmAbbr(s.arm) || s.arm || "-")}</td>
        <td class="cell-center"><span class="paper-badge">${paperCountLabel}</span></td>
        <td class="cell-left" style="padding:6px 10px;">
          <div class="sub-group-container">
            ${pdfSubjectListHtml}
          </div>
        </td>
        <td class="cell-center"><span class="status-badge">MANDATORY REWRITE</span></td>
      </tr>
    `);
  });

  const docTitle = `Teacher_Resit_Report_${termSlug}_cutoff${teacherRewriteCutoffPct}pct_${dateFile}`;

  const pdfHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${docTitle}</title>
  <style>
    @page {
      size: A4 landscape;
      margin: 10mm 12mm 12mm 12mm;
    }
    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      color: #0f172a;
      background: #f8fafc;
      margin: 0;
      padding: 24px;
      font-size: 11px;
      line-height: 1.4;
    }
    @media print {
      body {
        background: #ffffff !important;
        padding: 0 !important;
      }
      .no-print {
        display: none !important;
      }
      .report-page-container {
        box-shadow: none !important;
        border: none !important;
        padding: 0 !important;
        margin: 0 !important;
        max-width: 100% !important;
      }
      thead {
        display: table-header-group !important;
      }
      tr {
        page-break-inside: avoid !important;
        page-break-after: auto !important;
      }
      .signature-section {
        page-break-inside: avoid !important;
      }
    }
    .no-print-toolbar {
      position: sticky;
      top: 0;
      z-index: 9999;
      background: #1e293b;
      color: #ffffff;
      padding: 12px 24px;
      margin: -24px -24px 24px -24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      box-shadow: 0 4px 14px rgba(0,0,0,0.2);
    }
    .btn-action {
      background: #2563eb;
      color: #ffffff;
      border: none;
      padding: 9px 18px;
      border-radius: 6px;
      font-weight: 700;
      font-size: 13px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      transition: background 0.15s, transform 0.1s;
    }
    .btn-action:hover {
      background: #1d4ed8;
      transform: translateY(-1px);
    }
    .btn-secondary {
      background: #334155;
      color: #f1f5f9;
      border: 1px solid #475569;
    }
    .btn-secondary:hover {
      background: #475569;
    }
    .report-page-container {
      max-width: 1180px;
      margin: 0 auto;
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 30px 36px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.06);
    }
    .header-banner {
      text-align: center;
      border-bottom: 2.5px solid #0f172a;
      padding-bottom: 14px;
      margin-bottom: 18px;
    }
    .school-name {
      font-size: 19px;
      font-weight: 800;
      letter-spacing: 0.8px;
      color: #0f172a;
      text-transform: uppercase;
      margin: 0 0 4px 0;
    }
    .report-heading {
      font-size: 14px;
      font-weight: 700;
      color: #b45309;
      margin: 0 0 4px 0;
      letter-spacing: 0.4px;
    }
    .report-sub {
      font-size: 11px;
      color: #64748b;
      margin: 0;
    }
    .meta-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      padding: 12px 16px;
      margin-bottom: 20px;
    }
    .meta-item {
      display: flex;
      flex-direction: column;
    }
    .meta-k {
      font-size: 9.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: #64748b;
      margin-bottom: 2px;
    }
    .meta-v {
      font-size: 12px;
      font-weight: 700;
      color: #0f172a;
    }
    .roster-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 10.5px;
      margin-bottom: 20px;
    }
    .roster-table th {
      background: #0f172a;
      color: #ffffff;
      font-weight: 700;
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 0.4px;
      padding: 9px 6px;
      border: 1px solid #334155;
      text-align: center;
    }
    .roster-table td {
      padding: 7px 6px;
      border: 1px solid #cbd5e1;
      vertical-align: middle;
    }
    .roster-table tbody tr.row-alt {
      background: #f8fafc;
    }
    .cell-center { text-align: center; }
    .cell-left { text-align: left; }
    .cell-bold { font-weight: 700; }
    .cell-fail { color: #dc2626; }
    .mark-badge {
      display: inline-block;
      padding: 2px 7px;
      border-radius: 4px;
      font-weight: 700;
      background: #fef3c7;
      color: #b45309;
      border: 1px solid #fde68a;
      white-space: nowrap;
    }
    .paper-badge {
      display: inline-block;
      padding: 3px 8px;
      border-radius: 4px;
      font-weight: 700;
      font-size: 10px;
      background: #fef3c7;
      color: #b45309;
      border: 1px solid #fde68a;
      white-space: nowrap;
    }
    .sub-group-container {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
    .sub-item-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 4px 8px;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 4px;
    }
    .sub-item-name {
      font-weight: 700;
      color: #1e293b;
      font-size: 11px;
    }
    .sub-item-metrics {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
    }
    .raw-label {
      font-size: 9.5px;
      color: #64748b;
      white-space: nowrap;
    }
    .pct-badge {
      display: inline-block;
      padding: 1px 5px;
      border-radius: 3px;
      font-weight: 800;
      font-size: 10px;
      background: #fee2e2;
      color: #dc2626;
      white-space: nowrap;
    }
    .status-badge {
      display: inline-block;
      padding: 2px 6px;
      border-radius: 4px;
      font-weight: 700;
      background: #fee2e2;
      color: #dc2626;
      border: 1px solid #fecaca;
      font-size: 9.5px;
      white-space: nowrap;
    }
    .compliance-box {
      background: #fffbeb;
      border: 1px solid #fef3c7;
      border-left: 4px solid #f59e0b;
      border-radius: 4px;
      padding: 9px 14px;
      font-size: 10.5px;
      color: #92400e;
      margin-bottom: 26px;
    }
    .signature-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 36px;
      margin-top: 36px;
      text-align: center;
    }
    .sig-line {
      border-top: 1.5px solid #0f172a;
      padding-top: 6px;
      font-size: 11px;
      font-weight: 700;
      color: #0f172a;
    }
    .sig-role {
      font-size: 9.5px;
      color: #64748b;
      margin-top: 2px;
    }
  </style>
</head>
<body>
  <div class="no-print no-print-toolbar">
    <div style="display:flex;align-items:center;gap:12px;">
      <span style="font-weight:800;font-size:15px;letter-spacing:0.3px;">📄 Honeyland Official PDF Generator</span>
      <span style="background:rgba(255,255,255,0.15);padding:4px 10px;border-radius:4px;font-size:11.5px;">
        💡 In Destination, choose <b>"Save as PDF"</b> to download your formatted document
      </span>
    </div>
    <div style="display:flex;align-items:center;gap:10px;">
      <button class="btn-action" onclick="window.print();">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
        Save as PDF / Print
      </button>
      <button class="btn-action btn-secondary" onclick="window.close();" style="padding:9px 14px;">✕ Close</button>
    </div>
  </div>

  <div class="report-page-container">
    <div class="header-banner">
      <div class="school-name">HONEYLAND ACADEMIC PORTAL — EXECUTIVE EXAMINATION SYSTEM</div>
      <div class="report-heading">OFFICIAL STUDENT EXAMINATION RESIT &amp; ACADEMIC INTERVENTION ROSTER</div>
      <div class="report-sub">Teacher Classroom Record for Remedial Instruction &amp; Re-examination</div>
    </div>

    <div class="meta-grid">
      <div class="meta-item">
        <span class="meta-k">Academic Term</span>
        <span class="meta-v">${esc(activeTerm)}</span>
      </div>
      <div class="meta-item">
        <span class="meta-k">Date Generated</span>
        <span class="meta-v">${esc(dateStr)}</span>
      </div>
      <div class="meta-item">
        <span class="meta-k">Resit Benchmark</span>
        <span class="meta-v">Score ≤ ${teacherRewriteCutoffPct}% (Mandatory Retake)</span>
      </div>
      <div class="meta-item">
        <span class="meta-k">Score Conversion</span>
        <span class="meta-v">${esc(scalingDesc)}</span>
      </div>
      <div class="meta-item">
        <span class="meta-k">Identified Students</span>
        <span class="meta-v">${teacherRewriteStudents.length} Students Flagged</span>
      </div>
      <div class="meta-item">
        <span class="meta-k">Total Resit Papers</span>
        <span class="meta-v">${totalPapers} Papers Scheduled</span>
      </div>
    </div>

    <table class="roster-table">
      <thead>
        <tr>
          <th style="width:38px;">S/N</th>
          <th style="width:240px;">Student Full Name</th>
          <th style="width:130px;">Registration No</th>
          <th style="width:80px;">Class</th>
          <th style="width:80px;">Arm</th>
          <th style="width:90px;">Papers</th>
          <th style="width:420px;">Subjects Scheduled for Resit (Exact Mark)</th>
          <th style="width:130px;">Academic Status</th>
        </tr>
      </thead>
      <tbody>
        ${rowsPdf.join("")}
      </tbody>
    </table>

    <div class="compliance-box">
      <b>Institutional Policy Directive:</b> Students recorded in this roster scored at or below the institutional resit threshold of <b>${teacherRewriteCutoffPct}%</b>. Teachers and subject coordinators are instructed to administer targeted remedial instruction prior to conducting the formal re-examination.
    </div>

    <div class="signature-section">
      <div class="signature-grid">
        <div>
          <div style="height:45px;"></div>
          <div class="sig-line">Class / Subject Teacher</div>
          <div class="sig-role">Date: ________________________</div>
        </div>
        <div>
          <div style="height:45px;"></div>
          <div class="sig-line">Vice Principal (Academics)</div>
          <div class="sig-role">Date: ________________________</div>
        </div>
        <div>
          <div style="height:45px;"></div>
          <div class="sig-line">Principal / Head of School</div>
          <div class="sig-role">Date: ________________________</div>
        </div>
      </div>
    </div>
  </div>

  <script>
    window.addEventListener('load', function() {
      setTimeout(function() {
        try { window.print(); } catch(e) {}
      }, 450);
    });
  <\\/script>
</body>
</html>`;

  const printWin = window.open("", "_blank");
  if (!printWin) {
    showToast({
      type: "warning",
      title: "Popup Blocked",
      message: "Please allow popups for this site to view and download the PDF report."
    });
    return;
  }

  printWin.document.open();
  printWin.document.write(pdfHtml);
  printWin.document.close();
  printWin.document.title = docTitle;
  printWin.focus();

  showToast({
    type: "success",
    title: "PDF Report Opened",
    message: `Generated official PDF report with ${teacherRewriteStudents.length} students. Choose 'Save as PDF' to save.`
  });
}

// ── Pagination Handlers ──
$prevPageBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    renderTableOnly();
  }
});

$nextPageBtn.addEventListener("click", () => {
  const totalPages = Math.ceil(activeFilteredRows.length / PAGE_SIZE) || 1;
  if (currentPage < totalPages) {
    currentPage++;
    renderTableOnly();
  }
});

[$fs, $fc, $fa].forEach(el => el.addEventListener("change", onFilterChange));
$q.addEventListener("input", onFilterChange);

// Helpers for Teacher CSV Abbreviation
function formatClassAbbr(className) {
  if (!className) return "";
  const c = String(className).trim();
  const m = c.match(/(?:Year|Yr|Grade)\s*(\d+)/i);
  if (m) return "Y" + m[1];
  if (/^Y\d+$/i.test(c)) return c.toUpperCase();
  return c;
}

function formatArmAbbr(armName) {
  if (!armName) return "";
  let a = String(armName).trim();
  if (/^Arm\s+/i.test(a)) a = a.replace(/^Arm\s+/i, "").trim();
  return a.charAt(0).toUpperCase();
}

// ── Export to CSV (Customized for Teachers) ──
// Excludes: Reg Number, Status, Percentage, Date, Term
// Abbreviates: Year 7 -> Y7, Holmes -> H
$("exportBtn").addEventListener("click", async () => {
  await syncTeacherScoreConversion(false);
  if (!activeFilteredRows.length) {
    showToast({
      type: "info",
      title: "No Records to Export",
      message: "No student records found under the current filter selection."
    });
    return;
  }
  const headers = ["Subject", "Class", "Arm", "Student", "Score"];
  const csvContent = [
    headers.join(","),
    ...activeFilteredRows.map(r => {
      const rawScore = parseFloat(r.score) || 0;
      const dispScore = applyTeacherScoreConversion(rawScore, r.term);
      const classAbbr = formatClassAbbr(r.class);
      const armAbbr = formatArmAbbr(r.arm);
      return [
        `"${(r.subject || "").replace(/"/g, '""')}"`,
        `"${classAbbr.replace(/"/g, '""')}"`,
        `"${armAbbr.replace(/"/g, '""')}"`,
        `"${(r.student || "").replace(/"/g, '""')}"`,
        `"${dispScore}"`
      ].join(",");
    })
  ].join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `results_${currentTerm || "export"}_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
});

// ── Teacher CBT Exam Upload Functions ──
function populateCbtClassArms(className) {
  // Arms are automatically all-inclusive for teacher exams; arms configuration is managed exclusively by Admin.
}

// ── School-Wide CBT Exam Defaults (Duration & Marks synchronized from Admin) ──
let teacherCbtDefaults = { duration: 30, marksPerQuestion: 0.4 };

async function loadTeacherCbtDefaults() {
  try {
    const cached = localStorage.getItem("cbt_exam_defaults");
    if (cached) {
      const parsed = JSON.parse(cached);
      if (parsed) {
        if (parsed.duration) teacherCbtDefaults.duration = Number(parsed.duration);
        if (parsed.marksPerQuestion !== undefined && parsed.marksPerQuestion !== null && !isNaN(Number(parsed.marksPerQuestion))) {
          teacherCbtDefaults.marksPerQuestion = Number(parsed.marksPerQuestion);
        }
        updateTeacherCbtDefaultsUI();
      }
    }
    if (window.dbClient && window.dbClient.getCbtExamDefaults) {
      const cloud = await window.dbClient.getCbtExamDefaults();
      if (cloud) {
        if (cloud.duration) teacherCbtDefaults.duration = Number(cloud.duration);
        if (cloud.marksPerQuestion !== undefined && cloud.marksPerQuestion !== null && !isNaN(Number(cloud.marksPerQuestion))) {
          teacherCbtDefaults.marksPerQuestion = Number(cloud.marksPerQuestion);
        }
        localStorage.setItem("cbt_exam_defaults", JSON.stringify(teacherCbtDefaults));
        updateTeacherCbtDefaultsUI();
      }
    }
  } catch (e) {
    console.warn("Could not load cbt_exam_defaults:", e);
  }
}

function updateTeacherCbtDefaultsUI() {
  const durDisp = $("tCbtDurationDisplay");
  const marksDisp = $("tCbtMarksDisplay");
  const durInput = $("tCbtDuration");
  const ptsInput = $("tCbtPoints");
  if (durDisp) durDisp.textContent = teacherCbtDefaults.duration;
  if (marksDisp) marksDisp.textContent = teacherCbtDefaults.marksPerQuestion;
  if (durInput) durInput.value = teacherCbtDefaults.duration;
  if (ptsInput) ptsInput.value = teacherCbtDefaults.marksPerQuestion;
}

// ── School-Wide Active Examination Term (Synchronized from Administration) ──
let activeCbtExamTerm = "MID TERM EXAMINATION";

function syncTeacherScoresToActiveTerm() {
  if (!teacher) return;
  if (!teacherManuallySelectedMyExamsTerm && $("tCbtMyExamsTermFilter") && typeof renderTeacherSubmissions === "function") {
    renderTeacherSubmissions();
  }
  if (teacherManuallySelectedTerm || !Array.isArray(allRows) || !allRows.length) return;
  const scoped = scopedRows();
  const terms = [...new Set(scoped.map(r => r.term).filter(Boolean))].sort();
  const hasMatch = findMatchingTeacherTerm(terms, activeCbtExamTerm);
  if (!hasMatch && activeCbtExamTerm) {
    currentTerm = activeCbtExamTerm;
    currentPage = 1;
    buildTermTabs();
    return;
  }
  if (hasMatch && currentTerm !== hasMatch) {
    currentTerm = hasMatch;
    currentPage = 1;
    updateTabs();
    buildFilters();
    render();
  }
}

async function loadActiveCbtTerm() {
  try {
    const cached = localStorage.getItem("cbt_active_term");
    if (cached) {
      activeCbtExamTerm = cached.toUpperCase();
      updateTeacherActiveTermUI();
      syncTeacherScoresToActiveTerm();
    }
    if (window.dbClient && window.dbClient.getActiveCbtTerm) {
      const cloudTerm = await window.dbClient.getActiveCbtTerm();
      if (cloudTerm) {
        activeCbtExamTerm = cloudTerm.toUpperCase();
        localStorage.setItem("cbt_active_term", activeCbtExamTerm);
        updateTeacherActiveTermUI();
        syncTeacherScoresToActiveTerm();
      }
    }
  } catch (e) {
    // Offline / fallback
  }
}

function updateTeacherActiveTermUI() {
  if ($("tCbtActiveTermBadge")) {
    $("tCbtActiveTermBadge").textContent = activeCbtExamTerm;
  }
  updateTeacherExamTitle();
}

function updateTeacherExamTitle() {
  const sSub = ($("tCbtSubject")?.value || "").trim().toUpperCase();
  const term = (activeCbtExamTerm || "MID TERM EXAMINATION").trim().toUpperCase();

  if (sSub && $("tCbtTitle")) {
    $("tCbtTitle").value = `${sSub} ${term}`.replace(/\s+/g, " ").trim();
  }
}

function initTeacherCbtForm() {
  if (!teacher) return;
  refreshTeacherCbtSubjects();

  // Only allow assigned subjects for teachers
  const assigned = (teacher && Array.isArray(teacher.subjects) && teacher.subjects.length > 0)
    ? teacher.subjects.filter(s => s && s.trim()).sort((a, b) => a.localeCompare(b))
    : [];

  let subjectHtml = "";
  if (assigned.length > 0) {
    subjectHtml = assigned.map(s => `<option value="${esc(s)}">${esc(s)}</option>`).join("");
  } else {
    // Fallback for Administrator or accounts without restricted subjects
    const allCatalogSubjects = Object.keys(CBT_CONFIG.subjects || {}).sort((a, b) => a.localeCompare(b));
    subjectHtml = allCatalogSubjects.map(s => `<option value="${esc(s)}">${esc(s)}</option>`).join("");
  }

  const refreshReviewIfLoaded = () => {
    if (Array.isArray(teacherParsedQuestions) && teacherParsedQuestions.length > 0 && $("tCbtReviewCard")?.style.display !== "none") {
      renderTeacherReviewQuestions();
    }
  };

  $("tCbtSubject").innerHTML = subjectHtml;
  $("tCbtSubject").onchange = () => {
    updateTeacherExamTitle();
    refreshReviewIfLoaded();
  };

  // Populate Classes
  const classes = (teacher.classes && teacher.classes.length) ? teacher.classes : ["Year 7", "Year 8", "Year 9", "Year 10", "Year 11", "Year 12"];
  $("tCbtClass").innerHTML = classes.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
  $("tCbtClass").onchange = () => {
    populateCbtClassArms($("tCbtClass").value);
    updateTeacherExamTitle();
    refreshReviewIfLoaded();
  };

  // Populate Cohort Arms for selected class
  populateCbtClassArms($("tCbtClass").value);

  // Auto-format Exam Title: [SUBJECT] [ADMIN_TERM] in ALL CAPS
  updateTeacherExamTitle();

  // Keep title in ALL CAPS if teacher manually types into the title box
  if ($("tCbtTitle")) {
    $("tCbtTitle").oninput = (e) => {
      e.target.value = e.target.value.toUpperCase();
      refreshReviewIfLoaded();
    };
  }

  // Default Launch Date to current local date
  const todayStr = new Date().toISOString().slice(0, 10);
  if ($("tCbtLaunchDate") && !$("tCbtLaunchDate").value) {
    $("tCbtLaunchDate").value = todayStr;
  }

  ["tCbtLaunchDate", "tCbtGateOpen", "tCbtGateClose"].forEach(id => {
    const el = $(id);
    if (el) el.onchange = refreshReviewIfLoaded;
  });

  // Initialize Planned Target Questions Controls & Validation Status
  if (typeof initTargetQuestionsControls === "function") {
    initTargetQuestionsControls();
    updateTargetStatusBadge();
  }
}

if ($("tCbtSelectAllArmsBtn")) {
  $("tCbtSelectAllArmsBtn").onclick = () => {
    const armsSelect = $("tCbtArmsSelect");
    if (!armsSelect) return;
    for (let i = 0; i < armsSelect.options.length; i++) {
      armsSelect.options[i].selected = true;
    }
  };
}
if ($("tCbtClearAllArmsBtn")) {
  $("tCbtClearAllArmsBtn").onclick = () => {
    const armsSelect = $("tCbtArmsSelect");
    if (!armsSelect) return;
    for (let i = 0; i < armsSelect.options.length; i++) {
      armsSelect.options[i].selected = false;
    }
  };
}

// Generate a clean, crisp PNG Base64 diagram of a cell with labeled organelles
function getSampleDiagramPng() {
  try {
    const canvas = document.createElement("canvas");
    canvas.width = 620;
    canvas.height = 300;
    const ctx = canvas.getContext("2d");
    if (!ctx) return "";

    // Background
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, 620, 300);

    // Border
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#cbd5e1";
    ctx.strokeRect(6, 6, 608, 288);

    // Header Banner
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(8, 8, 604, 34);
    ctx.fillStyle = "#0369a1";
    ctx.font = "bold 13px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("BIOLOGY DIAGRAM: CELLULAR RESPIRATION & ORGANELLES", 310, 30);

    // Cell Outline (Cytoplasm)
    ctx.beginPath();
    ctx.ellipse(310, 165, 250, 105, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#f0f9ff";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#0284c7";
    ctx.setLineDash([8, 6]);
    ctx.stroke();
    ctx.setLineDash([]); // reset dash

    // Organelle A: Nucleus
    ctx.beginPath();
    ctx.arc(190, 165, 46, 0, Math.PI * 2);
    ctx.fillStyle = "#fef9c3";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#ca8a04";
    ctx.stroke();
    ctx.fillStyle = "#854d0e";
    ctx.font = "bold 12px system-ui, sans-serif";
    ctx.fillText("A. Nucleus", 190, 162);
    ctx.font = "10px system-ui, sans-serif";
    ctx.fillText("(Genetic Material)", 190, 178);

    // Organelle B: Mitochondria (Target)
    ctx.beginPath();
    ctx.ellipse(430, 165, 55, 28, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#fee2e2";
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "#dc2626";
    ctx.stroke();

    // Mitochondrial cristae inner folds
    ctx.beginPath();
    ctx.moveTo(395, 165);
    ctx.quadraticCurveTo(415, 145, 430, 165);
    ctx.quadraticCurveTo(445, 185, 465, 165);
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#b91c1c";
    ctx.stroke();

    // Arrow pointing to Mitochondria
    ctx.beginPath();
    ctx.moveTo(430, 95);
    ctx.lineTo(430, 130);
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#dc2626";
    ctx.stroke();
    // Arrow head
    ctx.beginPath();
    ctx.moveTo(424, 126);
    ctx.lineTo(430, 136);
    ctx.lineTo(436, 126);
    ctx.fillStyle = "#dc2626";
    ctx.fill();

    ctx.fillStyle = "#dc2626";
    ctx.font = "bold 11px system-ui, sans-serif";
    ctx.fillText("Site of Respiration", 430, 88);

    ctx.fillStyle = "#991b1b";
    ctx.font = "bold 12px system-ui, sans-serif";
    ctx.fillText("B. Mitochondria", 430, 162);
    ctx.font = "10px system-ui, sans-serif";
    ctx.fillText("(Powerhouse / ATP)", 430, 178);

    // Organelle C: Ribosome
    ctx.beginPath();
    ctx.arc(310, 120, 8, 0, Math.PI * 2);
    ctx.fillStyle = "#a7f3d0";
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "#059669";
    ctx.stroke();
    ctx.fillStyle = "#047857";
    ctx.font = "bold 11px system-ui, sans-serif";
    ctx.fillText("C. Ribosome", 310, 106);

    // Organelle D: Endoplasmic Reticulum
    ctx.beginPath();
    ctx.ellipse(310, 220, 42, 14, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#ede9fe";
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "#7c3aed";
    ctx.stroke();
    ctx.fillStyle = "#5b21b6";
    ctx.font = "bold 11px system-ui, sans-serif";
    ctx.fillText("D. Endoplasmic Reticulum", 310, 224);

    return canvas.toDataURL("image/png");
  } catch (e) {
    return "";
  }
}

// Crisp Canvas-generated Mathematics Trigonometry Diagram (Right Triangle with θ, 3, 4, 5)
function getMathSampleDiagramPng() {
  try {
    const canvas = document.createElement("canvas");
    canvas.width = 440;
    canvas.height = 240;
    const ctx = canvas.getContext("2d");
    if (!ctx) return "";

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, 440, 240);
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, 438, 238);

    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 13px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Right-Angled Triangle Trigonometry", 220, 25);

    ctx.beginPath();
    ctx.moveTo(70, 190);
    ctx.lineTo(320, 190);
    ctx.lineTo(320, 60);
    ctx.closePath();
    ctx.fillStyle = "#f0fdf4";
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "#047857";
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(298, 190);
    ctx.lineTo(298, 168);
    ctx.lineTo(320, 168);
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = "#047857";
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(70, 190, 42, -0.48, 0, false);
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = "#d97706";
    ctx.stroke();

    ctx.fillStyle = "#b45309";
    ctx.font = "bold 16px system-ui, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("θ", 125, 182);

    ctx.fillStyle = "#b91c1c";
    ctx.font = "bold 12px system-ui, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("Opposite = 3", 332, 125);

    ctx.fillStyle = "#1d4ed8";
    ctx.font = "bold 12px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Adjacent = 4", 195, 212);

    ctx.fillStyle = "#047857";
    ctx.font = "bold 12px system-ui, sans-serif";
    ctx.save();
    ctx.translate(180, 115);
    ctx.rotate(Math.atan2(60 - 190, 320 - 70));
    ctx.textAlign = "center";
    ctx.fillText("Hypotenuse = 5", 0, -10);
    ctx.restore();

    return canvas.toDataURL("image/png");
  } catch (e) {
    return "";
  }
}

// Official 5-Question Mathematics Sample with standard mathematical signs and CBT structure
const CBT_MATH_SAMPLE_TEXT = `1. Solve for x in the quadratic equation: x² − 5x + 6 = 0.
A. x = 1 or x = 6
B. x = 2 or x = 3
C. x = −2 or x = −3
D. x = 0 or x = 5
Answer: B

2. Calculate the area of a circle with radius r = 7 cm (Take π = 22/7).
A. 44 cm²
B. 88 cm²
C. 154 cm²
D. 308 cm²
Answer: C

3. In a right-angled triangle, if sin(θ) = 3/5, what is the value of cos(θ)?
[🖼️ Diagram Attached]
A. 4/5
B. 5/4
C. 3/4
D. 4/3
Answer: A

4. Simplify the expression: √(144) + (3 × 4) ÷ 2 − 2³.
A. 8
B. 10
C. 12
D. 14
Answer: B

5. Find the range of values of x satisfying the inequality: 3x − 4 ≤ 5x + 8.
A. x ≥ −6
B. x ≤ −6
C. x ≥ 6
D. x ≤ 6
Answer: A`;

const CBT_MATH_SAMPLE_DOC_HTML = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
<head>
  <meta charset='utf-8'>
  <title>Mathematics CBT Sample</title>
  <style>
    body { font-family: Calibri, 'Segoe UI', Arial, sans-serif; font-size: 11pt; line-height: 1.5; color: #1a1a1a; margin: 30pt; }
    h2 { margin: 0 0 4pt 0; text-align: center; color: #1e3a8a; font-size: 16pt; }
    .sub { text-align: center; font-size: 10pt; color: #64748b; font-weight: bold; margin-bottom: 16pt; }
    p { margin: 0 0 4pt 0; }
    .q { font-weight: bold; margin-top: 14pt; margin-bottom: 4pt; }
    .opt { margin-left: 20pt; }
    .ans { color: #047857; font-weight: bold; margin-left: 20pt; margin-top: 2pt; margin-bottom: 12pt; }
  </style>
</head>
<body>
  <h2>HONEYLAND CBT EXAMINATION PORTAL</h2>
  <div class="sub">OFFICIAL MATHEMATICS QUESTION TEMPLATE &amp; FORMAT SAMPLE (5 QUESTIONS)</div>
  <hr style="border: 0; border-top: 1px solid #cbd5e1; margin-bottom: 14pt;" />

  <p class="q">1. Solve for x in the quadratic equation: x² − 5x + 6 = 0.</p>
  <p class="opt">A. x = 1 or x = 6</p>
  <p class="opt">B. x = 2 or x = 3</p>
  <p class="opt">C. x = −2 or x = −3</p>
  <p class="opt">D. x = 0 or x = 5</p>
  <p class="ans">Answer: B</p>

  <p class="q">2. Calculate the area of a circle with radius r = 7 cm (Take π = 22/7).</p>
  <p class="opt">A. 44 cm²</p>
  <p class="opt">B. 88 cm²</p>
  <p class="opt">C. 154 cm²</p>
  <p class="opt">D. 308 cm²</p>
  <p class="ans">Answer: C</p>

  <p class="q">3. In a right-angled triangle, if sin(θ) = 3/5, what is the value of cos(θ)?</p>
  <p class="opt">A. 4/5</p>
  <p class="opt">B. 5/4</p>
  <p class="opt">C. 3/4</p>
  <p class="opt">D. 4/3</p>
  <p class="ans">Answer: A</p>

  <p class="q">4. Simplify the expression: √(144) + (3 × 4) ÷ 2 − 2³.</p>
  <p class="opt">A. 8</p>
  <p class="opt">B. 10</p>
  <p class="opt">C. 12</p>
  <p class="opt">D. 14</p>
  <p class="ans">Answer: B</p>

  <p class="q">5. Find the range of values of x satisfying the inequality: 3x − 4 ≤ 5x + 8.</p>
  <p class="opt">A. x ≥ −6</p>
  <p class="opt">B. x ≤ −6</p>
  <p class="opt">C. x ≥ 6</p>
  <p class="opt">D. x ≤ 6</p>
  <p class="ans">Answer: A</p>
</body>
</html>`;

function downloadCbtSampleFile(filename, content, mimeType) {
  try {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch (e) {
    window.open("samples/" + encodeURIComponent(filename), "_blank");
  }
}

// Download handlers for Sample Templates
if ($("tCbtDownloadSampleTxtBtn")) {
  $("tCbtDownloadSampleTxtBtn").onclick = (e) => {
    e.preventDefault();
    downloadCbtSampleFile("Mathematics_CBT_Sample.txt", CBT_MATH_SAMPLE_TEXT, "text/plain;charset=utf-8");
  };
}

if ($("tCbtDownloadSampleDocBtn")) {
  $("tCbtDownloadSampleDocBtn").onclick = (e) => {
    e.preventDefault();
    downloadCbtSampleFile("Mathematics_CBT_Sample.doc", CBT_MATH_SAMPLE_DOC_HTML, "application/msword;charset=utf-8");
  };
}

if ($("tCbtDownloadSampleDocxBtn")) {
  $("tCbtDownloadSampleDocxBtn").onclick = (e) => {
    e.preventDefault();
    fetch("samples/Mathematics_CBT_Sample.docx")
      .then(res => {
        if (!res.ok) throw new Error("File not found");
        return res.blob();
      })
      .then(blob => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "Mathematics_CBT_Sample.docx";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      })
      .catch(() => {
        downloadCbtSampleFile("Mathematics_CBT_Sample.doc", CBT_MATH_SAMPLE_DOC_HTML, "application/msword;charset=utf-8");
      });
  };
}

// Format Guide / Sample Insert (Loads 5 Mathematics questions with Math signs and Question 3 diagram)
if ($("tCbtInsertSampleBtn")) {
  $("tCbtInsertSampleBtn").onclick = () => {
    const sampleImg = getMathSampleDiagramPng();

    $("tCbtRawText").value = CBT_MATH_SAMPLE_TEXT;

    if ($("tCbtTargetQuestions")) {
      $("tCbtTargetQuestions").value = "5";
    }

    if ($("tCbtSubject")) {
      const assigned = (teacher && Array.isArray(teacher.subjects) && teacher.subjects.length > 0)
        ? teacher.subjects.filter(s => s && s.trim())
        : [];
      const mathOpt = assigned.find(s => s.toLowerCase().includes("math"));
      if (mathOpt) {
        $("tCbtSubject").value = mathOpt;
      } else if (assigned.length > 0) {
        $("tCbtSubject").value = assigned[0];
      } else {
        let opt = Array.from($("tCbtSubject").options).find(o => o.value.toLowerCase().includes("math"));
        if (!opt) {
          opt = document.createElement("option");
          opt.value = opt.textContent = "Mathematics";
          $("tCbtSubject").appendChild(opt);
        }
        $("tCbtSubject").value = opt.value;
      }
    }

    updateTeacherExamTitle();

    // Parse questions with sample diagram attached to Question 3
    const parsed = parseExamText($("tCbtRawText").value);
    teacherParsedQuestions = parsed.questions;
    if (teacherParsedQuestions[2] && sampleImg) {
      teacherParsedQuestions[2].image = sampleImg;
    }

    teacherEditingReviewQIdx = null;
    teacherReviewTempImage = undefined;
    $("tCbtQuestionCount").textContent = `${teacherParsedQuestions.length} detected`;
    $("tCbtSubmitSuccess").style.display = "none";
    $("tCbtParseMsg").style.color = "var(--status-good)";
    $("tCbtParseMsg").textContent = "✓ 5 Mathematics sample questions loaded (with math signs & Question 3 diagram). Review below!";
    renderTeacherReviewQuestions({ animateCards: true });
    revealAndScrollToReviewCard({ animateCards: true });
  };
}

$("tCbtClearTextBtn").onclick = () => {
  $("tCbtRawText").value = "";
  $("tCbtReviewCard").style.display = "none";
  $("tCbtParseMsg").textContent = "";
  teacherParsedQuestions = [];
  teacherEditingReviewQIdx = null;
  teacherReviewTempImage = undefined;
  wasTeacherExamReady = false;
  updateTargetStatusBadge();
  syncTeacherSubmitDock(null);
};

// Preserve Word / HTML rich formatting (superscripts, subscripts, Word OMML equations, numbered lists) on paste
if ($("tCbtRawText")) {
  $("tCbtRawText").addEventListener("paste", (e) => {
    try {
      const html = e.clipboardData && e.clipboardData.getData("text/html");
      if (!html) return;
      const hasMathOrStruct = /<(?:sup|sub|math|mfrac|msqrt|msup|msub|ol)\b|msEquation|m:oMath|katex|MathJax/i.test(html);
      if (!hasMathOrStruct) return;
      const converted = extractCleanTextFromRichHtml(html);
      if (!converted || !converted.trim()) return;
      e.preventDefault();
      const ta = $("tCbtRawText");
      const start = ta.selectionStart || 0;
      const end = ta.selectionEnd || 0;
      const current = ta.value || "";
      ta.value = current.slice(0, start) + converted + current.slice(end);
      ta.selectionStart = ta.selectionEnd = start + converted.length;
    } catch (_) { }
  });
}

// File drop/upload
function checkTargetQuestionsNotice() {
  const targetVal = $("tCbtTargetQuestions")?.value.trim();
  if (!targetVal || isNaN(parseInt(targetVal, 10)) || parseInt(targetVal, 10) <= 0) {
    showToast({
      type: "info",
      title: "Planned Question Count Check",
      message: "Tip: Select your planned question count in Step 1 (e.g. 5, 10, 20) before uploading to ensure the system strictly verifies you do not over or under-set questions."
    });
  }
}

$("tCbtDropZone").onclick = () => {
  checkTargetQuestionsNotice();
  $("tCbtFileInput").click();
};
["dragenter", "dragover"].forEach(evt => $("tCbtDropZone").addEventListener(evt, e => { e.preventDefault(); $("tCbtDropZone").classList.add("dragover"); }));
["dragleave", "drop"].forEach(evt => $("tCbtDropZone").addEventListener(evt, e => { e.preventDefault(); $("tCbtDropZone").classList.remove("dragover"); }));
$("tCbtDropZone").addEventListener("drop", e => {
  const f = e.dataTransfer.files[0];
  if (f) {
    checkTargetQuestionsNotice();
    handleTeacherFile(f);
  }
});
if ($("tCbtBrowseFileBtn")) {
  $("tCbtBrowseFileBtn").onclick = () => {
    checkTargetQuestionsNotice();
    $("tCbtFileInput").click();
  };
}

$("tCbtFileInput").onchange = (e) => {
  const f = e.target.files[0];
  if (f) handleTeacherFile(f);
  e.target.value = "";
};

// Ensure diagrams (Base64 PNG/JPEG or SVG) render cleanly without unencoded quote leaks
function getCleanImageSrc(img) {
  if (!img || typeof img !== "string") return "";
  const s = img.trim();
  if (s.startsWith("data:image/svg+xml;utf8,") || s.startsWith("data:image/svg+xml;charset=utf-8,")) {
    try {
      const rawSvg = decodeURIComponent(s.split(",").slice(1).join(","));
      return "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(rawSvg)));
    } catch (e) {
      return s;
    }
  }
  if (s.startsWith("<svg")) {
    try {
      return "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(s)));
    } catch (e) {
      return s;
    }
  }
  return s;
}

// Image Optimizer (ensures Biology diagrams are crisp and fast without exceeding storage limits)
async function optimizeImageBase64(dataUri, maxDim = 800, quality = 0.82) {
  if (!dataUri || typeof dataUri !== "string" || !dataUri.startsWith("data:image")) return dataUri;
  if (dataUri.length < 90000) return dataUri;
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      let w = img.width;
      let h = img.height;
      if (w > maxDim || h > maxDim) {
        if (w >= h) {
          h = Math.round((h * maxDim) / w);
          w = maxDim;
        } else {
          w = Math.round((w * maxDim) / h);
          h = maxDim;
        }
      }
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      try {
        resolve(canvas.toDataURL("image/jpeg", quality));
      } catch (e) {
        resolve(dataUri);
      }
    };
    img.onerror = () => resolve(dataUri);
    img.src = dataUri;
  });
}

// ── Word .doc (Word 97-2003 OLE CFBF) Text Extractor ──
// Enables teachers to upload legacy .doc files directly without conversion errors
function extractWordDocText(arrayBuffer) {
  if (!arrayBuffer) return { isZipDocx: false, text: "" };
  const bytes = new Uint8Array(arrayBuffer);

  // If file starts with PK (0x50, 0x4B), it's a .docx zipped archive misnamed as .doc
  if (bytes[0] === 0x50 && bytes[1] === 0x4B) {
    return { isZipDocx: true, text: "" };
  }

  const runs = [];
  let curAscii = "";

  for (let i = 0; i < bytes.length; i++) {
    const b = bytes[i];
    if ((b >= 32 && b <= 126) || b === 10 || b === 13 || b === 9) {
      curAscii += String.fromCharCode(b);
    } else {
      if (curAscii.trim().length >= 4) {
        runs.push(curAscii.trim());
      }
      curAscii = "";
    }
  }
  if (curAscii.trim().length >= 4) runs.push(curAscii.trim());

  // Also extract UTF-16LE text runs (Word CFBF streams encode some unicode blocks in 16-bit)
  let curUtf16 = "";
  for (let i = 0; i < bytes.length - 1; i += 2) {
    const code = bytes[i] | (bytes[i + 1] << 8);
    if ((code >= 32 && code <= 126) || code === 10 || code === 13 || code === 9) {
      curUtf16 += String.fromCharCode(code);
    } else {
      if (curUtf16.trim().length >= 8) {
        runs.push(curUtf16.trim());
      }
      curUtf16 = "";
    }
  }
  if (curUtf16.trim().length >= 8) runs.push(curUtf16.trim());

  // Filter out internal Microsoft Word binary metadata strings
  const isJunk = (s) => {
    if (/^(Times New Roman|Calibri|Arial|Symbol|Wingdings|Default Paragraph Font|Normal\.dotm?|Heading \d|Title|Table Grid)/i.test(s)) return true;
    if (/^(Microsoft Word|WordDocument|SummaryInformation|DocumentSummaryInformation|CompObj)/i.test(s)) return true;
    if (s.startsWith("urn:schemas") || s.startsWith("http://schemas")) return true;
    if (/^[0-9a-fA-F\-]{20,}$/.test(s)) return true;
    return false;
  };

  const filtered = runs.filter(s => !isJunk(s));
  return { isZipDocx: false, text: filtered.join("\n\n") };
}

// ── Exam Metadata Detector ──
// Auto-detects Subject, Class, and Duration from school exam paper headers
function extractExamMetadata(text) {
  if (!text) return {};
  const meta = {};

  // Duration: e.g. "DURATION: 1HR", "DURATION: 1 HOUR", "DURATION: 45 MINS", "TIME ALLOWED: 1HR"
  const durMatch = text.match(/(?:duration|time\s*allowed|time)\s*[\:\-\=]\s*(\d+(?:\.\d+)?)\s*(hr|hour|hrs|hours|min|mins|minutes)?/i);
  if (durMatch) {
    const val = parseFloat(durMatch[1]);
    const unit = (durMatch[2] || "").toLowerCase();
    if (unit.startsWith("hr") || unit.startsWith("hour") || (!unit && val <= 3)) {
      meta.detectedDuration = Math.round(val * 60);
    } else {
      meta.detectedDuration = Math.round(val);
    }
  }

  // Subject: e.g. "SUBJECT: INTERMEDIATE SCIENCE", "SUBJECT: BASIC SCIENCE"
  const subMatch = text.match(/(?:subject)\s*[\:\-\=]\s*([^\n\r,;]+)/i);
  if (subMatch) {
    meta.detectedSubject = subMatch[1].trim();
  }

  // Class: e.g. "CLASS: YEAR 7", "CLASS: JSS 1", "CLASS: BASIC 7"
  const classMatch = text.match(/(?:class|grade)\s*[\:\-\=]\s*([^\n\r,;]+)/i);
  if (classMatch) {
    meta.detectedClass = classMatch[1].trim();
  }

  return meta;
}

// ── Standard CBT Template Converter ──
// Transforms any parsed questions back into clean, official template syntax
function convertToStandardCbtText(questions) {
  if (!Array.isArray(questions) || !questions.length) return "";
  const blocks = [];
  for (let idx = 0; idx < questions.length; idx++) {
    const q = questions[idx];
    const qNum = idx + 1;
    const prevQ = idx > 0 ? questions[idx - 1] : null;
    const curPassage = (q.passage || "").trim();
    const prevPassage = (prevQ && prevQ.passage) ? prevQ.passage.trim() : "";

    let prefix = "";
    if (curPassage && curPassage !== prevPassage) {
      let endIdx = idx;
      while (endIdx + 1 < questions.length && (questions[endIdx + 1].passage || "").trim() === curPassage) {
        endIdx++;
      }
      if (endIdx > idx) {
        prefix = `[Passage for Questions ${idx + 1} to ${endIdx + 1}]\n${curPassage}\n\n`;
      } else {
        prefix = `${curPassage}\n\n`;
      }
    }

    const promptText = curPassage
      ? (q.prompt || (String(q.text || "").startsWith(curPassage) ? String(q.text || "").slice(curPassage.length).trim() : String(q.text || "")))
      : String(q.text || "");

    let out = `${prefix}${qNum}. ${promptText}\n`;
    if (q.image) {
      out += `[🖼️ Diagram Attached]\n`;
    }
    const rawOpts = Array.isArray(q.options) ? q.options : (q.optionStrings || []);
    const opts = rawOpts.map(o => (typeof o === "object" && o !== null && o.text !== undefined) ? o : { letter: "", text: String(o) });
    opts.forEach((o, oIdx) => {
      const letter = o.letter || String.fromCharCode(65 + oIdx);
      out += `${letter}. ${o.text}\n`;
    });
    if (q.correctLetter) {
      out += `Answer: ${q.correctLetter}`;
    } else if (!q.correctLetter && (!q.correctAnswer || q.correctAnswer === "?")) {
      out += `Answer: ?`;
    }
    blocks.push(out.trim());
  }
  return blocks.join("\n\n");
}

// ── Math Unicode & Rich HTML / Word OMML Equation Helpers ──
const CBT_SUPERSCRIPT_MAP = {
  "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴",
  "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹",
  "+": "⁺", "-": "⁻", "−": "⁻", "=": "⁼", "(": "⁽", ")": "⁾",
  "n": "ⁿ", "i": "ⁱ", "a": "ᵃ", "b": "ᵇ", "c": "ᶜ", "d": "ᵈ",
  "e": "ᵉ", "f": "ᶠ", "g": "ᵍ", "h": "ʰ", "j": "ʲ", "k": "ᵏ",
  "l": "ˡ", "m": "ᵐ", "o": "ᵒ", "p": "ᵖ", "r": "ʳ", "s": "ˢ",
  "t": "ᵗ", "u": "ᵘ", "v": "ᵛ", "w": "ʷ", "x": "ˣ", "y": "ʸ", "z": "ᶻ"
};

const CBT_SUBSCRIPT_MAP = {
  "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄",
  "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉",
  "+": "₊", "-": "₋", "−": "₋", "=": "₌", "(": "₍", ")": "₎",
  "a": "ₐ", "e": "ₑ", "h": "ₕ", "i": "ᵢ", "j": "ⱼ", "k": "ₖ",
  "l": "ₗ", "m": "ₘ", "n": "ₙ", "o": "ₒ", "p": "ₚ", "r": "ᵣ",
  "s": "ₛ", "t": "ₜ", "u": "ᵤ", "v": "ᵥ", "x": "ₓ"
};

function formatMathScriptText(raw, isSub) {
  const txt = String(raw || "").replace(/\s+/g, "").trim();
  if (!txt) return "";
  if (!txt.includes("\\")) {
    const map = isSub ? CBT_SUBSCRIPT_MAP : CBT_SUPERSCRIPT_MAP;
    let mapped = "";
    for (const ch of txt) {
      if (!map[ch]) {
        mapped = "";
        break;
      }
      mapped += map[ch];
    }
    if (mapped) return mapped;
  }
  const prefix = isSub ? "_" : "^";
  return `${prefix}{${txt}}`;
}

function formatFractionText(numRaw, denRaw) {
  const num = String(numRaw || "").replace(/\s+/g, " ").trim();
  const den = String(denRaw || "").replace(/\s+/g, " ").trim();
  if (!num && !den) return "";
  return `\\frac{${num}}{${den}}`;
}

function formatRadicalText(degRaw, exprRaw) {
  const deg = String(degRaw || "").trim();
  const expr = String(exprRaw || "").replace(/\s+/g, " ").trim();
  if (!expr) return "";
  if (deg && deg !== "2") return `\\sqrt[${deg}]{${expr}}`;
  return `\\sqrt{${expr}}`;
}

function ommlTag(node) {
  return ((node && (node.localName || node.nodeName)) || "").replace(/^.*:/, "").toLowerCase();
}

function ommlAttr(el, name) {
  if (!el || !el.getAttribute) return "";
  return el.getAttribute(`m:${name}`) || el.getAttribute(`w:${name}`) || el.getAttribute(name) || "";
}

function ommlDirectChildren(node, localName) {
  const res = [];
  const target = String(localName || "").toLowerCase();
  if (!node || !node.childNodes) return res;
  for (let i = 0; i < node.childNodes.length; i++) {
    const ch = node.childNodes[i];
    if (ch.nodeType === 1 && ommlTag(ch) === target) {
      res.push(ch);
    }
  }
  return res;
}

function ommlFirstChild(node, localName) {
  return ommlDirectChildren(node, localName)[0] || null;
}

function ommlNodeToText(node) {
  if (!node) return "";
  if (node.nodeType === 3) return node.nodeValue || "";
  if (node.nodeType !== 1) return "";
  const tag = ommlTag(node);

  if (tag === "rpr" || tag === "fpr" || tag === "radpr" || tag === "dpr" || tag === "ssuppr" || tag === "ssubpr" || tag === "ssubsuppr" || tag === "narypr" || tag === "ctrlpr" || tag === "argpr" || tag === "mrpr" || tag === "mpr" || tag === "funcpr" || tag === "accpr" || tag === "barpr" || tag === "boxpr") {
    return "";
  }
  if (tag === "t") return node.textContent || "";
  if (tag === "f") {
    const num = ommlNodeToText(ommlFirstChild(node, "num"));
    const den = ommlNodeToText(ommlFirstChild(node, "den"));
    return formatFractionText(num, den);
  }
  if (tag === "rad") {
    const deg = ommlNodeToText(ommlFirstChild(node, "deg"));
    const base = ommlNodeToText(ommlFirstChild(node, "e"));
    return formatRadicalText(deg, base);
  }
  if (tag === "ssup") {
    const base = ommlNodeToText(ommlFirstChild(node, "e"));
    const sup = ommlNodeToText(ommlFirstChild(node, "sup"));
    return base + formatMathScriptText(sup, false);
  }
  if (tag === "ssub") {
    const base = ommlNodeToText(ommlFirstChild(node, "e"));
    const sub = ommlNodeToText(ommlFirstChild(node, "sub"));
    return base + formatMathScriptText(sub, true);
  }
  if (tag === "ssubsup") {
    const base = ommlNodeToText(ommlFirstChild(node, "e"));
    const sub = ommlNodeToText(ommlFirstChild(node, "sub"));
    const sup = ommlNodeToText(ommlFirstChild(node, "sup"));
    return base + formatMathScriptText(sub, true) + formatMathScriptText(sup, false);
  }
  if (tag === "d") {
    const dPr = ommlFirstChild(node, "dPr");
    const begEl = dPr ? ommlFirstChild(dPr, "begChr") : null;
    const endEl = dPr ? ommlFirstChild(dPr, "endChr") : null;
    const sepEl = dPr ? ommlFirstChild(dPr, "sepChr") : null;
    const beg = (begEl && ommlAttr(begEl, "val")) || "(";
    const end = (endEl && ommlAttr(endEl, "val")) || ")";
    const sep = (sepEl && ommlAttr(sepEl, "val")) || ", ";
    const args = ommlDirectChildren(node, "e").map(el => ommlNodeToText(el));
    return `${beg}${args.join(sep)}${end}`;
  }
  if (tag === "nary") {
    const nPr = ommlFirstChild(node, "naryPr");
    const chrEl = nPr ? ommlFirstChild(nPr, "chr") : null;
    const op = (chrEl && ommlAttr(chrEl, "val")) || "∑";
    const sub = ommlNodeToText(ommlFirstChild(node, "sub"));
    const sup = ommlNodeToText(ommlFirstChild(node, "sup"));
    const eTxt = ommlNodeToText(ommlFirstChild(node, "e"));
    return `${op}${sub ? formatMathScriptText(sub, true) : ""}${sup ? formatMathScriptText(sup, false) : ""} ${eTxt}`.trim();
  }
  if (tag === "func") {
    const fn = ommlNodeToText(ommlFirstChild(node, "fName"));
    const eTxt = ommlNodeToText(ommlFirstChild(node, "e"));
    return `${fn} ${eTxt}`.trim();
  }
  if (tag === "r") {
    const rPr = ommlFirstChild(node, "rPr");
    const vaEl = rPr ? ommlFirstChild(rPr, "vertAlign") : null;
    const va = vaEl ? ommlAttr(vaEl, "val") : "";
    let raw = "";
    for (let i = 0; i < node.childNodes.length; i++) raw += ommlNodeToText(node.childNodes[i]);
    if (va === "superscript") return formatMathScriptText(raw, false);
    if (va === "subscript") return formatMathScriptText(raw, true);
    return raw;
  }

  let out = "";
  for (let i = 0; i < node.childNodes.length; i++) {
    const ch = node.childNodes[i];
    const part = ommlNodeToText(ch);
    out += part;
  }
  return out;
}

const CBT_CRC32_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    t[i] = c >>> 0;
  }
  return t;
})();

function calcZipCrc32(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = CBT_CRC32_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

async function inflateDeflateRawBytes(compressedBytes) {
  if (typeof DecompressionStream === "undefined") return null;
  const ds = new DecompressionStream("deflate-raw");
  const writer = ds.writable.getWriter();
  writer.write(compressedBytes);
  writer.close();
  const ab = await new Response(ds.readable).arrayBuffer();
  return new Uint8Array(ab);
}

// Pre-process Word .docx ZIP archive in memory so Word Equation Editor (<m:oMath>) objects
// (fractions, radicals, exponents, subscripts) become clean inline text before Mammoth converts to HTML.
async function preprocessDocxEquations(arrayBuffer) {
  try {
    if (!arrayBuffer || arrayBuffer.byteLength < 64 || typeof DOMParser === "undefined" || typeof DecompressionStream === "undefined") {
      return arrayBuffer;
    }
    const bytes = new Uint8Array(arrayBuffer);
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);

    let eocd = -1;
    const minOff = Math.max(0, bytes.length - 65558);
    for (let i = bytes.length - 22; i >= minOff; i--) {
      if (bytes[i] === 0x50 && bytes[i + 1] === 0x4b && bytes[i + 2] === 0x05 && bytes[i + 3] === 0x06) {
        eocd = i;
        break;
      }
    }
    if (eocd < 0) return arrayBuffer;

    const totalEntries = view.getUint16(eocd + 10, true);
    const cdOffset = view.getUint32(eocd + 16, true);
    if (cdOffset + 46 > bytes.length) return arrayBuffer;

    const decoder = new TextDecoder("utf-8");
    const encoder = new TextEncoder();
    const entries = [];
    let docEntry = null;
    let p = cdOffset;

    for (let i = 0; i < totalEntries && p + 46 <= bytes.length; i++) {
      if (view.getUint32(p, true) !== 0x02014b50) break;
      const versionMade = view.getUint16(p + 4, true);
      const versionNeeded = view.getUint16(p + 6, true);
      const flags = view.getUint16(p + 8, true);
      const method = view.getUint16(p + 10, true);
      const modTime = view.getUint16(p + 12, true);
      const modDate = view.getUint16(p + 14, true);
      const crc = view.getUint32(p + 16, true);
      const compSize = view.getUint32(p + 20, true);
      const uncompSize = view.getUint32(p + 24, true);
      const nameLen = view.getUint16(p + 28, true);
      const extraLen = view.getUint16(p + 30, true);
      const cmtLen = view.getUint16(p + 32, true);
      const diskStart = view.getUint16(p + 34, true);
      const intAttr = view.getUint16(p + 36, true);
      const extAttr = view.getUint32(p + 38, true);
      const lhOff = view.getUint32(p + 42, true);

      const nameBytes = bytes.slice(p + 46, p + 46 + nameLen);
      const name = decoder.decode(nameBytes);
      const lNameLen = view.getUint16(lhOff + 26, true);
      const lExtraLen = view.getUint16(lhOff + 28, true);
      const dataStart = lhOff + 30 + lNameLen + lExtraLen;
      const rawData = bytes.slice(dataStart, dataStart + compSize);

      const entry = {
        name, nameBytes, versionMade, versionNeeded,
        flags: flags & ~0x08, // Stored/copied lengths are placed directly in headers
        method, modTime, modDate, crc, compSize, uncompSize,
        diskStart, intAttr, extAttr, rawData
      };
      entries.push(entry);
      if (name === "word/document.xml") docEntry = entry;
      p += 46 + nameLen + extraLen + cmtLen;
    }

    if (!docEntry) return arrayBuffer;

    let docXmlBytes = docEntry.rawData;
    if (docEntry.method === 8) {
      docXmlBytes = await inflateDeflateRawBytes(docEntry.rawData);
    } else if (docEntry.method !== 0) {
      return arrayBuffer;
    }
    if (!docXmlBytes) return arrayBuffer;

    const xmlStr = decoder.decode(docXmlBytes);
    if (!/<m:oMath/i.test(xmlStr)) return arrayBuffer;

    const xmlDoc = new DOMParser().parseFromString(xmlStr, "application/xml");
    if (!xmlDoc || xmlDoc.getElementsByTagName("parsererror").length > 0) return arrayBuffer;

    const W_NS = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";
    const oMathParas = Array.from(xmlDoc.getElementsByTagNameNS("*", "oMathPara"));
    const replaceMathNode = (mathNode) => {
      const parent = mathNode.parentNode;
      if (!parent) return;
      const eqText = ommlNodeToText(mathNode);
      if (!eqText) {
        parent.removeChild(mathNode);
        return;
      }
      const rEl = xmlDoc.createElementNS(W_NS, "w:r");
      const tEl = xmlDoc.createElementNS(W_NS, "w:t");
      tEl.setAttribute("xml:space", "preserve");
      tEl.textContent = eqText;
      rEl.appendChild(tEl);
      parent.replaceChild(rEl, mathNode);
    };

    oMathParas.forEach(replaceMathNode);
    Array.from(xmlDoc.getElementsByTagNameNS("*", "oMath")).forEach(node => {
      if (node.parentNode) replaceMathNode(node);
    });

    const updatedXml = new XMLSerializer().serializeToString(xmlDoc);
    const updatedBytes = encoder.encode(updatedXml);
    docEntry.method = 0;
    docEntry.flags = docEntry.flags & ~0x08;
    docEntry.crc = calcZipCrc32(updatedBytes);
    docEntry.compSize = updatedBytes.length;
    docEntry.uncompSize = updatedBytes.length;
    docEntry.rawData = updatedBytes;

    // Rebuild Stored/Patched ZIP buffer cleanly
    let localTotal = 0;
    let cdTotal = 0;
    entries.forEach(e => {
      e._newLhOff = localTotal;
      localTotal += 30 + e.nameBytes.length + e.rawData.length;
      cdTotal += 46 + e.nameBytes.length;
    });
    const outBytes = new Uint8Array(localTotal + cdTotal + 22);
    const outView = new DataView(outBytes.buffer);

    let off = 0;
    entries.forEach(e => {
      outView.setUint32(off, 0x04034b50, true);
      outView.setUint16(off + 4, e.versionNeeded || 20, true);
      outView.setUint16(off + 6, e.flags, true);
      outView.setUint16(off + 8, e.method, true);
      outView.setUint16(off + 10, e.modTime, true);
      outView.setUint16(off + 12, e.modDate, true);
      outView.setUint32(off + 14, e.crc, true);
      outView.setUint32(off + 18, e.compSize, true);
      outView.setUint32(off + 22, e.uncompSize, true);
      outView.setUint16(off + 26, e.nameBytes.length, true);
      outView.setUint16(off + 28, 0, true);
      outBytes.set(e.nameBytes, off + 30);
      outBytes.set(e.rawData, off + 30 + e.nameBytes.length);
      off += 30 + e.nameBytes.length + e.rawData.length;
    });

    const newCdOff = off;
    entries.forEach(e => {
      outView.setUint32(off, 0x02014b50, true);
      outView.setUint16(off + 4, e.versionMade || 20, true);
      outView.setUint16(off + 6, e.versionNeeded || 20, true);
      outView.setUint16(off + 8, e.flags, true);
      outView.setUint16(off + 10, e.method, true);
      outView.setUint16(off + 12, e.modTime, true);
      outView.setUint16(off + 14, e.modDate, true);
      outView.setUint32(off + 16, e.crc, true);
      outView.setUint32(off + 20, e.compSize, true);
      outView.setUint32(off + 24, e.uncompSize, true);
      outView.setUint16(off + 28, e.nameBytes.length, true);
      outView.setUint16(off + 30, 0, true);
      outView.setUint16(off + 32, 0, true);
      outView.setUint16(off + 34, e.diskStart || 0, true);
      outView.setUint16(off + 36, e.intAttr || 0, true);
      outView.setUint32(off + 38, e.extAttr || 0, true);
      outView.setUint32(off + 42, e._newLhOff, true);
      outBytes.set(e.nameBytes, off + 46);
      off += 46 + e.nameBytes.length;
    });

    outView.setUint32(off, 0x06054b50, true);
    outView.setUint16(off + 4, 0, true);
    outView.setUint16(off + 6, 0, true);
    outView.setUint16(off + 8, entries.length, true);
    outView.setUint16(off + 10, entries.length, true);
    outView.setUint32(off + 12, cdTotal, true);
    outView.setUint32(off + 16, newCdOff, true);
    outView.setUint16(off + 20, 0, true);
    return outBytes.buffer;
  } catch (e) {
    console.warn("preprocessDocxEquations fallback:", e);
    return arrayBuffer;
  }
}

function htmlMathMlToText(node) {
  if (!node) return "";
  if (node.nodeType === 3) return node.nodeValue || "";
  if (node.nodeType !== 1) return "";
  const tag = (node.localName || node.tagName || "").toLowerCase();
  if (tag === "mfrac" && node.children.length >= 2) {
    return formatFractionText(htmlMathMlToText(node.children[0]), htmlMathMlToText(node.children[1]));
  }
  if (tag === "msqrt") {
    let inner = "";
    for (let i = 0; i < node.childNodes.length; i++) inner += htmlMathMlToText(node.childNodes[i]);
    return formatRadicalText("", inner);
  }
  if (tag === "mroot" && node.children.length >= 2) {
    return formatRadicalText(htmlMathMlToText(node.children[1]), htmlMathMlToText(node.children[0]));
  }
  if (tag === "msup" && node.children.length >= 2) {
    return htmlMathMlToText(node.children[0]) + formatMathScriptText(htmlMathMlToText(node.children[1]), false);
  }
  if (tag === "msub" && node.children.length >= 2) {
    return htmlMathMlToText(node.children[0]) + formatMathScriptText(htmlMathMlToText(node.children[1]), true);
  }
  if (tag === "msubsup" && node.children.length >= 3) {
    return htmlMathMlToText(node.children[0]) +
      formatMathScriptText(htmlMathMlToText(node.children[1]), true) +
      formatMathScriptText(htmlMathMlToText(node.children[2]), false);
  }
  let out = "";
  for (let i = 0; i < node.childNodes.length; i++) out += htmlMathMlToText(node.childNodes[i]);
  return out;
}

function extractCleanTextFromDoc(doc) {
  if (!doc || !doc.body) return "";

  // Strip non-content tags so Word clipboard CSS/head definitions and duplicate KaTeX visual layers never leak into text
  doc.querySelectorAll("style, script, title, head, meta, link").forEach(el => el.remove());
  if (doc.querySelector(".katex-mathml math")) {
    doc.querySelectorAll(".katex-html").forEach(el => el.remove());
  }

  // 1. Convert Word OMML <m:oMath> / MathML <math> elements to clean math text
  doc.querySelectorAll("math").forEach(mEl => {
    mEl.replaceWith(doc.createTextNode(htmlMathMlToText(mEl)));
  });
  Array.from(doc.getElementsByTagName("*")).forEach(el => {
    if (!el.parentNode) return;
    const ln = ommlTag(el);
    if (ln === "omathpara" || (ln === "omath" && !(el.parentElement && ommlTag(el.parentElement) === "omathpara"))) {
      const eqText = ommlNodeToText(el);
      el.replaceWith(doc.createTextNode(eqText));
    }
  });

  // 2. Convert <sup> and <sub> before flattening textContent so exponents/subscripts are never lost
  doc.querySelectorAll("sup").forEach(sup => {
    sup.replaceWith(doc.createTextNode(formatMathScriptText(sup.textContent || "", false)));
  });
  doc.querySelectorAll("sub").forEach(sub => {
    sub.replaceWith(doc.createTextNode(formatMathScriptText(sub.textContent || "", true)));
  });

  // 3. Convert <ol> ordered list items (Word auto-numbering) into explicit 1./A. markers when not already numbered
  doc.querySelectorAll("ol").forEach(ol => {
    const typeAttr = (ol.getAttribute("type") || "1").trim();
    const startNum = parseInt(ol.getAttribute("start") || "1", 10) || 1;
    const isNestedInLi = Boolean(ol.parentElement && ol.parentElement.tagName === "LI");
    const useLetters = typeAttr === "A" || typeAttr === "a" || (isNestedInLi && typeAttr === "1");
    let liIdx = 0;
    Array.from(ol.children).forEach(child => {
      if (child.tagName !== "LI") return;
      const curText = (child.textContent || "").trim();
      const alreadyNumbered = /^\s*(?:\(?[A-Ea-e0-9]+[\.\)\:\-])\s+/.test(curText);
      if (!alreadyNumbered) {
        const marker = useLetters
          ? `${String.fromCharCode(65 + liIdx)}. `
          : `${startNum + liIdx}. `;
        child.insertAdjacentText("afterbegin", marker);
      }
      liIdx++;
    });
  });

  // 4. Preserve all block linebreaks so paragraphs, table rows, and headers don't jam together
  doc.querySelectorAll("p, div, tr, li, h1, h2, h3, h4, h5, h6, blockquote").forEach(el => {
    el.insertAdjacentText("afterend", "\n\n");
  });
  doc.querySelectorAll("br").forEach(el => {
    el.insertAdjacentText("afterend", "\n");
  });
  doc.querySelectorAll("td, th").forEach(el => {
    el.insertAdjacentText("afterend", "\n");
  });

  return doc.body.textContent || "";
}

function extractCleanTextFromRichHtml(html) {
  let cleanHtml = String(html || "");
  const hasConditionalOmml = /(?:<!--|<!)\[if\s+gte\s+msEquation[^\]]*\]>/i.test(cleanHtml);
  // Reveal Word conditional OMML blocks embedded inside Microsoft Office clipboard HTML comments
  cleanHtml = cleanHtml.replace(/<!--\[if\s+gte\s+msEquation[^\]]*\]>([\s\S]*?)<!\[endif\]-->/gi, "$1");
  cleanHtml = cleanHtml.replace(/<!\[if\s+gte\s+msEquation[^\]]*\]>([\s\S]*?)<!\[endif\]>/gi, "$1");
  // Drop redundant non-equation fallback image/placeholder blocks when OMML was present
  if (hasConditionalOmml) {
    cleanHtml = cleanHtml.replace(/<!--\[if\s+!msEquation[^\]]*\]>[\s\S]*?<!\[endif\]-->/gi, "");
    cleanHtml = cleanHtml.replace(/<!\[if\s+!msEquation[^\]]*\]>[\s\S]*?<!\[endif\]>/gi, "");
  }
  // HTML5 DOMParser does not self-close unknown XML tags like <m:fPr/> or <m:deg/>; expand them so child elements stay siblings
  cleanHtml = cleanHtml.replace(/<((?:m|w):[A-Za-z0-9_-]+)([^>]*?)\/>/gi, "<$1$2></$1>");

  const parser = new DOMParser();
  const doc = parser.parseFromString(cleanHtml, "text/html");
  return extractCleanTextFromDoc(doc);
}

const CBT_WORD_NUMBERS = {
  one: 1, two: 2, three: 3, four: 4, five: 5,
  six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
  eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15,
  sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20
};

function parseCbtNumToken(tok) {
  if (!tok) return NaN;
  const s = String(tok).trim().toLowerCase();
  if (/^\d+$/.test(s)) return parseInt(s, 10);
  return CBT_WORD_NUMBERS[s] || NaN;
}

function extractPassageQuestionRange(text) {
  const s = String(text || "");
  if (!s) return null;
  const wordOrNum = "(?:\\d{1,3}|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty)";
  const patterns = [
    new RegExp(`\\b(?:questions?|nos?\\.?|numbers?|ibeere|items?|q\\.?)\\s*[:#]?\\s*\\(?(${wordOrNum})\\)?\\s*(?:to|thru|through|si|ati|–|—|-)\\s*\\(?(${wordOrNum})\\)?\\b`, "i"),
    new RegExp(`\\b(?:use|read|study|answer|dahun|ka)\\b[^\\n]{0,60}?\\(?(${wordOrNum})\\)?\\s*(?:to|si|–|—|-)\\s*\\(?(${wordOrNum})\\)?(?=\\s|\\.|,|;|:|\\)|$)`, "i")
  ];
  for (const re of patterns) {
    const m = s.match(re);
    if (m) {
      const start = parseCbtNumToken(m[1]);
      const end = parseCbtNumToken(m[2]);
      if (start >= 1 && end >= start && (end - start) <= 60) {
        return { start, end };
      }
    }
  }
  return null;
}

function findTheoryCutoffIndex(text) {
  const re = /\n\s*(?:PAPER\s*(?:II|2)|SECTION\s*[B-Z]|PART\s*(?:II|2)|THEORY\b|ESSAY\b)[^\n]*/gi;
  let m;
  while ((m = re.exec(text)) !== null) {
    const headingLine = m[0];
    // Explicit Theory / Essay / Paper II is always a cutoff
    if (/\b(?:PAPER\s*(?:II|2)|THEORY|ESSAY|SUBJECTIVE|WRITTEN)\b/i.test(headingLine)) {
      return m.index;
    }
    // Ambiguous "SECTION B" / "PART II": check upcoming section chunk for MCQ options (A./B.)
    // so multi-section English/Yoruba objective papers (Section A Comprehension, Section B Grammar...) are preserved!
    const rest = text.slice(m.index + m[0].length);
    const nextHdrOffset = rest.search(/\n\s*(?:PAPER|SECTION|PART)\s+/i);
    const sectionChunk = nextHdrOffset !== -1 ? rest.slice(0, nextHdrOffset) : rest.slice(0, 2500);
    const hasMcqOptions = /^\s*(?:\(?A[\.\)]|\[A\]|A:|A-)\s+\S/m.test(sectionChunk) &&
      /^\s*(?:\(?B[\.\)]|\[B\]|B:|B-)\s+\S/m.test(sectionChunk);
    if (!hasMcqOptions) {
      return m.index;
    }
  }
  return -1;
}

// ── Shared CBT Question Boundary & Continuation Helpers ──
function matchQuestionStartLine(line) {
  const s = String(line || "").trim();
  if (!s) return null;
  const prefixMatch = s.match(/^(?:question|q)(?:\s*[\.\:\-])?\s*\(?(\d+)\)?(?:[\.\)\:\-](?!\d)|\s+|$)\s*(.*)$/i);
  if (prefixMatch) {
    return { num: parseInt(prefixMatch[1], 10), prompt: (prefixMatch[2] || "").trim(), hasPrefix: true };
  }
  // Reject decimals (2.5), times (6:30), ratios (4: 5), and hyphenations (6-sided, 6 - 3)
  const bareMatch = s.match(/^\(?(\d+)\)?(?:([\.\)])(?!\d)|([\:\-])(?=\s+[^\d\s=\+\-\*\/×÷]|\s*$))\s*(.*)$/);
  if (bareMatch) {
    return { num: parseInt(bareMatch[1], 10), prompt: (bareMatch[4] || "").trim(), hasPrefix: false };
  }
  return null;
}

function hasExplicitDanglingEnding(text) {
  const s = String(text || "").trim();
  if (!s) return true;
  if (/[,;:\(\[\{=\+\-−×÷\*\/<>≤≥≈∝]$/.test(s)) return true;
  const lastWordM = s.match(/([A-Za-z0-9'’]+)$/);
  if (lastWordM) {
    const lw = lastWordM[1].toLowerCase();
    if (/^(?:is|are|was|were|be|been|being|am|has|have|had|do|does|did|can|could|will|would|shall|should|may|might|must|of|in|on|at|to|for|by|as|from|with|into|onto|upon|over|under|about|between|among|around|through|than|then|when|where|while|if|that|which|whose|whom|who|and|or|but|nor|so|yet|the|a|an|this|these|those|each|every|all|any|some|equals|equal|plus|minus|times|divided|year|years|age|aged|number|numbers|nos|figure|figures|table|page|part|step|grade|class|mark|marks|score|scored|ratio|base|radius|length|width|height|mass|weight|volume|speed|time|rate|distance|value|values)$/.test(lw)) {
      return true;
    }
  }
  return false;
}

function endsWithDanglingClause(text) {
  const s = String(text || "").trim();
  if (!s) return true;
  if (hasExplicitDanglingEnding(s)) return true;
  if (/[\?\!…_]$/.test(s)) return false;
  return !/[\.\?\!]$/.test(s);
}

// ── Smart Exam Text Normalizer ──
// Takes raw text (from Word .docx, .doc, or copy-paste) and ensures:
// 1. School exam headers before Question 1, banners, and vertical watermarks are stripped
// 2. Paper II (Theory) / Essay sections are cleanly separated while keeping multi-section objective MCQs (e.g. English/Yoruba Section B)
// 3. Options (tight, inline, or across columns) are each placed on clean lines without splitting prose letters/numbers
// 4. Mathematical acronyms (H.C.F, L.C.M, G.C.D) and mid-sentence numbers (e.g. "...when V is 6. Find...") are NEVER split
function normalizeExamText(text) {
  if (!text) return "";

  let t = String(text)
    .replace(/\u00A0/g, " ")
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n");

  // A. Cut off genuine Theory / Essay / Paper II sections without discarding objective Section B..Z in English/Yoruba
  const theoryMatch = findTheoryCutoffIndex(t);
  if (theoryMatch !== -1) {
    t = t.substring(0, theoryMatch);
  }

  // B. Strip school headers and metadata lines ONLY before the first numbered question (never strip reading passages or range instructions!)
  const firstQMatch = t.match(/^\s*(?:(?:question|q)\s*[\.\:\-]?)?\s*\(?1\)?[\.\)\:\-]\s+/im);
  if (firstQMatch && firstQMatch.index !== undefined) {
    let preamble = t.slice(0, firstQMatch.index);
    const body = t.slice(firstQMatch.index);
    preamble = preamble.split("\n").filter(ln => {
      const s = ln.trim();
      if (!s) return true;
      if (/\b(?:passage|comprehension|cloze|extract|poem|ayoka|akaye|read\s+the|dahun|ibeere|questions?\s+(?:\d|one|two|three|four|five))/i.test(s)) {
        return true;
      }
      if (/^(?:HONEYLAND\b|OFFICIAL\b.*\bTEMPLATE\b|CBT\s+EXAMINATION\b)/i.test(s)) return false;
      if (/^(?:COLLEGE|HIGH SCHOOL|SECONDARY SCHOOL|COMPREHENSIVE|ACADEMY)\b/i.test(s) && s.length <= 70) return false;
      if (/^(?:SESSION|TERM|EXAM(?:INATION)?|CLASS|SUBJECT|DURATION|TIME\s*ALLOWED|INSTRUCTIONS?)\s*[:\-–]/i.test(s)) return false;
      if (/^(?:SESSION|TERM|DURATION|TIME\s*ALLOWED)\b/i.test(s) && s.length <= 60) return false;
      return true;
    }).join("\n");
    t = (preamble.trim() ? preamble.trim() + "\n\n" : "") + body;
  }

  // C. Strip vertical column watermarks ONLY when 4+ consecutive single-letter lines occur (e.g. H\nO\nN\nE\nY\nL\nA\nN\nD)
  t = t.replace(/(?:\n[ \t]*[A-Za-z][ \t]*){4,}(?=\n|$)/g, "\n");

  // D. Separate Answer Key summary header if jammed (avoid splitting ordinary prose word "answers")
  t = t.replace(/([^\n\r])[^\S\r\n]*((?:✅[^\S\r\n]*)?(?:ANSWER\s*KEY|CORRECT\s*ANSWERS|ANSWERS(?:\s+SUMMARY)?(?=\s*[:\-\n\r]|$)))/gi, "$1\n\n$2");
  t = t.replace(/((?:✅[^\S\r\n]*)?(?:ANSWER\s*KEY|CORRECT\s*ANSWERS|ANSWERS(?:\s+SUMMARY)?(?=\s*[:\-\n\r]|$))[^\n]*)/gi, "$1\n");
  t = t.replace(/([^\n])[^\S\r\n]*(—\s*End of Exam[^\n]*—|-+\s*End of Exam[^\n]*-+)/gi, "$1\n\n$2");

  // E. Separate Answer labels jammed directly after option/question text (clean optional trailing full stop/paren after letter e.g. "Correct Option: C.")
  t = t.replace(/([^\n\r])[^\S\r\n]*((?:✅[^\S\r\n]*)?(?:Answer|Ans|Correct(?:\s*(?:Answer|Option|Choice))?)\s*[\:\-\=][^\S\r\n]*([A-Ea-e\?])(?:[^\S\r\n]*[\.\)])?)(?=$|[^\S\r\n]*[\,\;\r\n]|[^\S\r\n]+\d+[\.\)])/gi, "$1\nAnswer: $3");

  // Separate Points / Marks metadata lines if jammed
  t = t.replace(/([^\n\r])[^\S\r\n]*((?:Points?|Marks?|Scores?|Weight|Pts)\s*[\:\-\=][^\S\r\n]*\d+(?:\.\d+)?)(?=$|[^\S\r\n]*[\r\n])/gi, "$1\n$2");

  // F. Separate Question numbers jammed after Answer (e.g. "Answer: B2. What is..." or "Answer: ? 9. Next")
  t = t.replace(/(Answer:[^\S\r\n]*[A-Ea-e\?])[^\S\r\n]*(\d+[\.\)\:\-][^\S\r\n]*)/gi, "$1\n\n$2");
  t = t.replace(/(Answer:[^\S\r\n]*[^\n]+?)[^\S\r\n]*(\d+[\.\)][^\S\r\n]+\S)/gi, "$1\n\n$2");

  // G. Separate Diagram / Image markers if jammed
  t = t.replace(/([^\n])[^\S\r\n]*(\[\s*🖼️?\s*(?:Diagram|Image|Picture)\s*Attached\s*\])/gi, "$1\n\n$2");
  t = t.replace(/(\[\s*🖼️?\s*(?:Diagram|Image|Picture)\s*Attached\s*\])[^\S\r\n]*([^\n])/gi, "$1\n\n$2");
  t = t.replace(/([^\n])[^\S\r\n]*(\[\[CBT_IMG_TOKEN_\d+\]\])/gi, "$1\n\n$2");
  t = t.replace(/(\[\[CBT_IMG_TOKEN_\d+\]\])[^\S\r\n]*([^\n])/gi, "$1\n\n$2");

  // H. Separate Option A jammed on the SAME line ONLY when B. follows on this line or the next non-empty line
  //    (prevents splitting prose like "Vitamin A. What..." or "Point A. Where...")
  const hLines = t.split("\n");
  t = hLines.map((line, idx) => {
    const trimmed = line.trim();
    if (!trimmed || /^(?:Answer|Ans|✅)/i.test(trimmed)) return line;

    let nextNonEmpty = "";
    for (let k = idx + 1; k < hLines.length; k++) {
      if (hLines[k].trim()) {
        nextNonEmpty = hLines[k].trim();
        break;
      }
    }
    const nextStartsWithB = /^(?:\(?B[\.\)]|\[B\]|B:|B-)(?=$|\s)/i.test(nextNonEmpty);
    const matches = Array.from(line.matchAll(/([_\-\?\:\!\)\]]|[^A-Z\r\n]\.|[^\S\r\n])[^\S\r\n]*(A)[\.\)][^\S\r\n]*(?=\S|$)/g));
    if (!matches.length) return line;

    const bPositions = [];
    for (const bm of line.matchAll(/(?:^|[^\S\r\n])B[\.\)](?=$|\s)/g)) {
      bPositions.push(bm.index + (bm[0].startsWith("B") ? 0 : 1));
    }
    if (!bPositions.length && !nextStartsWithB) return line;
    // If line already starts with Option A and B. is not jammed on the same line, never split a second "A." inside Option A
    if (!bPositions.length && /^\*?\s*(?:\(?A[\.\)]|\[A\]|A:|A-)(?=$|\s)/i.test(trimmed)) return line;

    // Pick only A. occurrences that sit directly before a B. boundary with no closer A. in between
    const candidates = matches.map(m => {
      const aPos = m.index + m[0].lastIndexOf("A");
      const markerEnd = m.index + m[0].length;
      const keepPrefixChar = !/[^\S\r\n]/.test(m[1]);
      const cutEnd = keepPrefixChar ? m.index + m[1].length : m.index;
      return { aPos, markerEnd, cutEnd };
    }).filter((cand, cIdx, arr) => {
      if (cand.aPos === 0) return false;
      const nextB = bPositions.find(bp => bp > cand.aPos);
      if (nextB !== undefined) {
        const hasCloserA = arr.slice(cIdx + 1).some(o => o.aPos < nextB);
        return !hasCloserA;
      }
      return nextStartsWithB && cIdx === arr.length - 1;
    });

    if (!candidates.length) return line;
    let out = "";
    let cursor = 0;
    candidates.forEach(c => {
      out += line.slice(cursor, c.cutEnd).replace(/[^\S\r\n]+$/, "") + "\nA. ";
      cursor = c.markerEnd;
    });
    out += line.slice(cursor);
    return out;
  }).join("\n");

  // I. Separate Options B-E jammed on the SAME line strictly in sequential option order
  //    (never splits acronyms like H.C.F or prose sentences ending in "constant C.", "Vitamin D.", etc.)
  let expectedNextOptCode = 0;
  t = t.split("\n").map(line => {
    const trimmed = line.trim();
    if (/^(?:Answer|Ans|✅)/i.test(trimmed)) {
      expectedNextOptCode = 0;
      return line;
    }

    const startsWithOptM = trimmed.match(/^(?:\(?([A-Ea-e])[\.\)]|\[([A-Ea-e])\]|([A-E])\:)/);
    const qStartLine = !startsWithOptM ? matchQuestionStartLine(trimmed) : null;
    const hasInlineBC = /(?:^|\s)B[\.\)][^\S\r\n]*\S.*\sC[\.\)][^\S\r\n]*\S/.test(line);

    if (qStartLine) {
      expectedNextOptCode = hasInlineBC ? 66 : 0;
      if (!hasInlineBC) return line;
    } else if (startsWithOptM) {
      const startCode = (startsWithOptM[1] || startsWithOptM[2] || startsWithOptM[3]).toUpperCase().charCodeAt(0);
      expectedNextOptCode = (startCode >= 65 && startCode < 69) ? (startCode + 1) : 0;
    } else if (expectedNextOptCode === 0 && hasInlineBC) {
      expectedNextOptCode = 66;
    }

    let out = line;

    // Lowercase inline options ONLY when line already has at least two sequential markers like "a. ... b. ..."
    if (/(?:^|\s)a[\.\)]\s+\S/.test(out) && /\sb[\.\)]\s+\S/.test(out)) {
      out = out.replace(/(^|[^\S\r\n]+)([a-e])[\.\)](?=$|[^\S\r\n])/g, (m, pre, ltr, offset) => {
        if (offset === 0 && !pre) return `${ltr.toUpperCase()}.`;
        return `\n${ltr.toUpperCase()}.`;
      });
      expectedNextOptCode = 66;
    }

    if (expectedNextOptCode >= 66 && expectedNextOptCode <= 69) {
      out = out.replace(/(?:(^|[^\S\r\n]+)([B-E])[\.\)](?=$|[^\S\r\n])|([a-z0-9₦$€%²³⁴⁵⁶⁷⁸⁹⁾\?\!\)])([B-E])[\.\)])/g, (m, preSpace, spLtr, preChar, jamLtr, offset) => {
        const ltr = spLtr || jamLtr;
        const code = ltr.charCodeAt(0);
        if (offset === 0 && !preSpace && !preChar) {
          if (code >= 66 && code <= 69) expectedNextOptCode = code + 1;
          return `${ltr}.`;
        }
        if (code !== expectedNextOptCode) {
          return m;
        }
        expectedNextOptCode = (code < 69) ? (code + 1) : 70;
        return `${preChar || ""}\n${ltr}.`;
      });
    }

    // Normalize whitespace directly after split option markers (e.g. "B.   20" -> "B. 20", blank "B.   " -> "B.")
    out = out.replace(/(^|\n)([A-Ea-e]\.)[^\S\r\n]*/g, (m, nl, lbl, offset, full) => {
      const after = full.slice(offset + m.length);
      return `${nl}${lbl}${after && after[0] !== "\n" ? " " : ""}`;
    });

    return out;
  }).join("\n");

  // J. Separate genuine jammed questions in the main exam section (e.g. "D. 6 2. What is...")
  //    without ever breaking mid-sentence "<number>. <Word>" (e.g. "...when V is 6. Find the constant K.")
  const parts = t.split(/(?:✅[^\S\r\n]*)?(?:ANSWER\s*KEY|CORRECT\s*ANSWERS|ANSWERS(?:\s+SUMMARY)?(?=\s*[:\-\n\r]|$))/i);
  let mainExam = parts[0];
  const answerKeySection = parts[1] !== undefined ? parts.slice(1).join("\n") : null;

  let lastQNumInNorm = 0;
  let seenOptionsSinceQ = false;
  let sawAnswerSinceQ = false;
  mainExam = mainExam.split("\n").map(line => {
    const trimmed = line.trim();
    if (!trimmed) return line;
    if (/^(?:Answer|Ans|✅)/i.test(trimmed)) {
      sawAnswerSinceQ = true;
      return line;
    }
    const isOptLine = /^\*?\s*(?:\(?[A-Ea-e][\.\)]|\[[A-Ea-e]\]|[A-E]\:|[A-Ea-e]\-)\s*/.test(trimmed);
    const qStart = !isOptLine ? matchQuestionStartLine(trimmed) : null;
    if (qStart) {
      const isLikelyContinuation = lastQNumInNorm > 0 && !seenOptionsSinceQ && !sawAnswerSinceQ && !qStart.hasPrefix &&
        !(qStart.num > lastQNumInNorm && qStart.num <= lastQNumInNorm + 5);
      if (!isLikelyContinuation) {
        lastQNumInNorm = qStart.num;
        seenOptionsSinceQ = false;
        sawAnswerSinceQ = false;
      }
      return line;
    }
    if (isOptLine) {
      seenOptionsSinceQ = true;
    }
    if (!seenOptionsSinceQ && !sawAnswerSinceQ) {
      return line;
    }

    return line.replace(/([^\r\n])[^\S\r\n]+((?:(?:question|q)\s*[\.\:\-]?\s*)?)(\d+[\.\)][^\S\r\n]+[A-Za-z])/gi, (m, prevCh, qPref, rest, offset, full) => {
      const nMatch = rest.match(/^(\d+)/);
      const candNum = nMatch ? parseInt(nMatch[1], 10) : NaN;
      if (!qPref) {
        if (lastQNumInNorm > 0 && !(candNum > lastQNumInNorm && candNum <= lastQNumInNorm + 5)) {
          return m;
        }
        if (lastQNumInNorm === 0 && candNum !== 1) {
          return m;
        }
        const beforeChunk = full.slice(0, offset + 1).trim();
        if (hasExplicitDanglingEnding(beforeChunk)) {
          return m;
        }
      }
      lastQNumInNorm = candNum;
      seenOptionsSinceQ = false;
      sawAnswerSinceQ = false;
      return `${prevCh}\n\n${qPref}${rest}`;
    });
  }).join("\n");

  if (answerKeySection) {
    const formattedKey = answerKeySection
      .replace(/—\s*End[^\n]*—/i, "")
      .replace(/(\d+)[\.\)\:\-]\s*([A-Ea-e])/g, "$1. $2    ")
      .trim();
    t = mainExam.trim() + "\n\n✅ ANSWER KEY SUMMARY\n" + formattedKey + "\n\n— End of Examination —";
  } else {
    t = mainExam;
  }

  return t.replace(/\n{3,}/g, "\n\n").trim();
}

// Convert Mammoth HTML with images, equations, superscripts, subscripts, and numbered lists into questions & display text
async function parseExamFromMammothHtml(html) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");

  const rawImages = [];
  const imgNodes = doc.querySelectorAll("img");
  for (let i = 0; i < imgNodes.length; i++) {
    const img = imgNodes[i];
    const src = img.getAttribute("src") || img.src;
    if (src && src.startsWith("data:image")) {
      const optSrc = await optimizeImageBase64(src, 750, 0.82);
      rawImages.push(optSrc);
      const token = doc.createTextNode(`\n\n[[CBT_IMG_TOKEN_${rawImages.length - 1}]]\n\n`);
      if (img.parentNode) {
        img.parentNode.replaceChild(token, img);
      }
    }
  }

  const rawText = extractCleanTextFromDoc(doc);
  const normalizedText = normalizeExamText(rawText);

  return parseExamText(normalizedText, rawImages);
}

function handleTeacherFile(file) {
  $("tCbtParseMsg").textContent = "";
  if (!file) return;

  const fNameLow = file.name ? file.name.toLowerCase() : "";

  // Auto-detect subject from filename if present (only among teacher's assigned subjects)
  const assigned = (teacher && Array.isArray(teacher.subjects) && teacher.subjects.length > 0)
    ? teacher.subjects.filter(s => s && s.trim())
    : (typeof CBT_CONFIG !== "undefined" && CBT_CONFIG.subjects ? Object.keys(CBT_CONFIG.subjects) : []);

  for (const sName of assigned) {
    if (fNameLow.includes(sName.toLowerCase())) {
      if ($("tCbtSubject")) {
        const opt = Array.from($("tCbtSubject").options).find(o => o.value.toLowerCase() === sName.toLowerCase());
        if (opt) {
          $("tCbtSubject").value = opt.value;
        }
      }
      break;
    }
  }

  // Ensure title matches institutional standard in ALL CAPS: [SUBJECT] [ADMIN_TERM]
  updateTeacherExamTitle();

  if (fNameLow.endsWith(".docx") || fNameLow.endsWith(".doc")) {
    const reader = new FileReader();
    reader.onload = async ev => {
      try {
        $("tCbtParseMsg").style.color = "var(--text-muted)";
        $("tCbtParseMsg").textContent = "Reading Word document & extracting questions and diagrams...";

        let docText = "";
        let parsed = null;

        if (fNameLow.endsWith(".docx")) {
          if (window.mammoth) {
            const patchedBuffer = await preprocessDocxEquations(ev.target.result);
            const res = await window.mammoth.convertToHtml({ arrayBuffer: patchedBuffer });
            parsed = await parseExamFromMammothHtml(res.value);
          } else {
            throw new Error("Mammoth library not loaded");
          }
        } else {
          // .doc file: Check if PK zip (misnamed docx) or OLE CFBF
          const docExtract = extractWordDocText(ev.target.result);
          if (docExtract.isZipDocx && window.mammoth) {
            const patchedBuffer = await preprocessDocxEquations(ev.target.result);
            const res = await window.mammoth.convertToHtml({ arrayBuffer: patchedBuffer });
            parsed = await parseExamFromMammothHtml(res.value);
          } else if (docExtract.text) {
            docText = docExtract.text;
            parsed = parseExamText(docText);
          } else {
            throw new Error("Could not extract text from .doc file");
          }
        }

        if (parsed && parsed.questions && parsed.questions.length) {
          $("tCbtRawText").value = parsed.displayText || parsed.normalizedText || docText;
          teacherParsedQuestions = parsed.questions;

          // Auto-sync planned question count if empty
          if ($("tCbtTargetQuestions") && (!$("tCbtTargetQuestions").value || $("tCbtTargetQuestions").value === "0")) {
            $("tCbtTargetQuestions").value = teacherParsedQuestions.length;
            const pills = document.querySelectorAll(".cbt-pill-btn");
            pills.forEach(btn => btn.classList.toggle("active", btn.dataset.count === String(teacherParsedQuestions.length)));
            updateTargetStatusBadge();
          }

          teacherEditingReviewQIdx = null;
          teacherReviewTempImage = undefined;
          $("tCbtQuestionCount").textContent = `${teacherParsedQuestions.length} detected`;
          $("tCbtSubmitSuccess").style.display = "none";
          $("tCbtParseMsg").style.color = "var(--status-good)";
          const diagCount = teacherParsedQuestions.filter(q => q.image).length;
          const diagInfo = diagCount ? ` (${diagCount} diagram${diagCount > 1 ? 's' : ''} extracted)` : "";
          $("tCbtParseMsg").textContent = `✓ Successfully extracted ${teacherParsedQuestions.length} questions${diagInfo}. Review below!`;
          renderTeacherReviewQuestions({ animateCards: true });
          revealAndScrollToReviewCard({ animateCards: true });

          const val = validateTeacherQuestions();
          const unansweredCount = (teacherParsedQuestions || []).filter(q => !isQuestionAnswered(q)).length;

          if (val.valid) {
            showToast({
              type: "success",
              title: "Exam Questions Successfully Extracted!",
              message: `Extracted exactly ${val.detectedCount} of ${val.targetCount || val.detectedCount} complete questions. All options & answers ready!`
            });
          } else if (unansweredCount > 0) {
            showToast({
              type: "info",
              title: "Teacher Review Required",
              message: `Extracted ${val.detectedCount} questions. Please review below and click the correct answer for each question before submitting.`,
              duration: 7500
            });
          } else {
            showToast({
              type: "warning",
              title: "Question Quality & Count Alert",
              message: `Extracted ${val.detectedCount} questions. Found ${val.issues.length} issue${val.issues.length !== 1 ? 's' : ''} to resolve in Step 3 before submitting.`,
              list: val.issues.slice(0, 4).map(i => i.message)
            });
          }
        } else {
          $("tCbtParseMsg").style.color = "var(--status-fail)";
          $("tCbtParseMsg").textContent = "Could not identify question numbering. Please verify questions begin with 1. 2. etc.";
        }
      } catch (err) {
        $("tCbtParseMsg").style.color = "var(--status-fail)";
        $("tCbtParseMsg").textContent = "Could not parse Word document: " + err.message + ". You can copy and paste the text.";
      }
    };
    reader.readAsArrayBuffer(file);
  } else {
    const reader = new FileReader();
    reader.onload = ev => {
      let content = ev.target.result;
      if (file && file.name && file.name.toLowerCase().endsWith(".doc") && /<html/i.test(content)) {
        try {
          content = extractCleanTextFromRichHtml(content) || content;
        } catch (e) { }
      }
      $("tCbtRawText").value = content;
      parseTeacherCbtText();
    };
    reader.readAsText(file);
  }
}

// Universal Question & Answer Key Parser (supports Math OMML equations & Reading Passages for English/Yoruba/etc.)
function parseExamText(rawText, rawImages = []) {
  const normalized = normalizeExamText(rawText);
  const rawLines = normalized.split(/\r?\n/).map(l => l.trim());
  const questions = [];
  let currentQ = null;
  let isAnswerKeySection = false;
  const answerKeyMap = {}; // e.g. { 1: 'B', 2: 'C', ... }
  let defaultedAnswersCount = 0;

  let pendingPassageLines = [];
  let pendingImage = null;
  let activeRangePassage = null; // { text, image, start, end }
  let sawBlankLine = false;

  const optRegex = /^(\*?)\s*(?:\(?([A-Ea-e])[\.\)]|\[([A-Ea-e])\]|\b([A-E])\:|\b([A-Ea-e])\-)\s*(.*)$/;
  const ansRegex = /^(?:answer|ans|correct(?:\s*(?:answer|option|choice))?|option)\s*[\:\-\=]\s*([A-Ea-e]|[^\r\n]+)$/i;
  const pointsRegex = /^(?:points?|marks?|scores?|weight|pts)\s*[\:\-\=]?\s*\d*(?:\.\d+)?\s*$/i;
  const tokenRegex = /\[\[CBT_IMG_TOKEN_(\d+)\]\]/;
  const ansKeyHeaderRegex = /^(?:✅\s*)?(?:answer\s*key|answers|correct\s*answers)(?:\s*summary)?/i;
  const endExamRegex = /^(?:—|-+)\s*end\s+of\s+(?:exam|examination)/i;

  function upcomingBlockHasOptions(startIdx, candNum, curPromptText = "") {
    let hasA = false;
    let hasB = false;
    let sawGap = false;
    let prevText = curPromptText;
    for (let j = startIdx + 1; j < rawLines.length; j++) {
      const nxt = rawLines[j];
      if (!nxt) {
        sawGap = true;
        continue;
      }
      if (isTheoryHeaderAtLine(j) || ansKeyHeaderRegex.test(nxt) || endExamRegex.test(nxt)) break;
      const qNext = !optRegex.test(nxt) ? matchQuestionStartLine(nxt) : null;
      if (qNext) {
        const breaksBeforeA = hasA || qNext.hasPrefix || qNext.num === 1 ||
          (sawGap && !endsWithDanglingClause(prevText) && candNum > 0 && qNext.num > candNum && qNext.num <= candNum + 5);
        if (breaksBeforeA) break;
      }
      if (/^\*?\s*(?:\(?A[\.\)]|\[A\]|A:|A-)\s*(?:\S|$)/i.test(nxt)) hasA = true;
      if (/^\*?\s*(?:\(?B[\.\)]|\[B\]|B:|B-)\s*(?:\S|$)/i.test(nxt)) hasB = true;
      if (/(?:^|\s)\(?A[\.\)]\s+\S/.test(nxt) && /\s\(?B[\.\)]\s+\S/.test(nxt)) return true;
      if (hasA && hasB) return true;
      prevText = prevText ? (prevText + " " + nxt) : nxt;
    }
    return hasA && hasB;
  }

  function hasDuplicateQNumBeforeNext(startIdx, candNum) {
    let seenOpt = false;
    for (let j = startIdx + 1; j < rawLines.length; j++) {
      const nxt = rawLines[j];
      if (!nxt) continue;
      if (isTheoryHeaderAtLine(j) || ansKeyHeaderRegex.test(nxt) || endExamRegex.test(nxt)) break;
      if (optRegex.test(nxt)) {
        seenOpt = true;
        continue;
      }
      if (seenOpt) {
        const qNext = matchQuestionStartLine(nxt);
        if (qNext) return qNext.num === candNum;
      }
    }
    return false;
  }

  function shouldLineStartNewQuestion(qMatch, lineIdx) {
    if (!qMatch) return false;
    const parsedQNum = qMatch.num;
    if (!qMatch.hasPrefix && parsedQNum > 250) return false;
    if (qMatch.hasPrefix) return true;

    // Before Question 1: allow 1. / Question N, or subset pastes that actually lead into options
    if (!currentQ) {
      if (parsedQNum === 1) return true;
      return upcomingBlockHasOptions(lineIdx, parsedQNum);
    }

    // Current question already has options -> genuine boundary for the next question (unless mid-option single-option false break)
    if (currentQ.options.length > 0) {
      if (currentQ._hasAnswer || currentQ.options.length >= 2) return true;
      return (currentQ.num > 0 && parsedQNum > currentQ.num && parsedQNum <= currentQ.num + 5) ||
        upcomingBlockHasOptions(lineIdx, parsedQNum);
    }

    // Current question has ZERO options and NO Answer yet:
    // Protect wrapped continuation lines starting with "<number>." (e.g. "42. R varies... when V is\n6. Find the constant K.")
    const isSequentialJump = (currentQ.num > 0)
      ? (parsedQNum > currentQ.num && parsedQNum <= currentQ.num + 5)
      : (parsedQNum >= 1 && parsedQNum <= 5);
    if (!isSequentialJump) return false;
    if (!sawBlankLine || endsWithDanglingClause(currentQ.prompt)) return false;
    if (!upcomingBlockHasOptions(lineIdx, parsedQNum, currentQ.prompt)) return false;
    if (hasDuplicateQNumBeforeNext(lineIdx, parsedQNum)) return false;
    return true;
  }

  function filterPassageLines(linesArr) {
    const cleaned = (linesArr || []).filter(ln => {
      if (!ln) return false;
      if (/^(?:HONEYLAND\b|OFFICIAL\b.*\bTEMPLATE\b|CBT\s+EXAMINATION\s+PORTAL\b|END\s+OF\s+EXAM(?:INATION)?\b|PAGE\s+\d+(?:\s+OF\s+\d+)?$|[-_=*—]{3,}$)/i.test(ln)) return false;
      if (/^(?:DURATION|TIME\s*ALLOWED|CLASS|SUBJECT|SESSION|TERM|TOTAL\s*MARKS)\s*:/i.test(ln)) return false;
      if (/^(?:PAPER\s*(?:I|1)\b|OBJECTIVE\s+(?:TEST|QUESTIONS?)\b|MULTIPLE\s+CHOICE\b)/i.test(ln)) return false;
      return true;
    });
    return cleaned.join("\n").trim();
  }

  function isTheoryHeaderAtLine(idx) {
    const ln = rawLines[idx] || "";
    if (!/^(?:PAPER\s*(?:II|2)|SECTION\s*[B-Z]|PART\s*(?:II|2)|THEORY|ESSAY)\b/i.test(ln)) return false;
    if (/\b(?:PAPER\s*(?:II|2)|THEORY|ESSAY|SUBJECTIVE|WRITTEN)\b/i.test(ln)) return true;
    // Check upcoming lines until next section for A./B. options
    let hasOptA = false, hasOptB = false;
    for (let j = idx + 1; j < rawLines.length; j++) {
      const nxt = rawLines[j];
      if (!nxt) continue;
      if (/^(?:PAPER|SECTION|PART)\s+/i.test(nxt)) break;
      if (/^(?:\(?A[\.\)]|\[A\]|A:|A-)\s+\S/.test(nxt)) hasOptA = true;
      if (/^(?:\(?B[\.\)]|\[B\]|B:|B-)\s+\S/.test(nxt)) hasOptB = true;
      if (hasOptA && hasOptB) return false;
    }
    return true;
  }

  // Strip leading option-letter prefixes like "A. ", "B) ", "(C) " (uses shared helper in cbt-catalog.js;
  // requires trailing whitespace so acronyms like "C.P.U" are preserved cleanly).
  function stripOptPrefix(s) {
    return (typeof stripCbtOptionPrefix === "function")
      ? stripCbtOptionPrefix(s)
      : String(s == null ? "" : s).replace(/^\(?\s*[A-Ea-e]\s*[\.\)]\s+/, "").trim();
  }

  function finalizeQ(q) {
    q.text = (q.text || "").replace(/\[\s*🖼️?\s*(?:Diagram|Picture|Image)\s*Attached\s*\]/gi, "").trim();
    if (q.prompt !== undefined) {
      q.prompt = (q.prompt || "").replace(/\[\s*🖼️?\s*(?:Diagram|Picture|Image)\s*Attached\s*\]/gi, "").trim();
    }
    // Strip any option-letter prefix that leaked into the option text, then sync correctAnswer
    q.options = q.options.map(o => ({ ...o, text: stripOptPrefix(o.text) }));
    if (q.correctLetter) {
      const opt = q.options.find(o => o.letter === q.correctLetter);
      if (opt) q.correctAnswer = opt.text;
    } else if (q.correctAnswer && q.options.length) {
      // Also try after stripping the prefix from the stored correctAnswer value
      const cleanAnswer = stripOptPrefix(q.correctAnswer);
      const matched = q.options.find(o => o.text.toLowerCase() === cleanAnswer.toLowerCase())
        || q.options.find(o => o.text.toLowerCase() === (q.correctAnswer || "").toLowerCase());
      if (matched) {
        q.correctAnswer = matched.text;
        q.correctLetter = matched.letter;
      }
    }
    q.optionStrings = q.options.map(o => o.text);
    // If no answer was specified in the exam paper, leave both correctLetter and correctAnswer empty
    // so the teacher is required to review each question and pick the correct answer in Step 3 Review.
  }

  for (let i = 0; i < rawLines.length; i++) {
    let line = rawLines[i];
    if (!line) {
      sawBlankLine = true;
      continue;
    }

    // Theory cutoff guard: do not parse Paper II / Theory as multiple choice
    if (isTheoryHeaderAtLine(i)) {
      if (currentQ && currentQ.text && currentQ.options.length) {
        finalizeQ(currentQ);
        questions.push(currentQ);
        currentQ = null;
      }
      pendingPassageLines = [];
      break;
    }

    // Detect Answer Key Summary at bottom
    if (ansKeyHeaderRegex.test(line)) {
      isAnswerKeySection = true;
      if (currentQ && currentQ.text && currentQ.options.length) {
        finalizeQ(currentQ);
        questions.push(currentQ);
        currentQ = null;
      }
      pendingPassageLines = [];
      const pairs = line.match(/(\d+)[\.\)\:\-]\s*([A-Ea-e])/g);
      if (pairs) {
        pairs.forEach(p => {
          const m = p.match(/(\d+)[\.\)\:\-]\s*([A-Ea-e])/);
          if (m) answerKeyMap[parseInt(m[1], 10)] = m[2].toUpperCase();
        });
      }
      continue;
    }

    if (endExamRegex.test(line)) {
      isAnswerKeySection = true;
      pendingPassageLines = [];
      continue;
    }

    // Inside Answer Key section: accumulate answer key pairs and avoid question duplication
    if (isAnswerKeySection) {
      const pairs = line.match(/(\d+)[\.\)\:\-]\s*([A-Ea-e])/g);
      if (pairs) {
        pairs.forEach(p => {
          const m = p.match(/(\d+)[\.\)\:\-]\s*([A-Ea-e])/);
          if (m) answerKeyMap[parseInt(m[1], 10)] = m[2].toUpperCase();
        });
      }
      continue;
    }

    // Diagram token
    const tokenMatch = line.match(tokenRegex);
    if (tokenMatch) {
      const imgIdx = parseInt(tokenMatch[1], 10);
      if (rawImages[imgIdx]) {
        if (currentQ && !currentQ._hasAnswer && pendingPassageLines.length === 0) {
          currentQ.image = rawImages[imgIdx];
        } else {
          pendingImage = rawImages[imgIdx];
        }
      }
      line = line.replace(tokenRegex, "").trim();
      if (!line) continue;
    }

    // Skip diagram / image attachment label lines
    if (/^\s*\[\s*🖼️?\s*(?:Diagram|Picture|Image)\s*Attached\s*\]\s*$/i.test(line)) {
      continue;
    }

    // Ignore Points / Marks metadata lines
    if (pointsRegex.test(line)) {
      continue;
    }

    // Question start (context-aware so wrapped numbers like "6. Find..." or decimals "2.5" do not overwrite currentQ)
    const qMatch = !optRegex.test(line) ? matchQuestionStartLine(line) : null;
    if (shouldLineStartNewQuestion(qMatch, i)) {
      const parsedQNum = qMatch.num;
      if (currentQ && currentQ.text && currentQ.options.length) {
        finalizeQ(currentQ);
        questions.push(currentQ);
      }

      const cleanPrompt = (qMatch.prompt || "").replace(/\[\s*🖼️?\s*(?:Diagram|Picture|Image)\s*Attached\s*\]/gi, "").trim();
      const rawPendingText = filterPassageLines(pendingPassageLines);
      const isBareSectionHeading = Boolean(
        rawPendingText &&
        !rawPendingText.includes("\n") &&
        /^(?:SECTION|PART)\s*[A-Z0-9]+(?:\s*[:\-–—]\s*[A-Za-z0-9\s,&\/]{1,45})?$/i.test(rawPendingText)
      );
      const range = rawPendingText ? extractPassageQuestionRange(rawPendingText) : null;
      const pendingText = rawPendingText.replace(/^\[Passage for Questions\s+[^\]]+\]\s*\n*/i, "").trim();

      let qPassage = "";
      let qImage = null;

      if (isBareSectionHeading) {
        activeRangePassage = null;
      } else if (pendingText) {
        if (range && parsedQNum >= range.start && parsedQNum <= range.end) {
          activeRangePassage = { text: pendingText, image: pendingImage, start: range.start, end: range.end };
        } else if (activeRangePassage && (parsedQNum > activeRangePassage.end || parsedQNum < activeRangePassage.start)) {
          activeRangePassage = null;
        }
        qPassage = pendingText;
        qImage = pendingImage;
      } else if (activeRangePassage && parsedQNum >= activeRangePassage.start && parsedQNum <= activeRangePassage.end) {
        qPassage = activeRangePassage.text;
        qImage = activeRangePassage.image || null;
      }

      pendingPassageLines = [];
      pendingImage = null;
      sawBlankLine = false;

      currentQ = {
        num: parsedQNum,
        passage: qPassage,
        prompt: cleanPrompt,
        text: qPassage ? (qPassage + "\n\n" + cleanPrompt) : cleanPrompt,
        image: qImage,
        options: [],
        correctAnswer: "",
        correctLetter: "",
        _hasAnswer: false
      };
      continue;
    }

    // Text before Question 1 belongs to pre-question passage / instruction buffer
    if (!currentQ) {
      if (!/^[-_=*]{3,}$/.test(line) && !/^page\s+\d+(?:\s+of\s+\d+)?$/i.test(line)) {
        pendingPassageLines.push(line);
      }
      sawBlankLine = false;
      continue;
    }

    // Answer directly under question (handle "C." with trailing full stop and "?" / "TBD" / "None" placeholders cleanly)
    const ansMatch = line.match(ansRegex);
    if (ansMatch) {
      const rawVal = ansMatch[1].trim();
      const val = rawVal.replace(/^([A-Ea-e])\s*[\.\)]+$/, "$1");
      if (/^(?:\?+|none|n\/a|tbd|blank|-+)$/i.test(val)) {
        currentQ.correctLetter = "";
        currentQ.correctAnswer = "";
      } else if (/^[A-Ea-e]$/.test(val)) {
        currentQ.correctLetter = val.toUpperCase();
      } else {
        currentQ.correctAnswer = val;
      }
      currentQ._hasAnswer = true;
      sawBlankLine = false;
      continue;
    }

    // Option
    const optMatch = (!currentQ._hasAnswer || currentQ.options.length === 0) ? line.match(optRegex) : null;
    if (optMatch) {
      const isStar = optMatch[1] === "*";
      const letter = (optMatch[2] || optMatch[3] || optMatch[4] || optMatch[5]).toUpperCase();
      const text = (optMatch[6] || "").trim();
      currentQ.options.push({ letter, text });
      if (isStar) currentQ.correctLetter = letter;
      sawBlankLine = false;
      continue;
    }

    // Inline multi-option fallback (e.g. two options on the same line: "A. 10.5 apples  B. 20.5 bananas")
    if (!currentQ._hasAnswer || currentQ.options.length === 0) {
      const inlineSplits = line.split(/(?:^|\s+)(?=\(?[A-E][\.\)]\s+\S)/);
      if (inlineSplits.filter(s => /^\(?[A-E][\.\)]\s+/.test(s.trim())).length >= 2) {
        inlineSplits.forEach(chunk => {
          const m = chunk.trim().match(/^\(?([A-E])[\.\)]\s*(.*)$/);
          if (m) {
            currentQ.options.push({ letter: m[1].toUpperCase(), text: m[2].trim() });
          }
        });
        sawBlankLine = false;
        continue;
      }
    }

    // Continuation lines vs Passage for the next question
    if (!/^\s*\[\s*🖼️?\s*(?:Diagram|Picture|Image)\s*Attached\s*\]\s*$/i.test(line) &&
      !/^[-_=*]{3,}$/.test(line) &&
      !/^page\s+\d+(?:\s+of\s+\d+)?$/i.test(line)) {
      if (currentQ._hasAnswer && currentQ.options.length > 0) {
        // Already past Answer: line of currentQ -> belongs to upcoming passage/instruction before next Q
        pendingPassageLines.push(line);
      } else if (currentQ.options.length === 0) {
        currentQ.prompt = (currentQ.prompt ? currentQ.prompt + " " : "") + line;
        currentQ.text = currentQ.passage ? (currentQ.passage + "\n\n" + currentQ.prompt) : currentQ.prompt;
      } else {
        const lastOpt = currentQ.options[currentQ.options.length - 1];
        const looksLikePassageStart = /^(?:AKAYE\b|COMPREHENSION\b|CLOZE\b|PASSAGE\b|EXTRACT\b|POEM\b|DRAMA\b|PROSE\b|AYOKA\b|SECTION\s*[A-Z0-9]+\b|PART\s*(?:I|1|[A-Z0-9]+)\b|(?:Read|Study|Use)\s+the\s+(?:passage|extract|poem|story|diagram|table|following)\b|Ka\s+ayoka\b)/i.test(line) ||
          Boolean(extractPassageQuestionRange(line));
        if (looksLikePassageStart || pendingPassageLines.length > 0 || (currentQ.options.length >= 2 && lastOpt && lastOpt.text && sawBlankLine && line.length > 35)) {
          pendingPassageLines.push(line);
        } else if (lastOpt) {
          lastOpt.text += (lastOpt.text ? " " : "") + line;
        }
      }
    }
    sawBlankLine = false;
  }

  if (currentQ && currentQ.text && currentQ.options.length) {
    finalizeQ(currentQ);
    questions.push(currentQ);
  }

  // Apply Answer Key Map to questions
  questions.forEach((q, idx) => {
    const qNum = q.num || (idx + 1);
    if ((!q.correctLetter || q.correctLetter === "") && answerKeyMap[qNum]) {
      q.correctLetter = answerKeyMap[qNum];
    }
    finalizeQ(q);
  });

  const displayText = normalized.replace(/\[\[CBT_IMG_TOKEN_\d+\]\]/g, "\n[🖼️ Diagram Attached]\n").trim();
  return { questions, displayText, imagesCount: rawImages.length, defaultedAnswersCount };
}

function parseTeacherCbtText() {
  const text = $("tCbtRawText").value.trim();
  $("tCbtParseMsg").textContent = "";
  if (!text) {
    $("tCbtParseMsg").textContent = "Please enter or paste your question text first.";
    return;
  }

  // Auto-detect metadata (duration, subject, class) if present in header
  const meta = extractExamMetadata(text);
  if (meta.detectedDuration && $("tCbtDuration") && (!$("tCbtDuration").value || $("tCbtDuration").value === "60")) {
    $("tCbtDuration").value = meta.detectedDuration;
  }
  if (meta.detectedSubject && $("tCbtSubject")) {
    const opt = Array.from($("tCbtSubject").options).find(o =>
      o.value.toLowerCase().includes(meta.detectedSubject.toLowerCase()) ||
      meta.detectedSubject.toLowerCase().includes(o.value.toLowerCase())
    );
    if (opt) {
      $("tCbtSubject").value = opt.value;
      updateTeacherExamTitle();
    }
  }

  // 1. Normalize the textarea content and write it back so the teacher sees clean formatting
  const normalized = normalizeExamText(text);
  $("tCbtRawText").value = normalized;

  // 2. Preserve any previously extracted images if re-parsing manual text
  const existingImages = (teacherParsedQuestions || []).map(q => q.image);
  const parsed = parseExamText(normalized, existingImages);
  teacherParsedQuestions = parsed.questions;

  teacherParsedQuestions.forEach((q, idx) => {
    if (!q.image && existingImages[idx]) {
      q.image = existingImages[idx];
    }
  });

  if (!teacherParsedQuestions.length) {
    $("tCbtParseMsg").textContent = "No numbered questions recognized. Please ensure questions start with 1. 2. etc.";
    $("tCbtReviewCard").style.display = "none";
    wasTeacherExamReady = false;
    syncTeacherSubmitDock(null);
    showToast({
      type: "warning",
      title: "No Questions Recognized",
      message: "Could not identify question numbering. Please verify each question begins with 1. 2. 3. etc."
    });
    return;
  }

  // Auto-sync planned question count if empty
  if ($("tCbtTargetQuestions") && (!$("tCbtTargetQuestions").value || $("tCbtTargetQuestions").value === "0")) {
    $("tCbtTargetQuestions").value = teacherParsedQuestions.length;
    const pills = document.querySelectorAll(".cbt-pill-btn");
    pills.forEach(btn => btn.classList.toggle("active", btn.dataset.count === String(teacherParsedQuestions.length)));
    updateTargetStatusBadge();
  }

  teacherEditingReviewQIdx = null;
  teacherReviewTempImage = undefined;
  $("tCbtQuestionCount").textContent = `${teacherParsedQuestions.length} detected`;
  $("tCbtSubmitSuccess").style.display = "none";
  renderTeacherReviewQuestions({ animateCards: true });
  revealAndScrollToReviewCard({ animateCards: true });

  const val = validateTeacherQuestions();
  const unansweredCount = (teacherParsedQuestions || []).filter(q => !isQuestionAnswered(q)).length;

  if (val.valid) {
    showToast({
      type: "success",
      title: "Questions Successfully Parsed!",
      message: `Parsed ${val.detectedCount} of ${val.targetCount} complete questions. You're ready to submit below!`
    });
  } else if (unansweredCount > 0) {
    showToast({
      type: "info",
      title: "Teacher Review Required",
      message: `Parsed ${val.detectedCount} questions. Select the correct option for the ${unansweredCount} remaining question${unansweredCount !== 1 ? 's' : ''} below to unlock Submit.`,
      duration: 7500
    });
  } else {
    showToast({
      type: "warning",
      title: "Question Review Required",
      message: `Parsed ${val.detectedCount} question${val.detectedCount !== 1 ? 's' : ''}. Found ${val.issues.length} issue${val.issues.length !== 1 ? 's' : ''} to fix in Step 3 before Submit unlocks.`,
      list: val.issues.slice(0, 4).map(i => i.message)
    });
  }
}

$("tCbtParseBtn").onclick = parseTeacherCbtText;

let activeTargetQuestionImageIdx = null;
let teacherEditingReviewQIdx = null;
let teacherReviewTempImage = undefined;
let currentTeacherReviewCorrectLetter = "A";

// ══════════════════════════════════════════════════════════
// TEACHER CBT QUESTION VALIDATION & COUNT ENFORCEMENT
// ══════════════════════════════════════════════════════════
function initTargetQuestionsControls() {
  const targetInp = $("tCbtTargetQuestions");
  const pills = document.querySelectorAll(".cbt-pill-btn");
  if (!targetInp) return;

  pills.forEach(p => {
    p.onclick = () => {
      targetInp.value = p.dataset.count;
      pills.forEach(btn => btn.classList.toggle("active", btn === p));
      updateTargetStatusBadge();
      if (teacherParsedQuestions.length > 0) {
        renderTeacherReviewQuestions();
      }
    };
  });

  targetInp.oninput = () => {
    const val = targetInp.value.trim();
    pills.forEach(btn => btn.classList.toggle("active", btn.dataset.count === val));
    updateTargetStatusBadge();
    if (teacherParsedQuestions.length > 0) {
      renderTeacherReviewQuestions();
    }
  };
}

function updateTargetStatusBadge() {
  const badge = $("tCbtTargetStatusBadge");
  if (!badge) return;
  const targetVal = $("tCbtTargetQuestions")?.value.trim();
  const targetCount = targetVal ? parseInt(targetVal, 10) : null;
  const detected = (teacherParsedQuestions || []).length;

  if (targetCount === null || isNaN(targetCount) || targetCount <= 0) {
    badge.textContent = detected > 0 ? "⚠️ Set planned question count" : "";
    badge.style.color = "var(--text-muted)";
    return;
  }

  if (detected === 0) {
    badge.textContent = `Target: ${targetCount} questions`;
    badge.style.color = "var(--text-muted)";
    return;
  }

  if (detected === targetCount) {
    badge.textContent = `✓ Target Matched (${detected}/${targetCount})`;
    badge.style.color = "var(--status-good)";
  } else if (detected < targetCount) {
    const diff = targetCount - detected;
    badge.textContent = `⚠️ ${detected}/${targetCount} (${diff} missing)`;
    badge.style.color = "var(--status-fail)";
  } else {
    const diff = detected - targetCount;
    badge.textContent = `⚠️ ${detected}/${targetCount} (${diff} extra)`;
    badge.style.color = "var(--status-fail)";
  }
}

function validateTeacherQuestions() {
  const rawTarget = $("tCbtTargetQuestions")?.value;
  const targetVal = String(rawTarget !== undefined && rawTarget !== null ? rawTarget : "").trim();
  let targetCount = targetVal ? parseInt(targetVal, 10) : null;
  const detectedCount = (teacherParsedQuestions || []).length;

  const issues = [];
  const questionIssuesMap = {}; // idx -> string[]

  // 1. Target Question Count Verification
  if (targetCount === null || isNaN(targetCount) || targetCount <= 0) {
    if (detectedCount > 0 && $("tCbtTargetQuestions")) {
      $("tCbtTargetQuestions").value = detectedCount;
      targetCount = detectedCount;
      const pills = document.querySelectorAll(".cbt-pill-btn");
      pills.forEach(btn => btn.classList.toggle("active", btn.dataset.count === String(detectedCount)));
      updateTargetStatusBadge();
    } else {
      issues.push({
        type: "target_missing",
        title: "Planned Question Count Required",
        message: "Please choose or enter your planned number of questions in Step 1 (e.g. 5, 10, 20, 30) so the system can verify you have not under-set or over-set."
      });
    }
  } else if (detectedCount !== targetCount) {
    if (detectedCount < targetCount) {
      const diff = targetCount - detectedCount;
      issues.push({
        type: "under_count",
        title: "Question Count Under Target",
        message: `Under-setting detected: You planned to set ${targetCount} questions, but only ${detectedCount} question${detectedCount !== 1 ? 's were' : ' was'} detected (${diff} question${diff !== 1 ? 's' : ''} missing).`
      });
    } else {
      const diff = detectedCount - targetCount;
      issues.push({
        type: "over_count",
        title: "Question Count Over Target",
        message: `Over-setting detected: You planned to set ${targetCount} questions, but ${detectedCount} questions were detected (${diff} extra question${diff !== 1 ? 's' : ''} over target).`
      });
    }
  }

  // 2. Question Completeness & Option Integrity Verification
  (teacherParsedQuestions || []).forEach((q, idx) => {
    const qNum = idx + 1;
    const qErrors = [];

    // Prompt text check
    if (!q.text || !q.text.trim()) {
      qErrors.push("Question prompt text is empty");
    }

    // Options check
    const rawOpts = Array.isArray(q.options) ? q.options : (q.optionStrings || []);
    const opts = rawOpts.map(o => (typeof o === "object" && o !== null && o.text !== undefined) ? o.text : String(o));

    if (opts.length < 2) {
      qErrors.push(`Requires at least 2 options (has ${opts.length})`);
    }

    opts.forEach((optText, oIdx) => {
      const letter = String.fromCharCode(65 + oIdx);
      if (!optText || !optText.trim()) {
        qErrors.push(`Option ${letter} has no text (blank)`);
      }
    });

    // Correct Answer check
    const hasValidAnswer = Boolean(
      (q.correctAnswer && q.correctAnswer.trim() && opts.some(o => o.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase())) ||
      (q.correctLetter && /^[A-E]$/i.test(q.correctLetter) && (q.correctLetter.toUpperCase().charCodeAt(0) - 65 < opts.length))
    );

    if (!hasValidAnswer) {
      qErrors.push("Correct answer not selected (Click an option below to mark it as correct)");
    }

    if (qErrors.length > 0) {
      questionIssuesMap[idx] = qErrors;
      qErrors.forEach(errText => {
        issues.push({
          type: "question_incomplete",
          qIdx: idx,
          qNum: qNum,
          title: `Question ${qNum}`,
          message: `Question ${qNum}: ${errText}`
        });
      });
    }
  });

  return {
    valid: issues.length === 0,
    targetCount,
    detectedCount,
    issues,
    questionIssuesMap
  };
}

let wasTeacherExamReady = false;

function isQuestionAnswered(q) {
  if (!q) return false;
  const rawOpts = Array.isArray(q.options) ? q.options : (q.optionStrings || []);
  const opts = rawOpts.map(o => (typeof o === "object" && o !== null && o.text !== undefined) ? o.text : String(o));
  return Boolean(
    (q.correctAnswer && q.correctAnswer.trim() && opts.some(o => o.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase())) ||
    (q.correctLetter && /^[A-E]$/i.test(q.correctLetter) && (q.correctLetter.toUpperCase().charCodeAt(0) - 65 < opts.length))
  );
}

function evaluateTeacherExamReadiness() {
  const val = validateTeacherQuestions();
  const extraIssues = [];

  const subject = $("tCbtSubject") ? $("tCbtSubject").value.trim() : "";
  const assigned = (typeof teacher !== "undefined" && teacher && Array.isArray(teacher.subjects) && teacher.subjects.length > 0)
    ? teacher.subjects.filter(s => s && s.trim())
    : [];

  if (!subject) {
    extraIssues.push({
      type: "meta_missing",
      title: "Subject Required",
      message: "Please select an examination subject in Step 1 before submitting."
    });
  } else if (assigned.length > 0 && !assigned.includes(subject)) {
    extraIssues.push({
      type: "meta_unauthorized",
      title: "Unauthorized Subject",
      message: `Selected subject "${subject}" is outside your assigned subjects (${assigned.join(", ")}).`
    });
  }

  const sClass = $("tCbtClass") ? $("tCbtClass").value.trim() : "";
  if (!sClass) {
    extraIssues.push({
      type: "meta_missing",
      title: "Class Required",
      message: "Please select a target class in Step 1 before submitting."
    });
  }

  const launchDate = $("tCbtLaunchDate") ? $("tCbtLaunchDate").value.trim() : "";
  const gateOpen = $("tCbtGateOpen") ? $("tCbtGateOpen").value.trim() : "";
  const gateClose = $("tCbtGateClose") ? $("tCbtGateClose").value.trim() : "";
  if (!launchDate || !gateOpen || !gateClose) {
    extraIssues.push({
      type: "meta_schedule",
      title: "Schedule Required",
      message: "Please confirm Launch Date, Gate Open, and Gate Close times in Step 1."
    });
  }

  if (teacherEditingReviewQIdx !== null && teacherEditingReviewQIdx >= 0 && teacherEditingReviewQIdx < (teacherParsedQuestions || []).length) {
    extraIssues.push({
      type: "editing_open",
      qIdx: teacherEditingReviewQIdx,
      qNum: teacherEditingReviewQIdx + 1,
      title: `Question ${teacherEditingReviewQIdx + 1}`,
      message: `Question ${teacherEditingReviewQIdx + 1} is currently being edited — click "Save Question" or "Cancel" to continue.`
    });
  }

  let unansweredCount = 0;
  let firstUnansweredIdx = -1;
  (teacherParsedQuestions || []).forEach((q, idx) => {
    if (!isQuestionAnswered(q)) {
      unansweredCount++;
      if (firstUnansweredIdx === -1) firstUnansweredIdx = idx;
    }
  });

  let firstNonAnswerIssueIdx = -1;
  Object.keys(val.questionIssuesMap).forEach(k => {
    const idx = parseInt(k, 10);
    const qErrs = val.questionIssuesMap[idx] || [];
    if (firstNonAnswerIssueIdx === -1 && qErrs.some(e => !e.includes("Correct answer not selected"))) {
      firstNonAnswerIssueIdx = idx;
    }
  });

  const allIssues = [...val.issues, ...extraIssues];
  const totalCount = (teacherParsedQuestions || []).length;
  const verifiedCount = (teacherParsedQuestions || []).filter((q, idx) => {
    const errs = val.questionIssuesMap[idx];
    return !errs || errs.length === 0;
  }).length;

  const ready = Boolean(totalCount > 0 && val.valid && extraIssues.length === 0);

  return {
    ready,
    val,
    extraIssues,
    allIssues,
    unansweredCount,
    firstUnansweredIdx,
    firstNonAnswerIssueIdx,
    verifiedCount,
    totalCount,
    subject,
    sClass
  };
}

function getHeaderScrollOffset() {
  const header = document.querySelector(".app-master-header");
  return (header ? header.getBoundingClientRect().height : 72) + 14;
}

function scrollReviewListToQuestion(qIdx, opts = {}) {
  const reviewCard = $("tCbtReviewCard");
  const listEl = $("tCbtQuestionsList");
  if (!reviewCard || !listEl) return;

  const listStyle = typeof getComputedStyle === "function" ? getComputedStyle(listEl) : null;
  const isInnerScroll = listEl.scrollHeight > listEl.clientHeight + 4 && (!listStyle || /(auto|scroll)/.test(listStyle.overflowY || "auto"));

  const spotlightCard = (targetCard) => {
    if (!targetCard) return;
    if (opts.spotlight) {
      targetCard.classList.remove("cbt-q-card-spotlight");
      void targetCard.offsetWidth;
      targetCard.classList.add("cbt-q-card-spotlight");
      setTimeout(() => targetCard.classList.remove("cbt-q-card-spotlight"), 1450);
    }
    if (opts.focusText) {
      setTimeout(() => {
        const ta = $("teacherReviewEditText");
        if (ta) ta.focus({ preventScroll: true });
      }, 280);
    }
  };

  if (!isInnerScroll) {
    const targetCard = listEl.querySelector(`.cbt-q-card[data-card-q-idx="${qIdx}"]`);
    if (!targetCard) return;
    const targetY = targetCard.getBoundingClientRect().top + window.scrollY - getHeaderScrollOffset();
    window.scrollTo({ top: Math.max(0, targetY), behavior: "smooth" });
    setTimeout(() => spotlightCard(targetCard), 220);
    return;
  }

  const doInnerScroll = () => {
    const targetCard = listEl.querySelector(`.cbt-q-card[data-card-q-idx="${qIdx}"]`);
    if (!targetCard) return;

    const listRect = listEl.getBoundingClientRect();
    const cardRect = targetCard.getBoundingClientRect();
    const desiredTop = listEl.scrollTop + (cardRect.top - listRect.top) - Math.max(12, (listEl.clientHeight - cardRect.height) / 2);
    listEl.scrollTo({ top: Math.max(0, desiredTop), behavior: "smooth" });
    spotlightCard(targetCard);
  };

  const reviewRect = reviewCard.getBoundingClientRect();
  const listRect = listEl.getBoundingClientRect();
  const offset = getHeaderScrollOffset();
  const viewportH = window.innerHeight || document.documentElement.clientHeight || 800;

  // Bring Step 3 into view first if user clicked from above/below
  if (listRect.top < offset || listRect.top > viewportH - 120) {
    const targetY = reviewRect.top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, targetY), behavior: "smooth" });
    setTimeout(doInnerScroll, 300);
  } else {
    doInnerScroll();
  }
}

function revealAndScrollToReviewCard(opts = {}) {
  const reviewCard = $("tCbtReviewCard");
  if (!reviewCard) return;

  reviewCard.style.display = "block";
  reviewCard.classList.remove("cbt-card-revealing", "cbt-card-pulse-highlight");
  void reviewCard.offsetWidth;
  reviewCard.classList.add("cbt-card-pulse-highlight");

  const listEl = $("tCbtQuestionsList");
  if (opts.animateCards && listEl) {
    listEl.scrollTop = 0;
  }

  requestAnimationFrame(() => {
    setTimeout(() => {
      const offset = getHeaderScrollOffset();
      const targetY = reviewCard.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: Math.max(0, targetY), behavior: "smooth" });
      if (opts.targetQIdx !== undefined && opts.targetQIdx !== null) {
        setTimeout(() => scrollReviewListToQuestion(opts.targetQIdx, { spotlight: true, focusText: opts.focusText }), 260);
      }
    }, 45);
  });

  setTimeout(() => {
    reviewCard.classList.remove("cbt-card-pulse-highlight");
  }, 1350);
}

function syncTeacherSubmitDock(readiness, opts = {}) {
  const dock = $("tCbtSubmitDock");
  const metaEl = $("tCbtSubmitDockMeta");
  const chip = $("tCbtReadinessChip");

  if (!readiness || !readiness.totalCount) {
    if (dock) {
      dock.classList.remove("is-visible", "cbt-dock-entering");
      dock.classList.add("is-hidden");
      dock.setAttribute("aria-hidden", "true");
    }
    if (chip) {
      chip.style.display = "none";
      chip.onclick = null;
    }
    wasTeacherExamReady = false;
    return;
  }

  if (chip) {
    chip.style.display = "inline-flex";
    chip.className = "cbt-readiness-chip";
    if (readiness.ready) {
      chip.classList.add("is-ready");
      chip.textContent = `✅ ${readiness.totalCount}/${readiness.totalCount} Ready`;
      chip.title = "All requirements met — Submit button is ready below";
      chip.onclick = null;
    } else if (readiness.unansweredCount > 0 && readiness.firstNonAnswerIssueIdx === -1 && readiness.extraIssues.length === 0) {
      chip.classList.add("is-warning");
      chip.textContent = `👇 ${readiness.unansweredCount} Answer${readiness.unansweredCount === 1 ? "" : "s"} Left`;
      chip.title = `Jump to Question ${readiness.firstUnansweredIdx + 1}`;
      chip.onclick = () => scrollReviewListToQuestion(readiness.firstUnansweredIdx, { spotlight: true });
    } else {
      chip.classList.add("is-error");
      const issueNum = readiness.allIssues.length;
      chip.textContent = `⚠️ ${issueNum} Requirement${issueNum === 1 ? "" : "s"} Left`;
      const jumpIdx = readiness.firstNonAnswerIssueIdx !== -1 ? readiness.firstNonAnswerIssueIdx : readiness.firstUnansweredIdx;
      chip.title = jumpIdx !== -1 ? `Jump to Question ${jumpIdx + 1}` : "See Step 3 checklist above";
      chip.onclick = () => {
        if (jumpIdx !== -1) {
          scrollReviewListToQuestion(jumpIdx, { spotlight: true });
        } else if ($("tCbtValidationStatusCard")) {
          $("tCbtValidationStatusCard").scrollIntoView({ behavior: "smooth", block: "center" });
        }
      };
    }
  }

  if (!dock) return;

  if (!readiness.ready) {
    dock.classList.remove("is-visible", "cbt-dock-entering");
    dock.classList.add("is-hidden");
    dock.setAttribute("aria-hidden", "true");
    wasTeacherExamReady = false;
    return;
  }

  if (metaEl) {
    const subjLabel = readiness.subject ? ` · ${readiness.subject}` : "";
    const clsLabel = readiness.sClass ? ` (${readiness.sClass})` : "";
    metaEl.textContent = `${readiness.totalCount} of ${readiness.totalCount} questions verified${subjLabel}${clsLabel}`;
  }

  const becameReady = !wasTeacherExamReady;
  dock.classList.remove("is-hidden");
  dock.classList.add("is-visible");
  dock.setAttribute("aria-hidden", "false");

  if (becameReady || opts.forceAnimateDock) {
    dock.classList.remove("cbt-dock-entering");
    void dock.offsetWidth;
    dock.classList.add("cbt-dock-entering");
    setTimeout(() => dock.classList.remove("cbt-dock-entering"), 1200);

    if (becameReady && opts.fromInteractiveFix) {
      showToast({
        type: "success",
        title: "🎉 All Requirements Met!",
        message: "Submit button unlocked below — click \"Submit Exam to School Admin\" when ready.",
        duration: 5000
      });
    }
  }

  wasTeacherExamReady = true;
}

function renderTeacherReviewQuestions(renderOpts = {}) {
  const readiness = evaluateTeacherExamReadiness();
  const { val, unansweredCount, firstUnansweredIdx, firstNonAnswerIssueIdx, extraIssues, verifiedCount, totalCount } = readiness;
  updateTargetStatusBadge();

  if ($("tCbtQuestionCount")) {
    $("tCbtQuestionCount").textContent = val.targetCount
      ? `${val.detectedCount} / ${val.targetCount} detected`
      : `${val.detectedCount} detected`;
  }

  // Update Real-Time Quality & Question Count Banner
  const statusCard = $("tCbtValidationStatusCard");
  const pctReady = totalCount > 0 ? Math.round((verifiedCount / totalCount) * 100) : 0;

  if (statusCard) {
    statusCard.style.display = "block";
    if (renderOpts.animateCards) {
      statusCard.classList.remove("cbt-banner-enter");
      void statusCard.offsetWidth;
      statusCard.classList.add("cbt-banner-enter");
    }

    const progressHtml = totalCount > 0 ? `
      <div style="margin-top:8px">
        <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:700;color:var(--text-muted);margin-bottom:4px">
          <span>Verification Progress</span>
          <span>${verifiedCount} / ${totalCount} verified (${pctReady}%)</span>
        </div>
        <div class="cbt-val-progress-track">
          <div class="cbt-val-progress-fill ${readiness.ready ? 'is-complete' : ''}" style="width:${readiness.ready ? 100 : pctReady}%"></div>
        </div>
      </div>
    ` : "";

    if (!readiness.ready) {
      const answerReviewNotice = unansweredCount > 0 ? `
        <div style="background:rgba(245,158,11,0.08);border:1px solid rgba(245,158,11,0.35);border-radius:6px;padding:12px 16px;margin-bottom:10px">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px">
            <span style="font-weight:700;color:#f59e0b;font-size:13.5px">
              ✍️ Teacher Answer Review: ${unansweredCount} of ${val.detectedCount} Question${val.detectedCount !== 1 ? 's' : ''} Need an Answer
            </span>
            <span style="font-size:11px;background:rgba(245,158,11,0.2);color:#d97706;padding:2px 8px;border-radius:10px;font-weight:700">Submit Unlocks When Ready</span>
          </div>
          <p style="margin:6px 0 0 0;font-size:12px;color:var(--text);line-height:1.5">
            Review each question card below and <strong>click the correct option (A, B, C, or D)</strong> to unlock submission.
          </p>
          ${firstUnansweredIdx !== -1 ? `
            <button type="button" class="cbt-jump-btn" data-jump-review-q="${firstUnansweredIdx}">
              👇 Jump to Next Unanswered (Q${firstUnansweredIdx + 1})
            </button>
          ` : ""}
          ${otherIssuesEmptyOrFollows(val, extraIssues) ? progressHtml : ""}
        </div>
      ` : "";

      const questionOtherIssues = val.issues.filter(i => i.type !== "question_incomplete" || !i.message.includes("Correct answer not selected"));
      const combinedOtherIssues = [...questionOtherIssues, ...extraIssues];
      const hasBlankOptionIssue = combinedOtherIssues.some(i => /has no text \(blank\)/i.test(i.message || ""));
      const otherIssuesHtml = combinedOtherIssues.length > 0 ? `
        <div style="background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.3);border-radius:6px;padding:10px 14px;">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:4px">
            <span style="font-weight:700;color:#ef4444;font-size:12.5px">⚠️ Requirements to Fix Before Submitting:</span>
            ${firstNonAnswerIssueIdx !== -1 ? `
              <button type="button" class="cbt-jump-btn is-danger" style="margin-top:0" data-jump-review-q="${firstNonAnswerIssueIdx}">
                👇 Jump to Q${firstNonAnswerIssueIdx + 1}
              </button>
            ` : ""}
          </div>
          <ul style="margin:0 0 0 16px;font-size:12px;color:var(--text);line-height:1.5">
            ${combinedOtherIssues.map(iss => `<li><strong>${esc(iss.title || 'Alert')}:</strong> ${esc(iss.message)}</li>`).join("")}
          </ul>
          ${unansweredCount === 0 ? progressHtml : ""}
          ${hasBlankOptionIssue ? `<div style="margin-top:8px;padding-top:8px;border-top:1px dashed rgba(239,68,68,0.3);font-size:11.5px;color:var(--text-muted)">💡 <strong>Word Equations Tip:</strong> If copying &amp; pasting from a Word viewer dropped equations (fractions, roots, exponents), upload the <strong>.docx file directly</strong> using <em>Upload Exam File</em> so all equations convert automatically.</div>` : ""}
        </div>
      ` : "";

      statusCard.innerHTML = answerReviewNotice + otherIssuesHtml;
    } else {
      statusCard.innerHTML = `
        <div style="background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.3);border-radius:6px;padding:12px 14px;color:#10b981;font-size:13px;font-weight:600">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px">
            <span>✅ Quality Checks Passed: All ${val.detectedCount} of ${val.targetCount} questions, options &amp; details verified!</span>
            <span style="font-size:11px;background:rgba(16,185,129,0.15);padding:2px 8px;border-radius:10px">Submit Ready Below</span>
          </div>
          ${progressHtml}
        </div>
      `;
    }

    // Non-blocking advisory audit for duplicate questions, duplicate options, and 5-option leaks
    if (typeof auditCbtQuestions === "function" && teacherParsedQuestions.length > 0) {
      const qAudit = auditCbtQuestions(teacherParsedQuestions);
      const advItems = [];
      let firstAdvIdx = -1;
      if (qAudit.identicalDuplicates.length > 0) {
        firstAdvIdx = qAudit.identicalDuplicates[0].qNum - 1;
        advItems.push(`<strong>Identical Question Pasted Twice:</strong> ${qAudit.identicalDuplicates.map(d => `Q${d.qNum} = Q${d.firstQNum}`).join(", ")}`);
      }
      if (qAudit.duplicateOptions.length > 0) {
        if (firstAdvIdx < 0) firstAdvIdx = qAudit.duplicateOptions[0].qNum - 1;
        advItems.push(`<strong>Repeated Option Inside Question:</strong> Q${qAudit.duplicateOptions.map(d => `${d.qNum} ("${esc(d.dupValues.join(", "))}")`).join("; Q")}`);
      }
      if (qAudit.badOptionCounts.length > 0) {
        if (firstAdvIdx < 0) firstAdvIdx = qAudit.badOptionCounts[0].qNum - 1;
        advItems.push(`<strong>Option Count ≠ 4:</strong> Q${qAudit.badOptionCounts.map(b => `${b.qNum} (${b.count} options)`).join(", Q")}`);
      }
      if (advItems.length > 0) {
        statusCard.innerHTML += `
          <div style="background:rgba(245,158,11,0.09);border:1px solid rgba(245,158,11,0.35);border-radius:6px;padding:10px 14px;margin-top:8px">
            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:4px">
              <span style="font-weight:700;color:#f59e0b;font-size:12.5px">⚠️ Duplicate &amp; Option Quality Check (Recommended Review):</span>
              ${firstAdvIdx >= 0 ? `<button type="button" class="cbt-jump-btn" style="margin-top:0" data-jump-review-q="${firstAdvIdx}">👇 Inspect Q${firstAdvIdx + 1}</button>` : ""}
            </div>
            <ul style="margin:0 0 0 16px;font-size:12px;color:var(--text);line-height:1.5">
              ${advItems.map(item => `<li>${item}</li>`).join("")}
            </ul>
          </div>
        `;
      }
    }

    statusCard.querySelectorAll("[data-jump-review-q]").forEach(btn => {
      btn.onclick = () => {
        const jumpIdx = parseInt(btn.dataset.jumpReviewQ, 10);
        if (!isNaN(jumpIdx)) scrollReviewListToQuestion(jumpIdx, { spotlight: true });
      };
    });
  }

  const listEl = $("tCbtQuestionsList");
  const prevScrollTop = (!renderOpts.animateCards && listEl) ? listEl.scrollTop : 0;

  if (teacherParsedQuestions.length === 0) {
    if (listEl) {
      listEl.innerHTML = `
        <div style="text-align:center;padding:28px;color:var(--text-muted);background:var(--surface-alt);border:1px dashed var(--border);border-radius:var(--radius)">
          No questions loaded. Click <strong>➕ Add Question</strong> or paste question text in Step 2.
        </div>
      `;
    }
    syncTeacherSubmitDock(readiness, renderOpts);
    return;
  }

  listEl.innerHTML = teacherParsedQuestions.map((q, idx) => {
    const rawOpts = Array.isArray(q.options) ? q.options : (q.optionStrings || []);
    const opts = rawOpts.map(o => (typeof o === "object" && o !== null && o.text !== undefined) ? o.text : String(o));
    const qErrors = val.questionIssuesMap[idx] || [];
    const hasError = qErrors.length > 0;
    const isAnswered = isQuestionAnswered(q);
    const enterCls = (renderOpts.animateCards && idx < 10) ? "cbt-q-card-enter" : "";
    const enterStyle = (renderOpts.animateCards && idx < 10) ? `style="animation-delay:${idx * 32}ms"` : "";
    const isJustUpdated = renderOpts.updatedQIdx === idx;
    const issueBarHtml = (hasError && !isAnswered && qErrors.length > 1) ? `
      <div class="cbt-q-issue-bar">
        <span>⚠️ ${qErrors.filter(e => !e.includes("Correct answer not selected")).map(e => esc(e)).join(" · ")}</span>
      </div>
    ` : "";

    // Normal Review Card
    if (teacherEditingReviewQIdx !== idx) {
      const cleanImg = getCleanImageSrc(q.image);
      const hasImg = Boolean(cleanImg);
      const imgHtml = hasImg ? `
        <div style="margin:8px 0;text-align:center">
          <div style="display:inline-block;background:#ffffff;border:1px solid var(--border);border-radius:6px;padding:6px;box-shadow:0 1px 3px rgba(0,0,0,0.06);text-align:center">
            <img src="${cleanImg}" alt="Question ${idx + 1} Diagram" style="max-height:160px;max-width:100%;object-fit:contain;border-radius:4px;display:block;margin:0 auto;cursor:zoom-in" data-zoom-img="${cleanImg}" title="Click diagram to expand">
            <div style="margin-top:6px;display:flex;gap:10px;justify-content:center;align-items:center">
              <span style="font-size:10px;color:var(--text-muted);cursor:pointer" data-zoom-img="${cleanImg}">🔍 Click to expand</span>
              <span style="color:var(--border)">|</span>
              <button type="button" class="btn-text" style="font-size:11px;color:var(--accent);font-weight:600" data-replace-img="${idx}">🔄 Replace</button>
              <button type="button" class="btn-text" style="font-size:11px;color:var(--status-fail);font-weight:600" data-remove-img="${idx}">🗑️ Remove</button>
            </div>
          </div>
        </div>
      ` : `
        <div style="margin:6px 0">
          <button type="button" class="btn-secondary btn-sm" style="font-size:11px;padding:3px 10px;display:inline-flex;align-items:center;gap:6px" data-add-img="${idx}">
            🖼️ Attach Diagram / Image
          </button>
        </div>
      `;

      return `
        <div class="cbt-q-card ${enterCls} ${!isAnswered ? 'needs-answer' : ''} ${hasError && isAnswered ? 'has-validation-error' : ''}" data-card-q-idx="${idx}" ${enterStyle}>
          <div class="cbt-q-header">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              <span class="cbt-q-num">Question ${idx + 1}</span>
              ${!isAnswered
          ? `<span style="font-size:11px;background:rgba(245,158,11,0.15);color:#d97706;border:1px solid rgba(245,158,11,0.35);padding:2px 8px;border-radius:4px;font-weight:600">⚠️ Click correct answer below</span>`
          : `<span class="${isJustUpdated ? 'cbt-answer-badge-pop' : ''}" style="font-size:11px;background:rgba(16,185,129,0.15);color:#10b981;padding:2px 8px;border-radius:4px;font-weight:700">Answer: ${esc(q.correctLetter || '')}</span>`}
            </div>
            <div class="cbt-q-card-actions" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              <span style="font-size:12px;color:var(--text-muted);font-weight:600">Pts: <strong style="color:var(--accent)">${teacherCbtDefaults.marksPerQuestion || 0.4}</strong></span>
              <button type="button" class="btn-text" data-teacher-edit-review-q="${idx}" style="font-size:12px;color:var(--accent);font-weight:600;cursor:pointer">✏️ Edit</button>
              <button type="button" class="btn-text" data-teacher-del-review-q="${idx}" style="font-size:12px;color:var(--status-fail);font-weight:600;cursor:pointer">🗑️ Delete</button>
            </div>
          </div>
          ${issueBarHtml}
          <div class="cbt-q-text" style="font-weight:600;font-size:14px;color:var(--text);margin-bottom:8px;white-space:pre-wrap;line-height:1.6">${typeof formatCbtQuestionDisplayHtml === "function" ? formatCbtQuestionDisplayHtml(q, { qIdx: idx, canSharePassage: true }) : (typeof formatCbtMathHtml === "function" ? formatCbtMathHtml(q.text) : esc(q.text))}</div>
          ${imgHtml}
          <div class="cbt-options-grid">
            ${opts.map((opt, oIdx) => {
            const letter = String.fromCharCode(65 + oIdx);
            const isEmptyOpt = !opt || !opt.trim();
            const isCorrect = (q.correctAnswer && opt.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase()) || (q.correctLetter === letter);
            return `
                <button type="button" class="cbt-opt-btn ${isCorrect ? 'correct' : ''} ${isCorrect && isJustUpdated ? 'cbt-opt-pop' : ''} ${isEmptyOpt ? 'is-empty-opt' : ''}" data-q-idx="${idx}" data-opt-letter="${letter}" data-opt-text="${esc(opt)}" title="Click to designate ${letter} as the correct answer">
                  <strong>${letter}.</strong>
                  <span>${isEmptyOpt ? '<em style="color:#ef4444">(Blank Option — Enter Text)</em>' : (typeof formatCbtMathHtml === "function" ? formatCbtMathHtml(opt) : esc(opt))}</span>
                  ${isCorrect ? `<span style="margin-left:auto;font-size:11px;font-weight:700">✓ CORRECT</span>` : ''}
                </button>
              `;
          }).join("")}
          </div>
        </div>
      `;
    }

    // Inline Edit Card in Step 3
    const currImg = teacherReviewTempImage !== undefined ? teacherReviewTempImage : q.image;
    return `
      <div class="cbt-q-card q-card-edit" data-card-q-idx="${idx}" style="border:1px solid var(--accent);background:rgba(59,130,246,0.04);padding:16px;border-radius:6px">
        <div class="cbt-q-header" style="margin-bottom:10px">
          <span class="cbt-q-num" style="background:var(--accent);color:#fff">Editing Question ${idx + 1}</span>
          <div style="display:flex;align-items:center;gap:6px">
            <span style="font-size:12px;color:var(--text-muted);font-weight:600">Points:</span>
            <strong style="font-size:12px;color:var(--accent)">${teacherCbtDefaults.marksPerQuestion || 0.4}</strong>
            <span style="font-size:11px;color:var(--text-muted)">(Enforced by Admin)</span>
          </div>
        </div>
        <div style="margin-bottom:10px">
          <label style="font-size:12px;font-weight:600;color:var(--text);display:block;margin-bottom:4px">Question Text:</label>
          <textarea class="cbt-form-input" id="teacherReviewEditText" style="width:100%;min-height:75px;font-size:13px;line-height:1.4">${esc(q.text || "")}</textarea>
        </div>
        
        <div style="margin-bottom:12px">
          <label style="font-size:12px;font-weight:600;color:var(--text);display:block;margin-bottom:4px">Diagram / Image:</label>
          ${currImg ? `
            <div style="margin:8px 0;text-align:center">
              <div style="display:inline-block;background:#ffffff;border:1px solid var(--border);border-radius:6px;padding:6px;box-shadow:0 1px 3px rgba(0,0,0,0.06);text-align:center">
                <img src="${getCleanImageSrc(currImg)}" alt="Diagram" style="max-height:160px;max-width:100%;object-fit:contain;border-radius:4px;display:block;margin:0 auto">
                <div style="margin-top:6px;display:flex;gap:12px;justify-content:center">
                  <button type="button" class="btn-text" style="font-size:11px;color:var(--accent);font-weight:600" id="teacherReviewChangeImgBtn">🔄 Change Diagram</button>
                  <button type="button" class="btn-text" style="font-size:11px;color:var(--status-fail);font-weight:600" id="teacherReviewRemoveImgBtn">🗑️ Remove Diagram</button>
                </div>
              </div>
            </div>
          ` : `
            <button type="button" class="btn btn-secondary btn-sm" id="teacherReviewAttachImgBtn" style="font-size:11px;padding:4px 10px;display:inline-flex;align-items:center;gap:6px">
              🖼️ Attach Diagram / Image
            </button>
          `}
        </div>

        <div style="margin-bottom:10px">
          <label style="font-size:12px;font-weight:600;color:var(--text);display:block;margin-bottom:6px">Options &amp; Correct Answer (Click "Mark as Correct" for the right answer):</label>
          <div style="display:flex;flex-direction:column;gap:8px" id="teacherReviewEditOptionsList">
            ${['A', 'B', 'C', 'D'].map((letter, oIdx) => {
      const optVal = opts[oIdx] !== undefined ? opts[oIdx] : "";
      const isCorrect = currentTeacherReviewCorrectLetter === letter;
      return `
                <div class="cbt-edit-opt-row">
                  <strong style="width:20px;font-size:13px;color:var(--text)">${letter}.</strong>
                  <input type="text" class="cbt-form-input teacher-review-opt-input" data-letter="${letter}" data-opt-idx="${oIdx}" value="${esc(optVal)}" placeholder="Option ${letter}" style="flex:1;min-width:140px;font-size:13px;padding:6px 10px">
                  <button type="button" class="btn btn-sm ${isCorrect ? 'btn-good' : 'btn-secondary'} teacher-review-set-correct-btn" data-letter="${letter}" style="font-size:11px;padding:4px 10px;white-space:nowrap">
                    ${isCorrect ? '✓ Correct Answer' : 'Mark as Correct'}
                  </button>
                </div>
              `;
    }).join("")}
          </div>
        </div>

        <div class="cbt-edit-actions" style="margin-top:14px;display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn btn-secondary btn-sm" id="teacherReviewCancelEditBtn">Cancel</button>
          <button type="button" class="btn-primary btn-sm" id="teacherReviewSaveQBtn" data-save-idx="${idx}" style="width:auto">💾 Save Question</button>
        </div>
      </div>
    `;
  }).join("");

  // Allow clicking an option to designate it as the correct answer
  document.querySelectorAll("[data-q-idx]").forEach(btn => {
    btn.onclick = () => {
      const qIdx = parseInt(btn.dataset.qIdx, 10);
      const letter = btn.dataset.optLetter;
      const optText = btn.dataset.optText;
      teacherParsedQuestions[qIdx].correctLetter = letter;
      teacherParsedQuestions[qIdx].correctAnswer = optText;
      teacherParsedQuestions[qIdx].isDefaultAnswer = false;
      renderTeacherReviewQuestions({ updatedQIdx: qIdx, fromInteractiveFix: true });
    };
  });

  // Edit in Step 3
  document.querySelectorAll("[data-teacher-edit-review-q]").forEach(btn => {
    btn.onclick = () => {
      const idx = parseInt(btn.dataset.teacherEditReviewQ, 10);
      teacherEditingReviewQIdx = idx;
      const q = teacherParsedQuestions[idx];
      teacherReviewTempImage = q.image || null;
      const rawOpts = Array.isArray(q.options) ? q.options : (q.optionStrings || []);
      const opts = rawOpts.map(o => (typeof o === "object" && o !== null && o.text !== undefined) ? o.text : String(o));
      let cLetter = q.correctLetter;
      if (!cLetter && q.correctAnswer) {
        const foundIdx = opts.findIndex(o => o.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase());
        if (foundIdx >= 0) cLetter = String.fromCharCode(65 + foundIdx);
      }
      currentTeacherReviewCorrectLetter = cLetter || "A";
      renderTeacherReviewQuestions();
    };
  });

  // Delete in Step 3
  document.querySelectorAll("[data-teacher-del-review-q]").forEach(btn => {
    btn.onclick = () => {
      const idx = parseInt(btn.dataset.teacherDelReviewQ, 10);
      if (!confirm(`Remove Question ${idx + 1} from review list?`)) return;
      teacherParsedQuestions.splice(idx, 1);
      if (teacherEditingReviewQIdx === idx) {
        teacherEditingReviewQIdx = null;
        teacherReviewTempImage = undefined;
      } else if (teacherEditingReviewQIdx > idx) {
        teacherEditingReviewQIdx--;
      }
      renderTeacherReviewQuestions();
    };
  });

  // Remove image in normal review card
  document.querySelectorAll("[data-remove-img]").forEach(btn => {
    btn.onclick = () => {
      const qIdx = parseInt(btn.dataset.removeImg, 10);
      if (teacherParsedQuestions[qIdx]) {
        teacherParsedQuestions[qIdx].image = null;
        renderTeacherReviewQuestions();
      }
    };
  });

  // Add / Replace image file picker trigger in normal review card
  document.querySelectorAll("[data-add-img], [data-replace-img]").forEach(btn => {
    btn.onclick = () => {
      activeTargetQuestionImageIdx = parseInt(btn.dataset.addImg ?? btn.dataset.replaceImg, 10);
      let fileInput = $("tCbtQuestionManualImgInput");
      if (!fileInput) {
        fileInput = document.createElement("input");
        fileInput.type = "file";
        fileInput.id = "tCbtQuestionManualImgInput";
        fileInput.accept = "image/*";
        fileInput.style.display = "none";
        document.body.appendChild(fileInput);
      }
      fileInput.onchange = (e) => {
        const f = e.target.files[0];
        if (!f || activeTargetQuestionImageIdx === null) return;
        const r = new FileReader();
        r.onload = async (ev) => {
          const opt = await optimizeImageBase64(ev.target.result, 750, 0.82);
          if (teacherParsedQuestions[activeTargetQuestionImageIdx]) {
            teacherParsedQuestions[activeTargetQuestionImageIdx].image = opt;
            renderTeacherReviewQuestions();
          }
        };
        r.readAsDataURL(f);
        e.target.value = "";
      };
      fileInput.click();
    };
  });

  // Edit Mode Handlers for Step 3
  if (teacherEditingReviewQIdx !== null) {
    document.querySelectorAll(".teacher-review-set-correct-btn").forEach(b => {
      b.onclick = () => {
        currentTeacherReviewCorrectLetter = b.dataset.letter;
        document.querySelectorAll(".teacher-review-set-correct-btn").forEach(btn => {
          const isCurr = btn.dataset.letter === currentTeacherReviewCorrectLetter;
          btn.className = `btn btn-sm ${isCurr ? 'btn-good' : 'btn-secondary'} teacher-review-set-correct-btn`;
          btn.textContent = isCurr ? '✓ Correct Answer' : 'Mark as Correct';
        });
      };
    });

    const attachBtn = $("teacherReviewAttachImgBtn") || $("teacherReviewChangeImgBtn");
    if (attachBtn) {
      attachBtn.onclick = () => {
        let fileInput = $("tCbtQuestionManualImgInput");
        if (!fileInput) {
          fileInput = document.createElement("input");
          fileInput.type = "file";
          fileInput.id = "tCbtQuestionManualImgInput";
          fileInput.accept = "image/*";
          fileInput.style.display = "none";
          document.body.appendChild(fileInput);
        }
        fileInput.onchange = (e) => {
          const f = e.target.files[0];
          if (!f) return;
          const r = new FileReader();
          r.onload = async (ev) => {
            teacherReviewTempImage = await optimizeImageBase64(ev.target.result, 750, 0.82);
            renderTeacherReviewQuestions();
          };
          r.readAsDataURL(f);
          e.target.value = "";
        };
        fileInput.click();
      };
    }

    if ($("teacherReviewRemoveImgBtn")) {
      $("teacherReviewRemoveImgBtn").onclick = () => {
        teacherReviewTempImage = null;
        renderTeacherReviewQuestions();
      };
    }

    if ($("teacherReviewCancelEditBtn")) {
      $("teacherReviewCancelEditBtn").onclick = () => {
        teacherEditingReviewQIdx = null;
        teacherReviewTempImage = undefined;
        renderTeacherReviewQuestions();
      };
    }

    if ($("teacherReviewSaveQBtn")) {
      $("teacherReviewSaveQBtn").onclick = () => {
        const qIdx = parseInt($("teacherReviewSaveQBtn").dataset.saveIdx, 10);
        const newText = ($("teacherReviewEditText")?.value || "").trim();
        if (!newText) {
          showToast({
            type: "warning",
            title: "Question Text Required",
            message: "Question prompt text cannot be empty."
          });
          return;
        }
        const optInputs = document.querySelectorAll(".teacher-review-opt-input");
        const cleanOpt = (typeof stripCbtOptionPrefix === "function")
          ? stripCbtOptionPrefix
          : (s) => String(s == null ? "" : s).replace(/^\(?\s*[A-Ea-e]\s*[\.\)]\s+/, "").trim();
        const newOptions = Array.from(optInputs).map(inp => cleanOpt(inp.value || ""));
        const selectedLetter = currentTeacherReviewCorrectLetter || "A";
        const correctIdx = ["A", "B", "C", "D", "E"].indexOf(selectedLetter);
        const newCorrect = (correctIdx >= 0 && newOptions[correctIdx]) ? newOptions[correctIdx] : "";
        const newPts = teacherCbtDefaults.marksPerQuestion || 0.4;

        const targetQ = teacherParsedQuestions[qIdx];
        targetQ.text = newText;
        if (typeof splitCbtPassageAndPrompt === "function") {
          const splitRes = splitCbtPassageAndPrompt(newText);
          targetQ.passage = splitRes.passage;
          targetQ.prompt = splitRes.prompt;
        } else {
          targetQ.passage = "";
          targetQ.prompt = newText;
        }
        targetQ.options = newOptions.map((text, oIdx) => ({ letter: String.fromCharCode(65 + oIdx), text }));
        targetQ.optionStrings = newOptions;
        targetQ.correctAnswer = newCorrect;
        targetQ.correctLetter = newCorrect ? selectedLetter : "";
        targetQ.points = newPts;
        if (teacherReviewTempImage !== undefined) {
          targetQ.image = teacherReviewTempImage;
        }

        teacherEditingReviewQIdx = null;
        teacherReviewTempImage = undefined;
        renderTeacherReviewQuestions({ updatedQIdx: qIdx, fromInteractiveFix: true });
      };
    }
  }

  // Copy reading passage to a chosen question range (e.g. "1-5")
  document.querySelectorAll("[data-apply-passage-q]").forEach(btn => {
    btn.onclick = (e) => {
      e.stopPropagation();
      const srcIdx = parseInt(btn.dataset.applyPassageQ, 10);
      const srcQ = teacherParsedQuestions[srcIdx];
      if (!srcQ) return;
      const srcSplit = typeof splitCbtPassageAndPrompt === "function" ? splitCbtPassageAndPrompt(srcQ) : { passage: srcQ.passage || "", prompt: srcQ.text || "" };
      const passageToCopy = (srcSplit.passage || "").trim();
      if (!passageToCopy) return;
      const defaultEnd = Math.min(teacherParsedQuestions.length, srcIdx + 5);
      const ans = prompt(`Apply Question ${srcIdx + 1}'s Reading Passage to which question range?\n(Example: ${srcIdx + 1}-${defaultEnd})`, `${srcIdx + 1}-${defaultEnd}`);
      if (!ans) return;
      const rm = ans.match(/(\d+)\s*(?:to|si|–|—|-)\s*(\d+)/i);
      const single = !rm ? ans.match(/^\s*(\d+)\s*$/) : null;
      let startQ = rm ? parseInt(rm[1], 10) : (single ? srcIdx + 1 : 0);
      let endQ = rm ? parseInt(rm[2], 10) : (single ? parseInt(single[1], 10) : 0);
      if (!startQ || !endQ || endQ < startQ) return;
      startQ = Math.max(1, startQ);
      endQ = Math.min(teacherParsedQuestions.length, endQ);

      for (let k = startQ - 1; k <= endQ - 1; k++) {
        const qItem = teacherParsedQuestions[k];
        if (!qItem) continue;
        const curSplit = typeof splitCbtPassageAndPrompt === "function" ? splitCbtPassageAndPrompt(qItem) : { passage: qItem.passage || "", prompt: qItem.text || "" };
        const cleanPrompt = curSplit.prompt || qItem.text || "";
        qItem.passage = passageToCopy;
        qItem.prompt = cleanPrompt;
        qItem.text = cleanPrompt ? `${passageToCopy}\n\n${cleanPrompt}` : passageToCopy;
      }
      renderTeacherReviewQuestions();
      showToast({
        type: "success",
        title: "Passage Applied",
        message: `Attached reading passage to Questions ${startQ}–${endQ}.`
      });
    };
  });

  // Lightbox click for diagrams
  document.querySelectorAll("[data-zoom-img]").forEach(el => {
    el.onclick = (e) => {
      e.stopPropagation();
      const src = el.dataset.zoomImg;
      if ($("cbtLightboxImg") && $("cbtImageLightboxModal")) {
        $("cbtLightboxImg").src = src;
        $("cbtImageLightboxModal").classList.add("open");
      }
    };
  });

  if (prevScrollTop > 0 && listEl) {
    listEl.scrollTop = Math.min(prevScrollTop, listEl.scrollHeight);
  }
  syncTeacherSubmitDock(readiness, renderOpts);
}

function otherIssuesEmptyOrFollows(val, extraIssues) {
  const questionOtherIssues = (val.issues || []).filter(i => i.type !== "question_incomplete" || !i.message.includes("Correct answer not selected"));
  return questionOtherIssues.length === 0 && (!extraIssues || extraIssues.length === 0);
}

if ($("tCbtAddReviewQBtn")) {
  $("tCbtAddReviewQBtn").onclick = () => {
    const newQ = {
      num: teacherParsedQuestions.length + 1,
      text: "",
      image: null,
      options: [
        { letter: "A", text: "" },
        { letter: "B", text: "" },
        { letter: "C", text: "" },
        { letter: "D", text: "" }
      ],
      optionStrings: ["", "", "", ""],
      correctLetter: "A",
      correctAnswer: "",
      points: teacherCbtDefaults.marksPerQuestion || 0.4
    };
    teacherParsedQuestions.push(newQ);
    teacherEditingReviewQIdx = teacherParsedQuestions.length - 1;
    teacherReviewTempImage = null;
    currentTeacherReviewCorrectLetter = "A";
    const wasHidden = $("tCbtReviewCard") && $("tCbtReviewCard").style.display === "none";
    renderTeacherReviewQuestions();
    if (wasHidden) {
      revealAndScrollToReviewCard({ targetQIdx: teacherEditingReviewQIdx, focusText: true });
    } else {
      scrollReviewListToQuestion(teacherEditingReviewQIdx, { spotlight: true, focusText: true });
    }
  };
}

// Submit Exam to Supabase for Admin
$("tCbtSubmitBtn").onclick = async () => {
  if (!teacherParsedQuestions.length) {
    if ($("tCbtRawText") && $("tCbtRawText").value.trim()) {
      parseTeacherCbtText();
    }
    if (!teacherParsedQuestions.length) {
      showToast({
        type: "warning",
        title: "No Questions Provided",
        message: "Please upload or paste questions and click 'Parse & Review Questions' first."
      });
      return;
    }
  }

  // Strict Question Count & Completeness Validation
  const readinessCheck = evaluateTeacherExamReadiness();
  if (!readinessCheck.val.valid) {
    const unansweredCount = readinessCheck.unansweredCount;

    const errMsg = unansweredCount > 0
      ? `${unansweredCount} question${unansweredCount !== 1 ? 's do' : ' does'} not have an answer selected. Please review each question in Step 3 and click the correct option (A, B, C, or D) before submitting.`
      : "Please fix the question count and completeness issues before submitting to the administrator:";

    showToast({
      type: "error",
      title: "Teacher Review Required",
      message: errMsg,
      duration: 8500
    });

    const firstErr = document.querySelector(".cbt-q-card.needs-answer, .cbt-q-card.has-validation-error");
    if (firstErr) {
      firstErr.scrollIntoView({ behavior: "smooth", block: "center" });
    } else if ($("tCbtValidationStatusCard")) {
      $("tCbtValidationStatusCard").scrollIntoView({ behavior: "smooth", block: "center" });
    }
    return;
  }

  // Soft confirmation if identical duplicate questions or duplicate options exist
  if (typeof auditCbtQuestions === "function") {
    const qAudit = auditCbtQuestions(teacherParsedQuestions);
    const warnings = [];
    if (qAudit.identicalDuplicates.length > 0) {
      warnings.push(`• Identical repeated questions: ${qAudit.identicalDuplicates.map(d => `Q${d.qNum} matches Q${d.firstQNum}`).join(", ")}`);
    }
    if (qAudit.duplicateOptions.length > 0) {
      warnings.push(`• Repeated options inside: Q${qAudit.duplicateOptions.map(d => d.qNum).join(", Q")}`);
    }
    if (warnings.length > 0 && !confirm(`⚠️ Quality Notice Before Submitting:\n\n${warnings.join("\n")}\n\nClick Cancel to review and fix these questions, or OK to submit as-is.`)) {
      return;
    }
  }

  const subject = $("tCbtSubject") ? $("tCbtSubject").value.trim() : "";
  const assigned = (teacher && Array.isArray(teacher.subjects) && teacher.subjects.length > 0)
    ? teacher.subjects.filter(s => s && s.trim())
    : [];

  if (!subject) {
    showToast({
      type: "warning",
      title: "Subject Required",
      message: "Please select a subject from your assigned subjects before submitting."
    });
    $("tCbtSubmitBtn").disabled = false;
    $("tCbtSubmitBtn").textContent = "🚀 Submit Exam to School Admin";
    return;
  }

  if (assigned.length > 0 && !assigned.includes(subject)) {
    showToast({
      type: "error",
      title: "Unauthorized Subject",
      message: `You are only authorized to upload exams for your assigned subjects: ${assigned.join(", ")}.`
    });
    $("tCbtSubmitBtn").disabled = false;
    $("tCbtSubmitBtn").textContent = "🚀 Submit Exam to School Admin";
    return;
  }
  const sClass = $("tCbtClass") ? $("tCbtClass").value.trim() : "Year 7";
  const title = ($("tCbtTitle")?.value.trim() || `${subject} ${activeCbtExamTerm}`).toUpperCase();
  const duration = parseInt($("tCbtDuration")?.value || teacherCbtDefaults.duration, 10) || 30;
  const pts = parseFloat($("tCbtPoints")?.value) || teacherCbtDefaults.marksPerQuestion || 0.4;

  $("tCbtSubmitBtn").disabled = true;
  $("tCbtSubmitBtn").textContent = "Checking existing exams...";

  // 1. Check if an exam for this Subject + Class + Term was already submitted
  let existingMatch = null;
  try {
    const allSubs = await window.dbClient.getSubmissions();
    const normSub = (subject || "").toLowerCase().trim();
    const normClass = (sClass || "").toLowerCase().trim();
    const normTerm = (activeCbtExamTerm || "").toLowerCase().trim();

    existingMatch = (allSubs || []).find(sub => {
      const sSub = (sub.subjectName || "").toLowerCase().trim();
      const sCls = (sub.className || "").toLowerCase().trim();
      const sTrm = (sub.termName || "").toLowerCase().trim();
      return sSub === normSub && sCls === normClass && (sTrm === normTerm || !sTrm || !normTerm);
    });
  } catch (err) {
    console.warn("Could not check existing submissions:", err);
  }

  let isUpdate = false;
  let version = 1;
  let examId = generateObjectId();

  if (existingMatch) {
    const curVer = existingMatch.version || 1;
    const nextVer = curVer + 1;
    let prevDate = "previously";
    if (existingMatch.createdAt) {
      try {
        prevDate = new Date(existingMatch.createdAt).toLocaleDateString("en-GB", {
          day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit"
        });
      } catch (e) { }
    }
    const prevQCount = existingMatch.numberOfQuestions || (existingMatch.questions ? existingMatch.questions.length : 0);

    const proceed = confirm(
      `⚠️ EXISTING EXAM FOUND!\n\n` +
      `An exam for "${subject}" (${sClass} - ${activeCbtExamTerm}) was already submitted on ${prevDate} with ${prevQCount} questions (Version ${curVer}).\n\n` +
      `Submitting now will:\n` +
      `• OVERWRITE & update this exam to Version ${nextVer}\n` +
      `• Replace previous questions with your ${teacherParsedQuestions.length} newly parsed questions\n` +
      `• Mark the submission as "🔄 Re-uploaded (v${nextVer})" so the School Admin is alerted\n\n` +
      `Do you want to proceed and update the exam?`
    );

    if (!proceed) {
      $("tCbtSubmitBtn").disabled = false;
      $("tCbtSubmitBtn").textContent = "🚀 Submit Exam to School Admin";
      return;
    }

    isUpdate = true;
    version = nextVer;
    examId = existingMatch.examId || existingMatch.docId || existingMatch.id || examId;
  }

  $("tCbtSubmitBtn").textContent = isUpdate ? "Updating exam for admin..." : "Submitting to admin...";

  try {
    const classInfo = resolveCbtClass(sClass);
    const subjectInfo = resolveCbtSubject(subject);
    const subjectId = subjectInfo.id;
    const classId = classInfo.id;

    const cleanOptSubmit = (typeof stripCbtOptionPrefix === "function")
      ? stripCbtOptionPrefix
      : (s) => String(s == null ? "" : s).replace(/^\(?\s*[A-Ea-e]\s*[\.\)]\s+/, "").trim();

    const formattedQuestions = teacherParsedQuestions.map(q => {
      const cleanOpts = (q.optionStrings || []).map(cleanOptSubmit);
      const cleanAns = cleanOptSubmit(q.correctAnswer || "");
      return {
        _id: { $oid: generateObjectId() },
        text: q.text,
        image: q.image || null,
        options: cleanOpts,
        correctAnswer: cleanAns,
        points: pts,
        test_id: { $oid: examId },
        subject: { $oid: subjectId },
        class: { $oid: classId },
        __v: 0
      };
    });

    const cleanUser = (teacher.username || teacher.name || "teacher").toLowerCase().replace(/[^a-z0-9]/g, "");

    const launchDate = $("tCbtLaunchDate")?.value || new Date().toISOString().slice(0, 10);
    const gateOpen = $("tCbtGateOpen")?.value || "08:00";
    const gateClose = $("tCbtGateClose")?.value || "20:00";
    const shuffle = $("tCbtShuffleToggle") ? $("tCbtShuffleToggle").checked : true;

    // When teachers set an exam, all class arms are automatically assigned.
    // Admin is the only one who can view and edit assigned arms.
    const selectedArms = (classInfo && Array.isArray(classInfo.arms)) ? [...classInfo.arms] : [];

    const subPayload = {
      examId: examId,
      docId: examId,
      title: title,
      subjectName: subject,
      subjectId: subjectId,
      className: sClass,
      classId: classId,
      termName: activeCbtExamTerm,
      duration: duration,
      marksPerQuestion: pts,
      teacherName: teacher.name || teacher.username,
      teacherUser: cleanUser,
      numberOfQuestions: formattedQuestions.length,
      questions: formattedQuestions,
      launchDate: launchDate,
      examDate: launchDate,
      startDate: { $date: new Date(launchDate + "T00:00:00.000Z").toISOString() },
      startTime: gateOpen,
      endTime: gateClose,
      gateOpen: gateOpen,
      gateClose: gateClose,
      shuffle: shuffle,
      selectedArms: selectedArms,
      arm: selectedArms.map(a => ({ "$oid": a })),
      createdAt: existingMatch?.createdAt || new Date().toISOString(),
      lastUpdated: isUpdate ? new Date().toISOString() : null,
      isUpdate: isUpdate,
      version: version,
      status: isUpdate ? "Updated by Teacher" : "Ready for Admin"
    };

    try {
      await window.dbClient.saveSubmission(examId, subPayload);
    } catch (sbErr) {
      console.error("Supabase submit error:", sbErr);
      throw sbErr;
    }

    // Alert School Administrator via In-App Announcements
    if (window.dbClient && typeof window.dbClient.addTeacherAnnouncement === "function") {
      try {
        await window.dbClient.addTeacherAnnouncement({
          title: isUpdate ? `🔄 Re-uploaded: ${subject} (${sClass})` : `📝 CBT Exam Uploaded: ${subject} (${sClass})`,
          category: isUpdate ? "cbt_reupload" : "exam_upload",
          target: "admin",
          targetSubject: subject,
          targetClass: sClass,
          message: isUpdate
            ? `${teacher.name || "Subject Teacher"} has re-uploaded/updated exam questions for ${subject} (${sClass} - ${activeCbtExamTerm}). Updated to Version ${version} (${formattedQuestions.length} questions).`
            : `${teacher.name || "Subject Teacher"} has uploaded questions for ${subject} (${sClass} - ${activeCbtExamTerm}) with ${formattedQuestions.length} questions.`,
          author: teacher.name || "Subject Teacher"
        });
      } catch (annErr) {
        console.warn("Announcement log error on CBT submit:", annErr);
      }
    }

    // Send OneSignal device push notification to Admin
    dispatchOneSignalPushToAdmin({
      title: isUpdate ? `🔄 CBT Exam Re-uploaded: ${subject}` : `📝 New CBT Exam: ${subject}`,
      message: isUpdate
        ? `${teacher.name || "Teacher"} re-uploaded questions for ${subject} (${sClass} - ${activeCbtExamTerm}) · Version ${version} (${formattedQuestions.length} questions).`
        : `${teacher.name || "Teacher"} uploaded new questions for ${subject} (${sClass} - ${activeCbtExamTerm}) with ${formattedQuestions.length} questions.`
    }).catch(e => console.warn("Admin push error:", e));

    // Clear and hide Step 3 review section so questions do not linger after submission!
    $("tCbtReviewCard").style.display = "none";
    $("tCbtQuestionsList").innerHTML = "";
    $("tCbtRawText").value = "";
    $("tCbtTitle").value = "";
    if ($("tCbtValidationStatusCard")) $("tCbtValidationStatusCard").style.display = "none";
    teacherParsedQuestions = [];
    teacherEditingReviewQIdx = null;
    teacherReviewTempImage = undefined;
    wasTeacherExamReady = false;
    updateTargetStatusBadge();
    syncTeacherSubmitDock(null);

    // Show clean success notification banner and scroll into view
    $("tCbtSuccessTitle").textContent = isUpdate
      ? `🔄 "${title}" Updated to Version ${version}!`
      : `🎉 "${title}" Successfully Submitted!`;
    $("tCbtSuccessMsg").textContent = isUpdate
      ? `Questions updated to Version ${version} (${formattedQuestions.length} Questions). The administrator has been alerted of this re-upload.`
      : `Scheduled for Launch: ${launchDate} (${gateOpen} – ${gateClose}) · ${formattedQuestions.length} Questions. The school admin can now export this exam.`;
    $("tCbtSubmitSuccess").style.display = "block";
    $("tCbtSubmitSuccess").scrollIntoView({ behavior: "smooth", block: "center" });

    showToast({
      type: "success",
      title: isUpdate ? `Exam Updated (v${version})!` : "Exam Submitted Successfully!",
      message: isUpdate
        ? `"${title}" has been updated to Version ${version} and flagged for the administrator.`
        : `"${title}" with ${formattedQuestions.length} verified questions has been sent to the administrator.`
    });

    loadTeacherSubmissions();
  } catch (err) {
    showToast({
      type: "error",
      title: "Submission Error",
      message: err.message || "Failed to submit exam. Please try again."
    });
  }

  $("tCbtSubmitBtn").disabled = false;
  $("tCbtSubmitBtn").textContent = "🚀 Submit Exam to School Admin";
};

let teacherManuallySelectedMyExamsTerm = false;

function matchesTeacherSubmissionTerm(sub, targetTerm) {
  if (!targetTerm) return true;
  const norm = s => String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  const normTarget = norm(targetTerm);
  if (!normTarget) return true;

  const subTerm = norm(sub.termName || sub.term || "");
  const subTitle = norm(sub.title || "");

  if (subTerm) {
    if (subTerm === normTarget) return true;
    const isFirstTest = normTarget.includes("firsttest");
    const isMidTerm = normTarget.includes("midterm");
    const isFirstTerm = normTarget.includes("firstterm") && !isFirstTest && !isMidTerm;
    const isSecondTerm = normTarget.includes("secondterm") && !normTarget.includes("firsttest") && !normTarget.includes("midterm");
    const isThirdTerm = normTarget.includes("thirdterm") && !normTarget.includes("firsttest") && !normTarget.includes("midterm");
    if (isFirstTest && subTerm.includes("firsttest")) return true;
    if (isMidTerm && subTerm.includes("midterm")) return true;
    if (isFirstTerm && subTerm.includes("firstterm") && !subTerm.includes("firsttest") && !subTerm.includes("midterm")) return true;
    if (isSecondTerm && subTerm.includes("secondterm") && !subTerm.includes("firsttest") && !subTerm.includes("midterm")) return true;
    if (isThirdTerm && subTerm.includes("thirdterm") && !subTerm.includes("firsttest") && !subTerm.includes("midterm")) return true;
    return false;
  }

  return subTitle.includes(normTarget);
}

// Load previous submissions by this teacher
function renderTeacherSubmissions() {
  const termFilterSel = $("tCbtMyExamsTermFilter");
  let activeFilterTerm = "";

  if (termFilterSel) {
    const prevVal = termFilterSel.value;
    const termSet = new Set();
    if (activeCbtExamTerm) termSet.add(activeCbtExamTerm);
    (teacherSubmissions || []).forEach(sub => {
      if (sub.termName && sub.termName.trim()) termSet.add(sub.termName.trim().toUpperCase());
    });
    const sortedTerms = Array.from(termSet);
    termFilterSel.innerHTML = `<option value="">All terms</option>` + sortedTerms.map(t => `<option value="${esc(t)}">${esc(t)}</option>`).join("");

    if (teacherManuallySelectedMyExamsTerm && (prevVal === "" || sortedTerms.includes(prevVal))) {
      termFilterSel.value = prevVal;
    } else if (activeCbtExamTerm) {
      const matched = findMatchingTeacherTerm(sortedTerms, activeCbtExamTerm) || activeCbtExamTerm;
      termFilterSel.value = matched;
    }
    activeFilterTerm = (termFilterSel.value || "").trim();

    if (!termFilterSel.dataset.wired) {
      termFilterSel.dataset.wired = "1";
      termFilterSel.onchange = () => {
        teacherManuallySelectedMyExamsTerm = true;
        renderTeacherSubmissions();
      };
    }
  }

  const visibleSubs = activeFilterTerm
    ? (teacherSubmissions || []).filter(sub => matchesTeacherSubmissionTerm(sub, activeFilterTerm))
    : (teacherSubmissions || []);

  if (!visibleSubs.length) {
    const msg = activeFilterTerm
      ? `No exams submitted for <strong>${esc(activeFilterTerm)}</strong> yet. Switch the term filter to "All terms" to view older submissions.`
      : `No exams submitted yet. Parse questions above and click "Submit Exam" to send to the admin.`;
    $("tCbtMyExamsTbody").innerHTML = `<tr><td colspan="8" style="text-align:center;padding:24px;color:var(--text-muted)">${msg}</td></tr>`;
    return;
  }

  $("tCbtMyExamsTbody").innerHTML = visibleSubs.map(sub => {
    const qCount = (Array.isArray(sub.questions) && sub.questions.length > 0) ? sub.questions.length : (Number(sub.numberOfQuestions) || Number(sub.totalQuestions) || 0);
    const rawDate = sub.launchDate || sub.examDate || sub.startDate;
    let launchDisplay = "27 Oct 2026";
    if (rawDate) {
      const dStr = (typeof rawDate === "object" && rawDate.$date) ? rawDate.$date : rawDate;
      const d = new Date(dStr.includes("T") ? dStr : dStr + "T00:00:00");
      if (!isNaN(d.getTime())) launchDisplay = d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
    }
    const timeDisplay = `${sub.startTime || sub.gateOpen || "08:00"} - ${sub.endTime || sub.gateClose || "20:00"}`;
    const shuffleDisplay = sub.shuffle !== false ? "Shuffled" : "Sequential";

    const resolvedSubName = sub.subjectName || (typeof resolveCbtSubject === "function" ? resolveCbtSubject(sub.title || "").name : "") || "-";
    const isUpdated = !!(sub.isUpdate || (sub.version && sub.version > 1) || sub.status === "Updated by Teacher");
    const vNum = sub.version || (isUpdated ? 2 : 1);

    return `
      <tr>
        <td style="font-weight:600">
          <div>${esc(sub.title)}</div>
          ${isUpdated ? `
            <div style="margin-top:3px;">
              <span style="background:rgba(245,158,11,0.15);color:#d97706;border:1px solid rgba(245,158,11,0.3);font-size:10.5px;font-weight:700;padding:2px 7px;border-radius:10px;display:inline-block;">
                🔄 v${vNum} (Updated)
              </span>
            </div>
          ` : ''}
        </td>
        <td>${esc(resolvedSubName)}</td>
        <td>${esc(sub.className || "-")}</td>
        <td>${sub.duration || 30} mins</td>
        <td>${qCount}</td>
        <td style="font-size:12px">
          <strong style="color:var(--accent)">Launch: ${esc(launchDisplay)}</strong>
          <div style="font-size:11px;color:var(--text-muted)">${esc(timeDisplay)} &middot; ${shuffleDisplay}</div>
        </td>
        <td><span style="color:${isUpdated ? 'var(--status-warn, #d97706)' : 'var(--status-good)'};font-weight:600;font-size:12px">&bull; ${esc(sub.status || "Ready")}</span></td>
        <td style="text-align:right">
          <button type="button" class="btn btn-secondary btn-sm" data-preview-teacher-exam="${esc(sub.docId)}" style="margin-right:6px">Preview &amp; Edit</button>
          <button type="button" class="btn-text" data-del-my-exam="${esc(sub.docId)}" style="color:var(--status-fail)">Delete</button>
        </td>
      </tr>
    `;
  }).join("");

  document.querySelectorAll("[data-preview-teacher-exam]").forEach(b => {
    b.onclick = () => openTeacherExamPreview(b.dataset.previewTeacherExam);
  });

  document.querySelectorAll("[data-del-my-exam]").forEach(b => {
    b.onclick = async () => {
      if (!confirm("Are you sure you want to delete this exam submission?")) return;
      try {
        try {
          await window.dbClient.deleteSubmission(b.dataset.delMyExam);
        } catch (sbErr) {
          console.error("Supabase delete error:", sbErr);
          throw sbErr;
        }
        loadTeacherSubmissions();
        showToast({
          type: "success",
          title: "Exam Deleted",
          message: "The exam submission has been deleted."
        });
      } catch (e) {
        showToast({
          type: "error",
          title: "Delete Failed",
          message: e.message || "Could not delete submission."
        });
      }
    };
  });
}

async function loadTeacherSubmissions() {
  if (!teacher) return;
  const cleanUser = (teacher.username || teacher.name || "teacher").toLowerCase().replace(/[^a-z0-9]/g, "");
  $("tCbtMyExamsTbody").innerHTML = `<tr><td colspan="8" style="text-align:center;padding:24px;color:var(--text-muted)">Loading your submissions from Supabase...</td></tr>`;

  try {
    const sbSubs = await window.dbClient.getSubmissions();
    teacherSubmissions = (sbSubs || []).filter(sub => !sub.teacherUser || sub.teacherUser === cleanUser || (sub.teacherName && sub.teacherName === teacher.name));
    teacherSubmissions.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
    renderTeacherSubmissions();
  } catch (err) {
    $("tCbtMyExamsTbody").innerHTML = `<tr><td colspan="8" style="text-align:center;padding:20px;color:var(--status-fail)">Failed to load submissions: ${esc(err.message)}</td></tr>`;
  }
}
$("tCbtRefreshMyExamsBtn").onclick = loadTeacherSubmissions;

// ══════════════════════════════════════════════════════════════
// TEACHER SUBMITTED EXAM PREVIEW & EDIT SYSTEM
// ══════════════════════════════════════════════════════════════
let activeTeacherPreviewSub = null;
let originalTeacherPreviewQuestions = [];
let teacherSubmittedEditingQIdx = null;
let teacherSubmittedTempImage = undefined;
let currentTeacherSubmittedCorrectLetter = "A";
let teacherSubmittedHasUnsavedChanges = false;
let teacherSubmittedEditedQuestionIndices = new Set();

function updateTeacherPreviewPendingUI() {
  const bar = $("teacherPreviewPendingBar");
  const text = $("teacherPreviewPendingText");
  const bottomBtn = $("teacherPreviewSaveBottomBtn");
  const count = teacherSubmittedEditedQuestionIndices.size;
  if (bar) {
    if (teacherSubmittedHasUnsavedChanges) {
      bar.style.display = "flex";
      if (text) {
        text.textContent = count > 0
          ? `You have unsaved changes in ${count} question${count > 1 ? 's' : ''}. Click "Save Changes" to apply.`
          : `You have unsaved question changes. Click "Save Changes" to apply.`;
      }
    } else {
      bar.style.display = "none";
    }
  }
  if (bottomBtn) {
    bottomBtn.style.display = teacherSubmittedHasUnsavedChanges ? "inline-block" : "none";
  }
}

async function saveTeacherSubmittedQuestionsToCloud(msg) {
  if (!activeTeacherPreviewSub) return;
  try {
    // Strip temporary draft edit flags
    if (Array.isArray(activeTeacherPreviewSub.questions)) {
      activeTeacherPreviewSub.questions.forEach(q => {
        delete q._isDraftEdited;
      });
    }

    const qCount = activeTeacherPreviewSub.questions.length;
    activeTeacherPreviewSub.numberOfQuestions = qCount;
    activeTeacherPreviewSub.isUpdate = true;
    activeTeacherPreviewSub.version = (activeTeacherPreviewSub.version || 1) + 1;
    activeTeacherPreviewSub.status = "Updated by Teacher";
    activeTeacherPreviewSub.lastUpdated = new Date().toISOString();

    try {
      await window.dbClient.saveSubmission(activeTeacherPreviewSub.docId, activeTeacherPreviewSub);
    } catch (sbErr) {
      console.error("Supabase save error:", sbErr);
      throw sbErr;
    }

    const found = teacherSubmissions.find(s => s.docId === activeTeacherPreviewSub.docId);
    if (found) {
      found.questions = activeTeacherPreviewSub.questions;
      found.numberOfQuestions = qCount;
      found.isUpdate = true;
      found.version = activeTeacherPreviewSub.version;
      found.status = "Updated by Teacher";
      found.lastUpdated = activeTeacherPreviewSub.lastUpdated;
    }
    loadTeacherSubmissions();

    // Alert School Administrator via In-App Announcement (single consolidated notice)
    if (window.dbClient && typeof window.dbClient.addTeacherAnnouncement === "function") {
      try {
        await window.dbClient.addTeacherAnnouncement({
          title: `✏️ Questions Edited: ${activeTeacherPreviewSub.title || "Exam"}`,
          category: "cbt_reupload",
          target: "admin",
          targetSubject: activeTeacherPreviewSub.subjectName || "",
          targetClass: activeTeacherPreviewSub.className || "",
          message: `${teacher.name || "Subject Teacher"} edited questions in "${activeTeacherPreviewSub.title || "Exam"}" (${activeTeacherPreviewSub.className || ""} - ${activeTeacherPreviewSub.termName || ""}). Updated to Version ${activeTeacherPreviewSub.version} (${qCount} questions).`,
          author: teacher.name || "Subject Teacher"
        });
      } catch (e) {
        console.warn("Announcement log error on question edit:", e);
      }
    }

    // Push notification to Admin (single consolidated alert)
    dispatchOneSignalPushToAdmin({
      title: `✏️ CBT Exam Edited: ${activeTeacherPreviewSub.subjectName || activeTeacherPreviewSub.title}`,
      message: `${teacher.name || "Teacher"} edited questions in ${activeTeacherPreviewSub.title || "Exam"} (${activeTeacherPreviewSub.className || ""} - ${activeTeacherPreviewSub.termName || ""}) · v${activeTeacherPreviewSub.version}.`
    }).catch(e => console.warn("Admin push error:", e));

    const notice = $("teacherPreviewNotice");
    if (notice) {
      notice.textContent = `✓ ${msg} (v${activeTeacherPreviewSub.version} saved)`;
      notice.style.display = "block";
      setTimeout(() => { notice.style.display = "none"; }, 3500);
    }
  } catch (err) {
    showToast({
      type: "error",
      title: "Cloud Save Failed",
      message: err.message || "Failed to save changes to cloud."
    });
    throw err;
  }
}

async function handleSaveTeacherAllChanges() {
  if (!activeTeacherPreviewSub || !teacherSubmittedHasUnsavedChanges) return;
  const saveBtns = [$("teacherPreviewSaveAllBtn"), $("teacherPreviewSaveBottomBtn")].filter(Boolean);
  saveBtns.forEach(b => { b.disabled = true; b.textContent = "Saving..."; });

  try {
    await saveTeacherSubmittedQuestionsToCloud(`All changes saved successfully.`);
    originalTeacherPreviewQuestions = JSON.parse(JSON.stringify(activeTeacherPreviewSub.questions || []));
    teacherSubmittedHasUnsavedChanges = false;
    teacherSubmittedEditedQuestionIndices.clear();
    updateTeacherPreviewPendingUI();
    renderTeacherSubmittedPreviewQuestions();
    showToast({
      type: "success",
      title: "Changes Saved",
      message: "All exam question modifications have been saved."
    });
  } catch (err) {
    showToast({
      type: "error",
      title: "Save Failed",
      message: err.message || "Failed to save changes."
    });
  } finally {
    saveBtns.forEach(b => { b.disabled = false; b.textContent = "💾 Save Changes"; });
  }
}

function handleDiscardTeacherChanges() {
  if (!confirm("Discard all unsaved edits made during this session?")) return;
  if (activeTeacherPreviewSub && originalTeacherPreviewQuestions.length) {
    activeTeacherPreviewSub.questions = JSON.parse(JSON.stringify(originalTeacherPreviewQuestions));
  }
  teacherSubmittedEditingQIdx = null;
  teacherSubmittedTempImage = undefined;
  teacherSubmittedHasUnsavedChanges = false;
  teacherSubmittedEditedQuestionIndices.clear();
  updateTeacherPreviewPendingUI();
  renderTeacherSubmittedPreviewQuestions();
  showToast({ type: "info", title: "Edits Discarded", message: "Restored to saved version." });
}

function handleCloseTeacherPreviewModal() {
  if (teacherSubmittedHasUnsavedChanges) {
    if (!confirm("You have unsaved changes. Discard changes and close?")) {
      return;
    }
    if (activeTeacherPreviewSub && originalTeacherPreviewQuestions.length) {
      activeTeacherPreviewSub.questions = JSON.parse(JSON.stringify(originalTeacherPreviewQuestions));
    }
    teacherSubmittedHasUnsavedChanges = false;
    teacherSubmittedEditedQuestionIndices.clear();
  }
  teacherSubmittedEditingQIdx = null;
  teacherSubmittedTempImage = undefined;
  $("teacherExamPreviewModal").classList.remove("open");
}

async function openTeacherExamPreview(docId) {
  try { await loadTeacherCbtDefaults(); } catch (e) { }
  const sub = teacherSubmissions.find(s => s.docId === docId);
  if (!sub) return;
  if ((!Array.isArray(sub.questions) || !sub.questions.length) && sub.numberOfQuestions > 0) {
    if (window.dbClient && window.dbClient.getSubmission && sub.docId) {
      try {
        const full = await window.dbClient.getSubmission(sub.docId);
        if (full && Array.isArray(full.questions)) sub.questions = full.questions;
      } catch (e) {
        console.warn('Could not load questions for teacher preview:', e);
      }
    }
  }
  activeTeacherPreviewSub = sub;
  originalTeacherPreviewQuestions = JSON.parse(JSON.stringify(sub.questions || []));
  teacherSubmittedEditingQIdx = null;
  teacherSubmittedTempImage = undefined;
  teacherSubmittedHasUnsavedChanges = false;
  teacherSubmittedEditedQuestionIndices.clear();
  updateTeacherPreviewPendingUI();

  $("teacherPreviewModalTitle").textContent = sub.title || "Exam Questions Preview & Edit";
  $("teacherPreviewModalFootnote").textContent = `Offline Exam ID: ${sub.examId || sub.docId}`;

  renderTeacherSubmittedPreviewQuestions();
  $("teacherExamPreviewModal").classList.add("open");
}

function renderTeacherSubmittedPreviewQuestions() {
  if (!activeTeacherPreviewSub) return;
  const questions = activeTeacherPreviewSub.questions || [];

  const adminMarks = (activeTeacherPreviewSub.marksPerQuestion !== undefined && activeTeacherPreviewSub.marksPerQuestion !== null && !isNaN(Number(activeTeacherPreviewSub.marksPerQuestion)))
    ? Number(activeTeacherPreviewSub.marksPerQuestion)
    : (teacherCbtDefaults.marksPerQuestion || 0.4);

  if ($("teacherPreviewCountDisplay")) {
    $("teacherPreviewCountDisplay").textContent = `Questions (${questions.length})`;
  }
  const resolvedSubName = activeTeacherPreviewSub.subjectName || (typeof resolveCbtSubject === "function" ? resolveCbtSubject(activeTeacherPreviewSub.title || "").name : "") || "—";
  const totalExamMarks = (questions.length * adminMarks).toFixed(1).replace(/\.0$/, "");
  if ($("teacherPreviewModalMeta")) {
    $("teacherPreviewModalMeta").textContent = `Subject: ${resolvedSubName} · Class: ${activeTeacherPreviewSub.className || "All"} · Duration: ${activeTeacherPreviewSub.duration || 30} mins · Marks/Q: ${adminMarks} · Total: ${questions.length} questions (${totalExamMarks} marks)`;
  }

  if (questions.length === 0) {
    $("teacherPreviewQuestionsList").innerHTML = `
      <div style="text-align:center;padding:32px;color:var(--text-muted);background:var(--surface-alt);border:1px dashed var(--border);border-radius:var(--radius)">
        No questions in this exam yet. Click <strong>➕ Add Question</strong> above to create one.
      </div>
    `;
    return;
  }

  $("teacherPreviewQuestionsList").innerHTML = questions.map((q, idx) => {
    const rawOpts = Array.isArray(q.options) ? q.options : (q.optionStrings || []);
    const opts = rawOpts.map(o => (typeof o === "object" && o !== null && o.text !== undefined) ? o.text : String(o));

    if (teacherSubmittedEditingQIdx !== idx) {
      const cleanImg = getCleanImageSrc(q.image);
      const imgHtml = cleanImg ? `
        <div style="margin:8px 0;text-align:center">
          <div style="display:inline-block;background:#ffffff;border:1px solid var(--border);border-radius:6px;padding:6px;box-shadow:0 1px 3px rgba(0,0,0,0.06);text-align:center">
            <img src="${cleanImg}" alt="Question ${idx + 1} diagram" style="max-height:160px;max-width:100%;object-fit:contain;border-radius:4px;display:block;margin:0 auto;cursor:zoom-in" data-zoom-img="${cleanImg}" title="Click diagram to expand">
            <div style="font-size:10px;color:var(--text-muted);margin-top:4px;cursor:pointer" data-zoom-img="${cleanImg}">🔍 Click diagram to expand</div>
          </div>
        </div>
      ` : '';
      return `
        <div class="q-card${q._isDraftEdited ? ' q-card-draft-edited' : ''}">
          <div class="q-card-head">
            <div style="display:flex;align-items:center;gap:8px">
              <span class="q-badge">Question ${idx + 1}</span>
              ${q._isDraftEdited ? `<span class="badge-pill" style="font-size:10.5px;background:rgba(245,158,11,0.15);color:#d97706;border:1px solid rgba(245,158,11,0.3);padding:2px 7px;border-radius:10px;font-weight:700">✏️ Modified</span>` : ''}
            </div>
            <div style="display:flex;align-items:center;gap:12px">
              <span style="font-size:12px;color:var(--text-muted);font-weight:600">Pts: <strong style="color:var(--accent)">${adminMarks}</strong></span>
              <button type="button" class="btn-text" data-teacher-edit-q="${idx}" style="font-size:12px;color:var(--accent);font-weight:600;cursor:pointer">✏️ Edit</button>
              <button type="button" class="btn-text" data-teacher-del-q="${idx}" style="font-size:12px;color:var(--status-fail);font-weight:600;cursor:pointer">🗑️ Delete</button>
            </div>
          </div>
          <div style="font-weight:600;font-size:14px;color:var(--text);margin-bottom:8px;white-space:pre-wrap;line-height:1.6">${typeof formatCbtQuestionDisplayHtml === "function" ? formatCbtQuestionDisplayHtml(q) : (typeof formatCbtMathHtml === "function" ? formatCbtMathHtml(q.text || "") : esc(q.text || ""))}</div>
          ${imgHtml}
          <div class="q-options-grid">
            ${opts.map((opt, oIdx) => {
        const letter = String.fromCharCode(65 + oIdx);
        const isCorrect = (q.correctAnswer && opt.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase()) || (q.correctLetter === letter);
        return `
                <div class="q-option-item ${isCorrect ? 'correct' : ''}">
                  <strong style="color:${isCorrect ? 'var(--status-good)' : 'var(--text-muted)'}">${letter}.</strong>
                  <span>${typeof formatCbtMathHtml === "function" ? formatCbtMathHtml(opt) : esc(opt)}</span>
                  ${isCorrect ? `<span style="margin-left:auto;font-size:11px;font-weight:700">✓ CORRECT</span>` : ''}
                </div>
              `;
      }).join("")}
          </div>
        </div>
      `;
    }

    // Inline edit mode
    const currImg = teacherSubmittedTempImage !== undefined ? teacherSubmittedTempImage : q.image;
    return `
      <div class="q-card q-card-edit">
        <div class="q-card-head">
          <span class="q-badge" style="background:var(--accent);color:#fff">Editing Question ${idx + 1}</span>
          <div style="display:flex;align-items:center;gap:6px">
            <span style="font-size:12px;color:var(--text-muted);font-weight:600">Points:</span>
            <strong style="font-size:12px;color:var(--accent)">${adminMarks}</strong>
            <span style="font-size:11px;color:var(--text-muted)">(Enforced by Admin)</span>
          </div>
        </div>
        <div style="margin-bottom:10px">
          <label style="font-size:12px;font-weight:600;color:var(--text);display:block;margin-bottom:4px">Question Text:</label>
          <textarea class="cbt-form-input" id="teacherSubEditQText" style="width:100%;min-height:75px;font-size:13px;line-height:1.4">${esc(q.text || "")}</textarea>
        </div>
        
        <div style="margin-bottom:12px">
          <label style="font-size:12px;font-weight:600;color:var(--text);display:block;margin-bottom:4px">Diagram / Image:</label>
          ${currImg ? `
            <div style="margin:8px 0;text-align:center">
              <div style="display:inline-block;background:#ffffff;border:1px solid var(--border);border-radius:6px;padding:6px;box-shadow:0 1px 3px rgba(0,0,0,0.06);text-align:center">
                <img src="${getCleanImageSrc(currImg)}" alt="Diagram" style="max-height:160px;max-width:100%;object-fit:contain;border-radius:4px;display:block;margin:0 auto">
                <div style="margin-top:6px;display:flex;gap:12px;justify-content:center">
                  <button type="button" class="btn-text" style="font-size:11px;color:var(--accent);font-weight:600" id="teacherSubChangeImgBtn">🔄 Change Diagram</button>
                  <button type="button" class="btn-text" style="font-size:11px;color:var(--status-fail);font-weight:600" id="teacherSubRemoveImgBtn">🗑️ Remove Diagram</button>
                </div>
              </div>
            </div>
          ` : `
            <button type="button" class="btn btn-secondary btn-sm" id="teacherSubAttachImgBtn" style="font-size:11px;padding:4px 10px;display:inline-flex;align-items:center;gap:6px">
              🖼️ Attach Diagram / Image
            </button>
          `}
        </div>

        <div style="margin-bottom:10px">
          <label style="font-size:12px;font-weight:600;color:var(--text);display:block;margin-bottom:6px">Options &amp; Correct Answer (Click "Mark as Correct" for the right answer):</label>
          <div style="display:flex;flex-direction:column;gap:8px" id="teacherSubEditOptionsList">
            ${['A', 'B', 'C', 'D'].map((letter, oIdx) => {
      const optVal = opts[oIdx] !== undefined ? opts[oIdx] : "";
      const isCorrect = currentTeacherSubmittedCorrectLetter === letter;
      return `
                <div style="display:flex;align-items:center;gap:8px">
                  <strong style="width:20px;font-size:13px;color:var(--text)">${letter}.</strong>
                  <input type="text" class="cbt-form-input teacher-sub-opt-input" data-letter="${letter}" data-opt-idx="${oIdx}" value="${esc(optVal)}" placeholder="Option ${letter}" style="flex:1;font-size:13px;padding:6px 10px">
                  <button type="button" class="btn btn-sm ${isCorrect ? 'btn-good' : 'btn-secondary'} teacher-sub-set-correct-btn" data-letter="${letter}" style="font-size:11px;padding:4px 10px;white-space:nowrap">
                    ${isCorrect ? '✓ Correct Answer' : 'Mark as Correct'}
                  </button>
                </div>
              `;
    }).join("")}
          </div>
        </div>

        <div style="margin-top:14px;display:flex;justify-content:flex-end;gap:8px">
          <button type="button" class="btn btn-secondary btn-sm" id="teacherSubCancelEditBtn">Cancel</button>
          <button type="button" class="btn btn-sm btn-primary" id="teacherSubSaveQBtn" data-save-idx="${idx}">✓ Done</button>
        </div>
      </div>
    `;
  }).join("");

  // Attach button events
  document.querySelectorAll("[data-teacher-edit-q]").forEach(btn => {
    btn.onclick = () => {
      const idx = parseInt(btn.dataset.teacherEditQ, 10);
      teacherSubmittedEditingQIdx = idx;
      const q = questions[idx];
      teacherSubmittedTempImage = q.image || null;
      const rawOpts = Array.isArray(q.options) ? q.options : (q.optionStrings || []);
      const opts = rawOpts.map(o => (typeof o === "object" && o !== null && o.text !== undefined) ? o.text : String(o));
      let cLetter = q.correctLetter;
      if (!cLetter && q.correctAnswer) {
        const foundIdx = opts.findIndex(o => o.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase());
        if (foundIdx >= 0) cLetter = String.fromCharCode(65 + foundIdx);
      }
      currentTeacherSubmittedCorrectLetter = cLetter || "A";
      renderTeacherSubmittedPreviewQuestions();
    };
  });

  document.querySelectorAll("[data-teacher-del-q]").forEach(btn => {
    btn.onclick = () => {
      const idx = parseInt(btn.dataset.teacherDelQ, 10);
      if (!confirm(`Are you sure you want to delete Question ${idx + 1}?`)) return;
      activeTeacherPreviewSub.questions.splice(idx, 1);
      if (teacherSubmittedEditingQIdx === idx) {
        teacherSubmittedEditingQIdx = null;
        teacherSubmittedTempImage = undefined;
      } else if (teacherSubmittedEditingQIdx > idx) {
        teacherSubmittedEditingQIdx--;
      }
      teacherSubmittedHasUnsavedChanges = true;
      teacherSubmittedEditedQuestionIndices.add("del_" + Date.now());
      updateTeacherPreviewPendingUI();
      renderTeacherSubmittedPreviewQuestions();
    };
  });

  if (teacherSubmittedEditingQIdx !== null) {
    document.querySelectorAll(".teacher-sub-set-correct-btn").forEach(b => {
      b.onclick = () => {
        currentTeacherSubmittedCorrectLetter = b.dataset.letter;
        document.querySelectorAll(".teacher-sub-set-correct-btn").forEach(btn => {
          const isCurr = btn.dataset.letter === currentTeacherSubmittedCorrectLetter;
          btn.className = `btn btn-sm ${isCurr ? 'btn-good' : 'btn-secondary'} teacher-sub-set-correct-btn`;
          btn.textContent = isCurr ? '✓ Correct Answer' : 'Mark as Correct';
        });
      };
    });

    const attachBtn = $("teacherSubAttachImgBtn") || $("teacherSubChangeImgBtn");
    if (attachBtn) {
      attachBtn.onclick = () => {
        let fileInput = $("teacherSubPreviewImgInput");
        if (!fileInput) {
          fileInput = document.createElement("input");
          fileInput.type = "file";
          fileInput.id = "teacherSubPreviewImgInput";
          fileInput.accept = "image/*";
          fileInput.style.display = "none";
          document.body.appendChild(fileInput);
        }
        fileInput.onchange = (e) => {
          const file = e.target.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = async (ev) => {
            teacherSubmittedTempImage = await optimizeImageBase64(ev.target.result, 750, 0.82);
            renderTeacherSubmittedPreviewQuestions();
          };
          reader.readAsDataURL(file);
          e.target.value = "";
        };
        fileInput.click();
      };
    }

    if ($("teacherSubRemoveImgBtn")) {
      $("teacherSubRemoveImgBtn").onclick = () => {
        teacherSubmittedTempImage = null;
        renderTeacherSubmittedPreviewQuestions();
      };
    }

    if ($("teacherSubCancelEditBtn")) {
      $("teacherSubCancelEditBtn").onclick = () => {
        teacherSubmittedEditingQIdx = null;
        teacherSubmittedTempImage = undefined;
        renderTeacherSubmittedPreviewQuestions();
      };
    }

    if ($("teacherSubSaveQBtn")) {
      $("teacherSubSaveQBtn").onclick = () => {
        const qIdx = parseInt($("teacherSubSaveQBtn").dataset.saveIdx, 10);
        const newText = ($("teacherSubEditQText")?.value || "").trim();
        if (!newText) {
          showToast({
            type: "warning",
            title: "Question Text Required",
            message: "Question prompt text cannot be empty."
          });
          return;
        }
        const optInputs = document.querySelectorAll(".teacher-sub-opt-input");
        const newOptions = Array.from(optInputs).map(inp => (inp.value || "").trim());
        const selectedLetter = currentTeacherSubmittedCorrectLetter || "A";
        const correctIdx = ["A", "B", "C", "D"].indexOf(selectedLetter);
        const newCorrect = (correctIdx >= 0 && newOptions[correctIdx]) ? newOptions[correctIdx] : newOptions[0];
        const adminMarks = (activeTeacherPreviewSub.marksPerQuestion !== undefined && activeTeacherPreviewSub.marksPerQuestion !== null && !isNaN(Number(activeTeacherPreviewSub.marksPerQuestion)))
          ? Number(activeTeacherPreviewSub.marksPerQuestion)
          : (teacherCbtDefaults.marksPerQuestion || 0.4);
        const newPts = adminMarks;

        const targetQ = activeTeacherPreviewSub.questions[qIdx];
        targetQ.text = newText;
        targetQ.options = newOptions;
        targetQ.optionStrings = newOptions;
        targetQ.correctAnswer = newCorrect;
        targetQ.correctLetter = selectedLetter;
        targetQ.points = newPts;
        if (teacherSubmittedTempImage !== undefined) {
          targetQ.image = teacherSubmittedTempImage;
        }
        targetQ._isDraftEdited = true;

        teacherSubmittedEditingQIdx = null;
        teacherSubmittedTempImage = undefined;
        teacherSubmittedHasUnsavedChanges = true;
        teacherSubmittedEditedQuestionIndices.add(qIdx);

        updateTeacherPreviewPendingUI();
        renderTeacherSubmittedPreviewQuestions();
      };
    }
  }

  // Lightbox click for diagrams in teacher preview
  document.querySelectorAll("[data-zoom-img]").forEach(el => {
    el.onclick = (e) => {
      e.stopPropagation();
      const src = el.dataset.zoomImg;
      if ($("cbtLightboxImg") && $("cbtImageLightboxModal")) {
        $("cbtLightboxImg").src = src;
        $("cbtImageLightboxModal").classList.add("open");
      }
    };
  });
}

if ($("teacherPreviewAddQuestionBtn")) {
  $("teacherPreviewAddQuestionBtn").onclick = () => {
    if (!activeTeacherPreviewSub) return;
    if (!Array.isArray(activeTeacherPreviewSub.questions)) {
      activeTeacherPreviewSub.questions = [];
    }
    const adminMarks = (activeTeacherPreviewSub.marksPerQuestion !== undefined && activeTeacherPreviewSub.marksPerQuestion !== null && !isNaN(Number(activeTeacherPreviewSub.marksPerQuestion)))
      ? Number(activeTeacherPreviewSub.marksPerQuestion)
      : (teacherCbtDefaults.marksPerQuestion || 0.4);

    const newQ = {
      _id: { $oid: generateObjectId() },
      text: "",
      image: null,
      options: ["", "", "", ""],
      optionStrings: ["", "", "", ""],
      correctAnswer: "",
      correctLetter: "A",
      points: adminMarks,
      test_id: { $oid: activeTeacherPreviewSub.examId || activeTeacherPreviewSub.docId },
      subject: activeTeacherPreviewSub.subjectId ? { $oid: activeTeacherPreviewSub.subjectId } : null,
      class: activeTeacherPreviewSub.classId ? { $oid: activeTeacherPreviewSub.classId } : null,
      _isDraftEdited: true,
      __v: 0
    };
    activeTeacherPreviewSub.questions.push(newQ);
    const newIdx = activeTeacherPreviewSub.questions.length - 1;
    teacherSubmittedEditingQIdx = newIdx;
    teacherSubmittedTempImage = null;
    currentTeacherSubmittedCorrectLetter = "A";
    teacherSubmittedHasUnsavedChanges = true;
    teacherSubmittedEditedQuestionIndices.add(newIdx);
    updateTeacherPreviewPendingUI();
    renderTeacherSubmittedPreviewQuestions();
  };
}

if ($("teacherPreviewSaveAllBtn")) {
  $("teacherPreviewSaveAllBtn").onclick = handleSaveTeacherAllChanges;
}
if ($("teacherPreviewSaveBottomBtn")) {
  $("teacherPreviewSaveBottomBtn").onclick = handleSaveTeacherAllChanges;
}
if ($("teacherPreviewDiscardBtn")) {
  $("teacherPreviewDiscardBtn").onclick = handleDiscardTeacherChanges;
}
if ($("teacherPreviewModalCloseBtn")) {
  $("teacherPreviewModalCloseBtn").onclick = handleCloseTeacherPreviewModal;
}
if ($("teacherPreviewModalCloseBottomBtn")) {
  $("teacherPreviewModalCloseBottomBtn").onclick = handleCloseTeacherPreviewModal;
}
if ($("teacherExamPreviewModal")) {
  $("teacherExamPreviewModal").onclick = (e) => {
    if (e.target === $("teacherExamPreviewModal")) {
      handleCloseTeacherPreviewModal();
    }
  };
}
if ($("cbtLightboxCloseBtn")) {
  $("cbtLightboxCloseBtn").onclick = () => {
    if ($("cbtImageLightboxModal")) $("cbtImageLightboxModal").classList.remove("open");
  };
}
if ($("cbtImageLightboxModal")) {
  $("cbtImageLightboxModal").onclick = (e) => {
    if (e.target === $("cbtImageLightboxModal")) {
      $("cbtImageLightboxModal").classList.remove("open");
    }
  };
}

function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// ── Session Persistence: Auto-restore on page reload ──
async function autoRestoreTeacherSession() {
  try {
    let saved = null;
    try {
      saved = localStorage.getItem("teacher_session_v1");
    } catch (e) { }
    if (!saved) {
      document.documentElement.classList.remove("restoring-teacher-session");
      if ($login) $login.style.display = "flex";
      if ($app) $app.style.display = "none";
      hideAppLoader();
      return;
    }

    let sess = null;
    try {
      sess = JSON.parse(saved);
    } catch (e) { }
    if (!sess || !sess.username) {
      document.documentElement.classList.remove("restoring-teacher-session");
      if ($login) $login.style.display = "flex";
      if ($app) $app.style.display = "none";
      hideAppLoader();
      return;
    }

    const user = sess.username;
    const clean = user.toLowerCase().replace(/[^a-z0-9]/g, '');

    if ($u) $u.value = user;
    if ($p && sess.pass) $p.value = sess.pass;

    // 1. Initial immediate restore from cached session
    if (sess.teacher) {
      teacher = { ...sess.teacher, username: user };
    } else {
      teacher = TEACHERS[clean] || TEACHERS[user] || { name: user, username: user, subjects: [], classes: [] };
    }

    // Pre-populate allRows from cached data if available for instant fast first render
    const initialCache = getTeacherCache(clean);
    if (initialCache && Array.isArray(initialCache.rows) && initialCache.rows.length > 0) {
      allRows = deduplicateScoreRows(initialCache.rows);
    }

    // Immediately render app shell and dismiss loader (first render!)
    showApp();
    hideAppLoader();

    try {
      await loadData();
      // Crucial: Refresh term tabs, filters, and student table with fresh scores from Supabase!
      buildTermTabs();
      buildFilters();
      render();
    } catch (e) {
      console.warn("Auto-restore loadData failed:", e);
    }

    // 2. Asynchronously verify credentials & permissions against Supabase
    try {
      if (window.dbClient && window.dbClient.getTeacher) {
        const fresh = await window.dbClient.getTeacher(clean);
        if (fresh) {
          const storedPw = fresh.password || "";
          if (sess.pass && storedPw && (storedPw !== sess.pass && storedPw.toLowerCase() !== sess.pass.toLowerCase())) {
            console.warn("Teacher credentials changed remotely. Revoking session.");
            doSignOut();
            if ($msg) $msg.textContent = "Your password has been changed. Please sign in again.";
            return;
          }
          const prevSubjects = (teacher.subjects || []).join(",");
          teacher = { ...fresh, username: user };
          sess.teacher = teacher;
          try { localStorage.setItem("teacher_session_v1", JSON.stringify(sess)); } catch (err) { }
          if ($("who")) $("who").textContent = teacher.name;
          if ($("teacherDrawerWho")) $("teacherDrawerWho").textContent = teacher.name;
          const sl = (teacher.subjects && teacher.subjects.length) ? teacher.subjects.join(", ") : "All subjects";
          const cl = (teacher.classes && teacher.classes.length) ? teacher.classes.join(", ") : "All classes";
          const al = (teacher.arms && teacher.arms.length) ? ` (${teacher.arms.join(", ")})` : "";
          const subText = `${sl} · ${cl}${al}`;
          if ($("subinfo")) $("subinfo").textContent = subText;
          if ($("teacherDrawerSubinfo")) $("teacherDrawerSubinfo").textContent = subText;
          syncTeacherOneSignalTags();

          const newSubjects = (teacher.subjects || []).join(",");
          if (prevSubjects !== newSubjects) {
            buildTermTabs();
            buildFilters();
            render();
          }
        } else {
          // Teacher was deleted or deactivated by admin in Supabase
          console.warn("Teacher account has been removed by administrator. Revoking active session.");
          doSignOut();
          if ($msg) $msg.textContent = "Your teacher account has been removed or deactivated by administration.";
          return;
        }
      } else {
        document.documentElement.classList.remove("restoring-teacher-session");
      }
    } catch (ve) {
      console.warn("Background teacher account validation error:", ve);
    }
  } catch (err) {
    console.warn("autoRestoreTeacherSession error:", err);
    document.documentElement.classList.remove("restoring-teacher-session");
    if ($login) $login.style.display = "flex";
    if ($app) $app.style.display = "none";
  } finally {
    hideAppLoader();
  }
}

// ══════════════════════════════════════════════════════════
// ADMINISTRATIVE ANNOUNCEMENTS & BROADCASTS SYSTEM (TEACHER)
// ══════════════════════════════════════════════════════════

let teacherRawAnnouncements = [];
let teacherNotifEventsInitialized = false;

function getTeacherDismissedNotifKey() {
  const u = (teacher && teacher.username) ? teacher.username.toLowerCase().replace(/[^a-z0-9]/g, "") : "guest";
  return "honeyland_teacher_dismissed_notifs_" + u;
}

function getDismissedNotifIds() {
  try {
    const raw = localStorage.getItem(getTeacherDismissedNotifKey());
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch (e) {
    return new Set();
  }
}

function setDismissedNotifIds(idSet) {
  try {
    localStorage.setItem(getTeacherDismissedNotifKey(), JSON.stringify([...idSet]));
  } catch (e) { }
}

function isNotifForCurrentTeacher(notif) {
  if (!notif) return false;
  // Strictly prevent admin-only and CBT re-upload notifications from reaching ANY teacher!
  if (notif.target === "admin" || notif.category === "cbt_reupload") return false;

  if (!notif.target || notif.target === "all") return true;

  // Subject targeting
  if (notif.target === "subject") {
    if (!notif.targetSubject) return true;
    if (!teacher || !Array.isArray(teacher.subjects) || teacher.subjects.length === 0) return true;
    const sNorm = notif.targetSubject.trim().toLowerCase();
    return teacher.subjects.some(s => s && s.trim().toLowerCase() === sNorm);
  }

  // Class targeting
  if (notif.target === "class") {
    if (!notif.targetClass) return true;
    if (!teacher || !Array.isArray(teacher.classes) || teacher.classes.length === 0) return true;
    const cNorm = notif.targetClass.trim().toLowerCase();
    return teacher.classes.some(c => c && c.trim().toLowerCase() === cNorm);
  }

  return false;
}

function initTeacherAnnouncements() {
  if (teacherNotifEventsInitialized) return;
  teacherNotifEventsInitialized = true;

  const bellBtn = $("teacherNotifBellBtn");
  if (bellBtn) {
    bellBtn.onclick = () => openTeacherNotifModal();
  }

  const mobBtn = $("teacherMobileNotifBtn");
  if (mobBtn) {
    mobBtn.onclick = () => {
      closeTeacherMobileDrawer();
      openTeacherNotifModal();
    };
  }

  const modalCloseBtn = $("teacherNotifModalCloseBtn");
  if (modalCloseBtn) modalCloseBtn.onclick = closeTeacherNotifModal;

  const modalCloseBottomBtn = $("teacherNotifModalCloseBottomBtn");
  if (modalCloseBottomBtn) modalCloseBottomBtn.onclick = closeTeacherNotifModal;

  const modalOverlay = $("teacherNotifModal");
  if (modalOverlay) {
    modalOverlay.onclick = (e) => {
      if (e.target === modalOverlay) closeTeacherNotifModal();
    };
  }

  const resetDismissedBtn = $("teacherClearDismissedBtn");
  if (resetDismissedBtn) {
    resetDismissedBtn.onclick = () => {
      setDismissedNotifIds(new Set());
      loadTeacherAnnouncements();
      showToast({ type: "info", title: "Alerts Restored", message: "All dismissed alerts have been restored to your dashboard." });
    };
  }

  // Periodic polling for new announcements every 30 seconds
  setInterval(() => {
    const appEl = $("app");
    if (appEl && appEl.style.display !== "none" && teacher) {
      loadTeacherAnnouncements();
    }
  }, 30000);
}

function openTeacherNotifModal() {
  const modal = $("teacherNotifModal");
  if (!modal) return;
  modal.style.display = "flex";
  renderTeacherNotifModal();
}

function closeTeacherNotifModal() {
  const modal = $("teacherNotifModal");
  if (!modal) return;
  modal.style.display = "none";
}

async function loadTeacherAnnouncements() {
  try {
    if (window.dbClient && window.dbClient.getTeacherAnnouncements) {
      teacherRawAnnouncements = await window.dbClient.getTeacherAnnouncements();
    } else {
      teacherRawAnnouncements = [];
    }

    const relevant = teacherRawAnnouncements.filter(isNotifForCurrentTeacher);
    const dismissedIds = getDismissedNotifIds();
    const undismissed = relevant.filter(item => !dismissedIds.has(item.id));

    // Update unread badge on bell
    const badge = $("teacherNotifBadge");
    if (badge) {
      badge.textContent = undismissed.length;
      badge.style.display = undismissed.length > 0 ? "flex" : "none";
    }

    const mobBadge = $("teacherMobileNotifBadge");
    if (mobBadge) {
      mobBadge.textContent = undismissed.length;
      mobBadge.style.display = undismissed.length > 0 ? "inline-block" : "none";
    }

    // Render alert banner feed at top of container
    renderTeacherAnnouncementsFeed(undismissed);

    // If modal is open, sync modal body too
    const modal = $("teacherNotifModal");
    if (modal && modal.style.display === "flex") {
      renderTeacherNotifModal();
    }
  } catch (err) {
    console.warn("loadTeacherAnnouncements error:", err);
  }
}

// Helper to normalize author display (defaults legacy / administration notices to Exam Committee)
function getAuthorDisplay(author) {
  if (!author || author === "Academic Administration" || author === "School Administrator") {
    return "Exam Committee";
  }
  return author;
}

function cleanNotifMessage(msg) {
  if (!msg) return "";
  return msg
    .replace(/Academic Administration/g, "Exam Committee")
    .replace(/administrative review/gi, "Exam Committee review")
    .replace(/Administrative Office/g, "Exam Committee")
    .replace(/Administration team/g, "Exam Committee");
}

function renderTeacherAnnouncementsFeed(activeList) {
  const feed = $("teacherAnnouncementsFeed");
  if (!feed) return;

  if (!activeList || activeList.length === 0) {
    feed.style.display = "none";
    feed.innerHTML = "";
    return;
  }

  // Sort pinned first
  const sorted = [...activeList].sort((a, b) => {
    if (a.pinned && !b.pinned) return -1;
    if (!a.pinned && b.pinned) return 1;
    return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
  });

  const categoryLabels = {
    locked_server: { label: "🔒 Locked Room / Server Inaccessible", color: "#dc2626", bg: "rgba(220, 38, 38, 0.12)", border: "rgba(220, 38, 38, 0.35)" },
    missing_class: { label: "⚠️ Missing Class / Incomplete Upload", color: "#f59e0b", bg: "rgba(245, 158, 11, 0.12)", border: "rgba(245, 158, 11, 0.3)" },
    exam_upload: { label: "📝 Exam Upload Notice", color: "#3b82f6", bg: "rgba(59, 130, 246, 0.12)", border: "rgba(59, 130, 246, 0.3)" },
    urgent: { label: "🚨 Urgent Attention", color: "#ef4444", bg: "rgba(239, 68, 68, 0.12)", border: "rgba(239, 68, 68, 0.3)" },
    general: { label: "📢 Academic Announcement", color: "#8b5cf6", bg: "rgba(139, 92, 246, 0.12)", border: "rgba(139, 92, 246, 0.3)" },
    portal: { label: "🛠️ System Notice", color: "#06b6d4", bg: "rgba(6, 182, 212, 0.12)", border: "rgba(6, 182, 212, 0.3)" }
  };

  feed.innerHTML = sorted.map(item => {
    const cat = categoryLabels[item.category] || categoryLabels.general;
    let targetLabel = "👥 All Teachers";
    if (item.target === "subject" && item.targetSubject) {
      targetLabel = `🎯 Department: ${esc(item.targetSubject)}`;
    } else if (item.target === "class" && item.targetClass) {
      targetLabel = `🏫 ${esc(item.targetClass)}`;
    }

    const timeStr = item.createdAt ? new Date(item.createdAt).toLocaleString("en-US", {
      month: "short", day: "numeric", hour: "2-digit", minute: "2-digit"
    }) : "Recent Notice";

    return `
      <div class="teacher-announcement-card category-${esc(item.category || 'general')}" id="tNotifCard_${item.id}">
        <div class="notif-card-header-row" style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:10px;flex-wrap:wrap;">
          <div class="notif-chips-group">
            <span class="notif-category-pill" style="color:${cat.color};background:${cat.bg};border:1px solid ${cat.border};">
              ${cat.label}
            </span>
            <span class="notif-audience-pill">
              ${targetLabel}
            </span>
            ${item.pinned ? `<span class="notif-category-pill" style="color:#ef4444;background:rgba(239,68,68,0.12);border:1px solid rgba(239,68,68,0.3);">📌 PINNED</span>` : ""}
            <span style="font-size:11.5px;color:var(--text-muted);font-weight:500;">${timeStr}</span>
          </div>
          <button type="button" class="notif-dismiss-btn" onclick="dismissTeacherAnnouncement('${item.id}')" title="Mark as read & dismiss from top dashboard">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            <span>Dismiss</span>
          </button>
        </div>

        <h4 style="font-size:15.5px;font-weight:800;color:var(--text);margin-bottom:8px;line-height:1.35;">
          ${esc(item.title)}
        </h4>

        <div style="font-size:13.5px;line-height:1.65;color:var(--text);white-space:pre-wrap;background:var(--surface-alt);padding:12px 16px;border-radius:8px;border:1px solid var(--border-subtle);margin-bottom:10px;word-break:break-word;">
          ${esc(cleanNotifMessage(item.message))}
        </div>

        <div style="font-size:11.5px;color:var(--text-muted);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;padding-top:6px;border-top:1px solid var(--border-subtle);">
          <span>From: <strong>${esc(getAuthorDisplay(item.author))}</strong></span>
          <span style="cursor:pointer;color:var(--text-muted);font-weight:600;text-decoration:underline;" onclick="openTeacherNotifModal()">All notices &raquo;</span>
        </div>
      </div>
    `;
  }).join("");

  feed.style.display = "flex";
}

function renderTeacherNotifModal() {
  const container = $("teacherNotifModalBody");
  if (!container) return;

  const relevant = teacherRawAnnouncements.filter(isNotifForCurrentTeacher);
  const dismissedIds = getDismissedNotifIds();

  if (relevant.length === 0) {
    container.innerHTML = `
      <div style="text-align:center;padding:36px 16px;color:var(--text-muted);">
        <div style="font-size:24px;margin-bottom:8px;">📢</div>
        <div style="font-weight:700;font-size:14px;color:var(--text);">No Announcements Available</div>
        <div style="font-size:12px;margin-top:4px;">No directives or notices have been posted by the Exam Committee for your subjects or classes yet.</div>
      </div>
    `;
    return;
  }

  const categoryLabels = {
    locked_server: { label: "🔒 Locked Room / Server Inaccessible", color: "#dc2626" },
    missing_class: { label: "⚠️ Missing Class / Incomplete Upload", color: "#f59e0b" },
    exam_upload: { label: "📝 Exam Upload Notice", color: "#3b82f6" },
    urgent: { label: "🚨 Urgent Attention", color: "#ef4444" },
    general: { label: "📢 Academic Announcement", color: "#8b5cf6" },
    portal: { label: "🛠️ System Notice", color: "#06b6d4" }
  };

  container.innerHTML = relevant.map(item => {
    const isDismissed = dismissedIds.has(item.id);
    const cat = categoryLabels[item.category] || categoryLabels.general;
    const timeStr = item.createdAt ? new Date(item.createdAt).toLocaleString("en-US", {
      month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit"
    }) : "";

    return `
      <div style="border:1px solid var(--border);border-left:4px solid ${cat.color};border-radius:8px;padding:14px 16px;background:var(--surface);opacity:${isDismissed ? 0.72 : 1};box-shadow:0 2px 8px rgba(0,0,0,0.03);">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;flex-wrap:wrap;">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <span style="font-size:11px;font-weight:700;color:${cat.color};">${cat.label}</span>
            ${item.pinned ? `<span style="font-size:10px;font-weight:800;color:#ef4444;background:rgba(239,68,68,0.1);padding:1px 6px;border-radius:4px;">📌 PINNED</span>` : ""}
            ${isDismissed ? `<span style="font-size:10px;padding:2px 7px;border-radius:4px;background:var(--surface-alt);color:var(--text-muted);font-weight:600;">Read / Dismissed</span>` : `<span style="font-size:10px;padding:2px 7px;border-radius:4px;background:rgba(239,68,68,0.12);color:#ef4444;font-weight:800;">● Unread</span>`}
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span style="font-size:11.5px;color:var(--text-muted);">${timeStr}</span>
            <button type="button" class="btn-text" style="font-size:11.5px;font-weight:700;cursor:pointer;padding:3px 8px;border-radius:4px;border:1px solid var(--border);" onclick="toggleDismissTeacherAnnouncement('${item.id}')">
              ${isDismissed ? "↩ Restore to Feed" : "✓ Dismiss"}
            </button>
          </div>
        </div>

        <div style="font-weight:800;font-size:14.5px;color:var(--text);margin-bottom:6px;line-height:1.35;">
          ${esc(item.title)}
        </div>
        <div style="font-size:13px;line-height:1.6;color:var(--text);white-space:pre-wrap;background:var(--surface-alt);padding:10px 14px;border-radius:6px;border:1px solid var(--border-subtle);word-break:break-word;">
          ${esc(cleanNotifMessage(item.message))}
        </div>
        <div style="font-size:11px;color:var(--text-muted);margin-top:8px;">
          Author: <strong>${esc(getAuthorDisplay(item.author))}</strong>
        </div>
      </div>
    `;
  }).join("");
}

window.dismissTeacherAnnouncement = function (id) {
  const dismissed = getDismissedNotifIds();
  dismissed.add(id);
  setDismissedNotifIds(dismissed);

  // Optimistically animate & remove from banner feed
  const card = $("tNotifCard_" + id);
  if (card) {
    card.style.transition = "all 0.25s ease";
    card.style.opacity = "0";
    card.style.transform = "translateY(-8px)";
    setTimeout(() => {
      card.remove();
      const feed = $("teacherAnnouncementsFeed");
      if (feed && feed.children.length === 0) {
        feed.style.display = "none";
      }
    }, 250);
  }

  // Recalculate badge
  const relevant = teacherRawAnnouncements.filter(isNotifForCurrentTeacher);
  const remaining = relevant.filter(item => !dismissed.has(item.id));
  const badge = $("teacherNotifBadge");
  if (badge) {
    badge.textContent = remaining.length;
    badge.style.display = remaining.length > 0 ? "flex" : "none";
  }
  const mobBadge = $("teacherMobileNotifBadge");
  if (mobBadge) {
    mobBadge.textContent = remaining.length;
    mobBadge.style.display = remaining.length > 0 ? "inline-block" : "none";
  }
};

window.toggleDismissTeacherAnnouncement = function (id) {
  const dismissed = getDismissedNotifIds();
  if (dismissed.has(id)) {
    dismissed.delete(id);
  } else {
    dismissed.add(id);
  }
  setDismissedNotifIds(dismissed);
  loadTeacherAnnouncements();
};

// ══════════════════════════════════════════════════════════
// ONESIGNAL DEVICE PUSH NOTIFICATIONS
// ══════════════════════════════════════════════════════════
let oneSignalTeacherInitialized = false;

function isIOSDevice() {
  return /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

function isStandalonePWA() {
  return window.navigator.standalone === true ||
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
}

function isChromeIOS() {
  return isIOSDevice() && /CriOS/i.test(navigator.userAgent);
}

function openIosPushGuideModal() {
  const modal = $("iosPushGuideModal");
  if (modal) {
    modal.style.display = "flex";
    modal.classList.add("open");
  }
}

function closeIosPushGuideModal() {
  const modal = $("iosPushGuideModal");
  if (modal) {
    modal.classList.remove("open");
    modal.style.display = "none";
  }
}

function syncTeacherOneSignalTags() {
  if (!teacher) return;
  const tUser = (teacher.username || teacher.user || "").toLowerCase().trim();
  if (!tUser) return;

  window.OneSignalDeferred = window.OneSignalDeferred || [];
  OneSignalDeferred.push(async function (OneSignal) {
    try {
      if (typeof OneSignal.login === "function") {
        await OneSignal.login(tUser);
      }
      const tags = {
        role: "teacher",
        username: tUser
      };

      let subList = [];
      if (Array.isArray(teacher.subjects)) {
        subList = teacher.subjects.filter(s => s && s.trim());
      } else if (typeof teacher.subject === "string" && teacher.subject.trim()) {
        subList = [teacher.subject.trim()];
      }

      if (subList.length > 0) {
        tags.subject = subList[0].trim();
        subList.forEach(s => {
          const cleanKey = "sub_" + s.trim().toLowerCase().replace(/[^a-z0-9]/g, "_");
          tags[cleanKey] = "1";
        });
      }

      if (OneSignal.User && typeof OneSignal.User.addTags === "function") {
        OneSignal.User.addTags(tags);
      }
    } catch (e) {
      console.warn("OneSignal syncTeacherOneSignalTags error:", e);
    }
  });
}

// Dispatch push notifications to the school administrator
async function dispatchOneSignalPushToAdmin({ title, message }) {
  try {
    let cfg = null;
    if (window.dbClient && typeof window.dbClient.getOneSignalConfig === "function") {
      try { cfg = await window.dbClient.getOneSignalConfig(); } catch (e) { }
    }
    if (!cfg) {
      try {
        const raw = localStorage.getItem("onesignal_admin_config");
        if (raw) cfg = JSON.parse(raw);
      } catch (e) { }
    }
    const appId = (cfg?.appId || "89e9469f-65f7-48aa-a798-6f6628cf4c5e").trim();
    let restApiKey = (cfg?.restApiKey || "").trim();

    if (!appId || !restApiKey || cfg?.enabled === false) {
      return { success: false, reason: "not_configured" };
    }

    restApiKey = restApiKey.replace(/^["']|["']$/g, "").trim();
    restApiKey = restApiKey.replace(/^(?:Key|Bearer|Basic)\s+/i, "").trim();

    const isLiveVercel = window.location.hostname.includes("vercel.app");
    const pushEndpoint = isLiveVercel ? "/api/send-push" : "https://hlconline.vercel.app/api/send-push";

    const payload = {
      appId,
      restApiKey,
      title: title || "CBT Notice",
      message: message || "",
      target: "admin"
    };

    const resp = await fetch(pushEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await resp.json().catch(() => null);
    return { success: resp.ok, data };
  } catch (err) {
    console.warn("dispatchOneSignalPushToAdmin error:", err);
    return { success: false, error: err.message };
  }
}

async function initTeacherPushNotifications() {
  try {
    let config = null;
    if (window.dbClient && typeof window.dbClient.getOneSignalConfig === "function") {
      try {
        config = await window.dbClient.getOneSignalConfig();
      } catch (e) { }
    }
    if (!config) {
      try {
        const raw = localStorage.getItem("onesignal_admin_config");
        if (raw) config = JSON.parse(raw);
      } catch (e) { }
    }

    const appId = config?.appId || "89e9469f-65f7-48aa-a798-6f6628cf4c5e";
    if (config && config.enabled === false) {
      const banner = $("teacherPushOptInBanner");
      if (banner) banner.style.display = "none";
      const pill = $("teacherPushStatusPill");
      if (pill) pill.style.display = "none";
      return;
    }

    window.OneSignalDeferred = window.OneSignalDeferred || [];
    OneSignalDeferred.push(async function (OneSignal) {
      if (!oneSignalTeacherInitialized) {
        oneSignalTeacherInitialized = true;
        try {
          await OneSignal.init({
            appId: appId,
            allowLocalhostAsSecureOrigin: true,
            notifyButton: { enable: false }
          });
        } catch (e) {
          // Already initialized by head script
        }

        // Sync UI with subscription state
        const isOptedIn = await OneSignal.User.PushSubscription.optedIn;
        updateTeacherPushUI(isOptedIn);

        OneSignal.User.PushSubscription.addEventListener("change", (change) => {
          updateTeacherPushUI(change.current.optedIn);
        });
      }

      // Associate teacher tags for targeted broadcasts across all assigned subjects
      syncTeacherOneSignalTags();
    });

    // Wire Opt-in Prompt Button
    const enableBtn = $("teacherEnablePushBtn");
    if (enableBtn) {
      enableBtn.onclick = async () => {
        // If Chrome on iPhone: Apple doesn't allow push notifications in Chrome for iOS.
        // Copy the link to clipboard and show setup instructions modal.
        if (isChromeIOS()) {
          try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              await navigator.clipboard.writeText(window.location.href);
            }
            showToast({
              type: "info",
              title: "Link Copied!",
              message: "Paste this link into Safari, tap Share ⎋, then 'Add to Home Screen'."
            });
          } catch (e) {
            showToast({
              type: "info",
              title: "Open in Safari",
              message: "Please open this URL in Safari: " + window.location.href
            });
          }
          openIosPushGuideModal();
          return;
        }

        // If regular browser tab on iPhone (Safari):
        // Apple requires web apps to be installed to Home Screen (PWA) before push alerts work.
        if (isIOSDevice() && !isStandalonePWA()) {
          openIosPushGuideModal();
          return;
        }

        // Normal browser or installed PWA (including iOS Home Screen PWA)
        window.OneSignalDeferred = window.OneSignalDeferred || [];
        OneSignalDeferred.push(async function (OneSignal) {
          try {
            await OneSignal.Notifications.requestPermission();
            const isOptedIn = await OneSignal.User.PushSubscription.optedIn;
            updateTeacherPushUI(isOptedIn);
            if (isOptedIn) {
              showToast({
                type: "success",
                title: "Push Notifications Enabled",
                message: "This device will now receive Exam Committee alerts even when your browser is closed."
              });
            }
          } catch (err) {
            console.warn("Push permission request error:", err);
          }
        });
      };
    }

    // Wire Dismiss Button
    const dismissBtn = $("teacherDismissPushPromptBtn");
    if (dismissBtn) {
      dismissBtn.onclick = () => {
        const banner = $("teacherPushOptInBanner");
        if (banner) banner.style.display = "none";
        try {
          localStorage.setItem("honeyland_dismiss_push_prompt", "true");
        } catch (e) { }
      };
    }

    // Wire Status Pill Click
    const pill = $("teacherPushStatusPill");
    if (pill) {
      pill.onclick = () => {
        showToast({
          type: "info",
          title: "Device Push Active",
          message: "Push alerts are active on this device. You will receive notifications even if your browser is closed."
        });
      };
    }

    // Wire iOS Push Guide Modal Buttons
    const iosCloseBtn = $("iosPushGuideCloseBtn");
    if (iosCloseBtn) iosCloseBtn.onclick = closeIosPushGuideModal;
    const iosGotItBtn = $("iosPushGuideGotItBtn");
    if (iosGotItBtn) iosGotItBtn.onclick = closeIosPushGuideModal;
    const iosModal = $("iosPushGuideModal");
    if (iosModal) {
      iosModal.addEventListener("click", (e) => {
        if (e.target === iosModal) closeIosPushGuideModal();
      });
    }
  } catch (err) {
    console.warn("initTeacherPushNotifications error:", err);
  }
}

function updateTeacherPushUI(isOptedIn) {
  const banner = $("teacherPushOptInBanner");
  const pill = $("teacherPushStatusPill");
  const isDismissed = localStorage.getItem("honeyland_dismiss_push_prompt") === "true";

  if (isOptedIn) {
    if (banner) banner.style.display = "none";
    if (pill) {
      pill.style.display = "inline-flex";
      const dot = pill.querySelector(".push-dot");
      const txt = $("teacherPushStatusText");
      if (dot) dot.style.background = "#10b981";
      if (txt) txt.textContent = "Push Active";
    }
  } else {
    if (pill) pill.style.display = "none";
    if (banner && !isDismissed) {
      banner.style.display = "flex";

      const titleEl = $("teacherPushOptInTitle");
      const descEl = $("teacherPushOptInDesc");
      const btnTextEl = $("teacherEnablePushBtnText");
      const iconEl = $("teacherPushOptInIcon");

      if (isChromeIOS()) {
        if (iconEl) iconEl.textContent = "📱";
        if (titleEl) titleEl.textContent = "iPhone Setup: Open in Safari to Enable Alerts";
        if (descEl) descEl.textContent = "Apple blocks push notifications in Chrome for iPhone. Copy this link, open in Safari, and tap 'Add to Home Screen' to activate notifications.";
        if (btnTextEl) btnTextEl.textContent = "📋 Copy Link for Safari";
      } else if (isIOSDevice() && !isStandalonePWA()) {
        if (iconEl) iconEl.textContent = "📲";
        if (titleEl) titleEl.textContent = "iPhone Setup: Add to Home Screen for Alerts";
        if (descEl) descEl.textContent = "On iPhone, Apple permits notifications only when Honeyland is installed to your Home Screen from Safari. Tap below for easy 2-step setup.";
        if (btnTextEl) btnTextEl.textContent = "📖 Show Setup Steps";
      } else {
        if (iconEl) iconEl.textContent = "🔔";
        if (titleEl) titleEl.textContent = "Enable Instant Device Push Alerts";
        if (descEl) descEl.textContent = "Receive real-time vibrations and lock screen popups on your phone or laptop whenever the Exam Committee broadcasts notices—even when your browser is closed.";
        if (btnTextEl) btnTextEl.textContent = "📲 Allow Push Alerts";
      }
    }
  }
}

// Kick off auto-restore
autoRestoreTeacherSession();
