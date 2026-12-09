// ══════════════════════════════════════════════════════════════════════════════
// Supabase Client Configuration & Universal Database Engine
// Sole, Independent Database Engine for Honeyland Schools Results & CBT Portal
// ══════════════════════════════════════════════════════════════════════════════

const SUPABASE_CONFIG = {
  // Project ID: leaxpelbwgdlpfjhdijw (EU West Paris)
  url: "https://leaxpelbwgdlpfjhdijw.supabase.co",
  anonKey: "sb_publishable_p5VX6sRdxq5-DsHh6mC-Aw_YU70wSEw"
};

let _supabaseClient = null;

function getSupabase() {
  if (!_supabaseClient && window.supabase && SUPABASE_CONFIG.url && SUPABASE_CONFIG.anonKey) {
    try {
      const noStoreFetch = typeof fetch === "function"
        ? (input, init) => fetch(input, { ...(init || {}), cache: "no-store" })
        : undefined;
      const clientOpts = noStoreFetch ? { global: { fetch: noStoreFetch } } : undefined;
      _supabaseClient = window.supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey, clientOpts);
    } catch (e) {
      console.warn("Supabase init error:", e);
    }
  }
  return _supabaseClient;
}

// ── CBT Submissions Mappers ──
function extractSelectedArmIds(s) {
  const src = (s && Array.isArray(s.selectedArms) && s.selectedArms.length > 0)
    ? s.selectedArms
    : ((s && Array.isArray(s.arm) && s.arm.length > 0) ? s.arm : []);
  return src.map(a => (a && typeof a === "object" && a.$oid) ? String(a.$oid) : String(a || "").trim()).filter(Boolean);
}

function applyCbtSubmissionArmOverride(mapped, armEntry) {
  if (!mapped || !armEntry) return mapped;
  if (Array.isArray(armEntry.selectedArms) && armEntry.selectedArms.length > 0) {
    mapped.selectedArms = armEntry.selectedArms.map(String);
    mapped.arm = mapped.selectedArms.map(a => ({ "$oid": a }));
  }
  if (armEntry.marksPerQuestion !== undefined && armEntry.marksPerQuestion !== null && !isNaN(Number(armEntry.marksPerQuestion))) {
    mapped.marksPerQuestion = Number(armEntry.marksPerQuestion);
  }
  return mapped;
}

function mapSubToSupabase(s) {
  const docId = s.docId || s.id || s.examId || (typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : String(Date.now()));
  return {
    doc_id: docId,
    exam_id: s.examId || docId,
    title: s.title || "Untitled Exam",
    teacher_name: s.teacherName || s.teacher_name || "",
    teacher_user: (s.teacherUser || s.teacher_user || "").toLowerCase().replace(/[^a-z0-9]/g, ""),
    subject_name: s.subjectName || s.subject_name || "",
    subject_id: s.subjectId || s.subject_id || null,
    class_name: s.className || s.class_name || "All",
    class_id: s.classId || s.class_id || null,
    term_name: s.termName || s.term_name || "",
    term_id: s.termId || s.term_id || null,
    session_name: s.sessionName || s.session_name || "",
    session_id: s.sessionId || s.session_id || null,
    duration: parseInt(s.duration || 30, 10),
    number_of_questions: parseInt(s.numberOfQuestions || (Array.isArray(s.questions) ? s.questions.length : 0), 10),
    questions: Array.isArray(s.questions) ? s.questions : [],
    launch_date: s.launchDate || s.examDate || s.launch_date || "2026-10-27",
    start_time: s.startTime || s.gateOpen || s.start_time || "08:00",
    end_time: s.endTime || s.gateClose || s.end_time || "20:00",
    shuffle: s.shuffle !== undefined ? Boolean(s.shuffle) : true,
    status: s.status || "Ready for Admin",
    updated_at: new Date().toISOString()
  };
}

