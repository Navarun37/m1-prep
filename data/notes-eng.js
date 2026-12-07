// สรุปเนื้อหาภาษาอังกฤษ (อินโฟกราฟิกแบบ HTML อ่านได้ทั้งมือถือและคอม)
window.NOTES = window.NOTES || {};
window.NOTES.eng = [
  {
    id: "tenses", title: "Tenses ที่ออกสอบบ่อย",
    topics: ["Grammar and Structure", "Cloze Test"],
    html: `
<div class="sheet-groups">
  <div class="grp"><h4>อดีต (Past)</h4><p class="mnemonic">yesterday · last week · ago · in 2020</p></div>
  <div class="grp"><h4>ปัจจุบัน (Present)</h4><p class="mnemonic">every day · usually · always · now</p></div>
  <div class="grp"><h4>อนาคต (Future)</h4><p class="mnemonic">tomorrow · next month · soon</p></div>
</div>
<div class="table-wrap"><table>
  <thead><tr><th>Tense</th><th>โครงสร้าง</th><th>ใช้เมื่อ</th><th>ตัวอย่าง</th></tr></thead>
  <tbody>
    <tr><th>Present Simple</th><td>V1 (he/she/it เติม s, es)</td><td>นิสัย ความจริง ทำประจำ</td><td>She <b>plays</b> tennis every day.</td></tr>
    <tr><th>Present Continuous</th><td>is/am/are + V-ing</td><td>กำลังทำอยู่ตอนนี้</td><td>Look! It <b>is raining</b>.</td></tr>
    <tr><th>Past Simple</th><td>V2</td><td>จบแล้วในอดีต</td><td>I <b>visited</b> Chiang Mai last year.</td></tr>
    <tr><th>Past Continuous</th><td>was/were + V-ing</td><td>กำลังทำอยู่ในอดีต</td><td>I <b>was sleeping</b> when you called.</td></tr>
    <tr><th>Present Perfect</th><td>have/has + V3</td><td>ทำมาจนถึงตอนนี้ / ประสบการณ์</td><td>I <b>have lived</b> here <b>since</b> 2020.</td></tr>
    <tr><th>Future Simple</th><td>will + V1</td><td>จะทำในอนาคต</td><td>I <b>will call</b> you tomorrow.</td></tr>
  </tbody>
</table></div>
<div class="split">
  <div><h4>since</h4><p>+ จุดเริ่มต้น</p><p class="ex">since 2020, since Monday</p></div>
  <div><h4>for</h4><p>+ ระยะเวลา</p><p class="ex">for 3 years, for two hours</p></div>
</div>
<p class="tip">ดู<b>คำบอกเวลา</b>ในประโยคก่อนเสมอ แล้วดู<b>ประธาน</b>ว่าเป็นเอกพจน์ (เติม s) หรือพหูพจน์</p>`
  },
  {
    id: "compare", title: "ขั้นกว่า ขั้นสุด (Comparative / Superlative)",
    topics: ["Grammar and Structure"],
    html: `
<div class="table-wrap"><table>
  <thead><tr><th>คำคุณศัพท์</th><th>ขั้นกว่า (+ than)</th><th>ขั้นสุด (the …)</th></tr></thead>
  <tbody>
    <tr><th>1 พยางค์ → -er / -est</th><td>tall → taller</td><td>the tallest</td></tr>
    <tr><th>ลงท้าย e → -r / -st</th><td>nice → nicer</td><td>the nicest</td></tr>
    <tr><th>1 พยางค์ ลงท้าย สระเดี่ยว + พยัญชนะเดี่ยว → ซ้ำตัวท้าย</th><td>big → bigger</td><td>the biggest</td></tr>
    <tr><th>พยัญชนะ + y → -ier / -iest</th><td>heavy → heavier</td><td>the heaviest</td></tr>
    <tr><th>2 พยางค์ขึ้นไป (ที่ไม่ได้ลงท้าย -y) → more / most</th><td>more beautiful</td><td>the most beautiful</td></tr>
  </tbody>
</table></div>
<h4>คำพิเศษ (ต้องจำ)</h4>
<div class="chips"><span>good → better → best</span><span>bad → worse → worst</span><span>many/much → more → most</span><span>little → less → least</span><span>far → farther → farthest</span></div>
<div class="split">
  <div><h4>เท่ากัน</h4><p>as + adj + as</p><p class="ex">Ben is as tall as Tom.</p></div>
  <div><h4>เทียบ 3 สิ่งขึ้นไป</h4><p>the + ขั้นสุด + in/of</p><p class="ex">the tallest in the class</p></div>
</div>
<div class="chips wrong-right"><span><s>more heavier</s> → heavier</span><span><s>the most tallest</s> → the tallest</span></div>
<p class="tip">เห็น <b>than</b> → ขั้นกว่า / เห็น <b>the</b> + in/of → ขั้นสุด / ห้ามใช้ more กับ -er ซ้อนกัน</p>`
  },
  {
    id: "prep", title: "Prepositions: in / on / at",
    topics: ["Grammar and Structure", "Cloze Test"],
    html: `
<div class="table-wrap"><table>
  <thead><tr><th></th><th>เวลา</th><th>สถานที่</th></tr></thead>
  <tbody>
    <tr><th>in (กว้างสุด)</th><td>เดือน ปี ฤดู ช่วงของวัน: in May, in 2026, in summer, in the morning</td><td>เมือง ประเทศ ในพื้นที่ปิด: in Bangkok, in the box, in the room</td></tr>
    <tr><th>on (กลาง)</th><td>วัน วันที่: on Monday, on 13 April, on my birthday</td><td>บนพื้นผิว ถนน: on the table, on the wall, on Silom Road</td></tr>
    <tr><th>at (จุดเล็ก)</th><td>เวลาเป๊ะ ๆ: at 7 o'clock, at noon, at night</td><td>จุด ที่อยู่เลขที่: at the door, at school, at 25 Silom Road</td></tr>
  </tbody>
</table></div>
<p class="tip">จุดหลอก: <b>in</b> the morning แต่ <b>on</b> the morning <b>of 13 April</b> (เพราะระบุวันแล้ว) / <b>at</b> night แต่ <b>in</b> the evening</p>
<h4>บุพบทบอกตำแหน่งอื่น ๆ</h4>
<div class="chips"><span>under ใต้</span><span>between A and B ระหว่าง</span><span>next to ข้าง ๆ</span><span>behind ข้างหลัง</span><span>in front of ข้างหน้า</span><span>opposite ตรงข้าม</span></div>
<h4>คำที่มักมากับบุพบท</h4>
<div class="chips"><span>afraid of</span><span>good at</span><span>interested in</span><span>full of</span><span>listen to</span><span>wait for</span></div>`
  },
  {
    id: "ger-inf", title: "Gerund (V-ing) vs Infinitive (to V1)",
    topics: ["Grammar and Structure"],
    html: `
<div class="split">
  <div><h4>ตามด้วย V-ing</h4><ul>
    <li>enjoy, finish, mind, avoid</li>
    <li>practise, keep, miss, stop (= เลิกทำ)</li>
    <li>หลังบุพบท: good at <b>swimming</b>, interested in <b>reading</b></li>
  </ul><p class="ex">I enjoy reading. / She finished doing her homework.</p><p class="ex">ระวัง: stop smoking = เลิกสูบ แต่ stop to smoke = หยุด(สิ่งที่ทำอยู่)เพื่อไปสูบ</p></div>
  <div><h4>ตามด้วย to V1</h4><ul>
    <li>want, need, hope, plan</li>
    <li>decide, promise, agree, learn</li>
    <li>would like to …</li>
  </ul><p class="ex">He decided to quit. / I hope to see you soon.</p></div>
</div>
<h4>ใช้ได้ทั้งสองแบบ (ความหมายเหมือนกัน)</h4>
<div class="chips"><span>like</span><span>love</span><span>hate</span><span>start</span><span>begin</span></div>
<h4>ตามด้วย V1 ไม่มี to</h4>
<div class="chips"><span>can / will / must / should + V1</span><span>let / make + คน + V1</span></div>
<p class="tip">จำง่าย: <b>enjoy / finish / mind</b> → V-ing (สิ่งที่ทำอยู่) / <b>want / decide / hope</b> → to V1 (สิ่งที่อยากทำในอนาคต)</p>`
  },
  {
    id: "struct", title: "Passive · If-clause · Relative pronouns",
    topics: ["Grammar and Structure"],
    html: `
<h4>Passive Voice = ประธานถูกกระทำ</h4>
<p>โครงสร้าง: <b>be + V3</b> (by …)</p>
<div class="chips"><span>is/am/are + V3 (ปัจจุบัน)</span><span>was/were + V3 (อดีต)</span><span>will be + V3 (อนาคต)</span></div>
<p class="ex">The temple was built 200 years ago. / English is spoken in many countries.</p>
<h4>If-clause แบบที่ 1 (เป็นไปได้จริง)</h4>
<ol class="steps">
  <li><b>If + Present Simple, … will + V1</b></li>
  <li>ห้ามใส่ will ในส่วน If: <span class="ex">If it rains, we will stay home.</span></li>
</ol>
<h4>Relative pronouns</h4>
<dl class="defs">
  <dt>who</dt><dd>แทนคน (ประธาน) — the boy <b>who</b> lives next door</dd>
  <dt>which</dt><dd>แทนสัตว์ สิ่งของ — the book <b>which</b> I bought</dd>
  <dt>that</dt><dd>แทนได้ทั้งคนและสิ่งของ — the girl <b>that</b> sings well</dd>
  <dt>whose</dt><dd>ความเป็นเจ้าของ + คำนาม — a friend <b>whose</b> father is a chef</dd>
  <dt>where</dt><dd>แทนสถานที่ — the town <b>where</b> I was born</dd>
</dl>
<p class="tip">หลังช่องว่างเป็น<b>คำนาม</b> (father, car, name) → มักตอบ <b>whose</b></p>`
  },
  {
    id: "expr", title: "สำนวนบทสนทนาและการตอบ",
    topics: ["Expression (บทสนทนา)"],
    html: `
<div class="table-wrap"><table>
  <thead><tr><th>สถานการณ์</th><th>อีกฝ่ายพูดว่า</th><th>เราตอบว่า</th></tr></thead>
  <tbody>
    <tr><th>ขอบคุณ</th><td>Thank you so much.</td><td>You're welcome. / No problem. / Don't mention it.</td></tr>
    <tr><th>ขอโทษ</th><td>I'm sorry I'm late.</td><td>Never mind. / That's all right. / It's OK.</td></tr>
    <tr><th>เชิญรับประทาน</th><td>(เจ้าบ้านพูด)</td><td>Help yourself. = เชิญตามสบาย</td></tr>
    <tr><th>เห็นด้วยมาก</th><td>This test was so hard!</td><td>You can say that again. / I agree.</td></tr>
    <tr><th>อวยพร</th><td>Have a nice weekend!</td><td>Thanks. Same to you. / You too.</td></tr>
    <tr><th>ยินดีด้วย</th><td>I passed the exam!</td><td>Congratulations! / Well done!</td></tr>
    <tr><th>ก่อนสอบ/แข่ง</th><td>I have a race tomorrow.</td><td>Good luck!</td></tr>
    <tr><th>ข่าวร้าย</th><td>I lost my cat.</td><td>I'm sorry to hear that. / That's too bad.</td></tr>
  </tbody>
</table></div>
<div class="split">
  <div><h4>เสนอ / ขอ</h4><p class="ex">Would you like some tea?</p><p>Yes, please. / No, thank you.</p></div>
  <div><h4>ยื่นของ</h4><p class="ex">Can I borrow your pen?</p><p>Sure. Here you are.</p></div>
</div>
<p class="tip">อ่าน<b>ประโยคหลังช่องว่าง</b>ด้วยเสมอ มักเป็นเบาะแสว่าผู้พูดเห็นด้วย ปฏิเสธ หรือให้อภัย</p>`
  },
  {
    id: "vocab", title: "เทคนิคคำศัพท์",
    topics: ["Vocabulary", "Cloze Test"],
    html: `
<h4>คำเหมือน (Synonyms)</h4>
<div class="chips"><span>scared = frightened = afraid</span><span>big = large = huge</span><span>happy = glad = pleased</span><span>worried = nervous = anxious</span></div>
<h4>คำตรงข้าม (Opposites)</h4>
<div class="chips"><span>generous ↔ selfish / stingy</span><span>polite ↔ rude</span><span>brave ↔ cowardly</span><span>cheap ↔ expensive</span><span>narrow ↔ wide</span></div>
<h4>คำหลายความหมาย</h4>
<dl class="defs">
  <dt>light</dt><dd>ไฟ / เบา / สีอ่อน / จุดไฟ</dd>
  <dt>bank</dt><dd>ธนาคาร / ริมฝั่งแม่น้ำ</dd>
  <dt>watch</dt><dd>นาฬิกาข้อมือ / ดู</dd>
  <dt>fine</dt><dd>สบายดี / ค่าปรับ</dd>
</dl>
<h4>อาชีพที่ออกบ่อย</h4>
<div class="chips"><span>dentist หมอฟัน</span><span>vet สัตวแพทย์</span><span>pharmacist เภสัชกร</span><span>architect สถาปนิก</span><span>mechanic ช่างซ่อมรถ</span></div>
<p class="tip">ไม่รู้ศัพท์ อย่าเพิ่งตกใจ! หา<b>คำใบ้ในประโยค</b> เช่น “to protect your head” → helmet แล้วตัดตัวเลือกที่ไม่เข้ากับบริบท</p>`
  },
  {
    id: "reading", title: "กลยุทธ์อ่าน: Skim, Scan, Reference",
    topics: ["Reading Comprehension", "Advertisement and Graph"],
    html: `
<ol class="steps">
  <li><b>อ่านคำถามก่อน</b> จะได้รู้ว่าต้องหาอะไร</li>
  <li><b>Skim</b> = อ่านเร็วทั้งเรื่องเพื่อจับใจความหลัก (main idea / title / purpose)</li>
  <li><b>Scan</b> = กวาดตาหาคำสำคัญ ตัวเลข ชื่อ เพื่อตอบคำถามรายละเอียด</li>
  <li>ตัดตัวเลือกที่<b>ไม่มีในบทอ่าน</b> หรือ<b>ขัดกับบทอ่าน</b></li>
</ol>
<div class="table-wrap"><table>
  <thead><tr><th>คำถามแบบ</th><th>คำในโจทย์</th><th>วิธีหาคำตอบ</th></tr></thead>
  <tbody>
    <tr><th>ใจความหลัก</th><td>main idea, best title, purpose</td><td>คำตอบต้องครอบคลุมทั้งเรื่อง ไม่แคบไม่กว้างเกิน</td></tr>
    <tr><th>รายละเอียด</th><td>who, what, when, how long</td><td>scan หาคำสำคัญแล้วอ่านประโยครอบ ๆ</td></tr>
    <tr><th>อนุมาน</th><td>infer, most likely, probably</td><td>ไม่ได้เขียนตรง ๆ แต่สรุปได้จากข้อมูล</td></tr>
    <tr><th>ศัพท์ในบริบท</th><td>closest in meaning</td><td>ดูสถานการณ์รอบคำ แล้วลองแทนคำตอบ</td></tr>
    <tr><th>คำอ้างอิง</th><td>it / they / them refers to</td><td>ย้อนดูคำนามข้างหน้า แล้วแทนค่าให้ได้ความ</td></tr>
  </tbody>
</table></div>
<div class="split">
  <div><h4>โฆษณา</h4><ul><li>หัวข้อ = ขายอะไร</li><li>ใคร (for kids aged …) ราคา เวลา</li><li>FREE = แถมฟรี ไม่ได้ขาย</li></ul></div>
  <div><h4>กราฟ / ตาราง</h4><ul><li>อ่านชื่อกราฟและหน่วยก่อน</li><li>twice = 2 เท่า, half = ครึ่ง</li><li>the most / the least = มากที่สุด / น้อยที่สุด</li></ul></div>
</div>
<p class="tip">ระวังตัวเลขหลอก! ตัวเลขในตัวเลือกอาจมีในบทอ่านจริง แต่เป็น<b>ข้อมูลคนละเรื่อง</b> (เช่น 100 ฟอง ≠ 100 วัน)</p>`
  }
];
