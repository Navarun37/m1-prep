(() => {
  "use strict";

  // แนวข้อสอบแยกตามโรงเรียน (แถบด้านข้าง) เพิ่มโรงเรียนใหม่: ใส่ที่นี่ แล้วเพิ่มวิชาใน SUBJECTS ที่มี school ตรงกัน
  // เช่น { id: "bodin", name: "บดินทรเดชา", short: "บดินทร" } / { id: "horwang", name: "หอวัง", short: "หอวัง" }
  const SCHOOLS = [
    { id: "bodin", name: "บดินทรเดชา", short: "บดินทร" },
    { id: "samsen", name: "สามเสนวิทยาลัย", short: "สามเสน" },
    { id: "dekd", name: "แนว Dek-D Pre-test", short: "แนว Dek-D" }
  ];
  // real = วิชาที่มีในผลสอบจริง/ฟอร์มกรอกคะแนน, file = ชื่อไฟล์ data/<file>.js (ถ้าไม่ตรงกับ id)
  // short = ชื่อสั้นเมื่ออยู่ในหน้า/แถบของโรงเรียนนั้นแล้ว
  const SUBJECTS = [
    { id: "thai", name: "ภาษาไทย", school: "dekd", real: true },
    { id: "math", name: "คณิตศาสตร์", school: "dekd", real: true },
    { id: "sci", name: "วิทยาศาสตร์", school: "dekd", real: true },
    { id: "eng", name: "ภาษาอังกฤษ", school: "dekd", real: true },
    { id: "soc", name: "สังคมศึกษา", school: "dekd", real: true },
    // ข้อความแนะนำบนหน้าวิชา: ใส่ note (HTML) ไว้ในไฟล์คลังข้อสอบ เช่น window.BANK["ss-soc"].note
    // สามเสน เรียงตามลำดับในข้อสอบจริง: คณิต วิทย์ ไทย สังคม อังกฤษ
    { id: "ss-math", name: "คณิต แนวสามเสน", short: "คณิตศาสตร์", school: "samsen", file: "samsen-math" },
    { id: "ss-sci", name: "วิทย์ แนวสามเสน", short: "วิทยาศาสตร์", school: "samsen", file: "samsen-sci" },
    { id: "ss-thai", name: "ไทย แนวสามเสน", short: "ภาษาไทย", school: "samsen", file: "samsen-thai" },
    { id: "ss-soc", name: "สังคม แนวสามเสน", short: "สังคมศึกษา", school: "samsen", file: "samsen-soc" },
    { id: "ss-eng", name: "อังกฤษ แนวสามเสน", short: "ภาษาอังกฤษ", school: "samsen", file: "samsen-eng" },
    { id: "bd-thai", name: "ไทย แนวบดินทร", short: "ภาษาไทย", school: "bodin", file: "bodin-thai" },
    { id: "bd-soc", name: "สังคม แนวบดินทร", short: "สังคมศึกษา", school: "bodin", file: "bodin-soc" },
    { id: "bd-math", name: "คณิต แนวบดินทร", short: "คณิตศาสตร์", school: "bodin", file: "bodin-math" },
    { id: "bd-sci", name: "วิทย์ แนวบดินทร", short: "วิทยาศาสตร์", school: "bodin", file: "bodin-sci" },
    { id: "bd-eng", name: "อังกฤษ แนวบดินทร", short: "ภาษาอังกฤษ", school: "bodin", file: "bodin-eng" }
  ];
  const SUBJECT_IDS = new Set(SUBJECTS.map((s) => s.id));
  const REAL_SUBJECTS = SUBJECTS.filter((s) => s.real);
  const REAL_IDS = new Set(REAL_SUBJECTS.map((s) => s.id));
  const subjOf = (sid) => SUBJECTS.find((s) => s.id === sid) || null;
  const schoolOf = (id) => SCHOOLS.find((s) => s.id === id) || null;
  const subjectsOf = (schoolId) => SUBJECTS.filter((s) => s.school === schoolId);
  // ภารกิจวันนี้ + ปุ่ม "เริ่มฝึก" บนฐานทัพ ชี้ไปที่ชุดแรกในรายการที่ยังไม่เคยทำจบ
  // (ทำจบทุกชุดแล้ว → ชุดที่คะแนนดีที่สุดยังต่ำสุด) เปลี่ยนเป้าหมายแค่แก้ค่านี้
  const DAILY_FOCUS = { sid: "bd-math", sets: ["70n", "70n2"], mode: "exam", name: "ทำแนวบดินทรเดชา คณิตศาสตร์ 1 ชุด" };
  // วันสอบที่รู้แล้ว (เพิ่มได้เรื่อย ๆ) นับถอยหลังจะแสดงสนามที่ใกล้ที่สุดที่ยังไม่ผ่าน note = เวลา/ห้องสอบ (ไม่ใส่ก็ได้)
  const EXAMS = [
    { name: "สอบเข้า ม.1 สามเสนวิทยาลัย", date: "2026-12-13" },
    { name: "สอบเข้า ม.1 บดินทรเดชา (สิงห์ สิงหเสนี)", date: "2027-01-10", note: "ห้องปกติ 09.00–12.00 น." },
    { name: "สอบเข้า ม.1 หอวัง", date: "2027-01-17" }
  ];
  const TH_NUM = ["๑", "๒", "๓", "๔", "๕"];
  const KEY = "m1prep:v1";         // { stats, wrong, history, lastSubject }
  const QKEY = "m1prep:quiz:v1";   // ชุดที่ทำค้างไว้ แยกตามวิชา { [sid]: savedQuiz }
  const RKEY = "m1prep:result:v1"; // ผลชุดล่าสุด เพื่อให้รีเฟรชหน้าผลคะแนนแล้วยังอยู่
  const SKEY = "m1prep:scores:v1"; // ผลสอบที่บันทึกเอง [{id,date,name,subject,score,full}]
  const SCOPES = ["all", "wrong", "topic", "set"];
  const HISTORY_MAX = 5000;        // ต้องตรงกับ sync.js

  const app = document.getElementById("app");
  const nav = document.getElementById("subjects");
  const live = document.getElementById("live");

  const hasOwn = (o, k) => o != null && Object.prototype.hasOwnProperty.call(o, k);
  const isObj = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));

  // ---------- เก็บผลในเครื่อง ----------
  // localStorage อาจใช้ไม่ได้ (ปิดคุกกี้ / โหมดส่วนตัวบางเบราว์เซอร์ / เต็ม) จึงมีหน่วยความจำสำรองไว้
  const storageOK = (() => {
    try { const k = "m1prep:test"; localStorage.setItem(k, "1"); localStorage.removeItem(k); return true; }
    catch { return false; }
  })();
  const mem = {};
  let brokenReset = false;

  function readJSON(key) {
    if (hasOwn(mem, key)) return mem[key];
    if (!storageOK) return null;
    let raw = null;
    try { raw = localStorage.getItem(key); } catch { return null; }
    if (raw == null) return null;
    try { return JSON.parse(raw); }
    catch {
      // เก็บของเสียไว้เผื่อกู้คืน แล้วเริ่มใหม่แทนที่จะพังทั้งหน้า (แจ้งเด็กครั้งเดียว)
      try { localStorage.setItem(key + ":broken", raw); localStorage.removeItem(key); } catch {}
      if (key === KEY) brokenReset = true;
      return null;
    }
  }
  // silent = เขียนจากการซิงก์ ไม่ต้องแจ้ง sync.js ซ้ำ
  function writeJSON(key, val, silent) {
    let ok = false;
    if (storageOK) {
      try {
        if (val == null) localStorage.removeItem(key);
        else localStorage.setItem(key, JSON.stringify(val));
        delete mem[key];
        ok = true;
      } catch {}
    }
    if (!ok) mem[key] = val == null ? null : JSON.parse(JSON.stringify(val));
    if (!silent && (key === KEY || key === SKEY)) {
      try { window.dispatchEvent(new CustomEvent("m1prep:local-change", { detail: { key } })); } catch {}
    }
    return ok;
  }

  function normStore(o) {
    o = isObj(o) ? o : {};
    const stats = {};
    if (isObj(o.stats)) {
      for (const [id, s] of Object.entries(o.stats)) {
        if (isObj(s) && id !== "__proto__") stats[id] = { seen: +s.seen || 0, correct: +s.correct || 0, last: !!s.last };
      }
    }
    const wrong = Array.isArray(o.wrong) ? [...new Set(o.wrong.filter((x) => typeof x === "string"))] : [];
    const history = Array.isArray(o.history)
      ? o.history.filter((h) => isObj(h) && typeof h.subject === "string" && Number.isFinite(h.score) && Number.isFinite(h.total))
      : [];
    return { ...o, stats, wrong, history, lastSubject: typeof o.lastSubject === "string" ? o.lastSubject : "" };
  }
  let store = normStore(readJSON(KEY));
  // อ่านใหม่ทุกครั้งก่อนแก้ เพื่อไม่ทับผลจากอีกแท็บ
  const refresh = () => { store = normStore(readJSON(KEY)); };
  const mutate = (fn) => { refresh(); fn(store); writeJSON(KEY, store); };

  // ---------- คลังข้อสอบ (ตรวจรูปแบบก่อนใช้ ข้อที่เสียจะถูกข้าม ไม่ทำให้ทั้งวิชาพัง) ----------
  const subjName = (sid) => (SUBJECTS.find((s) => s.id === sid) || { name: sid }).name;
  const bankCache = {};
  function bank(sid) {
    if (!SUBJECT_IDS.has(sid)) return null;
    if (hasOwn(bankCache, sid)) return bankCache[sid];
    let out = null;
    try {
      const raw = hasOwn(window.BANK, sid) ? window.BANK[sid] : null;
      if (raw && Array.isArray(raw.questions)) {
        const seen = new Set();
        const questions = [];
        raw.questions.forEach((q, i) => {
          const ok = q && typeof q.id === "string" && q.id && !seen.has(q.id) && typeof q.q === "string" &&
            Array.isArray(q.choices) && q.choices.length >= 2 && q.choices.length <= 5 &&
            Number.isInteger(q.answer) && q.answer >= 1 && q.answer <= q.choices.length;
          if (!ok) { console.warn(`[m1prep] ข้ามข้อที่รูปแบบไม่ถูกต้อง: ${sid}[${i}]`, q && q.id); return; }
          seen.add(q.id);
          questions.push({
            ...q,
            topic: typeof q.topic === "string" && q.topic.trim() ? q.topic : "ทั่วไป",
            level: clamp(Math.round(+q.level) || 3, 1, 5),
            choices: q.choices.map((c) => (c == null ? "" : String(c))),
            explain: typeof q.explain === "string" ? q.explain : "",
            unsure: typeof q.unsure === "string" ? q.unsure : ""
          });
        });
        if (questions.length) {
          // ชุดข้อสอบตามปี (ถ้ามี) { id, label, room, mins, src } เรียงข้อตามลำดับในไฟล์
          const sets = (Array.isArray(raw.sets) ? raw.sets : [])
            .filter((s) => isObj(s) && typeof s.id === "string" && s.id && typeof s.label === "string")
            .map((s) => ({
              id: s.id, label: s.label, room: typeof s.room === "string" ? s.room : "",
              mins: Number.isFinite(+s.mins) && +s.mins > 0 ? +s.mins : 0,
              src: typeof s.src === "string" ? s.src : "", timeNote: typeof s.timeNote === "string" ? s.timeNote : "",
              qs: questions.filter((q) => q.set === s.id)
            }))
            .filter((s) => s.qs.length);
          out = {
            name: typeof raw.name === "string" && raw.name ? raw.name : subjName(sid),
            questions,
            sets,
            note: typeof raw.note === "string" ? raw.note : "",
            byId: new Map(questions.map((q) => [q.id, q]))
          };
        }
      }
    } catch (e) { console.error("[m1prep] โหลดคลังข้อสอบไม่ได้", sid, e); }
    bankCache[sid] = out;
    return out;
  }
  function notes(sid) {
    if (!SUBJECT_IDS.has(sid)) return [];
    const raw = hasOwn(window.NOTES, sid) ? window.NOTES[sid] : null;
    if (!Array.isArray(raw)) return [];
    return raw.filter((n) => n && n.id != null && typeof n.html === "string").map((n) => ({
      ...n, id: String(n.id), title: String(n.title || n.id), topics: Array.isArray(n.topics) ? n.topics : []
    }));
  }
  // index.html บันทึกไฟล์ที่โหลดไม่สำเร็จ (404 / syntax error) ไว้ใน window.M1_LOAD_ERRORS
  const fileOf = (sid) => ((subjOf(sid) || {}).file || sid).replace(/[^\w-]/g, "");
  const loadFailed = (sid) => (window.M1_LOAD_ERRORS || []).some((src) => new RegExp(`/data/(notes-)?${fileOf(sid)}\\.js`).test(src));

  // ---------- ชุดข้อสอบตามปี ----------
  const setOf = (sid, setId) => { const b = bank(sid); return b ? b.sets.find((s) => s.id === setId) || null : null; };
  // ประวัติของชุดนี้ (label ของชุดใช้ผูกกับ history เพราะซิงก์ข้ามเครื่องได้)
  function setRecord(sid, set) {
    const hs = store.history.filter((h) => h.subject === sid && h.label === set.label && h.total === set.qs.length);
    const best = hs.reduce((m, h) => Math.max(m, h.score), -1);
    // done = ทำจบจริง (ตอบอย่างน้อยครึ่งชุด) ใช้ตัดสินว่าภารกิจวันนี้จะไปชุดถัดไปหรือยัง
    const done = hs.filter((h) => (Number.isFinite(h.answered) ? h.answered : h.total) * 2 >= h.total).length;
    return { n: hs.length, done, best: best < 0 ? null : best };
  }
  const setHref = (sid, setId, mode) => `#/quiz/${sid}/set/${enc(setId)}/${mode === "practice" ? "practice" : "exam"}`;
  // เป้าหมายของภารกิจวันนี้ตาม DAILY_FOCUS
  function focusTarget() {
    const b = bank(DAILY_FOCUS.sid);
    if (!b) return null;
    const sets = DAILY_FOCUS.sets.map((id) => b.sets.find((s) => s.id === id)).filter(Boolean);
    if (!sets.length) return null;
    const recs = sets.map((s) => ({ s, r: setRecord(DAILY_FOCUS.sid, s) }));
    const pick = recs.find((x) => !x.r.done) ||
      recs.slice().sort((a, c) => a.r.best / a.s.qs.length - c.r.best / c.s.qs.length)[0];
    return { sid: DAILY_FOCUS.sid, set: pick.s, href: setHref(DAILY_FOCUS.sid, pick.s.id, DAILY_FOCUS.mode) };
  }

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const plain = (html) => { const t = document.createElement("template"); t.innerHTML = html; return t.content.textContent; };
  const fmtTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  const levelDots = (n) => `<span class="level"><span aria-hidden="true">${[1, 2, 3, 4, 5].map((i) => i <= n ? '<span class="on">●</span>' : "●").join("")}</span><span class="sr-only">ความยาก ${n} จาก 5</span></span>`;
  const enc = encodeURIComponent;
  const modeName = (m) => (m === "exam" ? "จำลองสอบ" : "ฝึกทีละข้อ");

  const topicsOf = (qs) => {
    const map = new Map();
    qs.forEach((q) => { if (!map.has(q.topic)) map.set(q.topic, []); map.get(q.topic).push(q); });
    return map;
  };

  function defaultSubject() {
    if (SUBJECT_IDS.has(store.lastSubject) && bank(store.lastSubject)) return store.lastSubject;
    const s = SUBJECTS.find((x) => bank(x.id));
    return s ? s.id : SUBJECTS[0].id;
  }

  // เปลี่ยนหน้าโดยไม่เพิ่มประวัติ (กันกดย้อนกลับแล้ววนกลับมาที่หน้าเดิม)
  let goDepth = 0;
  function go(hash) {
    const before = location.href;
    location.replace(hash);
    if (location.href === before && goDepth < 3) { goDepth++; try { route(); } finally { goDepth--; } }
  }

  function announce(text) {
    if (!live) return;
    live.textContent = "";
    setTimeout(() => { live.textContent = text; }, 60);
  }

  const MARK_TICK = '<svg class="mark" viewBox="0 0 40 40" aria-hidden="true"><path d="M7 21 L16 30 L34 9"/></svg>';
  const MARK_CROSS = '<svg class="mark" viewBox="0 0 40 40" aria-hidden="true"><path d="M10 10 L30 30"/><path d="M30 10 L10 30"/></svg>';
  const SCORE_RING = '<svg viewBox="0 0 168 120" aria-hidden="true"><path d="M150 40 C 140 8, 40 4, 16 38 C -2 66, 30 112, 92 110 C 150 108, 172 70, 146 30 C 136 16, 112 8, 96 9"/></svg>';

  // ---------- ชุดที่ทำค้าง (รีเฟรช / มือถือปิดแท็บ แล้วกลับมาทำต่อได้) ----------
  let quiz = null;
  let tick = null;
  let lockUntil = 0;
  const lock = (ms = 350) => { lockUntil = Date.now() + ms; };

  const savedAll = () => { const o = readJSON(QKEY); return isObj(o) ? o : {}; };
  function getSaved(sid) {
    const s = savedAll()[sid];
    return isObj(s) && Array.isArray(s.ids) && !s.done && s.sid === sid ? s : null;
  }
  function setSaved(sid, val) {
    const all = savedAll();
    if (val) all[sid] = val; else delete all[sid];
    writeJSON(QKEY, all);
  }
  const elapsedMs = (qz) => qz.elapsed + (qz.seg ? Date.now() - qz.seg : 0);
  function startClock() {
    if (quiz && !quiz.done && !quiz.seg && document.visibilityState !== "hidden") quiz.seg = Date.now();
  }
  function pauseClock() {
    if (quiz && quiz.seg) { quiz.elapsed += Date.now() - quiz.seg; quiz.seg = null; }
  }
  const answeredOf = (qz) => qz.list.filter((x) => qz.picks[x.id] != null).length;
  const serialize = (qz) => ({
    v: 1, sid: qz.sid, scope: qz.scope, arg: qz.arg, mode: qz.mode, label: qz.label,
    ids: qz.list.map((q) => q.id), idx: qz.idx, picks: qz.picks, elapsed: elapsedMs(qz),
    done: qz.done, score: qz.score, secs: qz.secs, t: Date.now()
  });
  function persist() {
    if (quiz && !quiz.done) setSaved(quiz.sid, serialize(quiz));
  }
  function hydrate(s) {
    if (!isObj(s) || !Array.isArray(s.ids)) return null;
    const b = bank(s.sid);
    if (!b) return null;
    const list = s.ids.map((id) => b.byId.get(id)).filter(Boolean);
    if (!list.length) return null;
    const picks = {};
    if (isObj(s.picks)) list.forEach((q) => {
      const p = s.picks[q.id];
      if (Number.isInteger(p) && p >= 1 && p <= q.choices.length) picks[q.id] = p;
    });
    const qz = {
      sid: s.sid, scope: SCOPES.includes(s.scope) ? s.scope : "all", arg: typeof s.arg === "string" ? s.arg : null,
      mode: s.mode === "exam" ? "exam" : "practice", label: typeof s.label === "string" ? s.label : "",
      list, idx: clamp(s.idx | 0, 0, list.length - 1), picks,
      elapsed: Math.max(0, +s.elapsed || 0), seg: null, done: !!s.done, secs: Math.max(0, +s.secs || 0)
    };
    qz.score = list.filter((q) => picks[q.id] === q.answer).length;
    return qz;
  }
  const hasArg = (scope) => scope === "topic" || scope === "set";
  const sameKey = (s, sid, scope, arg, mode) =>
    s.sid === sid && s.scope === scope && s.mode === mode && (!hasArg(scope) || s.arg === arg);
  const quizHash = (s) => s.scope === "topic"
    ? `#/quiz/${s.sid}/topic/${enc(s.arg)}`
    : s.scope === "set" ? setHref(s.sid, s.arg, s.mode)
    : `#/quiz/${s.sid}/${s.scope}/${s.mode}`;
  // เวลาแนะนำ (นาที) ของชุดที่กำลังทำ 0 = ไม่มี (นับเวลาขึ้นอย่างเดียว)
  const targetMins = (qz) => { if (!qz || qz.scope !== "set") return 0; const s = setOf(qz.sid, qz.arg); return s ? s.mins : 0; };
  const onQuizRoute = () => location.hash.startsWith("#/quiz/");
  // ชุดที่ทำค้างไว้และเริ่มทำไปแล้วจริง (ไม่นับชุดที่แค่เปิดดูข้อแรก)
  function resumable(sid) {
    const saved = getSaved(sid);
    const qz = saved ? hydrate(saved) : null;
    return qz && (answeredOf(qz) > 0 || qz.idx > 0) ? qz : null;
  }
  function resetNoticeHtml() {
    if (!brokenReset) return ""; // ล้างตอน hashchange ไม่ใช่ตอนวาด เพราะหน้าแรกอาจถูกวาดซ้ำ
    return `<p class="notice" role="status">ข้อมูลในเครื่องนี้เสียหาย เว็บจึงเริ่มบันทึกใหม่ ข้อมูลเดิมเก็บสำรองไว้ในเครื่องแล้ว (m1prep:v1:broken)</p>`;
  }

  // ---------- แถบเมนูหลัก + แถบโรงเรียน ----------
  // active: "home" | "weak" | "bank" | "notes" | "scores" | <sid> | "school:<id>"
  // มือถือ: ปุ่ม ☰ เปิดแถบรายชื่อโรงเรียน/วิชาจากด้านซ้าย (จอกว้างแถบนี้อยู่ในแถบข้างตลอด)
  const menuBtn = document.getElementById("menu-btn"), scrim = document.getElementById("drawer-scrim");
  const drawerOpen = () => document.documentElement.classList.contains("drawer-open");
  function setDrawer(open, { focus = true } = {}) {
    if (!menuBtn || open === drawerOpen()) return;
    document.documentElement.classList.toggle("drawer-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "ปิดรายชื่อโรงเรียนและวิชา" : "เปิดรายชื่อโรงเรียนและวิชา");
    if (scrim) scrim.hidden = !open;
    if (!focus) return;
    if (open) { const a = schoolsNav && (schoolsNav.querySelector("[aria-current]") || schoolsNav.querySelector("a")); if (a) a.focus(); }
    else menuBtn.focus();
  }
  if (menuBtn) {
    menuBtn.addEventListener("click", () => setDrawer(!drawerOpen()));
    if (scrim) scrim.addEventListener("click", () => setDrawer(false));
    // กดลิงก์ในแถบ (รวมลิงก์ของหน้าที่เปิดอยู่ ซึ่งไม่เกิด hashchange) → ปิดแถบ
    document.addEventListener("click", (e) => { if (drawerOpen() && e.target.closest && e.target.closest("#schools a")) setDrawer(false, { focus: false }); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && drawerOpen()) setDrawer(false); });
    window.addEventListener("hashchange", () => setDrawer(false, { focus: false }));
    window.matchMedia("(min-width: 1024px)").addEventListener("change", (m) => { if (m.matches) setDrawer(false, { focus: false }); });
  }
  const schoolsNav = document.getElementById("schools");
  // ไอคอนพิกเซลของเมนูหลัก (วาดเอง 12×12 ช่อง)
  const TAB_ICON = {
    home: "M6 1h1v1h1v1h1v1h1v1h1v1h1v1h-1v5h-3v-3h-3v3h-3v-5h-1v-1h1v-1h1v-1h1v-1h1v-1h1z",
    bank: "M1 1h10v3h-10zM2 5h8v6h-8zM4 6v2h4v-2z",
    notes: "M1 1h4v1h1v1h1v-1h1v-1h4v10h-4v1h-4v-1h-4zM2 2v8h3v-7h-1v-1zM7 3v7h3v-8h-2v1z",
    scores: "M2 0h8v1h2v3h-1v1h-1v1h-1v1h-2v2h2v1h1v2h-8v-2h1v-1h2v-2h-2v-1h-1v-1h-1v-1h-1v-3h2zM1 2v1h1v-1zM10 2v1h1v-1z",
    tutor: "M1 1h10v10h-10zM2 2v8h8v-8zM5 3h2v2h2v2h-2v2h-2v-2h-2v-2h2z"
  };
  const TABS = [["home", "#/", "หน้าแรก"], ["bank", "#/bank", "คลังข้อสอบ"], ["tutor", "#/tutor", "ติวคณิต"], ["notes", "#/notes", "สรุปเนื้อหา"], ["scores", "#/scores", "ผลสอบ"]];
  function renderNav(active) {
    const cur = (k) => (k === active ? ' aria-current="page"' : "");
    // เปิดสรุปของวิชาใดก็ตาม ให้แท็บ "สรุปเนื้อหา" ติดไฟ
    // หน้าโรงเรียน/วิชา/ข้อสอบ อยู่ใต้ "คลังข้อสอบ" ส่วนหน้าฝึกจุดอ่อนเข้าจากหน้าแรก
    const tab = /^#\/(notes|review)(\/|$)/.test(location.hash) ? "notes"
      : /^#\/tutor(\/|$)/.test(location.hash) ? "tutor"
      : TABS.some(([k]) => k === active) ? active
      : subjOf(active) || String(active).startsWith("school:") ? "bank" : "home";
    nav.innerHTML = TABS.map(([k, href, label]) =>
      `<a href="${href}" class="tab tab-${k}"${k === tab ? ' aria-current="page"' : ""}>` +
      `<svg viewBox="0 0 12 12" width="22" height="22" shape-rendering="crispEdges" aria-hidden="true" focusable="false"><path fill="currentColor" fill-rule="evenodd" d="${TAB_ICON[k]}"/></svg>` +
      `<span>${label}</span></a>`).join("");
    if (!schoolsNav) return;
    const subj = subjOf(active);
    const activeSchool = subj ? subj.school : String(active).startsWith("school:") ? String(active).slice(7) : "";
    // aria-current: หน้าโรงเรียนเอง = page, อยู่ในวิชาของโรงเรียนนั้น = true
    const schCur = (id) => (id !== activeSchool ? "" : subj ? ' aria-current="true"' : ' aria-current="page"');
    const visible = SCHOOLS.filter((sc) => subjectsOf(sc.id).length);
    const subLink = (s, cls) => `<a class="${cls}" href="#/s/${s.id}" style="--c:${SERIES[s.id] || "var(--lime)"}"${cur(s.id)}>${esc(s.short || s.name)}</a>`;
    const tree = visible.map((sc) => `
      <li class="sch${sc.id === activeSchool ? " on" : ""}">
        <a class="sch-link" href="#/school/${sc.id}"${schCur(sc.id)}>${esc(sc.name)}</a>
        <ul class="sch-subs">${subjectsOf(sc.id).map((s) => `<li>${subLink(s, "sub-link")}</li>`).join("")}</ul>
      </li>`).join("");
    schoolsNav.innerHTML = `
      <div class="sch-tree"><p class="sch-h">แนวข้อสอบตามโรงเรียน</p><ul class="sch-list">${tree}</ul></div>`;
  }

  // ---------- หน้าแรกของวิชา ----------
  function viewHome(sid) {
    if (!SUBJECT_IDS.has(sid)) return go(`#/s/${defaultSubject()}`);
    const b = bank(sid);
    renderNav(sid);
    if (b && store.lastSubject !== sid) mutate((st) => { st.lastSubject = sid; });

    const storageNote = storageOK ? "" :
      `<p class="notice">เบราว์เซอร์นี้ไม่ยอมให้บันทึกข้อมูล คะแนนและข้อที่ตอบผิดจะหายเมื่อปิดหน้านี้ (ลองปิดโหมดไม่ระบุตัวตน)</p>`;

    if (!b) {
      const other = SUBJECTS.find((s) => s.id !== sid && bank(s.id));
      app.innerHTML = `
        <h1>${esc(subjName(sid))}</h1>
        ${loadFailed(sid)
          ? `<p class="lede">โหลดข้อสอบวิชานี้ไม่สำเร็จ อาจเป็นเพราะอินเทอร์เน็ตหลุด ลองโหลดหน้าใหม่อีกครั้ง</p>
             <div class="actions"><button class="btn" data-act="reload">โหลดหน้าใหม่</button>
             ${other ? `<a class="btn ghost" href="#/s/${other.id}">ไปที่${esc(other.name)}</a>` : ""}</div>`
          : `<p class="lede">วิชานี้ยังไม่มีข้อสอบ${other ? ` ระหว่างนี้ลองฝึก${esc(other.name)}ไปก่อนได้` : ""}</p>
             ${other ? `<div class="actions"><a class="btn" href="#/s/${other.id}">ไปที่${esc(other.name)}</a></div>` : ""}`}
        ${storageNote}`;
      return;
    }

    const qs = b.questions;
    const wrong = store.wrong.filter((id) => b.byId.has(id));
    const topics = topicsOf(qs);
    const exam = nextExam();
    const hist = store.history.filter((h) => h.subject === sid).slice(-5).reverse();

    const saved = getSaved(sid);
    const resume = saved ? hydrate(saved) : null;
    let resumeHtml = "";
    if (resume && (answeredOf(resume) > 0 || resume.idx > 0)) {
      const n = resume.list.length;
      const where = resume.mode === "exam"
        ? `ตอบแล้ว ${answeredOf(resume)} จาก ${n} ข้อ`
        : `ทำถึงข้อ ${resume.idx + 1} จาก ${n}`;
      resumeHtml = `
      <section class="resume" aria-label="ชุดที่ทำค้างไว้">
        <h2>ทำค้างไว้</h2>
        <p>${modeName(resume.mode)} ${esc(resume.label)} · ${where}</p>
        <div class="actions">
          <a class="btn" href="${quizHash(resume)}">ทำต่อ</a>
          <a class="btn ghost" href="#/restart/${sid}">เริ่มใหม่</a>
        </div>
      </section>`;
    }

    const tocRows = [...topics].map(([name, list]) => {
      const seen = list.filter((q) => store.stats[q.id]);
      const ok = list.filter((q) => store.stats[q.id] && store.stats[q.id].last).length;
      const mark = seen.length ? `${ok}/${list.length}` : "";
      return `<li><a href="#/quiz/${sid}/topic/${enc(name)}">
        <span class="toc-name">${esc(name)}</span>
        <span class="toc-meta">${list.length} ข้อ</span>
        <span class="toc-mark"><span aria-hidden="true">${mark}</span><span class="sr-only">${mark ? `ตอบถูก ${ok} จาก ${list.length}` : "ยังไม่ได้ทำ"}</span></span>
      </a></li>`;
    }).join("");

    const noteRows = notes(sid).map((n) =>
      `<li><a href="#/notes/${sid}/${enc(n.id)}"><span class="toc-name">${esc(n.title)}</span></a></li>`
    ).join("");

    app.innerHTML = `
      <p class="backlink"><a href="#/bank">← คลังข้อสอบ</a>${schoolOf((subjOf(sid) || {}).school) && subjectsOf(subjOf(sid).school).length > 1 ? `<span class="crumb-sep" aria-hidden="true">/</span><a href="#/school/${subjOf(sid).school}">${esc(schoolOf(subjOf(sid).school).name)}</a>` : ""}</p>
      <h1 class="stage-title" style="--c:${SERIES[sid]}"><span class="cube sm" aria-hidden="true"><span>${GLYPH[sid] || ""}</span></span>${subjOf(sid).school === "dekd" ? `ด่าน${esc(b.name)}` : `<span>ด่าน${esc((schoolOf(subjOf(sid).school) || {}).name || "")}<small class="stage-sub">${esc(subjOf(sid).short || b.name)}</small></span>`}</h1>
      ${b.note ? `<p class="real-note">${b.note}</p>` : ""}
      ${exam ? `
      <div class="countdown">
        <span class="days">${exam.days === 0 ? "วันนี้" : exam.days}</span>
        <span class="what">${exam.days === 0 ? "วันสอบ " : "วัน ก่อน"}${esc(exam.name)}
          <small>${exam.at.toLocaleDateString("th-TH", { day: "numeric", month: "long", year: "numeric" })}${exam.note ? ` · ${esc(exam.note)}` : ""}</small></span>
      </div>` : ""}
      ${realScoreLine(sid)}
      ${resetNoticeHtml()}${storageNote}
      ${resumeHtml}

      ${b.sets.length ? setsSection(sid, b, resumeHtml ? resume : null) : `
      <h2>ทำครบชุด ${qs.length} ข้อ</h2>
      <p class="lede">ฝึกทีละข้อจะเห็นเฉลยทันทีหลังตอบ ส่วนจำลองสอบจะจับเวลาและตรวจตอนส่ง</p>
      <div class="actions">
        <a class="btn" href="#/quiz/${sid}/all/practice">ฝึกทีละข้อ</a>
        <a class="btn ghost" href="#/quiz/${sid}/all/exam">จำลองสอบ</a>
      </div>`}

      <h2>ข้อที่ตอบผิด</h2>
      ${wrong.length
        ? `<p class="lede">ตอบถูกเมื่อไหร่ ข้อนั้นจะหายไปจากรายการนี้</p>
           <div class="actions">${saved && saved.scope === "wrong" && resume
             ? `<a class="btn" href="${quizHash(saved)}">ทำต่อ (ทบทวนข้อที่ผิด)</a>`
             : `<a class="btn" href="#/quiz/${sid}/wrong/practice">ทำซ้ำ ${wrong.length} ข้อ</a>`}</div>`
        : `<p class="empty">ยังไม่มีข้อที่ตอบผิด ทำข้อสอบสักชุดก่อน ข้อที่ผิดจะมารวมไว้ที่นี่</p>`}

      <h2>ฝึกตามหัวข้อ</h2>
      <ul class="toc">${tocRows}</ul>

      ${noteRows ? `<h2>สรุปเนื้อหา</h2><ul class="toc">${noteRows}</ul>` : ""}

      ${hist.length ? `<h2>ทำไปแล้ว</h2><ul class="history">${hist.map((h) => {
        const d = new Date(h.t);
        const when = isNaN(d) ? "" : ` — ${d.toLocaleDateString("th-TH", { day: "numeric", month: "short" })} ${d.toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" })}`;
        return `<li><b>${h.score}/${h.total}</b> ${esc(h.label || "")}${when}${h.secs ? `, ใช้เวลา ${fmtTime(h.secs)}` : ""}</li>`;
      }).join("")}</ul>` : ""}
    `;
  }

  // การ์ดชุดข้อสอบตามปี (หน้าวิชาที่มี sets) ห้องปกติขึ้นก่อน
  const ROOM_ORDER = ["ปกติ", "พิเศษ"];
  const ROOM_TITLE = { "ปกติ": "ห้องปกติ (แนวเดียวกับสนามจริงของน้อง)", "ทั่วไป": "ห้องเรียนทั่วไป (แนวเดียวกับสนามจริงของน้อง)", "พิเศษ": "ห้องพิเศษ (โจทย์ยากขึ้น ไว้ท้าทาย)", "ห้องวิทย์": "ห้องเรียนพิเศษวิทย์ (ยากกว่าสนามของน้อง)", "EP": "English Program (โจทย์เป็นภาษาอังกฤษ)" };
  function setsSection(sid, b, resume) {
    const focus = focusTarget();
    const rooms = [...new Set(b.sets.map((s) => s.room))].sort((x, y) =>
      (ROOM_ORDER.indexOf(x) + 1 || 99) - (ROOM_ORDER.indexOf(y) + 1 || 99));
    const card = (set) => {
      const rec = setRecord(sid, set);
      const isFocus = focus && focus.sid === sid && focus.set.id === set.id;
      const res = resume && resume.scope === "set" && resume.arg === set.id ? resume : null;
      const btn = (mode, cls, text) => `<a class="btn${cls}" href="${setHref(sid, set.id, mode)}">${res && res.mode === mode ? `ทำต่อ (${modeName(mode)})` : text}</a>`;
      return `<li class="set-card${isFocus ? " focus" : ""}">
        <div class="set-top">
          <h3 class="set-name">${esc(set.label)}</h3>
          ${isFocus ? `<span class="set-tag">ภารกิจวันนี้</span>` : ""}${res ? `<span class="resume-badge">ทำค้างไว้</span>` : ""}
        </div>
        <p class="set-meta"><span class="px">${set.qs.length}</span> ข้อ${set.mins ? ` · เวลาแนะนำ <span class="px">${set.mins}</span> นาที` : ""}</p>
        ${set.src ? `<p class="set-src">${esc(set.src)}</p>` : ""}
        <p class="set-best">${rec.best == null ? "ยังไม่เคยทำ" : `คะแนนดีที่สุด <b class="px">${rec.best}/${set.qs.length}</b> · ทำแล้ว ${rec.n} ครั้ง`}</p>
        <div class="actions">${btn("exam", "", "จำลองสอบ จับเวลา")}${btn("practice", " ghost", "ฝึกทีละข้อ")}</div>
      </li>`;
    };
    return `
      <h2>เลือกชุดข้อสอบ</h2>
      <p class="lede">ทุกชุดแต่งใหม่ตามรูปแบบข้อสอบจริงของแต่ละปี จำลองสอบจะจับเวลาและตรวจตอนส่ง ส่วนฝึกทีละข้อจะเห็นเฉลยทันที</p>
      ${rooms.map((r) => `
        <h3 class="room-h">${esc(ROOM_TITLE[r] || (r ? `ห้อง${r}` : "ชุดอื่น ๆ"))}</h3>
        <ul class="set-list">${b.sets.filter((s) => s.room === r).map(card).join("")}</ul>`).join("")}
      ${b.sets.some((s) => s.mins) ? `<p class="hint">เวลาแนะนำคิดจากเวลาสอบจริง (ห้องปกติสอบ 5 วิชารวม 3 ชั่วโมง ตกวิชาละราว 30–35 นาที) ถ้าเกินเวลา นาฬิกาจะเปลี่ยนสี แต่ยังทำต่อได้</p>` : ""}`;
  }

  // ---------- หน้าโรงเรียน (รวมวิชาของโรงเรียนนั้น) ----------
  function viewSchool(id) {
    const sc = schoolOf(id);
    if (!sc) return go("#/");
    const subs = subjectsOf(id).filter((s) => bank(s.id));
    if (subs.length === 1) return go(`#/s/${subs[0].id}`);
    renderNav(`school:${id}`);
    app.innerHTML = `
      <p class="backlink"><a href="#/bank">← คลังข้อสอบ</a></p>
      <h1 class="page-title">${esc(sc.name)}</h1>
      ${id === "dekd" ? `<p class="lede">คลังโจทย์แนว Dek-D Pre-test (อิงแนวสอบเข้า ม.1 โรงเรียนชั้นนำ) ครบ 5 วิชา เลือกวิชาที่จะฝึก</p>` : ""}
      ${id === "samsen" ? `<p class="lede">แนวข้อสอบ Pre-Test สามเสนวิทยาลัย แต่ละวิชาแบ่งเป็นชุด ทำแบบจำลองสอบจับเวลาได้ เลือกวิชาที่จะฝึก</p>` : ""}
      ${id === "bodin" ? `<p class="lede">แนวข้อสอบ Pre-Test บดินทรเดชา ห้องเรียนทั่วไป 5 วิชา วิชาละ 25 ข้อ เรียงตามลำดับในข้อสอบ เลือกวิชาที่จะฝึก</p>` : ""}
      ${subs.length ? `<ul class="stages${subs.some((s) => bank(s.id).sets.length) ? " featured" : ""}">${subs.map((s) => stageCard({ ...s, m: mastery(s.id) })).join("")}</ul>`
        : `<p class="empty">ยังไม่มีข้อสอบของโรงเรียนนี้</p>`}`;
  }

  // ---------- แท็บ "คลังข้อสอบ": ทุกโรงเรียน ทุกวิชา ในหน้าเดียว ----------
  function viewBank() {
    renderNav("bank");
    const groups = SCHOOLS.map((sc) => ({ sc, subs: subjectsOf(sc.id).filter((s) => bank(s.id)) })).filter((g) => g.subs.length);
    app.innerHTML = `
      <h1 class="page-title">คลังข้อสอบ</h1>
      <p class="lede">เลือกโรงเรียนแล้วเลือกวิชาที่จะฝึก บนมือถือกดปุ่ม <span class="nowrap">☰ มุมซ้ายบน</span> เปิดรายชื่อโรงเรียนได้จากทุกหน้า</p>
      ${groups.map(({ sc, subs }) => `
        <section class="bank-school" aria-labelledby="bk-${sc.id}">
          <h2 id="bk-${sc.id}"><a href="#/school/${sc.id}">${esc(sc.name)}</a></h2>
          <ul class="stages${subs.some((s) => bank(s.id).sets.length) ? " featured" : ""}">${subs.map((s) => stageCard({ ...s, m: mastery(s.id) })).join("")}</ul>
        </section>`).join("") || `<p class="empty">ยังไม่มีข้อสอบ</p>`}`;
  }

  // ---------- ทำข้อสอบ ----------
  function startQuiz(sid, scope, arg, mode) {
    const b = bank(sid);
    if (!b || !SCOPES.includes(scope)) return go(`#/s/${SUBJECT_IDS.has(sid) ? sid : defaultSubject()}`);
    mode = scope === "topic" ? "practice" : (mode === "exam" ? "exam" : "practice");

    // กลับมาที่ชุดเดิม (รีเฟรช / กดย้อนกลับ / ปุ่มทำต่อ) → ทำต่อจากที่ค้างไว้
    const saved = getSaved(sid);
    if (saved && sameKey(saved, sid, scope, arg, mode)) {
      const qz = hydrate(saved);
      if (qz) { quiz = qz; renderNav(sid); renderQuestion(); return; }
      setSaved(sid, null);
    }

    let list = b.questions;
    let label = "ครบชุด";
    if (scope === "topic") { list = list.filter((q) => q.topic === arg); label = `หัวข้อ ${arg}`; }
    if (scope === "set") { const set = b.sets.find((s) => s.id === arg); list = set ? set.qs : []; label = set ? set.label : ""; }
    if (scope === "wrong") { const w = new Set(store.wrong); list = list.filter((q) => w.has(q.id)); label = "ข้อที่ตอบผิด"; }
    if (!list.length) return go(`#/s/${sid}`);

    // จำลองสอบที่ค้างไว้ยังไม่ได้บันทึกคะแนน ถามก่อนทับ (ฝึกทีละข้อบันทึกทุกข้อแล้ว ไม่ต้องถาม)
    if (saved && saved.mode === "exam" && isObj(saved.picks) && Object.keys(saved.picks).length) {
      const n = Object.keys(saved.picks).length;
      const ok = confirm(`มีจำลองสอบที่ทำค้างไว้ (ตอบแล้ว ${n}/${saved.ids.length} ข้อ)\n\nกด "ตกลง" เพื่อเริ่มชุดใหม่ คำตอบชุดเดิมจะหายไป\nกด "ยกเลิก" เพื่อกลับไปทำชุดเดิมต่อ`);
      if (!ok) return go(quizHash(saved));
    }

    quiz = { sid, scope, arg: hasArg(scope) ? arg : null, label, mode, list, idx: 0, picks: {}, elapsed: 0, seg: null, done: false, secs: 0, score: 0 };
    persist();
    renderNav(sid);
    renderQuestion();
  }

  function restart(sid) {
    const saved = getSaved(sid);
    if (!saved) return go(`#/s/${SUBJECT_IDS.has(sid) ? sid : defaultSubject()}`);
    const n = isObj(saved.picks) ? Object.keys(saved.picks).length : 0;
    if (saved.mode === "exam" && n && !confirm(`ลบคำตอบที่ทำค้างไว้ ${n} ข้อ แล้วเริ่มใหม่?`)) return go(`#/s/${sid}`);
    setSaved(sid, null);
    if (quiz && quiz.sid === sid && !quiz.done) quiz = null;
    go(quizHash(saved));
  }

  function updateTimer() {
    const t = document.getElementById("timer");
    if (!t || !quiz) return;
    const secs = Math.floor(elapsedMs(quiz) / 1000);
    t.textContent = fmtTime(secs);
    const mins = targetMins(quiz);
    const box = t.closest(".timer-box");
    if (box && mins) box.classList.toggle("over", secs > mins * 60);
  }

  function timerHtml() {
    const secs = Math.floor(elapsedMs(quiz) / 1000);
    const mins = targetMins(quiz);
    const t = `<span class="timer" id="timer" aria-label="เวลาที่ใช้">${fmtTime(secs)}</span>`;
    return mins
      ? `<span class="timer-box${secs > mins * 60 ? " over" : ""}">${t}<span class="timer-target" title="เวลาแนะนำ">/ ${mins}:00</span><span class="sr-only">เวลาแนะนำ ${mins} นาที</span></span>`
      : t;
  }

  // focus: "next" | "question" | { choice: n } | undefined
  function renderQuestion(focus) {
    clearInterval(tick);
    const { list, mode, picks } = quiz;
    quiz.idx = clamp(quiz.idx | 0, 0, list.length - 1);
    const idx = quiz.idx;
    const q = list[idx];
    const picked = picks[q.id];
    const revealed = mode === "practice" && picked != null;
    const answered = answeredOf(quiz);
    startClock();

    const choiceHtml = q.choices.map((c, i) => {
      const n = i + 1;
      let cls = "choice", mark = "";
      if (revealed) {
        if (n === q.answer) { cls += " right"; mark = MARK_TICK; }
        else if (n === picked) { cls += " wrong"; mark = MARK_CROSS; }
        else cls += " dim";
      } else if (n === picked) cls += " picked";
      return `<li><button type="button" class="${cls}" data-n="${n}" ${revealed ? "disabled" : ""} aria-pressed="${n === picked}">
        <span class="no">${TH_NUM[i] || n}</span><span class="txt">${c}</span>${mark}</button></li>`;
    }).join("");

    const last = idx === list.length - 1;
    let navHtml;
    if (mode === "practice") {
      navHtml = revealed
        ? `<span class="spacer"></span><button type="button" class="btn" data-act="next">${last ? "ดูผลคะแนน" : "ข้อต่อไป"}</button>`
        : `<span class="spacer"></span><span class="empty">เลือกคำตอบเพื่อตรวจ</span>`;
    } else {
      navHtml = `
        <button type="button" class="btn ghost" data-act="prev" ${idx === 0 ? "disabled" : ""}>ข้อก่อนหน้า</button>
        <span class="spacer"></span>
        ${last
          ? `<button type="button" class="btn" data-act="submit">ส่งคำตอบ (${answered}/${list.length})</button>`
          : `<button type="button" class="btn" data-act="next">ข้อต่อไป</button>`}`;
    }

    const ok = picked === q.answer;
    app.innerHTML = `
      <div class="qbar">
        <span><span class="qnum">ข้อ ${idx + 1}</span> / ${list.length}</span>
        ${mode === "exam" ? timerHtml() : ""}
        <a class="exit" href="#/s/${quiz.sid}">ออก</a>
      </div>
      <div class="progress" aria-hidden="true"><span style="width:${((mode === "exam" ? answered : idx + (revealed ? 1 : 0)) / list.length) * 100}%"></span></div>
      <div class="topic-tag">${esc(q.topic)} ${levelDots(q.level)}</div>
      <div class="question" id="qtext" tabindex="-1">${q.q}</div>
      <ol class="choices" aria-labelledby="qtext">${choiceHtml}</ol>
      ${revealed ? `
        <p class="verdict ${ok ? "ok" : "no"}">${ok ? `<span>ถูกต้อง เก่งมาก</span><span class="xp-chip">+10 XP เมื่อทำจบชุด</span>` : `ยังไม่ถูก คำตอบคือข้อ ${TH_NUM[q.answer - 1] || q.answer}`}</p>
        ${q.explain ? `<div class="teacher"><h3>ครูอธิบาย</h3><div class="body">${q.explain}</div></div>` : ""}${q.unsure ? `<p class="unsure-note"><b>เฉลยข้อนี้ยังไม่แน่ใจ</b> ${esc(q.unsure)}</p>` : ""}` : ""}
      <div class="qnav">${navHtml}</div>
      ${mode === "exam" ? `<div class="dots" role="group" aria-label="ไปยังข้อ">${list.map((x, i) =>
        `<button type="button" class="dot${picks[x.id] != null ? " done" : ""}${i === idx ? " now" : ""}" data-go="${i}"${i === idx ? ' aria-current="step"' : ""} aria-label="ข้อ ${i + 1}${picks[x.id] != null ? " ตอบแล้ว" : ""}">${i + 1}</button>`
      ).join("")}</div>
      ${last ? "" : `<div class="actions"><button type="button" class="btn ghost" data-act="submit">ส่งคำตอบเลย (${answered}/${list.length})</button></div>`}` : ""}
    `;

    if (mode === "exam") tick = setInterval(updateTimer, 1000);

    let el = null;
    if (focus === "question") el = document.getElementById("qtext");
    else if (focus && focus.choice) el = app.querySelector(`.choice[data-n="${focus.choice}"]`);
    else if (revealed || focus === "next") el = app.querySelector('[data-act="next"]');
    if (el) el.focus({ preventScroll: true });
  }

  function pick(n) {
    if (!quiz || quiz.done) return;
    const q = quiz.list[quiz.idx];
    if (!q || !(n >= 1 && n <= q.choices.length)) return;
    if (quiz.mode === "practice" && quiz.picks[q.id] != null) return;
    quiz.picks[q.id] = n;
    if (quiz.mode === "practice") record(q, n);
    persist();
    if (quiz.mode === "practice") {
      lock(450);
      renderQuestion("next");
      announce(n === q.answer ? "ถูกต้อง เก่งมาก" : `ยังไม่ถูก คำตอบคือข้อ ${TH_NUM[q.answer - 1] || q.answer}`);
      const v = app.querySelector(".verdict");
      if (v) v.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "nearest" });
    } else {
      lock(200);
      renderQuestion({ choice: n });
    }
  }

  function recordInto(st, q, n) {
    const ok = n === q.answer;
    const s = st.stats[q.id] || { seen: 0, correct: 0 };
    s.seen += 1; if (ok) s.correct += 1; s.last = ok;
    st.stats[q.id] = s;
    st.wrong = st.wrong.filter((id) => id !== q.id);
    if (!ok) st.wrong.push(q.id);
  }
  const record = (q, n) => mutate((st) => recordInto(st, q, n));

  function finish() {
    if (!quiz || quiz.done) return; // กันกดส่งซ้ำ
    clearInterval(tick);
    pauseClock();
    const secs = Math.round(quiz.elapsed / 1000);
    const { list, picks, mode } = quiz;
    const score = list.filter((q) => picks[q.id] === q.answer).length;
    mutate((st) => {
      if (mode === "exam") list.forEach((q) => recordInto(st, q, picks[q.id] || 0));
      st.history.push({ t: Date.now(), subject: quiz.sid, label: quiz.label, score, total: list.length, answered: answeredOf(quiz), secs: mode === "exam" ? secs : 0 });
      st.history = st.history.slice(-HISTORY_MAX); // XP/LV คิดจากประวัติ จึงเก็บไว้มาก ๆ ไม่ให้เลเวลลดลง
    });
    quiz.done = true; quiz.secs = secs; quiz.score = score;
    writeJSON(RKEY, serialize(quiz));
    setSaved(quiz.sid, null);
    go("#/result");
  }

  // ---------- ผลคะแนน ----------
  function viewResult() {
    if (!quiz || !quiz.done) {
      const r = readJSON(RKEY);
      const qz = isObj(r) && r.done ? hydrate(r) : null;
      if (qz) quiz = qz;
    }
    if (!quiz || !quiz.done) return go("#/");
    renderNav(quiz.sid);
    const { list, picks, score, sid } = quiz;
    const pct = score / list.length;
    const note = pct === 1 ? "เต็ม! ไม่มีที่ติ" : pct >= 0.8 ? "ดีมาก ทบทวนข้อที่ผิดอีกนิด" : pct >= 0.5 ? "ผ่านครึ่งแล้ว ดูหัวข้อสีแดงด้านล่าง" : "ไม่เป็นไร เริ่มจากสรุปเนื้อหาแล้วลองใหม่";

    const rows = [...topicsOf(list)].map(([name, qs]) => {
      const ok = qs.filter((q) => picks[q.id] === q.answer).length;
      const r = ok / qs.length;
      return `<tr${r < 0.5 ? ' class="low"' : ""}><td>${esc(name)}<span class="bar${r < 0.5 ? " low" : ""}"><span style="width:${r * 100}%"></span></span></td><td>${ok}/${qs.length}</td></tr>`;
    }).join("");

    // ย่อหน้าบทอ่าน ตาราง และรูป ไม่ใส่ในหัวรายการ แต่แสดงเต็มเมื่อกดดูเฉลย
    const FIGURE = /<(p|table|svg|figure)\b[\s\S]*?<\/\1>|<img\b[^>]*>/gi;
    const DIR = /<div class="dir">[\s\S]*?<\/div>/g; // คำสั่งของตอน (Directions) ไม่ใส่ในหัวรายการ
    const review = list.map((q, i) => {
      const p = picks[q.id];
      const ok = p === q.answer;
      const stem = plain(q.q.replace(DIR, " ").replace(FIGURE, " ")).trim();
      FIGURE.lastIndex = 0;
      const hasFigure = FIGURE.test(q.q);
      FIGURE.lastIndex = 0;
      return `<li><details><summary>
          <span class="ic ${ok ? "" : "no"}"><span aria-hidden="true">${ok ? "✓" : "✗"}</span><span class="sr-only">${ok ? "ถูก" : "ผิด"}</span></span>
          <span class="rq">${i + 1}. ${esc(stem || "ดูโจทย์")}</span></summary>
        <div class="detail">
          ${hasFigure ? `<div class="question rq-full">${q.q}</div>` : ""}
          <p class="ans">${p ? `ตอบข้อ ${TH_NUM[p - 1] || p}${ok ? "" : ` (${q.choices[p - 1]})`}` : "ไม่ได้ตอบ"} — เฉลยข้อ ${TH_NUM[q.answer - 1] || q.answer}: <b>${q.choices[q.answer - 1]}</b></p>
          ${q.explain ? `<div class="teacher"><h3>ครูอธิบาย</h3><div class="body">${q.explain}</div></div>` : ""}${q.unsure ? `<p class="unsure-note"><b>เฉลยข้อนี้ยังไม่แน่ใจ</b> ${esc(q.unsure)}</p>` : ""}
        </div></details></li>`;
    }).join("");

    const wrongCount = list.length - score;
    const hasWrongLeft = store.wrong.some((id) => list.some((q) => q.id === id));
    app.innerHTML = `
      <div class="score-head">
        <div class="score" role="img" aria-label="ได้ ${score} จาก ${list.length} คะแนน">${SCORE_RING}<span>${score}<small>/${list.length}</small></span></div>
        <div><p class="score-note">${note}</p><p class="xp-gain"><span class="px">+${score * 10 + 20} XP</span> เก็บเข้ากระเป๋าแล้ว</p></div>
      </div>
      <p class="lede">${modeName(quiz.mode)} ${esc(quiz.label)}${quiz.mode === "exam" ? ` ใช้เวลา ${fmtTime(quiz.secs)}` : ""}${quiz.mode === "exam" && targetMins(quiz) ? ` (เวลาแนะนำ ${targetMins(quiz)} นาที${quiz.secs > targetMins(quiz) * 60 ? " เกินเวลาไปนิด ลองทำให้เร็วขึ้น" : " ทันเวลา"})` : ""}</p>
      <div class="actions">
        ${wrongCount && hasWrongLeft ? `<a class="btn" href="#/quiz/${sid}/wrong/practice">ทำข้อที่ผิดอีกครั้ง</a>` : ""}
        ${quiz.scope === "set" && setOf(sid, quiz.arg) ? `<a class="btn ghost" href="${setHref(sid, quiz.arg, quiz.mode)}">ทำชุดนี้อีกครั้ง</a>` : ""}
        <a class="btn ghost" href="#/s/${sid}">กลับหน้าด่าน</a>
      </div>
      <h2>คะแนนตามหัวข้อ</h2>
      <table class="topic-table">${rows}</table>
      <h2>ดูเฉลยทุกข้อ</h2>
      <ul class="review">${review}</ul>
    `;
  }

  // ---------- สรุปเนื้อหา ----------
  // ---------- แท็บ "สรุปเนื้อหา": รวมสรุป/อินโฟกราฟิกทุกวิชา แยกตามโรงเรียน ----------
  const imgOf = (html) => { const m = /<img\b[^>]*\bsrc="([^"]+)"/.exec(html); return m ? m[1] : ""; };
  // หน้าแรกของแท็บ: โรงเรียน > วิชา (พับไว้) กดวิชาแล้วกางออกเป็นปุ่ม Info / Quiz / Flash card
  const isMathSubj = (s) => /math$/.test(s.id);
  const PRI_NAME = { 1: "ต้องอ่านก่อน", 2: "ควรอ่าน", 3: "อ่านถ้ามีเวลา" };
  // แท็บสรุปเนื้อหา: หน้าแรกเลือก Info / Quiz / Flash card แล้วข้างในแยกตามโรงเรียน (พับไว้ กดแล้วกาง)
  const KINDS = {
    info: { name: "Info", desc: "อ่านสรุป 1 เรื่อง 1 แผ่น จบใน 2 นาที" },
    quiz: { name: "Quiz", desc: "เกมตอบคำถาม รอบละ 10 ข้อ รู้ผลทันที" },
    flash: { name: "Flash card", desc: "การ์ดทวนสั้น ๆ กดเลือกคำตอบ" }
  };
  const mathFlash = (s) => isMathSubj(s) && window.M1Tutor && window.TUTOR && Array.isArray(window.TUTOR.formulas) && window.TUTOR.formulas.length;
  // สิ่งที่วิชานี้มีในแต่ละแบบ: null = ยังไม่มี
  function kindOfSubj(s, k) {
    const R = window.M1Review;
    if (k === "info") { const n = notes(s.id).length; return n ? { stat: `${n} แผ่น` } : null; }
    if (k === "quiz") return R && R.has(s.id, "quiz") ? { href: `#/review/${s.id}/quiz`, stat: `${R.stat(s.id, "quiz").n} ข้อ` } : null;
    if (R && R.has(s.id, "flash")) { const st = R.stat(s.id, "flash"); return { href: `#/review/${s.id}/flash`, stat: `แม่นแล้ว ${st.sure}/${st.n} ใบ` }; }
    return mathFlash(s) ? { href: "#/tutor/flash", stat: `สูตรคณิต ${window.TUTOR.formulas.length} ใบ` } : null;
  }
  function viewLibrary() {
    renderNav("notes");
    const count = (k) => SUBJECTS.filter((s) => kindOfSubj(s, k)).length;
    app.innerHTML = `
      <h1>สรุปเนื้อหา</h1>
      <p class="lede">เลือกก่อนว่าจะทวนแบบไหน แล้วค่อยเลือกโรงเรียนกับวิชา</p>
      <ul class="lib-kinds top">${Object.entries(KINDS).map(([k, v]) => `
        <li><a class="lib-kind k-${k}" href="#/notes/${k}"><b>${v.name}</b><span>${v.desc}</span><small>มีแล้ว ${count(k)} วิชา</small></a></li>`).join("")}</ul>
    `;
  }
  // รายการแผ่น Info ของวิชาเดียว (รูปอินโฟ + รายชื่อแผ่นแบ่งตามความสำคัญ)
  function infoRows(sid) {
    const list = notes(sid);
    const cards = list.map((n) => {
      const src = imgOf(n.html);
      return src ? `<li><a class="lib-card" href="#/notes/${sid}/${enc(n.id)}"><img src="${esc(src)}" alt="" loading="lazy" width="1024" height="1536"><span>${esc(n.title)}</span></a></li>` : "";
    }).join("");
    const row = (n) => imgOf(n.html) ? "" : `<li><a href="#/notes/${sid}/${enc(n.id)}"><span class="toc-name">${esc(n.title)}</span></a></li>`;
    const pris = [...new Set(list.map((n) => n.pri || 0))].sort((a, b) => (a || 9) - (b || 9));
    const rows = pris.map((p) => {
      const part = list.filter((n) => (n.pri || 0) === p).map(row).join("");
      return part ? `${PRI_NAME[p] ? `<h3 class="lib-pri p${p}">${PRI_NAME[p]}</h3>` : ""}<ul class="toc">${part}</ul>` : "";
    }).join("");
    return `${cards ? `<ul class="lib-cards">${cards}</ul>` : ""}${rows}`;
  }
  function viewKind(k) {
    renderNav("notes");
    const K = KINDS[k];
    const groups = SCHOOLS.map((sc) => ({ sc, subs: subjectsOf(sc.id).map((s) => ({ s, has: kindOfSubj(s, k) })) }));
    const subjRow = ({ s, has }) => {
      const name = esc(s.short || s.name), c = SERIES[s.id] || "var(--purple)";
      if (!has) return `<div class="lib-sub off" style="--c:${c}"><span class="lib-sub-name">${name}</span><small>ยังไม่มี</small></div>`;
      if (k !== "info") return `<a class="lib-sub go" style="--c:${c}" href="${has.href}"><span class="lib-sub-name">${name}</span><small>${has.stat}</small></a>`;
      return `<details class="lib-sub" style="--c:${c}"><summary><span class="lib-sub-name">${name}</span><small>${has.stat}</small></summary>
        <div class="lib-sub-body">${infoRows(s.id)}</div></details>`;
    };
    app.innerHTML = `
      <p class="backlink"><a href="#/notes">← สรุปเนื้อหา</a></p>
      <h1>${K.name}</h1>
      <p class="lede">${K.desc} กดที่ชื่อโรงเรียนเพื่อดูวิชา</p>
      <nav class="seg" aria-label="เลือกแบบการทวน">${Object.entries(KINDS).map(([id, v]) =>
        `<a href="#/notes/${id}"${id === k ? ` class="on" aria-current="page"` : ""}><b>${v.name}</b></a>`).join("")}</nav>
      ${groups.map(({ sc, subs }) => {
        const n = subs.filter((x) => x.has).length;
        return `<details class="lib-acc" name="lib-school">
          <summary><span class="lib-acc-name">${esc(sc.name)}</span><span class="lib-acc-kinds">${n ? `มีแล้ว ${n} วิชา` : "ยังไม่มี"}</span></summary>
          <div class="lib-subs">${subs.map(subjRow).join("")}</div>
        </details>`;
      }).join("")}
    `;
  }
  // ลิงก์ตรงแบบเดิม #/notes/<วิชา> : รายการแผ่น Info ของวิชานั้น
  function viewInfoList(sid) {
    if (!SUBJECT_IDS.has(sid) || !notes(sid).length) return go("#/notes/info");
    renderNav(sid);
    const s = subjOf(sid), sc = schoolOf(s.school);
    app.innerHTML = `
      <p class="backlink"><a href="#/notes/info">← Info</a></p>
      <p class="tu-src">${esc(sc ? sc.name : "")}</p>
      <h1>Info ${esc(s.short || s.name)}</h1>
      ${infoRows(sid)}
    `;
  }

  function viewNote(sid, id) {
    if (!SUBJECT_IDS.has(sid)) return go(`#/s/${defaultSubject()}`);
    renderNav(sid);
    const all = notes(sid), n = all.find((x) => x.id === id);
    if (!n) return go(`#/s/${sid}`);
    const b = bank(sid), R = window.M1Review;
    const practise = b ? n.topics.filter((t) => b.questions.some((q) => q.topic === t)) : [];
    // แผ่นถัดไป: เรียงตามความสำคัญ (pri) แล้วตามลำดับในไฟล์
    const ordered = all.map((x, i) => ({ x, i })).sort((p, q) => ((p.x.pri || 9) - (q.x.pri || 9)) || (p.i - q.i)).map((o) => o.x);
    const next = ordered[ordered.findIndex((x) => x.id === id) + 1];
    const tp = n.topics[0];
    app.innerHTML = `
      <p class="backlink"><a href="#/notes/info">← Info</a><span class="crumb-sep" aria-hidden="true">/</span><a href="#/notes/${sid}">${esc(b ? b.name : subjName(sid))}</a></p>
      ${PRI_NAME[n.pri] ? `<p class="tu-src">${PRI_NAME[n.pri]}${tp ? ` · ${esc(tp)}` : ""}</p>` : ""}
      <h1>${esc(n.title)}</h1>
      <div class="sheet">${n.html}</div>
      <div class="actions" style="margin-top:20px">
        ${R && tp && R.has(sid, "flash") ? `<a class="btn" href="#/review/${sid}/flash/${enc(tp)}">ทวน Flash card ${esc(tp)}</a>` : ""}
        ${R && R.has(sid, "quiz") ? `<a class="btn ghost" href="#/review/${sid}/quiz">เล่น Quiz</a>` : ""}
        ${next ? `<a class="btn ghost" href="#/notes/${sid}/${enc(next.id)}">แผ่นต่อไป: ${esc(next.title)}</a>` : ""}
        ${practise.map((t) => `<a class="btn ghost" href="#/quiz/${sid}/topic/${enc(t)}">ฝึกข้อสอบ ${esc(t)}</a>`).join("")}
      </div>
    `;
  }

  // ---------- ผลสอบจริง (คะแนนที่เคยสอบ + กราฟรวม) ----------
  const SERIES = { thai: "#257de0", math: "#f47230", sci: "#00b894", eng: "#f2a600", soc: "#ee7fac", "ss-eng": "#e8455a", "ss-soc": "#d46bd9", "ss-sci": "#36c2e8", "ss-math": "#ff9f43", "ss-thai": "#6c8cff", "bd-thai": "#4f8df5", "bd-soc": "#c95fd0", "bd-math": "#ff8a3d", "bd-sci": "#22b8a6", "bd-eng": "#e0556a" };
  const FULL = { thai: 50, math: 120, sci: 120, eng: 60, soc: 50 };
  const todayStr = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  const isDate = (s) => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s);
  const parseDate = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const shortDate = (s) => parseDate(s).toLocaleDateString("th-TH", { day: "numeric", month: "short" });
  const longDate = (s) => parseDate(s).toLocaleDateString("th-TH", { day: "numeric", month: "long", year: "numeric" });
  const validRes = (r) => isObj(r) && Number.isFinite(+r.score) && +r.full > 0 && +r.score >= 0 && +r.score <= +r.full;
  const pctOf = (r) => (+r.score / +r.full) * 100;
  const fmtPct = (p) => `${Math.round(p)}%`;
  // สนามสอบจริง: แต่ละสนามมีกราฟของตัวเอง สอบสนามเดิมซ้ำ = เพิ่มจุดในกราฟเดิม
  const SCORE_SCHOOLS = [
    { id: "dekd", name: "Dek-D Pre-test", match: /dek-?d/i },
    { id: "samsen", name: "สามเสนวิทยาลัย", match: /สามเสน/ },
    { id: "bodin", name: "บดินทรเดชา (สิงห์ สิงหเสนี)", match: /บดินทร/ },
    { id: "horwang", name: "หอวัง", match: /หอวัง/ },
    { id: "debsirin", name: "เทพศิรินทร์", match: /เทพศิริน/ },
    { id: "other", name: "สนามอื่น ๆ", match: null }
  ];
  const scoreSchoolOf = (school, name) => (SCORE_SCHOOLS.find((x) => x.id === school) ||
    SCORE_SCHOOLS.find((x) => x.match && x.match.test(name || "")) || SCORE_SCHOOLS[SCORE_SCHOOLS.length - 1]).id;
  const scoreSchoolName = (id) => (SCORE_SCHOOLS.find((x) => x.id === id) || SCORE_SCHOOLS[SCORE_SCHOOLS.length - 1]).name;
  // สนามที่ตั้งเป็นค่าเริ่มต้นในฟอร์ม = สนามสอบจริงถัดไป (หรือสนามล่าสุดที่เพิ่งผ่านมา)
  function defaultScoreSchool() {
    const t = todayStr();
    const ex = EXAMS.filter((e) => e.date >= addDays(t, -14)).sort((a, b) => a.date.localeCompare(b.date))[0];
    return ex ? scoreSchoolOf("", ex.name) : "other";
  }
  function addDays(ds, n) { const d = parseDate(ds); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }

  function localScores() {
    const a = readJSON(SKEY);
    return Array.isArray(a) ? a.filter((r) => isObj(r) && typeof r.id === "string" && isDate(r.date) &&
      REAL_IDS.has(r.subject) && validRes(r)) : [];
  }
  function allExams() {
    const base = (Array.isArray(window.SCORES) ? window.SCORES : [])
      .filter((e) => isObj(e) && isDate(e.date) && isObj(e.results))
      .map((e) => {
        const results = {};
        for (const sid of REAL_IDS) if (hasOwn(e.results, sid) && validRes(e.results[sid])) results[sid] = e.results[sid];
        return { id: String(e.id || e.date), date: e.date, name: String(e.name || "สอบ"), place: e.place ? String(e.place) : "",
          school: scoreSchoolOf(e.school, e.name), results, weak: isObj(e.weak) ? e.weak : null, local: false };
      });
    const groups = new Map();
    localScores().forEach((r) => {
      const name = String(r.name || "สอบเอง").slice(0, 60);
      const school = scoreSchoolOf(r.school, name);
      const k = `${r.date}|${name}|${school}`;
      if (!groups.has(k)) groups.set(k, { id: `local:${k}`, date: r.date, name, school, place: "บันทึกเอง", results: {}, ids: [], weak: null, local: true });
      const g = groups.get(k);
      g.results[r.subject] = { score: +r.score, full: +r.full };
      g.ids.push(r.id);
    });
    return [...base, ...groups.values()].filter((e) => Object.keys(e.results).length)
      .sort((a, b) => a.date.localeCompare(b.date) || (a.local ? 1 : 0) - (b.local ? 1 : 0));
  }
  // คะแนนแต่ละวิชาเรียงตามเวลา [{exam, r, p}]
  function seriesOf(exams, sid) {
    return exams.map((e, i) => (e.results[sid] ? { i, exam: e, r: e.results[sid], p: pctOf(e.results[sid]) } : null)).filter(Boolean);
  }
  function deltaText(d) {
    const n = Math.round(d);
    if (n > 0) return `<span class="up">+${n}</span>`;
    if (n < 0) return `<span class="down">${n}</span>`;
    return `<span class="same">เท่าเดิม</span>`;
  }

  // หน้าแรกของวิชา: ผลสอบจริงล่าสุดของวิชานี้
  function realScoreLine(sid) {
    const s = seriesOf(allExams(), sid);
    if (!s.length) return "";
    const last = s[s.length - 1], prev = s[s.length - 2];
    return `<p class="realscore">ผลสอบจริงล่าสุด <b>${last.r.score}/${last.r.full}</b> (${fmtPct(last.p)})
      ${prev ? `เทียบครั้งก่อน ${deltaText(last.p - prev.p)} ${Math.round(last.p - prev.p) ? "จุด" : ""}` : ""}
      <a href="#/scores">ดูกราฟผลสอบ</a></p>`;
  }

  // โหมดของหน้าผลสอบ: all = รวมสนามจริงกับในเว็บ, real = สนามจริง, web = ชุดที่ทำในเว็บ
  const SCORE_MODES = [["all", "รวมทั้งหมด"], ["real", "สนามจริง"], ["web", "ในเว็บ"]];
  let scoreMode = "all", scoreCtx = null;
  const kindOf = (sid) => String(sid).split("-").pop();   // bd-soc → soc
  function viewScores(mode) {
    if (mode !== undefined) scoreMode = SCORE_MODES.some((m) => m[0] === mode) ? mode : "all";
    const M = scoreMode;
    renderNav("scores");
    chartHides = [];
    const exams = allExams();
    const web = store.history.filter((h) => subjOf(h.subject) && h.total > 0);
    const today = todayStr();
    const realOf = (sc) => exams.filter((e) => !sc || e.school === sc);
    const webOf = (sc) => web.filter((h) => !sc || subjOf(h.subject).school === sc);

    // ค่าพลังเฉลี่ยรายวิชา: เฉลี่ยเปอร์เซ็นต์ของทุกครั้งที่อยู่ในโหมดนี้
    const avgOf = (sc) => REAL_SUBJECTS.map((s) => {
      const pts = [];
      if (M !== "web") seriesOf(realOf(sc), s.id).forEach((pt) => pts.push(pt.p));
      if (M !== "real") webOf(sc).filter((h) => kindOf(h.subject) === s.id).forEach((h) => pts.push((h.score / h.total) * 100));
      return { s, n: pts.length, p: pts.length ? pts.reduce((t, v) => t + v, 0) / pts.length : null };
    });
    const countOf = (sc) => ({ real: M === "web" ? 0 : realOf(sc).length, web: M === "real" ? 0 : webOf(sc).length });
    const countText = (c) => [c.real ? `สนามจริง ${c.real} ครั้ง` : "", c.web ? `ในเว็บ ${c.web} ครั้ง` : ""].filter(Boolean).join(" · ");
    // โรงเรียนที่มีผลในโหมดนี้ เรียงตามรายชื่อสนาม
    const schools = SCORE_SCHOOLS.map((x) => ({ id: x.id, name: scoreSchoolName(x.id), c: countOf(x.id) })).filter((x) => x.c.real + x.c.web);
    const avgs = { "": avgOf("") };
    schools.forEach((x) => { avgs[x.id] = avgOf(x.id); });
    const total = countOf("");

    const radarBlock = (id, name, c, open) => `
      <details class="sc-acc" name="sc-avg"${open ? " open" : ""}>
        <summary><span class="sc-acc-name">${esc(name)}</span><span class="sc-acc-meta">${countText(c)}</span></summary>
        <div class="sc-acc-body">
          <div class="radar" data-radar="${esc(id)}"></div>
          <ul class="radar-vals">${avgs[id].map((a) => `<li><span class="sw" style="background:${SERIES[a.s.id]}"></span>${esc(a.s.name)}
            <b>${a.p == null ? "–" : fmtPct(a.p)}</b><small>${a.n ? `${a.n} ครั้ง` : "ยังไม่มีผล"}</small></li>`).join("")}</ul>
        </div>
      </details>`;

    const cmpRows = (list) => REAL_SUBJECTS.filter((s) => seriesOf(list, s.id).length > 1).map((s) => {
      const ser = seriesOf(list, s.id);
      const first = ser[0], last = ser[ser.length - 1];
      const cell = (pt) => `<span class="cmp-pt"><b>${fmtPct(pt.p)}</b> <small>${pt.r.score}/${pt.r.full}, ${shortDate(pt.exam.date)}</small></span>`;
      return `<li>
        <span class="cmp-name"><span class="sw" style="background:${SERIES[s.id]}"></span>${esc(s.name)}</span>
        <span class="cmp-vals">${cell(first)}<span class="cmp-arrow" aria-label="เป็น">→</span>${cell(last)}</span>
        <span class="cmp-delta">${deltaText(last.p - first.p)}${Math.round(last.p - first.p) ? " จุด" : ""}</span>
      </li>`;
    }).join("");
    const examRows = (list) => list.slice().reverse().map((e) => `
      <li>
        <div class="exam-head"><b>${esc(e.name)}</b> <span>${longDate(e.date)}${e.place ? `, ${esc(e.place)}` : ""}</span>
          ${e.local ? `<button type="button" class="linkbtn" data-act="del-score" data-ids="${esc(e.ids.join(","))}">ลบ</button>` : ""}</div>
        <ul class="exam-res">${REAL_SUBJECTS.filter((s) => e.results[s.id]).map((s) => {
          const r = e.results[s.id];
          return `<li><span class="sw" style="background:${SERIES[s.id]}"></span>${esc(s.name)} <b>${r.score}/${r.full}</b> (${fmtPct(pctOf(r))})${r.rank ? `, เปอร์เซ็นไทล์ ${r.rank}` : ""}${r.note ? `<small>${esc(r.note)}</small>` : ""}</li>`;
        }).join("")}</ul>
      </li>`).join("");
    const realBlock = (sc, list) => {
      const subs = REAL_SUBJECTS.filter((s) => seriesOf(list, s.id).length);
      const cmp = cmpRows(list);
      return `<section class="sc-part real">
        <h3 class="sc-part-h">ผลสอบสนามจริง <small class="count">${list.length} ครั้ง</small></h3>
        <figure class="chart-fig">
          <figcaption>คะแนนแต่ละวิชา (% ของคะแนนเต็ม)${list.length === 1 ? "<small>สอบสนามนี้ซ้ำแล้วจะเห็นเส้นพัฒนาการ</small>" : ""}</figcaption>
          <ul class="legend">${subs.map((s) => `<li><span class="sw" style="background:${SERIES[s.id]}"></span>${esc(s.name)}</li>`).join("")}</ul>
          <div class="chart" data-school="${esc(sc)}"></div>
          <div class="tip-box" hidden></div>
        </figure>
        ${cmp ? `<h4>ครั้งแรกกับครั้งล่าสุด</h4><ul class="compare">${cmp}</ul>` : ""}
        <ul class="exams">${examRows(list)}</ul>
      </section>`;
    };
    const webRow = (h) => {
      const d = new Date(h.t);
      const when = isNaN(d) ? "" : `${d.toLocaleDateString("th-TH", { day: "numeric", month: "short" })} ${d.toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" })}`;
      const sub = subjOf(h.subject);
      const ans = answeredIn(h);
      return `<li>
        <span class="pr-what"><span class="sw" style="background:${SERIES[h.subject] || "#999"}"></span><b>${esc(sub.short || sub.name)}</b> ${esc(h.label || "")}</span>
        <span class="pr-score"><b>${h.score}/${h.total}</b> (${Math.round((h.score / h.total) * 100)}%)</span>
        <span class="pr-meta">${when}${h.secs ? ` · ใช้เวลา ${fmtTime(h.secs)}` : ""}${ans < h.total ? ` · ตอบ ${ans}/${h.total} ข้อ` : ""}</span>
      </li>`;
    };
    const webBlock = (list) => {
      const recent = list.slice().sort((x, y) => y.t - x.t);
      return `<section class="sc-part web practice-school">
        <h3 class="sc-part-h">ผลสอบในเว็บ <small class="count">${list.length} ครั้ง</small></h3>
        <ul class="practice-list">${recent.slice(0, 10).map(webRow).join("")}</ul>
        ${recent.length > 10 ? `<details><summary>ดูทั้งหมด ${recent.length} ครั้ง</summary><ul class="practice-list">${recent.slice(10).map(webRow).join("")}</ul></details>` : ""}
      </section>`;
    };
    const recordBlock = (x) => `
      <details class="sc-acc" name="sc-rec">
        <summary><span class="sc-acc-name">${esc(x.name)}</span><span class="sc-acc-meta">${countText(x.c)}</span></summary>
        <div class="sc-acc-body">
          ${x.c.real ? realBlock(x.id, realOf(x.id)) : ""}
          ${x.c.web ? webBlock(webOf(x.id)) : ""}
        </div>
      </details>`;

    const LEDE = {
      all: "รวมผลสอบสนามจริงกับชุดที่ทำในเว็บ เทียบกันเป็นเปอร์เซ็นต์ เพราะคะแนนเต็มไม่เท่ากัน",
      real: "เฉพาะผลสอบสนามจริง ที่กรอกจากใบรายงานผล",
      web: "เฉพาะชุดข้อสอบที่ทำในเว็บนี้ จากแท็บคลังข้อสอบ"
    };
    const nAll = { all: exams.length + web.length, real: exams.length, web: web.length };
    app.innerHTML = `
      <h1>ผลสอบ</h1>
      <nav class="seg" aria-label="เลือกชนิดผลสอบ">${SCORE_MODES.map(([id, name]) =>
        `<a href="#/scores${id === "all" ? "" : "/" + id}"${id === M ? ` class="on" aria-current="page"` : ""}><b>${name}</b><small>${nAll[id]} ครั้ง</small></a>`).join("")}</nav>
      <p class="lede">${LEDE[M]}</p>
      ${schools.length ? `
      <h2>ค่าพลังเฉลี่ยรายวิชา</h2>
      <p class="sc-hint">กดที่ชื่อโรงเรียนเพื่อดูค่าพลัง${M === "all" ? " (เฉลี่ยรวมสนามจริงกับในเว็บ)" : M === "real" ? " (เฉลี่ยจากสนามจริงเท่านั้น)" : " (เฉลี่ยจากในเว็บเท่านั้น)"}</p>
      ${schools.map((x, i) => radarBlock(x.id, x.name, x.c, i === 0)).join("")}
      ${schools.length > 1 ? radarBlock("", "รวมทุกโรงเรียน", total) : ""}
      <p class="weak-link"><a class="btn ghost" href="#/weak">ดูหัวข้อที่ควรฝึกก่อน ในแท็บ "ฝึกจุดอ่อน"</a></p>
      <h2>บันทึกผลสอบ</h2>
      <p class="sc-hint">กดที่ชื่อโรงเรียนเพื่อดูผลสอบแต่ละครั้ง</p>
      ${schools.map(recordBlock).join("")}` : `<p class="empty">${M === "web" ? "ยังไม่ได้ทำชุดข้อสอบในเว็บ" : "ยังไม่มีผลสอบ กรอกผลสอบสนามจริงครั้งแรกด้านล่างได้เลย"}</p>`}

      ${M === "web" ? "" : `
      <h2>เพิ่มผลสอบสนามจริง</h2>
      <p class="lede">เลือกสนามสอบ แล้วกรอกทีละวิชา ถ้าล็อกอินไว้จะซิงก์ไปทุกเครื่อง</p>
      <form class="score-form" novalidate>
        <label>สนามสอบ<select name="school">${SCORE_SCHOOLS.map((x) => `<option value="${x.id}"${x.id === defaultScoreSchool() ? " selected" : ""}>${esc(x.name)}</option>`).join("")}</select></label>
        <label>วันที่สอบ<input type="date" name="date" value="${today}" max="${today}" required></label>
        <label>ชื่อการสอบ<input type="text" name="name" maxlength="60" placeholder="เช่น Pre-test ครั้งที่ 2 (ไม่ใส่ก็ได้)"></label>
        <label>วิชา<select name="subject">${REAL_SUBJECTS.map((s) => `<option value="${s.id}">${esc(s.name)}</option>`).join("")}</select></label>
        <div class="row2">
          <label>ได้คะแนน<input type="number" name="score" inputmode="decimal" min="0" step="any" required></label>
          <label>คะแนนเต็ม<input type="number" name="full" inputmode="decimal" min="1" step="any" value="${FULL.thai}" required></label>
        </div>
        <p class="form-msg" role="status"></p>
        <button class="btn" type="submit">บันทึกผลสอบ</button>
      </form>`}
    `;
    scoreCtx = { exams, avgs };
    drawAllScoreCharts();
  }

  // วาดกราฟเฉพาะกล่องที่กางอยู่ (กล่องที่พับไว้ยังไม่มีความกว้างให้วัด)
  function drawAllScoreCharts() {
    chartHides = [];
    if (!scoreCtx) return;
    const shown = (el) => { const d = el.closest("details"); return !d || d.open; };
    app.querySelectorAll(".radar[data-radar]").forEach((host) => { if (shown(host) && scoreCtx.avgs[host.dataset.radar]) drawRadar(host, scoreCtx.avgs[host.dataset.radar]); });
    app.querySelectorAll(".chart[data-school]").forEach((host) => {
      if (!shown(host)) return;
      const list = scoreCtx.exams.filter((e) => e.school === host.dataset.school);
      drawScoreChart(host, host.parentElement.querySelector(".tip-box"), list, REAL_SUBJECTS.filter((s) => seriesOf(list, s.id).length));
    });
  }
  app.addEventListener("toggle", (e) => { if (e.target.classList && e.target.classList.contains("sc-acc") && e.target.open && app.contains(e.target)) drawAllScoreCharts(); }, true);

  // กราฟเรดาร์ 5 วิชา (ค่าพลังแบบตัวละครในเกม)
  function drawRadar(host, avg) {
    if (!host) return;
    const W = Math.min(380, Math.max(240, Math.round(host.clientWidth || 320)));
    const H = Math.round(W * 0.86);
    const cx = W / 2, cy = H / 2 + 6, R = Math.max(60, Math.min(W / 2 - 58, H / 2 - 42));
    const SHORT = { thai: "ไทย", math: "คณิต", sci: "วิทย์", eng: "อังกฤษ", soc: "สังคม" };
    const k = avg.length;
    const ang = (i) => -Math.PI / 2 + (2 * Math.PI * i) / k;
    const pt = (i, p) => [cx + Math.cos(ang(i)) * R * p / 100, cy + Math.sin(ang(i)) * R * p / 100];
    const poly = (p) => avg.map((_, i) => pt(i, p).map((v) => v.toFixed(1)).join(",")).join(" ");
    const rings = [25, 50, 75, 100].map((p) => `<polygon points="${poly(p)}" class="rg${p === 100 ? " outer" : ""}"/>`).join("");
    const ringLbl = [50].map((p) => { const [x, y] = pt(0, p); return `<text x="${x + 4}" y="${y + 4}" class="ax">${p}%</text>`; }).join("");
    const axes = avg.map((_, i) => { const [x, y] = pt(i, 100); return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" class="rg"/>`; }).join("");
    const vals = avg.map((a, i) => pt(i, a.p == null ? 0 : clamp(a.p, 0, 100)));
    const shape = vals.map((v) => v.map((n) => n.toFixed(1)).join(",")).join(" ");
    const dots = avg.map((a, i) => a.p == null ? "" : `<circle cx="${vals[i][0].toFixed(1)}" cy="${vals[i][1].toFixed(1)}" r="5" fill="${SERIES[a.s.id]}" stroke="#fff" stroke-width="2"/>`).join("");
    const labels = avg.map((a, i) => {
      const [x, y] = pt(i, 122);
      const c = Math.cos(ang(i));
      const anchor = Math.abs(c) < 0.2 ? "middle" : c > 0 ? "start" : "end";
      return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anchor}" class="rl"><tspan>${esc(SHORT[a.s.id] || a.s.name)}</tspan><tspan x="${x.toFixed(1)}" dy="1.2em" class="rv">${a.p == null ? "–" : fmtPct(a.p)}</tspan></text>`;
    }).join("");
    const label = "กราฟค่าพลังเฉลี่ยรายวิชา: " + avg.map((a) => `${a.s.name} ${a.p == null ? "ยังไม่มีผล" : fmtPct(a.p)}`).join(", ");
    host.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}">
      ${rings}${axes}${ringLbl}
      <polygon points="${shape}" class="rshape"/>
      ${dots}${labels}
    </svg>`;
  }

  function drawScoreChart(host, tip, exams, subs) {
    if (!host || !tip || !exams.length) return;
    const W = Math.max(280, Math.round(host.clientWidth || 320));
    const H = W < 480 ? 240 : 280;
    const m = { t: 14, r: 18, b: 34, l: 40 };
    const iw = W - m.l - m.r, ih = H - m.t - m.b;
    const n = exams.length;
    const x = (i) => m.l + (n === 1 ? iw / 2 : (iw * i) / (n - 1));
    const y = (p) => m.t + ih - (ih * clamp(p, 0, 100)) / 100;
    const grid = [0, 25, 50, 75, 100].map((p) =>
      `<line x1="${m.l}" x2="${W - m.r}" y1="${y(p)}" y2="${y(p)}" class="g${p === 0 ? " base" : ""}"/>
       <text x="${m.l - 8}" y="${y(p) + 4}" class="ax" text-anchor="end">${p}%</text>`).join("");
    // ป้ายวันที่: ถ้าแคบมากให้แสดงเฉพาะบางจุด
    const every = Math.max(1, Math.ceil(n / Math.floor(iw / 64)));
    const xl = exams.map((e, i) => (i % every === 0 || i === n - 1)
      ? `<text x="${x(i)}" y="${H - 10}" class="ax" text-anchor="${n > 1 && i === 0 ? "start" : n > 1 && i === n - 1 ? "end" : "middle"}">${esc(shortDate(e.date))}</text>` : "").join("");
    const lines = subs.map((s) => {
      const ser = seriesOf(exams, s.id);
      const d = ser.map((pt, k) => `${k ? "L" : "M"}${x(pt.i).toFixed(1)},${y(pt.p).toFixed(1)}`).join(" ");
      return `<g aria-hidden="true">
        ${ser.length > 1 ? `<path d="${d}" fill="none" stroke="${SERIES[s.id]}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>` : ""}
        ${ser.map((pt) => `<circle cx="${x(pt.i)}" cy="${y(pt.p)}" r="5" fill="${SERIES[s.id]}" stroke="#fff" stroke-width="2"/>`).join("")}
      </g>`;
    }).join("");
    const label = `กราฟคะแนนผลสอบจริง ${n} ครั้ง: ` + subs.map((s) =>
      `${s.name} ${seriesOf(exams, s.id).map((pt) => `${shortDate(pt.exam.date)} ${fmtPct(pt.p)}`).join(" → ")}`).join("; ");
    host.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}">
      ${grid}${xl}
      <line class="xh" x1="0" x2="0" y1="${m.t}" y2="${m.t + ih}" visibility="hidden"/>
      ${lines}
      <rect class="hit" x="${m.l - 12}" y="${m.t}" width="${iw + 24}" height="${ih}" fill="transparent"/>
    </svg>`;

    const svg = host.querySelector("svg");
    const xh = host.querySelector(".xh");
    const show = (clientX) => {
      const box = svg.getBoundingClientRect();
      const px = clientX - box.left;
      let i = 0, best = Infinity;
      for (let k = 0; k < n; k++) { const dd = Math.abs(x(k) - px); if (dd < best) { best = dd; i = k; } }
      const e = exams[i];
      xh.setAttribute("x1", x(i)); xh.setAttribute("x2", x(i)); xh.setAttribute("visibility", "visible");
      tip.innerHTML = `<b>${esc(e.name)}</b><span class="tip-date">${longDate(e.date)}</span>
        <ul>${SUBJECTS.filter((s) => e.results[s.id]).map((s) => {
          const r = e.results[s.id];
          return `<li><span class="sw" style="background:${SERIES[s.id]}"></span>${esc(s.name)} <b>${fmtPct(pctOf(r))}</b> <small>${r.score}/${r.full}</small></li>`;
        }).join("")}</ul>`;
      tip.hidden = false;
      const fig = host.parentElement.getBoundingClientRect();
      const tw = tip.offsetWidth;
      let left = box.left - fig.left + x(i) + 12;
      if (left + tw > fig.width) left = box.left - fig.left + x(i) - tw - 12;
      tip.style.left = `${Math.max(0, left)}px`;
      tip.style.top = `${box.top - fig.top + m.t}px`;
    };
    let shownAt = -1;
    const hide = () => { tip.hidden = true; xh.setAttribute("visibility", "hidden"); shownAt = -1; };
    const nearest = (clientX) => {
      const px = clientX - svg.getBoundingClientRect().left;
      let i = 0, best = Infinity;
      for (let k = 0; k < n; k++) { const dd = Math.abs(x(k) - px); if (dd < best) { best = dd; i = k; } }
      return i;
    };
    svg.addEventListener("pointermove", (ev) => { if (ev.pointerType === "mouse") { show(ev.clientX); shownAt = nearest(ev.clientX); } });
    // แตะ: แตะจุดเดิมซ้ำ = ปิด, แตะนอกกราฟ = ปิด (ตัวจัดการระดับเอกสารอยู่ด้านล่าง)
    svg.addEventListener("pointerdown", (ev) => {
      const i = nearest(ev.clientX);
      if (ev.pointerType !== "mouse" && !tip.hidden && i === shownAt) { hide(); return; }
      show(ev.clientX); shownAt = i;
    });
    svg.addEventListener("pointerleave", (ev) => { if (ev.pointerType === "mouse") hide(); });
    chartHides.push((ev) => { if (!host.contains(ev.target) && !tip.hidden) hide(); });
  }

  let chartHides = [];
  document.addEventListener("pointerdown", (ev) => { chartHides.forEach((f) => f(ev)); });
  let resizeT = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeT);
    resizeT = setTimeout(() => {
      if (!/^#\/scores/.test(location.hash)) return;
      drawAllScoreCharts();
    }, 150);
  });

  app.addEventListener("change", (ev) => {
    const f = ev.target.form;
    if (f && f.classList.contains("score-form") && ev.target.name === "subject") f.full.value = FULL[ev.target.value] || "";
  });
  app.addEventListener("submit", (ev) => {
    const f = ev.target;
    if (!f.classList || !f.classList.contains("score-form")) return;
    ev.preventDefault();
    const msg = f.querySelector(".form-msg");
    const date = f.date.value, subject = f.subject.value;
    const score = Number(f.score.value), full = Number(f.full.value);
    const school = scoreSchoolOf(f.school ? f.school.value : "", "");
    const typed = (f.name.value || "").trim();
    const name = typed || scoreSchoolName(school);
    let err = "";
    if (!isDate(date)) err = "เลือกวันที่สอบก่อน";
    else if (date > todayStr()) err = "วันที่สอบอยู่ในอนาคต ลองตรวจวันที่อีกครั้ง";
    else if (!REAL_IDS.has(subject)) err = "เลือกวิชาก่อน";
    else if (!(full > 0)) err = "คะแนนเต็มต้องมากกว่า 0";
    else if (f.score.value === "" || !Number.isFinite(score)) err = "กรอกคะแนนที่ได้";
    else if (score < 0) err = "คะแนนติดลบไม่ได้";
    else if (score > full) err = "คะแนนที่ได้มากกว่าคะแนนเต็ม ลองตรวจตัวเลขอีกครั้ง";
    if (err) { msg.textContent = err; msg.className = "form-msg bad"; return; }
    const list = localScores();
    list.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), date, name: name.slice(0, 60), school, subject, score, full });
    writeJSON(SKEY, list);
    viewScores();
    // คงวันที่และชื่อการสอบไว้ แล้วเลื่อนไปวิชาถัดไป จะได้กรอกครบ 5 วิชาของสนามเดียวกันได้เร็ว
    const f2 = app.querySelector(".score-form");
    if (f2) {
      f2.date.value = date; f2.name.value = typed; if (f2.school) f2.school.value = school;
      const nextSub = REAL_SUBJECTS[(REAL_SUBJECTS.findIndex((x) => x.id === subject) + 1) % REAL_SUBJECTS.length].id;
      f2.subject.value = nextSub; f2.full.value = FULL[nextSub] || "";
      f2.score.focus({ preventScroll: true });
    }
    const m2 = app.querySelector(".form-msg");
    if (m2) { m2.textContent = `บันทึก${subjName(subject)} ${score}/${full} แล้ว กรอกวิชาถัดไปต่อได้เลย`; m2.className = "form-msg ok"; }
    announce(`บันทึกผลสอบ${subjName(subject)}แล้ว`);
  });

  // ---------- ฐานทัพ "พิชิต ม.1": โปรไฟล์ เลเวล ภารกิจวันนี้ ด่าน 5 วิชา แผนที่ รางวัล ----------
  // แผนที่ผจญภัย: id ห้ามเปลี่ยน (ผูกกับ store.quest.map) date = วันสอบ (ถ้ารู้แล้ว) แสดงบนป้าย
  const QUEST_MAP = [
    { month: "NOV 2026", th: "พ.ย. 2569", items: [{ id: "dekd-pretest", name: "Dek-D Pretest", def: true }, { id: "thepsirin", name: "เทพศิรินทร์", def: true }] },
    { month: "DEC 2026", th: "ธ.ค. 2569", items: [{ id: "samsen", name: "สามเสนวิทยาลัย", date: "2026-12-13" }] },
    { month: "JAN 2027", th: "ม.ค. 2570", items: [{ id: "bodin", name: "บดินทรเดชา", date: "2027-01-10" }, { id: "horwang", name: "หอวัง", date: "2027-01-17" }] },
    { month: "FEB 2027", th: "ก.พ. 2570", items: [{ id: "prep", name: "เตรียมสอบ" }] },
    { month: "MAR 2027", th: "มี.ค. 2570", items: [{ id: "final", name: "สอบเข้า ม.1" }], boss: true }
  ];
  const REWARDS = [
    { id: "trip", name: "เที่ยว", icon: "✦" },
    { id: "cash", name: "เงินรางวัล", icon: "฿" },
    { id: "topup", name: "เงินเติมเกม", icon: "+" },
    { id: "tkd", name: "เรียนเทควันโด", icon: "★" },
    { id: "game", name: "เล่นเกม", icon: "▶" }
  ];
  const GLYPH = { thai: "ก", math: "π", sci: "ว", eng: "A", soc: "◎", "ss-eng": "S", "ss-soc": "ส", "ss-sci": "ว", "ss-math": "ค", "ss-thai": "ท", "bd-thai": "ท", "bd-soc": "ส", "bd-math": "ค", "bd-sci": "ว", "bd-eng": "E" };
  const XP_PER_LEVEL = 500;
  const DAILY_GOAL = 20;
  // ---------- ตัวละคร: ภาพพิกเซลของ OREW และพี่สาว (assets/*.png วาดโดยครอบครัว ไม่ใช่รูปถ่าย) ----------
  // แผ่นภาพแบบแถบแนวนอน 6 เฟรม ขยับด้วย CSS steps(6) ถ้าเครื่องตั้ง "ลดการเคลื่อนไหว" จะแสดงเฟรมแรกนิ่ง ๆ
  // kind: "dance" = OREW เต้น | "run" = พี่สาววิ่งไล่ | "stand" = OREW ยืนนิ่ง
  const sprite = (kind, cls = "") => `<span class="spr spr-${kind} ${cls}" aria-hidden="true"></span>`;

  // แปลงแผนที่พิกเซลเป็น <rect> (รวมพิกเซลสีเดียวกันที่อยู่ติดกันในแถวเป็นสี่เหลี่ยมเดียว)
  function pixelRects(rows, pal, dx = 0, dy = 0) {
    let out = "";
    rows.forEach((row, y) => {
      for (let x = 0; x < row.length;) {
        const c = row[x];
        let x2 = x + 1;
        while (x2 < row.length && row[x2] === c) x2++;
        if (c !== "." && pal[c]) out += `<rect x="${x + dx}" y="${y + dy}" width="${x2 - x}" height="1" fill="${pal[c]}"/>`;
        x = x2;
      }
    });
    return out;
  }
  // จอบพิกเซล (โลโก้ "พิชิต ม.1") ใช้ซ้ำในฉากภารกิจ
  const PICK_ROWS = [
    "..............",
    ".....kkk......",
    "....kiiik.....",
    "...kiIIIik....",
    "....kkkkIik...",
    ".......kdIik..",
    "......kdkkIik.",
    ".....kdk.kIik.",
    "....kdk..kIik.",
    "...kdk...kik..",
    "..kdk.....k...",
    ".kdk..........",
    "kdk...........",
    ".k............"
  ];
  const pickSVG = (cls = "") => `<svg class="${cls}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14" shape-rendering="crispEdges" aria-hidden="true" focusable="false">${
    pixelRects(PICK_ROWS, { k: "#120a1c", i: "#e9eef8", I: "#9aa4bd", d: "#c98a4b" })}</svg>`;

  const timed = (r) => isObj(r) && Number.isFinite(r.t);
  const questDone = (it) => { const r = isObj(store.quest) && isObj(store.quest.map) ? store.quest.map[it.id] : null; return timed(r) ? !!r.v : !!it.def; };
  const rewardGot = (id) => { const r = isObj(store.quest) && isObj(store.quest.rewards) ? store.quest.rewards[id] : null; return timed(r) && !!r.v; };
  const DEFAULT_NAME = "OREW";
  const cut = (str, n) => Array.from(String(str)).slice(0, n).join(""); // ตัดตามตัวอักษรจริง ไม่ตัดกลางอีโมจิ
  function profile() {
    const p = isObj(store.profile) ? store.profile : {};
    return { name: typeof p.name === "string" && p.name.trim() ? cut(p.name.trim(), 20) : DEFAULT_NAME };
  }
  // เวอร์ชันทดลองก่อนหน้าเคยเก็บรูปถ่ายย่อไว้ใน profile.avatar ลบทิ้ง (คง t เดิมไว้ ไม่ให้ชนะการซิงก์โดยไม่ตั้งใจ)
  if (isObj(store.profile) && hasOwn(store.profile, "avatar")) {
    mutate((st) => { if (isObj(st.profile)) { const rest = { ...st.profile }; delete rest.avatar; st.profile = rest; } });
  }
  const avatarImg = (cls) => `<img class="${cls}" src="assets/orew-head.png" alt="" width="48" height="50" decoding="async">`;
  const nextT = (prev) => Math.max(Date.now(), (isObj(prev) && Number.isFinite(+prev.t) ? +prev.t : 0) + 1);

  const dayKey = (t) => { const d = new Date(t); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
  const answeredIn = (x) => (Number.isFinite(x.answered) ? x.answered : +x.total || 0);
  function playerStats() {
    const h = store.history;
    const correct = h.reduce((s, x) => s + (+x.score || 0), 0);
    const answered = h.reduce((s, x) => s + answeredIn(x), 0);
    const xp = correct * 10 + h.length * 20;
    const days = new Set(h.map((x) => dayKey(x.t)));
    const d = new Date(); d.setHours(12, 0, 0, 0);
    if (!days.has(dayKey(d))) d.setDate(d.getDate() - 1);
    let streak = 0;
    while (days.has(dayKey(d))) { streak++; d.setDate(d.getDate() - 1); }
    const today = dayKey(Date.now());
    const todays = h.filter((x) => dayKey(x.t) === today);
    return {
      xp, level: Math.floor(xp / XP_PER_LEVEL) + 1, into: xp % XP_PER_LEVEL, correct, answered, streak,
      todayQ: todays.reduce((s, x) => s + answeredIn(x), 0),
      // จำลองสอบนับเมื่อตอบอย่างน้อยครึ่งชุด (กันส่งเปล่า)
      todayExam: todays.some((x) => x.secs > 0 && answeredIn(x) * 2 >= (+x.total || 0)),
      todayWrong: todays.some((x) => x.label === "ข้อที่ตอบผิด")
    };
  }
  function mastery(sid) {
    const b = bank(sid);
    if (!b) return null;
    const qs = b.questions;
    const ok = qs.filter((q) => store.stats[q.id] && store.stats[q.id].last).length;
    const wrong = store.wrong.filter((id) => b.byId.has(id)).length;
    return { total: qs.length, ok, wrong, pct: qs.length ? ok / qs.length : 0 };
  }
  function nextExam() {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    return EXAMS.map((e) => ({ ...e, at: new Date(e.date + "T00:00:00") }))
      .map((e) => ({ ...e, days: Math.round((e.at - today) / 864e5) }))
      .filter((e) => e.days >= 0).sort((x, y) => x.days - y.days)[0] || null;
  }

  // การ์ดด่าน (ลูกบาศก์) ใช้บนฐานทัพและหน้าโรงเรียน วิชาที่มีชุดตามปีจะแสดงชุดที่ทำแล้ว
  function stageCard(s) {
    const res = resumable(s.id);
    const b = bank(s.id);
    const sets = b ? b.sets : [];
    const setsDone = sets.filter((x) => setRecord(s.id, x).done).length;
    return `
          <li><a class="stage${sets.length ? " wide" : ""}" href="#/s/${s.id}" style="--c:${SERIES[s.id]}">
            <span class="cube" aria-hidden="true"><span>${GLYPH[s.id] || ""}</span></span>
            ${res ? `<span class="resume-badge">ทำต่อ</span>` : ""}
            <span class="stage-text"><span class="stage-name">${esc(sets.length ? s.short || s.name : s.name)}</span>
            <span class="stage-meta">${sets.length ? `ทำแล้ว ${setsDone}/${sets.length} ชุด · ` : ""}ผ่าน ${s.m.ok}/${s.m.total} ข้อ${s.m.wrong ? ` <em>พลาด ${s.m.wrong}</em>` : ""}</span></span>
            <span class="meter" aria-hidden="true"><span style="width:${s.m.pct * 100}%"></span></span>
          </a></li>`;
  }

  function viewBase() {
    renderNav("home");
    const p = profile();
    const st = playerStats();
    const exam = nextExam();
    const subs = SUBJECTS.map((s) => ({ ...s, m: mastery(s.id) })).filter((s) => s.m);
    const wrongTotal = subs.reduce((n, s) => n + s.m.wrong, 0);
    const weakest = subs.slice().sort((a, b) => a.m.pct - b.m.pct)[0];

    const items = QUEST_MAP.flatMap((m) => m.items);
    const doneN = items.filter(questDone).length;
    const curIdx = QUEST_MAP.findIndex((m) => !m.items.every(questDone));
    const curStop = curIdx >= 0 ? QUEST_MAP[curIdx] : null;

    // ภารกิจหลัก (DAILY_FOCUS): ทำชุดของวิชานั้นจบ 1 ชุดวันนี้ (ตอบอย่างน้อยครึ่งชุด)
    const focus = focusTarget();
    const focusB = focus ? bank(focus.sid) : null;
    const focusLabels = new Set(focusB ? focusB.sets.filter((x) => DAILY_FOCUS.sets.includes(x.id)).map((x) => x.label) : []);
    const today = dayKey(Date.now());
    const focusHit = focus ? store.history.find((h) => h.subject === focus.sid && focusLabels.has(h.label) &&
      dayKey(h.t) === today && answeredIn(h) * 2 >= (+h.total || 0)) : null;
    const focusOk = !!focusHit;
    const quests = [
      ...(focus ? [{ name: DAILY_FOCUS.name, sub: focusHit ? focusHit.label : focus.set.label, ok: focusOk, prog: focusOk ? "1/1" : "0/1", pct: focusOk ? 1 : 0, href: focus.href, main: true }] : []),
      { name: `ทำโจทย์ให้ครบ ${DAILY_GOAL} ข้อ`, ok: st.todayQ >= DAILY_GOAL, prog: `${Math.min(st.todayQ, DAILY_GOAL)}/${DAILY_GOAL}`, pct: Math.min(1, st.todayQ / DAILY_GOAL) },
      { name: "จำลองสอบจับเวลา 1 ชุด (ตอบอย่างน้อยครึ่งชุด)", ok: st.todayExam, prog: st.todayExam ? "1/1" : "0/1", pct: st.todayExam ? 1 : 0 },
      { name: "ทบทวนข้อที่พลาด 1 รอบ", ok: st.todayWrong, prog: st.todayWrong ? "1/1" : "0/1", pct: st.todayWrong ? 1 : 0,
        href: wrongTotal ? "#/weak" : "" }
    ];

    // การ์ดภารกิจ: วันสอบถัดไปจาก EXAMS ถ้าไม่มีวันสอบที่รู้วันแล้ว ใช้ด่านปัจจุบันบนแผนที่แทน (ไม่นับวัน)
    let missionTop = "";
    if (exam) {
      missionTop = `<p class="tag">ด่านถัดไป ${esc(exam.name.replace("สอบเข้า ม.1 ", ""))} · ${exam.at.toLocaleDateString("th-TH", { day: "numeric", month: "short", year: "numeric" })}</p>
          ${exam.note ? `<p class="exam-note">${esc(exam.note)}</p>` : ""}
          <h2 class="mission-title">ภารกิจพิชิต ม.1</h2>
          <p class="count">${exam.days === 0 ? `<b class="exam-day">วันนี้วันสอบ สู้ๆ</b>` : `<b class="px">${exam.days}</b> วัน ก่อนสอบ`}</p>`;
    } else {
      missionTop = `${curStop ? `<p class="tag">ด่านถัดไป ${curStop.items.filter((it) => !questDone(it)).map((it) => esc(it.name)).join(" / ")} · ${esc(curStop.th)}</p>` : ""}
          <h2 class="mission-title">ภารกิจพิชิต ม.1</h2>`;
    }

    app.innerHTML = `
      <h1 class="sr-only">พิชิต ม.1</h1>
      ${resetNoticeHtml()}${storageOK ? "" : `<p class="notice">เบราว์เซอร์นี้ไม่ยอมให้บันทึกข้อมูล คะแนนและข้อที่ตอบผิดจะหายเมื่อปิดหน้านี้ (ลองปิดโหมดไม่ระบุตัวตน)</p>`}
      <section class="hud" aria-label="ผู้เล่น">
        <button type="button" class="avatar-btn" data-act="profile" aria-label="แก้ชื่อผู้เล่น">${avatarImg("avatar")}<span class="avatar-edit" aria-hidden="true">✎</span></button>
        <div class="hud-main">
          <p class="hud-name"><b title="${esc(p.name)}">${esc(p.name)}</b><span class="lv px">LV ${st.level}</span></p>
          <div class="xpbar" role="progressbar" aria-label="ค่าประสบการณ์" aria-valuemin="0" aria-valuemax="${XP_PER_LEVEL}" aria-valuenow="${st.into}"><span style="width:${(st.into / XP_PER_LEVEL) * 100}%"></span></div>
          <p class="hud-xp"><span class="px">${st.into}/${XP_PER_LEVEL} XP</span> อีก ${XP_PER_LEVEL - st.into} XP ขึ้น LV ${st.level + 1}</p>
        </div>
        <ul class="hud-stats">
          <li><b class="px">${st.streak}</b><span>วันติด</span></li>
          <li><b class="px">${st.answered}</b><span>ข้อที่ทำ</span></li>
          <li><b class="px">${st.answered ? Math.round((st.correct / st.answered) * 100) : 0}%</b><span>ตอบถูก</span></li>
        </ul>
      </section>

      <section class="mission">
        <div class="scene" aria-hidden="true">
          <span class="spark s1"></span><span class="spark s2"></span><span class="spark s3"></span><span class="spark s4"></span>
          <span class="vox v1"></span><span class="vox v2"></span><span class="vox v3"></span>
          ${pickSVG("scene-pick")}
          ${sprite("run", "scene-sister")}
          ${sprite("dance", "scene-hero")}
          <div class="ground"></div>
        </div>
        <div class="mission-body">
          ${missionTop}
          <p class="mission-sub">เลือกด่านตามวิชา ทำโจทย์ แล้วกลับมา<span class="nowrap">ทบทวนข้อที่พลาด</span></p>
          <div class="actions">
            ${focus ? `<a class="btn" href="${focus.href}">เริ่มฝึก ${esc(subjName(focus.sid))}</a>`
              : weakest ? `<a class="btn" href="#/s/${weakest.id}">เริ่มฝึก ${esc(weakest.name)}</a>` : ""}
            <a class="btn ghost" href="#/weak">ฝึกจุดอ่อน${wrongTotal ? ` (พลาด ${wrongTotal} ข้อ)` : ""}</a>
          </div>
        </div>
      </section>

      <section class="block quests" aria-labelledby="q-h">
        <h2 id="q-h">ภารกิจวันนี้</h2>
        <ul class="quest-list">${quests.map((q) => `
          <li class="${q.ok ? "ok" : ""}${q.main ? " main" : ""}">
            <span class="qbox" aria-hidden="true">${q.ok ? "✓" : ""}</span>
            <span class="qname">${q.href && !q.ok ? `<a href="${q.href}">${esc(q.name)}</a>` : esc(q.name)}${q.sub ? `<small>${esc(q.sub)}</small>` : ""}</span>
            <span class="qprog px"><span aria-hidden="true">${q.prog}</span><span class="sr-only">${q.ok ? "สำเร็จแล้ว" : `ทำแล้ว ${q.prog}`}</span></span>
            <span class="quest-bar" aria-hidden="true"><span style="width:${q.pct * 100}%"></span></span>
          </li>`).join("")}
        </ul>
      </section>

      <section class="block" aria-labelledby="st-h">
        <h2 id="st-h">เลือกด่าน</h2>
        ${SCHOOLS.map((sc) => {
          const list = subs.filter((s) => s.school === sc.id);
          if (!list.length) return "";
          return `<h3 class="school-h"><a href="#/school/${sc.id}">${esc(sc.name)}</a>${exam && ((sc.id === "samsen" && /สามเสน/.test(exam.name)) || (sc.id === "bodin" && /บดินทร/.test(exam.name))) ? ` <span class="now-tag">สนามถัดไป</span>` : ""}</h3>
          <ul class="stages${list.some((s) => bank(s.id).sets.length) ? " featured" : ""}">${list.map((s) => stageCard(s)).join("")}</ul>`;
        }).join("")}
        <p class="more"><a href="#/weak">ฝึกจุดอ่อน</a> <a href="#/scores">ดูผลสอบจริงและกราฟ</a></p>
      </section>

      <section class="block map" aria-labelledby="map-h">
        <h2 id="map-h">แผนที่ผจญภัย <span class="px count-chip"><span aria-hidden="true">${doneN}/${items.length}</span><span class="sr-only">ผ่านแล้ว ${doneN} จาก ${items.length} ด่าน</span></span></h2>
        <ol class="path">${QUEST_MAP.map((m, i) => {
          const all = m.items.every(questDone);
          const cur = i === curIdx;
          const node = all ? "✓" : m.boss ? "★" : String(i + 1);
          return `<li class="stop${all ? " done" : ""}${cur ? " now" : ""}${m.boss ? " boss" : ""}">
            <span class="rail" aria-hidden="true"><span class="node">${node}</span>${cur ? sprite("dance", "here") : ""}</span>
            <div class="stop-body">
              <p class="month"><span class="px">${m.month}</span>${cur ? ' <span class="now-tag">ตอนนี้</span>' : ""}${m.boss ? ' <span class="boss-tag">บอสใหญ่</span>' : ""}${all ? '<span class="sr-only"> ผ่านครบแล้ว</span>' : ""}</p>
              <div class="stop-items">${m.items.map((it) => {
                const d = questDone(it);
                const day = it.date ? shortDate(it.date) : "";
                return `<button type="button" class="pill${d ? " on" : ""}" data-act="quest" data-id="${it.id}" aria-pressed="${d}">${d ? "✓ " : ""}${esc(it.name)}${day ? ` <small>${esc(day)}</small>` : ""}</button>`;
              }).join("")}</div>
            </div>
          </li>`;
        }).join("")}
        </ol>
        <p class="hint">กดชื่อด่านเพื่อบันทึกว่าผ่านแล้ว กดอีกครั้งเพื่อยกเลิก</p>
      </section>

      <section class="block rewards" aria-labelledby="rw-h">
        <h2 id="rw-h">กล่องรางวัล</h2>
        <ul class="reward-list">${REWARDS.map((r) => {
          const got = rewardGot(r.id);
          return `<li><button type="button" class="reward${got ? " on" : ""}" data-act="reward" data-id="${r.id}" aria-pressed="${got}">
            <span class="r-ic" aria-hidden="true">${r.icon}</span><span class="r-name">${esc(r.name)}</span>
            <span class="r-state">${got ? "รับแล้ว ✓" : "บันทึกรับรางวัล"}</span></button></li>`;
        }).join("")}
        </ul>
      </section>
    `;
  }

  // ---------- ฝึกจุดอ่อน: ข้อที่พลาด + หัวข้อที่ทำได้น้อย (ในเว็บ) + หัวข้อที่ผลสอบจริงบอกว่าอ่อน ----------
  function weakTopicsFromStats() {
    const rows = [];
    for (const s of SUBJECTS) {
      const b = bank(s.id);
      if (!b) continue;
      for (const [topic, qs] of topicsOf(b.questions)) {
        const seen = qs.filter((q) => store.stats[q.id]);
        if (seen.length < 2) continue;
        const ok = seen.filter((q) => store.stats[q.id].last).length;
        const acc = ok / seen.length;
        if (acc < 0.6) rows.push({ sid: s.id, name: s.name, topic, ok, seen: seen.length, total: qs.length, acc });
      }
    }
    return rows.sort((a, b) => a.acc - b.acc || b.seen - a.seen);
  }
  function realWeak() {
    const exams = allExams();
    const from = exams.slice().reverse().find((e) => e.weak);
    if (!from) return null;
    const html = SUBJECTS.filter((s) => Array.isArray(from.weak[s.id]) && from.weak[s.id].length).map((s) => {
      const b = bank(s.id);
      const items = from.weak[s.id].filter(isObj).map((w) => {
        const topics = (Array.isArray(w.topics) ? w.topics : []).filter((t) => b && b.questions.some((q) => q.topic === t));
        return `<li><span class="weak-label">${esc(w.label)}${Number.isFinite(w.got) && Number.isFinite(w.of) ? ` <small>ถูก ${w.got}/${w.of}</small>` : ""}</span>
          ${topics.length ? `<span class="weak-go">${topics.map((t) => `<a href="#/quiz/${s.id}/topic/${enc(t)}">ฝึก ${esc(t)}</a>`).join("")}</span>` : ""}</li>`;
      }).join("");
      return `<h3><span class="sw" style="background:${SERIES[s.id]}"></span>${esc(s.name)}</h3><ul class="weak">${items}</ul>`;
    }).join("");
    return html ? { from, html } : null;
  }
  function viewWeak() {
    renderNav("weak");
    const wrongRows = SUBJECTS.map((s) => {
      const b = bank(s.id);
      if (!b) return "";
      const n = store.wrong.filter((id) => b.byId.has(id)).length;
      const saved = getSaved(s.id);
      const cont = saved && saved.scope === "wrong" && hydrate(saved);
      if (!n && !cont) return "";
      return `<li style="--c:${SERIES[s.id]}"><span class="cube sm" aria-hidden="true"><span>${GLYPH[s.id] || ""}</span></span>
        <span class="wr-name">${esc(s.name)}<small>พลาดค้างอยู่ ${n} ข้อ</small></span>
        <a class="btn" href="${cont ? quizHash(saved) : `#/quiz/${s.id}/wrong/practice`}">${cont ? "ทำต่อ" : `ทบทวน ${n} ข้อ`}</a></li>`;
    }).join("");
    const stat = weakTopicsFromStats();
    const real = realWeak();
    app.innerHTML = `
      <h1 class="page-title">ฝึกจุดอ่อน</h1>
      <p class="lede">รวมข้อที่ตอบผิดและหัวข้อที่ยังทำได้น้อย กดเพื่อฝึกเฉพาะตรงนั้น</p>

      <section class="block" aria-labelledby="wk-wrong">
        <h2 id="wk-wrong">ทบทวนข้อที่พลาด</h2>
        ${wrongRows ? `<ul class="wrong-list">${wrongRows}</ul><p class="hint">ตอบถูกเมื่อไหร่ ข้อนั้นจะหายไปจากรายการ</p>`
          : `<p class="empty">ยังไม่มีข้อที่ตอบผิด เก่งมาก ลองทำชุดใหม่ในหน้าด่าน</p>`}
      </section>

      <section class="block" aria-labelledby="wk-stat">
        <h2 id="wk-stat">หัวข้อที่ยังพลาดบ่อย (จากการฝึกในเว็บ)</h2>
        ${stat.length ? `<ul class="weak-stat">${stat.map((r) => `
          <li><span class="sw" style="background:${SERIES[r.sid]}"></span>
            <span class="ws-name"><b>${esc(r.topic)}</b><small>${esc(r.name)} · ถูก ${r.ok}/${r.seen} ข้อที่ทำ (${Math.round(r.acc * 100)}%)</small></span>
            <a class="btn ghost" href="#/quiz/${r.sid}/topic/${enc(r.topic)}">ฝึก</a></li>`).join("")}</ul>`
          : `<p class="empty">ยังไม่มีหัวข้อที่ตอบถูกต่ำกว่า 60% (นับเฉพาะหัวข้อที่ทำแล้วอย่างน้อย 2 ข้อ)</p>`}
      </section>

      <section class="block" aria-labelledby="wk-real">
        <h2 id="wk-real">หัวข้อที่ควรฝึกก่อน (จากผลสอบจริง)</h2>
        ${real ? `<p class="lede">จาก${esc(real.from.name)} (${shortDate(real.from.date)}) หัวข้อที่ทำได้น้อย กดเพื่อฝึกหัวข้อนั้น</p>
          <div class="weak-wrap">${real.html}</div>` : `<p class="empty">ยังไม่มีข้อมูลหัวข้อจากผลสอบจริง</p>`}
        <p class="more"><a href="#/scores">ดูผลสอบจริงและกราฟ</a></p>
      </section>
    `;
  }

  function toggleTimed(kind, id, def) {
    mutate((st) => {
      st.quest = isObj(st.quest) ? st.quest : {};
      st.quest[kind] = isObj(st.quest[kind]) ? st.quest[kind] : {};
      const r = st.quest[kind][id];
      const cur = timed(r) ? !!r.v : !!def;
      st.quest[kind][id] = { v: !cur, t: nextT(r) };
    });
  }

  // ---------- แก้ชื่อผู้เล่น (ไม่ใช้ method="dialog" เพื่อไม่ให้เบราว์เซอร์เก่าส่งฟอร์มแบบ GET ใส่ชื่อใน URL) ----------
  function closeProfile(save) {
    const dlg = document.getElementById("profile-dlg");
    if (!dlg) return;
    if (save) {
      const name = cut(dlg.querySelector("#prof-name").value.trim(), 20);
      mutate((st) => { st.profile = { name, t: nextT(st.profile) }; });
      announce("บันทึกชื่อแล้ว");
      if (app.dataset.view === "base") {
        const y = window.scrollY;
        viewBase();
        window.scrollTo(0, y);
      }
    }
    if (dlg.open && typeof dlg.close === "function") { try { dlg.close(); } catch {} }
    dlg.remove();
    const back = app.querySelector('[data-act="profile"]');
    if (back && save !== null) back.focus({ preventScroll: true });
  }
  function openProfile() {
    const p = profile();
    const old = document.getElementById("profile-dlg");
    if (old) old.remove();
    const coarse = matchMedia("(pointer: coarse)").matches;
    const dlg = document.createElement("dialog");
    dlg.id = "profile-dlg";
    dlg.className = "dlg";
    dlg.setAttribute("aria-labelledby", "prof-h");
    dlg.innerHTML = `
      <form class="prof-form" action="#" novalidate>
        <div class="prof-head">${avatarImg("prof-avatar")}<h2 id="prof-h" tabindex="-1"${coarse ? " autofocus" : ""}>ชื่อผู้เล่น</h2></div>
        <label class="prof-name">ชื่อที่จะแสดงบนหน้าแรก (ไม่เกิน 20 ตัวอักษร)
          <input id="prof-name" name="player" maxlength="20" autocomplete="off" value="${esc(p.name)}" placeholder="${DEFAULT_NAME}">
        </label>
        <div class="actions">
          <button class="btn" type="submit">บันทึก</button>
          <button class="btn ghost" type="button" data-prof="cancel">ยกเลิก</button>
        </div>
      </form>`;
    document.body.appendChild(dlg);
    const form = dlg.querySelector("form");
    form.addEventListener("submit", (ev) => { ev.preventDefault(); closeProfile(true); });
    dlg.querySelector('[data-prof="cancel"]').addEventListener("click", () => closeProfile(false));
    dlg.addEventListener("cancel", (ev) => { ev.preventDefault(); closeProfile(false); });
    dlg.addEventListener("keydown", (ev) => { if (ev.key === "Escape" && typeof dlg.showModal !== "function") closeProfile(false); });
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    const input = dlg.querySelector("#prof-name");
    if (!coarse) { input.focus(); input.select(); }
    else dlg.querySelector("#prof-h").focus();
  }

  // ---------- เส้นทาง ----------
  function route() {
    clearInterval(tick);
    // ออกจากหน้าทำข้อสอบ → หยุดนาฬิกาและบันทึกตำแหน่งไว้
    if (quiz && !quiz.done) { pauseClock(); persist(); }
    if (document.getElementById("profile-dlg")) closeProfile(null); // เปลี่ยนหน้า → ปิดหน้าต่างแก้ชื่อ
    clearTimeout(scrollSaveT);
    refresh();
    let parts;
    try { parts = location.hash.replace(/^#\/?/, "").split("/").map(decodeURIComponent); }
    catch { parts = []; }
    const [a, b, c, d, e] = parts;
    const VIEWS = { s: "subject", school: "subject", bank: "subject", restart: "quiz", quiz: "quiz", result: "result", notes: "notes", scores: "scores", weak: "weak", tutor: "notes", review: "notes" };
    app.dataset.view = VIEWS[a] || "base";
    document.documentElement.dataset.view = app.dataset.view; // ให้ CSS ซ่อนแถบโรงเรียนบนมือถือตอนทำข้อสอบ
    try {
      if (a === "quiz") {
        if (c === "topic") startQuiz(b, "topic", d, "practice");
        else if (c === "set") startQuiz(b, "set", d, e);
        else startQuiz(b, c, null, d);
      } else if (a === "restart") restart(b);
      else if (a === "result") viewResult();
      else if (a === "notes") !b ? viewLibrary() : hasOwn(KINDS, b) ? viewKind(b) : c ? viewNote(b, c) : viewInfoList(b);
      else if (a === "review") {
        // Flash card / Quiz ของชุดทวน อยู่ในไฟล์ review.js
        renderNav(b);
        if (!(window.M1Review && SUBJECT_IDS.has(b) && window.M1Review.view(app, parts.slice(1), { name: (sid) => { const x = subjOf(sid), sc = x && schoolOf(x.school); return `${sc ? sc.name + " · " : ""}${x ? x.short || x.name : sid}`; } }))) return go("#/notes");
      }
      else if (a === "scores") viewScores(b || "all");
      else if (a === "weak") viewWeak();
      else if (a === "tutor") {
        // แท็บติวคณิตอยู่ในไฟล์ tutor.js (โหลดไม่ขึ้นก็ไม่ให้ทั้งเว็บพัง)
        renderNav("tutor");
        if (window.M1Tutor) window.M1Tutor.view(app, parts.slice(1), { go });
        else app.innerHTML = `<h1>ติวเข้มคณิต</h1><p class="lede">โหลดหน้านี้ไม่สำเร็จ ลองโหลดหน้าใหม่อีกครั้ง</p><div class="actions"><button type="button" class="btn" data-act="reload">โหลดหน้าใหม่</button></div>`;
      }
      else if (a === "bank") viewBank();
      else if (a === "school") viewSchool(b);
      else if (a === "s") viewHome(b || defaultSubject());
      else viewBase();
    } catch (e) {
      console.error(e);
      app.innerHTML = `
        <h1>ขอโทษ หน้านี้มีปัญหา</h1>
        <p class="lede">คะแนนที่บันทึกไว้ไม่หาย ลองกลับหน้าแรกหรือโหลดหน้าใหม่</p>
        <div class="actions"><a class="btn" href="#/">กลับหน้าแรก</a>
        <button type="button" class="btn ghost" data-act="reload">โหลดหน้าใหม่</button></div>`;
    }
    // กดย้อนกลับ/ไปข้างหน้า: กลับไปตำแหน่งเลื่อนเดิมของหน้านั้น (เก็บไว้ใน history.state) ยกเว้นหน้าทำข้อสอบ
    const st = history.state;
    const y = a !== "quiz" && a !== "restart" && isObj(st) && Number.isFinite(st.y) ? st.y : 0;
    window.scrollTo(0, y);
    if (a) app.focus({ preventScroll: true });
  }
  let scrollSaveT = 0;
  const saveScroll = () => {
    clearTimeout(scrollSaveT);
    try { history.replaceState({ ...(isObj(history.state) ? history.state : {}), y: Math.round(window.scrollY) }, ""); } catch {}
  };
  window.addEventListener("scroll", () => {
    clearTimeout(scrollSaveT);
    scrollSaveT = setTimeout(saveScroll, 120);
  }, { passive: true });
  // กดลิงก์ทันทีหลังเลื่อน (ยังไม่ครบ 120 ms) → บันทึกตำแหน่งก่อนเปลี่ยนหน้า
  document.addEventListener("click", (ev) => {
    const a = ev.target.closest && ev.target.closest('a[href^="#"]');
    if (a) saveScroll();
  }, true);

  app.addEventListener("click", (ev) => {
    const el = ev.target.closest("button, a");
    if (!el || !app.contains(el)) return;
    if (el.dataset.act === "reload") { location.reload(); return; }
    if (el.dataset.act === "profile") { openProfile(); return; }
    if (el.dataset.act === "quest" || el.dataset.act === "reward") {
      const id = el.dataset.id;
      if (el.dataset.act === "quest") { const it = QUEST_MAP.flatMap((m) => m.items).find((x) => x.id === id); if (it) toggleTimed("map", id, it.def); }
      else if (REWARDS.some((r) => r.id === id)) toggleTimed("rewards", id, false);
      const y = window.scrollY;
      viewBase();
      window.scrollTo(0, y);
      const again = app.querySelector(`[data-act="${el.dataset.act}"][data-id="${id}"]`);
      if (again) again.focus();
      return;
    }
    if (el.dataset.act === "del-score") {
      const ids = new Set((el.dataset.ids || "").split(","));
      if (!confirm("ลบผลสอบนี้ไหม")) return;
      writeJSON(SKEY, localScores().filter((r) => !ids.has(r.id)));
      viewScores();
      announce("ลบผลสอบแล้ว");
      return;
    }
    if (!quiz || quiz.done || !onQuizRoute()) return;
    if (!el.matches(".choice, [data-go], [data-act]")) return;
    // กันแตะสองครั้งติด: แตะครั้งที่สองจะไปโดนปุ่มของข้อถัดไปที่เพิ่งขึ้นมา
    if (Date.now() < lockUntil) { ev.preventDefault(); return; }
    if (el.classList.contains("choice")) { if (!el.disabled) pick(Number(el.dataset.n)); return; }
    const a = el.dataset.act;
    if (el.dataset.go != null) { quiz.idx = Number(el.dataset.go); afterNav(); }
    else if (a === "next") {
      if (quiz.idx < quiz.list.length - 1) { quiz.idx++; afterNav(); }
      else finish();
    } else if (a === "prev") { quiz.idx = Math.max(0, quiz.idx - 1); afterNav(); }
    else if (a === "submit") {
      const left = quiz.list.length - answeredOf(quiz);
      if (left && !confirm(`ยังไม่ได้ตอบ ${left} ข้อ ส่งคำตอบเลยไหม`)) return;
      finish();
    }
  });
  function afterNav() {
    persist();
    lock();
    renderQuestion("question");
    window.scrollTo(0, 0);
  }

  document.addEventListener("keydown", (ev) => {
    if (!quiz || quiz.done || !onQuizRoute()) return;
    if (ev.metaKey || ev.ctrlKey || ev.altKey || ev.repeat) return;
    // ใช้ ev.code ด้วย เพราะแป้นพิมพ์ภาษาไทยกดเลข 1–4 แล้วได้ ๅ / - ภ
    const m = /^(?:Digit|Numpad)([1-5])$/.exec(ev.code || "");
    const n = m ? Number(m[1]) : Number(ev.key);
    const q = quiz.list[quiz.idx];
    if (q && n >= 1 && n <= q.choices.length) { ev.preventDefault(); pick(n); }
  });

  // นาฬิกาจำลองสอบนับเฉพาะตอนเปิดหน้าอยู่ และบันทึกทุกครั้งที่สลับแอป/ปิดแท็บ
  document.addEventListener("visibilitychange", () => {
    if (!quiz || quiz.done || !onQuizRoute()) return;
    if (document.visibilityState === "hidden") { pauseClock(); persist(); }
    else startClock();
  });
  window.addEventListener("pagehide", () => {
    if (quiz && !quiz.done && onQuizRoute()) { pauseClock(); persist(); }
  });

  // ลิงก์ "ข้ามไปที่เนื้อหา" ห้ามเปลี่ยน hash (จะทำให้หลุดออกจากข้อสอบ)
  const skip = document.querySelector(".skip");
  if (skip) skip.addEventListener("click", (ev) => { ev.preventDefault(); app.focus(); });

  // เปลี่ยนหน้าแล้วเลิกแจ้งเรื่องข้อมูลเสีย (แจ้งเฉพาะหน้าแรกที่เปิด แม้ถูกวาดซ้ำจากการซิงก์)
  window.addEventListener("hashchange", () => { brokenReset = false; route(); });
  route();

  // ช่องให้ sync.js อ่าน/เขียนข้อมูลผ่านตัวเดียวกับแอป และวาดหน้าใหม่เมื่อมีข้อมูลจากเครื่องอื่น
  window.M1PREP = {
    read: (key) => readJSON(key),
    write: (key, val, silent) => writeJSON(key, val, silent),
    rerender() {
      // ระหว่างทำข้อสอบไม่วาดใหม่ (ข้อมูลถูกรวมแล้ว แอปอ่านใหม่ทุกครั้งก่อนบันทึก)
      if (onQuizRoute()) return;
      if (document.getElementById("profile-dlg")) return; // กำลังแก้ชื่อ
      const y = window.scrollY;
      const focused = document.activeElement;
      if (focused && app.contains(focused) && /^(INPUT|SELECT|TEXTAREA)$/.test(focused.tagName)) return; // กำลังกรอกฟอร์ม
      route();
      window.scrollTo(0, y);
    }
  };
})();
