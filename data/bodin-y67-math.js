// ชุด Pre-test บดินทรเดชา ม.1 (English Program) ปี 2567 คณิตศาสตร์ ข้อ 91–120 (เรียบเรียงถ้อยคำใหม่ เนื้อหาและลำดับข้อตามข้อสอบจริง)
(function () {
  const b = window.BANK && window.BANK["bd-math"];
  if (!b) return;
  const T = "border-collapse:collapse;margin:6px 0";
  const C = "border:1px solid #281a31;padding:3px 10px;text-align:center";
  const row = (cells, tag) => "<tr>" + cells.map(c => "<" + tag + " style='" + C + "'>" + c + "</" + tag + ">").join("") + "</tr>";
  const table = (head, rows) => "<table style='" + T + "'><thead>" + row(head, "th") + "</thead><tbody>" + rows.map(r => row(r, "td")).join("") + "</tbody></table>";
  const fr = (a, c) => "<sup>" + a + "</sup>/<sub>" + c + "</sub>";

  const svg108 =
    "<svg viewBox='0 0 300 170' style='max-width:100%;height:auto' font-size='14' fill='none' stroke='#281a31'>" +
    "<defs><marker id='bdy67ar' markerWidth='8' markerHeight='8' refX='7' refY='4' orient='auto'><path d='M0,0 L8,4 L0,8 Z' fill='#281a31' stroke='none'/></marker></defs>" +
    "<rect x='110' y='10' width='80' height='30'/>" +
    "<rect x='20' y='125' width='70' height='30'/>" +
    "<rect x='210' y='125' width='70' height='30'/>" +
    "<ellipse cx='85' cy='82' rx='30' ry='15'/>" +
    "<ellipse cx='215' cy='82' rx='32' ry='15'/>" +
    "<ellipse cx='150' cy='140' rx='30' ry='15'/>" +
    "<line x1='170' y1='40' x2='196' y2='68' marker-end='url(#bdy67ar)'/>" +
    "<line x1='226' y1='97' x2='240' y2='124' marker-end='url(#bdy67ar)'/>" +
    "<line x1='210' y1='140' x2='181' y2='140' marker-end='url(#bdy67ar)'/>" +
    "<line x1='120' y1='140' x2='91' y2='140' marker-end='url(#bdy67ar)'/>" +
    "<line x1='60' y1='125' x2='74' y2='98' marker-end='url(#bdy67ar)'/>" +
    "<line x1='104' y1='68' x2='130' y2='41' marker-end='url(#bdy67ar)'/>" +
    "<g fill='#281a31' stroke='none' text-anchor='middle'>" +
    "<text x='150' y='30'>0.084</text><text x='55' y='145'>Y</text><text x='245' y='145'>X</text>" +
    "<text x='85' y='87'>÷ 10</text><text x='215' y='87'>× 100</text><text x='150' y='145'>÷ 10</text>" +
    "</g></svg>";

  const wall = (v) =>
    "<svg viewBox='0 0 260 140' style='max-width:100%;height:auto' font-size='14' fill='none' stroke='#281a31'>" +
    "<rect x='100' y='10' width='60' height='28'/>" +
    "<rect x='70' y='38' width='60' height='28'/><rect x='130' y='38' width='60' height='28'/>" +
    "<rect x='40' y='66' width='60' height='28'/><rect x='100' y='66' width='60' height='28'/><rect x='160' y='66' width='60' height='28'/>" +
    "<rect x='10' y='94' width='60' height='28'/><rect x='70' y='94' width='60' height='28'/><rect x='130' y='94' width='60' height='28'/><rect x='190' y='94' width='60' height='28'/>" +
    "<g fill='#281a31' stroke='none' text-anchor='middle'>" +
    "<text x='130' y='29'>" + v[0] + "</text>" +
    "<text x='100' y='57'>" + v[1] + "</text><text x='160' y='57'>90</text>" +
    "<text x='70' y='85'>" + v[2] + "</text><text x='130' y='85'>6</text><text x='190' y='85'>" + v[3] + "</text>" +
    "<text x='40' y='113'>4</text><text x='100' y='113'>" + v[4] + "</text><text x='160' y='113'>3</text><text x='220' y='113'>5</text>" +
    "</g></svg>";

  const svg112 =
    "<svg viewBox='0 0 290 215' style='max-width:100%;height:auto' font-size='13' fill='none' stroke='#281a31'>" +
    "<rect x='70' y='30' width='150' height='150'/>" +
    "<polygon points='120,30 220,80 170,180 70,130' fill='#281a31'/>" +
    "<path d='M70,38 h8 v-8 M212,30 v8 h8 M220,172 h-8 v8 M78,180 v-8 h-8' />" +
    "<line x1='70' y1='18' x2='220' y2='18'/><line x1='70' y1='13' x2='70' y2='23'/><line x1='220' y1='13' x2='220' y2='23'/>" +
    "<line x1='40' y1='30' x2='40' y2='180'/><line x1='35' y1='30' x2='45' y2='30'/><line x1='35' y1='180' x2='45' y2='180'/>" +
    "<g fill='#281a31' stroke='none'>" +
    "<text x='145' y='12' text-anchor='middle'>6 cm</text>" +
    "<text x='34' y='100' text-anchor='end'>6 cm</text>" +
    "<text x='66' y='160' text-anchor='end'>2 cm</text>" +
    "<text x='226' y='60'>2 cm</text>" +
    "<text x='226' y='135'>4 cm</text>" +
    "<text x='195' y='197' text-anchor='middle'>2 cm</text>" +
    "</g></svg>";

  b.questions.push(
    { id: "bd-ma-y67-091", set: "y67", topic: "เศษส่วนและทศนิยม", level: 1,
      q: "<p>The table lists how long each hiking trail in a local park is. Aaron walks half of the Blue trail. How far does he walk?</p>" +
        table(["Trail", "Length (kilometers)"], [["Red", "1.09"], ["Blue", "1.86"], ["Green", "1.10"], ["Yellow", "1.28"]]) +
        "<p>ตารางบอกความยาวของเส้นทางเดินป่าแต่ละสาย แอรอนเดินครึ่งหนึ่งของเส้นทางสีน้ำเงิน เขาเดินได้ระยะทางเท่าไร</p>",
      choices: ["0.5 km", "0.93 km", "1.86 km", "3.72 km"], answer: 2,
      explain: "ดูแถว Blue ในตาราง ยาว 1.86 กม.<br>ครึ่งหนึ่ง (half) คือหารด้วย 2<br>1.86 ÷ 2 = 0.93 กม.<br>ระวัง 3.72 คือคูณ 2 ซึ่งกลับกัน" },

    { id: "bd-ma-y67-092", set: "y67", topic: "เศษส่วนและทศนิยม", level: 1,
      q: "<p>Candace is knitting a scarf that is now 4.6 meters long. If she knits 1.75 meters more, how long will the scarf be?</p>" +
        "<p>แคนเดซถักผ้าพันคอได้ยาว 4.6 เมตรแล้ว ถ้าถักเพิ่มอีก 1.75 เมตร ผ้าพันคอจะยาวเท่าไร</p>",
      choices: ["6.35 m", "5.81 m", "5.35 m", "2.85 m"], answer: 1,
      explain: "ถักเพิ่ม แปลว่าต้องบวก<br>เติม 0 ให้ทศนิยมเท่ากัน 4.6 = 4.60<br>4.60 + 1.75 = 6.35 เมตร<br>ตั้งจุดทศนิยมให้ตรงกันก่อนบวกเสมอ" },

    { id: "bd-ma-y67-093", set: "y67", topic: "จำนวนและตัวประกอบ", level: 2,
      q: "<p>Ms. Ayala had 152 pencils. She shared them equally among 13 students and kept the leftover pencils in her desk. What is the greatest number of pencils each student could have received?</p>" +
        "<p>ครูอายาลามีดินสอ 152 แท่ง แบ่งให้นักเรียน 13 คน คนละเท่า ๆ กัน ส่วนที่เหลือเก็บไว้ในโต๊ะ นักเรียนแต่ละคนได้ดินสอมากที่สุดกี่แท่ง</p>",
      choices: ["9 pencils", "10 pencils", "11 pencils", "12 pencils"], answer: 3,
      explain: "แบ่งเท่ากัน คือการหาร 152 ÷ 13<br>13 × 11 = 143 เหลือ 152 − 143 = 9 แท่ง<br>13 × 12 = 156 เกิน 152 จึงแจกคนละ 12 ไม่ได้<br>ตอบ 11 แท่ง (9 คือจำนวนที่เหลือ ไม่ใช่คำตอบ)" },

    { id: "bd-ma-y67-094", set: "y67", topic: "จำนวนและตัวประกอบ", level: 2,
      q: "<p>Kono wants to simplify the fraction " + fr(48, 72) + " in a single step, so he divides both the numerator and the denominator by their greatest common factor. What number does he divide by?</p>" +
        "<p>โคโนะต้องการทำ " + fr(48, 72) + " ให้เป็นเศษส่วนอย่างต่ำในขั้นเดียว โดยหารทั้งเศษและส่วนด้วย ห.ร.ม. เขาหารด้วยจำนวนใด</p>",
      choices: ["2", "12", "16", "24"], answer: 4,
      explain: "greatest common factor คือ ห.ร.ม.<br>ลองจากตัวเลือกที่มากที่สุดก่อน<br>48 ÷ 24 = 2 และ 72 ÷ 24 = 3 หารลงตัวทั้งคู่<br>ได้ " + fr(2, 3) + " ซึ่งทอนต่อไม่ได้แล้ว ห.ร.ม. จึงเป็น 24<br>16 หาร 72 ไม่ลงตัว ส่วน 2 กับ 12 หารได้แต่ยังทอนต่อได้อีก" },

    { id: "bd-ma-y67-095", set: "y67", topic: "จำนวนและตัวประกอบ", level: 3,
      q: "<p>After January 1, Aleta has band practice every fourth day and a swimming lesson every third day. Both programs finish on January 31. On how many days in January does Aleta have both band practice and a swimming lesson?</p>" +
        "<p>หลังวันที่ 1 มกราคม อเลตาซ้อมวงดนตรีทุก 4 วัน และเรียนว่ายน้ำทุก 3 วัน ทั้งสองอย่างจบวันที่ 31 มกราคม ในเดือนมกราคมมีกี่วันที่อเลตามีทั้งซ้อมดนตรีและเรียนว่ายน้ำ</p>",
      choices: ["1 day", "2 days", "3 days", "4 days"], answer: 2,
      explain: "สองอย่างจะตรงกันทุก ค.ร.น. ของ 4 กับ 3 คือ 12 วัน<br>นับต่อจากวันที่ 1: ดนตรี 5, 9, 13, 17, 21, 25, 29<br>ว่ายน้ำ 4, 7, 10, 13, 16, 19, 22, 25, 28, 31<br>วันที่ซ้ำกันคือ 13 และ 25 รวม 2 วัน<br>ครั้งต่อไปคือ 37 ซึ่งเกินวันที่ 31" },

    { id: "bd-ma-y67-096", set: "y67", topic: "เศษส่วนและทศนิยม", level: 3,
      q: "<p>What is the value of " + fr(2, 3) + " + " + fr(4, 5) + " − " + fr(1, 6) + " ÷ " + fr(2, 9) + " in simplest form?</p>" +
        "<p>" + fr(2, 3) + " + " + fr(4, 5) + " − " + fr(1, 6) + " ÷ " + fr(2, 9) + " มีค่าเท่าไร ตอบเป็นเศษส่วนอย่างต่ำ</p>",
      choices: [fr(17, 30), fr(43, 60), fr(51, 60), fr(34, 270)], answer: 2,
      explain: "ต้องหารก่อน แล้วค่อยบวกลบ<br>" + fr(1, 6) + " ÷ " + fr(2, 9) + " = " + fr(1, 6) + " × " + fr(9, 2) + " = " + fr(9, 12) + " = " + fr(3, 4) + "<br>เหลือ " + fr(2, 3) + " + " + fr(4, 5) + " − " + fr(3, 4) + " ทำส่วนให้เป็น 60<br>" + fr(40, 60) + " + " + fr(48, 60) + " − " + fr(45, 60) + " = " + fr(43, 60) },

    { id: "bd-ma-y67-097", set: "y67", topic: "อัตราส่วนและร้อยละ", level: 3,
      q: "<p>What is " + fr(4, 7) + " of 18% of 49%, written in simplest form?</p>" +
        "<p>" + fr(4, 7) + " ของ 18% ของ 49% มีค่าเท่าไร ตอบในรูปอย่างต่ำ</p>",
      choices: ["72", "540", fr(18, 175), fr(63, "1,250")], answer: 4,
      explain: "คำว่า of แปลว่า คูณ และ % คือ ส่วน 100<br>" + fr(4, 7) + " × " + fr(18, 100) + " × " + fr(49, 100) + "<br>ตัด 49 กับ 7 เหลือ 7 ได้ " + fr("4 × 18 × 7", "100 × 100") + " = " + fr(504, "10,000") + "<br>หารทั้งเศษและส่วนด้วย 8 ได้ " + fr(63, "1,250") + "<br>คูณจำนวนที่น้อยกว่า 1 ทั้งหมด คำตอบต้องน้อยกว่า 1 จึงตัด 72 กับ 540 ทิ้งได้เลย" },

    { id: "bd-ma-y67-098", set: "y67", topic: "เศษส่วนและทศนิยม", level: 1,
      q: "<p>The sides of a triangle measure 3.54 cm, 5.12 cm and 2.30 cm. Add the sides to find the perimeter of the triangle.</p>" +
        "<p>รูปสามเหลี่ยมมีด้านยาว 3.54 ซม. 5.12 ซม. และ 2.30 ซม. จงบวกหาความยาวรอบรูป</p>",
      choices: ["10.69 cm.", "10.96 cm.", "11.06 cm.", "11.96 cm."], answer: 2,
      explain: "perimeter คือความยาวรอบรูป เอาทุกด้านมาบวกกัน<br>3.54 + 5.12 = 8.66<br>8.66 + 2.30 = 10.96 ซม.<br>ระวังอ่านสลับเป็น 10.69" },

    { id: "bd-ma-y67-099", set: "y67", topic: "อัตราส่วนและร้อยละ", level: 2,
      q: "<p>At Ping's Pizza Shop, out of every 12 slices of pizza sold, 3 are pepperoni, 4 are sausage and the rest are cheese. What is the ratio of pepperoni slices to cheese slices?</p>" +
        "<p>ร้านพิซซ่าของปิงขายพิซซ่าทุก ๆ 12 ชิ้น เป็นหน้าเปปเปอโรนี 3 ชิ้น หน้าไส้กรอก 4 ชิ้น ที่เหลือเป็นหน้าชีส อัตราส่วนของเปปเปอโรนีต่อชีสเป็นเท่าไร</p>",
      choices: ["3 : 12", "3 : 4", "3 : 5", "5 : 3"], answer: 3,
      explain: "หาจำนวนชีสก่อน 12 − 3 − 4 = 5 ชิ้น<br>เปปเปอโรนี ต่อ ชีส = 3 : 5<br>ต้องเรียงตามลำดับที่โจทย์ถาม ถ้าสลับจะเป็น 5 : 3 ซึ่งผิด<br>3 : 12 คือเทียบกับทั้งหมด และ 3 : 4 คือเทียบกับไส้กรอก" },

    { id: "bd-ma-y67-100", set: "y67", topic: "อัตราส่วนและร้อยละ", level: 2,
      q: "<p>Kara is getting ready for a 5-kilometer race. On her first training day she runs 0.75 kilometer. What percent of the full race distance does she run on that first day?</p>" +
        "<p>คาร่าฝึกซ้อมเพื่อวิ่งแข่งระยะ 5 กิโลเมตร วันแรกวิ่งได้ 0.75 กิโลเมตร คิดเป็นกี่เปอร์เซ็นต์ของระยะทางทั้งหมด</p>",
      choices: ["5%", "10%", "15%", "25%"], answer: 3,
      explain: "ร้อยละ = ส่วนที่วิ่งได้ ÷ ทั้งหมด × 100<br>0.75 ÷ 5 = 0.15<br>0.15 × 100 = 15%<br>ตรวจ: 10% ของ 5 กม. คือ 0.5 และ 5% คือ 0.25 รวมกันได้ 0.75 พอดี" },

    { id: "bd-ma-y67-101", set: "y67", topic: "จำนวนและตัวประกอบ", level: 1,
      q: "<p>A pack of 4 batteries costs 516 baht. At this price, how much does one battery cost?</p>" +
        "<p>ถ่านไฟฉายแพ็กละ 4 ก้อน ราคา 516 บาท ถ่าน 1 ก้อนราคาเท่าไร</p>",
      choices: ["129 baht", "149 baht", "516 baht", "2,064 baht"], answer: 1,
      explain: "4 ก้อนราคา 516 บาท หา 1 ก้อนต้องหารด้วย 4<br>516 ÷ 4: คิด 400 ÷ 4 = 100 และ 116 ÷ 4 = 29<br>รวม 129 บาท<br>2,064 คือเอาไปคูณ 4 ซึ่งผิด" },

    { id: "bd-ma-y67-102", set: "y67", topic: "อัตราส่วนและร้อยละ", level: 1,
      q: "<p>The table gives the cost of ride tickets at a fair. What is the unit rate (the cost of one ride ticket)?</p>" +
        table(["Number of Tickets", "Cost (Baht)"], [["5", "375"], ["10", "750"], ["15", "1,125"], ["20", "1,500"]]) +
        "<p>ตารางแสดงราคาตั๋วเครื่องเล่นในงาน ราคาต่อตั๋ว 1 ใบเป็นเท่าไร</p>",
      choices: ["37", "55", "70", "75"], answer: 4,
      explain: "unit rate คือราคาต่อ 1 ใบ เอาราคาหารด้วยจำนวนตั๋ว<br>ใช้แถวที่ง่ายที่สุด 750 ÷ 10 = 75 บาท<br>ตรวจอีกแถว 375 ÷ 5 = 75 เท่ากัน" },

    { id: "bd-ma-y67-103", set: "y67", topic: "อัตราส่วนและร้อยละ", level: 2,
      q: "<p>Kali was paid 4,000 baht for 5 hours of babysitting. At the same rate, how much will she be paid for 7 hours of babysitting?</p>" +
        "<p>คาลีรับจ้างเลี้ยงเด็ก 5 ชั่วโมง ได้เงิน 4,000 บาท ถ้าอัตราเท่าเดิม เลี้ยงเด็ก 7 ชั่วโมงจะได้เงินเท่าไร</p>",
      choices: ["800 baht", "4,500 baht", "4,700 baht", "5,600 baht"], answer: 4,
      explain: "หาค่าจ้าง 1 ชั่วโมงก่อน 4,000 ÷ 5 = 800 บาท<br>7 ชั่วโมง ได้ 800 × 7 = 5,600 บาท<br>800 เป็นแค่ค่าจ้าง 1 ชั่วโมง ยังไม่ใช่คำตอบ" },

    { id: "bd-ma-y67-104", set: "y67", topic: "สมการและแบบรูป", level: 2,
      q: "<p>Tia, Veronica, Pam and Lily are sisters. Tia is 8 years old, which makes her 2 years older than Pam. Pam is 5 years younger than Veronica, and Veronica is 4 years younger than Lily. Which list puts the sisters in order from youngest to oldest?</p>" +
        "<p>เทีย เวโรนิกา แพม และลิลี่เป็นพี่น้องกัน เทียอายุ 8 ปี และแก่กว่าแพม 2 ปี แพมอ่อนกว่าเวโรนิกา 5 ปี เวโรนิกาอ่อนกว่าลิลี่ 4 ปี ข้อใดเรียงจากอายุน้อยที่สุดไปมากที่สุด</p>",
      choices: ["Tia, Veronica, Pam, Lily", "Lily, Veronica, Tia, Pam", "Tia, Pam, Veronica, Lily", "Pam, Tia, Veronica, Lily"], answer: 4,
      explain: "หาอายุทีละคน<br>Tia 8 ปี แก่กว่า Pam 2 ปี ดังนั้น Pam = 8 − 2 = 6 ปี<br>Pam อ่อนกว่า Veronica 5 ปี ดังนั้น Veronica = 6 + 5 = 11 ปี<br>Veronica อ่อนกว่า Lily 4 ปี ดังนั้น Lily = 11 + 4 = 15 ปี<br>เรียงน้อยไปมาก: Pam 6, Tia 8, Veronica 11, Lily 15" },

    { id: "bd-ma-y67-105", set: "y67", topic: "อัตราส่วนและร้อยละ", level: 2,
      q: "<p>The table shows what different numbers of tickets cost.</p>" +
        table(["Number of Tickets", "Cost (Baht)"], [["2", "1,200"], ["4", "2,400"], ["6", "3,600"], ["8", "4,800"], ["10", "6,000"]]) +
        "<p>According to the table, which statement is true?</p>" +
        "<p>ตารางแสดงราคาตั๋วเมื่อซื้อจำนวนต่าง ๆ จากข้อมูลในตาราง ข้อความใดเป็นจริง</p>",
      choices: ["Each ticket costs 200 baht.", "Each ticket costs 600 baht.", "The more tickets you buy, the less each ticket costs.", "The more tickets you buy, the more each ticket costs."], answer: 2,
      explain: "หาราคาต่อใบ โดยเอาราคาหารด้วยจำนวนตั๋ว<br>1,200 ÷ 2 = 600 และ 2,400 ÷ 4 = 600<br>6,000 ÷ 10 = 600 ทุกช่องได้ใบละ 600 บาทเท่ากัน<br>ราคาต่อใบไม่ถูกลงและไม่แพงขึ้น ข้อ 3 และ 4 จึงผิด" },

    { id: "bd-ma-y67-106", set: "y67", topic: "สมการและแบบรูป", level: 2,
      q: "<p><i>a</i> stands for the length of one side of a square.<br><i>b</i> stands for the length of one side of an equilateral triangle.<br>The square and the equilateral triangle have the same perimeter. If each shape has a perimeter of 60 cm, what is the value of <i>a</i> + <i>b</i>?</p>" +
        "<p><i>a</i> คือความยาวด้านของรูปสี่เหลี่ยมจัตุรัส <i>b</i> คือความยาวด้านของรูปสามเหลี่ยมด้านเท่า ทั้งสองรูปมีความยาวรอบรูป 60 ซม. เท่ากัน <i>a</i> + <i>b</i> เท่ากับเท่าไร</p>",
      choices: ["5 cm.", "15 cm.", "20 cm.", "35 cm."], answer: 4,
      explain: "สี่เหลี่ยมจัตุรัสมี 4 ด้านเท่ากัน <i>a</i> = 60 ÷ 4 = 15 ซม.<br>สามเหลี่ยมด้านเท่ามี 3 ด้านเท่ากัน <i>b</i> = 60 ÷ 3 = 20 ซม.<br><i>a</i> + <i>b</i> = 15 + 20 = 35 ซม.<br>15 กับ 20 เป็นคำตอบครึ่งทาง ต้องบวกกันก่อน" },

    { id: "bd-ma-y67-107", set: "y67", topic: "สมการและแบบรูป", level: 2,
      q: "<p>Meera thinks of a number. She adds 4,789 to it and then subtracts 5,432. Her result is 9,875. What number did Meera think of?</p>" +
        "<p>มีราคิดจำนวนหนึ่งไว้ในใจ เธอบวกด้วย 4,789 แล้วลบด้วย 5,432 ได้ผลลัพธ์ 9,875 จำนวนที่มีราคิดไว้คือเท่าไร</p>",
      choices: ["9,232", "10,221", "10,518", "20,096"], answer: 3,
      explain: "คิดย้อนกลับจากผลลัพธ์ ทำตรงข้ามทีละขั้น<br>ขั้นสุดท้ายคือลบ 5,432 ย้อนเป็นบวก: 9,875 + 5,432 = 15,307<br>ขั้นแรกคือบวก 4,789 ย้อนเป็นลบ: 15,307 − 4,789 = 10,518<br>ตรวจ: 10,518 + 4,789 − 5,432 = 9,875" },

    { id: "bd-ma-y67-108", set: "y67", topic: "เศษส่วนและทศนิยม", level: 3,
      q: "<p>Follow the arrows in the diagram. What is the value of X − Y?</p>" + svg108 +
        "<p>จากแผนภาพ ให้ทำตามลูกศร X − Y มีค่าเท่าไร</p>",
      choices: ["0.84", "7.56", "8.4", "9.24"], answer: 2,
      explain: "เริ่มจากช่องที่รู้ค่า 0.084 แล้วเดินตามลูกศร<br>X = 0.084 × 100 = 8.4 (คูณ 100 เลื่อนจุดไปทางขวา 2 ตำแหน่ง)<br>Y = 8.4 ÷ 10 = 0.84 (หาร 10 เลื่อนจุดไปทางซ้าย 1 ตำแหน่ง)<br>ตรวจ: 0.84 ÷ 10 = 0.084 กลับมาที่ช่องบนพอดี<br>X − Y = 8.40 − 0.84 = 7.56" },

    { id: "bd-ma-y67-109", set: "y67", topic: "สมการและแบบรูป", level: 3,
      q: "<p>In this number wall, every number is the product of the two numbers in the boxes directly beneath it. What is the value of <i>a</i> + <i>b</i>?</p>" + wall(["a", "b", "c", "d", "e"]) +
        "<p>ในกำแพงตัวเลขนี้ จำนวนในแต่ละช่องได้จากการคูณจำนวนในสองช่องที่อยู่ข้างใต้ <i>a</i> + <i>b</i> มีค่าเท่าไร</p>",
      choices: ["4,272", "4,320", "4,368", "4,393"], answer: 3,
      explain: "เริ่มจากแถวล่างขึ้นไป<br><i>e</i> × 3 = 6 ดังนั้น <i>e</i> = 2<br><i>c</i> = 4 × 2 = 8 และ <i>d</i> = 3 × 5 = 15 (ตรวจ 6 × 15 = 90 ตรงกับในรูป)<br><i>b</i> = 8 × 6 = 48<br><i>a</i> = 48 × 90 = 4,320<br><i>a</i> + <i>b</i> = 4,320 + 48 = 4,368 (4,320 เป็นแค่ค่า <i>a</i>)" },

    { id: "bd-ma-y67-110", set: "y67", topic: "พื้นที่และปริมาตร", level: 1,
      q: "<p>Lanu draws a rectangle 10 cm wide and 20 cm long. Which of the rectangles described below has the same area as Lanu's?</p>" +
        "<p>ลานูวาดรูปสี่เหลี่ยมผืนผ้ากว้าง 10 ซม. ยาว 20 ซม. รูปสี่เหลี่ยมผืนผ้าในข้อใดมีพื้นที่เท่ากัน</p>",
      choices: ["5 cm. wide and 25 cm. long", "8 cm. wide and 25 cm. long", "15 cm. wide and 15 cm. long", "15 cm. wide and 25 cm. long"], answer: 2,
      explain: "พื้นที่สี่เหลี่ยมผืนผ้า = กว้าง × ยาว<br>รูปของลานู 10 × 20 = 200 ตร.ซม.<br>ลองทีละข้อ: 5 × 25 = 125, 8 × 25 = 200, 15 × 15 = 225, 15 × 25 = 375<br>ข้อ 2 ได้ 200 เท่ากัน" },

    { id: "bd-ma-y67-111", set: "y67", topic: "จำนวนและตัวประกอบ", level: 2,
      q: "<p>Find the value of 532 × 13 + 840 ÷ 24.</p>" +
        "<p>532 × 13 + 840 ÷ 24 มีค่าเท่าไร</p>",
      choices: ["2,128", "5,816", "6,916", "6,951"], answer: 4,
      explain: "ทำคูณและหารก่อน แล้วค่อยบวก<br>532 × 13 = 5,320 + 1,596 = 6,916<br>840 ÷ 24 = 35 (เพราะ 24 × 35 = 840)<br>6,916 + 35 = 6,951<br>6,916 คือยังไม่ได้บวก 35" },

    { id: "bd-ma-y67-112", set: "y67", topic: "พื้นที่และปริมาตร", level: 3,
      q: "<p>What is the area of the black square in the figure?</p>" + svg112 +
        "<p>รูปสี่เหลี่ยมจัตุรัสสีดำในรูปมีพื้นที่เท่าไร</p>",
      choices: ["4 cm<sup>2</sup>", "16 cm<sup>2</sup>", "20 cm<sup>2</sup>", "36 cm<sup>2</sup>"], answer: 3,
      explain: "ใช้วิธี รูปใหญ่ ลบ ส่วนที่ไม่ต้องการ<br>สี่เหลี่ยมจัตุรัสใหญ่ 6 × 6 = 36 ตร.ซม.<br>มุมทั้งสี่เป็นสามเหลี่ยมมุมฉากขนาด 2 กับ 4 ซม. รูปละ 1/2 × 2 × 4 = 4 ตร.ซม.<br>สี่รูปรวม 4 × 4 = 16 ตร.ซม.<br>สีดำ = 36 − 16 = 20 ตร.ซม." },

    { id: "bd-ma-y67-113", set: "y67", topic: "จำนวนและตัวประกอบ", level: 2,
      q: "<p>One hundred sixty-seven students are going on a field trip to the zoo. A van has seats for 11 students. If as few vans as possible are used, how many vans are needed?</p>" +
        "<p>นักเรียน 167 คนไปทัศนศึกษาที่สวนสัตว์ รถตู้ 1 คันนั่งได้ 11 คน ถ้าใช้รถให้น้อยคันที่สุด ต้องใช้รถตู้กี่คัน</p>",
      choices: ["11 vans", "15 vans", "16 vans", "17 vans"], answer: 3,
      explain: "167 ÷ 11 ได้ 15 เศษ 2 (เพราะ 11 × 15 = 165)<br>รถ 15 คันนั่งได้ 165 คน ยังเหลืออีก 2 คน<br>2 คนนี้ต้องมีรถอีก 1 คัน รวม 15 + 1 = 16 คัน<br>โจทย์แบบนี้ถ้ามีเศษต้องปัดขึ้นเสมอ" },

    { id: "bd-ma-y67-114", set: "y67", topic: "จำนวนและตัวประกอบ", level: 1,
      q: "<p>Find the value of the expression 45 + 36 ÷ 9.</p>" +
        "<p>45 + 36 ÷ 9 มีค่าเท่าไร</p>",
      choices: ["1", "9", "41", "49"], answer: 4,
      explain: "ต้องหารก่อนบวก<br>36 ÷ 9 = 4<br>45 + 4 = 49<br>ถ้าบวกก่อนจะได้ 81 ÷ 9 = 9 ซึ่งผิดลำดับ" },

    { id: "bd-ma-y67-115", set: "y67", topic: "จำนวนและตัวประกอบ", level: 2,
      q: "<p>Find the value of the expression (12 − 4) × [(6 + 15) ÷ 3].</p>" +
        "<p>(12 − 4) × [(6 + 15) ÷ 3] มีค่าเท่าไร</p>",
      choices: ["17", "21", "56", "88"], answer: 3,
      explain: "ทำในวงเล็บก่อน<br>12 − 4 = 8<br>6 + 15 = 21 แล้ว 21 ÷ 3 = 7<br>8 × 7 = 56" },

    { id: "bd-ma-y67-116", set: "y67", topic: "สมการและแบบรูป", level: 1,
      q: "<p>Which three terms come next in this sequence? 7, 13, 19, 25, …</p>" +
        "<p>สามจำนวนถัดไปของแบบรูป 7, 13, 19, 25, … คือข้อใด</p>",
      choices: ["27, 33, 49", "29, 33, 37", "30, 37, 43", "31, 37, 43"], answer: 4,
      explain: "ดูว่าเพิ่มทีละเท่าไร 13 − 7 = 6, 19 − 13 = 6, 25 − 19 = 6<br>เพิ่มทีละ 6 ทุกครั้ง<br>25 + 6 = 31, 31 + 6 = 37, 37 + 6 = 43" },

    { id: "bd-ma-y67-117", set: "y67", topic: "เศษส่วนและทศนิยม", level: 2,
      q: "<p>Four runners take part in a 100-meter race. The table shows the time each runner needs to get from the start to the finish line.</p>" +
        table(["Competitors", "Time of running (second)"], [["Kan", "10.51"], ["Kham", "11.03"], ["Kim", "11.20"], ["Kao", "10.37"]]) +
        "<p>Which list shows the runners in the order they reached the finish line, from first to last?</p>" +
        "<p>การแข่งวิ่ง 100 เมตรมีผู้เข้าแข่ง 4 คน ตารางแสดงเวลาที่แต่ละคนใช้วิ่ง ข้อใดเรียงลำดับคนที่เข้าเส้นชัยคนแรกไปถึงคนสุดท้ายได้ถูกต้อง</p>",
      choices: ["Kao, Kan, Kham, Kim", "Kao, Kan, Kim, Kham", "Kim, Kham, Kan, Kao", "Kim, Kham, Kao, Kan"], answer: 1,
      explain: "คนที่ใช้เวลาน้อยที่สุดถึงก่อน จึงเรียงเวลาจากน้อยไปมาก<br>10.37 (Kao) น้อยกว่า 10.51 (Kan)<br>11.03 (Kham) น้อยกว่า 11.20 (Kim) เพราะ 03 น้อยกว่า 20<br>ลำดับ: Kao, Kan, Kham, Kim<br>ระวัง เวลามากไม่ได้แปลว่าชนะ" },

    { id: "bd-ma-y67-118", set: "y67", topic: "เศษส่วนและทศนิยม", level: 3,
      q: "<p>Find the value of the expression (2.355 ÷ 0.5) + 3" + fr(2, 5) + ".</p>" +
        "<p>(2.355 ÷ 0.5) + 3" + fr(2, 5) + " มีค่าเท่าไร</p>",
      choices: ["5.91", "7.51", "8.11", "11.11"], answer: 3,
      explain: "หารด้วย 0.5 เท่ากับคูณด้วย 2<br>2.355 × 2 = 4.71<br>แปลง 3" + fr(2, 5) + " เป็นทศนิยม: " + fr(2, 5) + " = 0.4 จึงได้ 3.4<br>4.71 + 3.40 = 8.11<br>ถ้าเผลอคิดว่า " + fr(2, 5) + " = 0.2 จะได้ 7.91 ซึ่งผิด" },

    { id: "bd-ma-y67-119", set: "y67", topic: "จำนวนและตัวประกอบ", level: 3,
      q: "<p>The LCM of 24 and 30 is <i>a</i>, and the GCD of <i>a</i> and 60 is <i>b</i>. What is <i>a</i> + <i>b</i>?</p>" +
        "<p>ค.ร.น. ของ 24 และ 30 คือ <i>a</i> และ ห.ร.ม. ของ <i>a</i> กับ 60 คือ <i>b</i> แล้ว <i>a</i> + <i>b</i> เท่ากับเท่าไร</p>",
      choices: ["60", "66", "120", "180"], answer: 4,
      explain: "LCM คือ ค.ร.น. และ GCD คือ ห.ร.ม.<br>ไล่พหุคูณของ 30: 30, 60, 90, 120 ตัวแรกที่ 24 หารลงตัวคือ 120 ดังนั้น <i>a</i> = 120<br>ห.ร.ม. ของ 120 กับ 60: 60 หาร 120 ลงตัว ดังนั้น <i>b</i> = 60<br><i>a</i> + <i>b</i> = 120 + 60 = 180" },

    { id: "bd-ma-y67-120", set: "y67", topic: "เศษส่วนและทศนิยม", level: 4,
      q: "<p>You are given five numbers: 2, 3, 4, 5 and 6. Choose four different numbers from them to fill the boxes in " + fr("□", "□") + " − " + fr("□", "□") + " so that the result is as large as possible. What is that largest result?</p>" +
        "<p>มีจำนวน 5 จำนวน คือ 2, 3, 4, 5 และ 6 ให้เลือก 4 จำนวนที่ไม่ซ้ำกันเติมลงในช่องของ " + fr("□", "□") + " − " + fr("□", "□") + " ให้ได้ผลลัพธ์มากที่สุด ผลลัพธ์นั้นคือเท่าไร</p>",
      choices: ["1" + fr(1, 3), "1" + fr(3, 5), "2" + fr(2, 3), "2" + fr(2, 5)], answer: 4,
      explain: "อยากได้ผลลบมากที่สุด ตัวตั้งต้องมากที่สุด ตัวลบต้องน้อยที่สุด<br>ตัวตั้ง: เศษมากสุด ส่วนน้อยสุด คือ " + fr(6, 2) + " = 3<br>เหลือ 3, 4, 5 ตัวลบ: เศษน้อยสุด ส่วนมากสุด คือ " + fr(3, 5) + "<br>3 − " + fr(3, 5) + " = 2" + fr(2, 5) + "<br>2" + fr(2, 3) + " มากกว่าก็จริง แต่ไม่มีวิธีเติมที่ได้ค่านี้" }
  );
})();
