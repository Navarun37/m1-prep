// แท็บ "ติวคณิต": แกะโจทย์ทีละขั้น + แบบโจทย์ + คลังสูตร + การ์ดทายสูตร
// ข้อมูลอยู่ใน data/tutor-*.js (window.TUTOR) ความคืบหน้าเก็บในเครื่องที่ key m1prep:tutor:v1
(() => {
  "use strict";
  const KEY = "m1prep:tutor:v1"; // { p: { [pid]: { step, log: [{w,h}], done } }, f: { [fid]: { b, t } } }
  const KIND = { ask: "โจทย์ถามอะไร", given: "โจทย์ให้อะไรมา", plan: "ใช้วิธีไหน", calc: "ลงมือคิด" };
  const KIND_SHORT = { ask: "ถามอะไร", given: "ให้อะไรมา", plan: "วิธีไหน", calc: "ลงมือคิด" };
  const KIND_HELP = {
    ask: "อ่านโจทย์แล้วยังจับไม่ได้ว่าถามหาอะไร ให้ฝึกขีดเส้นใต้ประโยคคำถามก่อนทุกครั้ง",
    given: "ยังดึงข้อมูลจากโจทย์ไม่ครบ ให้ฝึกเขียนตัวเลขลงบนรูปก่อนคิด",
    plan: "รู้ข้อมูลแล้วแต่ยังเลือกวิธีไม่ถูก ให้ทบทวนหน้า \"โจทย์มีกี่แบบ\"",
    calc: "วิธีถูกแล้วแต่คิดเลขพลาด ให้เขียนทดทีละบรรทัด ไม่คิดในใจ"
  };
  const TH = ["๑", "๒", "๓", "๔", "๕"];
  const FLASH_SIZE = 10;

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const enc = encodeURIComponent;
  const isObj = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
  const arr = (x) => (Array.isArray(x) ? x : []);

  const data = () => (isObj(window.TUTOR) ? window.TUTOR : {});
  const types = () => arr(data().types).filter((t) => isObj(t) && t.id);
  const problems = () => arr(data().problems).filter((p) => isObj(p) && p.id && arr(p.steps).length);
  const formulas = () => arr(data().formulas).filter((f) => isObj(f) && f.id);
  // การ์ดทายเรื่องอื่นนอกจากสูตร: { id, group, name (คำถาม), fig?, formula (คำตอบที่ถูก), wrong: [ตัวลวง 3 ตัว], why?, trap? }
  const cards = () => arr(data().cards).filter((c) => isObj(c) && c.id && c.formula && arr(c.wrong).length >= 2);
  const deck = () => [...formulas(), ...cards()];
  const bodin = () => (isObj(data().bodin) && arr(data().bodin.rank).length ? data().bodin : null);
  const thumb = (svg) => (svg ? `<span class="tu-thumb" aria-hidden="true">${svg}</span>` : "");
  const numTag = (n, small) => `<span class="tu-no${small ? " sm" : ""}">${esc(n)}</span>`;
  const probsOf = (tid) => problems().filter((p) => p.type === tid).sort((a, b) => (a.level || 0) - (b.level || 0));
  const typeOf = (tid) => types().find((t) => t.id === tid) || null;

  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || "{}");
      return { p: isObj(s.p) ? s.p : {}, f: isObj(s.f) ? s.f : {} };
    } catch { return { p: {}, f: {} }; }
  }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* เต็ม/โหมดส่วนตัว: ใช้ต่อได้ แค่ไม่จำ */ } }
  function progOf(s, p) {
    const n = p.steps.length, r = isObj(s.p[p.id]) ? s.p[p.id] : {};
    const step = Math.min(Math.max(0, Number.isInteger(r.step) ? r.step : 0), n);
    const log = arr(r.log).slice(0, n);
    while (log.length < n) log.push({ w: 0, h: 0 });
    return { step, log: log.map((l) => ({ w: +l.w || 0, h: +l.h || 0, x: arr(l.x) })), done: r.done || 0 };
  }
  const isDone = (s, p) => !!(isObj(s.p[p.id]) && s.p[p.id].done);

  let app = null, go = (h) => { location.hash = h; };
  let flash = null; // { group, queue: [fid], i, flipped, ok, total }
  let waiting = null; // pid ที่เพิ่งตอบถูก รอให้อ่านเฉลยขั้นก่อนกดไปต่อ

  const levelDots = (n) => `<span class="tu-lv" aria-label="ระดับ ${n} จาก 3">${[1, 2, 3].map((i) => `<i${i <= n ? ' class="on"' : ""}></i>`).join("")}</span>`;
  const back = (href, label) => `<p class="backlink"><a href="${href}">← ${esc(label)}</a></p>`;

  // ---------- หน้ารวมของแท็บ ----------
  function viewHub() {
    const s = load(), ps = problems(), fs = formulas(), ts = types();
    const done = ps.filter((p) => isDone(s, p)).length, dk = deck(), bd = bodin();
    const sure = dk.filter((f) => isObj(s.f[f.id]) && s.f[f.id].b >= 2).length;
    const cont = ps.find((p) => { const g = progOf(s, p); return !g.done && g.step > 0; });
    const next = cont || ps.slice().sort((a, b) => (a.level || 0) - (b.level || 0)).find((p) => !isDone(s, p));
    const tile = (href, cls, name, desc, stat) => `
      <li><a class="tu-tile ${cls}" href="${href}">
        <span class="tu-tile-name">${name}</span>
        <span class="tu-tile-desc">${desc}</span>
        ${stat ? `<span class="tu-tile-stat">${stat}</span>` : ""}
      </a></li>`;
    // สรุปว่าติดขั้นไหนบ่อย (ให้พี่ดู) นับจากทุกขั้นที่เคยลองทำ
    const agg = {};
    ps.forEach((p) => {
      const g = progOf(s, p);
      p.steps.forEach((st, i) => {
        if (i >= g.step && !(g.log[i].w || g.log[i].h)) return;
        const a = (agg[st.kind] = agg[st.kind] || { n: 0, stuck: 0 });
        a.n++; if (g.log[i].w || g.log[i].h) a.stuck++;
      });
    });
    const tried = Object.values(agg).reduce((n, a) => n + a.n, 0);
    const rows = Object.keys(KIND).filter((k) => agg[k]).map((k) => ({ k, ...agg[k], pct: Math.round((agg[k].stuck / agg[k].n) * 100) }));
    const worst = rows.slice().sort((a, b) => b.pct - a.pct)[0];
    app.innerHTML = `
      ${back("#/tutor", "ติว")}
      <h1>ติวเข้มคณิต</h1>
      <p class="lede">ที่นี่ไม่จับเวลา ไม่นับคะแนน ค่อย ๆ แกะโจทย์ไปทีละขั้น ติดตรงไหนกด "ขอคำใบ้" ได้เลย ไม่ต้องข้าม</p>
      ${next ? `<div class="tu-next">
        <p><b>${cont ? "ทำต่อจากเดิม" : "เริ่มจากข้อนี้"}</b> ${esc(next.title || "")}</p>
        <a class="btn" href="#/tutor/solve/${enc(next.id)}">${cont ? "แกะต่อ" : "เริ่มแกะโจทย์"}</a>
      </div>` : ""}
      ${bd ? `<a class="tu-bodin" href="#/tutor/bodin">
        <span class="tu-bodin-name">ติวคณิตบดินทรเดชา</span>
        <span class="tu-bodin-desc">เรื่องที่ออกบ่อยและเก็บคะแนนง่าย เรียงลำดับจากข้อสอบเก่า ${arr(bd.years).length || 4} ปี มีสรุป การ์ด และควิซ</span>
        <span class="tu-bodin-go">เริ่มเก็บคะแนน</span></a>` : ""}
      <ul class="tu-tiles">
        ${tile("#/tutor/solve", "t-solve", "แกะโจทย์ทีละขั้น", "เลือกโจทย์แนวข้อสอบ แล้วแกะไปทีละขั้น มีเฉลยละเอียดทุกขั้น", `แกะแล้ว ${done}/${ps.length} ข้อ`)}
        ${tile("#/tutor/types", "t-types", "โจทย์มีกี่แบบ", "เห็นคำนี้ในโจทย์ ให้ใช้วิธีนี้ รวมแบบที่ออกสอบบ่อย", `${ts.length} แบบ`)}
        ${tile("#/tutor/formulas", "t-form", "คลังสูตร", "สูตรทุกเรื่อง มีรูป มีที่มา และตัวอย่างสั้น ๆ", `${fs.length} สูตร`)}
        ${tile("#/tutor/flash", "t-flash", "การ์ดทาย", "ทายสูตร คำสัญญาณ หน่วย และจุดหลอก กดเลือกคำตอบ รู้ผลทันที วันละ 2 นาที", `แม่นแล้ว ${sure}/${dk.length} ใบ`)}
      </ul>
      ${tried >= 8 ? `<section class="tu-stuck">
        <h2>ขั้นที่ต้องช่วยบ่อย</h2>
        <p class="tu-note">นับจากขั้นที่ตอบผิดหรือกดขอคำใบ้ สำหรับให้พี่ดูว่าควรช่วยน้องตรงไหน</p>
        <ul>${rows.map((r) => `<li><span class="tu-stuck-k">${KIND[r.k]}</span>
          <span class="tu-meter" aria-hidden="true"><i style="width:${r.pct}%"></i></span>
          <span class="tu-stuck-v">${r.stuck} จาก ${r.n} ขั้น</span></li>`).join("")}</ul>
        ${worst && worst.pct >= 30 ? `<p class="tu-note"><b>ติดบ่อยสุดที่ "${KIND[worst.k]}"</b> ${KIND_HELP[worst.k]}</p>` : ""}
      </section>` : ""}
    `;
  }

  // ---------- รายการโจทย์ ----------
  function probRow(s, p, num) {
    const g = progOf(s, p);
    const st = g.done ? `<span class="tu-st ok">แกะแล้ว</span>` : g.step > 0 ? `<span class="tu-st mid">ถึงขั้น ${g.step + 1}/${p.steps.length}</span>` : `<span class="tu-st">ยังไม่ทำ</span>`;
    return `<li><a class="tu-row" href="#/tutor/solve/${enc(p.id)}">
      ${num ? numTag(num, true) : ""}<span class="tu-row-main"><b>${esc(p.title || p.id)}</b><small>${esc(p.src || "")} ${levelDots(p.level || 1)}</small></span>${st}</a></li>`;
  }
  function viewSolveList() {
    const s = load(), ts = types().filter((t) => probsOf(t.id).length);
    // เปิดหัวข้อที่มีข้อค้างอยู่ หรือหัวข้อแรกที่ยังทำไม่ครบ
    const openId = (ts.find((t) => probsOf(t.id).some((p) => { const g = progOf(s, p); return !g.done && g.step > 0; }))
      || ts.find((t) => probsOf(t.id).some((p) => !isDone(s, p))) || ts[0] || {}).id;
    app.innerHTML = `
      ${back("#/tutor/math", "ติวเข้มคณิต")}
      <h1>แกะโจทย์ทีละขั้น</h1>
      <p class="lede">กดที่หัวข้อเพื่อกางดูโจทย์ ทุกข้อเริ่มจากขั้นง่ายที่สุดก่อนเสมอ ข้อที่มีจุดเดียวง่ายสุด สามจุดใกล้ข้อสอบจริง</p>
      ${ts.map((t, i) => {
        const list = probsOf(t.id), d = list.filter((p) => isDone(s, p)).length;
        return `<details class="tu-acc" name="tu-solve"${t.id === openId ? " open" : ""}>
          <summary>${numTag(i + 1)}${thumb(t.fig)}<span class="tu-acc-main"><b>${esc(t.name)}</b>
            <small class="${d === list.length ? "ok" : ""}">แกะแล้ว ${d}/${list.length} ข้อ</small></span></summary>
          <div class="tu-acc-body">
            <ul class="tu-rows">${list.map((p, k) => probRow(s, p, `${i + 1}.${k + 1}`)).join("")}</ul>
            <p class="tu-note"><a href="#/tutor/types/${enc(t.id)}">ดูวิธีจำโจทย์แบบนี้</a></p>
          </div>
        </details>`;
      }).join("") || "<p>ยังไม่มีโจทย์</p>"}
    `;
  }

  // ---------- ตัวเล่นทีละขั้น ----------
  function figAt(p, upto) {
    let f = p.fig || "";
    for (let i = 0; i < upto && i < p.steps.length; i++) if (p.steps[i].fig) f = p.steps[i].fig;
    return f;
  }
  function nextProblem(p) {
    const same = probsOf(p.type), i = same.findIndex((x) => x.id === p.id);
    if (i >= 0 && same[i + 1]) return same[i + 1];
    const ts = types(), ti = ts.findIndex((t) => t.id === p.type);
    for (let k = 1; k <= ts.length; k++) { const l = probsOf(ts[(ti + k) % ts.length].id); if (l.length && l[0].id !== p.id) return l[0]; }
    return null;
  }
  const stepHead = (st, i) => `<span class="tu-step-no">ขั้น ${i + 1}</span> ${KIND[st.kind] || "คิดต่อ"}`;
  // withFig = โหมดอ่านเฉลย: แสดงรูปที่อัปเดตของแต่ละขั้นไว้ในขั้นนั้นเลย
  const doneStep = (st, i, withFig) => `
    <section class="tu-step done">
      <h2>${stepHead(st, i)}</h2>
      <div class="tu-prompt">${st.prompt}</div>
      <p class="tu-ans"><span>ตอบ</span> ${st.choices[st.answer - 1]}</p>
      <div class="tu-explain">${st.explain || ""}</div>
      ${withFig === true && st.fig ? `<div class="tu-fig in">${st.fig}</div>` : ""}
    </section>`;
  const recapHtml = (p) => `
    <section class="tu-recap">
      <h2>สรุปวิธีทั้งข้อ</h2>
      <ol>${arr(p.recap).map((r) => `<li>${r}</li>`).join("")}</ol>
      <p class="tu-final"><span>คำตอบ</span> <b>${p.answer || ""}</b></p>
      ${p.trap ? `<p class="tu-trap"><b>ระวัง</b> ${p.trap}</p>` : ""}
    </section>`;

  function viewProblem(pid, mode, focus) {
    const p = problems().find((x) => x.id === pid);
    if (!p) return go("#/tutor/solve");
    const t = typeOf(p.type), n = p.steps.length;
    const head = `
      ${back("#/tutor/solve", "เลือกโจทย์")}
      <p class="tu-src">${esc(p.src || "")}${t ? ` · ${esc(t.name)}` : ""}</p>
      <h1>${esc(p.title || "")}</h1>`;
    if (mode === "read") {
      app.innerHTML = `${head}
        <div class="question tu-q">${p.q}</div>
        <div class="tu-fig">${p.fig || ""}</div>
        <p class="tu-note">เฉลยละเอียดทั้งข้อ อ่านไล่ทีละขั้น ถ้าอยากลองคิดเองให้กดปุ่มด้านล่าง</p>
        ${p.steps.map((st, i) => doneStep(st, i, true)).join("")}
        ${recapHtml(p)}
        <div class="actions"><a class="btn" href="#/tutor/solve/${enc(p.id)}">ลองแกะเองทีละขั้น</a>
        ${t ? `<a class="btn ghost" href="#/tutor/types/${enc(t.id)}">วิธีจำโจทย์แบบนี้</a>` : ""}</div>`;
      return;
    }
    const s = load(), g = progOf(s, p);
    const wait = waiting === p.id && g.step > 0 && g.step <= n; // เพิ่งตอบถูก: โชว์เฉลยขั้นล่าสุดก่อน
    const cur = g.step, finished = cur >= n;
    const shownDone = wait ? cur - 1 : cur; // ขั้นที่พับเก็บเป็น "ผ่านแล้ว"
    const chips = p.steps.map((st, i) => `<li class="${i < cur ? "ok" : i === cur ? "on" : ""}"><span>${i + 1}</span>${KIND_SHORT[st.kind] || ""}</li>`).join("");
    let body = "";
    if (wait) {
      const st = p.steps[cur - 1], l = g.log[cur - 1];
      body = `<section class="tu-step now" id="tu-now" tabindex="-1">
        <h2>${stepHead(st, cur - 1)}</h2>
        <div class="tu-prompt">${st.prompt}</div>
        <p class="verdict ok">${l.w || l.h ? "ใช่แล้ว ผ่านขั้นนี้ได้" : "ถูกต้อง เก่งมาก"}</p>
        <p class="tu-ans"><span>ตอบ</span> ${st.choices[st.answer - 1]}</p>
        <div class="tu-explain">${st.explain || ""}</div>
        ${st.fig ? `<div class="tu-fig in">${st.fig}</div>` : ""}
        <div class="actions"><button type="button" class="btn" data-tu="next">${finished ? "ดูสรุปทั้งข้อ" : `ไปขั้นที่ ${cur + 1}`}</button></div>
      </section>`;
    } else if (!finished) {
      const st = p.steps[cur], l = g.log[cur], hints = arr(st.hints);
      const revealed = l.h > hints.length; // กดเกินจำนวนคำใบ้ = ขอดูเฉลยขั้นนี้
      body = `<section class="tu-step now" id="tu-now" tabindex="-1">
        <h2>${stepHead(st, cur)}</h2>
        <div class="tu-prompt">${st.prompt}</div>
        ${l.x.length && !revealed ? `<p class="tu-soft">ยังไม่ใช่ ไม่เป็นไร ลองดูรูปแล้วเลือกใหม่ หรือกดขอคำใบ้</p>` : ""}
        <ol class="choices">${st.choices.map((c, i) => {
          const out = l.x.includes(i + 1), hit = revealed && i + 1 === st.answer;
          return `<li><button type="button" class="choice${out ? " dim" : ""}${hit ? " picked" : ""}" data-tu="pick" data-n="${i + 1}"${out ? " disabled" : ""}>
            <span class="no">${TH[i]}</span><span class="txt">${c}</span></button></li>`;
        }).join("")}</ol>
        ${hints.slice(0, l.h).map((h, i) => `<p class="tu-hint"><b>คำใบ้ ${i + 1}</b> ${h}</p>`).join("")}
        ${revealed ? `<p class="tu-hint"><b>เฉลยขั้นนี้</b> คำตอบคือข้อที่มีกรอบสีม่วง กดเลือกเพื่ออ่านคำอธิบาย</p>` : ""}
        <div class="actions">${revealed ? "" : `<button type="button" class="btn ghost" data-tu="hint">${l.h < hints.length ? `ขอคำใบ้ (${l.h}/${hints.length})` : "ยังไม่ออก ขอดูเฉลยขั้นนี้"}</button>`}</div>
      </section>`;
    } else {
      const nx = nextProblem(p);
      body = `<section class="tu-step now" id="tu-now" tabindex="-1">
          <p class="verdict ok">แกะโจทย์ข้อนี้สำเร็จแล้ว</p>
        </section>
        ${recapHtml(p)}
        <div class="actions">
          ${nx ? `<a class="btn" href="#/tutor/solve/${enc(nx.id)}">ข้อต่อไป: ${esc(nx.title || "")}</a>` : ""}
          <button type="button" class="btn ghost" data-tu="redo">แกะข้อนี้อีกครั้ง</button>
          ${t ? `<a class="btn ghost" href="#/tutor/types/${enc(t.id)}">วิธีจำโจทย์แบบนี้</a>` : ""}
        </div>`;
    }
    app.innerHTML = `${head}
      <ol class="tu-chips" aria-label="ขั้นตอน">${chips}</ol>
      <div class="question tu-q">${p.q}</div>
      <div class="tu-fig">${figAt(p, cur)}</div>
      ${p.steps.slice(0, shownDone).map((st, i) => doneStep(st, i, false)).join("")}
      ${body}
      ${finished && !wait ? "" : `<p class="tu-note tu-readlink"><a href="#/tutor/solve/${enc(p.id)}/read">อ่านเฉลยละเอียดทั้งข้อ</a></p>`}`;
    app.dataset.tuPid = p.id;
    if (focus) {
      const el = document.getElementById("tu-now");
      if (el) { el.focus({ preventScroll: true }); el.scrollIntoView({ block: "start", behavior: "smooth" }); }
    }
  }

  function act(el) {
    const a = el.dataset.tu;
    if (a === "fpick" || a === "fnext" || a === "flash-new") return flashAct(a, el);
    const p = problems().find((x) => x.id === app.dataset.tuPid);
    if (!p) return;
    const s = load(), g = progOf(s, p), n = p.steps.length;
    const put = () => { s.p[p.id] = { step: g.step, log: g.log, done: g.done }; save(s); };
    if (a === "pick" && g.step < n && waiting !== p.id) {
      const st = p.steps[g.step], l = g.log[g.step], k = Number(el.dataset.n);
      if (k === st.answer) {
        g.step++;
        if (g.step >= n && !g.done) g.done = Date.now();
        waiting = p.id;
      } else if (!l.x.includes(k)) { l.x.push(k); l.w++; }
      put(); viewProblem(p.id, "", true);
    } else if (a === "hint" && g.step < n) {
      g.log[g.step].h++; put(); viewProblem(p.id, "", false);
      const hs = app.querySelectorAll(".tu-hint"); if (hs.length) hs[hs.length - 1].scrollIntoView({ block: "nearest", behavior: "smooth" });
    } else if (a === "next") {
      waiting = null; viewProblem(p.id, "", true);
    } else if (a === "redo") {
      // เก็บสถิติว่าเคยติดขั้นไหนไว้ แต่เริ่มนับขั้นใหม่
      g.step = 0; g.log.forEach((l) => { l.x = []; }); waiting = null; put(); viewProblem(p.id, "", true);
    }
  }

  // ---------- แบบโจทย์ ----------
  function viewTypes() {
    const s = load();
    app.innerHTML = `
      ${back("#/tutor/math", "ติวเข้มคณิต")}
      <h1>โจทย์มีกี่แบบ</h1>
      <p class="lede">โจทย์ดูเยอะ แต่จริง ๆ วนอยู่ไม่กี่แบบ ถ้าจำ "คำสัญญาณ" ได้ ก็รู้ทันทีว่าต้องใช้วิธีไหน</p>
      <ul class="tu-typecards">${types().map((t, i) => {
        const list = probsOf(t.id), d = list.filter((p) => isDone(s, p)).length;
        return `<li><a class="tu-typecard" href="#/tutor/types/${enc(t.id)}">
          <span class="tu-typehead">${numTag(i + 1)}<b>${esc(t.name)}</b></span>
          ${t.fig ? `<span class="tu-typefig" aria-hidden="true">${t.fig}</span>` : ""}
          <span class="tu-sig">${arr(t.signal).slice(0, 4).map((w) => `<i>${esc(w)}</i>`).join("")}</span>
          <small>แกะแล้ว ${d}/${list.length} ข้อ</small></a></li>`;
      }).join("")}</ul>`;
  }
  function viewType(tid) {
    const t = typeOf(tid);
    if (!t) return go("#/tutor/types");
    const s = load(), list = probsOf(t.id), fs = formulas().filter((f) => f.type === t.id);
    const bankOf = (sid) => (isObj(window.BANK) && isObj(window.BANK[sid]) ? window.BANK[sid] : null);
    const links = Object.keys(isObj(t.topics) ? t.topics : {}).flatMap((sid) => {
      const b = bankOf(sid);
      return b ? arr(t.topics[sid]).filter((tp) => arr(b.questions).some((q) => q.topic === tp))
        .map((tp) => `<a class="btn ghost" href="#/quiz/${enc(sid)}/topic/${enc(tp)}">ฝึก ${esc(tp)} <small>${esc(b.name || "")}</small></a>`) : [];
    });
    app.innerHTML = `
      ${back("#/tutor/types", "โจทย์มีกี่แบบ")}
      <h1>${esc(t.name)}</h1>
      <section class="tu-card">
        <h2>เห็นคำแบบนี้ในโจทย์</h2>
        <p class="tu-sig big">${arr(t.signal).map((w) => `<i>${esc(w)}</i>`).join("")}</p>
        <h2>หัวใจของโจทย์แบบนี้</h2>
        <p>${t.idea || ""}</p>
        ${t.fig ? `<div class="tu-fig">${t.fig}</div>` : ""}
        <h2>วิธีทำ</h2>
        <ol class="tu-method">${arr(t.method).map((m) => `<li>${m}</li>`).join("")}</ol>
        ${t.trap ? `<p class="tu-trap"><b>ระวัง</b> ${t.trap}</p>` : ""}
      </section>
      ${fs.length ? `<h2>สูตรที่ใช้</h2><ul class="tu-mini">${fs.map((f) => `<li><b>${esc(f.name)}</b> = ${f.formula}</li>`).join("")}</ul>` : ""}
      <h2>ลองแกะโจทย์แบบนี้</h2>
      <ul class="tu-rows">${list.map((p, k) => probRow(s, p, String(k + 1))).join("") || "<li>ยังไม่มีโจทย์</li>"}</ul>
      ${links.length ? `<h2>ทำข้อสอบแบบนี้ในคลัง</h2><div class="actions">${links.join("")}</div>` : ""}`;
  }

  // ---------- คลังสูตร ----------
  const groupsOf = (fs) => [...new Set(fs.map((f) => f.group || "อื่น ๆ"))];
  function viewFormulas() {
    const fs = formulas();
    app.innerHTML = `
      ${back("#/tutor/math", "ติวเข้มคณิต")}
      <h1>คลังสูตร</h1>
      <p class="lede">สูตรจำง่ายขึ้นมากถ้ารู้ว่ามาจากไหน กด "ทำไมเป็นแบบนี้" ใต้สูตรเพื่อดูที่มาและตัวอย่าง</p>
      <div class="actions"><a class="btn" href="#/tutor/flash">เล่นการ์ดทาย</a></div>
      ${groupsOf(fs).map((gname, gi) => { const gl = fs.filter((f) => (f.group || "อื่น ๆ") === gname); return `<details class="tu-acc" name="tu-forms"${gi === 0 ? " open" : ""}>
        <summary>${numTag(gi + 1)}${thumb(gl[0] && gl[0].fig)}<span class="tu-acc-main"><b>${esc(gname)}</b><small>${gl.length} สูตร</small></span></summary>
        <div class="tu-acc-body"><ul class="tu-forms">${gl.map((f, k) => `<li class="tu-form">
          <div class="tu-form-fig">${f.fig || ""}</div>
          <h3>${numTag(`${gi + 1}.${k + 1}`, true)} ${esc(f.name)}</h3>
          <p class="tu-formula">${f.formula}</p>
          <details><summary>ทำไมเป็นแบบนี้</summary>
            <p>${f.why || ""}</p>
            ${f.whyFig ? `<div class="tu-form-fig">${f.whyFig}</div>` : ""}
            ${f.example ? `<p><b>ตัวอย่าง</b> ${f.example}</p>` : ""}
            ${f.trap ? `<p class="tu-trap"><b>ระวัง</b> ${f.trap}</p>` : ""}
          </details>
        </li>`).join("")}</ul></div>
      </details>`; }).join("") || "<p>ยังไม่มีสูตร</p>"}`;
  }

  // ---------- การ์ดทายสูตร (กดเลือกคำตอบ) ----------
  // กล่อง 0 = ยังไม่แม่น, 1 = เริ่มจำได้, 2+ = แม่นแล้ว ใบที่กล่องต่ำและไม่ได้เห็นนานสุดจะมาก่อน
  const plain = (h) => String(h).replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1)); [a[i], a[k]] = [a[k], a[i]]; } return a; };
  // ตัวเลือก 4 ข้อ: สูตรที่ถูก + สูตรของการ์ดอื่น (เอาเรื่องเดียวกันก่อน เพราะสับสนง่ายกว่า)
  // คืนรายการ { key, html } โดย key ของข้อที่ถูก = f.id
  function flashChoices(f) {
    if (arr(f.wrong).length) return shuffle([{ key: f.id, html: f.formula }, ...arr(f.wrong).slice(0, 3).map((w, i) => ({ key: `w${i}`, html: String(w) }))]);
    const all = formulas(), seen = new Set([plain(f.formula)]), out = [];
    const take = (list) => shuffle(list.slice()).forEach((x) => {
      const k = plain(x.formula);
      if (out.length < 3 && x.id !== f.id && !seen.has(k)) { seen.add(k); out.push({ key: x.id, html: x.formula }); }
    });
    take(all.filter((x) => x.group === f.group));
    take(all);
    return shuffle([{ key: f.id, html: f.formula }, ...out]);
  }
  function startFlash(group) {
    const s = load();
    const pool = deck().filter((f) => !group || (f.group || "อื่น ๆ") === group);
    const rank = (f) => { const r = isObj(s.f[f.id]) ? s.f[f.id] : { b: 0, t: 0 }; return (Math.min(+r.b || 0, 3)) * 1e13 + (+r.t || 0); };
    const queue = pool.slice().sort((a, b) => rank(a) - rank(b)).slice(0, FLASH_SIZE).map((f) => f.id);
    flash = { group: group || "", queue, i: 0, ok: 0, total: queue.length, seen: new Set(), opts: null, picked: "" };
  }
  function viewFlash(group) {
    const fs = deck();
    if (!flash || flash.group !== (group || "")) startFlash(group);
    const chips = `<p class="tu-filter"><a href="#/tutor/flash"${!group ? ' aria-current="true"' : ""}>ทุกเรื่อง</a>${groupsOf(fs).map((gname) =>
      `<a href="#/tutor/flash/${enc(gname)}"${group === gname ? ' aria-current="true"' : ""}>${esc(gname)}</a>`).join("")}</p>`;
    const head = `${back("#/tutor/math", "ติวเข้มคณิต")}<h1>การ์ดทาย</h1>`;
    if (!flash.total) { app.innerHTML = `${head}${chips}<p>ยังไม่มีการ์ดในเรื่องนี้</p>`; return; }
    if (flash.i >= flash.queue.length) {
      app.innerHTML = `${head}${chips}
        <section class="tu-step now"><p class="verdict ok">จบรอบนี้แล้ว ตอบถูกตั้งแต่ครั้งแรก ${flash.ok} จาก ${flash.total} ใบ</p>
        <p class="tu-note">ใบที่ตอบผิดจะวนกลับมาก่อนในรอบหน้า</p></section>
        <div class="actions"><button type="button" class="btn" data-tu="flash-new">เล่นอีกรอบ</button>
        <a class="btn ghost" href="#/tutor/formulas">เปิดคลังสูตร</a></div>`;
      return;
    }
    const f = fs.find((x) => x.id === flash.queue[flash.i]);
    if (!f) { flash.i++; flash.opts = null; return viewFlash(group); }
    if (!flash.opts) flash.opts = flashChoices(f);
    const answered = !!flash.picked, right = flash.picked === f.id;
    app.innerHTML = `${head}${chips}
      <p class="tu-note">ใบที่ ${Math.min(flash.i + 1, flash.queue.length)} จาก ${flash.queue.length}</p>
      <section class="tu-flash${answered ? " flipped" : ""}" id="tu-now" tabindex="-1">
        <p class="tu-flash-q">${esc(f.name)} <span>${esc(f.group || "")} · กดเลือกคำตอบที่ถูก</span></p>
        <div class="tu-form-fig">${f.fig || ""}</div>
        <ol class="choices tu-flash-ch">${flash.opts.map((o, i) => {
          const cls = !answered ? "" : o.key === f.id ? " right" : o.key === flash.picked ? " wrong" : " dim";
          return `<li><button type="button" class="choice${cls}" data-tu="fpick" data-id="${esc(o.key)}"${answered ? " disabled" : ""}>
            <span class="no">${TH[i]}</span><span class="txt">${o.html}</span></button></li>`;
        }).join("")}</ol>
        ${answered ? `
          <p class="verdict ${right ? "ok" : "no"}">${right ? "ถูกต้อง" : "ยังไม่ใช่ ดูคำตอบที่ถูกในกรอบสีเขียว"}</p>
          ${f.why ? `<p>${f.why}</p>` : ""}
          ${f.example ? `<p><b>ตัวอย่าง</b> ${f.example}</p>` : ""}
          ${f.trap ? `<p class="tu-trap"><b>ระวัง</b> ${f.trap}</p>` : ""}` : ""}
      </section>
      ${answered ? `<div class="actions tu-flash-acts"><button type="button" class="btn" data-tu="fnext">${flash.i + 1 >= flash.queue.length ? "ดูผลรอบนี้" : "ใบต่อไป"}</button></div>` : ""}`;
  }
  function flashAct(a, el) {
    if (!flash) return;
    const group = flash.group;
    if (a === "flash-new") { startFlash(group); return viewFlash(group); }
    const id = flash.queue[flash.i];
    if (a === "fpick" && !flash.picked) {
      const s = load(), r = isObj(s.f[id]) ? s.f[id] : { b: 0, t: 0 };
      const first = !flash.seen.has(id);
      flash.seen.add(id);
      flash.picked = el.dataset.id || "x";
      if (flash.picked === id) { r.b = Math.min((+r.b || 0) + 1, 3); if (first) flash.ok++; }
      else { r.b = 0; if (flash.queue.length < flash.total * 2) flash.queue.push(id); } // วนกลับมาท้ายรอบ
      r.t = Date.now(); s.f[id] = r; save(s);
      viewFlash(group);
      const v = app.querySelector(".tu-flash .verdict"); if (v) v.scrollIntoView({ block: "nearest", behavior: "smooth" });
    } else if (a === "fnext" && flash.picked) {
      flash.i++; flash.picked = ""; flash.opts = null;
      viewFlash(group);
      const now = document.getElementById("tu-now"); if (now) { now.focus({ preventScroll: true }); now.scrollIntoView({ block: "start", behavior: "smooth" }); }
    }
  }

  // ---------- ติวคณิตบดินทรเดชา ----------
  // TUTOR.bodin = { years: ["2565",...], tiers: [{ id, name, desc, share }], rank: [{ id, name, tier, years: { "2569": n }, pattern, memo: [..], trap, note, topic, ex: [qid] }], tips: [..] }
  // ชุดอันดับเรื่องของแต่ละวิชา (คณิตใช้ TUTOR.bodin ไทยใช้ TUTOR.thai) หน้าตาเดียวกัน
  const PACKS = {
    bodin: { sid: "bd-math", base: "#/tutor/bodin", title: "ติวคณิตบดินทรเดชา", back: ["#/tutor/math", "ติวเข้มคณิต"], tipsTitle: "วันสอบจริง ทำคณิตแบบนี้", bank: "ทำข้อสอบจริงรายปี" },
    thai: { sid: "bd-thai", base: "#/tutor/thai", title: "ติวภาษาไทยบดินทรเดชา", back: ["#/tutor", "ติว"], tipsTitle: "วันสอบจริง ทำภาษาไทยแบบนี้", bank: "ทำแนวข้อสอบภาษาไทย" }
  };
  const packOf = (key) => { const d = data()[key]; return PACKS[key] && isObj(d) && arr(d.rank).length ? d : null; };
  const bankQ = (sid, qid) => { const b = isObj(window.BANK) && window.BANK[sid]; return b ? arr(b.questions).find((q) => q.id === qid) || null : null; };
  const noteOf = (sid, nid) => (isObj(window.NOTES) ? arr(window.NOTES[sid]).find((n) => isObj(n) && n.id === nid) || null : null);
  const yearOfQ = (qid) => { const m = /-(?:y|pt)(\d\d)-(\d+)$/.exec(qid); return m ? { y: `25${m[1]}`, n: String(+m[2]) } : { y: "", n: "" }; };
  const yearChips = (bd, r) => `<span class="tu-years">${arr(bd.years).map((y) => { const n = +(isObj(r.years) && r.years[y]) || 0;
    return `<i class="${n ? "on" : ""}" title="ปี ${esc(y)}">${esc(String(y).slice(2))}${n ? `<b>${n}</b>` : ""}</i>`; }).join("")}</span>`;
  const hasReview = (sid, kind) => isObj(window.REVIEW) && isObj(window.REVIEW[sid]) && arr(window.REVIEW[sid][kind]).length > 0;
  const firstSvg = (html) => { const m = /<svg[\s\S]*?<\/svg>/.exec(String(html || "")); return m ? m[0] : ""; };
  function viewRank(key, fid) {
    const bd = packOf(key), P = PACKS[key];
    if (!bd) return go("#/tutor");
    const sid = P.sid, title = bd.title || P.title;
    // แผ่นภาพของบางวิชามี CSS ของตัวเอง ใส่ครั้งเดียว
    if (bd.css && !document.getElementById(`tu-css-${key}`)) { const st = document.createElement("style"); st.id = `tu-css-${key}`; st.textContent = String(bd.css); document.head.appendChild(st); }
    const pics = isObj(bd.pics) ? bd.pics : {};
    const thumbs = isObj(bd.thumbs) ? bd.thumbs : {};
    const picThumb = (id) => (thumbs[id] ? `<img src="${esc(thumbs[id])}" alt="" loading="lazy" decoding="async">` : firstSvg(pics[id]));
    const rank = arr(bd.rank).filter((r) => isObj(r) && r.id).sort((x, y) => (+x.no || 99) - (+y.no || 99));
    const numOf = (r) => +r.no || rank.indexOf(r) + 1;
    const totalOf = (r) => arr(bd.years).reduce((a, y) => a + (+(isObj(r.years) && r.years[y]) || 0), 0);
    if (fid) {
      const r = rank.find((x) => x.id === fid);
      if (!r) return go(P.base);
      const n = noteOf(sid, r.note || r.id), nx = rank[rank.indexOf(r) + 1], pic = pics[r.id];
      const total = totalOf(r);
      const exs = arr(r.ex).map((q) => bankQ(sid, q)).filter(Boolean);
      app.innerHTML = `
        ${back(P.base, title)}
        <p class="tu-src">อันดับ ${numOf(r)}${total ? ` · ออก ${total} ข้อใน ${arr(bd.years).length} ปี` : ""}</p>
        <h1>${esc(r.name)}</h1>
        ${total ? `<p class="tu-yearline">${yearChips(bd, r)} <small>ตัวเลขคือจำนวนข้อที่ออกในปีนั้น</small></p>` : r.sub ? `<p class="tu-note">${esc(r.sub)}</p>` : ""}
        ${r.pattern ? `<p class="inf-exam"><b>ข้อสอบถามแบบนี้</b> ${r.pattern}</p>` : ""}
        ${arr(r.memo).length ? `<section class="tu-memo"><h2>ต้องจำแค่นี้</h2><ol>${arr(r.memo).map((m) => `<li>${m}</li>`).join("")}</ol></section>` : ""}
        ${pic ? `<h2 class="tu-h">ภาพจำ</h2><div class="sheet pv">${pic}</div>` : ""}
        ${n ? (pic ? `<details class="tu-acc tu-read" open><summary><span class="tu-acc-main"><b>สรุปแบบอ่าน</b><small>รายละเอียดและจุดที่ข้อสอบชอบหลอก</small></span></summary><div class="tu-acc-body"><div class="sheet">${n.html}</div></div></details>` : `<div class="sheet">${n.html}</div>`) : ""}
        ${r.trap ? `<p class="tu-trap"><b>ระวัง</b> ${r.trap}</p>` : ""}
        ${exs.length ? `<h2>ข้อสอบจริงเรื่องนี้</h2>
          <p class="tu-note">ลองคิดเองก่อน แล้วค่อยกดดูเฉลย</p>
          ${exs.map((q) => { const yq = yearOfQ(q.id); return `<details class="tu-acc tu-ex">
            <summary>${numTag(`ข้อ ${yq.n}`, true)}<span class="tu-acc-main"><b>ปี ${esc(yq.y)}</b><small>${esc(q.topic || "")}</small></span></summary>
            <div class="tu-acc-body"><div class="question">${q.q}</div>
              <ol class="tu-exch">${arr(q.choices).map((c) => `<li>${c}</li>`).join("")}</ol>
              <details class="tu-exans"><summary>ดูเฉลย</summary><p><b>ตอบข้อ ${+q.answer}</b></p><div>${q.explain || ""}</div></details>
            </div></details>`; }).join("")}` : ""}
        <div class="actions" style="margin-top:20px">
          ${hasReview(sid, "flash") ? `<a class="btn" href="#/review/${sid}/flash${r.topic ? `/${enc(r.topic)}` : ""}">ทวน Flash card</a>` : ""}
          ${hasReview(sid, "quiz") ? `<a class="btn ghost" href="#/review/${sid}/quiz${r.topic ? `/${enc(r.topic)}` : ""}">เล่น Quiz</a>` : ""}
          ${nx ? `<a class="btn ghost" href="${P.base}/${enc(nx.id)}">อันดับต่อไป: ${esc(nx.name)}</a>` : ""}
        </div>`;
      return;
    }
    const tiers = arr(bd.tiers).filter(isObj);
    // เรื่องที่ออกครบทุกปี ทำเป็นแท่งให้เห็นว่าเรื่องไหนคุ้มที่สุด
    const every = arr(bd.top).filter((x) => isObj(x) && x.id && +x.n > 0);
    const maxT = Math.max(1, ...every.map((x) => +x.n));
    const reps = arr(bd.repeats).filter((x) => isObj(x) && x.what);
    app.innerHTML = `
      ${back(P.back[0], P.back[1])}
      <h1>${esc(title)}</h1>
      <p class="lede">${esc(bd.lede || "เรียงจากเรื่องที่ออกบ่อยและทำได้ง่ายที่สุด เก็บจากบนลงล่าง ไม่ต้องทำข้อยากก่อน")}</p>
      <div class="actions">
        ${hasReview(sid, "flash") ? `<a class="btn" href="#/review/${sid}/flash">Flash card</a>` : ""}
        ${hasReview(sid, "quiz") ? `<a class="btn ghost" href="#/review/${sid}/quiz">Quiz</a>` : ""}
        <a class="btn ghost" href="#/s/${sid}">${esc(P.bank)}</a>
      </div>
      ${every.length ? `<section class="tu-every"><h2>${every.length} เรื่องที่ออกครบทุกปี</h2>
        <ul>${every.map((x) => `<li><a href="${P.base}/${enc(x.id)}">${thumb(picThumb(x.id))}<span class="tu-every-main"><b>${esc(x.name || "")}</b>
          <span class="tu-bar"><i style="width:${Math.round((+x.n / maxT) * 100)}%"></i><em>${+x.n} ข้อ</em></span></span></a></li>`).join("")}</ul></section>` : ""}
      ${tiers.map((t, ti) => { const list = rank.filter((r) => r.tier === t.id); return list.length ? `<details class="tu-acc tu-tier t${ti + 1}" name="tu-tier"${ti === 0 ? " open" : ""}>
        <summary><span class="tu-acc-main"><b>${esc(t.name)}</b><small>${list.length} เรื่อง${t.share ? ` · ${esc(t.share)}` : ""}</small></span></summary>
        <div class="tu-acc-body">${t.desc ? `<p class="tu-note">${esc(t.desc)}</p>` : ""}
          <ul class="tu-rows">${list.map((r) => { const n = noteOf(sid, r.note || r.id);
            return `<li><a class="tu-row" href="${P.base}/${enc(r.id)}">${numTag(numOf(r))}${thumb(r.fig || picThumb(r.id) || firstSvg(n && n.html))}
              <span class="tu-row-main"><b>${esc(r.name)}</b><small>${totalOf(r) ? yearChips(bd, r) : esc(r.sub || "")}</small></span></a></li>`; }).join("")}</ul>
        </div></details>` : ""; }).join("")}
      ${reps.length ? `<details class="tu-acc tu-reps"><summary><span class="tu-acc-main"><b>ของที่ออกซ้ำจริง</b><small>${reps.length} อย่าง · จำแล้วคุ้ม เพราะข้อสอบวนใช้คำเดิม</small></span></summary>
        <div class="tu-acc-body"><ul class="tu-replist">${reps.map((x) => `<li><b>${esc(x.what)}</b>${x.note ? ` <small>(${esc(x.note)})</small>` : ""}
          <span class="tu-years">${arr(x.years).map((y) => `<i class="on" title="ปี ${esc(y)}">${esc(String(y).slice(2))}</i>`).join("")}</span></li>`).join("")}</ul>
          <p class="tu-note">ตัวเลขคือปีที่เคยออก ใช้จัดลำดับการอ่านได้ แต่ไม่รับประกันว่าปีนี้จะออก</p></div></details>` : ""}
      ${arr(bd.tips).length ? `<section class="tu-memo"><h2>${esc(bd.tipsTitle || P.tipsTitle)}</h2><ol>${arr(bd.tips).map((m) => `<li>${m}</li>`).join("")}</ol></section>` : ""}`;
  }

  // ---------- หน้าเลือกวิชา ----------
  function viewSubjects() {
    const th = packOf("thai"), hasMath = types().length || formulas().length;
    const cnt = (sid, k) => (isObj(window.REVIEW) && isObj(window.REVIEW[sid]) ? arr(window.REVIEW[sid][k]).length : 0);
    const card = (href, cls, glyph, name, desc, stats) => `<li><a class="tu-subj ${cls}" href="${href}">
      <span class="tu-subj-g" aria-hidden="true">${glyph}</span>
      <span class="tu-subj-main"><b>${name}</b><small>${desc}</small>
      <span class="tu-subj-stat">${stats.filter(Boolean).map((x) => `<i>${esc(x)}</i>`).join("")}</span></span></a></li>`;
    app.innerHTML = `
      <h1>ติว</h1>
      <p class="lede">เลือกวิชาที่จะติว ที่นี่ไม่จับเวลา และไม่นับรวมกับผลสอบ</p>
      <ul class="tu-subjs">
        ${hasMath ? card("#/tutor/math", "s-math", "ค", "คณิตศาสตร์", "แกะโจทย์ทีละขั้น คลังสูตร การ์ดทาย และเรื่องที่ออกบ่อยของบดินทรเดชา",
          [`โจทย์ ${problems().length} ข้อ`, `การ์ด ${deck().length} ใบ`, bodin() ? `บดินทร ${arr(bodin().rank).length} เรื่อง` : ""]) : ""}
        ${th ? card("#/tutor/thai", "s-thai", "ท", "ภาษาไทย", "เรื่องที่ออกบ่อยของบดินทรเดชา มีภาพจำ สรุป การ์ด และควิซ",
          [`${arr(th.rank).length} เรื่อง`, cnt("bd-thai", "flash") ? `Flash ${cnt("bd-thai", "flash")} ใบ` : "", cnt("bd-thai", "quiz") ? `Quiz ${cnt("bd-thai", "quiz")} ข้อ` : ""]) : ""}
      </ul>
      <p class="tu-note">วิชาอื่นทวนได้ที่แท็บสรุปเนื้อหา</p>`;
  }

  let bound = false;
  window.M1Tutor = {
    // parts = ส่วนของ hash หลัง "tutor" เช่น ["solve", "tm-area-1", "read"]
    view(root, parts, helpers) {
      app = root;
      if (helpers && typeof helpers.go === "function") go = helpers.go;
      if (!bound) {
        bound = true;
        app.addEventListener("click", (ev) => {
          const el = ev.target.closest("[data-tu]");
          if (el && app.contains(el) && location.hash.startsWith("#/tutor")) act(el);
        });
      }
      const [a, b, c] = parts;
      delete app.dataset.tuPid;
      if (a !== "flash") flash = null;
      if (!(a === "solve" && b && b === waiting)) waiting = null;
      if (a === "thai") return viewRank("thai", b || "");
      if (!a) return viewSubjects();
      if (!types().length && !formulas().length) {
        app.innerHTML = `<h1>ติวเข้มคณิต</h1><p class="lede">โหลดเนื้อหาไม่สำเร็จ ลองโหลดหน้าใหม่อีกครั้ง</p>
          <div class="actions"><button type="button" class="btn" data-act="reload">โหลดหน้าใหม่</button></div>`;
        return;
      }
      if (a === "solve") b ? viewProblem(b, c === "read" ? "read" : "", false) : viewSolveList();
      else if (a === "types") b ? viewType(b) : viewTypes();
      else if (a === "formulas") viewFormulas();
      else if (a === "flash") viewFlash(b || "");
      else if (a === "bodin") viewRank("bodin", b || "");
      else viewHub();
    }
  };
})();