function mapSubFromSupabase(row) {
  const qs = Array.isArray(row.questions) ? row.questions : [];
  const firstPoint = qs.length && qs[0] && qs[0].points !== undefined && qs[0].points !== null && !isNaN(Number(qs[0].points))
    ? Number(qs[0].points)
    : undefined;
  return {
    docId: row.doc_id || row.id,
    id: row.doc_id || row.id,
    examId: row.exam_id,
    title: row.title,
    teacherName: row.teacher_name,
    teacherUser: row.teacher_user,
    subjectName: row.subject_name,
    subjectId: row.subject_id,
    className: row.class_name,
    classId: row.class_id,
    termName: row.term_name,
    termId: row.term_id,
    sessionName: row.session_name,
    sessionId: row.session_id,
    duration: row.duration,
    marksPerQuestion: firstPoint,
    numberOfQuestions: row.number_of_questions != null ? Number(row.number_of_questions) : qs.length,
    totalQuestions: row.number_of_questions != null ? Number(row.number_of_questions) : qs.length,
    questions: qs,
    launchDate: row.launch_date,
    examDate: row.launch_date,
    startTime: row.start_time,
    endTime: row.end_time,
    gateOpen: row.start_time,
    gateClose: row.end_time,
    shuffle: row.shuffle,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

const DEFAULT_TEACHERS = {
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

// ── Complete Independent Database Engine ──
const dbClient = {
  isSupabaseActive() {
    return Boolean(getSupabase());
  },

  // ══════════════════════════════════════════════════════════
  // 1. CBT EXAM SUBMISSIONS (Supports Unlimited Diagram Sizes)
  // ══════════════════════════════════════════════════════════
  async getSubmissions(includeQuestions = false) {
    const sb = getSupabase();
    if (!sb) return [];
    try {
      const cols = includeQuestions
        ? "*"
        : "id,doc_id,exam_id,title,teacher_name,teacher_user,subject_name,subject_id,class_name,class_id,term_name,term_id,session_name,session_id,duration,number_of_questions,launch_date,start_time,end_time,shuffle,status,created_at,updated_at";
      const [subRes, armsMetaRes] = await Promise.all([
        sb.from("cbt_submissions").select(cols).order("created_at", { ascending: false }),
        sb.from("exam_meta").select("meta").eq("key", "cbt_submission_arms").maybeSingle().then(r => r, () => ({ data: null }))
      ]);
      if (subRes.error) throw subRes.error;
      const armMap = (armsMetaRes && armsMetaRes.data && armsMetaRes.data.meta) ? armsMetaRes.data.meta : {};
      return Array.isArray(subRes.data)
        ? subRes.data.map(row => applyCbtSubmissionArmOverride(mapSubFromSupabase(row), armMap[row.doc_id || row.id]))
        : [];
    } catch (err) {
      console.warn("Supabase getSubmissions error:", err);
      return [];
    }
  },

  async getSubmission(docId) {
    const sb = getSupabase();
    if (!sb || !docId) return null;
    try {
      const [subRes, armsMetaRes] = await Promise.all([
        sb.from("cbt_submissions").select("*").eq("doc_id", docId).maybeSingle(),
        sb.from("exam_meta").select("meta").eq("key", "cbt_submission_arms").maybeSingle().then(r => r, () => ({ data: null }))
      ]);
      if (subRes.error) throw subRes.error;
      if (!subRes.data) return null;
      const armMap = (armsMetaRes && armsMetaRes.data && armsMetaRes.data.meta) ? armsMetaRes.data.meta : {};
      return applyCbtSubmissionArmOverride(mapSubFromSupabase(subRes.data), armMap[subRes.data.doc_id || docId]);
    } catch (err) {
      console.warn("Supabase getSubmission error:", err);
      return null;
    }
  },

  async saveSubmission(docId, subObj) {
    const sb = getSupabase();
    if (!sb) return false;
    try {
      const targetDocId = docId || (subObj && (subObj.docId || subObj.id || subObj.examId));
      const payload = mapSubToSupabase({ ...subObj, docId: targetDocId });
      const { error } = await sb.from("cbt_submissions").upsert(payload, { onConflict: "doc_id" });
      if (error) throw error;

      // Persist selected cohort arms and marksPerQuestion alongside the submission via exam_meta (safe across schema versions)
      const selectedArms = extractSelectedArmIds(subObj);
      const hasMarks = subObj && subObj.marksPerQuestion !== undefined && subObj.marksPerQuestion !== null && !isNaN(Number(subObj.marksPerQuestion));
      if (targetDocId && (selectedArms.length > 0 || hasMarks || (subObj && Object.prototype.hasOwnProperty.call(subObj, "selectedArms")))) {
        try {
          const { data: currMeta } = await sb.from("exam_meta").select("meta").eq("key", "cbt_submission_arms").maybeSingle();
          const armMap = (currMeta && currMeta.meta) ? { ...currMeta.meta } : {};
          const nowIso = new Date().toISOString();
          if (selectedArms.length > 0 || hasMarks) {
            const prevEntry = armMap[targetDocId] || {};
            armMap[targetDocId] = {
              selectedArms: selectedArms.length > 0 ? selectedArms : (prevEntry.selectedArms || []),
              marksPerQuestion: hasMarks ? Number(subObj.marksPerQuestion) : prevEntry.marksPerQuestion,
              classId: subObj.classId || prevEntry.classId || null,
              className: subObj.className || prevEntry.className || "",
              updatedAt: nowIso
            };
          } else {
            delete armMap[targetDocId];
          }
          await sb.from("exam_meta").upsert({
            key: "cbt_submission_arms",
            last_updated: nowIso,
            meta: armMap
          }, { onConflict: "key" });
        } catch (armErr) {
          console.warn("cbt_submission_arms save note:", armErr);
        }
      }
      return true;
    } catch (err) {
      console.error("Supabase saveSubmission error:", err);
      throw err;
    }
  },

  async deleteSubmission(docId) {
    const sb = getSupabase();
    if (!sb) return false;
    try {
      const { error } = await sb.from("cbt_submissions").delete().eq("doc_id", docId);
      if (error) throw error;
      try {
        const { data: currMeta } = await sb.from("exam_meta").select("meta").eq("key", "cbt_submission_arms").maybeSingle();
        if (currMeta && currMeta.meta && currMeta.meta[docId]) {
          const armMap = { ...currMeta.meta };
          delete armMap[docId];
          await sb.from("exam_meta").upsert({
            key: "cbt_submission_arms",
            last_updated: new Date().toISOString(),
            meta: armMap
          }, { onConflict: "key" });
        }
      } catch (_) { }
      return true;
    } catch (err) {
      console.error("Supabase deleteSubmission error:", err);
      throw err;
    }
  },

  // ══════════════════════════════════════════════════════════
  // 2. TEACHERS & AUTHENTICATION
  // ══════════════════════════════════════════════════════════
  async getTeachers() {
    const sb = getSupabase();
    if (!sb) return [];
    try {
      const { data, error } = await sb.from("exam_teachers").select("*").order("name");
      if (error) throw error;
      return (data || []).map(t => ({
        id: t.id,
        docId: t.id,
        username: t.username || t.id,
        name: t.name,
        password: t.password,
        subjects: t.subjects || [],
        classes: t.classes || [],
        arms: t.arms || []
      }));
    } catch (err) {
      console.warn("Supabase getTeachers error:", err);
      return [];
    }
  },

  async getTeacher(username) {
    const sb = getSupabase();
    if (!sb || !username) return null;
    const clean = username.trim().toLowerCase().replace(/[^a-z0-9]/g, "");
    try {
      const { data, error } = await sb.from("exam_teachers").select("*").eq("id", clean).maybeSingle();
      if (error || !data) return null;
      return {
        id: data.id,
        docId: data.id,
        username: data.username || data.id,
        name: data.name,
        password: data.password,
        subjects: data.subjects || [],
        classes: data.classes || [],
        arms: data.arms || []
      };
    } catch (err) {
      console.warn("Supabase getTeacher error:", err);
      return null;
    }
  },

  async saveTeacher(teacher) {
    const sb = getSupabase();
    if (!sb) return false;
    try {
      const clean = (teacher.username || teacher.id || "").trim().toLowerCase().replace(/[^a-z0-9]/g, "");
      const payload = {
        id: clean,
        username: clean,
        name: (teacher.name || clean).trim(),
        password: teacher.password || "",
        subjects: teacher.subjects || [],
        classes: teacher.classes || [],
        arms: teacher.arms || [],
        updated_at: new Date().toISOString()
      };
      const { error } = await sb.from("exam_teachers").upsert(payload, { onConflict: "id" });
      if (error) throw error;
      return true;
    } catch (err) {
      console.error("Supabase saveTeacher error:", err);
      throw err;
    }
  },

  async deleteTeacher(teacherId) {
    const sb = getSupabase();
    if (!sb) return false;
    try {
      const clean = (teacherId || "").trim().toLowerCase().replace(/[^a-z0-9]/g, "");
      const { error } = await sb.from("exam_teachers").delete().eq("id", clean);
      if (error) throw error;
      return true;
    } catch (err) {
      console.error("Supabase deleteTeacher error:", err);
      throw err;
    }
  },

  async seedDefaultTeachers(customMap) {
    const sb = getSupabase();
    const map = (customMap && Object.keys(customMap).length > 0) ? customMap : (typeof DEFAULT_TEACHERS !== "undefined" ? DEFAULT_TEACHERS : {});
    const rows = Object.entries(map).map(([userKey, t]) => ({
      id: userKey.toLowerCase().replace(/[^a-z0-9]/g, ""),
      username: userKey.toLowerCase().replace(/[^a-z0-9]/g, ""),
      name: t.name || userKey,
      password: t.password || "password",
      subjects: t.subjects || [],
      classes: t.classes || [],
      arms: t.arms || [],
      updated_at: new Date().toISOString()
    }));
    if (sb && rows.length > 0) {
      try {
        await sb.from("exam_teachers").upsert(rows, { onConflict: "id" });
      } catch (e) {
        console.warn("Teacher seed note:", e);
      }
    }
    return rows.map(t => ({
      id: t.id,
      docId: t.id,
      username: t.username,
      name: t.name,
      password: t.password,
      subjects: t.subjects,
      classes: t.classes,
      arms: t.arms
    }));
  },

  // ══════════════════════════════════════════════════════════
  // 3. STUDENT EXAMINATION SCORES (Fast Parallel & Filtered)
  // ══════════════════════════════════════════════════════════
  buildScoreDedupKey(r) {
    const norm = (v) => String(v || "").trim().toUpperCase().replace(/\s+/g, " ");
    const reg = norm(r.reg || r.regNo || r.admNo || r.admissionNumber);
    const isValidReg = !!reg && reg !== "UNDEFINED" && reg !== "NULL" && reg !== "-";
    const st = norm(r.student || r.name);
    const sub = norm(r.subject);
    const cls = norm(r.class || r.className);
    const term = norm(r.term);
    // Omit arm so arm updates or "Unassigned" vs assigned arms still deduplicate to one record per student/subject/term
    const identity = isValidReg ? ("R:" + reg) : ("S:" + st + "|" + cls);
    return `${term}|${identity}|${sub}`;
  },

  getScoreComparableValue(r) {
    const rawScore = r && r.score !== undefined && r.score !== "" ? parseFloat(r.score) : NaN;
    const rawPct = r && r.pct !== undefined && r.pct !== "" ? parseFloat(r.pct) : NaN;
    return !isNaN(rawScore) ? rawScore : (!isNaN(rawPct) ? rawPct : -1);
  },

  parseRetakeDateInfo(dateStr) {
    const raw = String(dateStr || "").trim();
    const match = raw.match(/\s*·\s*\[Retake(?:\s*·\s*([^\]]+))?\]\s*$/i);
    if (!match) return { baseDate: raw || "-", isRetake: false, retakeNote: "" };
    const baseDate = raw.slice(0, match.index).trim() || "-";
    return {
      baseDate,
      isRetake: true,
      retakeNote: (match[1] || "").trim()
    };
  },

  _retakeModalSeq: 0,
  _retakeModalEntries: new Map(),

  parseRetakeAttemptEntries(retakeNote, origMax, targetMax) {
    if (!retakeNote) return [];
    const factor = (origMax && targetMax && origMax !== targetMax) ? (Number(targetMax) / Number(origMax)) : 1;
    return String(retakeNote).split("|").map(part => part.trim()).filter(Boolean).map(part => {
      // Matches: "prev: 25 (50%) on Nov 30" or "retake: 28 (56%) on Dec 1"
      const m = part.match(/^(prev|retake)\s*:\s*([\d.]+)\s*(?:\((\d+(?:\.\d+)?)%\))?(?:\s+on\s+(.+))?$/i);
      if (!m) return { kind: "other", rawText: part, scaledScore: null, rawScore: null, pct: null, dateLabel: "" };
      const rawNum = parseFloat(m[2]);
      const scaledNum = !isNaN(rawNum) ? Math.round(rawNum * factor * 100) / 100 : null;
      const pctVal = m[3] !== undefined ? parseFloat(m[3]) : (origMax > 0 && !isNaN(rawNum) ? Math.round((rawNum / origMax) * 100) : null);
      return {
        kind: m[1].toLowerCase(),
        rawText: part,
        rawScore: isNaN(rawNum) ? m[2] : rawNum,
        scaledScore: scaledNum,
        pct: pctVal,
        dateLabel: (m[4] || "").trim()
      };
    });
  },

  registerRetakeModalEntry(payload) {
    if (!payload) return null;
    if (this._retakeModalEntries.size > 2000) {
      this._retakeModalEntries.clear();
    }
    const id = ++this._retakeModalSeq;
    this._retakeModalEntries.set(id, payload);
    return id;
  },

  formatRetakeBadgeHtml(dateStr, escapeFn, modalPayload) {
    const esc = escapeFn || (s => String(s || "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c])));
    const info = this.parseRetakeDateInfo(dateStr);
    if (!info.isRetake) return "";
    const id = modalPayload ? this.registerRetakeModalEntry({ ...modalPayload, date: dateStr }) : null;
    const clickAttr = id ? ` onclick="event.stopPropagation(); if(window.dbClient && window.dbClient.showRetakeDetailsModal) window.dbClient.showRetakeDetailsModal(${id});"` : "";
    const cursorStyle = id ? "cursor:pointer;" : "";
    const tip = id ? "Click to see full retake comparison & scaled marks" : (info.retakeNote ? `Retake (${info.retakeNote})` : "Retake attempt recorded");
    return `<span title="${esc(tip)}"${clickAttr} style="${cursorStyle}display:inline-flex;align-items:center;gap:3px;font-size:10px;padding:2px 6px;margin-left:5px;border-radius:4px;background:rgba(99,102,241,0.18);color:#818cf8;border:1px solid rgba(99,102,241,0.45);font-weight:700;letter-spacing:0.02em;vertical-align:middle;">&#8635; RETAKE</span>`;
  },

  showRetakeDetailsModal(id) {
    const item = this._retakeModalEntries.get(Number(id));
    if (!item || typeof document === "undefined") return;
    const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]));
    const info = this.parseRetakeDateInfo(item.date);
    const origMax = Number(item.origMax) || null;
    const targetMax = Number(item.targetMax) || origMax;
    const hasScale = !!(origMax && targetMax && origMax !== targetMax);
    const curRaw = parseFloat(item.rawScore !== undefined ? item.rawScore : item.score);
    const curScaled = (item.scaledScore !== undefined && !isNaN(parseFloat(item.scaledScore)))
      ? parseFloat(item.scaledScore)
      : (hasScale && !isNaN(curRaw) ? Math.round(curRaw * (targetMax / origMax) * 100) / 100 : curRaw);
    const curPct = !isNaN(parseFloat(item.pct)) ? parseFloat(item.pct) : 0;
    const attempts = this.parseRetakeAttemptEntries(info.retakeNote, origMax, targetMax);
    const hasLowerSecondAttempt = attempts.some(a => a.kind === "retake");

    const maxLabel = targetMax ? ` of ${targetMax}` : "";
    const curDisplay = !isNaN(curScaled) ? `${curScaled}${maxLabel}` : esc(item.score || "-");
    const curRawDisplay = (!isNaN(curRaw) && origMax) ? `${curRaw} of ${origMax}` : (!isNaN(curRaw) ? `${curRaw}` : "-");

    let modal = document.getElementById("sharedRetakeDetailsModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "sharedRetakeDetailsModal";
      modal.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(2,6,23,0.72);backdrop-filter:blur(4px);display:none;align-items:center;justify-content:center;padding:16px;";
      modal.addEventListener("click", (e) => { if (e.target === modal) modal.style.display = "none"; });
      document.body.appendChild(modal);
    }

    const otherCardsHtml = attempts.length ? attempts.map(a => {
      if (a.rawScore === null) {
        return `<div style="padding:12px 14px;border-radius:8px;background:var(--surface-alt,rgba(255,255,255,0.04));border:1px solid var(--border,rgba(148,163,184,0.22));">${esc(a.rawText)}</div>`;
      }
      const otherDisp = (hasScale && a.scaledScore !== null) ? `${a.scaledScore} of ${targetMax}` : `${a.rawScore}${origMax ? " of " + origMax : ""}`;
      const otherRawDisp = origMax ? `${a.rawScore} of ${origMax}` : `${a.rawScore}`;
      const isSecondLower = a.kind === "retake";
      const chipLabel = isSecondLower ? "2nd Attempt (Lower — Not Used)" : "1st Attempt (Replaced by Retake)";
      const diffScaled = (!isNaN(curScaled) && a.scaledScore !== null) ? Math.round((curScaled - a.scaledScore) * 100) / 100 : null;
      const diffRaw = !isNaN(curRaw) ? Math.round((curRaw - Number(a.rawScore)) * 100) / 100 : null;
      const diffText = (diffScaled !== null && diffScaled > 0)
        ? `Improved by +${diffScaled}${targetMax ? "/" + targetMax : ""}${hasScale && diffRaw ? ` (+${diffRaw} raw)` : ""}`
        : (isSecondLower ? `Higher earlier score (${curDisplay}) preserved` : "Earlier attempt");

      return `
        <div style="padding:12px 14px;border-radius:8px;background:var(--surface-alt,rgba(255,255,255,0.04));border:1px solid var(--border,rgba(148,163,184,0.22));">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
            <span style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.03em;color:var(--text-muted,#94a3b8);">${chipLabel}</span>
            ${a.dateLabel ? `<span style="font-size:11px;color:var(--text-muted,#94a3b8);">${esc(a.dateLabel)}</span>` : ""}
          </div>
          <div style="display:flex;align-items:baseline;justify-content:space-between;gap:12px;flex-wrap:wrap;">
            <div>
              <span style="font-size:17px;font-weight:700;color:var(--text,#e2e8f0);">${esc(otherDisp)}</span>
              ${hasScale ? `<span style="font-size:12px;color:var(--text-muted,#94a3b8);margin-left:6px;">(raw: ${esc(otherRawDisp)})</span>` : ""}
            </div>
            ${a.pct !== null ? `<span style="font-size:13px;font-weight:700;color:var(--text-muted,#94a3b8);">${a.pct}%</span>` : ""}
          </div>
          <div style="font-size:11.5px;color:#818cf8;margin-top:5px;font-weight:600;">${esc(diffText)}</div>
        </div>
      `;
    }).join("") : `<div style="font-size:12.5px;color:var(--text-muted,#94a3b8);">Retake attempt recorded on ${esc(info.baseDate)}.</div>`;

    const keptLabel = hasLowerSecondAttempt ? "1st Attempt (Higher Score Kept)" : "Retake Score (Recorded & Active)";
    modal.innerHTML = `
      <div style="width:100%;max-width:460px;background:var(--surface,#0f172a);color:var(--text,#f8fafc);border:1px solid var(--border,rgba(148,163,184,0.25));border-radius:12px;box-shadow:0 20px 50px rgba(0,0,0,0.5);overflow:hidden;">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:14px 18px;border-bottom:1px solid var(--border,rgba(148,163,184,0.18));background:rgba(99,102,241,0.1);">
          <div>
            <div style="font-size:14px;font-weight:800;display:flex;align-items:center;gap:6px;">
              <span style="color:#818cf8;">&#8635;</span> Retake Score Breakdown
            </div>
            <div style="font-size:12px;color:var(--text-muted,#94a3b8);margin-top:2px;">${esc(item.student || "Student")} · ${esc(item.subject || "Subject")}${item.term ? " · " + esc(item.term) : ""}</div>
          </div>
          <button type="button" onclick="document.getElementById('sharedRetakeDetailsModal').style.display='none'" style="background:none;border:none;color:var(--text-muted,#94a3b8);font-size:20px;cursor:pointer;line-height:1;padding:4px 8px;">&times;</button>
        </div>
        <div style="padding:16px 18px;display:flex;flex-direction:column;gap:12px;">
          <div style="padding:14px;border-radius:8px;background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.35);">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
              <span style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.03em;color:#10b981;">${keptLabel}</span>
              <span style="font-size:11px;color:var(--text-muted,#94a3b8);">${esc(info.baseDate)}</span>
            </div>
            <div style="display:flex;align-items:baseline;justify-content:space-between;gap:12px;flex-wrap:wrap;">
              <div>
                <span style="font-size:20px;font-weight:800;color:#10b981;">${esc(curDisplay)}</span>
                ${hasScale ? `<span style="font-size:12px;color:var(--text-muted,#94a3b8);margin-left:6px;">(raw: ${esc(curRawDisplay)})</span>` : ""}
              </div>
              <span style="font-size:15px;font-weight:800;color:#10b981;">${curPct}%</span>
            </div>
          </div>
          ${otherCardsHtml}
          <div style="font-size:11.5px;line-height:1.45;color:var(--text-muted,#94a3b8);padding:8px 10px;border-radius:6px;background:rgba(99,102,241,0.08);border:1px solid rgba(99,102,241,0.2);">
            ${hasScale ? `Both scores above are converted to the active <strong>/${targetMax}</strong> scale alongside raw <strong>/${origMax}</strong> marks for clear comparison. ` : ""}This subject has already been retaken and is automatically excluded from Mandatory Rewrite.
          </div>
        </div>
      </div>
    `;
    modal.style.display = "flex";
  },

  mergeAttemptGroup(rows) {
    if (!Array.isArray(rows) || !rows.length) return null;
    if (rows.length === 1) return rows[0];

    let bestIdx = 0;
    let bestScore = this.getScoreComparableValue(rows[0]);
    let bestPct = !isNaN(parseFloat(rows[0].pct)) ? parseFloat(rows[0].pct) : -1;
    for (let i = 1; i < rows.length; i++) {
      const sc = this.getScoreComparableValue(rows[i]);
      const pc = !isNaN(parseFloat(rows[i].pct)) ? parseFloat(rows[i].pct) : -1;
      if (
        sc > bestScore ||
        (sc === bestScore && pc > bestPct) ||
        (sc === bestScore && pc === bestPct && !rows[bestIdx].arm && rows[i].arm)
      ) {
        bestIdx = i;
        bestScore = sc;
        bestPct = pc;
      }
    }

    const best = { ...rows[bestIdx] };
    const bestRawDate = best.exam_date || best.date || "";
    const bestParsed = this.parseRetakeDateInfo(bestRawDate);
    const bestBaseTime = Date.parse(bestParsed.baseDate) || 0;

    const noteParts = [];
    const seenNotes = new Set();
    const pushNote = (n) => {
      const clean = String(n || "").trim();
      if (clean && !seenNotes.has(clean)) {
        seenNotes.add(clean);
        noteParts.push(clean);
      }
    };
    if (bestParsed.retakeNote) bestParsed.retakeNote.split("|").forEach(pushNote);

    rows.forEach((o, idx) => {
      if (idx === bestIdx) return;
      const oParsed = this.parseRetakeDateInfo(o.exam_date || o.date || "");
      if (oParsed.retakeNote) oParsed.retakeNote.split("|").forEach(pushNote);

      const oScore = String(o.score ?? "").trim();
      const oPct = !isNaN(parseFloat(o.pct)) ? `${Math.round(parseFloat(o.pct))}%` : "";
      const oBaseTime = Date.parse(oParsed.baseDate) || 0;
      const labelPrefix = (oBaseTime && bestBaseTime && oBaseTime > bestBaseTime) ? "retake" : "prev";
      const oDateShort = (oParsed.baseDate && oParsed.baseDate !== "-") ? oParsed.baseDate.replace(/,\s*\d{4}.*$/, "") : "";
      const scoreStr = oPct ? `${oScore} (${oPct})` : oScore;
      // Avoid recording an identical re-upload of the exact same score+date as a retake
      const sameScoreAndDate = String(best.score ?? "").trim() === oScore &&
        oParsed.baseDate && bestParsed.baseDate && oParsed.baseDate === bestParsed.baseDate;
      if (scoreStr && !sameScoreAndDate) {
        pushNote(`${labelPrefix}: ${scoreStr}${oDateShort ? " on " + oDateShort : ""}`);
      }
    });

    if (noteParts.length > 0) {
      const annotated = `${bestParsed.baseDate} · [Retake · ${noteParts.join(" | ")}]`;
      if (best.exam_date !== undefined) best.exam_date = annotated;
      if (best.date !== undefined || best.exam_date === undefined) best.date = annotated;
    }
    return best;
  },

  deduplicateScoreRows(rows) {
    if (!Array.isArray(rows) || !rows.length) return [];
    const groups = new Map();
    rows.forEach(r => {
      const key = this.buildScoreDedupKey(r);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(r);
    });
    const out = [];
    groups.forEach(group => out.push(this.mergeAttemptGroup(group)));
    return out;
  },

  async getScores(term, subjects, classes) {
    const sb = getSupabase();
    if (!sb) return [];
    try {
      // 1000 matches Supabase PostgREST default max-rows limit exactly
      const pageSize = 1000;
      const SELECT_COLS = "term,student,reg,subject,class,arm,score,pct,exam_date";

      const hasSubjects = Array.isArray(subjects) && subjects.length > 0;
      const hasClasses = Array.isArray(classes) && classes.length > 0;

      // 1. Fetch first page to learn total count
      let q0 = sb.from("exam_results").select(SELECT_COLS, { count: "exact" }).range(0, pageSize - 1);
      if (term) q0 = q0.eq("term", term);
      if (hasSubjects) q0 = q0.in("subject", subjects);
      if (hasClasses) q0 = q0.in("class", classes);
      const { data: firstPage, error: firstErr, count } = await q0;
      if (firstErr) { console.warn("Supabase getScores error:", firstErr); return []; }

      let all = firstPage ? [...firstPage] : [];

      // 2. Fetch remaining records in continuous sequential slices with zero gap
      const step = (firstPage && firstPage.length > 0) ? firstPage.length : pageSize;
      if (count && count > all.length) {
        let from = all.length;
        while (from < count) {
          const to = Math.min(from + step - 1, count - 1);
          let qp = sb.from("exam_results").select(SELECT_COLS).range(from, to);
          if (term) qp = qp.eq("term", term);
          if (hasSubjects) qp = qp.in("subject", subjects);
          if (hasClasses) qp = qp.in("class", classes);
          const { data, error } = await qp;
          if (error || !data || data.length === 0) break;
          all.push(...data);
          from += data.length;
        }
      }

      return all.map(r => ({
        id: r.id,
        term: r.term,
        student: r.student,
        reg: r.reg,
        subject: r.subject,
        class: r.class,
        arm: r.arm || "",
        score: String(r.score ?? ""),
        pct: Number(r.pct) || 0,
        date: r.exam_date || ""
      }));
    } catch (err) {
      console.error("Supabase getScores error:", err);
      return [];
    }
  },

  async saveScoresBatch(rows, term) {
    const sb = getSupabase();
    if (!sb || !rows || !rows.length) return false;
    try {
      const normalizeForDb = (r) => ({
        term: term || r.term || "",
        student: String(r.student || r.name || "").toUpperCase().trim(),
        reg: String(r.reg || r.regNo || r.admNo || r.admissionNumber || "").trim(),
        subject: String(r.subject || "").trim(),
        class: String(r.class || r.className || "").trim(),
        arm: String(r.arm || "").trim(),
        score: String(r.score ?? ""),
        pct: Number(r.pct || r.percentage || 0),
        exam_date: String(r.exam_date || r.date || r.dateTime || new Date().toISOString()).trim()
      });

      const isSameDbRecord = (dbRow, incRow) => {
        const eq = (a, b) => String(a || "").trim().toUpperCase() === String(b || "").trim().toUpperCase();
        return eq(dbRow.student, incRow.student) &&
          eq(dbRow.reg, incRow.reg) &&
          eq(dbRow.subject, incRow.subject) &&
          eq(dbRow.class, incRow.class) &&
          eq(dbRow.arm, incRow.arm) &&
          String(dbRow.score ?? "").trim() === String(incRow.score ?? "").trim() &&
          Number(dbRow.pct || 0) === Number(incRow.pct || 0) &&
          String(dbRow.exam_date || "").trim() === String(incRow.exam_date || "").trim();
      };

      // Deduplicate uploaded rows first so cumulative exports keep only the highest mark per student/subject
      const normalizedIncoming = this.deduplicateScoreRows(rows.map(normalizeForDb));
      const idsToDelete = [];
      let rowsToInsert = normalizedIncoming;

      // 1. Key-scoped smart merge per (term, subjectsInUpload) so partial/retake CSVs NEVER wipe other students,
      //    and upgraded retakes replace older lower attempts cleanly without leaving duplicate rows.
      if (term) {
        const subjectsInUpload = [...new Set(normalizedIncoming.map(r => r.subject).filter(Boolean))];
        const existingRows = [];
        const pageSize = 1000;
        for (let s = 0; s < subjectsInUpload.length; s += 20) {
          const subSlice = subjectsInUpload.slice(s, s + 20);
          let from = 0;
          while (true) {
            const { data, error } = await sb.from("exam_results")
              .select("id,term,student,reg,subject,class,arm,score,pct,exam_date")
              .eq("term", term)
              .in("subject", subSlice)
              .range(from, from + pageSize - 1);
            if (error) throw error;
            if (!data || data.length === 0) break;
            existingRows.push(...data);
            if (data.length < pageSize) break;
            from += pageSize;
          }
        }

        const existingByKey = new Map();
        existingRows.forEach(r => {
          const k = this.buildScoreDedupKey(r);
          if (!existingByKey.has(k)) existingByKey.set(k, []);
          existingByKey.get(k).push(r);
        });

        const incomingByKey = new Map();
        normalizedIncoming.forEach(r => incomingByKey.set(this.buildScoreDedupKey(r), r));

        rowsToInsert = [];
        incomingByKey.forEach((incRow, key) => {
          const dbGroup = existingByKey.get(key) || [];
          if (!dbGroup.length) {
            rowsToInsert.push(incRow);
            return;
          }
          const bestDbMerged = this.mergeAttemptGroup(dbGroup);
          const mergedAll = this.mergeAttemptGroup([...dbGroup, incRow]);
          const mergedDateChanged = String(mergedAll.exam_date || "") !== String(bestDbMerged.exam_date || "");

          if (dbGroup.length === 1 && !mergedDateChanged && isSameDbRecord(dbGroup[0], mergedAll)) {
            // Identical row (and retake metadata) already exists cleanly — skip delete/insert
          } else {
            dbGroup.forEach(r => idsToDelete.push(r.id));
            const cleanInsert = {
              term: mergedAll.term,
              student: mergedAll.student,
              reg: mergedAll.reg,
              subject: mergedAll.subject,
              class: mergedAll.class,
              arm: mergedAll.arm,
              score: mergedAll.score,
              pct: mergedAll.pct,
              exam_date: mergedAll.exam_date || incRow.exam_date
            };
            rowsToInsert.push(cleanInsert);
          }
        });

        // Deduplicate any pre-existing multi-attempt leftovers on untouched students in these subjects, preserving retake notes
        existingByKey.forEach((dbGroup, key) => {
          if (incomingByKey.has(key) || dbGroup.length <= 1) return;
          const merged = this.mergeAttemptGroup(dbGroup);
          dbGroup.forEach(r => idsToDelete.push(r.id));
          rowsToInsert.push({
            term: merged.term,
            student: merged.student,
            reg: merged.reg,
            subject: merged.subject,
            class: merged.class,
            arm: merged.arm,
            score: merged.score,
            pct: merged.pct,
            exam_date: merged.exam_date
          });
        });

        for (let d = 0; d < idsToDelete.length; d += 100) {
          const slice = idsToDelete.slice(d, d + 100);
          const { error: delErr } = await sb.from("exam_results").delete().in("id", slice);
          if (delErr) throw delErr;
        }
      }

      // 2. Insert new/updated records in chunks of 500 with a brief breather
      const chunkSize = 500;
      for (let i = 0; i < rowsToInsert.length; i += chunkSize) {
        const chunk = rowsToInsert.slice(i, i + chunkSize);
        const { error } = await sb.from("exam_results").insert(chunk);
        if (error) throw error;
        // Brief 40ms yield to allow PostgreSQL WAL buffers to flush smoothly
        await new Promise(res => setTimeout(res, 40));
      }

      // 3. Bump version document and update live_terms in Supabase using accurate term totals
      const nowIso = new Date().toISOString();
      await sb.from("exam_meta").upsert({
        key: "version",
        last_updated: nowIso,
        meta: { lastUpdated: nowIso, timestamp: Date.now(), term, totalRecords: normalizedIncoming.length }
      }, { onConflict: "key" });

      try {
        const targetTerm = term || "First Test";
        let termTotal = normalizedIncoming.length;
        const termSubjects = new Set(normalizedIncoming.map(r => r.subject).filter(Boolean));
        if (term) {
          termTotal = 0;
          termSubjects.clear();
          let from = 0;
          while (true) {
            const { data } = await sb.from("exam_results")
              .select("subject")
              .eq("term", term)
              .range(from, from + 999);
            if (!data || !data.length) break;
            termTotal += data.length;
            data.forEach(r => { if (r.subject) termSubjects.add(r.subject); });
            if (data.length < 1000) break;
            from += 1000;
          }
        }
        const { data: currMeta } = await sb.from("exam_meta").select("meta").eq("key", "live_terms").maybeSingle();
        const liveMap = (currMeta && currMeta.meta) ? { ...currMeta.meta } : {};
        liveMap[targetTerm] = {
          term: targetTerm,
          count: termTotal,
          subjectsCount: termSubjects.size || 21,
          date: nowIso
        };
        await sb.from("exam_meta").upsert({
          key: "live_terms",
          last_updated: nowIso,
          meta: liveMap
        }, { onConflict: "key" });
      } catch (me) {
        console.warn("live_terms update note:", me);
      }

      return true;
    } catch (err) {
      console.error("Supabase saveScoresBatch error:", err);
      throw err;
    }
  },

  async getLiveTerms(knownRows) {
    const sb = getSupabase();
    if (sb) {
      try {
        // 1. Instant read from live_terms registry in exam_meta (authoritative source of truth)
        const { data: metaDoc } = await sb.from("exam_meta").select("meta").eq("key", "live_terms").maybeSingle();
        if (metaDoc && metaDoc.meta && Object.keys(metaDoc.meta).length > 0) {
          return Object.values(metaDoc.meta);
        }
      } catch (err) {
        console.warn("Supabase live_terms read:", err);
      }
    }

    if (Array.isArray(knownRows) && knownRows.length > 0) {
      const map = {};
      knownRows.forEach(r => {
        if (!r.term) return;
        if (!map[r.term]) map[r.term] = { term: r.term, count: 0, date: r.date || r.uploaded_at || "", subjects: new Set() };
        map[r.term].count++;
        if (r.subject) map[r.term].subjects.add(r.subject);
      });
      return Object.values(map).map(m => ({
        term: m.term,
        count: m.count,
        date: m.date,
        subjectsCount: m.subjects.size
      }));
    }

    if (!sb) return [];
    try {

      // 2. Parallel fast exact count across known terms
      const standardTerms = ["First Test", "Mid Term Test", "Third Term Examination", "Third Term Test"];
      const checked = await Promise.all(standardTerms.map(async (t) => {
        try {
          const { count, error } = await sb.from("exam_results").select("id", { count: "exact", head: true }).eq("term", t);
          if (!error && count && count > 0) {
            return { term: t, count, date: new Date().toISOString(), subjectsCount: 21 };
          }
        } catch (_) { }
        return null;
      }));
      const found = checked.filter(Boolean);
      if (found.length > 0) return found;

      return [];
    } catch (err) {
      console.warn("Supabase getLiveTerms error:", err);
      return [];
    }
  },

  async deleteTerm(term) {
    const sb = getSupabase();
    if (!sb) return false;
    try {
      const { error } = await sb.from("exam_results").delete().eq("term", term);
      if (error) throw error;

      const nowIso = new Date().toISOString();
      await sb.from("exam_meta").upsert({
        key: "version",
        last_updated: nowIso,
        meta: { lastUpdated: nowIso, timestamp: Date.now() }
      }, { onConflict: "key" });

      try {
        const { data: currMeta } = await sb.from("exam_meta").select("meta").eq("key", "live_terms").maybeSingle();
        if (currMeta && currMeta.meta && currMeta.meta[term]) {
          const liveMap = { ...currMeta.meta };
          delete liveMap[term];
          await sb.from("exam_meta").upsert({
            key: "live_terms",
            last_updated: nowIso,
            meta: liveMap
          }, { onConflict: "key" });
        }
      } catch (_) { }

      return true;
    } catch (err) {
      console.error("Supabase deleteTerm error:", err);
      throw err;
    }
  },

  async cleanAllDuplicates() {
    const sb = getSupabase();
    if (!sb) return { scanned: 0, removed: 0 };
    try {
      const pageSize = 1000;
      let all = [];
      let from = 0;
      let more = true;
      while (more) {
        const { data, error } = await sb.from("exam_results")
          .select("id,term,reg,student,subject,class,arm,score,pct,exam_date")
          .range(from, from + pageSize - 1);
        if (error || !data || data.length === 0) break;
        all.push(...data);
        if (data.length < pageSize) more = false;
        else from += pageSize;
      }

      // Group attempts per student per subject per term, keeping the best mark with Retake metadata
      const groupedRows = new Map();
      all.forEach(r => {
        const key = this.buildScoreDedupKey(r);
        if (!groupedRows.has(key)) groupedRows.set(key, []);
        groupedRows.get(key).push(r);
      });

      const bestMap = new Map();
      const duplicateIds = [];
      const retakeDateUpdates = [];
      const termCounts = {};
      const termSubjects = {};

      groupedRows.forEach((group, key) => {
        const merged = this.mergeAttemptGroup(group);
        bestMap.set(key, { id: merged.id, term: merged.term, subject: merged.subject });
        if (group.length > 1) {
          group.forEach(r => {
            if (r.id !== merged.id) duplicateIds.push(r.id);
            else if (String(r.exam_date || "") !== String(merged.exam_date || "")) {
              retakeDateUpdates.push({ id: merged.id, exam_date: merged.exam_date });
            }
          });
        }
      });

      // Recalculate unique term summaries
      bestMap.forEach(item => {
        const tName = item.term || "Unknown";
        termCounts[tName] = (termCounts[tName] || 0) + 1;
        if (!termSubjects[tName]) termSubjects[tName] = new Set();
        if (item.subject) termSubjects[tName].add(item.subject);
      });

      // Annotate winning rows with their Retake note before removing redundant lower duplicate IDs
      for (const upd of retakeDateUpdates) {
        await sb.from("exam_results").update({ exam_date: upd.exam_date }).eq("id", upd.id);
      }

      // Delete duplicates in batches of 100
      const batchSize = 100;
      for (let i = 0; i < duplicateIds.length; i += batchSize) {
        const slice = duplicateIds.slice(i, i + batchSize);
        const { error: delErr } = await sb.from("exam_results").delete().in("id", slice);
        if (delErr) throw delErr;
      }

      // Bump version document so all teacher portals auto-sync
      const nowIso = new Date().toISOString();
      await sb.from("exam_meta").upsert({
        key: "version",
        last_updated: nowIso,
        meta: { lastUpdated: nowIso, timestamp: Date.now(), reason: "deduplicate", removed: duplicateIds.length }
      }, { onConflict: "key" });

      // Update live_terms in exam_meta
      const liveMap = {};
      for (const [tName, count] of Object.entries(termCounts)) {
        liveMap[tName] = {
          term: tName,
          count,
          subjectsCount: termSubjects[tName] ? termSubjects[tName].size : 21,
          date: nowIso
        };
      }
      await sb.from("exam_meta").upsert({
        key: "live_terms",
        last_updated: nowIso,
        meta: liveMap
      }, { onConflict: "key" });

      return {
        scanned: all.length,
        removed: duplicateIds.length,
        remaining: bestMap.size
      };
    } catch (err) {
      console.error("Supabase cleanAllDuplicates error:", err);
      throw err;
    }
  },

  // ══════════════════════════════════════════════════════════
  // 4. METADATA & SYSTEM CONFIG (Supabase exam_meta)
  // ══════════════════════════════════════════════════════════
  async getVersion() {
    const sb = getSupabase();
    if (!sb) return null;
    try {
      const { data, error } = await sb.from("exam_meta").select("meta, last_updated").eq("key", "version").maybeSingle();
      if (error || !data) return null;
      return data.meta?.lastUpdated || data.last_updated || null;
    } catch (err) {
      return null;
    }
  },

  async setVersion(metaObj) {
    const sb = getSupabase();
    if (!sb) return false;
    try {
      const nowIso = new Date().toISOString();
      const { error } = await sb.from("exam_meta").upsert({
        key: "version",
        last_updated: nowIso,
        meta: { lastUpdated: nowIso, timestamp: Date.now(), ...(metaObj || {}) }
      }, { onConflict: "key" });
      if (error) throw error;
      return true;
    } catch (err) {
      return false;
    }
  },

  async getActiveCbtTerm() {
    const sb = getSupabase();
    if (!sb) return null;
    try {
      const { data, error } = await sb.from("exam_meta").select("meta").eq("key", "cbt_active_term").maybeSingle();
      if (error || !data || !data.meta) return null;
      return data.meta.term || null;
    } catch (err) {
      return null;
    }
  },

  async setActiveCbtTerm(term) {
    const sb = getSupabase();
    if (!sb) return false;
    try {
      const { error } = await sb.from("exam_meta").upsert({
        key: "cbt_active_term",
        last_updated: new Date().toISOString(),
        meta: { term, updatedAt: new Date().toISOString() }
      }, { onConflict: "key" });
      if (error) throw error;
      return true;
    } catch (err) {
      console.error("Supabase setActiveCbtTerm error:", err);
      throw err;
    }
  },

  async getCbtExamDefaults() {
    const sb = getSupabase();
    if (!sb) return null;
    try {
      const { data, error } = await sb.from("exam_meta").select("meta").eq("key", "cbt_exam_defaults").maybeSingle();
      if (error || !data || !data.meta) return null;
      return data.meta;
    } catch (err) {
      return null;
    }
  },

  async setCbtExamDefaults(defaults) {
    const sb = getSupabase();
    if (!sb) return false;
    try {
      const duration = parseInt(defaults.duration, 10) || 30;
      const marksPerQuestion = parseFloat(defaults.marksPerQuestion) || 1.5;
      const { error } = await sb.from("exam_meta").upsert({
        key: "cbt_exam_defaults",
        last_updated: new Date().toISOString(),
        meta: {
          duration,
          marksPerQuestion,
          updatedAt: new Date().toISOString()
        }
      }, { onConflict: "key" });
      if (error) throw error;
      return true;
    } catch (err) {
      console.error("Supabase setCbtExamDefaults error:", err);
      throw err;
    }
  },

  // ══════════════════════════════════════════════════════════
  // 5. SCORE CONVERSION CONFIGURATION
  // ══════════════════════════════════════════════════════════
  async getScoreConversionCloud() {
    const sb = getSupabase();
    if (!sb) return null;
    try {
      const { data, error } = await sb.from("exam_meta").select("meta").eq("key", "score_conversion").maybeSingle();
      if (!error && data && data.meta && Object.keys(data.meta).length > 0) {
        return data.meta;
      }
    } catch (err) {
      console.warn("Supabase getScoreConversionCloud error:", err);
    }
    return null;
  },

  async saveScoreConversion(setting) {
    const sb = getSupabase();
    if (!sb) return false;
    try {
      const payload = {
        key: "score_conversion",
        last_updated: new Date().toISOString(),
        meta: setting || { disabled: true }
      };
      const { error } = await sb.from("exam_meta").upsert(payload, { onConflict: "key" });
      if (error) throw error;

      // Bump version document in Supabase so teacher portals immediately pick up the new scaling
      const nowIso = new Date().toISOString();
      await sb.from("exam_meta").upsert({
        key: "version",
        last_updated: nowIso,
        meta: { lastUpdated: nowIso, timestamp: Date.now(), reason: "score_conversion" }
      }, { onConflict: "key" });

      return true;
    } catch (err) {
      console.error("Supabase saveScoreConversion error:", err);
      throw err;
    }
  },

  // ══════════════════════════════════════════════════════════
  // 6. TEACHER ANNOUNCEMENTS & BROADCASTS
  // ══════════════════════════════════════════════════════════
  async getTeacherAnnouncements() {
    const sb = getSupabase();
    if (!sb) return [];
    try {
      const { data, error } = await sb.from("exam_meta").select("meta").eq("key", "teacher_announcements").maybeSingle();
      if (error) {
        console.warn("Supabase getTeacherAnnouncements error:", error);
        return [];
      }
      if (data && Array.isArray(data.meta)) {
        return data.meta;
      }
      return [];
    } catch (err) {
      console.warn("Supabase getTeacherAnnouncements error:", err);
      return [];
    }
  },

  async saveTeacherAnnouncements(list) {
    const sb = getSupabase();
    if (!sb) return false;
    try {
      const cleanList = Array.isArray(list) ? list : [];
      const { error } = await sb.from("exam_meta").upsert({
        key: "teacher_announcements",
        last_updated: new Date().toISOString(),
        meta: cleanList
      }, { onConflict: "key" });
      if (error) throw error;
      return true;
    } catch (err) {
      console.error("Supabase saveTeacherAnnouncements error:", err);
      throw err;
    }
  },

  async addTeacherAnnouncement(announcement) {
    const current = await this.getTeacherAnnouncements();
    const item = {
      id: "notif_" + Date.now() + "_" + Math.random().toString(36).substring(2, 7),
      title: announcement.title || "Announcement",
      category: announcement.category || "general",
      target: announcement.target || "all",
      targetSubject: announcement.targetSubject || "",
      targetClass: announcement.targetClass || "",
      message: announcement.message || "",
      createdAt: new Date().toISOString(),
      author: announcement.author || "Exam Committee",
      pinned: !!announcement.pinned
    };
    const updated = [item, ...current];
    await this.saveTeacherAnnouncements(updated);
    return item;
  },

  async deleteTeacherAnnouncement(id) {
    const current = await this.getTeacherAnnouncements();
    const updated = current.filter(item => item.id !== id);
    await this.saveTeacherAnnouncements(updated);
    return true;
  },

  // ══════════════════════════════════════════════════════════
  // 7. ONESIGNAL PUSH NOTIFICATIONS CONFIGURATION
  // ══════════════════════════════════════════════════════════
  async getOneSignalConfig() {
    const sb = getSupabase();
    const defaultConfig = {
      appId: "89e9469f-65f7-48aa-a798-6f6628cf4c5e",
      restApiKey: "",
      enabled: true
    };
    if (!sb) return defaultConfig;
    try {
      const { data, error } = await sb.from("exam_meta").select("meta").eq("key", "onesignal_config").maybeSingle();
      if (error || !data?.meta) {
        return defaultConfig;
      }
      return {
        ...defaultConfig,
        ...data.meta,
        appId: data.meta.appId || defaultConfig.appId
      };
    } catch (err) {
      console.warn("Supabase getOneSignalConfig error:", err);
      return defaultConfig;
    }
  },

  async saveOneSignalConfig(cfg) {
    const sb = getSupabase();
    if (!sb) return false;
    try {
      const payload = {
        appId: (cfg?.appId || "").trim(),
        restApiKey: (cfg?.restApiKey || "").trim(),
        enabled: cfg?.enabled !== false,
        updatedAt: new Date().toISOString()
      };
      const { error } = await sb.from("exam_meta").upsert({
        key: "onesignal_config",
        last_updated: new Date().toISOString(),
        meta: payload
      }, { onConflict: "key" });
      if (error) throw error;
      return true;
    } catch (err) {
      console.error("Supabase saveOneSignalConfig error:", err);
      throw err;
    }
  },

  // ══════════════════════════════════════════════════════════
  // 7b. STUDENT DIRECTORY (stored as exam_meta key)
  // ══════════════════════════════════════════════════════════
  async getStudentDirectory() {
    const sb = getSupabase();
    if (!sb) return null;
    try {
      const { data, error } = await sb.from("exam_meta").select("meta, last_updated").eq("key", "student_directory").maybeSingle();
      if (error || !data || !data.meta) return null;
      return { students: data.meta.students || [], uploadedAt: data.last_updated };
    } catch (err) {
      console.warn("Supabase getStudentDirectory error:", err);
      return null;
    }
  },

  async saveStudentDirectory(students) {
    const sb = getSupabase();
    if (!sb) return false;
    try {
      const nowIso = new Date().toISOString();
      const { error } = await sb.from("exam_meta").upsert({
        key: "student_directory",
        last_updated: nowIso,
        meta: { students: students || [], count: (students || []).length, uploadedAt: nowIso }
      }, { onConflict: "key" });
      if (error) throw error;
      return true;
    } catch (err) {
      console.error("Supabase saveStudentDirectory error:", err);
      return false;
    }
  },

  // ══════════════════════════════════════════════════════════
  // 8. GENERAL METADATA & SETTINGS (EXAM_META)
  // ══════════════════════════════════════════════════════════
  async getMeta(key) {
    const sb = getSupabase();
    if (!sb || !key) return null;
    try {
      const { data, error } = await sb.from("exam_meta").select("meta, last_updated").eq("key", key).maybeSingle();
      if (error || !data) return null;
      return data.meta || null;
    } catch (err) {
      console.warn("Supabase getMeta error:", err);
      return null;
    }
  },

  async setMeta(key, metaObj) {
    const sb = getSupabase();
    if (!sb || !key) return false;
    try {
      const nowIso = new Date().toISOString();
      const { error } = await sb.from("exam_meta").upsert({
        key,
        last_updated: nowIso,
        meta: metaObj || {}
      }, { onConflict: "key" });
      if (error) throw error;
      return true;
    } catch (err) {
      console.error("Supabase setMeta error:", err);
      return false;
    }
  }
};

window.getSupabase = getSupabase;
window.SUPABASE_CONFIG = SUPABASE_CONFIG;
window.dbClient = dbClient;
