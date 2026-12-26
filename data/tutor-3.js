// ติวเข้มคณิต ชุดที่ 3: พื้นที่รูปประกอบ · ปริมาตรและระดับน้ำ · มุมและเส้นขนาน · ความน่าจะเป็นและการนับ
// แบบละ 3 ข้อ ข้อที่มี ref หยิบจากคลังของเว็บ (data/bodin-math.js, data/samsen-math.js) ข้อที่เหลือแต่งขึ้นใหม่
window.TUTOR = window.TUTOR || {};
(window.TUTOR.types = window.TUTOR.types || []).push(
  {
    id: "area",
    name: "พื้นที่รูปประกอบและส่วนที่แรเงา",
    signal: [
      "ส่วนที่แรเงา",
      "จากรูป ประกอบด้วย",
      "ครึ่งวงกลม",
      "กำหนด π ≈ 22/7",
      "พื้นที่ที่เหลือ"
    ],
    idea: "รูปแปลก ๆ ไม่มีสูตรของมันเอง แต่<b>แยกเป็นรูปที่เรารู้สูตรได้เสมอ</b> เช่น สี่เหลี่ยม สามเหลี่ยม วงกลม แล้วค่อยเอาพื้นที่มา<b>บวก</b>กัน (รูปต่อกัน) หรือ<b>ลบ</b>กัน (รูปถูกเจาะ)",
    method: [
      "ขั้นที่ 1 ดูว่าส่วนที่แรเงาคือตรงไหน ลองเอานิ้วลากตามขอบ",
      "ขั้นที่ 2 แยกเป็นรูปที่รู้สูตร แล้วเขียนความยาวที่ต้องใช้ลงบนรูปให้ครบ",
      "ขั้นที่ 3 ตัดสินใจว่าจะบวกหรือลบ แล้วหาพื้นที่ทีละชิ้น",
      "ขั้นที่ 4 รวมผล แล้วใส่หน่วยเป็นตารางหน่วย"
    ],
    fig: "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูปจำ ส่วนที่แรเงาเท่ากับรูปใหญ่ลบด้วยส่วนที่ไม่แรเงา\"><text x=\"160\" y=\"26\" fill=\"#c0392b\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">ส่วนแรเงา = รูปใหญ่ − ส่วนที่ไม่แรเงา</text><rect x=\"14\" y=\"56\" width=\"84\" height=\"64\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><circle cx=\"56\" cy=\"88\" r=\"20\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"112\" y=\"95\" fill=\"#1B2540\" font-size=\"20\" font-weight=\"bold\" text-anchor=\"middle\">=</text><rect x=\"126\" y=\"56\" width=\"84\" height=\"64\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"224\" y=\"95\" fill=\"#1B2540\" font-size=\"20\" font-weight=\"bold\" text-anchor=\"middle\">−</text><circle cx=\"272\" cy=\"88\" r=\"20\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"56\" y=\"144\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ส่วนแรเงา</text><text x=\"168\" y=\"144\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">รูปใหญ่</text><text x=\"272\" y=\"144\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ส่วนที่เจาะ</text><text x=\"160\" y=\"170\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">ถ้าเป็นรูปต่อกัน ให้ใช้ + แทน −</text></svg>",
    trap: "ดูให้ดีว่าโจทย์ให้<b>รัศมี</b>หรือ<b>เส้นผ่านศูนย์กลาง</b> และเป็นวงกลมเต็มวงหรือ<b>ครึ่งวงกลม</b> สองจุดนี้ทำให้คำตอบผิดบ่อยที่สุด",
    topics: {
      "bd-math": [
        "พื้นที่และปริมาตร"
      ],
      "ss-math": [
        "พื้นที่และปริมาตร"
      ]
    }
  },
  {
    id: "volume",
    name: "ปริมาตรและความจุ (ทรงสี่เหลี่ยมมุมฉาก ระดับน้ำ)",
    signal: [
      "ทรงสี่เหลี่ยมมุมฉาก",
      "ระดับน้ำสูงกี่เซนติเมตร",
      "ลิตร",
      "ลูกบาศก์เซนติเมตร",
      "เทน้ำเพิ่ม / ตักออก"
    ],
    idea: "น้ำในภาชนะทรงสี่เหลี่ยมมุมฉากก็คือ<b>กล่องน้ำ</b>ใบหนึ่ง ปริมาตร = พื้นที่ฐาน × ความสูง ถ้ารู้ปริมาตรกับพื้นที่ฐาน ก็ย้อนหาความสูงได้ด้วยการ<b>หาร</b>",
    method: [
      "ขั้นที่ 1 แปลงหน่วยให้เป็นลูกบาศก์เซนติเมตรทั้งหมดก่อน (1 ลิตร = 1,000 ลบ.ซม.)",
      "ขั้นที่ 2 หาปริมาตรน้ำที่สนใจ (บวกที่เติม ลบที่ตักออก)",
      "ขั้นที่ 3 หาพื้นที่ฐาน = กว้าง × ยาว",
      "ขั้นที่ 4 ความสูงของน้ำ = ปริมาตรน้ำ ÷ พื้นที่ฐาน"
    ],
    fig: "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูปจำ ทรงสี่เหลี่ยมมุมฉากมีน้ำ ปริมาตรเท่ากับกว้างคูณยาวคูณสูง และความสูงน้ำเท่ากับปริมาตรหารด้วยพื้นที่ฐาน\"><polygon points=\"28,100 128,100 128,140 28,140\" fill=\"#d9c2f7\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"128,100 158,78 158,118 128,140\" fill=\"#d9c2f7\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"28,100 128,100 158,78 58,78\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><g fill=\"none\" stroke=\"#1B2540\" stroke-width=\"2\" stroke-linejoin=\"round\"><rect x=\"28\" y=\"52\" width=\"100\" height=\"88\"/><path d=\"M28 52 L58 30 L158 30 L128 52\"/><path d=\"M158 30 L158 118 L128 140\"/></g><text x=\"78\" y=\"158\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ยาว</text><text x=\"150\" y=\"142\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"start\">กว้าง</text><text x=\"14\" y=\"100\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">สูง</text><text x=\"244\" y=\"46\" fill=\"#c0392b\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">ปริมาตร</text><text x=\"244\" y=\"66\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">= กว้าง × ยาว × สูง</text><text x=\"244\" y=\"100\" fill=\"#c0392b\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">ความสูงของน้ำ</text><text x=\"244\" y=\"120\" fill=\"#1B2540\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\">= ปริมาตรน้ำ ÷ พื้นที่ฐาน</text><text x=\"160\" y=\"176\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">1 ลิตร = 1,000 ลูกบาศก์เซนติเมตร</text></svg>",
    trap: "ลืมแปลงลิตรเป็นลูกบาศก์เซนติเมตร และตอบ<b>ผลระหว่างทาง</b> เช่น โจทย์ถามความสูง แต่ตอบปริมาตร อ่านคำถามบรรทัดสุดท้ายอีกรอบก่อนตอบเสมอ",
    topics: {
      "bd-math": [
        "พื้นที่และปริมาตร"
      ],
      "ss-math": [
        "พื้นที่และปริมาตร"
      ]
    }
  },
  {
    id: "angle",
    name: "มุม เส้นขนาน และมุมภายในรูปสามเหลี่ยม/สี่เหลี่ยม",
    signal: [
      "ขนานกับ",
      "เส้นตัด",
      "มุมแย้ง",
      "รูปสี่เหลี่ยมด้านขนาน",
      "สามเหลี่ยมหน้าจั่ว",
      "หาค่า x"
    ],
    idea: "โจทย์มุมใช้กฎไม่กี่ข้อวนไปมา คือ <b>มุมแย้งของเส้นขนานเท่ากัน</b> <b>มุมบนเส้นตรงรวม 180°</b> และ<b>มุมในสามเหลี่ยมรวม 180°</b> หน้าที่ของเราคือหาให้เจอว่ามุมไหนเท่ากับมุมไหน",
    method: [
      "ขั้นที่ 1 เขียนขนาดมุมที่โจทย์ให้ลงบนรูปให้ครบทุกมุม",
      "ขั้นที่ 2 หาเส้นขนาน แล้วมองหารูปตัว Z (มุมแย้ง) หรือมุมบนเส้นตรง",
      "ขั้นที่ 3 เขียนสมการจากกฎที่เจอ แล้วแก้หาค่าที่ไม่รู้",
      "ขั้นที่ 4 ดูอีกรอบว่าโจทย์ถาม x หรือถามขนาดมุม"
    ],
    fig: "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูปจำ เส้นขนานสองเส้นมีเส้นตัด มุมแย้งเท่ากัน และมุมบนเส้นตรงรวมกันได้ 180 องศา\"><path d=\"M129.2 50 L107.2 50 A22 22 0 0 0 116.7 68.1 Z\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1\"/><path d=\"M80.8 120 L102.8 120 A22 22 0 0 0 93.3 101.9 Z\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1\"/><path d=\"M129.2 50 L116.7 68.1 A22 22 0 0 0 151.2 50 Z\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><line x1=\"20\" y1=\"50\" x2=\"200\" y2=\"50\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"20\" y1=\"120\" x2=\"200\" y2=\"120\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"150\" y1=\"20\" x2=\"60\" y2=\"150\" stroke=\"#1B2540\" stroke-width=\"2\"/><path d=\"M172 44 L180 50 L172 56 M172 114 L180 120 L172 126\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"212\" y=\"42\" width=\"11\" height=\"11\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"229\" y=\"52\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"start\">มุมแย้ง</text><text x=\"229\" y=\"70\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"start\">เท่ากัน</text><rect x=\"212\" y=\"98\" width=\"11\" height=\"11\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"229\" y=\"108\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"start\">มุมบนเส้นตรง</text><text x=\"229\" y=\"126\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"start\">รวม 180°</text><text x=\"160\" y=\"172\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">มุมภายในรูปสามเหลี่ยมรวมกันได้ 180°</text></svg>",
    trap: "หา x ได้แล้วรีบตอบเลย ทั้งที่โจทย์ถาม<b>ขนาดของมุม</b>หรือถาม x + y ต้องเอา x ไปแทนค่าต่ออีกขั้น",
    topics: {
      "bd-math": [
        "เรขาคณิต มุมและเส้นขนาน"
      ],
      "ss-math": [
        "เรขาคณิต มุมและเส้นขนาน"
      ]
    }
  },
  {
    id: "prob",
    name: "ความน่าจะเป็นและการนับจำนวนแบบ",
    signal: [
      "โอกาส",
      "สุ่มหยิบ",
      "ทอดลูกเต๋า",
      "มีกี่แบบ",
      "มากที่สุด / น้อยที่สุด"
    ],
    idea: "โอกาสคือ<b>เศษส่วน</b>ธรรมดา ตัวส่วนคือจำนวนแบบ<b>ทั้งหมด</b>ที่เกิดได้ ตัวเศษคือจำนวนแบบ<b>ที่เราอยากได้</b> งานของเราคือนับสองจำนวนนี้ให้ครบ ไม่ซ้ำ ไม่ตกหล่น",
    method: [
      "ขั้นที่ 1 นับว่าทั้งหมดเกิดได้กี่แบบ (เขียนรายการหรือวาดตาราง)",
      "ขั้นที่ 2 นับว่าแบบที่โจทย์สนใจมีกี่แบบ",
      "ขั้นที่ 3 โอกาส = แบบที่สนใจ ÷ แบบทั้งหมด",
      "ขั้นที่ 4 ถ้าเปรียบเทียบโอกาส ให้เทียบจำนวนแบบที่สนใจได้เลย"
    ],
    fig: "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูปจำ กล่องมีลูกบอล 5 ลูก เป็นสีม่วง 2 ลูก โอกาสหยิบได้สีม่วงคือ 2 ใน 5\"><text x=\"160\" y=\"24\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">โอกาส = จำนวนแบบที่อยากได้ ÷ จำนวนแบบทั้งหมด</text><rect x=\"40\" y=\"50\" width=\"160\" height=\"70\" rx=\"8\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><circle cx=\"62\" cy=\"85\" r=\"12\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><circle cx=\"91\" cy=\"85\" r=\"12\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><circle cx=\"120\" cy=\"85\" r=\"12\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"2\"/><circle cx=\"149\" cy=\"85\" r=\"12\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"2\"/><circle cx=\"178\" cy=\"85\" r=\"12\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"262\" y=\"70\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ทั้งหมด 5 ลูก</text><text x=\"262\" y=\"90\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">สีม่วง 2 ลูก</text><text x=\"262\" y=\"112\" fill=\"#c0392b\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">โอกาส = 2/5</text><text x=\"160\" y=\"148\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">นับ 2 อย่างให้ครบ</text><text x=\"160\" y=\"168\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">ทั้งหมดมีกี่แบบ และที่อยากได้มีกี่แบบ</text></svg>",
    trap: "ลืมว่าของ<b>ถูกหยิบออกไปแล้ว</b> จำนวนทั้งหมดจึงลดลง และลืมว่าลูกเต๋าสองลูก (1, 3) กับ (3, 1) เป็น<b>คนละแบบ</b>กัน",
    topics: {
      "bd-math": [
        "สถิติและความน่าจะเป็น"
      ],
      "ss-math": [
        "สถิติและความน่าจะเป็น"
      ]
    }
  }
);
(window.TUTOR.problems = window.TUTOR.problems || []).push(
  {
    id: "tm-area-1",
    type: "area",
    level: 1,
    title: "สี่เหลี่ยมเว้าครึ่งวงกลม",
    src: "แนวบดินทร ชุดที่ 1 ข้อ 18",
    ref: {
      sid: "bd-math",
      qid: "bd-ma-70n-18"
    },
    q: "รูปสี่เหลี่ยมผืนผ้ากว้าง 16 หน่วย สูง 12 หน่วย มีครึ่งวงกลมเส้นผ่านศูนย์กลาง 8 หน่วยอยู่บนด้านขวา (ส่วนสีขาว) พื้นที่ส่วนที่แรเงามีค่าเท่าใด (ตอบติด π)",
    fig: "<svg viewBox=\"0 0 300 204\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูปสี่เหลี่ยมผืนผ้ากว้าง 16 หน่วย สูง 12 หน่วย แรเงาทั้งรูป ยกเว้นครึ่งวงกลมเส้นผ่านศูนย์กลาง 8 หน่วยที่อยู่กึ่งกลางด้านขวา ซึ่งไม่แรเงา\"><rect x=\"50\" y=\"34\" width=\"192\" height=\"144\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><path d=\"M242 58 A48 48 0 0 0 242 154 Z\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"2\"/><g stroke=\"#1B2540\" stroke-width=\"1.5\"><line x1=\"252\" y1=\"58\" x2=\"252\" y2=\"154\"/><line x1=\"247\" y1=\"58\" x2=\"257\" y2=\"58\"/><line x1=\"247\" y1=\"154\" x2=\"257\" y2=\"154\"/></g><text x=\"146\" y=\"24\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">16 หน่วย</text><text x=\"26\" y=\"111\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">12</text><text x=\"272\" y=\"111\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">8</text></svg>",
    steps: [
      {
        kind: "ask",
        prompt: "ข้อนี้ให้เราหาอะไร",
        choices: [
          "พื้นที่ของครึ่งวงกลมสีขาว",
          "พื้นที่ส่วนที่แรเงา",
          "ความยาวรอบรูปสี่เหลี่ยมผืนผ้า"
        ],
        answer: 2,
        hints: [
          "อ่านประโยคสุดท้ายของโจทย์ ที่ขึ้นต้นว่า พื้นที่...",
          "โจทย์เขียนว่า พื้นที่ส่วนที่แรเงามีค่าเท่าใด"
        ],
        explain: "โจทย์ถาม<b>พื้นที่ส่วนที่แรเงา</b> คือส่วนสีม่วงในรูป<br>ครึ่งวงกลมสีขาวเป็นส่วนที่<b>ไม่นับ</b> เราจะต้องหาพื้นที่ของมันด้วยก็จริง แต่เป็นแค่ผลระหว่างทาง ไม่ใช่คำตอบ<br>โจทย์พูดถึงพื้นที่ ไม่ได้ถามความยาวรอบรูปเลย"
      },
      {
        kind: "given",
        prompt: "ครึ่งวงกลมมี<b>เส้นผ่านศูนย์กลาง</b> 8 หน่วย แล้ว<b>รัศมี</b>ของมันยาวกี่หน่วย",
        choices: [
          "8 หน่วย",
          "16 หน่วย",
          "4 หน่วย"
        ],
        answer: 3,
        hints: [
          "รัศมีคือระยะจากจุดศูนย์กลางไปถึงขอบ เส้นผ่านศูนย์กลางคือระยะจากขอบถึงขอบ",
          "รัศมี = เส้นผ่านศูนย์กลาง ÷ 2"
        ],
        explain: "เส้นผ่านศูนย์กลางลากจากขอบหนึ่ง ผ่านจุดศูนย์กลาง ไปถึงอีกขอบหนึ่ง จึงยาวเป็น <b>2 เท่า</b>ของรัศมี<br>รัศมี = 8 ÷ 2 = <b>4 หน่วย</b><br>ต้องหารัศมีก่อน เพราะสูตรพื้นที่วงกลมใช้<b>รัศมี</b> ไม่ได้ใช้เส้นผ่านศูนย์กลาง ถ้าเอา 8 ไปใส่สูตรเลย คำตอบจะผิดทันที",
        fig: "<svg viewBox=\"0 0 300 204\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูปเดิม เพิ่มเส้นรัศมีของครึ่งวงกลมยาว 4 หน่วย\"><rect x=\"50\" y=\"34\" width=\"192\" height=\"144\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><path d=\"M242 58 A48 48 0 0 0 242 154 Z\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"2\"/><g stroke=\"#1B2540\" stroke-width=\"1.5\"><line x1=\"252\" y1=\"58\" x2=\"252\" y2=\"154\"/><line x1=\"247\" y1=\"58\" x2=\"257\" y2=\"58\"/><line x1=\"247\" y1=\"154\" x2=\"257\" y2=\"154\"/></g><text x=\"146\" y=\"24\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">16 หน่วย</text><text x=\"26\" y=\"111\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">12</text><text x=\"272\" y=\"111\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">8</text><line x1=\"194\" y1=\"106\" x2=\"242\" y2=\"106\" stroke=\"#c0392b\" stroke-width=\"2\"/><circle cx=\"242\" cy=\"106\" r=\"3\" fill=\"#c0392b\"/><text x=\"218\" y=\"99\" fill=\"#c0392b\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">4</text><text x=\"146\" y=\"198\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">รัศมี = 8 ÷ 2 = 4 หน่วย</text></svg>"
      },
      {
        kind: "plan",
        prompt: "จะหาพื้นที่ส่วนที่แรเงาด้วยแผนไหน",
        choices: [
          "พื้นที่สี่เหลี่ยม + พื้นที่ครึ่งวงกลม",
          "พื้นที่สี่เหลี่ยม − พื้นที่วงกลมทั้งวง",
          "พื้นที่สี่เหลี่ยม − พื้นที่ครึ่งวงกลม"
        ],
        answer: 3,
        hints: [
          "ครึ่งวงกลมสีขาวอยู่ข้างในหรือข้างนอกรูปสี่เหลี่ยม",
          "ส่วนสีขาวเหมือนถูกเจาะออกจากสี่เหลี่ยม และมันมีแค่ครึ่งวง"
        ],
        explain: "ครึ่งวงกลมสีขาวอยู่<b>ข้างใน</b>รูปสี่เหลี่ยม เหมือนสี่เหลี่ยมถูกเจาะออกไปส่วนหนึ่ง<br>ส่วนแรเงา = <b>พื้นที่สี่เหลี่ยมทั้งรูป − พื้นที่ครึ่งวงกลม</b><br>ถ้าบวก จะได้พื้นที่มากกว่าสี่เหลี่ยมทั้งรูป ซึ่งเป็นไปไม่ได้<br>ถ้าลบวงกลมทั้งวง จะลบมากเกินไป เพราะในรูปมีแค่ครึ่งวง",
        fig: "<svg viewBox=\"0 0 300 204\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูปเดิม แยกเป็นสี่เหลี่ยมทั้งรูป 16 คูณ 12 และครึ่งวงกลมสีเหลืองที่ต้องลบออก\"><rect x=\"50\" y=\"34\" width=\"192\" height=\"144\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><path d=\"M242 58 A48 48 0 0 0 242 154 Z\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><g stroke=\"#1B2540\" stroke-width=\"1.5\"><line x1=\"252\" y1=\"58\" x2=\"252\" y2=\"154\"/><line x1=\"247\" y1=\"58\" x2=\"257\" y2=\"58\"/><line x1=\"247\" y1=\"154\" x2=\"257\" y2=\"154\"/></g><text x=\"146\" y=\"24\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">16 หน่วย</text><text x=\"26\" y=\"111\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">12</text><text x=\"272\" y=\"111\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">8</text><text x=\"122\" y=\"102\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">สี่เหลี่ยมทั้งรูป</text><text x=\"122\" y=\"122\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">16 × 12</text><text x=\"220\" y=\"111\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ลบออก</text></svg>"
      },
      {
        kind: "calc",
        prompt: "ครึ่งวงกลมรัศมี 4 หน่วย มีพื้นที่เท่าใด (ติด π ไว้)",
        choices: [
          "8π ตารางหน่วย",
          "16π ตารางหน่วย",
          "4π ตารางหน่วย"
        ],
        answer: 1,
        hints: [
          "พื้นที่วงกลมเต็มวง = π × รัศมี × รัศมี",
          "วงกลมเต็มวง = π × 4 × 4 = 16π แล้วครึ่งหนึ่งของ 16π คือเท่าไร"
        ],
        explain: "พื้นที่วงกลมเต็มวง = π × รัศมี × รัศมี = π × 4 × 4 = 16π<br>แต่รูปนี้เป็น<b>ครึ่ง</b>วงกลม จึงต้องหาร 2<br>16π ÷ 2 = <b>8π ตารางหน่วย</b><br>16π คือวงกลมเต็มวง (ลืมหาร 2) ส่วน 4π มาจากการคิด π × 4 เฉย ๆ ไม่ได้คูณรัศมีสองครั้ง"
      },
      {
        kind: "calc",
        prompt: "พื้นที่ส่วนที่แรเงาเท่ากับเท่าใด",
        choices: [
          "192 − 4π ตารางหน่วย",
          "192 − 16π ตารางหน่วย",
          "192 − 64π ตารางหน่วย",
          "192 − 8π ตารางหน่วย"
        ],
        answer: 4,
        hints: [
          "หาพื้นที่สี่เหลี่ยมผืนผ้าก่อน = กว้าง × สูง",
          "สี่เหลี่ยม = 16 × 12 = 192 แล้วลบด้วยพื้นที่ครึ่งวงกลมที่หาไว้"
        ],
        explain: "พื้นที่สี่เหลี่ยมผืนผ้า = 16 × 12 = <b>192</b> ตารางหน่วย<br>ลบส่วนที่ถูกเจาะ คือครึ่งวงกลม 8π<br>ส่วนแรเงา = <b>192 − 8π ตารางหน่วย</b><br>เราปล่อย π ไว้ได้เลย เพราะโจทย์ไม่ได้บอกให้แทนค่า π<br>192 − 16π คือลบวงกลมทั้งวง ส่วน 192 − 64π คือเอา 8 ไปเป็นรัศมี",
        fig: "<svg viewBox=\"0 0 300 204\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูปเดิม สี่เหลี่ยมทั้งรูปมีพื้นที่ 192 ครึ่งวงกลมมีพื้นที่ 8 พาย ส่วนแรเงาเท่ากับ 192 ลบ 8 พาย\"><rect x=\"50\" y=\"34\" width=\"192\" height=\"144\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><path d=\"M242 58 A48 48 0 0 0 242 154 Z\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><g stroke=\"#1B2540\" stroke-width=\"1.5\"><line x1=\"252\" y1=\"58\" x2=\"252\" y2=\"154\"/><line x1=\"247\" y1=\"58\" x2=\"257\" y2=\"58\"/><line x1=\"247\" y1=\"154\" x2=\"257\" y2=\"154\"/></g><text x=\"146\" y=\"24\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">16 หน่วย</text><text x=\"26\" y=\"111\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">12</text><text x=\"272\" y=\"111\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">8</text><text x=\"122\" y=\"111\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">192</text><text x=\"221\" y=\"111\" fill=\"#c0392b\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">8π</text><text x=\"146\" y=\"198\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ส่วนแรเงา = 192 − 8π ตารางหน่วย</text></svg>"
      }
    ],
    answer: "192 − 8π ตารางหน่วย",
    recap: [
      "รัศมี = 8 ÷ 2 = 4 หน่วย",
      "ครึ่งวงกลม = (π × 4 × 4) ÷ 2 = 8π",
      "สี่เหลี่ยม = 16 × 12 = 192",
      "ส่วนแรเงา = 192 − 8π ตารางหน่วย"
    ],
    trap: "เลข 8 ในรูปคือ<b>เส้นผ่านศูนย์กลาง</b> ไม่ใช่รัศมี และรูปเป็นแค่<b>ครึ่ง</b>วงกลม ต้องหาร 2 ทั้งสองจุด"
  },
  {
    id: "tm-area-2",
    type: "area",
    level: 2,
    title: "จัตุรัส ครึ่งวงกลม สามเหลี่ยม",
    src: "แนวสามเสน ชุดที่ 1 ข้อ 17",
    ref: {
      sid: "ss-math",
      qid: "ss-ma-69n-17"
    },
    q: "จากรูป ประกอบด้วยรูปสี่เหลี่ยมจัตุรัสยาวด้านละ 14 เซนติเมตร ครึ่งวงกลมรัศมี 7 เซนติเมตร และรูปสามเหลี่ยมมุมฉาก ส่วนที่แรเงามีพื้นที่กี่ตารางเซนติเมตร (กำหนด π ≈ 22/7)",
    fig: "<svg viewBox=\"0 0 340 248\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูปสี่เหลี่ยมจัตุรัสยาวด้านละ 14 เซนติเมตร มีครึ่งวงกลมรัศมี 7 เซนติเมตรต่ออยู่ด้านบน และรูปสามเหลี่ยมมุมฉากต่ออยู่ด้านขวา ฐานยาว 8 เซนติเมตร แรเงาทั้งรูป\"><path d=\"M60 80 A70 70 0 0 1 200 80 L280 220 L60 220 Z\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><g stroke=\"#1B2540\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" fill=\"none\"><line x1=\"60\" y1=\"80\" x2=\"200\" y2=\"80\"/><line x1=\"200\" y1=\"80\" x2=\"200\" y2=\"220\"/></g><path d=\"M70 80 V90 H60 M190 220 V210 H200 M200 210 H210 V220 M60 210 H70 V220\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"1.3\"/><text x=\"130\" y=\"238\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">14 ซม.</text><text x=\"240\" y=\"238\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">8 ซม.</text><text x=\"32\" y=\"155\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">14 ซม.</text><line x1=\"130\" y1=\"80\" x2=\"80.5\" y2=\"30.5\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"130\" cy=\"80\" r=\"2.5\" fill=\"#1B2540\"/><text x=\"146\" y=\"60\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">7 ซม.</text></svg>",
    steps: [
      {
        kind: "ask",
        prompt: "ส่วนที่แรเงาในรูปนี้ คือส่วนไหน",
        choices: [
          "เฉพาะรูปสี่เหลี่ยมจัตุรัส",
          "ทั้งรูป คือทั้ง 3 ชิ้นรวมกัน",
          "ทั้งรูป ยกเว้นครึ่งวงกลม"
        ],
        answer: 2,
        hints: [
          "ดูสีในรูป มีส่วนไหนเป็นสีขาวบ้างไหม",
          "ทั้งรูปเป็นสีม่วงหมด ไม่มีส่วนไหนถูกเว้นไว้"
        ],
        explain: "ในรูปไม่มีส่วนสีขาวเลย ส่วนที่แรเงาจึงเป็น<b>ทั้งรูป</b><br>และโจทย์บอกว่ารูปนี้ประกอบด้วย 3 ชิ้น คือ สี่เหลี่ยมจัตุรัส ครึ่งวงกลม และสามเหลี่ยมมุมฉาก<br>ข้อนี้จึงเป็นโจทย์แบบ<b>รูปต่อกัน</b> ไม่ใช่รูปถูกเจาะ"
      },
      {
        kind: "given",
        prompt: "รูปสามเหลี่ยมมุมฉากมีฐานยาว 8 ซม. แล้ว<b>สูง</b>กี่เซนติเมตร",
        choices: [
          "8 ซม.",
          "7 ซม.",
          "14 ซม."
        ],
        answer: 3,
        hints: [
          "โจทย์ไม่ได้เขียนความสูงของสามเหลี่ยมไว้ตรง ๆ ลองดูว่าด้านตั้งของมันติดอยู่กับรูปไหน",
          "ด้านตั้งของสามเหลี่ยมคือด้านเดียวกับด้านของสี่เหลี่ยมจัตุรัส"
        ],
        explain: "ด้านตั้งของสามเหลี่ยม (เส้นประ) เป็น<b>เส้นเดียวกับด้านขวาของสี่เหลี่ยมจัตุรัส</b><br>สี่เหลี่ยมจัตุรัสยาวด้านละ 14 ซม. สามเหลี่ยมจึงสูง <b>14 ซม.</b><br>โจทย์รูปประกอบชอบซ่อนความยาวไว้แบบนี้ ถ้าหาตัวเลขไม่เจอ ให้ดูว่าด้านนั้นใช้ร่วมกับรูปไหน",
        fig: "<svg viewBox=\"0 0 340 248\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูปเดิม เน้นด้านตั้งของรูปสามเหลี่ยมซึ่งเป็นด้านเดียวกับสี่เหลี่ยมจัตุรัส ยาว 14 เซนติเมตร\"><path d=\"M60 80 A70 70 0 0 1 200 80 L280 220 L60 220 Z\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><g stroke=\"#1B2540\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" fill=\"none\"><line x1=\"60\" y1=\"80\" x2=\"200\" y2=\"80\"/><line x1=\"200\" y1=\"80\" x2=\"200\" y2=\"220\"/></g><path d=\"M70 80 V90 H60 M190 220 V210 H200 M200 210 H210 V220 M60 210 H70 V220\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"1.3\"/><text x=\"130\" y=\"238\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">14 ซม.</text><text x=\"240\" y=\"238\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">8 ซม.</text><text x=\"32\" y=\"155\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">14 ซม.</text><line x1=\"130\" y1=\"80\" x2=\"80.5\" y2=\"30.5\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"130\" cy=\"80\" r=\"2.5\" fill=\"#1B2540\"/><text x=\"146\" y=\"60\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">7 ซม.</text><line x1=\"200\" y1=\"80\" x2=\"200\" y2=\"220\" stroke=\"#c0392b\" stroke-width=\"3\"/><text x=\"216\" y=\"168\" fill=\"#c0392b\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">14</text><text x=\"244\" y=\"112\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"start\">สูง 14 ซม.</text><text x=\"250\" y=\"130\" fill=\"#1B2540\" font-size=\"12\" text-anchor=\"start\">เท่าด้านจัตุรัส</text></svg>"
      },
      {
        kind: "plan",
        prompt: "จะหาพื้นที่ทั้งรูปด้วยแผนไหน",
        choices: [
          "จัตุรัส + ครึ่งวงกลม + สามเหลี่ยม",
          "จัตุรัส + วงกลมทั้งวง + สามเหลี่ยม",
          "จัตุรัส − ครึ่งวงกลม + สามเหลี่ยม"
        ],
        answer: 1,
        hints: [
          "3 ชิ้นนี้วางต่อกัน หรือซ้อนทับกัน",
          "ชิ้นส่วนวางต่อกันโดยไม่ทับกัน จึงเอาพื้นที่มาบวกกัน และด้านบนเป็นแค่ครึ่งวง"
        ],
        explain: "ทั้ง 3 ชิ้นวาง<b>ต่อกัน</b>โดยไม่ทับกัน พื้นที่ทั้งรูปจึงเป็นผล<b>บวก</b>ของทั้ง 3 ชิ้น<br>พื้นที่ = จัตุรัส + ครึ่งวงกลม + สามเหลี่ยม<br>ด้านบนเป็น<b>ครึ่ง</b>วงกลม อย่าใช้วงกลมทั้งวง<br>และครึ่งวงกลมต่ออยู่ด้านนอกของจัตุรัส ไม่ได้เจาะเข้าไป จึงไม่ต้องลบ",
        fig: "<svg viewBox=\"0 0 340 248\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูปเดิม แยกเป็น 3 ชิ้น คือครึ่งวงกลม สี่เหลี่ยมจัตุรัส และสามเหลี่ยม\"><path d=\"M60 80 A70 70 0 0 1 200 80 Z\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"60\" y=\"80\" width=\"140\" height=\"140\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><polygon points=\"200,80 280,220 200,220\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><path d=\"M70 80 V90 H60 M190 220 V210 H200 M200 210 H210 V220 M60 210 H70 V220\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"1.3\"/><text x=\"130\" y=\"238\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">14 ซม.</text><text x=\"240\" y=\"238\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">8 ซม.</text><text x=\"32\" y=\"155\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">14 ซม.</text><text x=\"130\" y=\"56\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">ครึ่งวงกลม</text><text x=\"130\" y=\"155\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">สี่เหลี่ยมจัตุรัส</text><text x=\"250\" y=\"124\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"start\">สามเหลี่ยม</text><text x=\"130\" y=\"100\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">รัศมี 7</text></svg>"
      },
      {
        kind: "calc",
        prompt: "ครึ่งวงกลมรัศมี 7 ซม. มีพื้นที่กี่ตารางเซนติเมตร (π ≈ 22/7)",
        choices: [
          "154",
          "77",
          "44"
        ],
        answer: 2,
        hints: [
          "วงกลมเต็มวง = 22/7 × 7 × 7 เลข 7 ตัวหนึ่งตัดกับตัวส่วนได้",
          "วงกลมเต็มวง = 22 × 7 = 154 แล้วหาร 2"
        ],
        explain: "วงกลมเต็มวง = <sup>22</sup>/<sub>7</sub> × 7 × 7 = 22 × 7 = 154 ตร.ซม. (7 ตัวหนึ่งตัดกับตัวส่วน 7)<br>ครึ่งวงกลม = 154 ÷ 2 = <b>77 ตร.ซม.</b><br>154 คือวงกลมเต็มวง ส่วน 44 คือความยาวรอบวง (2 × <sup>22</sup>/<sub>7</sub> × 7) ซึ่งเป็นคนละสูตรกัน<br>ส่วนสี่เหลี่ยมจัตุรัสคิดง่าย 14 × 14 = <b>196 ตร.ซม.</b>"
      },
      {
        kind: "calc",
        prompt: "หาพื้นที่สามเหลี่ยม แล้วรวมทั้ง 3 ชิ้น ส่วนที่แรเงามีพื้นที่กี่ตารางเซนติเมตร",
        choices: [
          "406",
          "385",
          "273",
          "329"
        ],
        answer: 4,
        hints: [
          "พื้นที่สามเหลี่ยม = 1/2 × ฐาน × สูง โดยฐาน 8 สูง 14",
          "สามเหลี่ยม = 1/2 × 8 × 14 = 56 แล้วคิด 196 + 77 + 56"
        ],
        explain: "สามเหลี่ยม = <sup>1</sup>/<sub>2</sub> × ฐาน × สูง = <sup>1</sup>/<sub>2</sub> × 8 × 14 = <b>56 ตร.ซม.</b><br>ต้องคูณ <sup>1</sup>/<sub>2</sub> เพราะสามเหลี่ยมมุมฉากคือครึ่งหนึ่งของสี่เหลี่ยมผืนผ้าขนาด 8 × 14<br>รวมทั้งรูป = 196 + 77 + 56 = <b>329 ตร.ซม.</b><br>406 คือใช้วงกลมเต็มวง 385 คือลืม <sup>1</sup>/<sub>2</sub> ของสามเหลี่ยม 273 คือลืมบวกสามเหลี่ยม",
        fig: "<svg viewBox=\"0 0 340 248\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูปเดิม ครึ่งวงกลมมีพื้นที่ 77 สี่เหลี่ยมจัตุรัส 196 สามเหลี่ยม 56 รวม 329 ตารางเซนติเมตร\"><path d=\"M60 80 A70 70 0 0 1 200 80 Z\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"60\" y=\"80\" width=\"140\" height=\"140\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><polygon points=\"200,80 280,220 200,220\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><path d=\"M70 80 V90 H60 M190 220 V210 H200 M200 210 H210 V220 M60 210 H70 V220\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"1.3\"/><text x=\"130\" y=\"238\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">14 ซม.</text><text x=\"240\" y=\"238\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">8 ซม.</text><text x=\"32\" y=\"155\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">14 ซม.</text><text x=\"130\" y=\"56\" fill=\"#c0392b\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">77</text><text x=\"130\" y=\"155\" fill=\"#c0392b\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">196</text><text x=\"220\" y=\"196\" fill=\"#c0392b\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">56</text><text x=\"250\" y=\"108\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"start\">รวม</text><text x=\"250\" y=\"126\" fill=\"#c0392b\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"start\">329</text><text x=\"250\" y=\"144\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"start\">ตร.ซม.</text></svg>"
      }
    ],
    answer: "329 ตารางเซนติเมตร",
    recap: [
      "จัตุรัส = 14 × 14 = 196 ตร.ซม.",
      "ครึ่งวงกลม = (22/7 × 7 × 7) ÷ 2 = 77 ตร.ซม.",
      "สามเหลี่ยม = 1/2 × 8 × 14 = 56 ตร.ซม.",
      "รวม 196 + 77 + 56 = 329 ตร.ซม."
    ],
    trap: "ความสูงของสามเหลี่ยมไม่ได้เขียนไว้ ต้องเห็นว่ามันคือ<b>ด้านของจัตุรัส 14 ซม.</b> และอย่าลืม <sup>1</sup>/<sub>2</sub> ทั้งของครึ่งวงกลมและของสามเหลี่ยม"
  },
  {
    id: "tm-area-3",
    type: "area",
    level: 3,
    title: "สวนคางหมูกับบ่อน้ำวงกลม",
    src: "โจทย์ฝึกเพิ่ม",
    q: "สวนหย่อมแห่งหนึ่งเป็นรูปสี่เหลี่ยมคางหมู มีด้านคู่ขนานยาว 20 เมตร และ 34 เมตร ด้านคู่ขนานอยู่ห่างกัน 14 เมตร ในสวนมีบ่อน้ำรูปวงกลม ซึ่งขอบบ่อแตะด้านคู่ขนานทั้งสองด้านพอดี พื้นที่ส่วนที่เหลือปลูกหญ้า (ส่วนที่แรเงา) พื้นที่ที่ปลูกหญ้าเป็นกี่ตารางเมตร (กำหนด π ≈ 22/7)",
    fig: "<svg viewBox=\"0 0 320 190\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"สวนรูปสี่เหลี่ยมคางหมู ด้านคู่ขนานยาว 20 เมตร และ 34 เมตร ห่างกัน 14 เมตร มีบ่อน้ำวงกลมอยู่ข้างใน ขอบบ่อแตะด้านคู่ขนานทั้งสองด้าน ส่วนที่เหลือแรเงาเป็นหญ้า\"><polygon points=\"40,40 180,40 278,138 40,138\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><circle cx=\"110\" cy=\"89\" r=\"49\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"2\"/><path d=\"M40 50 H50 V40 M40 128 H50 V138\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"1.3\"/><text x=\"110\" y=\"30\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">20 ม.</text><text x=\"159\" y=\"158\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">34 ม.</text><text x=\"18\" y=\"94\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">14</text><text x=\"18\" y=\"110\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ม.</text><text x=\"110\" y=\"94\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">บ่อน้ำ</text><text x=\"214\" y=\"118\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">หญ้า</text></svg>",
    steps: [
      {
        kind: "ask",
        prompt: "ข้อนี้ให้เราหาอะไร",
        choices: [
          "พื้นที่ของบ่อน้ำ",
          "พื้นที่ของสวนทั้งหมด",
          "พื้นที่ส่วนที่ปลูกหญ้า"
        ],
        answer: 3,
        hints: [
          "ดูประโยคสุดท้ายของโจทย์",
          "โจทย์ถามว่า พื้นที่ที่ปลูกหญ้าเป็นกี่ตารางเมตร"
        ],
        explain: "โจทย์ถาม<b>พื้นที่ส่วนที่ปลูกหญ้า</b> คือส่วนสีม่วงในรูป<br>พื้นที่สวนทั้งหมดและพื้นที่บ่อน้ำเป็นของที่เราต้องหาระหว่างทาง ยังไม่ใช่คำตอบ<br>โจทย์ยาวแบบนี้ไม่ต้องตกใจ อ่านคำถามบรรทัดสุดท้ายก่อน แล้วค่อยย้อนเก็บข้อมูล"
      },
      {
        kind: "given",
        prompt: "ขอบบ่อ<b>แตะด้านคู่ขนานทั้งสองด้านพอดี</b> และด้านคู่ขนานห่างกัน 14 เมตร บ่อน้ำมีรัศมีกี่เมตร",
        choices: [
          "14 เมตร",
          "7 เมตร",
          "10 เมตร"
        ],
        answer: 2,
        hints: [
          "วงกลมแตะทั้งด้านบนและด้านล่าง แปลว่าความกว้างของวงกลมเท่ากับระยะระหว่างสองด้านนั้น",
          "เส้นผ่านศูนย์กลาง = 14 เมตร แล้วรัศมีเป็นครึ่งหนึ่ง"
        ],
        explain: "วงกลมแตะทั้งด้านบนและด้านล่างพอดี แปลว่าวงกลม<b>สูงเต็ม</b>ช่องว่างระหว่างสองด้านนั้น<br>เส้นผ่านศูนย์กลาง = ระยะห่างของด้านคู่ขนาน = 14 เมตร<br>รัศมี = 14 ÷ 2 = <b>7 เมตร</b><br>โจทย์ไม่ได้บอกรัศมีตรง ๆ แต่ซ่อนไว้ในคำว่า แตะพอดี ถ้าตอบ 14 คือเอาเส้นผ่านศูนย์กลางมาเป็นรัศมี",
        fig: "<svg viewBox=\"0 0 320 190\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูปเดิม ลากเส้นผ่านศูนย์กลางของบ่อจากด้านบนถึงด้านล่าง ยาว 14 เมตร รัศมี 7 เมตร\"><polygon points=\"40,40 180,40 278,138 40,138\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><circle cx=\"110\" cy=\"89\" r=\"49\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"2\"/><path d=\"M40 50 H50 V40 M40 128 H50 V138\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"1.3\"/><text x=\"110\" y=\"30\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">20 ม.</text><text x=\"159\" y=\"158\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">34 ม.</text><text x=\"18\" y=\"94\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">14</text><text x=\"18\" y=\"110\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ม.</text><line x1=\"110\" y1=\"40\" x2=\"110\" y2=\"138\" stroke=\"#c0392b\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><circle cx=\"110\" cy=\"89\" r=\"3\" fill=\"#c0392b\"/><text x=\"122\" y=\"70\" fill=\"#c0392b\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">7</text><text x=\"122\" y=\"118\" fill=\"#c0392b\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">7</text><text x=\"160\" y=\"182\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">เส้นผ่านศูนย์กลาง = 14 ม. รัศมี = 7 ม.</text></svg>"
      },
      {
        kind: "plan",
        prompt: "จะหาพื้นที่ปลูกหญ้าด้วยแผนไหน",
        choices: [
          "พื้นที่คางหมู − พื้นที่วงกลม",
          "พื้นที่คางหมู − พื้นที่ครึ่งวงกลม",
          "34 × 14 − พื้นที่วงกลม"
        ],
        answer: 1,
        hints: [
          "บ่อน้ำอยู่ข้างในสวน และเป็นวงกลมเต็มวง",
          "ส่วนที่เหลือ = รูปใหญ่ทั้งรูป − ส่วนที่ไม่ใช่หญ้า และรูปใหญ่เป็นคางหมู ไม่ใช่สี่เหลี่ยมผืนผ้า"
        ],
        explain: "บ่อน้ำอยู่<b>ข้างใน</b>สวน หญ้าคือส่วนที่เหลือ<br>พื้นที่หญ้า = <b>พื้นที่คางหมูทั้งรูป − พื้นที่วงกลม</b><br>บ่อเป็นวงกลม<b>เต็มวง</b> จึงไม่ต้องหาร 2<br>34 × 14 เป็นพื้นที่ของสี่เหลี่ยมผืนผ้า แต่สวนนี้ด้านบนสั้นกว่าด้านล่าง จึงต้องใช้สูตรคางหมู",
        fig: "<svg viewBox=\"0 0 320 190\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูปเดิม ส่วนแรเงาเท่ากับรูปคางหมูทั้งรูปลบด้วยวงกลมสีเหลือง\"><polygon points=\"40,40 180,40 278,138 40,138\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><circle cx=\"110\" cy=\"89\" r=\"49\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><path d=\"M40 50 H50 V40 M40 128 H50 V138\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"1.3\"/><text x=\"110\" y=\"30\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">20 ม.</text><text x=\"159\" y=\"158\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">34 ม.</text><text x=\"18\" y=\"94\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">14</text><text x=\"18\" y=\"110\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ม.</text><text x=\"110\" y=\"94\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ลบออก</text><text x=\"208\" y=\"112\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">คางหมู</text><text x=\"160\" y=\"182\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ส่วนแรเงา = คางหมู − วงกลม</text></svg>"
      },
      {
        kind: "calc",
        prompt: "สวนรูปคางหมู ด้านคู่ขนานยาว 20 ม. และ 34 ม. สูง 14 ม. มีพื้นที่กี่ตารางเมตร",
        choices: [
          "756",
          "476",
          "378"
        ],
        answer: 3,
        hints: [
          "พื้นที่คางหมู = 1/2 × ผลบวกของด้านคู่ขนาน × สูง",
          "1/2 × (20 + 34) × 14 = 1/2 × 54 × 14"
        ],
        explain: "พื้นที่คางหมู = <sup>1</sup>/<sub>2</sub> × ผลบวกของด้านคู่ขนาน × สูง<br>= <sup>1</sup>/<sub>2</sub> × (20 + 34) × 14 = <sup>1</sup>/<sub>2</sub> × 54 × 14 = 27 × 14 = <b>378 ตร.ม.</b><br>ที่ต้องบวกด้านคู่ขนานแล้วหาร 2 เพราะเป็นการหา<b>ความยาวเฉลี่ย</b>ของด้านบนกับด้านล่าง (27 เมตร)<br>756 คือลืม <sup>1</sup>/<sub>2</sub> ส่วน 476 คือ 34 × 14 คิดเป็นสี่เหลี่ยมผืนผ้า"
      },
      {
        kind: "calc",
        prompt: "บ่อน้ำรัศมี 7 เมตร (π ≈ 22/7) พื้นที่ปลูกหญ้าเป็นกี่ตารางเมตร",
        choices: [
          "301",
          "224",
          "334",
          "602"
        ],
        answer: 2,
        hints: [
          "พื้นที่วงกลม = 22/7 × 7 × 7",
          "วงกลม = 154 แล้วคิด 378 − 154"
        ],
        explain: "พื้นที่บ่อน้ำ = <sup>22</sup>/<sub>7</sub> × 7 × 7 = 22 × 7 = <b>154 ตร.ม.</b><br>พื้นที่หญ้า = 378 − 154 = <b>224 ตร.ม.</b><br>301 คือลบแค่ครึ่งวงกลม (77) 334 คือลบความยาวรอบวง (44) ซึ่งไม่ใช่พื้นที่ 602 คือใช้พื้นที่คางหมูที่ลืม <sup>1</sup>/<sub>2</sub>",
        fig: "<svg viewBox=\"0 0 320 190\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูปเดิม คางหมูทั้งรูปมีพื้นที่ 378 วงกลม 154 ส่วนแรเงา 224 ตารางเมตร\"><polygon points=\"40,40 180,40 278,138 40,138\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><circle cx=\"110\" cy=\"89\" r=\"49\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><path d=\"M40 50 H50 V40 M40 128 H50 V138\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"1.3\"/><text x=\"110\" y=\"30\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">20 ม.</text><text x=\"159\" y=\"158\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">34 ม.</text><text x=\"18\" y=\"94\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">14</text><text x=\"18\" y=\"110\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ม.</text><text x=\"110\" y=\"94\" fill=\"#c0392b\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">154</text><text x=\"207\" y=\"114\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ทั้งรูป 378</text><text x=\"160\" y=\"182\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">378 − 154 = 224 ตารางเมตร</text></svg>"
      }
    ],
    answer: "224 ตารางเมตร",
    recap: [
      "รัศมีบ่อ = 14 ÷ 2 = 7 ม.",
      "คางหมู = 1/2 × (20 + 34) × 14 = 378 ตร.ม.",
      "วงกลม = 22/7 × 7 × 7 = 154 ตร.ม.",
      "หญ้า = 378 − 154 = 224 ตร.ม."
    ],
    trap: "รัศมีไม่ได้เขียนไว้ ต้องแปลคำว่า<b>แตะด้านคู่ขนานทั้งสองด้านพอดี</b>ให้ได้ว่าเส้นผ่านศูนย์กลาง = 14 เมตร แล้วอย่าลืมหาร 2"
  },
  {
    id: "tm-volume-1",
    type: "volume",
    level: 1,
    title: "น้ำกระเจี๊ยบเหลือสูงเท่าไร",
    src: "แนวบดินทร ชุดที่ 1 ข้อ 16",
    ref: {
      sid: "bd-math",
      qid: "bd-ma-70n-16"
    },
    q: "ชมรมแม่บ้านผสมน้ำกระเจี๊ยบขายในงานโรงเรียน โดยเทน้ำกระเจี๊ยบเข้มข้น 3 ลิตร น้ำเปล่า 20 ลิตร และน้ำเชื่อม 1.6 ลิตร ลงในภาชนะทรงสี่เหลี่ยมมุมฉากที่มีฐานกว้าง 30 เซนติเมตร ยาว 40 เซนติเมตร ถ้าตักแบ่งใส่ขวด ขวดละ 600 ลูกบาศก์เซนติเมตร ไปแล้ว 25 ขวด น้ำกระเจี๊ยบที่เหลือในภาชนะสูงกี่เซนติเมตร (1 ลิตร = 1,000 ลูกบาศก์เซนติเมตร)",
    fig: "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"ภาชนะทรงสี่เหลี่ยมมุมฉาก ฐานกว้าง 30 เซนติเมตร ยาว 40 เซนติเมตร มีน้ำเหลืออยู่ก้นภาชนะ ยังไม่รู้ความสูงของน้ำ\"><polygon points=\"44,120 174,120 174,146 44,146\" fill=\"#d9c2f7\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"174,120 210,96 210,122 174,146\" fill=\"#d9c2f7\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"44,120 174,120 210,96 80,96\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><g fill=\"none\" stroke=\"#1B2540\" stroke-width=\"2\" stroke-linejoin=\"round\"><rect x=\"44\" y=\"46\" width=\"130\" height=\"100\"/><path d=\"M44 46 L80 22 L210 22 L174 46\"/><path d=\"M210 22 L210 122 L174 146\"/></g><text x=\"109\" y=\"166\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">40 ซม.</text><text x=\"216\" y=\"146\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"start\">30 ซม.</text><path d=\"M34 120 H28 V146 H34\" fill=\"none\" stroke=\"#c0392b\" stroke-width=\"1.5\"/><text x=\"14\" y=\"138\" fill=\"#c0392b\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">?</text><text x=\"266\" y=\"60\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">น้ำที่เหลือ</text><text x=\"266\" y=\"78\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">สูงกี่ ซม.</text></svg>",
    steps: [
      {
        kind: "ask",
        prompt: "ข้อนี้ให้เราหาอะไร",
        choices: [
          "ปริมาตรของน้ำกระเจี๊ยบที่เหลือ",
          "ความสูงของน้ำกระเจี๊ยบที่เหลือในภาชนะ",
          "จำนวนขวดที่ตักได้ทั้งหมด"
        ],
        answer: 2,
        hints: [
          "ดูประโยคสุดท้าย และดูหน่วยที่โจทย์ถาม",
          "โจทย์ถามว่า สูงกี่เซนติเมตร"
        ],
        explain: "โจทย์ถามว่าน้ำที่เหลือ<b>สูงกี่เซนติเมตร</b> คือถามความสูง<br>ปริมาตรน้ำที่เหลือเป็นของที่ต้องหาก่อนก็จริง แต่ยังไม่ใช่คำตอบ<br>สังเกตหน่วยช่วยได้ คำตอบข้อนี้ต้องเป็นเซนติเมตร ไม่ใช่ลูกบาศก์เซนติเมตร"
      },
      {
        kind: "given",
        prompt: "น้ำทั้งหมดที่เทลงในภาชนะ รวมแล้วเป็นกี่ลูกบาศก์เซนติเมตร",
        choices: [
          "24.6 ลบ.ซม.",
          "2,460 ลบ.ซม.",
          "24,600 ลบ.ซม."
        ],
        answer: 3,
        hints: [
          "บวกน้ำ 3 อย่างเข้าด้วยกันก่อน จะได้หน่วยเป็นลิตร",
          "3 + 20 + 1.6 = 24.6 ลิตร แล้วคูณ 1,000 เพื่อเปลี่ยนเป็น ลบ.ซม."
        ],
        explain: "รวมน้ำที่เท 3 + 20 + 1.6 = 24.6 ลิตร<br>1 ลิตร = 1,000 ลบ.ซม. จึงคูณ 1,000 ได้ 24.6 × 1,000 = <b>24,600 ลบ.ซม.</b><br>ต้องแปลงหน่วยก่อน เพราะขนาดภาชนะและขนาดขวดเป็น<b>เซนติเมตร</b>ทั้งหมด หน่วยต้องเป็นพวกเดียวกันจึงจะบวกลบคูณหารกันได้<br>24.6 คือยังไม่ได้แปลง ส่วน 2,460 คือคูณแค่ 100",
        fig: "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"ภาชนะเดิมตอนเทน้ำครบ น้ำทั้งหมด 24.6 ลิตร เท่ากับ 24,600 ลูกบาศก์เซนติเมตร\"><polygon points=\"44,79 174,79 174,146 44,146\" fill=\"#d9c2f7\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"174,79 210,55 210,122 174,146\" fill=\"#d9c2f7\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"44,79 174,79 210,55 80,55\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><g fill=\"none\" stroke=\"#1B2540\" stroke-width=\"2\" stroke-linejoin=\"round\"><rect x=\"44\" y=\"46\" width=\"130\" height=\"100\"/><path d=\"M44 46 L80 22 L210 22 L174 46\"/><path d=\"M210 22 L210 122 L174 146\"/></g><text x=\"109\" y=\"166\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">40 ซม.</text><text x=\"216\" y=\"146\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"start\">30 ซม.</text><text x=\"109\" y=\"118\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">น้ำทั้งหมด</text><text x=\"266\" y=\"52\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">3 + 20 + 1.6</text><text x=\"266\" y=\"70\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">= 24.6 ลิตร</text><text x=\"266\" y=\"90\" fill=\"#c0392b\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">= 24,600</text><text x=\"266\" y=\"108\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ลบ.ซม.</text></svg>"
      },
      {
        kind: "plan",
        prompt: "ถ้ารู้ปริมาตรน้ำที่เหลือแล้ว จะหาความสูงของน้ำได้อย่างไร",
        choices: [
          "ปริมาตรน้ำที่เหลือ ÷ พื้นที่ฐาน",
          "ปริมาตรน้ำที่เหลือ × พื้นที่ฐาน",
          "ปริมาตรน้ำทั้งหมด ÷ พื้นที่ฐาน"
        ],
        answer: 1,
        hints: [
          "ปริมาตร = พื้นที่ฐาน × สูง ลองย้อนสูตรนี้ดู",
          "ถ้า ปริมาตร = ฐาน × สูง แล้ว สูง = ปริมาตร ÷ ฐาน และต้องใช้น้ำที่เหลือ ไม่ใช่น้ำทั้งหมด"
        ],
        explain: "น้ำในภาชนะเป็นทรงสี่เหลี่ยมมุมฉาก ปริมาตร = พื้นที่ฐาน × สูง<br>ย้อนกลับจึงได้ <b>สูง = ปริมาตร ÷ พื้นที่ฐาน</b><br>และต้องใช้ปริมาตรของ<b>น้ำที่เหลือ</b> เพราะโจทย์ถามหลังตักออกไปแล้ว<br>ถ้าใช้น้ำทั้งหมด จะได้ความสูงตอนก่อนตัก"
      },
      {
        kind: "calc",
        prompt: "ตักออก 25 ขวด ขวดละ 600 ลบ.ซม. น้ำที่เหลือในภาชนะมีกี่ลูกบาศก์เซนติเมตร",
        choices: [
          "15,000",
          "9,600",
          "24,000"
        ],
        answer: 2,
        hints: [
          "หาน้ำที่ตักออกทั้งหมดก่อน = จำนวนขวด × ปริมาตรต่อขวด",
          "ตักออก 25 × 600 = 15,000 แล้วเอา 24,600 ลบออก"
        ],
        explain: "น้ำที่ตักออก = 25 × 600 = 15,000 ลบ.ซม.<br>น้ำที่เหลือ = 24,600 − 15,000 = <b>9,600 ลบ.ซม.</b><br>15,000 คือน้ำที่ตักออก ยังไม่ใช่น้ำที่เหลือ<br>24,000 คือลบออกแค่ขวดเดียว ลืมว่าตักไป 25 ขวด",
        fig: "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"ภาชนะเดิมหลังตักออก 15,000 ลูกบาศก์เซนติเมตร เหลือน้ำ 9,600 ลูกบาศก์เซนติเมตร\"><polygon points=\"44,120 174,120 174,146 44,146\" fill=\"#d9c2f7\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"174,120 210,96 210,122 174,146\" fill=\"#d9c2f7\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"44,120 174,120 210,96 80,96\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><g fill=\"none\" stroke=\"#1B2540\" stroke-width=\"2\" stroke-linejoin=\"round\"><rect x=\"44\" y=\"46\" width=\"130\" height=\"100\"/><path d=\"M44 46 L80 22 L210 22 L174 46\"/><path d=\"M210 22 L210 122 L174 146\"/></g><text x=\"109\" y=\"166\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">40 ซม.</text><text x=\"216\" y=\"146\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"start\">30 ซม.</text><path d=\"M34 120 H28 V146 H34\" fill=\"none\" stroke=\"#c0392b\" stroke-width=\"1.5\"/><text x=\"14\" y=\"138\" fill=\"#c0392b\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">?</text><text x=\"266\" y=\"40\" fill=\"#1B2540\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\">ตักออก 25 × 600</text><text x=\"266\" y=\"58\" fill=\"#1B2540\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\">= 15,000</text><text x=\"266\" y=\"84\" fill=\"#c0392b\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">เหลือ 9,600</text><text x=\"266\" y=\"102\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ลบ.ซม.</text></svg>"
      },
      {
        kind: "calc",
        prompt: "ฐานกว้าง 30 ซม. ยาว 40 ซม. น้ำที่เหลือ 9,600 ลบ.ซม. สูงกี่เซนติเมตร",
        choices: [
          "20.5",
          "12.5",
          "16",
          "8"
        ],
        answer: 4,
        hints: [
          "หาพื้นที่ฐานก่อน = กว้าง × ยาว",
          "พื้นที่ฐาน = 30 × 40 = 1,200 แล้วคิด 9,600 ÷ 1,200"
        ],
        explain: "พื้นที่ฐาน = 30 × 40 = 1,200 ตร.ซม.<br>ความสูง = 9,600 ÷ 1,200 = <b>8 ซม.</b><br>ตรวจย้อน: 1,200 × 8 = 9,600 ตรงกับน้ำที่เหลือ<br>20.5 คือความสูงก่อนตัก (24,600 ÷ 1,200) 12.5 คือเอาน้ำที่ตักออกไปหาร (15,000 ÷ 1,200) 16 คือหารด้วย 600",
        fig: "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"ภาชนะเดิม พื้นที่ฐาน 1,200 ตารางเซนติเมตร น้ำที่เหลือสูง 8 เซนติเมตร\"><polygon points=\"44,120 174,120 174,146 44,146\" fill=\"#d9c2f7\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"174,120 210,96 210,122 174,146\" fill=\"#d9c2f7\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"44,120 174,120 210,96 80,96\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><g fill=\"none\" stroke=\"#1B2540\" stroke-width=\"2\" stroke-linejoin=\"round\"><rect x=\"44\" y=\"46\" width=\"130\" height=\"100\"/><path d=\"M44 46 L80 22 L210 22 L174 46\"/><path d=\"M210 22 L210 122 L174 146\"/></g><text x=\"109\" y=\"166\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">40 ซม.</text><text x=\"216\" y=\"146\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"start\">30 ซม.</text><path d=\"M34 120 H28 V146 H34\" fill=\"none\" stroke=\"#c0392b\" stroke-width=\"1.5\"/><text x=\"14\" y=\"138\" fill=\"#c0392b\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">8</text><text x=\"266\" y=\"44\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">พื้นที่ฐาน</text><text x=\"262\" y=\"62\" fill=\"#1B2540\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\">30 × 40 = 1,200</text><text x=\"262\" y=\"86\" fill=\"#1B2540\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\">9,600 ÷ 1,200</text><text x=\"266\" y=\"106\" fill=\"#c0392b\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">= 8 ซม.</text></svg>"
      }
    ],
    answer: "8 เซนติเมตร",
    recap: [
      "น้ำทั้งหมด = 3 + 20 + 1.6 = 24.6 ลิตร = 24,600 ลบ.ซม.",
      "ตักออก 25 × 600 = 15,000 เหลือ 24,600 − 15,000 = 9,600 ลบ.ซม.",
      "พื้นที่ฐาน = 30 × 40 = 1,200 ตร.ซม.",
      "ความสูง = 9,600 ÷ 1,200 = 8 ซม."
    ],
    trap: "ลืมแปลงลิตรเป็นลูกบาศก์เซนติเมตร หรือลืมลบน้ำที่ตักออก ทำให้ได้ 20.5 ซึ่งเป็นความสูง<b>ก่อนตัก</b>"
  },
  {
    id: "tm-volume-2",
    type: "volume",
    level: 2,
    title: "ก้อนหินในตู้ปลา",
    src: "โจทย์ฝึกเพิ่ม",
    q: "ตู้ปลาทรงสี่เหลี่ยมมุมฉาก กว้าง 20 เซนติเมตร ยาว 30 เซนติเมตร สูง 25 เซนติเมตร มีน้ำอยู่สูง 12 เซนติเมตร เมื่อหย่อนก้อนหินลงไปจนจมมิด ระดับน้ำสูงขึ้นเป็น 15 เซนติเมตร โดยน้ำไม่ล้น ก้อนหินมีปริมาตรกี่ลูกบาศก์เซนติเมตร",
    fig: "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"ตู้ปลากว้าง 20 ยาว 30 สูง 25 เซนติเมตร สองรูป รูปซ้ายก่อนใส่หิน น้ำสูง 12 เซนติเมตร รูปขวาหลังใส่หิน น้ำสูง 15 เซนติเมตร\"><polygon points=\"45,97 135,97 135,133 45,133\" fill=\"#d9c2f7\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"135,97 159,81 159,117 135,133\" fill=\"#d9c2f7\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"45,97 135,97 159,81 69,81\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><g fill=\"none\" stroke=\"#1B2540\" stroke-width=\"2\" stroke-linejoin=\"round\"><rect x=\"45\" y=\"58\" width=\"90\" height=\"75\"/><path d=\"M45 58 L69 42 L159 42 L135 58\"/><path d=\"M159 42 L159 117 L135 133\"/></g><polygon points=\"195,88 285,88 285,133 195,133\" fill=\"#d9c2f7\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"285,88 309,72 309,117 285,133\" fill=\"#d9c2f7\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"195,88 285,88 309,72 219,72\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><g fill=\"none\" stroke=\"#1B2540\" stroke-width=\"2\" stroke-linejoin=\"round\"><rect x=\"195\" y=\"58\" width=\"90\" height=\"75\"/><path d=\"M195 58 L219 42 L309 42 L285 58\"/><path d=\"M309 42 L309 117 L285 133\"/></g><polygon points=\"236,132 240,118 252,112 264,117 268,132\" fill=\"#9aa0ad\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"102\" y=\"16\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ก่อนใส่หิน</text><text x=\"102\" y=\"33\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">น้ำสูง 12 ซม.</text><text x=\"252\" y=\"16\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">หลังใส่หิน</text><text x=\"252\" y=\"33\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">น้ำสูง 15 ซม.</text><text x=\"90\" y=\"151\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">30 ซม.</text><text x=\"163\" y=\"148\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"start\">20</text><text x=\"28\" y=\"100\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">25</text><path d=\"M166 96 H184 M178 90 L185 96 L178 102\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"2\"/></svg>",
    steps: [
      {
        kind: "ask",
        prompt: "ข้อนี้ให้เราหาอะไร",
        choices: [
          "ปริมาตรของก้อนหิน",
          "ปริมาตรของน้ำในตู้",
          "ความสูงของน้ำหลังใส่หิน"
        ],
        answer: 1,
        hints: [
          "ดูประโยคสุดท้ายของโจทย์",
          "โจทย์ถามว่า ก้อนหินมีปริมาตรกี่ลูกบาศก์เซนติเมตร"
        ],
        explain: "โจทย์ถาม<b>ปริมาตรของก้อนหิน</b><br>ก้อนหินรูปร่างขรุขระ ไม่มีสูตรคิดปริมาตรตรง ๆ เราจึงต้องดูจาก<b>น้ำ</b>แทน<br>ความสูงของน้ำหลังใส่หิน (15 ซม.) โจทย์บอกมาให้แล้ว ไม่ใช่สิ่งที่ต้องหา"
      },
      {
        kind: "given",
        prompt: "หลังใส่หิน ระดับน้ำ<b>สูงขึ้น</b>จากเดิมกี่เซนติเมตร",
        choices: [
          "15 ซม.",
          "3 ซม.",
          "13 ซม."
        ],
        answer: 2,
        hints: [
          "เทียบระดับน้ำก่อนกับหลังใส่หิน",
          "ก่อนใส่ 12 ซม. หลังใส่ 15 ซม. ต่างกันเท่าไร"
        ],
        explain: "ก่อนใส่หิน น้ำสูง 12 ซม. หลังใส่หิน น้ำสูง 15 ซม.<br>ระดับน้ำสูงขึ้น 15 − 12 = <b>3 ซม.</b><br>15 ซม. คือระดับน้ำใหม่ทั้งหมด ไม่ใช่ส่วนที่<b>เพิ่มขึ้น</b><br>13 ซม. มาจาก 25 − 12 ซึ่งใช้ความสูงของตู้ ข้อนี้ความสูงตู้ 25 ซม. เป็นข้อมูลที่ให้มาเฉย ๆ ไม่ต้องใช้",
        fig: "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูปเดิม แรเงาสีเหลืองตรงชั้นน้ำที่สูงขึ้น 3 เซนติเมตร\"><polygon points=\"45,97 135,97 135,133 45,133\" fill=\"#d9c2f7\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"135,97 159,81 159,117 135,133\" fill=\"#d9c2f7\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"45,97 135,97 159,81 69,81\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><g fill=\"none\" stroke=\"#1B2540\" stroke-width=\"2\" stroke-linejoin=\"round\"><rect x=\"45\" y=\"58\" width=\"90\" height=\"75\"/><path d=\"M45 58 L69 42 L159 42 L135 58\"/><path d=\"M159 42 L159 117 L135 133\"/></g><polygon points=\"195,97 285,97 285,133 195,133\" fill=\"#d9c2f7\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"285,97 309,81 309,117 285,133\" fill=\"#d9c2f7\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"195,88 285,88 285,97 195,97\" fill=\"#dfff45\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"285,88 309,72 309,81 285,97\" fill=\"#dfff45\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"195,88 285,88 309,72 219,72\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1\"/><line x1=\"195\" y1=\"97\" x2=\"285\" y2=\"97\" stroke=\"#1B2540\" stroke-width=\"1\"/><line x1=\"285\" y1=\"97\" x2=\"309\" y2=\"81\" stroke=\"#1B2540\" stroke-width=\"1\"/><g fill=\"none\" stroke=\"#1B2540\" stroke-width=\"2\" stroke-linejoin=\"round\"><rect x=\"195\" y=\"58\" width=\"90\" height=\"75\"/><path d=\"M195 58 L219 42 L309 42 L285 58\"/><path d=\"M309 42 L309 117 L285 133\"/></g><polygon points=\"236,132 240,118 252,112 264,117 268,132\" fill=\"#9aa0ad\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"102\" y=\"16\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ก่อนใส่หิน</text><text x=\"102\" y=\"33\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">น้ำสูง 12 ซม.</text><text x=\"252\" y=\"16\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">หลังใส่หิน</text><text x=\"252\" y=\"33\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">น้ำสูง 15 ซม.</text><text x=\"90\" y=\"151\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">30 ซม.</text><text x=\"163\" y=\"148\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"start\">20</text><text x=\"28\" y=\"100\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">25</text><path d=\"M166 96 H184 M178 90 L185 96 L178 102\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"160\" y=\"174\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ระดับน้ำสูงขึ้น 15 − 12 = 3 ซม. (แถบสีเหลือง)</text></svg>"
      },
      {
        kind: "plan",
        prompt: "จะหาปริมาตรก้อนหินได้จากอะไร",
        choices: [
          "กว้าง × ยาว × ระดับน้ำหลังใส่หิน",
          "กว้าง × ยาว × ความสูงของตู้",
          "กว้าง × ยาว × ระดับน้ำที่สูงขึ้น"
        ],
        answer: 3,
        hints: [
          "หินจมลงไปแล้วไปแย่งที่ของน้ำ น้ำจึงถูกดันให้สูงขึ้น",
          "ปริมาตรหิน = ปริมาตรของชั้นน้ำที่สูงขึ้น (แถบสีเหลืองในรูป)"
        ],
        explain: "หินจมมิดแล้วไป<b>แย่งที่</b>ของน้ำ น้ำที่ถูกแย่งที่จึงถูกดันขึ้นไปอยู่ด้านบน<br>ปริมาตรของหิน = ปริมาตรของ<b>ชั้นน้ำที่สูงขึ้น</b> (แถบสีเหลือง)<br>ชั้นนี้เป็นทรงสี่เหลี่ยมมุมฉาก กว้าง 20 ยาว 30 สูง 3 ซม.<br>ถ้าคูณด้วย 15 จะได้ปริมาตรน้ำรวมหิน ถ้าคูณด้วย 25 จะได้ความจุของตู้ทั้งใบ",
        fig: "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูปเดิม ปริมาตรหินเท่ากับปริมาตรชั้นน้ำสีเหลืองที่สูงขึ้น\"><polygon points=\"45,97 135,97 135,133 45,133\" fill=\"#d9c2f7\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"135,97 159,81 159,117 135,133\" fill=\"#d9c2f7\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"45,97 135,97 159,81 69,81\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><g fill=\"none\" stroke=\"#1B2540\" stroke-width=\"2\" stroke-linejoin=\"round\"><rect x=\"45\" y=\"58\" width=\"90\" height=\"75\"/><path d=\"M45 58 L69 42 L159 42 L135 58\"/><path d=\"M159 42 L159 117 L135 133\"/></g><polygon points=\"195,97 285,97 285,133 195,133\" fill=\"#d9c2f7\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"285,97 309,81 309,117 285,133\" fill=\"#d9c2f7\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"195,88 285,88 285,97 195,97\" fill=\"#dfff45\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"285,88 309,72 309,81 285,97\" fill=\"#dfff45\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"195,88 285,88 309,72 219,72\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1\"/><line x1=\"195\" y1=\"97\" x2=\"285\" y2=\"97\" stroke=\"#1B2540\" stroke-width=\"1\"/><line x1=\"285\" y1=\"97\" x2=\"309\" y2=\"81\" stroke=\"#1B2540\" stroke-width=\"1\"/><g fill=\"none\" stroke=\"#1B2540\" stroke-width=\"2\" stroke-linejoin=\"round\"><rect x=\"195\" y=\"58\" width=\"90\" height=\"75\"/><path d=\"M195 58 L219 42 L309 42 L285 58\"/><path d=\"M309 42 L309 117 L285 133\"/></g><polygon points=\"236,132 240,118 252,112 264,117 268,132\" fill=\"#9aa0ad\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"102\" y=\"16\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ก่อนใส่หิน</text><text x=\"102\" y=\"33\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">น้ำสูง 12 ซม.</text><text x=\"252\" y=\"16\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">หลังใส่หิน</text><text x=\"252\" y=\"33\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">น้ำสูง 15 ซม.</text><text x=\"90\" y=\"151\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">30 ซม.</text><text x=\"163\" y=\"148\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"start\">20</text><text x=\"28\" y=\"100\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">25</text><path d=\"M166 96 H184 M178 90 L185 96 L178 102\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"160\" y=\"174\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ปริมาตรหิน = ปริมาตรแถบสีเหลือง</text></svg>"
      },
      {
        kind: "calc",
        prompt: "ก้อนหินมีปริมาตรกี่ลูกบาศก์เซนติเมตร",
        choices: [
          "7,200",
          "9,000",
          "1,800",
          "15,000"
        ],
        answer: 3,
        hints: [
          "คิด กว้าง × ยาว × ระดับน้ำที่สูงขึ้น",
          "20 × 30 = 600 แล้วคูณ 3"
        ],
        explain: "ปริมาตรหิน = 20 × 30 × 3 = 600 × 3 = <b>1,800 ลบ.ซม.</b><br>ตรวจอีกทาง: น้ำกับหินรวมกัน 20 × 30 × 15 = 9,000 น้ำอย่างเดียว 20 × 30 × 12 = 7,200 ต่างกัน 9,000 − 7,200 = 1,800 ตรงกัน<br>7,200 คือปริมาตรน้ำ 9,000 คือน้ำรวมหิน 15,000 คือความจุของตู้",
        fig: "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูปเดิม ปริมาตรชั้นสีเหลือง 20 คูณ 30 คูณ 3 เท่ากับ 1,800 ลูกบาศก์เซนติเมตร\"><polygon points=\"45,97 135,97 135,133 45,133\" fill=\"#d9c2f7\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"135,97 159,81 159,117 135,133\" fill=\"#d9c2f7\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"45,97 135,97 159,81 69,81\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><g fill=\"none\" stroke=\"#1B2540\" stroke-width=\"2\" stroke-linejoin=\"round\"><rect x=\"45\" y=\"58\" width=\"90\" height=\"75\"/><path d=\"M45 58 L69 42 L159 42 L135 58\"/><path d=\"M159 42 L159 117 L135 133\"/></g><polygon points=\"195,97 285,97 285,133 195,133\" fill=\"#d9c2f7\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"285,97 309,81 309,117 285,133\" fill=\"#d9c2f7\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"195,88 285,88 285,97 195,97\" fill=\"#dfff45\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"285,88 309,72 309,81 285,97\" fill=\"#dfff45\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"195,88 285,88 309,72 219,72\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1\"/><line x1=\"195\" y1=\"97\" x2=\"285\" y2=\"97\" stroke=\"#1B2540\" stroke-width=\"1\"/><line x1=\"285\" y1=\"97\" x2=\"309\" y2=\"81\" stroke=\"#1B2540\" stroke-width=\"1\"/><g fill=\"none\" stroke=\"#1B2540\" stroke-width=\"2\" stroke-linejoin=\"round\"><rect x=\"195\" y=\"58\" width=\"90\" height=\"75\"/><path d=\"M195 58 L219 42 L309 42 L285 58\"/><path d=\"M309 42 L309 117 L285 133\"/></g><polygon points=\"236,132 240,118 252,112 264,117 268,132\" fill=\"#9aa0ad\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"102\" y=\"16\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ก่อนใส่หิน</text><text x=\"102\" y=\"33\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">น้ำสูง 12 ซม.</text><text x=\"252\" y=\"16\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">หลังใส่หิน</text><text x=\"252\" y=\"33\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">น้ำสูง 15 ซม.</text><text x=\"90\" y=\"151\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">30 ซม.</text><text x=\"163\" y=\"148\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"start\">20</text><text x=\"28\" y=\"100\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">25</text><path d=\"M166 96 H184 M178 90 L185 96 L178 102\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"160\" y=\"174\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">20 × 30 × 3 = 1,800 ลบ.ซม.</text></svg>"
      }
    ],
    answer: "1,800 ลูกบาศก์เซนติเมตร",
    recap: [
      "ระดับน้ำสูงขึ้น 15 − 12 = 3 ซม.",
      "ปริมาตรหิน = ปริมาตรน้ำที่สูงขึ้น",
      "20 × 30 × 3 = 1,800 ลบ.ซม."
    ],
    trap: "ใช้ระดับน้ำ 15 ซม. ทั้งหมดไปคูณ จะได้ปริมาตรน้ำรวมหิน ต้องใช้เฉพาะส่วนที่<b>สูงขึ้น 3 ซม.</b> และความสูงตู้ 25 ซม. ไม่ต้องใช้"
  },
  {
    id: "tm-volume-3",
    type: "volume",
    level: 3,
    title: "เติมน้ำแล้วห่างขอบถังเท่าไร",
    src: "โจทย์ฝึกเพิ่ม",
    q: "ถังทรงสี่เหลี่ยมมุมฉากใบหนึ่ง กว้าง 40 เซนติเมตร ยาว 50 เซนติเมตร สูง 60 เซนติเมตร มีน้ำอยู่ <sup>3</sup>/<sub>5</sub> ของถัง ถ้าเทน้ำเพิ่มลงไปอีก 18 ลิตร ระดับน้ำจะอยู่ต่ำกว่าขอบถังกี่เซนติเมตร (1 ลิตร = 1,000 ลูกบาศก์เซนติเมตร)",
    fig: "<svg viewBox=\"0 0 320 190\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"ถังทรงสี่เหลี่ยมมุมฉาก กว้าง 40 ยาว 50 สูง 60 เซนติเมตร มีน้ำอยู่ 3 ใน 5 ของถัง และจะเติมน้ำอีก 18 ลิตร\"><polygon points=\"92,90 192,90 192,162 92,162\" fill=\"#d9c2f7\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"192,90 224,68 224,140 192,162\" fill=\"#d9c2f7\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"92,90 192,90 224,68 124,68\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><g fill=\"none\" stroke=\"#1B2540\" stroke-width=\"2\" stroke-linejoin=\"round\"><rect x=\"92\" y=\"42\" width=\"100\" height=\"120\"/><path d=\"M92 42 L124 20 L224 20 L192 42\"/><path d=\"M224 20 L224 140 L192 162\"/></g><text x=\"142\" y=\"181\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">50 ซม.</text><text x=\"230\" y=\"160\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"start\">40 ซม.</text><path d=\"M84 42 H78 V162 H84\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"50\" y=\"107\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">60 ซม.</text><text x=\"142\" y=\"132\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">น้ำ 3/5 ของถัง</text><text x=\"272\" y=\"60\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">เติมอีก</text><text x=\"272\" y=\"78\" fill=\"#c0392b\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">18 ลิตร</text></svg>",
    steps: [
      {
        kind: "ask",
        prompt: "ข้อนี้ให้เราหาอะไร",
        choices: [
          "ระดับน้ำสูงจากก้นถังกี่เซนติเมตร",
          "ระดับน้ำอยู่ต่ำกว่าขอบถังกี่เซนติเมตร",
          "ต้องเติมน้ำอีกกี่ลิตรถังจึงจะเต็ม"
        ],
        answer: 2,
        hints: [
          "อ่านประโยคสุดท้ายช้า ๆ มีคำว่า ต่ำกว่าขอบถัง",
          "โจทย์ถามระยะจากผิวน้ำขึ้นไปถึงขอบถัง ไม่ใช่จากก้นถังถึงผิวน้ำ"
        ],
        explain: "โจทย์ถามว่าระดับน้ำ<b>ต่ำกว่าขอบถัง</b>กี่เซนติเมตร คือระยะของ<b>ส่วนที่ว่าง</b>ด้านบน<br>ความสูงของน้ำจากก้นถังเป็นผลระหว่างทาง ถ้าหยุดตรงนั้นจะตอบผิด<br>ข้อนี้มีหลายขั้น จำเป้าหมายไว้ให้ดีก่อนเริ่มคิด"
      },
      {
        kind: "given",
        prompt: "น้ำอยู่ <sup>3</sup>/<sub>5</sub> ของถัง และถังสูง 60 ซม. ตอนแรกน้ำสูงกี่เซนติเมตร",
        choices: [
          "36 ซม.",
          "24 ซม.",
          "20 ซม."
        ],
        answer: 1,
        hints: [
          "ฐานของถังกว้างเท่ากันตลอด น้ำ 3/5 ของถังจึงสูง 3/5 ของความสูงถัง",
          "3/5 × 60 คือ 60 ÷ 5 แล้วคูณ 3"
        ],
        explain: "ถังทรงสี่เหลี่ยมมุมฉากมีฐานเท่ากันตลอดตั้งแต่ก้นถึงขอบ น้ำ <sup>3</sup>/<sub>5</sub> ของถังจึง<b>สูง <sup>3</sup>/<sub>5</sub> ของความสูงถัง</b><br><sup>3</sup>/<sub>5</sub> × 60 = 60 ÷ 5 × 3 = 12 × 3 = <b>36 ซม.</b><br>คิดแบบนี้เร็วกว่าหาปริมาตรทั้งถังก่อน<br>24 ซม. คือ <sup>2</sup>/<sub>5</sub> ของถัง ซึ่งเป็นส่วนที่ว่างตอนแรก ส่วน 20 ซม. คือ 60 ÷ 3",
        fig: "<svg viewBox=\"0 0 320 190\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"ถังเดิม น้ำ 3 ใน 5 ของถังสูง 36 เซนติเมตร\"><polygon points=\"92,90 192,90 192,162 92,162\" fill=\"#d9c2f7\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"192,90 224,68 224,140 192,162\" fill=\"#d9c2f7\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"92,90 192,90 224,68 124,68\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><g fill=\"none\" stroke=\"#1B2540\" stroke-width=\"2\" stroke-linejoin=\"round\"><rect x=\"92\" y=\"42\" width=\"100\" height=\"120\"/><path d=\"M92 42 L124 20 L224 20 L192 42\"/><path d=\"M224 20 L224 140 L192 162\"/></g><text x=\"142\" y=\"181\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">50 ซม.</text><text x=\"230\" y=\"160\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"start\">40 ซม.</text><path d=\"M84 42 H78 V162 H84\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"50\" y=\"107\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">60 ซม.</text><text x=\"142\" y=\"124\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">น้ำสูง</text><text x=\"142\" y=\"142\" fill=\"#c0392b\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">36 ซม.</text><text x=\"272\" y=\"60\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">3/5 × 60</text><text x=\"272\" y=\"78\" fill=\"#c0392b\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">= 36 ซม.</text></svg>"
      },
      {
        kind: "plan",
        prompt: "น้ำที่เติม 18 ลิตร จะทำให้ระดับน้ำสูงขึ้นกี่เซนติเมตร ต้องคิดแบบไหน",
        choices: [
          "18 ÷ (40 × 50)",
          "18,000 ÷ (40 × 50 × 60)",
          "18,000 ÷ (40 × 50)"
        ],
        answer: 3,
        hints: [
          "แปลง 18 ลิตรเป็นลูกบาศก์เซนติเมตรก่อน",
          "ความสูงที่เพิ่ม = ปริมาตรน้ำที่เติม ÷ พื้นที่ฐาน และพื้นที่ฐานคือ กว้าง × ยาว"
        ],
        explain: "น้ำที่เติมจะเป็นชั้นน้ำบาง ๆ วางทับบนน้ำเดิม ชั้นนี้เป็นทรงสี่เหลี่ยมมุมฉากเหมือนกัน<br>ความสูงของชั้น = ปริมาตรน้ำที่เติม ÷ พื้นที่ฐาน<br>18 ลิตร = 18,000 ลบ.ซม. และพื้นที่ฐาน = 40 × 50<br>จึงคิด <b>18,000 ÷ (40 × 50)</b><br>ถ้าไม่แปลงหน่วยจะได้ค่าเล็กเกินจริง ถ้าหารด้วย 40 × 50 × 60 เป็นการหารด้วยปริมาตรทั้งถัง ไม่ใช่พื้นที่ฐาน"
      },
      {
        kind: "calc",
        prompt: "หลังเติมน้ำ 18 ลิตร ระดับน้ำใหม่สูงจากก้นถังกี่เซนติเมตร",
        choices: [
          "27 ซม.",
          "9 ซม.",
          "45 ซม."
        ],
        answer: 3,
        hints: [
          "พื้นที่ฐาน = 40 × 50 = 2,000 แล้วคิด 18,000 ÷ 2,000",
          "น้ำสูงขึ้น 9 ซม. จากเดิมที่สูง 36 ซม."
        ],
        explain: "พื้นที่ฐาน = 40 × 50 = 2,000 ตร.ซม.<br>น้ำสูงขึ้น = 18,000 ÷ 2,000 = 9 ซม.<br>ระดับน้ำใหม่ = 36 + 9 = <b>45 ซม.</b><br>9 ซม. คือส่วนที่เพิ่มขึ้นอย่างเดียว ยังไม่ได้รวมน้ำเดิม ส่วน 27 ซม. คือเอาไปลบ ทั้งที่เป็นการ<b>เติม</b>น้ำ ต้องบวก",
        fig: "<svg viewBox=\"0 0 320 190\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"ถังเดิม น้ำที่เติมเป็นชั้นสีเหลืองสูง 9 เซนติเมตร ระดับน้ำใหม่ 45 เซนติเมตร\"><polygon points=\"92,90 192,90 192,162 92,162\" fill=\"#d9c2f7\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"192,90 224,68 224,140 192,162\" fill=\"#d9c2f7\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"92,72 192,72 192,90 92,90\" fill=\"#dfff45\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"192,72 224,50 224,68 192,90\" fill=\"#dfff45\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"92,72 192,72 224,50 124,50\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1\"/><line x1=\"92\" y1=\"90\" x2=\"192\" y2=\"90\" stroke=\"#1B2540\" stroke-width=\"1\"/><line x1=\"192\" y1=\"90\" x2=\"224\" y2=\"68\" stroke=\"#1B2540\" stroke-width=\"1\"/><g fill=\"none\" stroke=\"#1B2540\" stroke-width=\"2\" stroke-linejoin=\"round\"><rect x=\"92\" y=\"42\" width=\"100\" height=\"120\"/><path d=\"M92 42 L124 20 L224 20 L192 42\"/><path d=\"M224 20 L224 140 L192 162\"/></g><text x=\"142\" y=\"181\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">50 ซม.</text><text x=\"230\" y=\"160\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"start\">40 ซม.</text><path d=\"M84 42 H78 V162 H84\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"50\" y=\"107\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">60 ซม.</text><text x=\"142\" y=\"132\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">เดิม 36 ซม.</text><text x=\"232\" y=\"96\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"start\">สูงขึ้น 9 ซม.</text><text x=\"272\" y=\"50\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">รวม 45 ซม.</text></svg>"
      },
      {
        kind: "calc",
        prompt: "ถังสูง 60 ซม. น้ำสูง 45 ซม. ระดับน้ำอยู่ต่ำกว่าขอบถังกี่เซนติเมตร",
        choices: [
          "24",
          "15",
          "45",
          "9"
        ],
        answer: 2,
        hints: [
          "ส่วนที่ว่าง = ความสูงถัง − ความสูงน้ำ",
          "คิด 60 − 45"
        ],
        explain: "ส่วนที่ว่างด้านบน = ความสูงถัง − ความสูงน้ำ = 60 − 45 = <b>15 ซม.</b><br>45 คือความสูงของน้ำ ไม่ใช่ระยะถึงขอบถัง<br>24 คือส่วนที่ว่างตอนยังไม่ได้เติมน้ำ (60 − 36) และ 9 คือส่วนที่น้ำสูงขึ้น<br>ตรวจ: 36 + 9 + 15 = 60 เท่ากับความสูงถังพอดี",
        fig: "<svg viewBox=\"0 0 320 190\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"ถังเดิม น้ำสูง 45 เซนติเมตร ส่วนที่ว่างเหนือน้ำสูง 15 เซนติเมตร\"><polygon points=\"92,90 192,90 192,162 92,162\" fill=\"#d9c2f7\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"192,90 224,68 224,140 192,162\" fill=\"#d9c2f7\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"92,72 192,72 192,90 92,90\" fill=\"#dfff45\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"192,72 224,50 224,68 192,90\" fill=\"#dfff45\" stroke=\"none\" stroke-width=\"0\"/><polygon points=\"92,72 192,72 224,50 124,50\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1\"/><line x1=\"92\" y1=\"90\" x2=\"192\" y2=\"90\" stroke=\"#1B2540\" stroke-width=\"1\"/><line x1=\"192\" y1=\"90\" x2=\"224\" y2=\"68\" stroke=\"#1B2540\" stroke-width=\"1\"/><g fill=\"none\" stroke=\"#1B2540\" stroke-width=\"2\" stroke-linejoin=\"round\"><rect x=\"92\" y=\"42\" width=\"100\" height=\"120\"/><path d=\"M92 42 L124 20 L224 20 L192 42\"/><path d=\"M224 20 L224 140 L192 162\"/></g><text x=\"142\" y=\"181\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">50 ซม.</text><text x=\"230\" y=\"160\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"start\">40 ซม.</text><path d=\"M84 42 H78 V162 H84\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"50\" y=\"107\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">60 ซม.</text><text x=\"142\" y=\"132\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">น้ำสูง 45 ซม.</text><path d=\"M226 20 H231 V50 H226\" fill=\"none\" stroke=\"#c0392b\" stroke-width=\"1.5\"/><text x=\"236\" y=\"40\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"start\">ว่าง 15 ซม.</text></svg>"
      }
    ],
    answer: "15 เซนติเมตร",
    recap: [
      "น้ำเดิมสูง 3/5 × 60 = 36 ซม.",
      "เติม 18,000 ÷ (40 × 50) = 18,000 ÷ 2,000 = 9 ซม.",
      "ระดับน้ำใหม่ 36 + 9 = 45 ซม.",
      "ต่ำกว่าขอบถัง 60 − 45 = 15 ซม."
    ],
    trap: "คิดได้ 45 ซม. แล้วรีบตอบ ทั้งที่โจทย์ถามระยะ<b>ต่ำกว่าขอบถัง</b> ต้องเอา 60 − 45 อีกขั้น"
  },
  {
    id: "tm-angle-1",
    type: "angle",
    level: 1,
    title: "สี่เหลี่ยมด้านขนาน หา x + y",
    src: "แนวบดินทร ชุดที่ 1 ข้อ 19",
    ref: {
      sid: "bd-math",
      qid: "bd-ma-70n-19"
    },
    q: "PQRS เป็นรูปสี่เหลี่ยมด้านขนาน มี PR เป็นเส้นทแยงมุม มุม QPR = (3x + 6)° มุม PRS = 48° มุม PQR = 70° และมุม SPR = y° ค่าของ x + y เท่ากับเท่าใด",
    fig: "<svg viewBox=\"0 0 300 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูปสี่เหลี่ยมด้านขนาน PQRS มีเส้นทแยงมุม PR มุม QPR เท่ากับ (3x + 6) องศา มุม PRS เท่ากับ 48 องศา มุม PQR เท่ากับ 70 องศา และมุม SPR เท่ากับ y องศา\"><g stroke=\"#1B2540\" stroke-width=\"2\" fill=\"none\"><path d=\"M90 30 L270 30 L210 150 L30 150 Z\"/><line x1=\"90\" y1=\"30\" x2=\"210\" y2=\"150\"/></g><text x=\"84\" y=\"22\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">P</text><text x=\"278\" y=\"22\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">Q</text><text x=\"218\" y=\"168\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">R</text><text x=\"22\" y=\"168\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">S</text><text x=\"156\" y=\"52\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">(3x + 6)°</text><text x=\"97\" y=\"80\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">y°</text><text x=\"236\" y=\"52\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">70°</text><text x=\"162\" y=\"143\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">48°</text></svg>",
    steps: [
      {
        kind: "ask",
        prompt: "ข้อนี้ให้เราหาอะไร",
        choices: [
          "ค่าของ x",
          "ค่าของ y",
          "ค่าของ x + y"
        ],
        answer: 3,
        hints: [
          "ดูประโยคสุดท้ายของโจทย์",
          "โจทย์เขียนว่า ค่าของ x + y เท่ากับเท่าใด"
        ],
        explain: "โจทย์ถาม <b>x + y</b> แปลว่าเราต้องหาให้ได้<b>ทั้ง x และ y</b> แล้วเอามาบวกกัน<br>ถ้าหาได้แค่ตัวเดียวแล้วตอบเลยจะผิด<br>เราจะแบ่งงานเป็น 2 ส่วน คือหา x ก่อน แล้วค่อยหา y"
      },
      {
        kind: "given",
        prompt: "PQRS เป็นรูปสี่เหลี่ยมด้านขนาน ด้าน PQ ขนานกับด้านใด",
        choices: [
          "ด้าน PS",
          "ด้าน SR",
          "ด้าน QR"
        ],
        answer: 2,
        hints: [
          "รูปสี่เหลี่ยมด้านขนานมีด้านตรงข้ามขนานกัน",
          "ด้านที่อยู่ตรงข้ามกับ PQ คือด้านล่างของรูป"
        ],
        explain: "รูปสี่เหลี่ยมด้านขนานมี<b>ด้านตรงข้ามขนานกัน</b>ทั้งสองคู่<br>ด้านตรงข้ามของ PQ (ด้านบน) คือ <b>SR</b> (ด้านล่าง) จึงได้ PQ ขนานกับ SR<br>ส่วน PS กับ QR เป็นด้านที่อยู่ติดกับ PQ ไม่ได้ขนานกับ PQ<br>คำว่า สี่เหลี่ยมด้านขนาน คือข้อมูลสำคัญที่โจทย์ให้มาโดยไม่ได้เขียนเป็นตัวเลข",
        fig: "<svg viewBox=\"0 0 300 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูปเดิม เน้นด้าน PQ กับด้าน SR ที่ขนานกัน\"><g stroke=\"#1B2540\" stroke-width=\"2\" fill=\"none\"><path d=\"M90 30 L270 30 L210 150 L30 150 Z\"/><line x1=\"90\" y1=\"30\" x2=\"210\" y2=\"150\"/></g><path d=\"M175 24 L183 30 L175 36 M115 144 L123 150 L115 156\" fill=\"none\" stroke=\"#c0392b\" stroke-width=\"2\"/><line x1=\"90\" y1=\"30\" x2=\"270\" y2=\"30\" stroke=\"#c0392b\" stroke-width=\"3\"/><line x1=\"30\" y1=\"150\" x2=\"210\" y2=\"150\" stroke=\"#c0392b\" stroke-width=\"3\"/><text x=\"84\" y=\"22\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">P</text><text x=\"278\" y=\"22\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">Q</text><text x=\"218\" y=\"168\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">R</text><text x=\"22\" y=\"168\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">S</text><text x=\"156\" y=\"52\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">(3x + 6)°</text><text x=\"97\" y=\"80\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">y°</text><text x=\"236\" y=\"52\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">70°</text><text x=\"162\" y=\"143\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">48°</text><text x=\"150\" y=\"174\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">PQ ขนานกับ SR</text></svg>"
      },
      {
        kind: "plan",
        prompt: "PQ ขนานกับ SR และมี PR เป็นเส้นตัด มุมคู่ใดเป็น<b>มุมแย้ง</b>ที่มีขนาดเท่ากัน",
        choices: [
          "มุม QPR กับมุม PRS",
          "มุม QPR กับมุม PQR",
          "มุม SPR กับมุม PRS"
        ],
        answer: 1,
        hints: [
          "ลองลากนิ้วตามเส้น Q ไป P ไป R ไป S จะเห็นเป็นรูปตัว Z",
          "มุมแย้งอยู่ตรงหักมุมทั้งสองของตัว Z คือที่จุด P และที่จุด R"
        ],
        explain: "ลากตามเส้น Q → P → R → S จะเห็น<b>รูปตัว Z</b> (เส้นสีแดงในรูป)<br>มุมที่อยู่ตรงหักมุมทั้งสองของตัว Z คือ<b>มุมแย้ง</b> ได้แก่ มุม QPR (ที่ P) กับมุม PRS (ที่ R)<br>เส้นขนานทำให้มุมแย้งเท่ากัน จึงได้ มุม QPR = มุม PRS<br>เขียนเป็นสมการได้ว่า <b>3x + 6 = 48</b><br>มุม PQR (70°) ไม่ได้อยู่บนเส้นตัด PR จึงไม่ใช่มุมแย้งของคู่นี้",
        fig: "<svg viewBox=\"0 0 300 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูปเดิม เน้นเส้นรูปตัว Z คือ QP PR และ RS มุม QPR กับมุม PRS เป็นมุมแย้ง\"><path d=\"M90 30 L111.2 51.2 A30 30 0 0 0 120 30 Z\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1\"/><path d=\"M210 150 L188.8 128.8 A30 30 0 0 0 180 150 Z\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1\"/><g stroke=\"#1B2540\" stroke-width=\"2\" fill=\"none\"><path d=\"M90 30 L270 30 L210 150 L30 150 Z\"/><line x1=\"90\" y1=\"30\" x2=\"210\" y2=\"150\"/></g><path d=\"M175 24 L183 30 L175 36 M115 144 L123 150 L115 156\" fill=\"none\" stroke=\"#c0392b\" stroke-width=\"2\"/><path d=\"M270 30 L90 30 L210 150 L30 150\" fill=\"none\" stroke=\"#c0392b\" stroke-width=\"3\"/><text x=\"84\" y=\"22\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">P</text><text x=\"278\" y=\"22\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">Q</text><text x=\"218\" y=\"168\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">R</text><text x=\"22\" y=\"168\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">S</text><text x=\"156\" y=\"52\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">(3x + 6)°</text><text x=\"97\" y=\"80\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">y°</text><text x=\"236\" y=\"52\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">70°</text><text x=\"162\" y=\"143\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">48°</text></svg>"
      },
      {
        kind: "calc",
        prompt: "จาก 3x + 6 = 48 ค่า x เท่ากับเท่าใด",
        choices: [
          "18",
          "16",
          "14"
        ],
        answer: 3,
        hints: [
          "เอา 6 ออกจากทั้งสองข้างก่อน",
          "3x = 48 − 6 = 42 แล้วหารด้วย 3"
        ],
        explain: "3x + 6 = 48<br>ลบ 6 ออกทั้งสองข้าง: 3x = 48 − 6 = 42<br>หารด้วย 3 ทั้งสองข้าง: x = 42 ÷ 3 = <b>14</b><br>ตรวจ: 3 × 14 + 6 = 42 + 6 = 48 ถูกต้อง<br>16 คือลืมลบ 6 (48 ÷ 3) ส่วน 18 คือเอา 6 ไปบวกแทนที่จะลบ (54 ÷ 3)",
        fig: "<svg viewBox=\"0 0 300 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูปเดิม มุม QPR เท่ากับ 48 องศา เท่ากับมุม PRS\"><path d=\"M90 30 L111.2 51.2 A30 30 0 0 0 120 30 Z\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1\"/><path d=\"M210 150 L188.8 128.8 A30 30 0 0 0 180 150 Z\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1\"/><g stroke=\"#1B2540\" stroke-width=\"2\" fill=\"none\"><path d=\"M90 30 L270 30 L210 150 L30 150 Z\"/><line x1=\"90\" y1=\"30\" x2=\"210\" y2=\"150\"/></g><path d=\"M175 24 L183 30 L175 36 M115 144 L123 150 L115 156\" fill=\"none\" stroke=\"#c0392b\" stroke-width=\"2\"/><path d=\"M270 30 L90 30 L210 150 L30 150\" fill=\"none\" stroke=\"#c0392b\" stroke-width=\"3\"/><text x=\"84\" y=\"22\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">P</text><text x=\"278\" y=\"22\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">Q</text><text x=\"218\" y=\"168\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">R</text><text x=\"22\" y=\"168\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">S</text><text x=\"156\" y=\"52\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">48°</text><text x=\"97\" y=\"80\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">y°</text><text x=\"236\" y=\"52\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">70°</text><text x=\"162\" y=\"143\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">48°</text><text x=\"118\" y=\"174\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">3x + 6 = 48</text></svg>"
      },
      {
        kind: "calc",
        prompt: "มุมตรงข้ามของรูปสี่เหลี่ยมด้านขนานเท่ากัน มุม PSR จึงเท่ากับมุม PQR = 70° ดูรูปสามเหลี่ยม PSR แล้วหา y จากนั้น x + y เท่ากับเท่าใด",
        choices: [
          "48",
          "62",
          "76",
          "70"
        ],
        answer: 3,
        hints: [
          "มุมภายในรูปสามเหลี่ยม PSR รวมกันได้ 180° และรู้แล้ว 2 มุม คือ 70° กับ 48°",
          "y = 180 − 70 − 48 = 62 แล้วบวกกับ x = 14"
        ],
        explain: "ในรูปสามเหลี่ยม PSR มุมที่ S = 70° (เท่ากับมุมตรงข้ามคือมุม Q) และมุมที่ R = 48°<br>มุมภายในรูปสามเหลี่ยมรวมกันได้ 180° จึงได้ y = 180 − 70 − 48 = <b>62</b><br>x + y = 14 + 62 = <b>76</b><br>ตรวจอีกทาง: มุม P ทั้งมุม = 48 + 62 = 110° และ 110 + 70 = 180 ตรงกับกฎที่ว่ามุมติดกันของสี่เหลี่ยมด้านขนานรวมกันได้ 180°<br>62 คือค่า y อย่างเดียว ยังไม่ได้บวก x",
        fig: "<svg viewBox=\"0 0 300 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูปเดิม แรเงารูปสามเหลี่ยม PSR มีมุม S 70 องศา มุม R 48 องศา และมุม y 62 องศา\"><polygon points=\"90,30 210,150 30,150\" fill=\"#d9c2f7\" stroke=\"none\" stroke-width=\"0\"/><g stroke=\"#1B2540\" stroke-width=\"2\" fill=\"none\"><path d=\"M90 30 L270 30 L210 150 L30 150 Z\"/><line x1=\"90\" y1=\"30\" x2=\"210\" y2=\"150\"/></g><path d=\"M175 24 L183 30 L175 36 M115 144 L123 150 L115 156\" fill=\"none\" stroke=\"#c0392b\" stroke-width=\"2\"/><text x=\"84\" y=\"22\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">P</text><text x=\"278\" y=\"22\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">Q</text><text x=\"218\" y=\"168\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">R</text><text x=\"22\" y=\"168\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">S</text><text x=\"156\" y=\"52\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">48°</text><text x=\"100\" y=\"80\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">y = 62°</text><text x=\"236\" y=\"52\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">70°</text><text x=\"162\" y=\"143\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">48°</text><text x=\"60\" y=\"142\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">70°</text></svg>"
      }
    ],
    answer: "76",
    recap: [
      "PQ ขนานกับ SR มุมแย้งเท่ากัน: 3x + 6 = 48",
      "3x = 42 ได้ x = 14",
      "สามเหลี่ยม PSR: y = 180 − 70 − 48 = 62",
      "x + y = 14 + 62 = 76"
    ],
    trap: "หา x = 14 หรือ y = 62 ได้แล้วรีบตอบ ทั้งที่โจทย์ถาม <b>x + y</b> ต้องบวกกันก่อน"
  },
  {
    id: "tm-angle-2",
    type: "angle",
    level: 2,
    title: "หน้าจั่วกับมุมข้างนอก",
    src: "โจทย์ฝึกเพิ่ม",
    q: "รูปสามเหลี่ยม ABC เป็นรูปสามเหลี่ยมหน้าจั่ว มีด้าน AB ยาวเท่ากับด้าน AC และมุม BAC = 52° ต่อด้าน BC ออกไปทางจุด C จนถึงจุด D มุม ACD มีขนาดกี่องศา",
    fig: "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูปสามเหลี่ยมหน้าจั่ว ABC มี AB เท่ากับ AC มุม A เท่ากับ 52 องศา ต่อด้าน BC ออกไปถึง D ถามมุม ACD\"><path d=\"M195 160 L215 160 A20 20 0 0 0 186.2 142 Z\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><path d=\"M140 47.2 L130.4 67 A22 22 0 0 0 149.6 67 Z\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><polygon points=\"140,47.2 85,160 195,160\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"195\" y1=\"160\" x2=\"292\" y2=\"160\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"108\" y1=\"101.4\" x2=\"117\" y2=\"105.8\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"163\" y1=\"105.8\" x2=\"172\" y2=\"101.4\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"140\" y=\"38\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">A</text><text x=\"74\" y=\"174\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">B</text><text x=\"199\" y=\"177\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">C</text><text x=\"294\" y=\"177\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">D</text><text x=\"140\" y=\"92\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">52°</text><text x=\"215\" y=\"132\" fill=\"#c0392b\" font-size=\"16\" font-weight=\"bold\" text-anchor=\"middle\">?</text></svg>",
    steps: [
      {
        kind: "ask",
        prompt: "ข้อนี้ให้เราหามุมไหน",
        choices: [
          "มุม ACB (มุมข้างในรูปสามเหลี่ยมที่จุด C)",
          "มุม ACD (มุมข้างนอกรูปสามเหลี่ยมที่จุด C)",
          "มุม ABC (มุมที่จุด B)"
        ],
        answer: 2,
        hints: [
          "ดูชื่อมุมในประโยคสุดท้าย แล้วหาในรูปว่าคือมุมที่มีเครื่องหมาย ?",
          "มุม ACD อยู่ระหว่างเส้น CA กับเส้น CD ซึ่งอยู่นอกรูปสามเหลี่ยม"
        ],
        explain: "ชื่อมุม ACD บอกว่าจุดยอดมุมคือ<b>ตัวอักษรตัวกลาง</b> คือจุด C และแขนของมุมคือ CA กับ CD<br>เส้น CD คือส่วนที่ต่อออกไปนอกรูปสามเหลี่ยม มุม ACD จึงเป็น<b>มุมข้างนอก</b> (ตรงเครื่องหมาย ?)<br>ที่จุด C มีมุมอยู่ 2 มุม คือข้างใน (ACB) กับข้างนอก (ACD) ต้องดูให้ดีว่าโจทย์ถามมุมไหน"
      },
      {
        kind: "given",
        prompt: "โจทย์บอกว่า AB ยาวเท่ากับ AC ข้อมูลนี้บอกอะไรเรา",
        choices: [
          "มุม B กับมุม C ข้างในรูปสามเหลี่ยมมีขนาดเท่ากัน",
          "มุม A กับมุม B มีขนาดเท่ากัน",
          "ทุกมุมมีขนาด 60°"
        ],
        answer: 1,
        hints: [
          "รูปสามเหลี่ยมหน้าจั่วมีมุมที่ฐานเท่ากัน 2 มุม",
          "มุมที่เท่ากันคือมุมที่อยู่ตรงข้ามกับด้านที่ยาวเท่ากัน คือมุมที่ B และมุมที่ C"
        ],
        explain: "รูปสามเหลี่ยมหน้าจั่วมีด้านเท่ากัน 2 ด้าน และ<b>มุมที่ฐานเท่ากัน 2 มุม</b><br>ด้านที่เท่ากันคือ AB กับ AC ซึ่งมาเจอกันที่ A ฐานจึงเป็น BC และมุมที่ฐานคือ<b>มุม B กับมุม ACB</b><br>มุม A เป็นมุมยอด ไม่จำเป็นต้องเท่ากับมุมที่ฐาน<br>ทุกมุมเป็น 60° ต่อเมื่อเป็นสามเหลี่ยมด้านเท่า แต่ข้อนี้มุม A = 52° จึงไม่ใช่",
        fig: "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูปเดิม แรเงามุม B และมุม C ข้างใน ซึ่งเป็นมุมฐานที่เท่ากัน\"><path d=\"M85 160 L107 160 A22 22 0 0 0 94.6 140.2 Z\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1\"/><path d=\"M195 160 L185.4 140.2 A22 22 0 0 0 173 160 Z\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1\"/><path d=\"M195 160 L215 160 A20 20 0 0 0 186.2 142 Z\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><path d=\"M140 47.2 L130.4 67 A22 22 0 0 0 149.6 67 Z\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><polygon points=\"140,47.2 85,160 195,160\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"195\" y1=\"160\" x2=\"292\" y2=\"160\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"108\" y1=\"101.4\" x2=\"117\" y2=\"105.8\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"163\" y1=\"105.8\" x2=\"172\" y2=\"101.4\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"140\" y=\"38\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">A</text><text x=\"74\" y=\"174\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">B</text><text x=\"199\" y=\"177\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">C</text><text x=\"294\" y=\"177\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">D</text><text x=\"140\" y=\"92\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">52°</text><text x=\"215\" y=\"132\" fill=\"#c0392b\" font-size=\"16\" font-weight=\"bold\" text-anchor=\"middle\">?</text><text x=\"252\" y=\"70\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">มุม B กับมุม C</text><text x=\"252\" y=\"88\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ข้างในเท่ากัน</text></svg>"
      },
      {
        kind: "plan",
        prompt: "รู้ว่ามุม A = 52° และมุมที่ฐานสองมุมเท่ากัน จะหามุม ACB ได้อย่างไร",
        choices: [
          "180 − 52",
          "(180 − 52) ÷ 2",
          "52 ÷ 2"
        ],
        answer: 2,
        hints: [
          "มุมภายในรูปสามเหลี่ยมรวมกันได้ 180°",
          "เอา 180 ลบมุมยอด จะเหลือผลรวมของมุมที่ฐานสองมุม แล้วแบ่งครึ่ง"
        ],
        explain: "มุมภายในรูปสามเหลี่ยมรวมกันได้ 180°<br>เอามุมยอดออกก่อน 180 − 52 จะเหลือ<b>ผลรวมของมุมที่ฐานสองมุม</b><br>สองมุมนี้เท่ากัน จึงแบ่งครึ่ง: <b>(180 − 52) ÷ 2</b><br>ถ้าคิดแค่ 180 − 52 จะได้สองมุมรวมกัน ยังไม่ใช่มุมเดียว"
      },
      {
        kind: "calc",
        prompt: "มุม ACB มีขนาดกี่องศา",
        choices: [
          "128°",
          "26°",
          "64°"
        ],
        answer: 3,
        hints: [
          "คิด 180 − 52 ก่อน",
          "180 − 52 = 128 แล้วหาร 2"
        ],
        explain: "180 − 52 = 128 เป็นผลรวมของมุม B กับมุม ACB<br>128 ÷ 2 = <b>64°</b> ดังนั้นมุม B = มุม ACB = 64°<br>ตรวจ: 52 + 64 + 64 = 180 ถูกต้อง<br>128° คือยังไม่ได้แบ่งครึ่ง ส่วน 26° คือเอา 52 ไปหาร 2",
        fig: "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูปเดิม มุม B และมุม ACB เท่ากับ 64 องศา\"><path d=\"M85 160 L105 160 A20 20 0 0 0 93.8 142 Z\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1\"/><path d=\"M195 160 L186.2 142 A20 20 0 0 0 175 160 Z\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1\"/><path d=\"M195 160 L215 160 A20 20 0 0 0 186.2 142 Z\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><path d=\"M140 47.2 L130.4 67 A22 22 0 0 0 149.6 67 Z\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><polygon points=\"140,47.2 85,160 195,160\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"195\" y1=\"160\" x2=\"292\" y2=\"160\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"108\" y1=\"101.4\" x2=\"117\" y2=\"105.8\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"163\" y1=\"105.8\" x2=\"172\" y2=\"101.4\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"140\" y=\"38\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">A</text><text x=\"74\" y=\"174\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">B</text><text x=\"199\" y=\"177\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">C</text><text x=\"294\" y=\"177\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">D</text><text x=\"140\" y=\"92\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">52°</text><text x=\"215\" y=\"132\" fill=\"#c0392b\" font-size=\"16\" font-weight=\"bold\" text-anchor=\"middle\">?</text><text x=\"118\" y=\"147\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">64°</text><text x=\"163\" y=\"147\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">64°</text></svg>"
      },
      {
        kind: "calc",
        prompt: "B, C, D อยู่บนเส้นตรงเดียวกัน มุม ACB = 64° แล้วมุม ACD มีขนาดกี่องศา",
        choices: [
          "64°",
          "128°",
          "104°",
          "116°"
        ],
        answer: 4,
        hints: [
          "มุม ACB กับมุม ACD อยู่ติดกันบนเส้นตรง BD",
          "มุมบนเส้นตรงรวมกันได้ 180° จึงคิด 180 − 64"
        ],
        explain: "มุม ACB กับมุม ACD อยู่ติดกันบนเส้นตรง BD มุมบนเส้นตรงรวมกันได้ 180°<br>มุม ACD = 180 − 64 = <b>116°</b><br>ตรวจอีกทาง: มุมข้างนอกของรูปสามเหลี่ยม เท่ากับผลบวกของมุมข้างในอีกสองมุมที่อยู่ไกลออกไป คือ 52 + 64 = 116 ตรงกัน<br>64° คือมุมข้างใน 128° คือ 180 − 52 และ 104° คือ 52 × 2",
        fig: "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูปเดิม มุม ACB 64 องศา มุม ACD 116 องศา รวมกันบนเส้นตรงได้ 180 องศา\"><path d=\"M85 160 L105 160 A20 20 0 0 0 93.8 142 Z\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1\"/><path d=\"M195 160 L186.2 142 A20 20 0 0 0 175 160 Z\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1\"/><path d=\"M195 160 L215 160 A20 20 0 0 0 186.2 142 Z\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><path d=\"M140 47.2 L130.4 67 A22 22 0 0 0 149.6 67 Z\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><polygon points=\"140,47.2 85,160 195,160\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"195\" y1=\"160\" x2=\"292\" y2=\"160\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"108\" y1=\"101.4\" x2=\"117\" y2=\"105.8\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"163\" y1=\"105.8\" x2=\"172\" y2=\"101.4\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"140\" y=\"38\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">A</text><text x=\"74\" y=\"174\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">B</text><text x=\"199\" y=\"177\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">C</text><text x=\"294\" y=\"177\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">D</text><text x=\"140\" y=\"92\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">52°</text><text x=\"118\" y=\"147\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">64°</text><text x=\"163\" y=\"147\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">64°</text><text x=\"222\" y=\"132\" fill=\"#c0392b\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">116°</text><text x=\"250\" y=\"100\" fill=\"#1B2540\" font-size=\"12\" text-anchor=\"middle\">64 + 116 = 180</text></svg>"
      }
    ],
    answer: "116°",
    recap: [
      "AB = AC มุมที่ฐานเท่ากัน: มุม B = มุม ACB",
      "มุม ACB = (180 − 52) ÷ 2 = 64°",
      "มุมบนเส้นตรง: มุม ACD = 180 − 64 = 116°"
    ],
    trap: "หามุมข้างใน 64° ได้แล้วตอบเลย ทั้งที่โจทย์ถาม<b>มุมข้างนอก</b> ACD ต้องเอา 180 − 64 อีกขั้น"
  },
  {
    id: "tm-angle-3",
    type: "angle",
    level: 3,
    title: "มุมหักระหว่างเส้นขนาน",
    src: "โจทย์ฝึกเพิ่ม",
    q: "จากรูป AB ขนานกับ CD จุด E อยู่ระหว่างเส้นขนานทั้งสอง ลาก BE และ DE ทำให้มุม ABE = (2x)° มุม CDE = (x + 15)° และมุม BED = 90° มุม CDE มีขนาดกี่องศา",
    fig: "<svg viewBox=\"0 0 320 200\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"เส้นตรง AB ขนานกับ CD จุด E อยู่ระหว่างเส้นขนาน ลาก BE และ ED มุม ABE เท่ากับ (2x) องศา มุม CDE เท่ากับ (x + 15) องศา และมุม BED เท่ากับ 90 องศา\"><path d=\"M185 40 L161 40 A24 24 0 0 0 169.6 58.4 Z\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><path d=\"M195 150 L176.6 134.6 A24 24 0 0 0 171 150 Z\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><line x1=\"55\" y1=\"40\" x2=\"275\" y2=\"40\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"55\" y1=\"150\" x2=\"275\" y2=\"150\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"185\" y1=\"40\" x2=\"135\" y2=\"100\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"135\" y1=\"100\" x2=\"195\" y2=\"150\" stroke=\"#1B2540\" stroke-width=\"2\"/><path d=\"M247 34 L255 40 L247 46 M247 144 L255 150 L247 156\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"2\"/><circle cx=\"185\" cy=\"40\" r=\"3\" fill=\"#1B2540\"/><circle cx=\"135\" cy=\"100\" r=\"3\" fill=\"#1B2540\"/><circle cx=\"195\" cy=\"150\" r=\"3\" fill=\"#1B2540\"/><text x=\"61\" y=\"31\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">A</text><text x=\"189\" y=\"31\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">B</text><text x=\"61\" y=\"169\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">C</text><text x=\"199\" y=\"169\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">D</text><text x=\"123\" y=\"105\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">E</text><text x=\"155\" y=\"64\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"end\">(2x)°</text><text x=\"161\" y=\"141\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"end\">(x + 15)°</text><text x=\"161\" y=\"105\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">90°</text></svg>",
    steps: [
      {
        kind: "ask",
        prompt: "ข้อนี้ให้เราหาอะไร",
        choices: [
          "ค่าของ x",
          "ขนาดของมุม CDE",
          "ขนาดของมุม ABE"
        ],
        answer: 2,
        hints: [
          "ดูประโยคสุดท้ายของโจทย์ ถามชื่อมุมไหน",
          "โจทย์ถามว่า มุม CDE มีขนาดกี่องศา"
        ],
        explain: "โจทย์ถาม<b>ขนาดของมุม CDE</b> ซึ่งเขียนไว้ว่า (x + 15)°<br>เราต้องหา x ให้ได้ก่อน แล้วเอาไป<b>แทนค่า</b>ใน x + 15 อีกขั้นหนึ่ง<br>ค่า x เป็นแค่ผลระหว่างทาง โจทย์แบบนี้ชอบใส่ค่า x ไว้เป็นตัวเลือกหลอก"
      },
      {
        kind: "given",
        prompt: "ข้อใดเก็บข้อมูลจากโจทย์ได้ถูกต้อง",
        choices: [
          "มุม ABE = (x + 15)° มุม CDE = (2x)° มุม BED = 90°",
          "มุม ABE = (2x)° มุม CDE = (x + 15)° มุม BED = 180°",
          "มุม ABE = (2x)° มุม CDE = (x + 15)° มุม BED = 90°"
        ],
        answer: 3,
        hints: [
          "เทียบกับโจทย์ทีละมุม มุมที่จุด B มุมที่จุด D และมุมที่จุด E",
          "มุมที่ B คือ (2x)° มุมที่ D คือ (x + 15)° และมุมหักที่ E คือ 90°"
        ],
        explain: "มุม ABE อยู่ที่จุด B (ด้านบน) = (2x)°<br>มุม CDE อยู่ที่จุด D (ด้านล่าง) = (x + 15)°<br>มุม BED อยู่ที่จุด E (ตรงมุมหัก) = 90°<br>ตัวอักษร<b>ตัวกลาง</b>ของชื่อมุมบอกว่ามุมอยู่ที่จุดไหน ถ้าสลับมุมบนกับมุมล่าง สมการยังแก้ได้ แต่คำตอบสุดท้ายจะผิด"
      },
      {
        kind: "plan",
        prompt: "ลากเส้นประ EG ผ่านจุด E ให้ขนานกับ AB และ CD (ดูรูป) มุม BED จะเท่ากับอะไร",
        choices: [
          "มุม ABE + มุม CDE",
          "มุม ABE − มุม CDE",
          "180° − มุม ABE − มุม CDE"
        ],
        answer: 1,
        hints: [
          "เส้นประแบ่งมุม BED เป็น 2 ส่วน คือส่วนบนกับส่วนล่าง",
          "ส่วนบนเป็นมุมแย้งกับมุม ABE ส่วนล่างเป็นมุมแย้งกับมุม CDE"
        ],
        explain: "มุม BED ไม่ได้อยู่บนเส้นขนานเส้นไหนเลย จึงใช้กฎมุมแย้งตรง ๆ ไม่ได้ เราจึง<b>สร้างเส้นช่วย</b> EG ผ่าน E ให้ขนานกับ AB และ CD<br>เส้นประแบ่งมุม BED เป็น 2 ส่วน<br>ส่วนบน (มุม BEG) เป็นมุมแย้งกับมุม ABE เพราะ AB ขนานกับ EG จึงเท่ากับ (2x)°<br>ส่วนล่าง (มุม GED) เป็นมุมแย้งกับมุม CDE เพราะ EG ขนานกับ CD จึงเท่ากับ (x + 15)°<br>ดังนั้น <b>มุม BED = มุม ABE + มุม CDE</b>",
        fig: "<svg viewBox=\"0 0 320 200\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูปเดิม ลากเส้นประ EG ผ่านจุด E ขนานกับ AB และ CD แบ่งมุม BED เป็นสองส่วน ส่วนบนเท่ากับมุม ABE ส่วนล่างเท่ากับมุม CDE\"><path d=\"M185 40 L161 40 A24 24 0 0 0 169.6 58.4 Z\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1\"/><path d=\"M195 150 L176.6 134.6 A24 24 0 0 0 171 150 Z\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><path d=\"M135 100 L161 100 A26 26 0 0 0 151.6 80 Z\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1\"/><path d=\"M135 100 L155 116.6 A26 26 0 0 0 161 100 Z\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><line x1=\"55\" y1=\"40\" x2=\"275\" y2=\"40\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"55\" y1=\"150\" x2=\"275\" y2=\"150\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"185\" y1=\"40\" x2=\"135\" y2=\"100\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"135\" y1=\"100\" x2=\"195\" y2=\"150\" stroke=\"#1B2540\" stroke-width=\"2\"/><path d=\"M247 34 L255 40 L247 46 M247 144 L255 150 L247 156\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"135\" y1=\"100\" x2=\"275\" y2=\"100\" stroke=\"#c0392b\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/><text x=\"287\" y=\"105\" fill=\"#c0392b\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">G</text><circle cx=\"185\" cy=\"40\" r=\"3\" fill=\"#1B2540\"/><circle cx=\"135\" cy=\"100\" r=\"3\" fill=\"#1B2540\"/><circle cx=\"195\" cy=\"150\" r=\"3\" fill=\"#1B2540\"/><text x=\"61\" y=\"31\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">A</text><text x=\"189\" y=\"31\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">B</text><text x=\"61\" y=\"169\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">C</text><text x=\"199\" y=\"169\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">D</text><text x=\"123\" y=\"105\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">E</text><text x=\"155\" y=\"64\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"end\">(2x)°</text><text x=\"161\" y=\"141\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"end\">(x + 15)°</text><text x=\"187\" y=\"88\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">(2x)°</text><text x=\"197\" y=\"121\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">(x + 15)°</text><text x=\"160\" y=\"192\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">มุมสีเดียวกันเป็นมุมแย้ง มีขนาดเท่ากัน</text></svg>"
      },
      {
        kind: "calc",
        prompt: "จาก 2x + (x + 15) = 90 ค่า x เท่ากับเท่าใด",
        choices: [
          "35",
          "30",
          "25"
        ],
        answer: 3,
        hints: [
          "รวมพจน์ที่มี x ก่อน 2x + x = 3x",
          "3x + 15 = 90 จึงได้ 3x = 75"
        ],
        explain: "2x + (x + 15) = 90<br>รวม x เข้าด้วยกัน: 3x + 15 = 90<br>ลบ 15 ออกทั้งสองข้าง: 3x = 75<br>หารด้วย 3: x = <b>25</b><br>30 คือลืมลบ 15 (90 ÷ 3) ส่วน 35 คือเอา 15 ไปบวก (105 ÷ 3)"
      },
      {
        kind: "calc",
        prompt: "เมื่อ x = 25 มุม CDE = (x + 15)° มีขนาดกี่องศา",
        choices: [
          "25°",
          "50°",
          "65°",
          "40°"
        ],
        answer: 4,
        hints: [
          "แทน x = 25 ลงใน x + 15",
          "คิด 25 + 15"
        ],
        explain: "มุม CDE = x + 15 = 25 + 15 = <b>40°</b><br>ตรวจ: มุม ABE = 2 × 25 = 50° และ 50 + 40 = 90 ตรงกับมุม BED ที่โจทย์ให้<br>25° คือค่า x ยังไม่ได้แทนค่า 50° คือมุม ABE ซึ่งเป็นคนละมุม และ 65° คือ 90 − 25",
        fig: "<svg viewBox=\"0 0 320 200\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูปเดิม แทน x เท่ากับ 25 มุม ABE เท่ากับ 50 องศา มุม CDE เท่ากับ 40 องศา รวมที่ E ได้ 90 องศา\"><path d=\"M185 40 L161 40 A24 24 0 0 0 169.6 58.4 Z\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1\"/><path d=\"M195 150 L176.6 134.6 A24 24 0 0 0 171 150 Z\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><path d=\"M135 100 L161 100 A26 26 0 0 0 151.6 80 Z\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1\"/><path d=\"M135 100 L155 116.6 A26 26 0 0 0 161 100 Z\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><line x1=\"55\" y1=\"40\" x2=\"275\" y2=\"40\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"55\" y1=\"150\" x2=\"275\" y2=\"150\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"185\" y1=\"40\" x2=\"135\" y2=\"100\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"135\" y1=\"100\" x2=\"195\" y2=\"150\" stroke=\"#1B2540\" stroke-width=\"2\"/><path d=\"M247 34 L255 40 L247 46 M247 144 L255 150 L247 156\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"135\" y1=\"100\" x2=\"275\" y2=\"100\" stroke=\"#c0392b\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/><text x=\"287\" y=\"105\" fill=\"#c0392b\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">G</text><circle cx=\"185\" cy=\"40\" r=\"3\" fill=\"#1B2540\"/><circle cx=\"135\" cy=\"100\" r=\"3\" fill=\"#1B2540\"/><circle cx=\"195\" cy=\"150\" r=\"3\" fill=\"#1B2540\"/><text x=\"61\" y=\"31\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">A</text><text x=\"189\" y=\"31\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">B</text><text x=\"61\" y=\"169\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">C</text><text x=\"199\" y=\"169\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">D</text><text x=\"123\" y=\"105\" fill=\"#1B2540\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\">E</text><text x=\"155\" y=\"64\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"end\">50°</text><text x=\"161\" y=\"141\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"end\">40°</text><text x=\"187\" y=\"88\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">50°</text><text x=\"197\" y=\"121\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">40°</text><text x=\"160\" y=\"192\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">x = 25 มุม ABE = 50° มุม CDE = 40°</text></svg>"
      }
    ],
    answer: "40°",
    recap: [
      "ลากเส้นผ่าน E ขนานกับ AB: มุม BED = มุม ABE + มุม CDE",
      "2x + (x + 15) = 90 ได้ 3x = 75 และ x = 25",
      "มุม CDE = 25 + 15 = 40°"
    ],
    trap: "ได้ x = 25 แล้วตอบ 25° เลย ทั้งที่โจทย์ถาม<b>มุม CDE</b> ต้องแทนค่าใน x + 15 และอย่าไปแทนผิดมุมเป็น 2x"
  },
  {
    id: "tm-prob-1",
    type: "prob",
    level: 1,
    title: "ลูกเต๋ารูปพาหนะ",
    src: "แนวบดินทร ชุดที่ 1 ข้อ 25",
    ref: {
      sid: "bd-math",
      qid: "bd-ma-70n-25"
    },
    q: "ลูกเต๋าลูกหนึ่งมี 6 หน้า แต่ละหน้าเป็นรูปภาพ ได้แก่ รถยนต์ รถจักรยาน เรือ เครื่องบิน รถไฟ และรถบรรทุก ถ้าโยนลูกเต๋าลูกนี้ 1 ครั้ง เหตุการณ์ใดต่อไปนี้มีโอกาสเกิดขึ้น<b>มากที่สุด</b><ul><li>ขึ้นรูปพาหนะที่แล่นในน้ำ</li><li>ขึ้นรูปพาหนะที่บินบนฟ้า</li><li>ขึ้นรูปพาหนะที่มี 2 ล้อ</li><li>ขึ้นรูปพาหนะที่วิ่งบนบก</li></ul>",
    fig: "<svg viewBox=\"0 0 320 188\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"หน้าของลูกเต๋า 6 หน้า ได้แก่ รถยนต์ รถจักรยาน เรือ เครื่องบิน รถไฟ และรถบรรทุก\"><rect x=\"14\" y=\"22\" width=\"92\" height=\"50\" rx=\"8\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"60\" y=\"52\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">รถยนต์</text><rect x=\"114\" y=\"22\" width=\"92\" height=\"50\" rx=\"8\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"160\" y=\"52\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">รถจักรยาน</text><rect x=\"214\" y=\"22\" width=\"92\" height=\"50\" rx=\"8\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"260\" y=\"52\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">เรือ</text><rect x=\"14\" y=\"84\" width=\"92\" height=\"50\" rx=\"8\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"60\" y=\"114\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">เครื่องบิน</text><rect x=\"114\" y=\"84\" width=\"92\" height=\"50\" rx=\"8\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"160\" y=\"114\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">รถไฟ</text><rect x=\"214\" y=\"84\" width=\"92\" height=\"50\" rx=\"8\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"260\" y=\"114\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">รถบรรทุก</text><text x=\"160\" y=\"166\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ลูกเต๋า 6 หน้า แต่ละหน้ามีโอกาสขึ้นเท่ากัน</text></svg>",
    steps: [
      {
        kind: "ask",
        prompt: "ข้อนี้ให้เราหาอะไร",
        choices: [
          "เหตุการณ์ที่มีโอกาสเกิดมากที่สุด",
          "เหตุการณ์ที่มีโอกาสเกิดน้อยที่สุด",
          "จำนวนหน้าทั้งหมดของลูกเต๋า"
        ],
        answer: 1,
        hints: [
          "ดูคำที่เป็นตัวหนาในโจทย์",
          "โจทย์ถามว่าเหตุการณ์ใดมีโอกาสเกิดขึ้นมากที่สุด"
        ],
        explain: "โจทย์ให้เลือก<b>เหตุการณ์ที่มีโอกาสเกิดมากที่สุด</b>จาก 4 เหตุการณ์<br>เราไม่ต้องคิดโอกาสออกมาเป็นเศษส่วนให้ครบทุกข้อก็ได้ แค่รู้ว่าเหตุการณ์ไหน<b>ชนะ</b>ก็พอ<br>ต้องระวังคำว่า มากที่สุด กับ น้อยที่สุด อ่านให้ชัดก่อนเริ่ม"
      },
      {
        kind: "given",
        prompt: "ลูกเต๋าลูกนี้มีกี่หน้า และแต่ละหน้ามีโอกาสขึ้นเป็นอย่างไร",
        choices: [
          "6 หน้า หน้าที่เป็นรถมีโอกาสขึ้นมากกว่า",
          "6 หน้า ทุกหน้ามีโอกาสขึ้นเท่ากัน",
          "4 หน้า ทุกหน้ามีโอกาสขึ้นเท่ากัน"
        ],
        answer: 2,
        hints: [
          "นับชื่อรูปภาพในโจทย์ว่ามีกี่รูป",
          "มี 6 รูป หน้าละ 1 รูป และลูกเต๋าแต่ละหน้ามีขนาดเท่ากัน"
        ],
        explain: "โจทย์บอกว่าลูกเต๋ามี <b>6 หน้า</b> หน้าละ 1 รูป คือ รถยนต์ รถจักรยาน เรือ เครื่องบิน รถไฟ รถบรรทุก<br>ลูกเต๋าทุกหน้ามีขนาดเท่ากัน <b>แต่ละหน้าจึงมีโอกาสขึ้นเท่ากัน</b> คือ 1 ใน 6<br>เลข 4 คือจำนวนเหตุการณ์ที่ให้เลือก ไม่ใช่จำนวนหน้า<br>ถึงจะมีรถหลายชนิด แต่<b>หน้าแต่ละหน้า</b>ก็ยังมีโอกาสเท่ากัน"
      },
      {
        kind: "plan",
        prompt: "จะรู้ได้อย่างไรว่าเหตุการณ์ไหนมีโอกาสเกิดมากที่สุด",
        choices: [
          "ทุกเหตุการณ์มีโอกาสเท่ากัน เพราะทุกหน้ามีโอกาสเท่ากัน",
          "เลือกเหตุการณ์ที่มีหน้าตรงเงื่อนไขเพียงหน้าเดียว",
          "นับว่าแต่ละเหตุการณ์มีกี่หน้าที่ตรงเงื่อนไข แล้วเลือกที่มากที่สุด"
        ],
        answer: 3,
        hints: [
          "แต่ละหน้ามีโอกาสเท่ากัน ถ้าเหตุการณ์หนึ่งมีหลายหน้าที่ใช้ได้ จะเป็นอย่างไร",
          "ยิ่งมีหน้าที่ตรงเงื่อนไขมาก โอกาสยิ่งมาก"
        ],
        explain: "โอกาสของเหตุการณ์ = จำนวนหน้าที่ตรงเงื่อนไข ÷ จำนวนหน้าทั้งหมด<br>ทุกเหตุการณ์มีตัวส่วนเป็น 6 เหมือนกัน จึงเทียบกันที่<b>ตัวเศษ</b>ได้เลย<br>เหตุการณ์ที่มี<b>หน้าตรงเงื่อนไขมากที่สุด</b> จะมีโอกาสเกิดมากที่สุด<br>แต่ละหน้ามีโอกาสเท่ากันก็จริง แต่แต่ละ<b>เหตุการณ์</b>มีจำนวนหน้าไม่เท่ากัน โอกาสจึงไม่เท่ากัน"
      },
      {
        kind: "calc",
        prompt: "มีกี่หน้าที่เป็นพาหนะวิ่งบนบก",
        choices: [
          "2 หน้า",
          "3 หน้า",
          "4 หน้า"
        ],
        answer: 3,
        hints: [
          "ไล่ดูทีละหน้าว่าวิ่งบนบกหรือไม่ รถจักรยานกับรถไฟก็ต้องคิดด้วย",
          "รถยนต์ รถจักรยาน รถไฟ รถบรรทุก วิ่งบนบกทั้งหมด"
        ],
        explain: "ไล่ทีละหน้า: รถยนต์ (บก) รถจักรยาน (บก) เรือ (น้ำ) เครื่องบิน (ฟ้า) รถไฟ (บก) รถบรรทุก (บก)<br>พาหนะวิ่งบนบกมี <b>4 หน้า</b><br>ถ้านับได้ 3 แสดงว่าลืมรถจักรยานหรือรถไฟ ถ้านับได้ 2 คือนับแค่รถยนต์กับรถบรรทุก<br>วิธีกันพลาดคือ<b>ไล่ทีละหน้าให้ครบ 6 หน้า</b> ไม่นึกเอาจากความรู้สึก",
        fig: "<svg viewBox=\"0 0 320 188\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"หน้าของลูกเต๋า 6 หน้า ระบายสีเหลืองหน้าที่เป็นพาหนะวิ่งบนบก 4 หน้า คือ รถยนต์ รถจักรยาน รถไฟ รถบรรทุก\"><rect x=\"14\" y=\"22\" width=\"92\" height=\"50\" rx=\"8\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"60\" y=\"52\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">รถยนต์</text><rect x=\"114\" y=\"22\" width=\"92\" height=\"50\" rx=\"8\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"160\" y=\"52\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">รถจักรยาน</text><rect x=\"214\" y=\"22\" width=\"92\" height=\"50\" rx=\"8\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"260\" y=\"52\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">เรือ</text><rect x=\"14\" y=\"84\" width=\"92\" height=\"50\" rx=\"8\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"60\" y=\"114\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">เครื่องบิน</text><rect x=\"114\" y=\"84\" width=\"92\" height=\"50\" rx=\"8\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"160\" y=\"114\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">รถไฟ</text><rect x=\"214\" y=\"84\" width=\"92\" height=\"50\" rx=\"8\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"260\" y=\"114\" fill=\"#1B2540\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\">รถบรรทุก</text><text x=\"160\" y=\"162\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">วิ่งบนบก 4 หน้า (สีเหลือง)</text></svg>"
      },
      {
        kind: "calc",
        prompt: "นับหน้าของเหตุการณ์ที่เหลือ แล้วเลือกเหตุการณ์ที่มีโอกาสเกิดมากที่สุด",
        choices: [
          "ขึ้นรูปพาหนะที่แล่นในน้ำ",
          "ขึ้นรูปพาหนะที่วิ่งบนบก",
          "ขึ้นรูปพาหนะที่มี 2 ล้อ",
          "ขึ้นรูปพาหนะที่บินบนฟ้า"
        ],
        answer: 2,
        hints: [
          "แล่นในน้ำมีกี่หน้า บินบนฟ้ามีกี่หน้า มี 2 ล้อมีกี่หน้า",
          "ในน้ำ 1 หน้า บนฟ้า 1 หน้า มี 2 ล้อ 1 หน้า บนบก 4 หน้า"
        ],
        explain: "แล่นในน้ำ: เรือ = 1 หน้า โอกาส <sup>1</sup>/<sub>6</sub><br>บินบนฟ้า: เครื่องบิน = 1 หน้า โอกาส <sup>1</sup>/<sub>6</sub><br>มี 2 ล้อ: รถจักรยาน = 1 หน้า โอกาส <sup>1</sup>/<sub>6</sub><br>วิ่งบนบก: 4 หน้า โอกาส <sup>4</sup>/<sub>6</sub><br><sup>4</sup>/<sub>6</sub> มากที่สุด จึงตอบ <b>ขึ้นรูปพาหนะที่วิ่งบนบก</b><br>สังเกตว่ารถจักรยานถูกนับ 2 เหตุการณ์ (มี 2 ล้อ และวิ่งบนบก) ซึ่งไม่ผิด เพราะเรานับแยกทีละเหตุการณ์"
      }
    ],
    answer: "ขึ้นรูปพาหนะที่วิ่งบนบก (โอกาส 4/6)",
    recap: [
      "ลูกเต๋า 6 หน้า แต่ละหน้าโอกาสเท่ากัน",
      "ในน้ำ 1 หน้า บนฟ้า 1 หน้า มี 2 ล้อ 1 หน้า บนบก 4 หน้า",
      "4 หน้ามากที่สุด โอกาส 4/6 จึงตอบ วิ่งบนบก"
    ],
    trap: "นับพาหนะบนบกไม่ครบ เพราะลืมว่า<b>รถจักรยาน</b>กับ<b>รถไฟ</b>ก็วิ่งบนบกเหมือนกัน"
  },
  {
    id: "tm-prob-2",
    type: "prob",
    level: 2,
    title: "หยิบลูกบอลแล้วไม่ใส่คืน",
    src: "โจทย์ฝึกเพิ่ม",
    q: "กล่องทึบใบหนึ่งมีลูกบอลขนาดเท่ากัน เป็นสีแดง 5 ลูก สีน้ำเงิน 4 ลูก และสีเขียว 3 ลูก ต้นกล้าสุ่มหยิบลูกบอลออกมา 1 ลูก ได้สีแดง แล้ววางไว้นอกกล่องโดยไม่ใส่คืน จากนั้นใบข้าวสุ่มหยิบลูกบอลจากกล่องอีก 1 ลูก โอกาสที่ใบข้าวจะหยิบได้ลูกบอลสีน้ำเงินเป็นเท่าใด",
    fig: "<svg viewBox=\"0 0 320 184\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"กล่องมีลูกบอลสีแดง 5 ลูก สีน้ำเงิน 4 ลูก สีเขียว 3 ลูก รวม 12 ลูก\"><rect x=\"40\" y=\"18\" width=\"212\" height=\"136\" rx=\"10\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><circle cx=\"74\" cy=\"46\" r=\"14\" fill=\"#f29a8e\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"74\" y=\"51\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ด</text><circle cx=\"110\" cy=\"46\" r=\"14\" fill=\"#f29a8e\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"110\" y=\"51\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ด</text><circle cx=\"146\" cy=\"46\" r=\"14\" fill=\"#f29a8e\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"146\" y=\"51\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ด</text><circle cx=\"182\" cy=\"46\" r=\"14\" fill=\"#f29a8e\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"182\" y=\"51\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ด</text><circle cx=\"218\" cy=\"46\" r=\"14\" fill=\"#f29a8e\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"218\" y=\"51\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ด</text><circle cx=\"74\" cy=\"86\" r=\"14\" fill=\"#9cc3f0\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"74\" y=\"91\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">น</text><circle cx=\"110\" cy=\"86\" r=\"14\" fill=\"#9cc3f0\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"110\" y=\"91\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">น</text><circle cx=\"146\" cy=\"86\" r=\"14\" fill=\"#9cc3f0\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"146\" y=\"91\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">น</text><circle cx=\"182\" cy=\"86\" r=\"14\" fill=\"#9cc3f0\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"182\" y=\"91\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">น</text><circle cx=\"74\" cy=\"126\" r=\"14\" fill=\"#a6dba0\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"74\" y=\"131\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ข</text><circle cx=\"110\" cy=\"126\" r=\"14\" fill=\"#a6dba0\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"110\" y=\"131\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ข</text><circle cx=\"146\" cy=\"126\" r=\"14\" fill=\"#a6dba0\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"146\" y=\"131\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ข</text><text x=\"160\" y=\"174\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">แดง 5 ลูก น้ำเงิน 4 ลูก เขียว 3 ลูก รวม 12 ลูก</text></svg>",
    steps: [
      {
        kind: "ask",
        prompt: "ข้อนี้ให้เราหาอะไร",
        choices: [
          "โอกาสที่ต้นกล้าหยิบได้สีแดง",
          "โอกาสที่ใบข้าวหยิบได้สีน้ำเงิน",
          "จำนวนลูกบอลที่เหลือในกล่อง"
        ],
        answer: 2,
        hints: [
          "ดูประโยคสุดท้าย ถามถึงใครและสีอะไร",
          "โจทย์ถามโอกาสที่ใบข้าวจะหยิบได้ลูกบอลสีน้ำเงิน"
        ],
        explain: "โจทย์ถาม<b>โอกาสที่ใบข้าวหยิบได้สีน้ำเงิน</b> ซึ่งเป็นการหยิบ<b>ครั้งที่สอง</b><br>ต้นกล้าหยิบไปแล้ว และรู้ผลแล้วว่าได้สีแดง ตรงนั้นไม่ต้องคิดโอกาส<br>จำนวนลูกบอลที่เหลือเป็นของที่ต้องใช้ระหว่างทาง แต่ไม่ใช่คำตอบ"
      },
      {
        kind: "given",
        prompt: "ตอนที่ใบข้าวจะหยิบ ในกล่องมีลูกบอลทั้งหมดกี่ลูก",
        choices: [
          "11 ลูก",
          "12 ลูก",
          "7 ลูก"
        ],
        answer: 1,
        hints: [
          "ตอนแรกมีทั้งหมด 5 + 4 + 3 ลูก แล้วต้นกล้าหยิบออกไปโดยไม่ใส่คืน",
          "เดิม 12 ลูก หยิบออกไป 1 ลูก"
        ],
        explain: "ตอนแรกมี 5 + 4 + 3 = 12 ลูก<br>ต้นกล้าหยิบสีแดงออกไป 1 ลูก และ<b>ไม่ใส่คืน</b> ในกล่องจึงเหลือ 12 − 1 = <b>11 ลูก</b><br>คำว่า ไม่ใส่คืน คือกุญแจของข้อนี้ ถ้ายังใช้ 12 แสดงว่าลืมว่ามีลูกหนึ่งออกไปแล้ว<br>ส่วน 7 คือนับเฉพาะลูกที่ไม่ใช่สีน้ำเงิน ยังไม่ใช่จำนวนทั้งหมด",
        fig: "<svg viewBox=\"0 0 320 184\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"กล่องเดิม หยิบลูกบอลสีแดงออกไปวางนอกกล่อง 1 ลูก ในกล่องเหลือ 11 ลูก\"><rect x=\"40\" y=\"18\" width=\"212\" height=\"136\" rx=\"10\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><circle cx=\"74\" cy=\"46\" r=\"14\" fill=\"#f29a8e\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"74\" y=\"51\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ด</text><circle cx=\"110\" cy=\"46\" r=\"14\" fill=\"#f29a8e\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"110\" y=\"51\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ด</text><circle cx=\"146\" cy=\"46\" r=\"14\" fill=\"#f29a8e\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"146\" y=\"51\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ด</text><circle cx=\"182\" cy=\"46\" r=\"14\" fill=\"#f29a8e\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"182\" y=\"51\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ด</text><circle cx=\"218\" cy=\"46\" r=\"14\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><circle cx=\"74\" cy=\"86\" r=\"14\" fill=\"#9cc3f0\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"74\" y=\"91\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">น</text><circle cx=\"110\" cy=\"86\" r=\"14\" fill=\"#9cc3f0\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"110\" y=\"91\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">น</text><circle cx=\"146\" cy=\"86\" r=\"14\" fill=\"#9cc3f0\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"146\" y=\"91\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">น</text><circle cx=\"182\" cy=\"86\" r=\"14\" fill=\"#9cc3f0\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"182\" y=\"91\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">น</text><circle cx=\"74\" cy=\"126\" r=\"14\" fill=\"#a6dba0\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"74\" y=\"131\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ข</text><circle cx=\"110\" cy=\"126\" r=\"14\" fill=\"#a6dba0\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"110\" y=\"131\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ข</text><circle cx=\"146\" cy=\"126\" r=\"14\" fill=\"#a6dba0\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"146\" y=\"131\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ข</text><circle cx=\"288\" cy=\"46\" r=\"14\" fill=\"#f29a8e\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"288\" y=\"51\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ด</text><text x=\"288\" y=\"78\" fill=\"#1B2540\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\">หยิบออก</text><text x=\"160\" y=\"174\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ในกล่องเหลือ 12 − 1 = 11 ลูก</text></svg>"
      },
      {
        kind: "plan",
        prompt: "จะหาโอกาสที่ใบข้าวหยิบได้สีน้ำเงินได้อย่างไร",
        choices: [
          "จำนวนลูกสีน้ำเงิน ÷ จำนวนลูกสีอื่นในกล่อง",
          "จำนวนลูกทั้งหมดในกล่อง ÷ จำนวนลูกสีน้ำเงิน",
          "จำนวนลูกสีน้ำเงิน ÷ จำนวนลูกทั้งหมดที่เหลือในกล่อง"
        ],
        answer: 3,
        hints: [
          "โอกาส = จำนวนแบบที่อยากได้ ÷ จำนวนแบบทั้งหมด",
          "ที่อยากได้คือลูกสีน้ำเงิน ทั้งหมดคือลูกทุกลูกที่ยังอยู่ในกล่อง รวมสีน้ำเงินด้วย"
        ],
        explain: "โอกาส = จำนวนแบบที่อยากได้ ÷ จำนวนแบบทั้งหมด<br>ที่อยากได้ = ลูกสีน้ำเงิน ทั้งหมด = <b>ทุกลูกที่ยังอยู่ในกล่อง</b> (นับสีน้ำเงินด้วย)<br>ถ้าหารด้วยจำนวนลูกสีอื่น จะเป็นการเทียบน้ำเงินกับสีอื่น ซึ่งเป็นอัตราส่วน ไม่ใช่โอกาส<br>ถ้าเอาทั้งหมดเป็นตัวตั้ง จะได้ค่ามากกว่า 1 แต่โอกาสต้องไม่เกิน 1 เสมอ"
      },
      {
        kind: "calc",
        prompt: "โอกาสที่ใบข้าวจะหยิบได้ลูกบอลสีน้ำเงินเป็นเท่าใด",
        choices: [
          "1/3",
          "4/7",
          "3/11",
          "4/11"
        ],
        answer: 4,
        hints: [
          "ลูกสีน้ำเงินยังอยู่ครบไหม เพราะลูกที่ถูกหยิบออกไปเป็นสีแดง",
          "สีน้ำเงินยังมี 4 ลูก จากทั้งหมด 11 ลูก"
        ],
        explain: "ลูกที่ถูกหยิบออกไปเป็นสีแดง ลูกสีน้ำเงินจึงยังอยู่ครบ <b>4 ลูก</b><br>ในกล่องเหลือทั้งหมด 11 ลูก (แดง 4 น้ำเงิน 4 เขียว 3)<br>โอกาส = <b><sup>4</sup>/<sub>11</sub></b><br><sup>1</sup>/<sub>3</sub> คือ <sup>4</sup>/<sub>12</sub> ลืมว่าลูกบอลหายไป 1 ลูก <sup>4</sup>/<sub>7</sub> คือหารด้วยลูกสีอื่น และ <sup>3</sup>/<sub>11</sub> คือไปลดจำนวนสีน้ำเงิน ทั้งที่ลูกที่ออกไปเป็นสีแดง",
        fig: "<svg viewBox=\"0 0 320 184\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"กล่องเดิมที่เหลือ 11 ลูก เน้นลูกบอลสีน้ำเงิน 4 ลูก โอกาสเท่ากับ 4 ใน 11\"><rect x=\"40\" y=\"18\" width=\"212\" height=\"136\" rx=\"10\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><circle cx=\"74\" cy=\"46\" r=\"14\" fill=\"#f29a8e\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"74\" y=\"51\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ด</text><circle cx=\"110\" cy=\"46\" r=\"14\" fill=\"#f29a8e\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"110\" y=\"51\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ด</text><circle cx=\"146\" cy=\"46\" r=\"14\" fill=\"#f29a8e\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"146\" y=\"51\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ด</text><circle cx=\"182\" cy=\"46\" r=\"14\" fill=\"#f29a8e\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"182\" y=\"51\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ด</text><circle cx=\"218\" cy=\"46\" r=\"14\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><circle cx=\"74\" cy=\"86\" r=\"14\" fill=\"#9cc3f0\" stroke=\"#c0392b\" stroke-width=\"3.5\"/><text x=\"74\" y=\"91\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">น</text><circle cx=\"110\" cy=\"86\" r=\"14\" fill=\"#9cc3f0\" stroke=\"#c0392b\" stroke-width=\"3.5\"/><text x=\"110\" y=\"91\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">น</text><circle cx=\"146\" cy=\"86\" r=\"14\" fill=\"#9cc3f0\" stroke=\"#c0392b\" stroke-width=\"3.5\"/><text x=\"146\" y=\"91\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">น</text><circle cx=\"182\" cy=\"86\" r=\"14\" fill=\"#9cc3f0\" stroke=\"#c0392b\" stroke-width=\"3.5\"/><text x=\"182\" y=\"91\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">น</text><circle cx=\"74\" cy=\"126\" r=\"14\" fill=\"#a6dba0\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"74\" y=\"131\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ข</text><circle cx=\"110\" cy=\"126\" r=\"14\" fill=\"#a6dba0\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"110\" y=\"131\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ข</text><circle cx=\"146\" cy=\"126\" r=\"14\" fill=\"#a6dba0\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"146\" y=\"131\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ข</text><circle cx=\"288\" cy=\"46\" r=\"14\" fill=\"#f29a8e\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"288\" y=\"51\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ด</text><text x=\"288\" y=\"78\" fill=\"#1B2540\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\">หยิบออก</text><text x=\"160\" y=\"174\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">น้ำเงิน 4 ลูก จากทั้งหมด 11 ลูก โอกาส = 4/11</text></svg>"
      }
    ],
    answer: "4/11",
    recap: [
      "เดิมมี 5 + 4 + 3 = 12 ลูก",
      "หยิบสีแดงออก 1 ลูก ไม่ใส่คืน เหลือ 11 ลูก",
      "สีน้ำเงินยังมี 4 ลูก โอกาส = 4/11"
    ],
    trap: "ลืมคำว่า<b>ไม่ใส่คืน</b> แล้วใช้ 12 เป็นตัวส่วน ได้ <sup>4</sup>/<sub>12</sub> = <sup>1</sup>/<sub>3</sub> ซึ่งผิด ต้องลดจำนวนทั้งหมดเป็น 11 ก่อน"
  },
  {
    id: "tm-prob-3",
    type: "prob",
    level: 3,
    title: "ลูกเต๋า 2 ลูก ผลรวมจำนวนประกอบ",
    src: "แนวสามเสน ชุดที่ 1 ข้อ 20",
    ref: {
      sid: "ss-math",
      qid: "ss-ma-69n-20"
    },
    q: "ทอดลูกเต๋าสีแดง 1 ลูก และสีเขียว 1 ลูก พร้อมกัน 1 ครั้ง ลูกเต๋าแต่ละลูกมีแต้ม 1 ถึง 6 ผลลัพธ์ที่ผลรวมของแต้มเป็น<b>จำนวนประกอบ</b>มีกี่แบบ",
    fig: "<svg viewBox=\"0 0 320 208\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"ตารางผลรวมแต้มของลูกเต๋าสีแดงกับสีเขียว 6 แถว 6 คอลัมน์ รวม 36 ช่อง\"><text x=\"186\" y=\"16\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ลูกเต๋าสีเขียว</text><text x=\"40\" y=\"112\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ลูกเต๋า</text><text x=\"40\" y=\"130\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">สีแดง</text><text x=\"111\" y=\"40\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">1</text><text x=\"82\" y=\"66\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">1</text><text x=\"141\" y=\"40\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">2</text><text x=\"82\" y=\"88\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">2</text><text x=\"171\" y=\"40\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">3</text><text x=\"82\" y=\"110\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">3</text><text x=\"201\" y=\"40\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">4</text><text x=\"82\" y=\"132\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">4</text><text x=\"231\" y=\"40\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">5</text><text x=\"82\" y=\"154\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">5</text><text x=\"261\" y=\"40\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">6</text><text x=\"82\" y=\"176\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">6</text><rect x=\"96\" y=\"50\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"111\" y=\"66\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">2</text><rect x=\"126\" y=\"50\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"141\" y=\"66\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">3</text><rect x=\"156\" y=\"50\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"171\" y=\"66\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">4</text><rect x=\"186\" y=\"50\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"201\" y=\"66\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">5</text><rect x=\"216\" y=\"50\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"231\" y=\"66\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">6</text><rect x=\"246\" y=\"50\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"261\" y=\"66\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">7</text><rect x=\"96\" y=\"72\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"111\" y=\"88\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">3</text><rect x=\"126\" y=\"72\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"141\" y=\"88\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">4</text><rect x=\"156\" y=\"72\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"171\" y=\"88\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">5</text><rect x=\"186\" y=\"72\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"201\" y=\"88\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">6</text><rect x=\"216\" y=\"72\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"231\" y=\"88\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">7</text><rect x=\"246\" y=\"72\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"261\" y=\"88\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">8</text><rect x=\"96\" y=\"94\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"111\" y=\"110\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">4</text><rect x=\"126\" y=\"94\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"141\" y=\"110\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">5</text><rect x=\"156\" y=\"94\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"171\" y=\"110\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">6</text><rect x=\"186\" y=\"94\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"201\" y=\"110\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">7</text><rect x=\"216\" y=\"94\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"231\" y=\"110\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">8</text><rect x=\"246\" y=\"94\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"261\" y=\"110\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">9</text><rect x=\"96\" y=\"116\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"111\" y=\"132\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">5</text><rect x=\"126\" y=\"116\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"141\" y=\"132\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">6</text><rect x=\"156\" y=\"116\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"171\" y=\"132\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">7</text><rect x=\"186\" y=\"116\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"201\" y=\"132\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">8</text><rect x=\"216\" y=\"116\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"231\" y=\"132\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">9</text><rect x=\"246\" y=\"116\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"261\" y=\"132\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">10</text><rect x=\"96\" y=\"138\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"111\" y=\"154\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">6</text><rect x=\"126\" y=\"138\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"141\" y=\"154\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">7</text><rect x=\"156\" y=\"138\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"171\" y=\"154\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">8</text><rect x=\"186\" y=\"138\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"201\" y=\"154\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">9</text><rect x=\"216\" y=\"138\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"231\" y=\"154\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">10</text><rect x=\"246\" y=\"138\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"261\" y=\"154\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">11</text><rect x=\"96\" y=\"160\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"111\" y=\"176\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">7</text><rect x=\"126\" y=\"160\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"141\" y=\"176\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">8</text><rect x=\"156\" y=\"160\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"171\" y=\"176\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">9</text><rect x=\"186\" y=\"160\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"201\" y=\"176\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">10</text><rect x=\"216\" y=\"160\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"231\" y=\"176\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">11</text><rect x=\"246\" y=\"160\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"261\" y=\"176\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">12</text><rect x=\"96\" y=\"50\" width=\"180\" height=\"132\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"160\" y=\"200\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ตัวเลขในช่อง = ผลรวมแต้มของสองลูก (36 ช่อง)</text></svg>",
    steps: [
      {
        kind: "ask",
        prompt: "ข้อนี้ให้เราหาอะไร",
        choices: [
          "จำนวนแบบทั้งหมดที่เกิดขึ้นได้",
          "จำนวนแบบที่ผลรวมเป็นจำนวนประกอบ",
          "จำนวนแบบที่ผลรวมเป็นจำนวนเฉพาะ"
        ],
        answer: 2,
        hints: [
          "ดูคำที่เป็นตัวหนาในโจทย์",
          "โจทย์ถามผลลัพธ์ที่ผลรวมของแต้มเป็นจำนวนประกอบ ว่ามีกี่แบบ"
        ],
        explain: "โจทย์ถาม<b>จำนวนแบบ</b>ที่ผลรวมของแต้มเป็น<b>จำนวนประกอบ</b><br>คำตอบเป็นจำนวนนับ (กี่แบบ) ไม่ใช่เศษส่วน เพราะโจทย์ไม่ได้ถามโอกาส<br>จำนวนเฉพาะเป็นพวกตรงข้าม ต้องอ่านให้ชัดว่าโจทย์ต้องการพวกไหน"
      },
      {
        kind: "given",
        prompt: "ทอดลูกเต๋า 2 ลูกที่สีต่างกัน ผลลัพธ์ทั้งหมดมีกี่แบบ",
        choices: [
          "36 แบบ",
          "12 แบบ",
          "18 แบบ"
        ],
        answer: 1,
        hints: [
          "ดูตาราง มีกี่แถว กี่คอลัมน์",
          "ลูกแดงออกได้ 6 แบบ แต่ละแบบจับคู่กับลูกเขียวได้อีก 6 แบบ"
        ],
        explain: "ลูกสีแดงออกได้ 6 แบบ และ<b>แต่ละแบบ</b>จับคู่กับลูกสีเขียวได้อีก 6 แบบ<br>ผลลัพธ์ทั้งหมด = 6 × 6 = <b>36 แบบ</b> ตรงกับตารางที่มี 6 แถว 6 คอลัมน์<br>ต้อง<b>คูณ</b> ไม่ใช่บวก (6 + 6 = 12) เพราะเป็นการจับคู่<br>ลูกเต๋าสีต่างกัน (แดง 1, เขียว 3) กับ (แดง 3, เขียว 1) จึงเป็น<b>คนละแบบ</b> ไม่ต้องหาร 2"
      },
      {
        kind: "plan",
        prompt: "ผลรวมของแต้มเป็นได้ตั้งแต่ 2 ถึง 12 ผลรวมค่าใดบ้างที่เป็นจำนวนประกอบ",
        choices: [
          "4, 6, 8, 10, 12",
          "4, 6, 8, 9, 10, 12",
          "2, 4, 6, 8, 9, 10, 12"
        ],
        answer: 2,
        hints: [
          "จำนวนประกอบคือจำนวนที่มีตัวประกอบมากกว่า 2 ตัว (หารลงตัวด้วยจำนวนอื่นนอกจาก 1 กับตัวมันเอง)",
          "จำนวนประกอบไม่ได้มีแค่จำนวนคู่ ลองดู 9 และ 2 เป็นจำนวนเฉพาะ"
        ],
        explain: "<b>จำนวนประกอบ</b>คือจำนวนที่มีตัวประกอบมากกว่า 2 ตัว<br>ไล่ตั้งแต่ 2 ถึง 12: จำนวนเฉพาะคือ 2, 3, 5, 7, 11 ที่เหลือเป็นจำนวนประกอบ คือ <b>4, 6, 8, 9, 10, 12</b><br>9 เป็นจำนวนประกอบ เพราะ 9 = 3 × 3 ถึงจะเป็นจำนวนคี่ก็ตาม<br>2 เป็นจำนวนเฉพาะ เพราะมีตัวประกอบแค่ 1 กับ 2 ถึงจะเป็นจำนวนคู่ก็ตาม"
      },
      {
        kind: "calc",
        prompt: "ลองนับก่อน 1 ค่า ผลรวมเป็น 4 มีกี่แบบ (ดูจากตาราง)",
        choices: [
          "2 แบบ",
          "3 แบบ",
          "4 แบบ"
        ],
        answer: 2,
        hints: [
          "หาช่องที่มีเลข 4 ในตาราง",
          "(แดง 1, เขียว 3) (แดง 2, เขียว 2) (แดง 3, เขียว 1)"
        ],
        explain: "ผลรวมเป็น 4 ได้จาก (แดง 1, เขียว 3) (แดง 2, เขียว 2) (แดง 3, เขียว 1) รวม <b>3 แบบ</b><br>ในตาราง ช่องเลข 4 เรียงกันเป็น<b>แนวทแยง</b> 3 ช่อง<br>ถ้านับได้ 2 แสดงว่านับ (1, 3) กับ (3, 1) เป็นแบบเดียวกัน ซึ่งผิด เพราะลูกเต๋าคนละสี<br>ผลรวมค่าอื่นก็นับช่องตามแนวทแยงแบบเดียวกันนี้ได้เลย",
        fig: "<svg viewBox=\"0 0 320 208\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"ตารางเดิม ระบายสีเหลืองช่องที่ผลรวมเป็น 4 มี 3 ช่อง\"><text x=\"186\" y=\"16\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ลูกเต๋าสีเขียว</text><text x=\"40\" y=\"112\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ลูกเต๋า</text><text x=\"40\" y=\"130\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">สีแดง</text><text x=\"111\" y=\"40\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">1</text><text x=\"82\" y=\"66\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">1</text><text x=\"141\" y=\"40\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">2</text><text x=\"82\" y=\"88\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">2</text><text x=\"171\" y=\"40\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">3</text><text x=\"82\" y=\"110\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">3</text><text x=\"201\" y=\"40\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">4</text><text x=\"82\" y=\"132\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">4</text><text x=\"231\" y=\"40\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">5</text><text x=\"82\" y=\"154\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">5</text><text x=\"261\" y=\"40\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">6</text><text x=\"82\" y=\"176\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">6</text><rect x=\"96\" y=\"50\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"111\" y=\"66\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">2</text><rect x=\"126\" y=\"50\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"141\" y=\"66\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">3</text><rect x=\"156\" y=\"50\" width=\"30\" height=\"22\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"171\" y=\"66\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">4</text><rect x=\"186\" y=\"50\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"201\" y=\"66\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">5</text><rect x=\"216\" y=\"50\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"231\" y=\"66\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">6</text><rect x=\"246\" y=\"50\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"261\" y=\"66\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">7</text><rect x=\"96\" y=\"72\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"111\" y=\"88\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">3</text><rect x=\"126\" y=\"72\" width=\"30\" height=\"22\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"141\" y=\"88\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">4</text><rect x=\"156\" y=\"72\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"171\" y=\"88\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">5</text><rect x=\"186\" y=\"72\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"201\" y=\"88\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">6</text><rect x=\"216\" y=\"72\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"231\" y=\"88\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">7</text><rect x=\"246\" y=\"72\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"261\" y=\"88\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">8</text><rect x=\"96\" y=\"94\" width=\"30\" height=\"22\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"111\" y=\"110\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">4</text><rect x=\"126\" y=\"94\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"141\" y=\"110\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">5</text><rect x=\"156\" y=\"94\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"171\" y=\"110\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">6</text><rect x=\"186\" y=\"94\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"201\" y=\"110\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">7</text><rect x=\"216\" y=\"94\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"231\" y=\"110\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">8</text><rect x=\"246\" y=\"94\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"261\" y=\"110\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">9</text><rect x=\"96\" y=\"116\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"111\" y=\"132\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">5</text><rect x=\"126\" y=\"116\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"141\" y=\"132\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">6</text><rect x=\"156\" y=\"116\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"171\" y=\"132\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">7</text><rect x=\"186\" y=\"116\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"201\" y=\"132\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">8</text><rect x=\"216\" y=\"116\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"231\" y=\"132\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">9</text><rect x=\"246\" y=\"116\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"261\" y=\"132\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">10</text><rect x=\"96\" y=\"138\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"111\" y=\"154\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">6</text><rect x=\"126\" y=\"138\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"141\" y=\"154\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">7</text><rect x=\"156\" y=\"138\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"171\" y=\"154\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">8</text><rect x=\"186\" y=\"138\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"201\" y=\"154\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">9</text><rect x=\"216\" y=\"138\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"231\" y=\"154\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">10</text><rect x=\"246\" y=\"138\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"261\" y=\"154\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">11</text><rect x=\"96\" y=\"160\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"111\" y=\"176\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">7</text><rect x=\"126\" y=\"160\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"141\" y=\"176\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">8</text><rect x=\"156\" y=\"160\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"171\" y=\"176\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">9</text><rect x=\"186\" y=\"160\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"201\" y=\"176\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">10</text><rect x=\"216\" y=\"160\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"231\" y=\"176\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">11</text><rect x=\"246\" y=\"160\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"261\" y=\"176\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">12</text><rect x=\"96\" y=\"50\" width=\"180\" height=\"132\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"160\" y=\"200\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ผลรวมเป็น 4 มี 3 ช่อง</text></svg>"
      },
      {
        kind: "calc",
        prompt: "นับให้ครบทุกค่า ผลรวมเป็นจำนวนประกอบ (4, 6, 8, 9, 10, 12) มีทั้งหมดกี่แบบ",
        choices: [
          "15",
          "20",
          "21",
          "24"
        ],
        answer: 3,
        hints: [
          "นับช่องในตารางทีละค่า: 4 มี 3 ช่อง 6 มี 5 ช่อง แล้วนับ 8, 9, 10, 12 ต่อ",
          "3 + 5 + 5 + 4 + 3 + 1"
        ],
        explain: "นับช่องในตารางทีละค่า<br>ผลรวม 4 มี 3 แบบ ผลรวม 6 มี 5 แบบ ผลรวม 8 มี 5 แบบ<br>ผลรวม 9 มี 4 แบบ ผลรวม 10 มี 3 แบบ ผลรวม 12 มี 1 แบบ<br>รวม 3 + 5 + 5 + 4 + 3 + 1 = <b>21 แบบ</b><br>ตรวจอีกทาง: ผลรวมเป็นจำนวนเฉพาะ (2, 3, 5, 7, 11) มี 1 + 2 + 4 + 6 + 2 = 15 แบบ และ 36 − 15 = 21 ตรงกัน<br>15 คือจำนวนแบบของจำนวนเฉพาะ ส่วน 20 มักเกิดจากนับตกไป 1 ช่อง",
        fig: "<svg viewBox=\"0 0 320 208\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"ตารางเดิม ระบายสีม่วงช่องที่ผลรวมเป็นจำนวนประกอบ คือ 4 6 8 9 10 12 รวม 21 ช่อง\"><text x=\"186\" y=\"16\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ลูกเต๋าสีเขียว</text><text x=\"40\" y=\"112\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ลูกเต๋า</text><text x=\"40\" y=\"130\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">สีแดง</text><text x=\"111\" y=\"40\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">1</text><text x=\"82\" y=\"66\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">1</text><text x=\"141\" y=\"40\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">2</text><text x=\"82\" y=\"88\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">2</text><text x=\"171\" y=\"40\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">3</text><text x=\"82\" y=\"110\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">3</text><text x=\"201\" y=\"40\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">4</text><text x=\"82\" y=\"132\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">4</text><text x=\"231\" y=\"40\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">5</text><text x=\"82\" y=\"154\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">5</text><text x=\"261\" y=\"40\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">6</text><text x=\"82\" y=\"176\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">6</text><rect x=\"96\" y=\"50\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"111\" y=\"66\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">2</text><rect x=\"126\" y=\"50\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"141\" y=\"66\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">3</text><rect x=\"156\" y=\"50\" width=\"30\" height=\"22\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"171\" y=\"66\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">4</text><rect x=\"186\" y=\"50\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"201\" y=\"66\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">5</text><rect x=\"216\" y=\"50\" width=\"30\" height=\"22\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"231\" y=\"66\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">6</text><rect x=\"246\" y=\"50\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"261\" y=\"66\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">7</text><rect x=\"96\" y=\"72\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"111\" y=\"88\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">3</text><rect x=\"126\" y=\"72\" width=\"30\" height=\"22\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"141\" y=\"88\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">4</text><rect x=\"156\" y=\"72\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"171\" y=\"88\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">5</text><rect x=\"186\" y=\"72\" width=\"30\" height=\"22\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"201\" y=\"88\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">6</text><rect x=\"216\" y=\"72\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"231\" y=\"88\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">7</text><rect x=\"246\" y=\"72\" width=\"30\" height=\"22\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"261\" y=\"88\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">8</text><rect x=\"96\" y=\"94\" width=\"30\" height=\"22\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"111\" y=\"110\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">4</text><rect x=\"126\" y=\"94\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"141\" y=\"110\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">5</text><rect x=\"156\" y=\"94\" width=\"30\" height=\"22\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"171\" y=\"110\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">6</text><rect x=\"186\" y=\"94\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"201\" y=\"110\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">7</text><rect x=\"216\" y=\"94\" width=\"30\" height=\"22\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"231\" y=\"110\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">8</text><rect x=\"246\" y=\"94\" width=\"30\" height=\"22\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"261\" y=\"110\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">9</text><rect x=\"96\" y=\"116\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"111\" y=\"132\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">5</text><rect x=\"126\" y=\"116\" width=\"30\" height=\"22\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"141\" y=\"132\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">6</text><rect x=\"156\" y=\"116\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"171\" y=\"132\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">7</text><rect x=\"186\" y=\"116\" width=\"30\" height=\"22\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"201\" y=\"132\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">8</text><rect x=\"216\" y=\"116\" width=\"30\" height=\"22\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"231\" y=\"132\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">9</text><rect x=\"246\" y=\"116\" width=\"30\" height=\"22\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"261\" y=\"132\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">10</text><rect x=\"96\" y=\"138\" width=\"30\" height=\"22\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"111\" y=\"154\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">6</text><rect x=\"126\" y=\"138\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"141\" y=\"154\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">7</text><rect x=\"156\" y=\"138\" width=\"30\" height=\"22\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"171\" y=\"154\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">8</text><rect x=\"186\" y=\"138\" width=\"30\" height=\"22\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"201\" y=\"154\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">9</text><rect x=\"216\" y=\"138\" width=\"30\" height=\"22\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"231\" y=\"154\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">10</text><rect x=\"246\" y=\"138\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"261\" y=\"154\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">11</text><rect x=\"96\" y=\"160\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"111\" y=\"176\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">7</text><rect x=\"126\" y=\"160\" width=\"30\" height=\"22\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"141\" y=\"176\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">8</text><rect x=\"156\" y=\"160\" width=\"30\" height=\"22\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"171\" y=\"176\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">9</text><rect x=\"186\" y=\"160\" width=\"30\" height=\"22\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"201\" y=\"176\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">10</text><rect x=\"216\" y=\"160\" width=\"30\" height=\"22\" fill=\"#fff\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"231\" y=\"176\" fill=\"#1B2540\" font-size=\"13\" text-anchor=\"middle\">11</text><rect x=\"246\" y=\"160\" width=\"30\" height=\"22\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"261\" y=\"176\" fill=\"#1B2540\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">12</text><rect x=\"96\" y=\"50\" width=\"180\" height=\"132\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"160\" y=\"200\" fill=\"#c0392b\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\">ช่องสีม่วง 3 + 5 + 5 + 4 + 3 + 1 = 21 ช่อง</text></svg>"
      }
    ],
    answer: "21 แบบ",
    recap: [
      "ผลลัพธ์ทั้งหมด 6 × 6 = 36 แบบ",
      "ผลรวมที่เป็นจำนวนประกอบ: 4, 6, 8, 9, 10, 12",
      "3 + 5 + 5 + 4 + 3 + 1 = 21 แบบ",
      "ตรวจ: 36 − 15 (จำนวนเฉพาะ) = 21"
    ],
    trap: "ลืมนับ <b>9</b> เพราะคิดว่าจำนวนประกอบต้องเป็นจำนวนคู่ และนับ (1, 3) กับ (3, 1) เป็นแบบเดียวกัน ทั้งที่ลูกเต๋าคนละสี"
  }
);
