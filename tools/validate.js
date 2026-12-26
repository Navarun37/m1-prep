// ตรวจโครงสร้างคลังข้อสอบและสรุปเนื้อหา: node tools/validate.js
// ✗ = ต้องแก้ (exit 1)   ! = ควรดู (ไม่ทำให้ล้ม)
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const dir = path.join(root, "data");
const SUBJECTS = ["thai", "math", "sci", "eng", "soc", "ss-eng", "ss-soc", "ss-sci", "ss-math", "ss-thai", "bd-thai", "bd-soc", "bd-math", "bd-sci", "bd-eng"]; // ต้องตรงกับ SUBJECTS ใน app.js
// คลังที่แบ่งเป็นชุดตามปี: ทุกข้อต้องมี set ที่อยู่ใน sets ของคลังนั้น และ id ต้องขึ้นต้นด้วย prefix-<set>-
const SET_BANKS = { "ss-eng": { prefix: "ss-en-" }, "ss-soc": { prefix: "ss-so-" }, "ss-sci": { prefix: "ss-sc-" }, "ss-math": { prefix: "ss-ma-" }, "ss-thai": { prefix: "ss-th-" }, "bd-thai": { prefix: "bd-th-" }, "bd-soc": { prefix: "bd-so-" }, "bd-math": { prefix: "bd-ma-" }, "bd-sci": { prefix: "bd-sc-" }, "bd-eng": { prefix: "bd-en-" } };

let errors = 0, warnings = 0;
const err = (m) => { console.error("✗ " + m); errors++; };
const warn = (m) => { console.warn("! " + m); warnings++; };

// ---------- 1) ไฟล์ที่ index.html โหลด ----------
const indexHtml = fs.readFileSync(path.join(root, "index.html"), "utf8");
const listed = [...indexHtml.matchAll(/<script[^>]+src="data\/([^"?]+\.js)(?:\?[^"]*)?"/g)].map((m) => m[1]);
const onDisk = fs.readdirSync(dir).filter((f) => f.endsWith(".js")).sort();
listed.filter((f) => !onDisk.includes(f)).forEach((f) => warn(`index.html โหลด data/${f} แต่ยังไม่มีไฟล์ (เว็บจะข้ามไป ไม่พัง)`));
onDisk.filter((f) => !listed.includes(f)).forEach((f) => err(`data/${f} มีอยู่แต่ index.html ไม่ได้โหลด — เพิ่ม <script src="data/${f}">`));

// ---------- 2) แต่ละไฟล์ต้องโหลดได้ด้วยตัวเอง (ถ้าไฟล์อื่น 404 ก็ต้องไม่พัง) ----------
for (const f of onDisk) {
  const ctx = { window: {} }; vm.createContext(ctx);
  try {
    vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), ctx, { filename: f });
    const extra = Object.keys(ctx).filter((k) => k !== "window");
    if (extra.length) warn(`${f}: สร้างตัวแปร global เพิ่ม (${extra.join(", ")}) — ห่อด้วย window.BANK / window.NOTES เท่านั้น`);
    const wkeys = Object.keys(ctx.window).filter((k) => !["BANK", "NOTES", "SCORES", "TUTOR", "REVIEW"].includes(k));
    if (wkeys.length) warn(`${f}: แตะ window.${wkeys.join(", window.")} — ควรใช้แค่ window.BANK / window.NOTES / window.SCORES`);
  } catch (e) { err(`${f}: โหลดไม่ได้ — ${e.message} (ไฟล์ต้องขึ้นต้นด้วย window.BANK = window.BANK || {}; หรือ window.NOTES = window.NOTES || {};)`); }
}

// ---------- 3) โหลดทั้งหมดตามลำดับใน index.html ----------
const ctx = { window: {} }; vm.createContext(ctx);
for (const f of [...listed.filter((f) => onDisk.includes(f)), ...onDisk.filter((f) => !listed.includes(f))]) {
  try { vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), ctx, { filename: f }); } catch { /* รายงานแล้วข้างบน */ }
}
const BANK = ctx.window.BANK || {}, NOTES = ctx.window.NOTES || {};
const TUTOR = ctx.window.TUTOR || {};
const REVIEW = ctx.window.REVIEW || {};

