// ซิงก์คะแนนข้ามเครื่องด้วย Firebase (ล็อกอิน Google + Firestore)
// หลักการ: เครื่องนี้ยังบันทึกลง localStorage ก่อนเสมอ (ใช้ได้แม้ไม่มีเน็ต / ไม่ล็อกอิน)
// แล้วไฟล์นี้คอยเทียบกับคลาวด์ ส่งของใหม่ขึ้นไป และดึงของจากเครื่องอื่นลงมา
//
// โครงข้อมูลบนคลาวด์ (กฎ Firestore ให้เจ้าของบัญชีอ่าน/เขียนได้คนเดียว):
//   users/{uid}/attempts/{t}_{subject}  ชุดที่ทำเสร็จ 1 ชุด = 1 เอกสาร (ไม่ลบ)
//   users/{uid}/scores/{id}             ผลสอบจริงที่กรอกเอง (ลบได้)
//   users/{uid}/state/main              { stats, quest, profile } สถิติรายข้อ ด่านบนแผนที่/รางวัล และตัวละคร
//                                       (วิชาที่เปิดล่าสุดไม่ซิงก์ เป็นของแต่ละเครื่อง)
const SDK = "https://www.gstatic.com/firebasejs/12.0.0/";
const KEY = "m1prep:v1";
const SKEY = "m1prep:scores:v1";
const MKEY = "m1prep:sync:v1"; // { uid, known: [id ที่คลาวด์ยืนยันแล้ว], pushed: [id ที่เครื่องนี้ส่งขึ้นไปแต่ยังไม่ยืนยัน] }

const box = document.getElementById("account");
const api = window.M1PREP;
const cfg = window.FIREBASE_CONFIG;

const isObj = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const hKey = (h) => `${Math.round(h.t)}_${h.subject}`;
// เทียบแบบเรียงชื่อคีย์ก่อน (Firestore อาจคืนลำดับคีย์ต่างจากที่ส่งไป)
const canon = (x) => JSON.stringify(x, (k, v) => (isObj(v) ? Object.fromEntries(Object.keys(v).sort().map((kk) => [kk, v[kk]])) : v));
const same = (a, b) => canon(a) === canon(b);
const hasKey = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

let fb = null;       // ฟังก์ชันจาก SDK
let auth = null, db = null;
let user = null;
let unsub = [];
let cloud = null;    // { attempts: Map, scores: Map, confirmed: Set, state: {} , got: Set }
let status = "idle"; // idle | loading | syncing | synced | offline | error
let errText = "";
let stopped = false; // หยุดส่งข้อมูลเมื่อคลาวด์ปฏิเสธ (เช่น ยังไม่ได้ตั้งกฎ) กันข้อมูลวนหาย

// ---------- หน้าตาปุ่มบัญชี ----------
const LABEL = {
  loading: "กำลังเชื่อมต่อ",
  syncing: "กำลังซิงก์",
  synced: "ซิงก์แล้ว",
  offline: "ออฟไลน์ จะซิงก์เมื่อมีเน็ต",
  error: "ซิงก์ไม่ได้"
};
function render() {
  if (!box) return;
  if (!user) {
    box.innerHTML = `<button type="button" class="acct-btn" data-sync="in" aria-label="ล็อกอิน Google เพื่อซิงก์คะแนน"><span class="acct-long">ล็อกอินเพื่อ</span>ซิงก์คะแนน</button>
      ${errText ? `<p class="acct-err" role="alert">${esc(errText)}</p>` : ""}`;
    return;
  }
  const name = (user.displayName || user.email || "บัญชี Google").split(" ")[0];
  const label = LABEL[status] || "";
  box.innerHTML = `<details class="acct">
      <summary><span class="acct-dot ${status}" aria-hidden="true"></span><span class="acct-status">${esc(label)}</span></summary>
      <div class="acct-panel">
        <p>ล็อกอินเป็น <b>${esc(name)}</b><br><small>${esc(user.email || "")}</small></p>
        <p class="acct-note">เครื่องไหนที่ล็อกอินบัญชีนี้ จะเห็นคะแนนชุดเดียวกัน</p>
        ${errText ? `<p class="acct-err" role="alert">${esc(errText)}</p>` : ""}
        <button type="button" class="btn ghost" data-sync="out">ออกจากระบบ</button>
      </div>
    </details>`;
}
function setStatus(s, err) {
  status = s;
  if (err !== undefined) errText = err;
  render();
}

