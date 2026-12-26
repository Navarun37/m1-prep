// ชุดทวนเนื้อหา: Flash card (กดเลือกคำตอบ) + Quiz รอบละ 10 ข้อ รู้ผลทันที
// ข้อมูลอยู่ใน data/review-*.js → window.REVIEW[sid] = { flash: [...], quiz: [...] }
// แต่ละข้อ: { id, topic, q, choices: [..], answer (เริ่มที่ 1), why }
// ความคืบหน้าเก็บในเครื่องที่ key m1prep:review:v1
(() => {
  "use strict";
  const KEY = "m1prep:review:v1"; // { c: { [cardId]: { b, t } }, best: { [sid]: คะแนนสูงสุด } }
  const ROUND = 10;
  const TH = ["๑", "๒", "๓", "๔"];
  const TILE = ["a", "b", "c", "d"];
  // รูปทรงประจำตัวเลือก (วาดเอง) ช่วยให้แยกตัวเลือกได้โดยไม่ต้องพึ่งสีอย่างเดียว
  const SHAPE = [
    '<path d="M12 3 22 21H2z"/>', '<path d="M12 2 22 12 12 22 2 12z"/>',
    '<circle cx="12" cy="12" r="9.5"/>', '<path d="M3 3h18v18H3z"/>'
  ];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const enc = encodeURIComponent;
  const isObj = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
  const arr = (x) => (Array.isArray(x) ? x : []);
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1)); [a[i], a[k]] = [a[k], a[i]]; } return a; };
  const okItem = (x) => isObj(x) && x.id && x.q && arr(x.choices).length >= 2 && Number.isInteger(x.answer);
  const setOf = (sid) => (isObj(window.REVIEW) && isObj(window.REVIEW[sid]) ? window.REVIEW[sid] : null);
  const listOf = (sid, kind) => { const s = setOf(sid); return s ? arr(s[kind]).filter(okItem) : []; };

  function load() {
    try { const s = JSON.parse(localStorage.getItem(KEY) || "{}"); return { c: isObj(s.c) ? s.c : {}, best: isObj(s.best) ? s.best : {} }; }
    catch { return { c: {}, best: {} }; }
  }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* ใช้ต่อได้ แค่ไม่จำ */ } }
  const boxOf = (s, id) => (isObj(s.c[id]) ? Math.min(+s.c[id].b || 0, 3) : 0);
  const seenAt = (s, id) => (isObj(s.c[id]) ? +s.c[id].t || 0 : 0);

  let app = null, H = { name: (sid) => sid };
  let run = null; // รอบที่กำลังเล่น { sid, kind, topic, queue, i, picked, order, ok, total, score, streak, bestStreak, miss, seen }

  // เลือกการ์ดของรอบ: ใบที่ยังไม่แม่นและไม่ได้เห็นนานสุดมาก่อน แล้วสลับลำดับในรอบ
  function pick(sid, kind, topic) {
    const s = load();
    const pool = listOf(sid, kind).filter((x) => !topic || x.topic === topic);
    const rank = (x) => boxOf(s, x.id) * 1e13 + seenAt(s, x.id) + Math.random();
    return shuffle(pool.slice().sort((a, b) => rank(a) - rank(b)).slice(0, ROUND)).map((x) => x.id);
  }
  function start(sid, kind, topic) {
    const queue = pick(sid, kind, topic || "");
    run = { sid, kind, topic: topic || "", queue, i: 0, picked: 0, order: null, ok: 0, total: queue.length, score: 0, streak: 0, bestStreak: 0, miss: [], seen: new Set() };
  }
  const cur = () => (run ? listOf(run.sid, run.kind).find((x) => x.id === run.queue[run.i]) || null : null);
  const back = (kind) => `<p class="backlink"><a href="#/notes/${kind}">← ${kind === "quiz" ? "Quiz" : "Flash card"}</a></p>`;
  const stat = (sid, kind) => { const s = load(), l = listOf(sid, kind); return { n: l.length, sure: l.filter((x) => boxOf(s, x.id) >= 2).length }; };

  function topicChips(sid, kind, topic) {
    const tps = [...new Set(listOf(sid, kind).map((x) => x.topic).filter(Boolean))];
    if (tps.length < 2) return "";
    const href = (t) => `#/review/${enc(sid)}/${kind}${t ? `/${enc(t)}` : ""}`;
    return `<p class="tu-filter"><a href="${href("")}"${!topic ? ' aria-current="true"' : ""}>ทุกเรื่อง</a>${tps.map((t) =>
      `<a href="${href(t)}"${topic === t ? ' aria-current="true"' : ""}>${esc(t)}</a>`).join("")}</p>`;
  }

  // ---------- Flash card ----------
  function viewFlash(sid, topic) {
    if (!run || run.sid !== sid || run.kind !== "flash" || run.topic !== (topic || "")) start(sid, "flash", topic);
    const st = stat(sid, "flash");
    const head = `${back("flash")}<p class="tu-src">${esc(H.name(sid))}</p><h1>Flash card</h1>${topicChips(sid, "flash", topic)}`;
    if (!run.total) { app.innerHTML = `${head}<p>ยังไม่มีการ์ดในเรื่องนี้</p>`; return; }
    if (run.i >= run.queue.length) {
      app.innerHTML = `${head}
        <section class="tu-step now"><p class="verdict ok">จบรอบนี้แล้ว ตอบถูกตั้งแต่ครั้งแรก ${run.ok} จาก ${run.total} ใบ</p>
        <p class="tu-note">จำแม่นแล้ว ${st.sure} จาก ${st.n} ใบ ใบที่ตอบผิดจะวนกลับมาก่อนในรอบหน้า</p></section>
        <div class="actions"><button type="button" class="btn" data-rv="again">เล่นอีกรอบ</button>
        ${listOf(sid, "quiz").length ? `<a class="btn ghost" href="#/review/${enc(sid)}/quiz">ไปเล่น Quiz</a>` : ""}</div>`;
      return;
    }
    const x = cur();
    if (!x) { run.i++; return viewFlash(sid, topic); }
    const done = !!run.picked, right = run.picked === x.answer;
    app.innerHTML = `${head}
      <p class="tu-note">ใบที่ ${run.i + 1} จาก ${run.queue.length}${x.topic ? ` · ${esc(x.topic)}` : ""}</p>
      <section class="tu-flash rv-flash${done ? " flipped" : ""}" id="rv-now" tabindex="-1">
        <div class="tu-flash-q rv-q">${x.q}</div>
        <ol class="choices tu-flash-ch">${x.choices.map((c, i) => {
          const n = i + 1, cls = !done ? "" : n === x.answer ? " right" : n === run.picked ? " wrong" : " dim";
          return `<li><button type="button" class="choice${cls}" data-rv="pick" data-n="${n}"${done ? " disabled" : ""}>
            <span class="no">${TH[i] || n}</span><span class="txt">${c}</span></button></li>`;
        }).join("")}</ol>
        ${done ? `<p class="verdict ${right ? "ok" : "no"}">${right ? "ถูกต้อง" : "ยังไม่ใช่ คำตอบอยู่ในกรอบสีเขียว"}</p>
          ${x.why ? `<div class="rv-why"><b>เพราะ</b> ${x.why}</div>` : ""}` : ""}
      </section>
      ${done ? `<div class="actions tu-flash-acts"><button type="button" class="btn" data-rv="next">${run.i + 1 >= run.queue.length ? "ดูผลรอบนี้" : "ใบต่อไป"}</button>
        ${!right && x.note ? `<a class="btn ghost" href="#/notes/${enc(sid)}/${enc(x.note)}">อ่านสรุปเรื่องนี้</a>` : ""}</div>` : ""}`;
  }

  // ---------- Quiz รอบละ 10 ข้อ ----------
  function viewQuiz(sid) {
    if (!run || run.sid !== sid || run.kind !== "quiz") start(sid, "quiz", "");
    const head = `${back("quiz")}<p class="tu-src">${esc(H.name(sid))}</p>`;
    if (!run.total) { app.innerHTML = `${head}<h1>Quiz</h1><p>ยังไม่มีคำถาม</p>`; return; }
    if (run.i >= run.queue.length) {
      const s = load(), best = Math.max(+s.best[sid] || 0, run.score), isBest = run.score > (+s.best[sid] || 0);
      if (isBest) { s.best[sid] = run.score; save(s); }
      const all = listOf(sid, "quiz");
      app.innerHTML = `${head}<h1>จบรอบแล้ว</h1>
        <section class="rv-end">
          <p class="rv-score"><b>${run.score}</b><span>คะแนน</span></p>
          <p class="rv-end-line">ตอบถูก ${run.ok} จาก ${run.total} ข้อ · ถูกติดกันมากสุด ${run.bestStreak} ข้อ</p>
          <p class="rv-end-line">${isBest ? "สถิติใหม่ของตัวเอง" : `สถิติสูงสุด ${best} คะแนน`}</p>
        </section>
        ${run.miss.length ? `<h2>ข้อที่ควรทวน</h2><ul class="rv-miss">${run.miss.map((id) => {
          const x = all.find((y) => y.id === id);
          return x ? `<li><div class="rv-miss-q">${x.q}</div><p class="tu-ans"><span>ตอบ</span> ${x.choices[x.answer - 1]}</p>${x.why ? `<div class="rv-why">${x.why}</div>` : ""}${x.note ? `<p class="tu-note"><a href="#/notes/${enc(sid)}/${enc(x.note)}">อ่านสรุปเรื่องนี้</a></p>` : ""}</li>` : "";
        }).join("")}</ul>` : `<p class="tu-note">ถูกหมดทุกข้อ รอบหน้าจะสุ่มข้อใหม่มาให้</p>`}
        <div class="actions"><button type="button" class="btn" data-rv="again">เล่นอีกรอบ</button>
        ${listOf(sid, "flash").length ? `<a class="btn ghost" href="#/review/${enc(sid)}/flash">ทวนด้วย Flash card</a>` : ""}</div>`;
      return;
    }
    const x = cur();
    if (!x) { run.i++; return viewQuiz(sid); }
    if (!run.order) run.order = shuffle(x.choices.map((_, i) => i + 1));
    const done = !!run.picked, right = run.picked === x.answer;
    app.innerHTML = `${head}
      <div class="rv-bar">
        <span class="rv-count">ข้อ ${run.i + 1}/${run.total}</span>
        <span class="rv-streak${run.streak >= 2 ? " on" : ""}">ถูกติดกัน ${run.streak}</span>
        <span class="rv-pts">${run.score} คะแนน</span>
      </div>
      <div class="progress" aria-hidden="true"><span style="width:${(run.i / run.total) * 100}%"></span></div>
      <section class="rv-quiz" id="rv-now" tabindex="-1">
        <div class="rv-qq">${x.q}</div>
        <ol class="rv-tiles">${run.order.map((n, i) => {
          const cls = !done ? "" : n === x.answer ? " right" : n === run.picked ? " wrong" : " dim";
          return `<li><button type="button" class="rv-tile ${TILE[i]}${cls}" data-rv="pick" data-n="${n}"${done ? " disabled" : ""}>
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false" fill="currentColor">${SHAPE[i]}</svg>
            <span>${x.choices[n - 1]}</span></button></li>`;
        }).join("")}</ol>
        ${done ? `<p class="verdict ${right ? "ok" : "no"}">${right ? `ถูกต้อง +${run.gain} คะแนน` : "ยังไม่ใช่ คำตอบอยู่ในกรอบสีเขียว"}</p>
          ${x.why ? `<div class="rv-why"><b>เพราะ</b> ${x.why}</div>` : ""}
          <div class="actions"><button type="button" class="btn" data-rv="next">${run.i + 1 >= run.total ? "ดูคะแนน" : "ข้อต่อไป"}</button></div>` : ""}
      </section>`;
  }

  const render = (focus) => {
    if (!run) return;
    if (run.kind === "quiz") viewQuiz(run.sid); else viewFlash(run.sid, run.topic);
    if (focus) {
      const el = document.getElementById("rv-now");
      if (el) { el.focus({ preventScroll: true }); el.scrollIntoView({ block: "start", behavior: "smooth" }); }
    } else {
      const v = app.querySelector(".verdict"); if (v) v.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  };

  function act(el) {
    if (!run) return;
    const a = el.dataset.rv;
    if (a === "again") { start(run.sid, run.kind, run.topic); return render(true); }
    const x = cur();
    if (a === "pick" && x && !run.picked) {
      const s = load(), r = isObj(s.c[x.id]) ? s.c[x.id] : { b: 0, t: 0 };
      const first = !run.seen.has(x.id);
      run.seen.add(x.id);
      run.picked = Number(el.dataset.n) || -1;
      if (run.picked === x.answer) {
        r.b = Math.min((+r.b || 0) + 1, 3);
        if (first) run.ok++;
        run.streak++; run.bestStreak = Math.max(run.bestStreak, run.streak);
        run.gain = 100 + Math.min(run.streak - 1, 5) * 20; // ถูกติดกันได้โบนัส สูงสุด +100
        run.score += run.gain;
      } else {
        r.b = 0; run.streak = 0;
        if (run.kind === "flash") { if (run.queue.length < run.total * 2) run.queue.push(x.id); } // วนกลับมาท้ายรอบ
        else if (!run.miss.includes(x.id)) run.miss.push(x.id);
      }
      r.t = Date.now(); s.c[x.id] = r; save(s);
      render(false);
    } else if (a === "next" && run.picked) {
      run.i++; run.picked = 0; run.order = null;
      render(true);
    }
  }

  let bound = false;
  window.M1Review = {
    has: (sid, kind) => listOf(sid, kind).length > 0,
    stat,
    // parts = ส่วนของ hash หลัง "review" เช่น ["bd-soc", "flash", "ศาสนา"]
    view(root, parts, helpers) {
      app = root;
      if (isObj(helpers)) H = { ...H, ...helpers };
      if (!bound) {
        bound = true;
        app.addEventListener("click", (ev) => {
          const el = ev.target.closest("[data-rv]");
          if (el && app.contains(el) && location.hash.startsWith("#/review")) act(el);
        });
      }
      const [sid, kind, topic] = parts;
      if (!setOf(sid) || (kind !== "flash" && kind !== "quiz")) { run = null; return false; }
      if (kind === "quiz") viewQuiz(sid); else viewFlash(sid, topic || "");
      return true;
    }
  };
})();
