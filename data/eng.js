// คลังข้อสอบวิชาภาษาอังกฤษ (แนวข้อสอบเข้า ม.1) — โจทย์ บทอ่าน โฆษณา และบทสนทนาแต่งขึ้นใหม่ทั้งหมด
// answer = ลำดับตัวเลือกที่ถูก (เริ่มนับที่ 1)
window.BANK = window.BANK || {};
(function () {
  // บทอ่านที่ใช้ร่วมกันหลายข้อ (แต่ละข้อแสดงบทอ่านเต็ม ทำแยกข้อได้)
  const SONGKRAN = "<p>Last April, my family travelled to Chiang Mai for the Songkran Festival. We arrived (1) ______ the morning of 13 April. The streets were already full of people (2) ______ water at one another. At first, my little brother was afraid of getting wet, (3) ______ soon he was laughing and playing with the other children. In the evening, we visited an old temple and poured scented water on the Buddha images to show (4) ______ for them. It was the most wonderful holiday I have ever had.</p>";

  const TURTLES = "<p>Sea turtles have lived on Earth for more than 100 million years. Every year, female turtles swim back to the beach where they were born to lay their eggs. Each mother digs a hole in the sand, lays about 100 eggs, and then returns to the sea. After about two months, the baby turtles hatch and hurry to the water. Sadly, only about one in a thousand of them will grow up to be an adult. Many are eaten by birds, crabs and fish. Today, plastic bags in the ocean are another danger because turtles think they are jellyfish and eat them. In Thailand, some beaches are closed at night during the nesting season so that the mother turtles will not be disturbed.</p>";

  const EMAIL = "<p>Hi Jane,<br>How are you? I'm writing to tell you about my new school. It is much bigger than my old one. There are over 2,000 students, so I got lost on the first day! Luckily, a girl named Fah showed me the way to the science lab. Now she is my best friend. We sit together in every class and eat lunch together. My favourite subject is art because the teacher lets us paint whatever we like. However, I find math difficult, so Fah helps me after school. Next month our school will have a sports day, and I'm going to run in the 100-metre race. I'm a bit nervous! Please write back soon.<br>Love,<br>Mint</p>";

  const TUKTUK = "<p>The tuk-tuk is one of the most famous symbols of Thailand. It is a small three-wheeled taxi with no doors. Its name comes from the “tuk-tuk-tuk” sound that its engine makes. Tuk-tuks first appeared in Bangkok in the 1960s, and they quickly became popular because they were cheaper than cars and could move easily through narrow streets. Today, many tourists like to take a tuk-tuk ride at least once during their trip. However, there is no meter in a tuk-tuk, so passengers have to agree on the price with the driver before the trip begins. Recently, some cities have started using electric tuk-tuks. They are quieter and do not pollute the air.</p>";

  window.BANK.eng = {
    name: "ภาษาอังกฤษ",
    questions: [
      // ---------- Expression (บทสนทนา) ----------
      {
        id: "en-01", topic: "Expression (บทสนทนา)", level: 1,
        q: "<p>Mai: Thank you very much for helping me with my homework.<br>Ton: ______</p>Choose the best response.",
        choices: ["You're welcome.", "Yes, please.", "I'm fine, thanks.", "Nice to meet you."],
        answer: 1,
        explain: "เมื่อมีคนขอบคุณ (Thank you) เราตอบรับว่า <b>“You're welcome.”</b> = ยินดีครับ/ค่ะ ✓<br>ข้อ 2: “Yes, please.” = ใช่ ขอด้วย — ใช้ตอบรับเวลามีคน<b>เสนอ</b>อะไรให้ เช่น Would you like some tea?<br>ข้อ 3: “I'm fine, thanks.” = สบายดี — ใช้ตอบ How are you?<br>ข้อ 4: “Nice to meet you.” = ยินดีที่ได้รู้จัก — ใช้ตอนพบกันครั้งแรก<br><i>คำตอบรับคำขอบคุณอื่น ๆ: No problem. / Don't mention it. / My pleasure.</i>"
      },
      {
        id: "en-02", topic: "Expression (บทสนทนา)", level: 2,
        q: "<p>Mother: Dinner is ready. There is plenty of fried rice on the table.<br>Guest: It smells delicious!<br>Mother: ______</p>Choose the best response.",
        choices: ["Never mind.", "Same to you.", "Help yourself.", "Take care."],
        answer: 3,
        explain: "<b>“Help yourself.”</b> = เชิญตักเองตามสบายเลย ใช้เวลาเชิญแขกให้หยิบอาหารเอง ✓ (plenty of = มีเยอะ)<br>ข้อ 1: “Never mind.” = ไม่เป็นไร — ใช้ตอบเมื่อมีคนขอโทษ<br>ข้อ 2: “Same to you.” = เช่นกันนะ — ใช้ตอบคำอวยพร เช่น Have a nice weekend!<br>ข้อ 4: “Take care.” = ดูแลตัวเองนะ — ใช้ตอนลาจากกัน"
      },
      {
        id: "en-03", topic: "Expression (บทสนทนา)", level: 2,
        q: "<p>Pim: Oh no! I'm so sorry. I forgot to bring your book back today.<br>Nok: ______ You can give it to me tomorrow.</p>Choose the best response.",
        choices: ["Congratulations!", "Never mind.", "Good luck!", "Here you are."],
        answer: 2,
        explain: "พิมขอโทษ (I'm so sorry) ที่ลืมคืนหนังสือ นกจึงตอบว่า <b>“Never mind.”</b> = ไม่เป็นไร แล้วบอกว่าพรุ่งนี้ค่อยคืนก็ได้ ✓<br>ข้อ 1: “Congratulations!” = ขอแสดงความยินดี — ใช้เมื่อมีคนประสบความสำเร็จ<br>ข้อ 3: “Good luck!” = ขอให้โชคดี — ใช้ก่อนคนจะไปสอบหรือแข่งขัน<br>ข้อ 4: “Here you are.” = นี่ไง/เชิญเลย — ใช้ตอน<b>ยื่นของ</b>ให้ ซึ่งนกไม่ได้ยื่นอะไร<br><i>คำตอบรับคำขอโทษอื่น ๆ: That's all right. / It's OK. / Don't worry about it.</i>"
      },
      {
        id: "en-04", topic: "Expression (บทสนทนา)", level: 3,
        q: "<p>Ann: This math test was really difficult. I couldn't finish half of it.<br>Ben: ______ It was the hardest test this year.</p>Choose the best response.",
        choices: ["I don't think so.", "Don't mention it.", "That's too bad for you.", "You can say that again."],
        answer: 4,
        explain: "เบนพูดต่อว่า “เป็นข้อสอบที่ยากที่สุดของปี” แสดงว่าเขา<b>เห็นด้วยอย่างยิ่ง</b>กับแอน จึงต้องใช้ <b>“You can say that again.”</b> = จริงที่สุด / เห็นด้วยเลย ✓ (ไม่ได้แปลว่า “พูดอีกทีได้ไหม”)<br>ข้อ 1: “I don't think so.” = ฉันไม่คิดอย่างนั้น — เป็นการ<b>ไม่เห็นด้วย</b> ขัดกับประโยคต่อมา<br>ข้อ 2: “Don't mention it.” = ไม่เป็นไร — ใช้ตอบคำขอบคุณ<br>ข้อ 3: “That's too bad for you.” = แย่จังสำหรับเธอ — แสดงความเห็นใจเหมือนเรื่องเกิดกับแอนคนเดียว แต่เบนบอกว่าข้อสอบยากสำหรับทุกคน จึงไม่เข้ากับประโยคต่อมา<br><i>สำนวนเห็นด้วยอื่น ๆ: I agree. / Me too. / Exactly.</i>"
      },

      // ---------- Vocabulary ----------
      {
        id: "en-05", topic: "Vocabulary", level: 3,
        q: "The little girl was <u>frightened</u> when she heard the loud thunder.<br>The underlined word is closest in meaning to ______.",
        choices: ["excited", "scared", "bored", "proud"],
        answer: 2,
        explain: "<b>frightened</b> = หวาดกลัว ตกใจกลัว มีความหมายเหมือน <b>scared</b> ✓<br>เบาะแสในประโยค: ได้ยินเสียงฟ้าร้องดัง ๆ (loud thunder) เด็กจึงกลัว<br>ข้อ 1: excited = ตื่นเต้น (ดีใจ)<br>ข้อ 3: bored = เบื่อ<br>ข้อ 4: proud = ภูมิใจ<br><i>คำกลุ่มเดียวกัน: afraid, scared, frightened, terrified (กลัวมาก)</i>"
      },
      {
        id: "en-06", topic: "Vocabulary", level: 3,
        q: "Which word is the OPPOSITE of <b>generous</b>?",
        choices: ["selfish", "kind", "polite", "friendly"],
        answer: 1,
        explain: "<b>generous</b> = ใจกว้าง ชอบแบ่งปัน ตรงข้ามกับ <b>selfish</b> = เห็นแก่ตัว ✓<br>ข้อ 2: kind = ใจดี<br>ข้อ 3: polite = สุภาพ<br>ข้อ 4: friendly = เป็นมิตร<br>ทั้ง 3 คำนี้เป็นนิสัยดีเหมือน generous จึง<b>ไม่ใช่</b>คำตรงข้าม<br><i>(คำตรงข้ามอีกคำที่ใช้บ่อยคือ stingy = ขี้เหนียว แต่ในตัวเลือกมีเพียง selfish ที่ตรงข้าม)</i><br><i>ระวัง: โจทย์ถาม OPPOSITE (ตรงข้าม) ไม่ใช่ความหมายเหมือน</i>"
      },
      {
        id: "en-07", topic: "Vocabulary", level: 3,
        q: "You must wear a ______ when you ride a motorcycle to protect your head.",
        choices: ["glove", "scarf", "belt", "helmet"],
        answer: 4,
        explain: "เบาะแสคือ “to protect your <b>head</b>” (ปกป้องศีรษะ) จึงต้องเป็น <b>helmet</b> = หมวกกันน็อก ✓<br>ข้อ 1: glove = ถุงมือ (ป้องกันมือ)<br>ข้อ 2: scarf = ผ้าพันคอ<br>ข้อ 3: belt = เข็มขัด"
      },
      {
        id: "en-08", topic: "Vocabulary", level: 4,
        q: "A ______ is a doctor who takes care of people's teeth.",
        choices: ["surgeon", "pharmacist", "dentist", "veterinarian"],
        answer: 3,
        explain: "หมอที่ดูแล<b>ฟัน</b> (teeth) คือ <b>dentist</b> = ทันตแพทย์ หมอฟัน ✓<br>ข้อ 1: surgeon = ศัลยแพทย์ (หมอผ่าตัด)<br>ข้อ 2: pharmacist = เภสัชกร (คนจ่ายยา)<br>ข้อ 4: veterinarian (vet) = สัตวแพทย์ (หมอรักษาสัตว์)<br><i>ศัพท์อาชีพที่ออกบ่อย: nurse พยาบาล, architect สถาปนิก, mechanic ช่างซ่อมรถ, firefighter นักดับเพลิง</i>"
      },
      {
        id: "en-09", topic: "Vocabulary", level: 5,
        q: "In which sentence does the word <b>light</b> mean “not heavy”?",
        choices: ["Please turn on the light.", "This bag is light enough for a child to carry.", "She has light brown hair.", "He helped me light the candles."],
        answer: 2,
        explain: "คำว่า light มีหลายความหมาย ต้องดูจากประโยค<br>ข้อ 2: กระเป๋า<b>เบา</b>พอที่เด็กจะถือได้ — light = เบา (not heavy) ✓<br>ข้อ 1: light = ไฟ / หลอดไฟ (คำนาม)<br>ข้อ 3: light brown = สีน้ำตาล<b>อ่อน</b> (light = สีอ่อน)<br>ข้อ 4: light the candles = <b>จุด</b>เทียน (คำกริยา)<br><i>คำหลายความหมายอื่น ๆ: bank (ธนาคาร / ริมฝั่งแม่น้ำ), watch (นาฬิกา / ดู), fine (สบายดี / ค่าปรับ)</i>"
      },

      // ---------- Grammar and Structure ----------
      {
        id: "en-10", topic: "Grammar and Structure", level: 1,
        q: "My brother ______ football every Saturday.",
        choices: ["play", "playing", "plays", "is play"],
        answer: 3,
        explain: "“every Saturday” บอกว่าทำ<b>เป็นประจำ</b> → ใช้ <b>Present Simple</b><br>ประธาน “My brother” เป็นเอกพจน์บุรุษที่ 3 (he) → กริยาต้องเติม <b>-s</b> → <b>plays</b> ✓<br>ข้อ 1: play — ใช้กับ I / you / we / they<br>ข้อ 2: playing — ใช้ลำพังไม่ได้ ต้องมี is/am/are นำหน้า<br>ข้อ 4: is play — ผิดโครงสร้าง (is + V1 ไม่มีในภาษาอังกฤษ)"
      },
      {
        id: "en-11", topic: "Grammar and Structure", level: 2,
        q: "An elephant is ______ than a horse.",
        choices: ["more heavy", "heavier", "heaviest", "the heaviest"],
        answer: 2,
        explain: "มีคำว่า <b>than</b> = เปรียบเทียบ 2 สิ่ง → ใช้<b>ขั้นกว่า (comparative)</b><br>heavy ลงท้ายด้วย พยัญชนะ + y → เปลี่ยน y เป็น i แล้วเติม -er → <b>heavier</b> ✓<br>ข้อ 1: more heavy — ผิด คำ 2 พยางค์ที่ลงท้าย -y ใช้ -ier ไม่ใช้ more<br>ข้อ 3–4: heaviest / the heaviest — เป็น<b>ขั้นสุด</b> ใช้เมื่อเทียบ 3 สิ่งขึ้นไป และไม่ใช้กับ than"
      },
      {
        id: "en-12", topic: "Grammar and Structure", level: 4,
        q: "This beautiful temple ______ more than 200 years ago.",
        choices: ["built", "is built", "was build", "was built"],
        answer: 4,
        explain: "วัด (temple) สร้างตัวเองไม่ได้ แต่<b>ถูกสร้าง</b> → ใช้ <b>Passive Voice</b> = be + V3<br>“200 years ago” = อดีต → be เป็น was → <b>was built</b> ✓ (build – built – built)<br>ข้อ 1: built — เป็น active หมายถึงวัดเป็นผู้สร้าง ผิดความหมาย<br>ข้อ 2: is built — เป็นปัจจุบัน ไม่เข้ากับ ago<br>ข้อ 3: was build — หลัง was ต้องใช้ V3 (built) ไม่ใช่ V1"
      },
      {
        id: "en-13", topic: "Grammar and Structure", level: 4,
        q: "If it ______ tomorrow, we will cancel the picnic.",
        choices: ["will rain", "rained", "rains", "raining"],
        answer: 3,
        explain: "<b>If-clause แบบที่ 1</b> (เป็นไปได้ในอนาคต): <b>If + Present Simple, … will + V1</b><br>ประธาน it → rain เติม s → <b>rains</b> ✓ (ถ้าพรุ่งนี้ฝนตก เราจะยกเลิกปิกนิก)<br>ข้อ 1: will rain — ห้ามใช้ will ในส่วน If แม้จะพูดถึงอนาคต (จุดหลอกที่พบบ่อย)<br>ข้อ 2: rained — เป็นอดีต ใช้กับ If แบบที่ 2 ซึ่งต้องตามด้วย would ไม่ใช่ will<br>ข้อ 4: raining — ใช้ลำพังไม่ได้"
      },
      {
        id: "en-14", topic: "Grammar and Structure", level: 4,
        q: "I have a friend ______ father is a famous chef.",
        choices: ["whose", "who", "which", "whom"],
        answer: 1,
        explain: "ช่องว่างตามด้วยคำนาม “father” และหมายถึง “พ่อ<b>ของ</b>เพื่อน” → แสดงความเป็นเจ้าของ ต้องใช้ <b>whose</b> ✓ (ฉันมีเพื่อนคนหนึ่งที่พ่อของเขาเป็นเชฟชื่อดัง)<br>ข้อ 2: who — ใช้แทนคน ที่เป็นประธาน ต้องตามด้วยกริยา เช่น a friend who lives near me<br>ข้อ 3: which — ใช้แทนสัตว์หรือสิ่งของ ไม่ใช้กับคน<br>ข้อ 4: whom — ใช้แทนคนที่เป็นกรรม ไม่ได้แสดงความเป็นเจ้าของ<br><i>จำง่าย: whose + คำนาม = “ที่…ของเขา”</i>"
      },
      {
        id: "en-15", topic: "Grammar and Structure", level: 5,
        q: "My father has decided ______ smoking, and he now enjoys ______ in the park every morning.",
        choices: ["quitting / jogging", "to quit / to jog", "quit / jog", "to quit / jogging"],
        answer: 4,
        explain: "ต้องรู้ว่ากริยาตัวหน้าตามด้วยอะไร<br>• <b>decide + to V1</b> → decided <b>to quit</b> (ตัดสินใจเลิก)<br>• <b>enjoy + V-ing</b> → enjoys <b>jogging</b> (สนุกกับการวิ่งเหยาะ)<br>จึงตอบ <b>to quit / jogging</b> ✓<br>ข้อ 1: decided quitting ผิด (decide ไม่ตามด้วย V-ing)<br>ข้อ 2: enjoys to jog ผิด (enjoy ไม่ตามด้วย to V1)<br>ข้อ 3: decided quit / enjoys jog ผิดทั้งคู่<br><i>กลุ่ม + V-ing: enjoy, finish, mind, practise, avoid, keep / กลุ่ม + to V1: want, decide, hope, plan, promise, need</i>"
      },

      // ---------- Cloze Test (บทอ่านเดียวกัน) ----------
      {
        id: "en-16", topic: "Cloze Test", level: 4,
        q: SONGKRAN + "Choose the best word for blank (1).",
        choices: ["in", "on", "at", "since"],
        answer: 2,
        explain: "ปกติพูดว่า “<b>in</b> the morning” แต่ถ้าระบุว่าเป็น<b>เช้าของวันไหน</b> (the morning of 13 April) จะกลายเป็นการพูดถึง<b>วันที่</b> ต้องใช้ <b>on</b> ✓ เหมือน on Monday, on 13 April<br>ข้อ 1: in — ใช้กับช่วงเวลาทั่วไป in the morning (ไม่มีวันที่ตามมา) นี่คือจุดหลอก<br>ข้อ 3: at — ใช้กับเวลาเป็นจุด เช่น at 7 o'clock, at night<br>ข้อ 4: since — แปลว่า ตั้งแต่ ใช้กับ Present Perfect ไม่เข้ากับ arrived"
      },
      {
        id: "en-17", topic: "Cloze Test", level: 3,
        q: SONGKRAN + "Choose the best word for blank (2).",
        choices: ["throw", "threw", "throwing", "thrown"],
        answer: 3,
        explain: "ประโยคหลักมีกริยาแล้ว (The streets <b>were</b> full of people) ช่องว่างจึงเป็นส่วนขยาย people ว่า “ผู้คน<b>ที่กำลังสาด</b>น้ำใส่กัน” → ใช้ <b>V-ing</b> = <b>throwing</b> ✓ (ย่อมาจาก people who were throwing)<br>ข้อ 1–2: throw / threw — เป็นกริยาแท้ จะทำให้ประโยคมีกริยาซ้อนกันสองตัวโดยไม่มีคำเชื่อม<br>ข้อ 4: thrown — V3 มีความหมายว่า “ถูกขว้าง” ผิดความหมาย เพราะผู้คนเป็นฝ่ายสาดน้ำเอง"
      },
      {
        id: "en-18", topic: "Cloze Test", level: 2,
        q: SONGKRAN + "Choose the best word for blank (3).",
        choices: ["but", "so", "because", "or"],
        answer: 1,
        explain: "ข้อความสองส่วน<b>ขัดแย้งกัน</b>: ตอนแรกน้องกลัวเปียก (afraid) ↔ แต่ไม่นานก็หัวเราะสนุก → ใช้ <b>but</b> = แต่ ✓<br>ข้อ 2: so = ดังนั้น — กลัวเปียก <i>ดังนั้น</i>หัวเราะสนุก ไม่สมเหตุสมผล<br>ข้อ 3: because = เพราะ — กลัวเปียก <i>เพราะ</i>หัวเราะ ไม่สมเหตุสมผล<br>ข้อ 4: or = หรือ — ใช้กับทางเลือก ไม่ใช่ความขัดแย้ง"
      },
      {
        id: "en-19", topic: "Cloze Test", level: 3,
        q: SONGKRAN + "Choose the best word for blank (4).",
        choices: ["noise", "anger", "danger", "respect"],
        answer: 4,
        explain: "การสรงน้ำพระพุทธรูปในวันสงกรานต์ทำเพื่อแสดง<b>ความเคารพ</b> → show <b>respect</b> for = แสดงความเคารพต่อ ✓<br>ข้อ 1: noise = เสียงดัง<br>ข้อ 2: anger = ความโกรธ<br>ข้อ 3: danger = อันตราย<br>ทั้งสามคำไม่เข้ากับการรดน้ำพระ (scented water = น้ำอบ น้ำหอม)"
      },

      // ---------- Advertisement and Graph ----------
      {
        id: "en-20", topic: "Advertisement and Graph", level: 1,
        q: "<p><b>SUNNY SWIM SCHOOL</b><br>Summer swimming classes for kids aged 6–12<br>Every Saturday and Sunday, 9:00–11:00 a.m.<br>8 lessons — only 1,200 baht<br>FREE swimming cap for the first 20 students!<br>Call 099-000-1234</p>Who is this advertisement for?",
        choices: ["Children who want to learn to swim", "Adults who want to lose weight", "Swimming teachers who are looking for a job", "People who want to buy swimming caps"],
        answer: 1,
        explain: "โฆษณาบอกว่า “Summer swimming classes for <b>kids aged 6–12</b>” = คอร์สว่ายน้ำสำหรับเด็กอายุ 6–12 ปี → กลุ่มเป้าหมายคือ<b>เด็กที่อยากเรียนว่ายน้ำ</b> ✓<br>ข้อ 2: ไม่ได้พูดถึงผู้ใหญ่หรือการลดน้ำหนัก<br>ข้อ 3: ไม่ได้รับสมัครครู<br>ข้อ 4: หมวกว่ายน้ำเป็นของ<b>แถมฟรี</b> (FREE) ให้นักเรียน 20 คนแรก ไม่ได้ขาย<br><i>เคล็ดลับ: อ่านหัวข้อและบรรทัดแรกของโฆษณาก่อน มักบอกว่าขายอะไร ให้ใคร</i>"
      },
      {
        id: "en-21", topic: "Advertisement and Graph", level: 3,
        q: "<p><b>Favourite Sports of Class M.1/3 (40 students)</b><br>Football — 14 students<br>Badminton — 10 students<br>Swimming — 8 students<br>Basketball — 5 students<br>Volleyball — 3 students</p>Which statement is TRUE according to the chart?",
        choices: ["Swimming is more popular than badminton.", "More than half of the students like football best.", "The number of students who like badminton is twice the number who like basketball.", "Volleyball is the second least popular sport."],
        answer: 3,
        explain: "ตรวจทีละข้อด้วยตัวเลขในตาราง<br>ข้อ 3: badminton 10 คน, basketball 5 คน → 10 = 2 × 5 เป็น<b>สองเท่า (twice)</b> จริง ✓<br>ข้อ 1: swimming 8 คน น้อยกว่า badminton 10 คน → ผิด<br>ข้อ 2: ครึ่งหนึ่งของ 40 คือ 20 แต่ football มี 14 คน ไม่ถึงครึ่ง → ผิด<br>ข้อ 4: volleyball 3 คน เป็นกีฬาที่คนชอบ<b>น้อยที่สุด</b> (least popular) ไม่ใช่อันดับรองสุดท้าย → ผิด<br><i>ศัพท์กราฟ: more than (มากกว่า), less than / fewer than (น้อยกว่า), twice (สองเท่า), half (ครึ่ง), the most / the least (มากที่สุด / น้อยที่สุด)</i>"
      },

      // ---------- Reading Comprehension ----------
      {
        id: "en-22", topic: "Reading Comprehension", level: 2,
        q: TURTLES + "How long does it take for the turtle eggs to hatch?",
        choices: ["about two weeks", "about two months", "about 100 days", "about one year"],
        answer: 2,
        explain: "บทอ่านบอกว่า “After about <b>two months</b>, the baby turtles hatch” = ประมาณสองเดือน ลูกเต่าก็ฟักออกจากไข่ ✓ (hatch = ฟักออกจากไข่)<br>ข้อ 3: ตัวเลข 100 ในบทอ่านคือ<b>จำนวนไข่</b> (about 100 eggs) ไม่ใช่จำนวนวัน — เป็นตัวหลอก<br>ข้อ 1, 4: ไม่ตรงกับบทอ่าน<br><i>เคล็ดลับ: คำถามรายละเอียดให้ scan หาคำสำคัญ (hatch) แล้วอ่านประโยครอบ ๆ</i>"
      },
      {
        id: "en-23", topic: "Reading Comprehension", level: 3,
        q: TURTLES + "In the sentence “turtles think <u>they</u> are jellyfish and eat them”, the word <u>they</u> refers to ______.",
        choices: ["plastic bags", "turtles", "jellyfish", "birds"],
        answer: 1,
        explain: "อ่านทั้งประโยค: “plastic bags in the ocean are another danger because turtles think <b>they</b> are jellyfish and eat them”<br>= ถุงพลาสติกเป็นอันตราย เพราะเต่าคิดว่า<b>มัน</b>คือแมงกะพรุนแล้วกินเข้าไป → สิ่งที่เต่าเข้าใจผิดว่าเป็นแมงกะพรุนคือ <b>plastic bags</b> ✓<br>ข้อ 2: turtles เป็นผู้คิด ไม่ใช่สิ่งที่ถูกคิดว่าเป็นแมงกะพรุน<br>ข้อ 3: jellyfish — they <i>are</i> jellyfish จะกลายเป็น “แมงกะพรุนคือแมงกะพรุน” ไม่มีความหมาย<br>ข้อ 4: birds อยู่ในประโยคก่อนหน้า ไม่เกี่ยวข้อง<br><i>เคล็ดลับ: ลองแทนคำตอบลงไปแทน they แล้วอ่านดูว่าได้ความหมายสมเหตุสมผลไหม</i>"
      },
      {
        id: "en-24", topic: "Reading Comprehension", level: 4,
        q: TURTLES + "What can be inferred from the passage?",
        choices: ["Most baby turtles grow up to be adults.", "Mother turtles stay on the beach until their eggs hatch.", "Turtles like plastic bags more than jellyfish.", "Protecting nesting beaches can help more baby turtles survive."],
        answer: 4,
        explain: "infer = สรุปจากข้อมูลที่ให้มา แม้ไม่ได้เขียนตรง ๆ<br>บทอ่านบอกว่าลูกเต่ารอดน้อยมาก และไทยปิดชายหาดตอนกลางคืนเพื่อไม่ให้แม่เต่าถูกรบกวน → สรุปได้ว่า<b>การปกป้องชายหาดที่เต่าวางไข่ช่วยให้ลูกเต่ารอดมากขึ้น</b> ✓<br>ข้อ 1: ผิด — รอดเพียง one in a thousand (1 ใน 1,000)<br>ข้อ 2: ผิด — แม่เต่าวางไข่แล้ว returns to the sea (กลับลงทะเลทันที)<br>ข้อ 3: ผิด — เต่ากินถุงพลาสติกเพราะ<b>เข้าใจผิด</b>ว่าเป็นแมงกะพรุน ไม่ได้ชอบถุงพลาสติก<br><i>(disturb = รบกวน, nesting season = ฤดูวางไข่)</i>"
      },
      {
        id: "en-25", topic: "Reading Comprehension", level: 2,
        q: EMAIL + "Why did Mint write this email?",
        choices: ["To invite Jane to the school sports day", "To ask Jane to help her with math", "To tell Jane about her new school", "To say sorry for getting lost"],
        answer: 3,
        explain: "ประโยคแรกบอกจุดประสงค์ชัดเจน: “I'm writing to <b>tell you about my new school</b>” และทั้งอีเมลก็เล่าเรื่องโรงเรียนใหม่ ✓<br>ข้อ 1: พูดถึงวันกีฬาแค่ว่าตนจะลงวิ่ง ไม่ได้ชวนเจน<br>ข้อ 2: คนที่ช่วยสอนเลขคือฟ้า ไม่ได้ขอให้เจนช่วย<br>ข้อ 4: การหลงทางเป็นเพียงรายละเอียด ไม่ได้ขอโทษใคร<br><i>เคล็ดลับ: จุดประสงค์ของจดหมาย/อีเมลมักอยู่ในประโยคแรก ๆ (I'm writing to …)</i>"
      },
      {
        id: "en-26", topic: "Reading Comprehension", level: 2,
        q: EMAIL + "Who helps Mint with math?",
        choices: ["Fah", "Jane", "Her art teacher", "Her math teacher"],
        answer: 1,
        explain: "บทอ่านบอกว่า “I find math difficult, so <b>Fah</b> helps me after school.” = มิ้นท์รู้สึกว่าเลขยาก ฟ้าจึงช่วยสอนหลังเลิกเรียน ✓<br>ข้อ 2: Jane คือผู้รับอีเมล<br>ข้อ 3: ครูศิลปะเป็นคนให้วาดภาพอะไรก็ได้ ไม่เกี่ยวกับวิชาเลข<br>ข้อ 4: บทอ่านไม่ได้พูดถึงครูคณิตศาสตร์"
      },
      {
        id: "en-27", topic: "Reading Comprehension", level: 3,
        q: EMAIL + "The word <u>nervous</u> in the email is closest in meaning to ______.",
        choices: ["lazy", "angry", "sleepy", "worried"],
        answer: 4,
        explain: "มิ้นท์กำลังจะลงแข่งวิ่ง 100 เมตร แล้วบอกว่า “I'm a bit <b>nervous</b>!” = รู้สึกประหม่า กังวลเล็กน้อย → ใกล้เคียงกับ <b>worried</b> = กังวล ✓<br>ข้อ 1: lazy = ขี้เกียจ<br>ข้อ 2: angry = โกรธ<br>ข้อ 3: sleepy = ง่วงนอน<br><i>เคล็ดลับ: ศัพท์ในบริบท ให้ดูสถานการณ์รอบคำ — ก่อนแข่งขัน คนมักรู้สึกตื่นเต้นกังวล</i>"
      },
      {
        id: "en-28", topic: "Reading Comprehension", level: 2,
        q: TUKTUK + "Where does the name “tuk-tuk” come from?",
        choices: ["The name of the first driver", "The sound of its engine", "A Thai word meaning “cheap”", "The number of its wheels"],
        answer: 2,
        explain: "บทอ่านบอกว่า “Its name comes from the ‘tuk-tuk-tuk’ <b>sound that its engine makes</b>.” = ชื่อมาจากเสียงเครื่องยนต์ ✓<br>ข้อ 1, 3: ไม่มีในบทอ่าน<br>ข้อ 4: บทอ่านบอกว่ามี 3 ล้อ (three-wheeled) แต่ไม่ได้บอกว่าชื่อมาจากจำนวนล้อ"
      },
      {
        id: "en-29", topic: "Reading Comprehension", level: 3,
        q: TUKTUK + "Which statement is TRUE according to the passage?",
        choices: ["Tuk-tuks have four wheels and two doors.", "Tuk-tuks first appeared in Bangkok about 100 years ago.", "Electric tuk-tuks are quieter than the old ones.", "Passengers pay the price shown on the meter."],
        answer: 3,
        explain: "ข้อ 3: บทอ่านบอกว่ารถตุ๊กตุ๊กไฟฟ้า “are <b>quieter</b> and do not pollute the air” = เงียบกว่าและไม่ทำให้อากาศเป็นพิษ ✓<br>ข้อ 1: ผิด — three-wheeled (3 ล้อ) และ no doors (ไม่มีประตู)<br>ข้อ 2: ผิด — เริ่มมีในช่วง 1960s ซึ่งประมาณ 60 ปีก่อน ไม่ใช่ 100 ปี<br>ข้อ 4: ผิด — there is <b>no meter</b> (ไม่มีมิเตอร์) ต้องตกลงราคากับคนขับเอง"
      },
      {
        id: "en-30", topic: "Reading Comprehension", level: 4,
        q: TUKTUK + "Which advice would the writer most likely give to a tourist?",
        choices: ["Agree on the price with the driver before you get in.", "Ask the driver to turn on the meter.", "Choose a tuk-tuk if you want a cool, air-conditioned ride.", "Never take a tuk-tuk because it is more expensive than a car."],
        answer: 1,
        explain: "ข้อนี้ต้อง<b>อนุมาน</b>จากข้อมูล: ตุ๊กตุ๊กไม่มีมิเตอร์ ผู้โดยสารต้องตกลงราคากับคนขับก่อนออกเดินทาง → คำแนะนำที่ผู้เขียนน่าจะให้คือ<b>ตกลงราคาก่อนขึ้นรถ</b> ✓<br>ข้อ 2: ผิด — ตุ๊กตุ๊กไม่มีมิเตอร์ให้เปิด<br>ข้อ 3: ผิด — ตุ๊กตุ๊กไม่มีประตู (no doors) จึงไม่มีแอร์<br>ข้อ 4: ผิด — บทอ่านบอกว่าตุ๊กตุ๊ก<b>ถูกกว่า</b>รถยนต์ (cheaper than cars) และนักท่องเที่ยวชอบนั่ง<br><i>(pollute = ทำให้เป็นมลพิษ, narrow = แคบ, passenger = ผู้โดยสาร)</i>"
      }
    ]
  };
})();