box && box.addEventListener("click", async (ev) => {
  const el = ev.target.closest("[data-sync]");
  if (!el) return;
  if (el.dataset.sync === "in") signIn();
  else if (el.dataset.sync === "out") {
    if (!confirm("ออกจากระบบไหม คะแนนในเครื่องนี้ยังอยู่ แต่จะไม่ซิงก์จนกว่าจะล็อกอินใหม่")) return;
    try { await fb.signOut(auth); } catch (e) { console.error(e); }
  }
});

function friendly(e) {
  const code = (e && e.code) || "";
  if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") return "";
  if (code === "auth/popup-blocked") return "เบราว์เซอร์บล็อกหน้าต่างล็อกอิน กดปุ่มอีกครั้ง หรืออนุญาตป๊อปอัปให้เว็บนี้";
  if (code === "auth/unauthorized-domain") return "เว็บนี้ยังไม่ได้รับอนุญาตใน Firebase (Authorized domains)";
  if (code === "auth/network-request-failed") return "ไม่มีอินเทอร์เน็ต ลองใหม่เมื่อเชื่อมต่อได้";
  if (code === "auth/operation-not-supported-in-this-environment" || code === "auth/web-storage-unsupported")
    return "เบราว์เซอร์นี้ล็อกอินไม่ได้ ลองเปิดเว็บใน Chrome หรือ Safari";
  if (code === "permission-denied") return "คลาวด์ไม่ยอมให้บันทึก (ตรวจกฎ Firestore) คะแนนยังอยู่ในเครื่องนี้";
  return "ล็อกอินไม่สำเร็จ ลองใหม่อีกครั้ง ถ้าเปิดจากแอปแชต (LINE ฯลฯ) ให้เปิดใน Chrome หรือ Safari แทน";
}

async function signIn() {
  if (!fb) return;
  errText = "";
  try {
    const provider = new fb.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    await fb.signInWithPopup(auth, provider);
  } catch (e) {
    console.error(e);
    setStatus(status, friendly(e));
  }
}

// ---------- รวมข้อมูล ----------
function readStore() {
  const o = api.read(KEY);
  return isObj(o) ? o : {};
}
function readScores() {
  const a = api.read(SKEY);
  return Array.isArray(a) ? a.filter((r) => isObj(r) && typeof r.id === "string") : [];
}
function readMeta() {
  const m = api.read(MKEY);
  return isObj(m) ? m : {};
}
const validAttempt = (h) => isObj(h) && typeof h.subject === "string" && Number.isFinite(h.t) &&
  Number.isFinite(h.score) && Number.isFinite(h.total);
// answered = จำนวนข้อที่ตอบจริง (จำลองสอบส่งก่อนครบ) ชุดเก่าไม่มีฟิลด์นี้
const cleanAttempt = (h) => ({ t: Math.round(h.t), subject: h.subject, label: String(h.label || ""), score: h.score, total: h.total, secs: +h.secs || 0,
  ...(Number.isFinite(h.answered) ? { answered: h.answered } : {}) });
const HISTORY_MAX = 5000; // ต้องตรงกับ app.js (XP/LV คิดจากประวัติ ห้ามตัดจนเลเวลลด)
const cleanScore = (r) => ({ id: r.id, date: String(r.date), name: String(r.name || "สอบเอง").slice(0, 60), subject: String(r.subject), score: +r.score, full: +r.full,
  ...(typeof r.school === "string" && /^[a-z]{1,20}$/.test(r.school) ? { school: r.school } : {}) });

// สถิติรายข้อ: เอาของเครื่องที่ตอบข้อนั้นมากครั้งกว่า (ข้อมูลใหม่กว่า)
// ถ้าเท่ากันต้องตัดสินแบบเดียวกันทุกเครื่อง ไม่อย่างนั้นสองเครื่องจะเขียนทับกันไปมา
const rank = (v) => v.seen * 1e6 + v.correct * 2 + (v.last ? 1 : 0);
function mergeStats(a, b) {
  const out = {};
  for (const src of [a, b]) {
    if (!isObj(src)) continue;
    for (const [id, s] of Object.entries(src)) {
      if (!isObj(s) || id === "__proto__") continue;
      const v = { seen: +s.seen || 0, correct: +s.correct || 0, last: !!s.last };
      if (!out[id] || rank(v) > rank(out[id])) out[id] = v;
    }
  }
  return out;
}

