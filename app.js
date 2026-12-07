(() => {
  "use strict";

  const SUBJECTS = [
    { id: "thai", name: "ภาษาไทย" },
    { id: "math", name: "คณิตศาสตร์" },
    { id: "sci", name: "วิทยาศาสตร์" },
    { id: "eng", name: "ภาษาอังกฤษ" },
    { id: "soc", name: "สังคมศึกษา" }
  ];
  const EXAMS = [
    { name: "สอบเข้า ม.1 สามเสนวิทยาลัย", date: "2026-12-13" }
  ];
  const TH_NUM = ["๑", "๒", "๓", "๔", "๕"];
  const KEY = "m1prep:v1";

  const app = document.getElementById("app");
  const nav = document.getElementById("subjects");

  // ---------- เก็บผลในเครื่อง ----------
  const load = () => {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
  };
  let store = Object.assign({ stats: {}, wrong: [], history: [] }, load());
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch {} };

  const bank = (sid) => (window.BANK && window.BANK[sid]) || null;
  const notes = (sid) => (window.NOTES && window.NOTES[sid]) || [];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const plain = (html) => { const d = document.createElement("div"); d.innerHTML = html; return d.textContent; };
  const fmtTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  const levelDots = (n) => `<span class="level" aria-label="ความยาก ${n} จาก 5">${[1,2,3,4,5].map(i => i <= n ? '<span class="on">●</span>' : "●").join("")}</span>`;

  const topicsOf = (qs) => {
    const map = new Map();
    qs.forEach((q) => { if (!map.has(q.topic)) map.set(q.topic, []); map.get(q.topic).push(q); });
    return map;
  };

  const MARK_TICK = '<svg class="mark" viewBox="0 0 40 40" aria-hidden="true"><path d="M7 21 L16 30 L34 9"/></svg>';
  const MARK_CROSS = '<svg class="mark" viewBox="0 0 40 40" aria-hidden="true"><path d="M10 10 L30 30"/><path d="M30 10 L10 30"/></svg>';
  const SCORE_RING = '<svg viewBox="0 0 168 120" aria-hidden="true"><path d="M150 40 C 140 8, 40 4, 16 38 C -2 66, 30 112, 92 110 C 150 108, 172 70, 146 30 C 136 16, 112 8, 96 9"/></svg>';

  // ---------- แถบวิชา ----------
  function renderNav(active) {
    nav.innerHTML = SUBJECTS.map((s) =>
      `<a href="#/s/${s.id}"${s.id === active ? ' aria-current="page"' : ""}>${s.name}</a>`
    ).join("");
  }

  // ---------- หน้าแรกของวิชา ----------
  function viewHome(sid) {
    const b = bank(sid);
    const subj = SUBJECTS.find((s) => s.id === sid) || SUBJECTS[0];
    renderNav(subj.id);

    if (!b) {
      app.innerHTML = `
        <h1>${subj.name}</h1>
        <p class="lede">วิชานี้ยังไม่มีข้อสอบ ระหว่างนี้ลองฝึกภาษาไทยไปก่อนได้</p>
        <div class="actions"><a class="btn" href="#/s/thai">ไปที่ภาษาไทย</a></div>`;
      return;
    }

    const qs = b.questions;
    const wrong = store.wrong.filter((id) => qs.some((q) => q.id === id));
    const topics = topicsOf(qs);
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const exam = EXAMS.map((e) => ({ ...e, days: Math.round((new Date(e.date + "T00:00:00") - today) / 864e5) }))
      .filter((e) => e.days >= 0).sort((a, b) => a.days - b.days)[0];
    const hist = store.history.filter((h) => h.subject === sid).slice(-5).reverse();

    const tocRows = [...topics].map(([name, list]) => {
      const seen = list.filter((q) => store.stats[q.id]);
      const ok = list.filter((q) => store.stats[q.id] && store.stats[q.id].last).length;
      const mark = seen.length ? `${ok}/${list.length}` : "";
      return `<li><a href="#/quiz/${sid}/topic/${encodeURIComponent(name)}">
        <span class="toc-name">${esc(name)}</span>
        <span class="toc-meta">${list.length} ข้อ</span>
        <span class="toc-mark" aria-label="${mark ? `ตอบถูก ${ok} จาก ${list.length}` : "ยังไม่ได้ทำ"}">${mark}</span>
      </a></li>`;
    }).join("");

    const noteRows = notes(sid).map((n) =>
      `<li><a href="#/notes/${sid}/${n.id}"><span class="toc-name">${esc(n.title)}</span></a></li>`
    ).join("");

    app.innerHTML = `
      <h1>${b.name}</h1>
      ${exam ? `
      <div class="countdown">
        <span class="days">${exam.days === 0 ? "วันนี้" : exam.days}</span>
        <span class="what">${exam.days === 0 ? "" : "วัน ก่อน"}${esc(exam.name)}
          <small>${new Date(exam.date).toLocaleDateString("th-TH", { day: "numeric", month: "long", year: "numeric" })}</small></span>
      </div>` : ""}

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

      ${hist.length ? `<h2>ทำไปแล้ว</h2><ul class="history">${hist.map((h) =>
        `<li><b>${h.score}/${h.total}</b> ${esc(h.label)} — ${new Date(h.t).toLocaleDateString("th-TH", { day: "numeric", month: "short" })} ${new Date(h.t).toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" })}${h.secs ? `, ใช้เวลา ${fmtTime(h.secs)}` : ""}</li>`
      ).join("")}</ul>` : ""}
    `;
  }

  // ---------- ทำข้อสอบ ----------
  let quiz = null;
  let tick = null;

  function startQuiz(sid, scope, arg, mode) {
    const b = bank(sid);
    if (!b) return viewHome(sid);
    let list = b.questions;
    let label = "ครบชุด";
    if (scope === "topic") { list = list.filter((q) => q.topic === arg); label = `หัวข้อ ${arg}`; }
    if (scope === "wrong") { list = list.filter((q) => store.wrong.includes(q.id)); label = "ข้อที่ตอบผิด"; }
    if (!list.length) { location.hash = `#/s/${sid}`; return; }
    quiz = { sid, scope, label, mode: mode === "exam" ? "exam" : "practice", list, idx: 0, picks: {}, start: Date.now(), done: false };
    renderNav(sid);
    renderQuestion();
  }

  function renderQuestion() {
    clearInterval(tick);
    const { list, idx, mode, picks } = quiz;
    const q = list[idx];
    const picked = picks[q.id];
    const revealed = mode === "practice" && picked != null;
    const answered = Object.keys(picks).length;

    const choiceHtml = q.choices.map((c, i) => {
      const n = i + 1;
      let cls = "choice", mark = "";
      if (revealed) {
        if (n === q.answer) { cls += " right"; mark = MARK_TICK; }
        else if (n === picked) { cls += " wrong"; mark = MARK_CROSS; }
        else cls += " dim";
      } else if (n === picked) cls += " picked";
      return `<li><button class="${cls}" data-n="${n}" ${revealed ? "disabled" : ""} aria-pressed="${n === picked}">
        <span class="no">${TH_NUM[i]}</span><span class="txt">${c}</span>${mark}</button></li>`;
    }).join("");

    const last = idx === list.length - 1;
    let navHtml;
    if (mode === "practice") {
      navHtml = revealed
        ? `<span class="spacer"></span><button class="btn" data-act="next">${last ? "ดูผลคะแนน" : "ข้อต่อไป"}</button>`
        : `<span class="spacer"></span><span class="empty">เลือกคำตอบเพื่อตรวจ</span>`;
    } else {
      navHtml = `
        <button class="btn ghost" data-act="prev" ${idx === 0 ? "disabled" : ""}>ข้อก่อนหน้า</button>
        <span class="spacer"></span>
        ${last
          ? `<button class="btn" data-act="submit">ส่งคำตอบ (${answered}/${list.length})</button>`
          : `<button class="btn" data-act="next">ข้อต่อไป</button>`}`;
    }

    const ok = picked === q.answer;
    app.innerHTML = `
      <div class="qbar">
        <span><span class="qnum">ข้อ ${idx + 1}</span> / ${list.length}</span>
        ${mode === "exam" ? `<span class="timer" id="timer" aria-label="เวลาที่ใช้">${fmtTime(Math.floor((Date.now() - quiz.start) / 1000))}</span>` : ""}
        <a href="#/s/${quiz.sid}">ออก</a>
      </div>
      <div class="progress" aria-hidden="true"><span style="width:${((mode === "exam" ? answered : idx + (revealed ? 1 : 0)) / list.length) * 100}%"></span></div>
      <div class="topic-tag">${esc(q.topic)} ${levelDots(q.level)}</div>
      <div class="question" id="qtext">${q.q}</div>
      <ol class="choices" aria-labelledby="qtext">${choiceHtml}</ol>
      ${revealed ? `
        <p class="verdict ${ok ? "ok" : "no"}" role="status">${ok ? "ถูกต้อง เก่งมาก" : `ยังไม่ถูก คำตอบคือข้อ ${q.answer}`}</p>
        <div class="teacher"><h3>ครูอธิบาย</h3><div class="body">${q.explain}</div></div>` : ""}
      <div class="qnav">${navHtml}</div>
      ${mode === "exam" ? `<div class="dots" aria-label="ไปยังข้อ">${list.map((x, i) =>
        `<button class="dot${picks[x.id] != null ? " done" : ""}${i === idx ? " now" : ""}" data-go="${i}" aria-label="ข้อ ${i + 1}${picks[x.id] != null ? " ตอบแล้ว" : ""}">${i + 1}</button>`
      ).join("")}</div>` : ""}
    `;

    if (mode === "exam") {
      tick = setInterval(() => {
        const t = document.getElementById("timer");
        if (t) t.textContent = fmtTime(Math.floor((Date.now() - quiz.start) / 1000));
      }, 1000);
    }
    if (revealed) {
      const btn = app.querySelector('[data-act="next"]');
      if (btn) btn.focus({ preventScroll: true });
    }
  }

  function pick(n) {
    const q = quiz.list[quiz.idx];
    if (quiz.mode === "practice" && quiz.picks[q.id] != null) return;
    quiz.picks[q.id] = n;
    if (quiz.mode === "practice") record(q, n);
    renderQuestion();
    if (quiz.mode === "practice") {
      const v = app.querySelector(".verdict");
      if (v) v.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "nearest" });
    }
  }

  function record(q, n) {
    const ok = n === q.answer;
    const s = store.stats[q.id] || { seen: 0, correct: 0 };
    s.seen += 1; if (ok) s.correct += 1; s.last = ok;
    store.stats[q.id] = s;
    store.wrong = store.wrong.filter((id) => id !== q.id);
    if (!ok) store.wrong.push(q.id);
    save();
  }

  function finish() {
    clearInterval(tick);
    const secs = Math.floor((Date.now() - quiz.start) / 1000);
    if (quiz.mode === "exam") quiz.list.forEach((q) => { if (quiz.picks[q.id] != null) record(q, quiz.picks[q.id]); else record(q, 0); });
    const score = quiz.list.filter((q) => quiz.picks[q.id] === q.answer).length;
    store.history.push({ t: Date.now(), subject: quiz.sid, label: quiz.label, score, total: quiz.list.length, secs: quiz.mode === "exam" ? secs : 0 });
    store.history = store.history.slice(-50);
    save();
    quiz.done = true; quiz.secs = secs; quiz.score = score;
    location.hash = "#/result";
  }

  // ---------- ผลคะแนน ----------
  function viewResult() {
    if (!quiz || !quiz.done) { location.hash = "#/"; return; }
    renderNav(quiz.sid);
    const { list, picks, score, sid } = quiz;
    const pct = score / list.length;
    const note = pct === 1 ? "เต็ม! ไม่มีที่ติ" : pct >= 0.8 ? "ดีมาก ทบทวนข้อที่ผิดอีกนิด" : pct >= 0.5 ? "ผ่านครึ่งแล้ว ดูหัวข้อสีแดงด้านล่าง" : "ไม่เป็นไร เริ่มจากสรุปเนื้อหาแล้วลองใหม่";

    const rows = [...topicsOf(list)].map(([name, qs]) => {
      const ok = qs.filter((q) => picks[q.id] === q.answer).length;
      const r = ok / qs.length;
      return `<tr><td>${esc(name)}<span class="bar${r < 0.5 ? " low" : ""}"><span style="width:${r * 100}%"></span></span></td><td>${ok}/${qs.length}</td></tr>`;
    }).join("");

    const review = list.map((q, i) => {
      const p = picks[q.id];
      const ok = p === q.answer;
      return `<li><details${ok ? "" : ""}><summary>
          <span class="ic ${ok ? "" : "no"}" aria-label="${ok ? "ถูก" : "ผิด"}">${ok ? "✓" : "✗"}</span>
          <span class="rq">${i + 1}. ${esc(plain(q.q.replace(/<p[\s\S]*?<\/p>/g, "")))}</span></summary>
        <div class="detail">
          <p class="ans">${p ? `ตอบข้อ ${p}` : "ไม่ได้ตอบ"} — เฉลยข้อ ${q.answer}: <b>${q.choices[q.answer - 1]}</b></p>
          <div class="teacher"><h3>ครูอธิบาย</h3><div class="body">${q.explain}</div></div>
        </div></details></li>`;
    }).join("");

    const wrongCount = list.length - score;
    app.innerHTML = `
      <div class="score-head">
        <div class="score" role="img" aria-label="ได้ ${score} จาก ${list.length} คะแนน">${SCORE_RING}<span>${score}<small>/${list.length}</small></span></div>
        <p class="score-note">${note}</p>
      </div>
      <p class="lede">${esc(quiz.label)}${quiz.mode === "exam" ? ` ใช้เวลา ${fmtTime(quiz.secs)} นาที` : ""}</p>
      <div class="actions">
        ${wrongCount ? `<a class="btn" href="#/quiz/${sid}/wrong/practice">ทำข้อที่ผิดอีกครั้ง</a>` : ""}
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
    renderNav(sid);
    const n = notes(sid).find((x) => x.id === id);
    if (!n) { location.hash = `#/s/${sid}`; return; }
    const b = bank(sid);
    const count = b ? b.questions.filter((q) => n.topics.includes(q.topic)).length : 0;
    app.innerHTML = `
      <a class="backlink" href="#/s/${sid}">กลับหน้า${b ? b.name : "แรก"}</a>
      <h1>${esc(n.title)}</h1>
      <div class="sheet">${n.html}</div>
      ${count ? `<div class="actions" style="margin-top:20px">${n.topics.filter((t) => b.questions.some((q) => q.topic === t)).map((t) =>
        `<a class="btn ghost" href="#/quiz/${sid}/topic/${encodeURIComponent(t)}">ฝึก ${esc(t)}</a>`).join("")}</div>` : ""}
    `;
  }

  // ---------- เส้นทาง ----------
  function route() {
    clearInterval(tick);
    const parts = location.hash.replace(/^#\/?/, "").split("/").map(decodeURIComponent);
    const [a, b, c, d, e] = parts;
    if (a === "quiz") {
      if (c === "topic") startQuiz(b, "topic", d, "practice");
      else startQuiz(b, c, null, d);
    } else if (a === "result") viewResult();
    else if (a === "notes") viewNote(b, c);
    else viewHome(a === "s" && b ? b : "thai");
    window.scrollTo(0, 0);
    if (a) app.focus({ preventScroll: true });
  }

  app.addEventListener("click", (ev) => {
    const ch = ev.target.closest(".choice");
    if (ch && !ch.disabled) return pick(Number(ch.dataset.n));
    const go = ev.target.closest("[data-go]");
    if (go) { quiz.idx = Number(go.dataset.go); return renderQuestion(); }
    const act = ev.target.closest("[data-act]");
    if (!act || !quiz) return;
    const a = act.dataset.act;
    if (a === "next") {
      if (quiz.idx < quiz.list.length - 1) { quiz.idx++; renderQuestion(); window.scrollTo(0, 0); }
      else finish();
    } else if (a === "prev") { quiz.idx = Math.max(0, quiz.idx - 1); renderQuestion(); }
    else if (a === "submit") {
      const left = quiz.list.length - Object.keys(quiz.picks).length;
      if (left && !confirm(`ยังไม่ได้ตอบ ${left} ข้อ ส่งคำตอบเลยไหม`)) return;
      finish();
    }
  });

  document.addEventListener("keydown", (ev) => {
    if (!quiz || quiz.done || !location.hash.startsWith("#/quiz")) return;
    if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
    const n = Number(ev.key);
    if (n >= 1 && n <= 4) { ev.preventDefault(); pick(n); }
  });

  window.addEventListener("hashchange", route);
  route();
})();
