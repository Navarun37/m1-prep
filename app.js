(() => {
  "use strict";

  const SUBJECTS = [
    { id: "thai", name: "ภาษาไทย" },
    { id: "math", name: "คณิตศาสตร์" },
    { id: "sci", name: "วิทยาศาสตร์" },
    { id: "eng", name: "ภาษาอังกฤษ" },
    { id: "soc", name: "สังคมศึกษา" }
  ];
  const SUBJECT_IDS = new Set(SUBJECTS.map((s) => s.id));
  const EXAMS = [
    { name: "สอบเข้า ม.1 สามเสนวิทยาลัย", date: "2026-12-13" }
  ];
  const TH_NUM = ["๑", "๒", "๓", "๔", "๕"];
  const KEY = "m1prep:v1";         // { stats, wrong, history, lastSubject }
  const QKEY = "m1prep:quiz:v1";   // ชุดที่ทำค้างไว้ แยกตามวิชา { [sid]: savedQuiz }
  const RKEY = "m1prep:result:v1"; // ผลชุดล่าสุด เพื่อให้รีเฟรชหน้าผลคะแนนแล้วยังอยู่
  const SKEY = "m1prep:scores:v1"; // ผลสอบที่บันทึกเอง [{id,date,name,subject,score,full}]
  const SCOPES = ["all", "wrong", "topic"];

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

  function readJSON(key) {
    if (hasOwn(mem, key)) return mem[key];
    if (!storageOK) return null;
    let raw = null;
    try { raw = localStorage.getItem(key); } catch { return null; }
    if (raw == null) return null;
    try { return JSON.parse(raw); }
    catch {
      // เก็บของเสียไว้เผื่อกู้คืน แล้วเริ่มใหม่แทนที่จะพังทั้งหน้า
      try { localStorage.setItem(key + ":broken", raw); } catch {}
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
            explain: typeof q.explain === "string" ? q.explain : ""
          });
        });
        if (questions.length) {
          out = {
            name: typeof raw.name === "string" && raw.name ? raw.name : subjName(sid),
            questions,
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
  const loadFailed = (sid) => (window.M1_LOAD_ERRORS || []).some((src) => new RegExp(`/data/(notes-)?${sid}\\.js`).test(src));

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const plain = (html) => { const t = document.createElement("template"); t.innerHTML = html; return t.content.textContent; };
  const fmtTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  const levelDots = (n) => `<span class="level" aria-label="ความยาก ${n} จาก 5">${[1, 2, 3, 4, 5].map((i) => i <= n ? '<span class="on">●</span>' : "●").join("")}</span>`;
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
  const sameKey = (s, sid, scope, arg, mode) =>
    s.sid === sid && s.scope === scope && s.mode === mode && (scope !== "topic" || s.arg === arg);
  const quizHash = (s) => s.scope === "topic"
    ? `#/quiz/${s.sid}/topic/${enc(s.arg)}`
    : `#/quiz/${s.sid}/${s.scope}/${s.mode}`;
  const onQuizRoute = () => location.hash.startsWith("#/quiz/");

  // ---------- แถบวิชา ----------
  function renderNav(active) {
    nav.innerHTML = SUBJECTS.map((s) =>
      `<a href="#/s/${s.id}"${s.id === active ? ' aria-current="page"' : ""}>${s.name}</a>`
    ).join("") + `<a href="#/scores" class="tab-scores"${active === "scores" ? ' aria-current="page"' : ""}>ผลสอบ</a>`;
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
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const exam = EXAMS.map((e) => ({ ...e, at: new Date(e.date + "T00:00:00") }))
      .map((e) => ({ ...e, days: Math.round((e.at - today) / 864e5) }))
      .filter((e) => e.days >= 0).sort((x, y) => x.days - y.days)[0];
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
        <span class="toc-mark" aria-label="${mark ? `ตอบถูก ${ok} จาก ${list.length}` : "ยังไม่ได้ทำ"}">${mark}</span>
      </a></li>`;
    }).join("");

    const noteRows = notes(sid).map((n) =>
      `<li><a href="#/notes/${sid}/${enc(n.id)}"><span class="toc-name">${esc(n.title)}</span></a></li>`
    ).join("");

    app.innerHTML = `
      <h1>${esc(b.name)}</h1>
      ${exam ? `
      <div class="countdown">
        <span class="days">${exam.days === 0 ? "วันนี้" : exam.days}</span>
        <span class="what">${exam.days === 0 ? "" : "วัน ก่อน"}${esc(exam.name)}
          <small>${exam.at.toLocaleDateString("th-TH", { day: "numeric", month: "long", year: "numeric" })}</small></span>
      </div>` : ""}
      ${realScoreLine(sid)}
      ${storageNote}
      ${resumeHtml}

      <h2>ทำครบชุด ${qs.length} ข้อ</h2>
      <p class="lede">ฝึกทีละข้อจะเห็นเฉลยทันทีหลังตอบ ส่วนจำลองสอบจะจับเวลาและตรวจตอนส่ง</p>
      <div class="actions">
        <a class="btn" href="#/quiz/${sid}/all/practice">ฝึกทีละข้อ</a>
        <a class="btn ghost" href="#/quiz/${sid}/all/exam">จำลองสอบ</a>
      </div>

      <h2>ข้อที่ตอบผิด</h2>
      ${wrong.length
        ? `<p class="lede">ตอบถูกเมื่อไหร่ ข้อนั้นจะหายไปจากรายการนี้</p>
           <div class="actions"><a class="btn" href="#/quiz/${sid}/wrong/practice">ทำซ้ำ ${wrong.length} ข้อ</a></div>`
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
    if (scope === "wrong") { const w = new Set(store.wrong); list = list.filter((q) => w.has(q.id)); label = "ข้อที่ตอบผิด"; }
    if (!list.length) return go(`#/s/${sid}`);

    // จำลองสอบที่ค้างไว้ยังไม่ได้บันทึกคะแนน ถามก่อนทับ (ฝึกทีละข้อบันทึกทุกข้อแล้ว ไม่ต้องถาม)
    if (saved && saved.mode === "exam" && isObj(saved.picks) && Object.keys(saved.picks).length) {
      const n = Object.keys(saved.picks).length;
      const ok = confirm(`มีจำลองสอบที่ทำค้างไว้ (ตอบแล้ว ${n}/${saved.ids.length} ข้อ)\n\nกด "ตกลง" เพื่อเริ่มชุดใหม่ คำตอบชุดเดิมจะหายไป\nกด "ยกเลิก" เพื่อกลับไปทำชุดเดิมต่อ`);
      if (!ok) return go(quizHash(saved));
    }

    quiz = { sid, scope, arg: scope === "topic" ? arg : null, label, mode, list, idx: 0, picks: {}, elapsed: 0, seg: null, done: false, secs: 0, score: 0 };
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
    if (t && quiz) t.textContent = fmtTime(Math.floor(elapsedMs(quiz) / 1000));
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
        ${mode === "exam" ? `<span class="timer" id="timer" aria-label="เวลาที่ใช้">${fmtTime(Math.floor(elapsedMs(quiz) / 1000))}</span>` : ""}
        <a class="exit" href="#/s/${quiz.sid}">ออก</a>
      </div>
      <div class="progress" aria-hidden="true"><span style="width:${((mode === "exam" ? answered : idx + (revealed ? 1 : 0)) / list.length) * 100}%"></span></div>
      <div class="topic-tag">${esc(q.topic)} ${levelDots(q.level)}</div>
      <div class="question" id="qtext" tabindex="-1">${q.q}</div>
      <ol class="choices" aria-labelledby="qtext">${choiceHtml}</ol>
      ${revealed ? `
        <p class="verdict ${ok ? "ok" : "no"}">${ok ? "ถูกต้อง เก่งมาก" : `ยังไม่ถูก คำตอบคือข้อ ${q.answer}`}</p>
        ${q.explain ? `<div class="teacher"><h3>ครูอธิบาย</h3><div class="body">${q.explain}</div></div>` : ""}` : ""}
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
      announce(n === q.answer ? "ถูกต้อง เก่งมาก" : `ยังไม่ถูก คำตอบคือข้อ ${q.answer}`);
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
      st.history.push({ t: Date.now(), subject: quiz.sid, label: quiz.label, score, total: list.length, secs: mode === "exam" ? secs : 0 });
      st.history = st.history.slice(-300);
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
      return `<tr><td>${esc(name)}<span class="bar${r < 0.5 ? " low" : ""}"><span style="width:${r * 100}%"></span></span></td><td>${ok}/${qs.length}</td></tr>`;
    }).join("");

    // ย่อหน้าบทอ่าน ตาราง และรูป ไม่ใส่ในหัวรายการ แต่แสดงเต็มเมื่อกดดูเฉลย
    const FIGURE = /<(p|table|svg|figure)\b[\s\S]*?<\/\1>|<img\b[^>]*>/gi;
    const review = list.map((q, i) => {
      const p = picks[q.id];
      const ok = p === q.answer;
      const stem = plain(q.q.replace(FIGURE, " ")).trim();
      FIGURE.lastIndex = 0;
      const hasFigure = FIGURE.test(q.q);
      FIGURE.lastIndex = 0;
      return `<li><details><summary>
          <span class="ic ${ok ? "" : "no"}" aria-label="${ok ? "ถูก" : "ผิด"}">${ok ? "✓" : "✗"}</span>
          <span class="rq">${i + 1}. ${esc(stem || "ดูโจทย์")}</span></summary>
        <div class="detail">
          ${hasFigure ? `<div class="question rq-full">${q.q}</div>` : ""}
          <p class="ans">${p ? `ตอบข้อ ${p}${ok ? "" : ` (${q.choices[p - 1]})`}` : "ไม่ได้ตอบ"} — เฉลยข้อ ${q.answer}: <b>${q.choices[q.answer - 1]}</b></p>
          ${q.explain ? `<div class="teacher"><h3>ครูอธิบาย</h3><div class="body">${q.explain}</div></div>` : ""}
        </div></details></li>`;
    }).join("");

    const wrongCount = list.length - score;
    const hasWrongLeft = store.wrong.some((id) => list.some((q) => q.id === id));
    app.innerHTML = `
      <div class="score-head">
        <div class="score" role="img" aria-label="ได้ ${score} จาก ${list.length} คะแนน">${SCORE_RING}<span>${score}<small>/${list.length}</small></span></div>
        <p class="score-note">${note}</p>
      </div>
      <p class="lede">${modeName(quiz.mode)} ${esc(quiz.label)}${quiz.mode === "exam" ? ` ใช้เวลา ${fmtTime(quiz.secs)} นาที` : ""}</p>
      <div class="actions">
        ${wrongCount && hasWrongLeft ? `<a class="btn" href="#/quiz/${sid}/wrong/practice">ทำข้อที่ผิดอีกครั้ง</a>` : ""}
        <a class="btn ghost" href="#/s/${sid}">กลับหน้าแรก</a>
      </div>
      <h2>คะแนนตามหัวข้อ</h2>
      <table class="topic-table">${rows}</table>
      <h2>ดูเฉลยทุกข้อ</h2>
      <ul class="review">${review}</ul>
    `;
  }

  // ---------- สรุปเนื้อหา ----------
  function viewNote(sid, id) {
    if (!SUBJECT_IDS.has(sid)) return go(`#/s/${defaultSubject()}`);
    renderNav(sid);
    const n = notes(sid).find((x) => x.id === id);
    if (!n) return go(`#/s/${sid}`);
    const b = bank(sid);
    const practise = b ? n.topics.filter((t) => b.questions.some((q) => q.topic === t)) : [];
    app.innerHTML = `
      <a class="backlink" href="#/s/${sid}">กลับหน้า${esc(b ? b.name : subjName(sid))}</a>
      <h1>${esc(n.title)}</h1>
      <div class="sheet">${n.html}</div>
      ${practise.length ? `<div class="actions" style="margin-top:20px">${practise.map((t) =>
        `<a class="btn ghost" href="#/quiz/${sid}/topic/${enc(t)}">ฝึก ${esc(t)}</a>`).join("")}</div>` : ""}
    `;
  }

  // ---------- ผลสอบจริง (คะแนนที่เคยสอบ + กราฟรวม) ----------
  const SERIES = { thai: "#257de0", math: "#f47230", sci: "#00b894", eng: "#f2a600", soc: "#ee7fac" };
  const FULL = { thai: 50, math: 120, sci: 120, eng: 60, soc: 50 };
  const isDate = (s) => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s);
  const parseDate = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const shortDate = (s) => parseDate(s).toLocaleDateString("th-TH", { day: "numeric", month: "short" });
  const longDate = (s) => parseDate(s).toLocaleDateString("th-TH", { day: "numeric", month: "long", year: "numeric" });
  const validRes = (r) => isObj(r) && Number.isFinite(+r.score) && +r.full > 0 && +r.score >= 0 && +r.score <= +r.full;
  const pctOf = (r) => (+r.score / +r.full) * 100;
  const fmtPct = (p) => `${Math.round(p)}%`;

  function localScores() {
    const a = readJSON(SKEY);
    return Array.isArray(a) ? a.filter((r) => isObj(r) && typeof r.id === "string" && isDate(r.date) &&
      SUBJECT_IDS.has(r.subject) && validRes(r)) : [];
  }
  function allExams() {
    const base = (Array.isArray(window.SCORES) ? window.SCORES : [])
      .filter((e) => isObj(e) && isDate(e.date) && isObj(e.results))
      .map((e) => {
        const results = {};
        for (const sid of SUBJECT_IDS) if (hasOwn(e.results, sid) && validRes(e.results[sid])) results[sid] = e.results[sid];
        return { id: String(e.id || e.date), date: e.date, name: String(e.name || "สอบ"), place: e.place ? String(e.place) : "",
          results, weak: isObj(e.weak) ? e.weak : null, local: false };
      });
    const groups = new Map();
    localScores().forEach((r) => {
      const name = String(r.name || "สอบเอง").slice(0, 60);
      const k = `${r.date}|${name}`;
      if (!groups.has(k)) groups.set(k, { id: `local:${k}`, date: r.date, name, place: "บันทึกเอง", results: {}, ids: [], weak: null, local: true });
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

  function viewScores() {
    renderNav("scores");
    const exams = allExams();
    const subs = SUBJECTS.filter((s) => seriesOf(exams, s.id).length);
    const today = (() => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; })();

    const compareRows = subs.map((s) => {
      const ser = seriesOf(exams, s.id);
      const first = ser[0], last = ser[ser.length - 1];
      const cell = (pt) => `<span class="cmp-pt"><b>${fmtPct(pt.p)}</b> <small>${pt.r.score}/${pt.r.full}, ${shortDate(pt.exam.date)}</small></span>`;
      return `<li>
        <span class="cmp-name"><span class="sw" style="background:${SERIES[s.id]}"></span>${esc(s.name)}</span>
        <span class="cmp-vals">${cell(first)}${ser.length > 1 ? `<span class="cmp-arrow" aria-label="เป็น">→</span>${cell(last)}` : ""}</span>
        <span class="cmp-delta">${ser.length > 1 ? `${deltaText(last.p - first.p)}${Math.round(last.p - first.p) ? " จุด" : ""}` : `<span class="same">สอบครั้งเดียว</span>`}</span>
      </li>`;
    }).join("");

    const examList = exams.slice().reverse().map((e) => `
      <li>
        <div class="exam-head"><b>${esc(e.name)}</b> <span>${longDate(e.date)}${e.place ? `, ${esc(e.place)}` : ""}</span>
          ${e.local ? `<button type="button" class="linkbtn" data-act="del-score" data-ids="${esc(e.ids.join(","))}">ลบ</button>` : ""}</div>
        <ul class="exam-res">${SUBJECTS.filter((s) => e.results[s.id]).map((s) => {
          const r = e.results[s.id];
          return `<li><span class="sw" style="background:${SERIES[s.id]}"></span>${esc(s.name)} <b>${r.score}/${r.full}</b> (${fmtPct(pctOf(r))})${r.rank ? `, เปอร์เซ็นไทล์ ${r.rank}` : ""}${r.note ? `<small>${esc(r.note)}</small>` : ""}</li>`;
        }).join("")}</ul>
      </li>`).join("");

    const weakFrom = exams.slice().reverse().find((e) => e.weak);
    const weakHtml = weakFrom ? SUBJECTS.filter((s) => Array.isArray(weakFrom.weak[s.id]) && weakFrom.weak[s.id].length).map((s) => {
      const b = bank(s.id);
      const items = weakFrom.weak[s.id].filter(isObj).map((w) => {
        const topics = (Array.isArray(w.topics) ? w.topics : []).filter((t) => b && b.questions.some((q) => q.topic === t));
        return `<li><span class="weak-label">${esc(w.label)}${Number.isFinite(w.got) && Number.isFinite(w.of) ? ` <small>ถูก ${w.got}/${w.of}</small>` : ""}</span>
          ${topics.length ? `<span class="weak-go">${topics.map((t) => `<a href="#/quiz/${s.id}/topic/${enc(t)}">ฝึก ${esc(t)}</a>`).join("")}</span>` : ""}</li>`;
      }).join("");
      return `<h3><span class="sw" style="background:${SERIES[s.id]}"></span>${esc(s.name)}</h3><ul class="weak">${items}</ul>`;
    }).join("") : "";

    app.innerHTML = `
      <h1>ผลสอบจริง</h1>
      <p class="lede">คะแนนจากสนามสอบจริง เทียบกันเป็นเปอร์เซ็นต์ เพราะแต่ละวิชาคะแนนเต็มไม่เท่ากัน</p>
      ${exams.length ? `
      <figure class="chart-fig">
        <figcaption>คะแนนแต่ละวิชา (% ของคะแนนเต็ม)</figcaption>
        <ul class="legend">${subs.map((s) => `<li><span class="sw" style="background:${SERIES[s.id]}"></span>${esc(s.name)}</li>`).join("")}</ul>
        <div class="chart" id="chart"></div>
        <div class="tip-box" id="chart-tip" hidden></div>
      </figure>

      <h2>ครั้งแรกกับครั้งล่าสุด</h2>
      <ul class="compare">${compareRows}</ul>

      ${weakHtml ? `<h2>หัวข้อที่ควรฝึกก่อน</h2>
        <p class="lede">จาก${esc(weakFrom.name)} (${shortDate(weakFrom.date)}) หัวข้อที่ทำได้น้อย กดเพื่อฝึกหัวข้อนั้น</p>
        <div class="weak-wrap">${weakHtml}</div>` : ""}

      <h2>ประวัติการสอบ</h2>
      <ul class="exams">${examList}</ul>` : `<p class="empty">ยังไม่มีผลสอบ กรอกผลสอบครั้งแรกด้านล่างได้เลย</p>`}

      <h2>เพิ่มผลสอบใหม่</h2>
      <p class="lede">บันทึกไว้ในเครื่องนี้ กราฟจะอัปเดตทันที</p>
      <form class="score-form" novalidate>
        <label>วันที่สอบ<input type="date" name="date" value="${today}" max="${today}" required></label>
        <label>ชื่อการสอบ<input type="text" name="name" maxlength="60" placeholder="เช่น สอบเข้า สามเสน" value="สอบเอง"></label>
        <label>วิชา<select name="subject">${SUBJECTS.map((s) => `<option value="${s.id}">${esc(s.name)}</option>`).join("")}</select></label>
        <div class="row2">
          <label>ได้คะแนน<input type="number" name="score" inputmode="decimal" min="0" step="any" required></label>
          <label>คะแนนเต็ม<input type="number" name="full" inputmode="decimal" min="1" step="any" value="${FULL.thai}" required></label>
        </div>
        <p class="form-msg" role="status"></p>
        <button class="btn" type="submit">บันทึกผลสอบ</button>
      </form>
    `;
    drawScoreChart(exams, subs);
  }

  function drawScoreChart(exams, subs) {
    const host = document.getElementById("chart");
    const tip = document.getElementById("chart-tip");
    if (!host || !exams.length) return;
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
      <line id="xh" class="xh" x1="0" x2="0" y1="${m.t}" y2="${m.t + ih}" visibility="hidden"/>
      ${lines}
      <rect class="hit" x="${m.l - 12}" y="${m.t}" width="${iw + 24}" height="${ih}" fill="transparent"/>
    </svg>`;

    const svg = host.querySelector("svg");
    const xh = host.querySelector("#xh");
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
    const hide = () => { tip.hidden = true; xh.setAttribute("visibility", "hidden"); };
    svg.addEventListener("pointermove", (ev) => show(ev.clientX));
    svg.addEventListener("pointerdown", (ev) => show(ev.clientX));
    svg.addEventListener("pointerleave", (ev) => { if (ev.pointerType === "mouse") hide(); });
  }

  let resizeT = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeT);
    resizeT = setTimeout(() => {
      if (!/^#\/scores/.test(location.hash)) return;
      const exams = allExams();
      drawScoreChart(exams, SUBJECTS.filter((s) => seriesOf(exams, s.id).length));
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
    const name = (f.name.value || "").trim() || "สอบเอง";
    let err = "";
    if (!isDate(date)) err = "เลือกวันที่สอบก่อน";
    else if (!SUBJECT_IDS.has(subject)) err = "เลือกวิชาก่อน";
    else if (!(full > 0)) err = "คะแนนเต็มต้องมากกว่า 0";
    else if (f.score.value === "" || !(score >= 0)) err = "กรอกคะแนนที่ได้";
    else if (score > full) err = "คะแนนที่ได้มากกว่าคะแนนเต็ม ลองตรวจตัวเลขอีกครั้ง";
    if (err) { msg.textContent = err; msg.className = "form-msg bad"; return; }
    const list = localScores();
    list.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), date, name: name.slice(0, 60), subject, score, full });
    writeJSON(SKEY, list);
    viewScores();
    const m2 = app.querySelector(".form-msg");
    if (m2) { m2.textContent = `บันทึก${subjName(subject)} ${score}/${full} แล้ว`; m2.className = "form-msg ok"; }
    announce(`บันทึกผลสอบ${subjName(subject)}แล้ว`);
  });

  // ---------- เส้นทาง ----------
  function route() {
    clearInterval(tick);
    // ออกจากหน้าทำข้อสอบ → หยุดนาฬิกาและบันทึกตำแหน่งไว้
    if (quiz && !quiz.done) { pauseClock(); persist(); }
    refresh();
    let parts;
    try { parts = location.hash.replace(/^#\/?/, "").split("/").map(decodeURIComponent); }
    catch { parts = []; }
    const [a, b, c, d] = parts;
    try {
      if (a === "quiz") {
        if (c === "topic") startQuiz(b, "topic", d, "practice");
        else startQuiz(b, c, null, d);
      } else if (a === "restart") restart(b);
      else if (a === "result") viewResult();
      else if (a === "notes") viewNote(b, c);
      else if (a === "scores") viewScores();
      else viewHome(a === "s" && b ? b : defaultSubject());
    } catch (e) {
      console.error(e);
      app.innerHTML = `
        <h1>ขอโทษ หน้านี้มีปัญหา</h1>
        <p class="lede">คะแนนที่บันทึกไว้ไม่หาย ลองกลับหน้าแรกหรือโหลดหน้าใหม่</p>
        <div class="actions"><a class="btn" href="#/s/${defaultSubject()}">กลับหน้าแรก</a>
        <button type="button" class="btn ghost" data-act="reload">โหลดหน้าใหม่</button></div>`;
    }
    window.scrollTo(0, 0);
    if (a) app.focus({ preventScroll: true });
  }

  app.addEventListener("click", (ev) => {
    const el = ev.target.closest("button, a");
    if (!el || !app.contains(el)) return;
    if (el.dataset.act === "reload") { location.reload(); return; }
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

  window.addEventListener("hashchange", route);
  route();

  // ช่องให้ sync.js อ่าน/เขียนข้อมูลผ่านตัวเดียวกับแอป และวาดหน้าใหม่เมื่อมีข้อมูลจากเครื่องอื่น
  window.M1PREP = {
    read: (key) => readJSON(key),
    write: (key, val, silent) => writeJSON(key, val, silent),
    rerender() {
      // ระหว่างทำข้อสอบไม่วาดใหม่ (ข้อมูลถูกรวมแล้ว แอปอ่านใหม่ทุกครั้งก่อนบันทึก)
      if (onQuizRoute()) return;
      const y = window.scrollY;
      const focused = document.activeElement;
      if (focused && app.contains(focused) && /^(INPUT|SELECT|TEXTAREA)$/.test(focused.tagName)) return; // กำลังกรอกฟอร์ม
      route();
      window.scrollTo(0, y);
    }
  };
})();