// ด่านบนแผนที่ / รางวัล: quest = { map: { [id]: {v, t} }, rewards: { [id]: {v, t} } }
// รวมทีละรายการ เอาที่กดล่าสุด (t มากกว่า) ถ้า t เท่ากันตัดสินด้วยค่าที่เรียงแล้ว ให้ทุกเครื่องได้ผลเดียวกัน
const QUEST_KINDS = ["map", "rewards"];
const newer = (a, b) => (a.t !== b.t ? a.t > b.t : canon(a) > canon(b));
function cleanTimed(m) {
  const out = {};
  if (!isObj(m)) return out;
  for (const [id, r] of Object.entries(m)) {
    if (id === "__proto__" || !isObj(r) || !Number.isFinite(+r.t)) continue;
    out[id] = { v: !!r.v, t: +r.t };
  }
  return out;
}
function cleanQuest(q) {
  const out = {};
  if (!isObj(q)) return out;
  for (const k of QUEST_KINDS) {
    const m = cleanTimed(q[k]);
    if (Object.keys(m).length) out[k] = m;
  }
  return out;
}
function mergeQuest(a, b) {
  const qa = cleanQuest(a), qb = cleanQuest(b), out = {};
  for (const k of QUEST_KINDS) {
    const m = { ...(qa[k] || {}) };
    for (const [id, r] of Object.entries(qb[k] || {})) if (!m[id] || newer(r, m[id])) m[id] = r;
    if (Object.keys(m).length) out[k] = m;
  }
  return out;
}
// ผู้เล่น: { name, t } ทั้งก้อน เอาที่บันทึกล่าสุด (ไม่มีรูปถ่าย ไม่ซิงก์ฟิลด์อื่น)
function cleanProfile(p) {
  if (!isObj(p)) return null;
  return { name: Array.from(String(p.name == null ? "" : p.name)).slice(0, 20).join(""), t: Number.isFinite(+p.t) ? +p.t : 0 };
}
function mergeProfile(a, b) {
  const pa = cleanProfile(a), pb = cleanProfile(b);
  if (!pa || !pb) return pa || pb;
  return newer(pb, pa) ? pb : pa;
}

let timer = 0;
const soon = () => { clearTimeout(timer); timer = setTimeout(reconcile, 800); };

