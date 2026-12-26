// ชุดข้อสอบห้องทั่วไป ปี 2569 ภาษาอังกฤษ ข้อ 101–125 (เรียบเรียงถ้อยคำใหม่ เนื้อหาและลำดับข้อตามข้อสอบจริง)
(function () {
  const b = window.BANK && window.BANK["bd-eng"];
  if (!b) return;

  const V = "Vocabulary (คำศัพท์)";
  const PV = "Phrasal verb (กริยาวลี)";
  const G = "Grammar (เติมประโยค)";
  const E = "Error (หาจุดผิด)";
  const R = "Reading (อ่านจับใจความ)";

  // ส่วนที่ขีดเส้นใต้ในข้อหาจุดผิด
  const u = (n, t) => "<u>" + t + "</u><sub>(" + n + ")</sub>";
  const ERR = "Which underlined part is grammatically wrong?<br>";

  // บทอ่าน ข้อ 121–125
  const FOOD =
    "<div><b>Reading Passage: Food for Health</b>" +
    "<p>One of the best things you can do to stay healthy is to eat well. " +
    "When your diet is balanced, your body gets the nutrients it needs to work properly and to fight off diseases. " +
    "Nutrition experts usually advise people to eat many different kinds of food, such as fruits, vegetables, whole grains and lean proteins. " +
    "These foods give us vitamins, minerals and fiber, which keep the digestive system working well.</p>" +
    "<p>Processed foods are different. They often contain a lot of sugar, salt and unhealthy fats. " +
    "They may be convenient, but eating too much of them can cause obesity, diabetes and heart disease. " +
    "It is also essential to drink enough water, because water helps regulate body temperature and remove waste.</p>" +
    "<p>Healthy eating does more than keep the body strong. It affects mental well-being too. " +
    "Studies show that people who regularly eat nutritious meals tend to feel more energetic and focused. " +
    "Small changes that you keep doing, for example drinking water in place of soft drinks or picking fruit instead of sweets, " +
    "can bring long-term benefits and a better quality of life.</p></div>";

  b.questions.push(
    { id: "bd-en-y69-101", set: "y69", topic: V, level: 2,
      q: "If living things go without enough food and water, in the end they will ____ from hunger and thirst.",
      choices: ["squeak", "suffer", "shiver", "resemble"], answer: 2,
      explain: "suffer from แปลว่า ทุกข์ทรมานจาก จึงเข้ากับ hunger and thirst (ความหิวและความกระหาย) ส่วน squeak คือร้องเสียงแหลม shiver คือตัวสั่น และ resemble คือดูคล้าย ไม่เข้ากับความหมาย" },

    { id: "bd-en-y69-102", set: "y69", topic: V, level: 3,
      q: "Maria is such a ____ student that she reads and goes over her notes for hours every night.",
      choices: ["studious", "steadfast", "dissatisfied", "regardless"], answer: 1,
      explain: "studious แปลว่า ขยันเรียน ตรงกับคนที่อ่านหนังสือและทบทวนโน้ตหลายชั่วโมงทุกคืน ส่วน steadfast คือมั่นคงแน่วแน่ dissatisfied คือไม่พอใจ และ regardless คือโดยไม่คำนึงถึง" },

    { id: "bd-en-y69-103", set: "y69", topic: V, level: 3,
      q: "People think of the temple as a ____ place, so guests must take off their shoes and keep quiet.",
      choices: ["reflexive", "reputable", "sacred", "superstitious"], answer: 3,
      explain: "sacred แปลว่า ศักดิ์สิทธิ์ วัดเป็นสถานที่ศักดิ์สิทธิ์ จึงต้องถอดรองเท้าและอยู่ในความสงบ ส่วน reputable คือมีชื่อเสียงดี superstitious คือเชื่อโชคลาง ใช้กับคน ไม่ใช่สถานที่ และ reflexive เป็นคำทางไวยากรณ์" },

    { id: "bd-en-y69-104", set: "y69", topic: V, level: 3,
      q: "Once her teacher had given her comments, Mary used the weekend to make a careful ____ to her essay before handing in the final version.",
      choices: ["sensitivity", "settlement", "rundown", "revision"], answer: 4,
      explain: "revision แปลว่า การแก้ไขปรับปรุง หลังได้คำแนะนำจากครูก็ต้องแก้เรียงความก่อนส่งฉบับจริง ส่วน sensitivity คือความอ่อนไหว settlement คือการตกลงหรือการตั้งถิ่นฐาน และ rundown คือการสรุปย่อ" },

    { id: "bd-en-y69-105", set: "y69", topic: V, level: 4,
      q: "Each year, people all over the world light candles to ____ the courage of soldiers who died in war.",
      choices: ["commemorate", "magnify", "reproduce", "separate"], answer: 1,
      explain: "commemorate แปลว่า รำลึกถึงเพื่อเป็นเกียรติ การจุดเทียนคือการรำลึกถึงความกล้าหาญของทหารที่เสียชีวิต ส่วน magnify คือขยายให้ใหญ่ reproduce คือทำซ้ำหรือขยายพันธุ์ และ separate คือแยกออก" },

    { id: "bd-en-y69-106", set: "y69", topic: V, level: 3,
      q: "Satellites ____ signals over great distances, so people can communicate with each other instantly.",
      choices: ["transmit", "translate", "transcribe", "classify"], answer: 1,
      explain: "transmit แปลว่า ส่ง (สัญญาณ) ดาวเทียมส่งสัญญาณไปไกล ๆ ทำให้คนติดต่อกันได้ทันที ส่วน translate คือแปลภาษา transcribe คือถอดเสียงเป็นตัวหนังสือ และ classify คือจัดประเภท" },

    { id: "bd-en-y69-107", set: "y69", topic: V, level: 3,
      q: "At the family reunion, everyone told stories and laughed, and there was a warm feeling of love and ____.",
      choices: ["dynasty", "miniature", "monastery", "togetherness"], answer: 4,
      explain: "togetherness แปลว่า ความเป็นน้ำหนึ่งใจเดียวกัน ความอบอุ่นที่ได้อยู่ด้วยกัน เข้ากับงานรวมญาติ ส่วน dynasty คือราชวงศ์ miniature คือของจำลองขนาดเล็ก และ monastery คืออาราม" },

    { id: "bd-en-y69-108", set: "y69", topic: V, level: 3,
      q: "On the school trip, the students went to a/an ____ to see a 3D show about the solar system and the life cycle of stars.",
      choices: ["aquarium", "astronomy", "planetarium", "ecosystem"], answer: 3,
      explain: "planetarium คือท้องฟ้าจำลอง เป็นสถานที่ฉายเรื่องระบบสุริยะและดวงดาว ส่วน aquarium คือพิพิธภัณฑ์สัตว์น้ำ astronomy คือวิชาดาราศาสตร์ ไม่ใช่สถานที่ และ ecosystem คือระบบนิเวศ" },

    { id: "bd-en-y69-109", set: "y69", topic: PV, level: 3,
      q: "When all the reports had been presented, the teacher told the class to ____ the meeting by summing up what they had learned.",
      choices: ["take up with", "wrap up", "take over", "fall off"], answer: 2,
      explain: "wrap up แปลว่า ปิดท้าย สรุปจบ เข้ากับการสรุปสิ่งที่ได้เรียนเพื่อจบการประชุม ส่วน take up with คือเริ่มคบหากับใคร take over คือเข้ามารับช่วงหรือควบคุมแทน และ fall off คือหล่นหรือลดลง" },

    { id: "bd-en-y69-110", set: "y69", topic: V, level: 3,
      q: "The teacher gave the students a puzzle in which they had to ____ the mixed-up letters to make correct words.",
      choices: ["explore", "investigate", "unscramble", "digest"], answer: 3,
      explain: "unscramble แปลว่า เรียงสิ่งที่สลับกันให้ถูกต้อง ตรงกับการเรียงตัวอักษรที่สลับกันให้เป็นคำ ส่วน explore คือสำรวจ investigate คือสืบสวน และ digest คือย่อย" },

    { id: "bd-en-y69-111", set: "y69", topic: G, level: 2,
      q: "The explorers passed ____ a number of narrow tunnels before they got to the hidden chamber.",
      choices: ["away", "through", "on", "for"], answer: 2,
      explain: "pass through แปลว่า ผ่านทะลุเข้าไป ใช้กับอุโมงค์ได้พอดี ส่วน pass away คือเสียชีวิต pass on คือส่งต่อ และ pass for คือถูกเข้าใจว่าเป็น ไม่เข้ากับประโยค" },

    { id: "bd-en-y69-112", set: "y69", topic: G, level: 3,
      q: "The new policy ____ employees to work from home three days a week, which improves their work-life balance.",
      choices: ["allows", "is allowing", "was allowed", "has been allowed"], answer: 1,
      explain: "นโยบายเป็นผู้อนุญาต จึงต้องใช้รูปประธานกระทำ (active) และเป็นข้อเท็จจริงทั่วไป ใช้ present simple คือ allows ตัวเลือก 3 และ 4 เป็นรูปถูกกระทำ ตามด้วยกรรม employees ไม่ได้ ส่วน is allowing ไม่นิยมใช้กับกฎหรือนโยบายที่เป็นจริงเสมอ" },

    { id: "bd-en-y69-113", set: "y69", topic: G, level: 3,
      q: "She ____ to join the research project after giving an impressive presentation at the symposium.",
      choices: ["invited", "has invited", "is inviting", "was invited"], answer: 4,
      explain: "เธอเป็นคนถูกเชิญ ไม่ใช่คนเชิญ และหลังช่องว่างไม่มีกรรม จึงต้องใช้รูปถูกกระทำ (passive) คือ was invited ตัวเลือกอื่นเป็นรูป active ทั้งหมด ต้องมีกรรมตามหลัง" },

    { id: "bd-en-y69-114", set: "y69", topic: G, level: 3,
      q: "The bridge that was just built is ____ the old one, and it can carry heavier vehicles.",
      choices: ["as largely as", "much larger than", "more larger than", "the largest of"], answer: 2,
      explain: "เปรียบเทียบสะพาน 2 แห่ง ใช้ขั้นกว่า larger than และเติม much ข้างหน้าเพื่อเน้นว่าใหญ่กว่ามากได้ ส่วน more larger ผิดเพราะใช้ขั้นกว่าซ้อนกัน as largely as ใช้คำกริยาวิเศษณ์ผิดที่ และ the largest of ใช้กับ 3 สิ่งขึ้นไป" },

    { id: "bd-en-y69-115", set: "y69", topic: G, level: 2,
      q: "The project was delayed ____ some key parts had not yet come from the supplier.",
      choices: ["so", "although", "because", "unless"], answer: 3,
      explain: "ส่วนหลังเป็นสาเหตุที่ทำให้โครงการล่าช้า จึงใช้ because (เพราะว่า) ส่วน so ใช้บอกผล although แปลว่าแม้ว่า และ unless แปลว่าถ้าไม่ ใช้แล้วความหมายไม่เข้ากัน" },

    { id: "bd-en-y69-116", set: "y69", topic: E, level: 3,
      q: ERR + "The friendship " + u(1, "between") + " the two scientists stayed " + u(2, "strongly") + " " + u(3, "despite") + " their " + u(4, "professional") + " rivalry.",
      choices: ["between", "strongly", "despite", "professional"], answer: 2,
      explain: "หลังกริยาเชื่อมอย่าง stay หรือ remain ต้องตามด้วยคำคุณศัพท์เพื่อบอกสภาพของประธาน จึงต้องเป็น strong ไม่ใช่ strongly ส่วน between ใช้กับ 2 คน despite ตามด้วยคำนาม และ professional ขยาย rivalry ถูกแล้ว" },

    { id: "bd-en-y69-117", set: "y69", topic: E, level: 3,
      q: ERR + "She " + u(1, "was promoted") + " to senior researcher " + u(2, "after") + " she " + u(3, "completes") + " several years of training " + u(4, "in") + " biochemistry.",
      choices: ["was promoted", "after", "completes", "in"], answer: 3,
      explain: "เหตุการณ์ทั้งหมดเกิดในอดีต (was promoted) การฝึกอบรมเสร็จก่อนได้เลื่อนตำแหน่ง จึงต้องใช้ completed หรือ had completed ไม่ใช่ completes ซึ่งเป็นปัจจุบัน ส่วนอื่นถูกแล้ว" },

    { id: "bd-en-y69-118", set: "y69", topic: E, level: 3,
      q: ERR + "There " + u(1, "are") + " still " + u(2, "a little") + " problems we have to fix " + u(3, "before") + " launching the product, such as the packaging design and the " + u(4, "advertising materials") + ".",
      choices: ["are", "a little", "before", "advertising materials"], answer: 2,
      explain: "problems เป็นคำนามนับได้พหูพจน์ ต้องใช้ a few ส่วน a little ใช้กับคำนามนับไม่ได้ เช่น a little water ตัวเลือกอื่นถูกแล้ว (are เข้ากับ problems, before ตามด้วย V-ing ได้)" },

    { id: "bd-en-y69-119", set: "y69", topic: E, level: 3,
      q: ERR + "As a " + u(1, "technician laboratory") + ", you " + u(2, "must follow") + " strict safety rules " + u(3, "when") + " handling chemical substances to prevent " + u(4, "contamination") + ".",
      choices: ["technician laboratory", "must follow", "when", "contamination"], answer: 1,
      explain: "ในภาษาอังกฤษคำขยายอยู่หน้าคำหลัก ช่างเทคนิคห้องปฏิบัติการต้องเรียงเป็น laboratory technician ส่วน must ตามด้วยกริยาช่อง 1 when ตามด้วย V-ing ได้ และ contamination เป็นคำนามตามหลัง prevent ถูกแล้ว" },

    { id: "bd-en-y69-120", set: "y69", topic: E, level: 3,
      q: ERR + "The researchers decided " + u(1, "to postpone") + " their next trial " + u(2, "until") + " they " + u(3, "received") + " approval " + u(4, "into") + " the ethics committee.",
      choices: ["to postpone", "until", "received", "into"], answer: 4,
      explain: "ได้รับการอนุมัติจากใคร ใช้ receive approval from จึงต้องแก้ into เป็น from ส่วน decide ตามด้วย to + กริยาช่อง 1 และ until they received ใช้ past simple เข้ากับ decided ถูกแล้ว" },

    { id: "bd-en-y69-121", set: "y69", topic: R, level: 2,
      q: FOOD + "What is the passage mainly about?",
      choices: ["Ways to lose weight fast", "Why eating well matters for good health", "Ways to cook healthy meals", "How dangerous the diseases caused by eating are"], answer: 2,
      explain: "ทั้งบทพูดถึงการกินให้ดีเพื่อสุขภาพ ทั้งร่างกายและจิตใจ ประโยคแรกก็บอกใจความหลักไว้ บทอ่านไม่ได้สอนลดน้ำหนักหรือสอนทำอาหาร ส่วนเรื่องโรคเป็นแค่รายละเอียดในย่อหน้าที่ 2" },

    { id: "bd-en-y69-122", set: "y69", topic: R, level: 2,
      q: FOOD + "According to the passage, why does the body need water?",
      choices: ["It makes people hungrier.", "It adds flavor to food.", "It helps control body temperature.", "It gives protein, vitamins and minerals."], answer: 3,
      explain: "ย่อหน้าที่ 2 บอกว่า water helps regulate body temperature and remove waste คือน้ำช่วยควบคุมอุณหภูมิร่างกายและขับของเสีย ส่วนตัวเลือก 1 และ 2 ไม่มีในบทอ่าน และโปรตีน วิตามิน แร่ธาตุ บทอ่านกล่าวถึงว่าได้จากอาหาร ไม่ใช่จากน้ำ" },

    { id: "bd-en-y69-123", set: "y69", topic: R, level: 3,
      q: FOOD + "What does the word \"nutrients\" in the passage mean?",
      choices: ["Substances that help the body work properly", "Substances that make people ill", "Artificial nutrition and flavors", "Food that makes people more energetic and focused"], answer: 1,
      explain: "บทอ่านบอกว่าอาหารที่สมดุลให้ nutrients ที่ร่างกายต้องใช้เพื่อทำงานได้ตามปกติและต้านโรค nutrients จึงหมายถึงสารอาหารที่ช่วยให้ร่างกายทำงานได้ดี ไม่ใช่สารที่ทำให้ป่วยหรือสารสังเคราะห์ และไม่ใช่ตัวอาหารเอง" },

    { id: "bd-en-y69-124", set: "y69", topic: R, level: 3,
      q: FOOD + "What can we infer from the passage about mental health?",
      choices: ["Food and nutrients have nothing to do with it.", "Nutritious meals can make it better.", "Only nutrition experts decide it.", "It is not linked to diet or processed food."], answer: 2,
      explain: "ย่อหน้าที่ 3 บอกว่าการกินอาหารที่ดีมีผลต่อสุขภาพจิตด้วย คนที่กินอาหารมีประโยชน์เป็นประจำมักรู้สึกกระปรี้กระเปร่าและมีสมาธิ แสดงว่าอาหารที่ดีช่วยให้สุขภาพจิตดีขึ้น ตัวเลือก 1 และ 4 ตรงข้ามกับบทอ่าน" },

    { id: "bd-en-y69-125", set: "y69", topic: R, level: 3,
      q: FOOD + "Which sentence best sums up what the writer advises?",
      choices: ["Eat anything you like, both balanced meals and processed food.", "Cut out all fats and eat only vegetables and whole grains.", "Drink only mineral water all day for mental well-being.", "Have a balanced diet and make small healthy choices."], answer: 4,
      explain: "ผู้เขียนแนะนำให้กินอาหารหลากหลายอย่างสมดุล และค่อย ๆ เปลี่ยนทีละน้อย เช่น ดื่มน้ำแทนน้ำอัดลม เลือกผลไม้แทนขนม ตัวเลือก 1 ขัดกับคำเตือนเรื่องอาหารแปรรูป ส่วน 2 และ 3 สุดโต่งเกินกว่าที่บทอ่านบอก" }
  );
})();