// ---------- ตรวจ HTML ที่ฝังในโจทย์/ตัวเลือก/เฉลย/สรุป ----------
const VOID = new Set(["br", "img", "hr", "col", "wbr", "source"]);
const OPTIONAL_CLOSE = new Set(["p", "li", "td", "th", "tr", "dt", "dd", "thead", "tbody", "tfoot", "colgroup", "caption", "rt"]);
const HTML_TAGS = "b i u s em strong small mark sup sub span div p br hr code pre q abbr ruby rt blockquote " +
  "table thead tbody tfoot tr th td caption colgroup col ul ol li dl dt dd h3 h4 h5 figure figcaption img";
const SVG_TAGS = "svg g path line rect circle ellipse polygon polyline text tspan defs marker use title desc " +
  "lineargradient radialgradient stop pattern clippath mask symbol textpath";
const ALLOWED = new Set(`${HTML_TAGS} ${SVG_TAGS}`.split(/\s+/));
const FORBIDDEN = new Set(["script", "style", "iframe", "object", "embed", "link", "meta", "form", "input", "button", "a", "base"]);

function checkHtml(at, html, { inChoice = false } = {}) {
  if (typeof html !== "string") return;
  if (/\son[a-z]+\s*=/i.test(html)) err(`${at}: ห้ามใช้ attribute on...= (เช่น onclick)`);
  if (/javascript:/i.test(html)) err(`${at}: ห้ามใช้ javascript:`);
  if (/\s(?:src|href)\s*=\s*["']?(?:https?:)?\/\//i.test(html)) warn(`${at}: ใช้ไฟล์จากเว็บอื่น — ออฟไลน์จะไม่ขึ้น ควรฝัง SVG ในตัว`);
  const stack = [];
  const re = /<(\/?)([a-zA-Z][\w-]*)\b([^<>]*)>/g;
  const tagStarts = new Set();
  let m;
  while ((m = re.exec(html))) {
    const [, close, rawName, attrs] = m;
    const name = rawName.toLowerCase();
    tagStarts.add(m.index);
    if (FORBIDDEN.has(name)) { if (!close) err(`${at}: ห้ามใช้แท็ก <${name}>${inChoice && (name === "a" || name === "button") ? " (ตัวเลือกเป็นปุ่มอยู่แล้ว)" : ""}`); continue; }
    if (!ALLOWED.has(name)) { if (!close) err(`${at}: ไม่รู้จักแท็ก <${rawName}> — ถ้าหมายถึงเครื่องหมาย "น้อยกว่า" ให้เขียน &lt; แทน <`); continue; }
    if (name === "svg" && !close && !/\bviewBox\s*=/.test(attrs)) err(`${at}: <svg> ต้องมี viewBox เพื่อให้ย่อขนาดตามจอมือถือได้`);
    if (close) {
      const i = stack.lastIndexOf(name);
      if (i < 0) { err(`${at}: มี </${name}> เกินมา`); continue; }
      const dropped = stack.splice(i);
      dropped.slice(1).forEach((t) => { if (!OPTIONAL_CLOSE.has(t)) err(`${at}: <${t}> ไม่ได้ปิด (ก่อน </${name}>)`); });
    } else if (!VOID.has(name) && !/\/\s*$/.test(attrs)) stack.push(name);
  }
  stack.forEach((t) => { if (!OPTIONAL_CLOSE.has(t)) err(`${at}: <${t}> ไม่ได้ปิด`); });
  // "<" ที่ตามด้วยตัวอักษรแต่ไม่ใช่แท็กที่สมบูรณ์ เช่น "a<b แล้ว" เบราว์เซอร์จะกินข้อความหายไป
  for (const x of html.matchAll(/<\/?[a-zA-Z]/g)) {
    if (!tagStarts.has(x.index)) err(`${at}: พบ "${html.slice(x.index, x.index + 12)}…" — ถ้าหมายถึงเครื่องหมายน้อยกว่า ให้เขียน &lt; แทน <`);
  }
}

// ---------- 4) คลังข้อสอบ ----------
const ids = new Map();
for (const [sid, b] of Object.entries(BANK)) {
  if (!SUBJECTS.includes(sid)) err(`BANK.${sid}: ไม่ใช่วิชาที่เว็บรู้จัก (${SUBJECTS.join(", ")}) — จะไม่แสดง`);
  if (!b || !b.name || !Array.isArray(b.questions)) { err(`${sid}: ต้องมี name และ questions`); continue; }
  const dist = [0, 0, 0, 0];
  const texts = new Map();
  b.questions.forEach((q, i) => {
    const at = `${sid}[${i}] ${(q && q.id) || "?"}`;
    if (!q || typeof q !== "object") { err(`${at}: ไม่ใช่ object`); return; }
    if (!q.id || typeof q.id !== "string") err(`${at}: ไม่มี id (ต้องเป็น string)`);
    else if (ids.has(q.id)) err(`${at}: id ซ้ำกับ ${ids.get(q.id)} (id ต้องไม่ซ้ำกันทุกวิชา เพราะใช้เก็บคะแนนและข้อที่ผิด)`);
    else { ids.set(q.id, sid); if (/\s/.test(q.id)) warn(`${at}: id มีช่องว่าง`); }
    if (!q.topic || typeof q.topic !== "string") err(`${at}: ไม่มี topic`);
    else if (q.topic !== q.topic.trim()) err(`${at}: topic มีช่องว่างหัว/ท้าย "${q.topic}"`);
    if (!(Number.isInteger(q.level) && q.level >= 1 && q.level <= 5)) err(`${at}: level ต้องเป็นจำนวนเต็ม 1–5`);
    if (!q.q || typeof q.q !== "string") err(`${at}: ไม่มีคำถาม`);
    else {
      checkHtml(`${at} q`, q.q);
      const key = q.q.replace(/\s+/g, " ").trim();
      if (texts.has(key)) warn(`${at}: โจทย์ซ้ำกับ ${texts.get(key)}`); else texts.set(key, q.id);
    }
    if (!Array.isArray(q.choices) || q.choices.length !== 4) err(`${at}: ต้องมี 4 ตัวเลือก`);
    else {
      if (q.choices.some((c) => typeof c !== "string" || !c.trim())) err(`${at}: ตัวเลือกต้องเป็นข้อความที่ไม่ว่าง`);
      else if (new Set(q.choices.map((c) => c.trim())).size !== 4) err(`${at}: ตัวเลือกซ้ำกัน`);
      q.choices.forEach((c, j) => checkHtml(`${at} choices[${j}]`, c, { inChoice: true }));
    }
    if (!Number.isInteger(q.answer) || q.answer < 1 || q.answer > 4) err(`${at}: answer ต้องเป็น 1–4`);
    else dist[q.answer - 1]++;
    if (!q.explain || typeof q.explain !== "string") err(`${at}: ไม่มีคำอธิบาย`);
    else checkHtml(`${at} explain`, q.explain);
  });
  if (!b.questions.length) warn(`${sid}: ยังไม่มีข้อสอบ`);
  if (b.note != null) { if (typeof b.note !== "string") err(`${sid}: note ต้องเป็นข้อความ (HTML)`); else checkHtml(`${sid} note`, b.note); }
  if (SET_BANKS[sid]) {
    const sets = Array.isArray(b.sets) ? b.sets : [];
    if (!sets.length) err(`${sid}: ต้องมี sets (รายการชุดข้อสอบ)`);
    const setIds = new Set();
    sets.forEach((s, i) => {
      if (!s || typeof s.id !== "string" || !/^[\w-]+$/.test(s.id)) { err(`${sid}.sets[${i}]: id ต้องเป็น a-z 0-9 - _`); return; }
      if (setIds.has(s.id)) err(`${sid}.sets[${i}]: id ${s.id} ซ้ำ`);
      setIds.add(s.id);
      if (!s.label || typeof s.label !== "string") err(`${sid}.sets[${i}] ${s.id}: ต้องมี label`);
      if (s.mins != null && !(Number.isFinite(s.mins) && s.mins > 0)) err(`${sid}.sets[${i}] ${s.id}: mins ต้องเป็นจำนวนนาทีที่มากกว่า 0`);
    });
    if (new Set(sets.map((s) => s && s.label)).size !== sets.length) err(`${sid}: label ของชุดห้ามซ้ำ (ใช้ผูกกับประวัติคะแนน)`);
    const perSet = {};
    b.questions.forEach((q, i) => {
      if (!q) return;
      const at = `${sid}[${i}] ${q.id || "?"}`;
      if (!setIds.has(q.set)) { err(`${at}: set "${q.set}" ไม่อยู่ใน sets (${[...setIds].join(", ")})`); return; }
      if (typeof q.id === "string" && !q.id.startsWith(`${SET_BANKS[sid].prefix}${q.set}-`)) err(`${at}: id ต้องขึ้นต้นด้วย ${SET_BANKS[sid].prefix}${q.set}-`);
      (perSet[q.set] = perSet[q.set] || { n: 0, dist: [0, 0, 0, 0], run: 0, maxRun: 0, prev: 0 });
      const p = perSet[q.set];
      p.n++;
      if (Number.isInteger(q.answer) && q.answer >= 1 && q.answer <= 4) {
        p.dist[q.answer - 1]++;
        p.run = q.answer === p.prev ? p.run + 1 : 1; p.prev = q.answer; p.maxRun = Math.max(p.maxRun, p.run);
      }
    });
    for (const s of sets) {
      const p = perSet[s && s.id];
      if (!p) { warn(`${sid}: ชุด ${s && s.id} ยังไม่มีข้อ`); continue; }
      if (p.maxRun > 3) warn(`${sid}/${s.id}: เฉลยข้อเดียวกันติดกัน ${p.maxRun} ข้อ`);
      console.log(`  ${sid}/${s.id}: ${p.n} ข้อ, เฉลยข้อ 1–4 = ${p.dist.join("/")}`);
    }
  } else if (b.questions.some((q) => q && q.set != null)) warn(`${sid}: มีฟิลด์ set แต่ไม่ได้ลงทะเบียนใน SET_BANKS`);
  const topics = new Set(b.questions.map((q) => q && q.topic));
  console.log(`${sid}: ${b.questions.length} ข้อ, ${topics.size} หัวข้อ, เฉลยข้อ 1–4 = ${dist.join("/")}`);
}

// ---------- 5) สรุปเนื้อหา ----------
for (const [sid, list] of Object.entries(NOTES)) {
  if (!SUBJECTS.includes(sid)) err(`NOTES.${sid}: ไม่ใช่วิชาที่เว็บรู้จัก`);
  if (!Array.isArray(list)) { err(`NOTES.${sid}: ต้องเป็น array`); continue; }
  const b = BANK[sid];
  if (!b) warn(`NOTES.${sid}: ยังไม่มีคลังข้อสอบวิชานี้ ตรวจ topics ไม่ได้`);
  const topics = new Set(b && Array.isArray(b.questions) ? b.questions.map((q) => q && q.topic) : []);
  const nids = new Set();
  for (const n of list) {
    const at = `notes ${sid}/${(n && n.id) || "?"}`;
    if (!n || !n.id || !n.title || !n.html) { err(`${at}: ต้องมี id title html`); continue; }
    if (nids.has(n.id)) err(`${at}: id ซ้ำ`); nids.add(n.id);
    if (!/^[\w-]+$/.test(String(n.id))) warn(`${at}: id ควรเป็น a-z 0-9 - _ เท่านั้น (ใช้ใน URL)`);
    if (n.topics != null && !Array.isArray(n.topics)) err(`${at}: topics ต้องเป็น array`);
    if (b) (n.topics || []).forEach((t) => { if (!topics.has(t)) err(`${at}: topic "${t}" ไม่ตรงกับ topic ใดในคลังข้อสอบ`); });
    checkHtml(`${at} html`, n.html);
  }
}

console.log(errors ? `\nพบปัญหา ${errors} จุด${warnings ? `, ข้อควรดู ${warnings} จุด` : ""}` : `\nผ่านทั้งหมด${warnings ? ` (ข้อควรดู ${warnings} จุด)` : ""}`);

// ---------- ติวคณิต (data/tutor-*.js → window.TUTOR) ----------
{
  const before = errors;
  const KINDS = ["ask", "given", "plan", "calc"];
  const types = Array.isArray(TUTOR.types) ? TUTOR.types : [], probs = Array.isArray(TUTOR.problems) ? TUTOR.problems : [], forms = Array.isArray(TUTOR.formulas) ? TUTOR.formulas : [];
  const tids = new Set(), pids = new Set(), fids = new Set();
  const noSvgIn = (at, html) => { if (typeof html === "string" && /<svg\b/i.test(html)) warn(`${at}: มี <svg> ปนอยู่ ควรย้ายไปไว้ใน fig`); };
  types.forEach((t, i) => {
    const at = `tutor type[${i}] ${(t && t.id) || "?"}`;
    if (!t || !t.id || !t.name) { err(`${at}: ต้องมี id name`); return; }
    if (tids.has(t.id)) err(`${at}: id ซ้ำ`); tids.add(t.id);
    if (!Array.isArray(t.signal) || t.signal.length < 2) err(`${at}: signal ต้องมีอย่างน้อย 2 คำ`);
    if (!Array.isArray(t.method) || t.method.length < 2) err(`${at}: method ต้องมีอย่างน้อย 2 ขั้น`);
    ["idea", "fig", "trap"].forEach((k) => checkHtml(`${at} ${k}`, t[k]));
    (t.method || []).forEach((m, j) => checkHtml(`${at} method[${j}]`, m));
    for (const [sid, list] of Object.entries(t.topics || {})) {
      const b = BANK[sid];
      if (!b) { err(`${at}: topics อ้างคลัง ${sid} ที่ไม่มี`); continue; }
      (list || []).forEach((tp) => { if (!b.questions.some((q) => q.topic === tp)) err(`${at}: topic "${tp}" ไม่มีในคลัง ${sid}`); });
    }
  });
  probs.forEach((p, i) => {
    const at = `tutor problem[${i}] ${(p && p.id) || "?"}`;
    if (!p || !p.id || !p.q || !Array.isArray(p.steps)) { err(`${at}: ต้องมี id q steps`); return; }
    if (pids.has(p.id)) err(`${at}: id ซ้ำ`); pids.add(p.id);
    if (!/^[\w-]+$/.test(p.id)) err(`${at}: id ใช้ได้แค่ a-z 0-9 - _ (ใช้ใน URL)`);
    if (!tids.has(p.type)) err(`${at}: type "${p.type}" ไม่มีใน types`);
    if (!p.title) err(`${at}: ไม่มี title`);
    if (!p.answer) err(`${at}: ไม่มี answer`);
    if (!Array.isArray(p.recap) || p.recap.length < 2) err(`${at}: recap ต้องมีอย่างน้อย 2 บรรทัด`);
    if (!(Number.isInteger(p.level) && p.level >= 1 && p.level <= 3)) err(`${at}: level ต้องเป็น 1–3`);
    if (p.steps.length < 3 || p.steps.length > 5) err(`${at}: ต้องมี 3–5 ขั้น (มี ${p.steps.length})`);
    if (p.ref) {
      const b = BANK[p.ref.sid];
      if (!b || !b.questions.some((q) => q.id === p.ref.qid)) err(`${at}: ref ${p.ref.sid}/${p.ref.qid} ไม่มีในคลัง`);
    }
    ["q", "fig", "trap", "answer"].forEach((k) => checkHtml(`${at} ${k}`, p[k]));
    noSvgIn(`${at} q`, p.q);
    (p.recap || []).forEach((r, j) => checkHtml(`${at} recap[${j}]`, r));
    p.steps.forEach((st, j) => {
      const sat = `${at} step[${j}]`;
      if (!st || !KINDS.includes(st.kind)) { err(`${sat}: kind ต้องเป็น ${KINDS.join("/")}`); return; }
      if (!st.prompt) err(`${sat}: ไม่มี prompt`);
      if (!Array.isArray(st.choices) || st.choices.length < 3 || st.choices.length > 4) { err(`${sat}: choices ต้องมี 3–4 ตัว`); return; }
      if (!(Number.isInteger(st.answer) && st.answer >= 1 && st.answer <= st.choices.length)) err(`${sat}: answer อยู่นอกช่วง`);
      if (new Set(st.choices.map((c) => String(c).replace(/\s+/g, " ").trim())).size !== st.choices.length) err(`${sat}: ตัวเลือกซ้ำกัน`);
      if (!Array.isArray(st.hints) || st.hints.length !== 2) err(`${sat}: hints ต้องมี 2 ข้อ`);
      if (!st.explain) err(`${sat}: ไม่มี explain`);
      ["prompt", "explain", "fig"].forEach((k) => checkHtml(`${sat} ${k}`, st[k]));
      st.choices.forEach((c, k) => checkHtml(`${sat} choice ${k + 1}`, c, { inChoice: true }));
      (st.hints || []).forEach((h, k) => checkHtml(`${sat} hint ${k + 1}`, h));
    });
    if (p.steps.length && p.steps[0].kind !== "ask") warn(`${at}: ขั้นแรกควรเป็น ask`);
    if (p.steps.length && p.steps[p.steps.length - 1].kind !== "calc") warn(`${at}: ขั้นสุดท้ายควรเป็น calc`);
  });
  tids.forEach((id) => { if (!probs.some((p) => p && p.type === id)) warn(`tutor type ${id}: ยังไม่มีโจทย์`); });
  forms.forEach((f, i) => {
    const at = `tutor formula[${i}] ${(f && f.id) || "?"}`;
    if (!f || !f.id || !f.name || !f.formula || !f.group) { err(`${at}: ต้องมี id group name formula`); return; }
    if (fids.has(f.id)) err(`${at}: id ซ้ำ`); fids.add(f.id);
    if (!f.fig) warn(`${at}: ไม่มีรูป`);
    if (f.type && tids.size && !tids.has(f.type)) err(`${at}: type "${f.type}" ไม่มีใน types`);
    ["formula", "fig", "why", "whyFig", "example", "trap"].forEach((k) => checkHtml(`${at} ${k}`, f[k]));
  });
  if (types.length || probs.length || forms.length)
    console.log(`ติวคณิต: ${types.length} แบบ, ${probs.length} โจทย์, ${forms.length} สูตร ${errors === before ? "ผ่าน" : `พบปัญหา ${errors - before} จุด`}`);
}

// ---------- ชุดทวน Flash card / Quiz (data/*-rev-*.js → window.REVIEW) ----------
for (const [sid, set] of Object.entries(REVIEW)) {
  const before = errors, b = BANK[sid], noteIds = new Set((NOTES[sid] || []).map((n) => n && n.id));
  if (!SUBJECTS.includes(sid)) err(`REVIEW.${sid}: ไม่ใช่วิชาที่เว็บรู้จัก`);
  const rid = new Set();
  for (const kind of ["flash", "quiz"]) {
    const list = Array.isArray(set && set[kind]) ? set[kind] : [];
    const want = kind === "flash" ? [3, 4] : [4, 4];
    const dist = [0, 0, 0, 0];
    list.forEach((x, i) => {
      const at = `review ${sid}/${kind}[${i}] ${(x && x.id) || "?"}`;
      if (!x || !x.id || !x.q || !Array.isArray(x.choices)) { err(`${at}: ต้องมี id q choices`); return; }
      if (rid.has(x.id)) err(`${at}: id ซ้ำ`); rid.add(x.id);
      if (x.choices.length < want[0] || x.choices.length > want[1]) err(`${at}: ${kind} ต้องมี ${want[0] === want[1] ? want[0] : want.join("–")} ตัวเลือก (มี ${x.choices.length})`);
      if (!(Number.isInteger(x.answer) && x.answer >= 1 && x.answer <= x.choices.length)) err(`${at}: answer อยู่นอกช่วง`); else dist[x.answer - 1]++;
      if (new Set(x.choices.map((c) => String(c).replace(/\s+/g, " ").trim())).size !== x.choices.length) err(`${at}: ตัวเลือกซ้ำกัน`);
      if (!x.why) err(`${at}: ไม่มี why`);
      if (b && x.topic && !b.questions.some((q) => q.topic === x.topic)) err(`${at}: topic "${x.topic}" ไม่มีในคลัง ${sid}`);
      if (x.note && !noteIds.has(x.note)) err(`${at}: note "${x.note}" ไม่มีใน NOTES.${sid}`);
      if (/[—→]/.test(JSON.stringify(x))) warn(`${at}: มีขีดยาวหรือลูกศร`);
      checkHtml(`${at} q`, x.q); checkHtml(`${at} why`, x.why);
      x.choices.forEach((c, k) => checkHtml(`${at} choice ${k + 1}`, c, { inChoice: true }));
    });
    if (list.length) console.log(`ชุดทวน ${sid}/${kind}: ${list.length} ข้อ, เฉลยข้อ 1–4 = ${dist.join("/")}`);
  }
  if (errors !== before) console.log(`ชุดทวน ${sid}: พบปัญหา ${errors - before} จุด`);
}

// ---------- ผลสอบจริง (data/scores.js) ----------
{
  const ctx = { window: {} }; vm.createContext(ctx);
  const f = path.join(dir, "scores.js");
  if (fs.existsSync(f)) {
    let bad = 0;
    try {
      vm.runInContext(fs.readFileSync(f, "utf8"), ctx);
      const S = ctx.window.SCORES, subs = ["thai", "math", "sci", "eng", "soc"];
      if (!Array.isArray(S)) { console.error("✗ scores.js: window.SCORES ต้องเป็น array"); bad++; }
      else S.forEach((e, i) => {
        const at = `scores[${i}] ${e && e.id}`;
        if (!e || !/^\d{4}-\d{2}-\d{2}$/.test(e.date)) { console.error(`✗ ${at}: date ต้องเป็น YYYY-MM-DD`); bad++; }
        for (const [sid, r] of Object.entries((e && e.results) || {})) {
          if (!subs.includes(sid)) { console.error(`✗ ${at}: ไม่รู้จักวิชา ${sid}`); bad++; }
          if (!(r.full > 0 && r.score >= 0 && r.score <= r.full)) { console.error(`✗ ${at}/${sid}: คะแนนต้องอยู่ระหว่าง 0 ถึงคะแนนเต็ม`); bad++; }
        }
        for (const [sid, list] of Object.entries((e && e.weak) || {})) (list || []).forEach((w) => (w.topics || []).forEach((t) => {
          const b = BANK[sid];
          if (b && !b.questions.some((q) => q.topic === t)) { console.error(`✗ ${at}/weak/${sid}: topic "${t}" ไม่มีในคลังข้อสอบ`); bad++; }
        }));
      });
    } catch (e) { console.error(`✗ scores.js: โหลดไม่ได้ — ${e.message}`); bad++; }
    console.log(bad ? `scores.js: พบปัญหา ${bad} จุด` : "scores.js: ผ่าน");
    errors += bad;
  }
}

process.exit(errors ? 1 : 0);