function reconcile() {
  if (!user || !cloud || cloud.got.size < 3) return;
  const uid = user.uid;
  const meta = readMeta();
  const firstMerge = meta.uid !== uid;
  const known = new Set(firstMerge ? [] : (Array.isArray(meta.known) ? meta.known : []));
  // ส่งขึ้นไปแล้วแต่คลาวด์ยังไม่ยืนยัน (เช่น ออฟไลน์) ถ้าลบในเครื่องตอนนี้ ต้องลบบนคลาวด์ด้วย ไม่ใช่ดึงกลับมา
  const pushed = new Set(firstMerge ? [] : (Array.isArray(meta.pushed) ? meta.pushed : []));
  const writes = [];

  // 1) ชุดที่ทำเสร็จ: รวมทั้งสองฝั่ง (ไม่มีการลบ)
  const store = readStore();
  const localH = Array.isArray(store.history) ? store.history.filter(validAttempt) : [];
  const allH = new Map(cloud.attempts);
  for (const h of localH) {
    const k = hKey(h);
    if (!cloud.attempts.has(k)) writes.push(["set", ["attempts", k], cleanAttempt(h)]);
    if (!allH.has(k)) allH.set(k, cleanAttempt(h));
  }
  const history = [...allH.values()].sort((x, y) => x.t - y.t).slice(-HISTORY_MAX);

  // 2) สถิติรายข้อ + ข้อที่ผิดล่าสุด
  const stats = mergeStats(store.stats, cloud.state.stats);
  const localWrong = Array.isArray(store.wrong) ? store.wrong : [];
  const wrong = [...new Set([...localWrong, ...Object.keys(stats)])].filter((id) => stats[id] && stats[id].last === false);
  const statePatch = {};
  if (!same(stats, mergeStats({}, cloud.state.stats))) statePatch.stats = stats;

  // 2.5) ด่านบนแผนที่ / รางวัล / ตัวละคร (เขียนเฉพาะเมื่อของที่รวมแล้วต่างจากบนคลาวด์ กันเขียนวนไปมา)
  const quest = mergeQuest(store.quest, cloud.state.quest);
  // เทียบกับของดิบบนคลาวด์ ถ้ามีฟิลด์เกิน (เช่น profile.avatar จากเวอร์ชันทดลอง) จะเขียนทับให้สะอาดหนึ่งครั้ง
  if (!same(quest, cloud.state.quest)) statePatch.quest = quest;
  const profile = mergeProfile(store.profile, cloud.state.profile);
  if (profile && !same(profile, cloud.state.profile)) statePatch.profile = profile;
  if (Object.keys(statePatch).length) writes.push(["state", statePatch]);

  // 3) ผลสอบจริง: มีการลบ จึงจำว่า id ไหนคลาวด์เคยยืนยันแล้ว
  const localS = readScores();
  const localIds = new Set(localS.map((r) => r.id));
  const scores = [];
  for (const r of localS) {
    if (cloud.scores.has(r.id)) scores.push(cloud.scores.get(r.id));
    else if (known.has(r.id)) { /* เครื่องอื่นลบไปแล้ว */ }
    else { scores.push(r); pushed.add(r.id); writes.push(["set", ["scores", r.id], cleanScore(r)]); }
  }
  for (const [id, r] of cloud.scores) {
    if (localIds.has(id)) continue;
    if (known.has(id) || pushed.has(id)) writes.push(["del", ["scores", id]]); // เครื่องนี้ลบ
    else scores.push(r);                                     // เครื่องอื่นเพิ่ม
  }
  const deleted = new Set(writes.filter((w) => w[0] === "del").map((w) => w[1][1]));
  const finalScores = scores.filter((r) => !deleted.has(r.id));

  // เขียนกลับลงเครื่อง (ไม่ปลุกการซิงก์ซ้ำ) แล้ววาดหน้าใหม่ถ้าข้อมูลเปลี่ยน
  const nextStore = { ...store, history, stats, wrong };
  if (hasKey(store, "quest") || Object.keys(quest).length) nextStore.quest = quest;
  if (profile) nextStore.profile = profile;
  let changed = false;
  if (!same(nextStore, store)) { api.write(KEY, nextStore, true); changed = true; }
  if (!same(finalScores, localS)) { api.write(SKEY, finalScores, true); changed = true; }
  const nextKnown = [...cloud.confirmed].filter((id) => !deleted.has(id));
  const nextPushed = [...pushed].filter((id) => !deleted.has(id) && !cloud.confirmed.has(id) && finalScores.some((r) => r.id === id));
  api.write(MKEY, { uid, known: nextKnown, pushed: nextPushed }, true);
  if (changed) api.rerender();

  if (!stopped) push(writes);
}

function push(writes) {
  if (!writes.length) return;
  const base = ["users", user.uid];
  setStatus(navigator.onLine === false ? "offline" : "syncing");
  for (const w of writes) {
    let p;
    if (w[0] === "set") p = fb.setDoc(fb.doc(db, ...base, ...w[1]), w[2]);
    else if (w[0] === "del") p = fb.deleteDoc(fb.doc(db, ...base, ...w[1]));
    // mergeFields: ฟิลด์ที่ส่งไปจะถูกแทนทั้งก้อน (ไม่ผสมลึก) ฟิลด์เก่าที่ค้างอยู่ เช่น profile.avatar จะหายไป
    // ส่วนฟิลด์ที่ไม่ได้ส่ง (เช่น stats ตอนแก้แค่ชื่อ) ยังอยู่เหมือนเดิม
    else p = fb.setDoc(fb.doc(db, ...base, "state", "main"), { ...w[1], updatedAt: fb.serverTimestamp() }, { mergeFields: [...Object.keys(w[1]), "updatedAt"] });
    p.catch(onWriteError);
  }
}
function onWriteError(e) {
  console.error(e);
  if (e && e.code === "permission-denied") stopped = true;
  setStatus("error", friendly(e));
}

// ---------- ฟังข้อมูลจากคลาวด์ ----------
function listen(uid) {
  unsub.forEach((f) => f()); unsub = [];
  cloud = { attempts: new Map(), scores: new Map(), confirmed: new Set(), state: {}, got: new Set(), pending: {} };
  const col = (name) => fb.collection(db, "users", uid, name);
  const opts = { includeMetadataChanges: true };
  const onErr = (e) => { console.error(e); setStatus("error", friendly(e)); };
  const after = (name, snap) => {
    cloud.got.add(name);
    cloud.pending[name] = snap.metadata.hasPendingWrites;
    const busy = Object.values(cloud.pending).some(Boolean);
    if (status !== "error") setStatus(busy ? (navigator.onLine === false ? "offline" : "syncing") : (snap.metadata.fromCache && navigator.onLine === false ? "offline" : "synced"));
    soon();
  };
  unsub.push(fb.onSnapshot(col("attempts"), opts, (snap) => {
    cloud.attempts = new Map();
    snap.forEach((d) => { const h = d.data(); if (validAttempt(h)) cloud.attempts.set(d.id, cleanAttempt(h)); });
    after("attempts", snap);
  }, onErr));
  unsub.push(fb.onSnapshot(col("scores"), opts, (snap) => {
    cloud.scores = new Map(); cloud.confirmed = new Set();
    snap.forEach((d) => {
      const r = d.data();
      if (!isObj(r)) return;
      cloud.scores.set(d.id, cleanScore({ ...r, id: d.id }));
      if (!d.metadata.hasPendingWrites) cloud.confirmed.add(d.id);
    });
    after("scores", snap);
  }, onErr));
  unsub.push(fb.onSnapshot(fb.doc(db, "users", uid, "state", "main"), opts, (snap) => {
    const s = snap.exists() ? snap.data() : {};
    cloud.state = { stats: isObj(s.stats) ? s.stats : {}, quest: isObj(s.quest) ? s.quest : {}, profile: isObj(s.profile) ? s.profile : null };
    after("state", snap);
  }, onErr));
}

// ---------- เริ่มทำงาน ----------
async function start() {
  if (!box || !api || !cfg) return;
  setStatus("loading");
  try {
    const [appMod, authMod, fsMod] = await Promise.all([
      import(SDK + "firebase-app.js"),
      import(SDK + "firebase-auth.js"),
      import(SDK + "firebase-firestore.js")
    ]);
    fb = { ...authMod, ...fsMod };
    const fapp = appMod.initializeApp(cfg);
    auth = authMod.getAuth(fapp);
    auth.languageCode = "th";
    try {
      db = fsMod.initializeFirestore(fapp, {
        localCache: fsMod.persistentLocalCache({ tabManager: fsMod.persistentMultipleTabManager() })
      });
    } catch (e) {
      console.warn("ใช้แคชออฟไลน์ไม่ได้ ใช้หน่วยความจำแทน", e);
      db = fsMod.getFirestore(fapp);
    }
  } catch (e) {
    // โหลด SDK ไม่ได้ (ไม่มีเน็ต / ถูกบล็อก) เว็บยังใช้งานได้ตามปกติ แค่ไม่ซิงก์
    console.warn("โหลด Firebase ไม่ได้", e);
    if (box) box.innerHTML = "";
    return;
  }
  fb.onAuthStateChanged(auth, (u) => {
    user = u;
    stopped = false;
    if (!u) {
      unsub.forEach((f) => f()); unsub = []; cloud = null;
      const meta = readMeta();
      if (meta.uid) api.write(MKEY, null, true); // ล็อกอินครั้งหน้าจะรวมข้อมูลใหม่อีกรอบ
      setStatus("idle");
      return;
    }
    setStatus("loading", "");
    listen(u.uid);
  });
  window.addEventListener("m1prep:local-change", soon);
  window.addEventListener("online", () => { if (user && status === "offline") setStatus("syncing"); });
  window.addEventListener("offline", () => { if (user) setStatus("offline"); });
}

start();
