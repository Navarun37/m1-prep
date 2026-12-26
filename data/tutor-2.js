// ติวเข้มคณิต ชุดที่ 2: ห.ร.ม./ค.ร.น. · สมการจากโจทย์ปัญหา · แบบรูป · ค่าเฉลี่ยและแผนภูมิ
// ข้อที่มี ref หยิบมาจากคลังของเว็บเอง (data/bodin-math.js, data/samsen-math.js) ข้ออื่นแต่งขึ้นใหม่ทั้งหมด
window.TUTOR = window.TUTOR || {};
(window.TUTOR.types = window.TUTOR.types || []).push(
  {
    "id": "hcflcm",
    "name": "โจทย์ปัญหา ห.ร.ม. และ ค.ร.น.",
    "signal": [
      "แบ่งให้เท่ากัน",
      "มากที่สุด ยาวที่สุด",
      "พร้อมกันอีกครั้ง",
      "พบกันครั้งแรก",
      "ทุก ๆ ... นาที"
    ],
    "idea": "<b>แบ่งของ</b>ให้เท่ากันและอยากได้มากที่สุด ใช้ <b>ห.ร.ม.</b> คำตอบจะไม่ใหญ่กว่าตัวเลขในโจทย์ ส่วนเหตุการณ์ที่<b>วนซ้ำแล้วกลับมาตรงกันอีก</b> ใช้ <b>ค.ร.น.</b> คำตอบจะไม่เล็กกว่าตัวเลขในโจทย์",
    "method": [
      "ขั้นที่ 1 ถามตัวเองว่า เรื่องนี้เป็นการแบ่งของ หรือเป็นการวนซ้ำแล้วมาตรงกัน",
      "ขั้นที่ 2 แบ่งของ ใช้ ห.ร.ม. ถ้าวนซ้ำมาตรงกัน ใช้ ค.ร.น.",
      "ขั้นที่ 3 แยกตัวประกอบ หรือตั้งหารสั้น เพื่อหา ห.ร.ม. หรือ ค.ร.น.",
      "ขั้นที่ 4 อ่านคำถามอีกรอบ ส่วนใหญ่ต้องคิดต่ออีก 1 ขั้น เช่น หารหรือคูณต่อ"
    ],
    "fig": "<svg viewBox=\"0 0 320 198\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"ด้านบน ของ 12 ชิ้นกับ 8 ชิ้น แบ่งได้ 4 กลุ่มเท่ากัน ด้านล่าง เส้นจำนวน กระโดดทีละ 4 กับทีละ 6 มาตรงกันที่ 12 และ 24\"><text x=\"160\" y=\"15\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">ห.ร.ม. = แบ่งของให้เท่ากัน ได้กลุ่มมากที่สุด</text><rect x=\"28\" y=\"24\" width=\"56\" height=\"42\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><circle cx=\"41\" cy=\"37\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"56\" cy=\"37\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"71\" cy=\"37\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"43\" y=\"48\" width=\"10\" height=\"10\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"60\" y=\"48\" width=\"10\" height=\"10\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"96\" y=\"24\" width=\"56\" height=\"42\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><circle cx=\"109\" cy=\"37\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"124\" cy=\"37\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"139\" cy=\"37\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"111\" y=\"48\" width=\"10\" height=\"10\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"128\" y=\"48\" width=\"10\" height=\"10\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"164\" y=\"24\" width=\"56\" height=\"42\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><circle cx=\"177\" cy=\"37\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"192\" cy=\"37\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"207\" cy=\"37\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"179\" y=\"48\" width=\"10\" height=\"10\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"196\" y=\"48\" width=\"10\" height=\"10\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"232\" y=\"24\" width=\"56\" height=\"42\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><circle cx=\"245\" cy=\"37\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"260\" cy=\"37\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"275\" cy=\"37\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"247\" y=\"48\" width=\"10\" height=\"10\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"264\" y=\"48\" width=\"10\" height=\"10\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"160\" y=\"84\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\">12 กับ 8 แบ่งได้มากที่สุด 4 กลุ่ม</text><text x=\"160\" y=\"108\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">ค.ร.น. = นับไปเรื่อย ๆ แล้วมาตรงกันครั้งแรก</text><line x1=\"30\" y1=\"146\" x2=\"294\" y2=\"146\" stroke=\"#1B2540\" stroke-width=\"2\"/><path d=\"M 30 146 Q 52 120 74 146\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><path d=\"M 74 146 Q 96 120 118 146\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><path d=\"M 118 146 Q 140 120 162 146\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><path d=\"M 162 146 Q 184 120 206 146\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><path d=\"M 206 146 Q 228 120 250 146\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><path d=\"M 250 146 Q 272 120 294 146\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><path d=\"M 30 146 Q 63 172 96 146\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><path d=\"M 96 146 Q 129 172 162 146\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><path d=\"M 162 146 Q 195 172 228 146\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><path d=\"M 228 146 Q 261 172 294 146\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><text x=\"52\" y=\"127\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1B2540\">+4</text><text x=\"63\" y=\"171\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1B2540\">+6</text><circle cx=\"30\" cy=\"146\" r=\"3\" fill=\"#1B2540\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"162\" cy=\"146\" r=\"10\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"162\" y=\"150\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">12</text><circle cx=\"294\" cy=\"146\" r=\"10\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"294\" y=\"150\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">24</text><text x=\"160\" y=\"190\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\">ทุก 4 กับทุก 6 มาตรงกันที่ 12 แล้วก็ 24</text></svg>",
    "trap": "เห็นคำว่า <b>มากที่สุด</b> ไม่ได้แปลว่าต้องได้เลขใหญ่ ๆ จาก ค.ร.น. ให้ดูว่าเป็นเรื่องแบ่งของหรือเปล่า และอย่าลืมว่า ห.ร.ม. หรือ ค.ร.น. มักยังไม่ใช่คำตอบสุดท้าย ต้องอ่านว่าโจทย์ถามอะไรต่อ",
    "topics": {
      "bd-math": [
        "จำนวนและตัวประกอบ"
      ],
      "ss-math": [
        "ห.ร.ม. และ ค.ร.น."
      ]
    }
  },
  {
    "id": "equation",
    "name": "สมการจากโจทย์ปัญหา",
    "signal": [
      "เป็น ... เท่าของ",
      "มากกว่า ... อยู่",
      "รวมกันได้",
      "จำนวนจำนวนหนึ่ง",
      "อีก ... ปีข้างหน้า"
    ],
    "idea": "ให้สิ่งที่ยังไม่รู้เป็น <b>1 ช่อง</b> (หรือ x) แล้ววาดทุกอย่างในโจทย์เป็นช่องแบบเดียวกัน พอเห็นว่า <b>กี่ช่องรวมเป็นเท่าไร</b> ก็ได้สมการทันที",
    "method": [
      "ขั้นที่ 1 เลือกสิ่งที่เล็กที่สุดหรือสิ่งที่โจทย์เทียบถึง ให้เป็น 1 ช่อง (x)",
      "ขั้นที่ 2 แปลประโยคในโจทย์ทีละประโยคเป็นช่อง แล้ววาดบาร์โมเดล",
      "ขั้นที่ 3 เขียนสมการจากรูป เช่น 4 ช่อง + 4 = 48 แล้วแก้หา 1 ช่อง",
      "ขั้นที่ 4 นำค่าที่ได้ไปตอบสิ่งที่โจทย์ถาม แล้วแทนค่ากลับไปตรวจ"
    ],
    "fig": "<svg viewBox=\"0 0 320 158\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"บาร์โมเดล ลูก 1 ส่วน พ่อ 3 ส่วน รวม 4 ส่วนเท่ากับ 40 ปี หนึ่งส่วนเท่ากับ 10 ปี\"><text x=\"160\" y=\"15\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">พ่ออายุเป็น 3 เท่าของลูก รวมกัน 40 ปี</text><text x=\"10\" y=\"48\" font-size=\"13\" text-anchor=\"start\" fill=\"#1B2540\">ลูก</text><rect x=\"56\" y=\"30\" width=\"54\" height=\"28\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"83\" y=\"49\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">1 ส่วน</text><text x=\"10\" y=\"92\" font-size=\"13\" text-anchor=\"start\" fill=\"#1B2540\">พ่อ</text><rect x=\"56\" y=\"74\" width=\"54\" height=\"28\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"83\" y=\"93\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">1 ส่วน</text><rect x=\"110\" y=\"74\" width=\"54\" height=\"28\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"137\" y=\"93\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">1 ส่วน</text><rect x=\"164\" y=\"74\" width=\"54\" height=\"28\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"191\" y=\"93\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">1 ส่วน</text><line x1=\"232\" y1=\"30\" x2=\"240\" y2=\"30\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"240\" y1=\"30\" x2=\"240\" y2=\"102\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"232\" y1=\"102\" x2=\"240\" y2=\"102\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"248\" y=\"62\" font-size=\"13\" text-anchor=\"start\" fill=\"#1B2540\">รวม</text><text x=\"248\" y=\"80\" font-size=\"13\" text-anchor=\"start\" fill=\"#c0392b\" font-weight=\"bold\">40 ปี</text><text x=\"160\" y=\"128\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">4 ส่วน = 40 ดังนั้น 1 ส่วน = 10</text><text x=\"160\" y=\"148\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\">ลูก 10 ปี พ่อ 30 ปี</text></svg>",
    "trap": "หา x ได้แล้วรีบตอบเลย ทั้งที่โจทย์ถามอีกคนหนึ่ง และมักสับสนระหว่าง <b>มากกว่า 3 เท่าอยู่ 4</b> (3 × x + 4) กับ <b>3 เท่าของจำนวนที่มากกว่าอยู่ 4</b> (3 × (x + 4))",
    "topics": {
      "bd-math": [
        "สมการและแบบรูป"
      ],
      "ss-math": [
        "แบบรูปและสมการ"
      ]
    }
  },
  {
    "id": "pattern",
    "name": "แบบรูปของจำนวนและรูปภาพ",
    "signal": [
      "แบบรูป",
      "รูปที่ 1 รูปที่ 2 รูปที่ 3",
      "เรียงต่อไปเรื่อย ๆ",
      "รูปที่ 10 มีกี่...",
      "จำนวนถัดไป"
    ],
    "idea": "แบบรูปทุกข้อมี <b>กติกา</b> ซ่อนอยู่ หน้าที่ของเราคือหากติกาจากรูปแรก ๆ แล้ว<b>ตรวจกับรูปอื่นอีกอย่างน้อย 1 รูป</b> ก่อนนำไปใช้",
    "method": [
      "ขั้นที่ 1 เขียนตัวเลขของรูปที่ 1, 2, 3 เรียงกัน (ถ้าเป็นรูปภาพให้นับก่อน)",
      "ขั้นที่ 2 ดูว่าเพิ่มทีละเท่าไร ถ้าเพิ่มเท่ากันทุกครั้ง ใช้ ตัวแรก + ส่วนที่เพิ่ม × จำนวนครั้งที่เพิ่ม",
      "ขั้นที่ 3 ถ้าเพิ่มไม่เท่ากัน ให้ลองมองเป็นการคูณ เช่น แถว × หลัก หรือเทียบกับเลขลำดับของรูป",
      "ขั้นที่ 4 ตรวจกติกากับรูปที่โจทย์ให้มา แล้วค่อยคิดรูปที่โจทย์ถาม"
    ],
    "fig": "<svg viewBox=\"0 0 320 120\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แบบรูป 3 7 11 15 เพิ่มทีละ 4 ตัวต่อไปคือ 19\"><text x=\"160\" y=\"15\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">หากติกาให้เจอก่อน แล้วค่อยเดินต่อ</text><rect x=\"24\" y=\"58\" width=\"36\" height=\"28\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"42\" y=\"77\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">3</text><path d=\"M 42 56 Q 72 20 102 56\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><text x=\"72\" y=\"34\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\">+4</text><rect x=\"84\" y=\"58\" width=\"36\" height=\"28\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"102\" y=\"77\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">7</text><path d=\"M 102 56 Q 132 20 162 56\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><text x=\"132\" y=\"34\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\">+4</text><rect x=\"144\" y=\"58\" width=\"36\" height=\"28\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"162\" y=\"77\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">11</text><path d=\"M 162 56 Q 192 20 222 56\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><text x=\"192\" y=\"34\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\">+4</text><rect x=\"204\" y=\"58\" width=\"36\" height=\"28\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"222\" y=\"77\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">15</text><path d=\"M 222 56 Q 252 20 282 56\" fill=\"none\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><text x=\"252\" y=\"34\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\">+4</text><rect x=\"264\" y=\"58\" width=\"36\" height=\"28\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"282\" y=\"77\" font-size=\"14\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">?</text><text x=\"160\" y=\"110\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\">เพิ่มทีละ 4 ทุกครั้ง ตัวต่อไปคือ 15 + 4 = 19</text></svg>",
    "trap": "เจอกติกาที่ใช้ได้กับรูปที่ 1 แล้วเชื่อเลย ทั้งที่อาจผิดกับรูปอื่น และมักนับจำนวนครั้งที่เพิ่มผิด จากรูปที่ 1 ถึงรูปที่ 12 เพิ่ม <b>11 ครั้ง</b> ไม่ใช่ 12 ครั้ง",
    "topics": {
      "bd-math": [
        "สมการและแบบรูป"
      ],
      "ss-math": [
        "แบบรูปและสมการ"
      ]
    }
  },
  {
    "id": "average",
    "name": "ค่าเฉลี่ยและการอ่านแผนภูมิ",
    "signal": [
      "ค่าเฉลี่ย",
      "เฉลี่ยวันละ",
      "โดยเฉลี่ย",
      "จากแผนภูมิ",
      "จากตาราง"
    ],
    "idea": "ค่าเฉลี่ยคือการ<b>เกลี่ยให้เท่ากันทุกกอง</b> จึงได้ว่า <b>ผลรวม = ค่าเฉลี่ย × จำนวนข้อมูล</b> ถ้ารู้ค่าเฉลี่ย ให้เปลี่ยนเป็นผลรวมก่อนเสมอ",
    "method": [
      "ขั้นที่ 1 อ่านชื่อแผนภูมิ ชื่อแกน และสีของแท่ง ให้รู้ว่าตัวเลขแต่ละตัวคืออะไร",
      "ขั้นที่ 2 หาผลรวมของข้อมูลที่โจทย์ถามถึง",
      "ขั้นที่ 3 ค่าเฉลี่ย = ผลรวม ÷ จำนวนข้อมูล (นับจำนวนวัน จำนวนห้อง หรือจำนวนครั้ง)",
      "ขั้นที่ 4 ถ้าโจทย์ให้ค่าเฉลี่ยมา ให้คูณกลับเป็นผลรวม แล้วลบส่วนที่รู้ออก"
    ],
    "fig": "<svg viewBox=\"0 0 320 188\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"กองบล็อก 3 กอง สูง 3 7 และ 5 ย้าย 2 บล็อกจากกองสูงไปกองเตี้ย ได้กองละ 5 เท่ากัน ค่าเฉลี่ยคือ 5\"><text x=\"160\" y=\"14\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">ค่าเฉลี่ย = เกลี่ยให้เท่ากันทุกกอง</text><rect x=\"34\" y=\"126\" width=\"24\" height=\"16\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"34\" y=\"110\" width=\"24\" height=\"16\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"34\" y=\"94\" width=\"24\" height=\"16\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"66\" y=\"126\" width=\"24\" height=\"16\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"66\" y=\"110\" width=\"24\" height=\"16\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"66\" y=\"94\" width=\"24\" height=\"16\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"66\" y=\"78\" width=\"24\" height=\"16\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"66\" y=\"62\" width=\"24\" height=\"16\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"66\" y=\"46\" width=\"24\" height=\"16\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"66\" y=\"30\" width=\"24\" height=\"16\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"98\" y=\"126\" width=\"24\" height=\"16\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"98\" y=\"110\" width=\"24\" height=\"16\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"98\" y=\"94\" width=\"24\" height=\"16\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"98\" y=\"78\" width=\"24\" height=\"16\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"98\" y=\"62\" width=\"24\" height=\"16\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"202\" y=\"126\" width=\"24\" height=\"16\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"202\" y=\"110\" width=\"24\" height=\"16\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"202\" y=\"94\" width=\"24\" height=\"16\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"202\" y=\"78\" width=\"24\" height=\"16\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"202\" y=\"62\" width=\"24\" height=\"16\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"234\" y=\"126\" width=\"24\" height=\"16\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"234\" y=\"110\" width=\"24\" height=\"16\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"234\" y=\"94\" width=\"24\" height=\"16\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"234\" y=\"78\" width=\"24\" height=\"16\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"234\" y=\"62\" width=\"24\" height=\"16\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"266\" y=\"126\" width=\"24\" height=\"16\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"266\" y=\"110\" width=\"24\" height=\"16\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"266\" y=\"94\" width=\"24\" height=\"16\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"266\" y=\"78\" width=\"24\" height=\"16\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"266\" y=\"62\" width=\"24\" height=\"16\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"140\" y1=\"96\" x2=\"183\" y2=\"96\" stroke=\"#1B2540\" stroke-width=\"1.8\"/><polygon points=\"188,96 181,92 181,100\" fill=\"#1B2540\"/><line x1=\"194\" y1=\"62\" x2=\"300\" y2=\"62\" stroke=\"#c0392b\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><text x=\"78\" y=\"160\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\">3, 7, 5</text><text x=\"246\" y=\"160\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\">5, 5, 5</text><text x=\"246\" y=\"52\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\">เฉลี่ย 5</text><text x=\"160\" y=\"180\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">(3 + 7 + 5) ÷ 3 = 15 ÷ 3 = 5</text></svg>",
    "trap": "หารผิดตัว เช่น มี 5 วันแต่ไปหารด้วยจำนวนแท่ง และชอบนำค่าเฉลี่ยสองค่ามาบวกกันแล้วหาร 2 ซึ่งใช้ไม่ได้เมื่อจำนวนข้อมูลไม่เท่ากัน ต้องกลับไปคิดจาก<b>ผลรวม</b>เสมอ",
    "topics": {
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
    "id": "tm-hcflcm-1",
    "type": "hcflcm",
    "level": 1,
    "title": "วิ่งรอบสนาม พบกันอีกครั้ง",
    "src": "แนวสามเสน ชุดที่ 2 ข้อ 3",
    "ref": {
      "sid": "ss-math",
      "qid": "ss-ma-69n2-03"
    },
    "q": "เก่ง ข้าวหอม และโอม วิ่งรอบสนามซึ่งยาวรอบละ 450 เมตร ด้วยความเร็วคงที่ เก่งวิ่งครบรอบใช้เวลา 60 วินาที ข้าวหอมใช้เวลา 75 วินาที โอมใช้เวลา 90 วินาที ถ้าทั้งสามคนออกวิ่งพร้อมกันจากจุดเริ่มต้น เมื่อทั้งสามกลับมาพบกันที่จุดเริ่มต้นพร้อมกันเป็นครั้งแรก ข้าวหอมวิ่งได้ระยะทางรวมกี่เมตร",
    "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"เส้นเวลาของเก่ง ข้าวหอม และโอม มีขีดทุก 60 75 และ 90 วินาที ยังไม่รู้ว่าขีดตรงกันเมื่อไร\"><text x=\"6\" y=\"50\" font-size=\"13\" text-anchor=\"start\" fill=\"#1B2540\">เก่ง</text><line x1=\"74\" y1=\"46\" x2=\"171.93\" y2=\"46\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"171.93\" y1=\"46\" x2=\"300\" y2=\"46\" stroke=\"#1B2540\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><text x=\"308\" y=\"51\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">?</text><line x1=\"74\" y1=\"40\" x2=\"74\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"2.5\"/><line x1=\"89.07\" y1=\"40\" x2=\"89.07\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"104.13\" y1=\"40\" x2=\"104.13\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"119.2\" y1=\"40\" x2=\"119.2\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"134.27\" y1=\"40\" x2=\"134.27\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"149.33\" y1=\"40\" x2=\"149.33\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"164.4\" y1=\"40\" x2=\"164.4\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><text x=\"76\" y=\"34\" font-size=\"11.5\" text-anchor=\"start\" fill=\"#1B2540\">ครบรอบทุก 60 วินาที</text><text x=\"6\" y=\"96\" font-size=\"13\" text-anchor=\"start\" fill=\"#1B2540\">ข้าวหอม</text><line x1=\"74\" y1=\"92\" x2=\"171.93\" y2=\"92\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"171.93\" y1=\"92\" x2=\"300\" y2=\"92\" stroke=\"#1B2540\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><text x=\"308\" y=\"97\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">?</text><line x1=\"74\" y1=\"86\" x2=\"74\" y2=\"98\" stroke=\"#1B2540\" stroke-width=\"2.5\"/><line x1=\"92.83\" y1=\"86\" x2=\"92.83\" y2=\"98\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"111.67\" y1=\"86\" x2=\"111.67\" y2=\"98\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"130.5\" y1=\"86\" x2=\"130.5\" y2=\"98\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"149.33\" y1=\"86\" x2=\"149.33\" y2=\"98\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"168.17\" y1=\"86\" x2=\"168.17\" y2=\"98\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><text x=\"76\" y=\"80\" font-size=\"11.5\" text-anchor=\"start\" fill=\"#1B2540\">ครบรอบทุก 75 วินาที</text><text x=\"6\" y=\"142\" font-size=\"13\" text-anchor=\"start\" fill=\"#1B2540\">โอม</text><line x1=\"74\" y1=\"138\" x2=\"171.93\" y2=\"138\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"171.93\" y1=\"138\" x2=\"300\" y2=\"138\" stroke=\"#1B2540\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><text x=\"308\" y=\"143\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">?</text><line x1=\"74\" y1=\"132\" x2=\"74\" y2=\"144\" stroke=\"#1B2540\" stroke-width=\"2.5\"/><line x1=\"96.6\" y1=\"132\" x2=\"96.6\" y2=\"144\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"119.2\" y1=\"132\" x2=\"119.2\" y2=\"144\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"141.8\" y1=\"132\" x2=\"141.8\" y2=\"144\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"164.4\" y1=\"132\" x2=\"164.4\" y2=\"144\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><text x=\"76\" y=\"126\" font-size=\"11.5\" text-anchor=\"start\" fill=\"#1B2540\">ครบรอบทุก 90 วินาที</text><text x=\"160\" y=\"14\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">1 ขีด = กลับมาถึงจุดเริ่มต้น 1 ครั้ง</text><text x=\"160\" y=\"170\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\">ขีดของทั้งสามคนตรงกันอีกครั้งเมื่อไร</text></svg>",
    "steps": [
      {
        "kind": "ask",
        "prompt": "อ่านโจทย์ช้า ๆ หนึ่งรอบ โจทย์ถามหาอะไร",
        "choices": [
          "เวลาที่ทั้งสามคนกลับมาพบกัน",
          "ระยะทางรวมที่ข้าวหอมวิ่งได้",
          "จำนวนรอบที่เก่งวิ่งได้"
        ],
        "answer": 2,
        "hints": [
          "ดูประโยคสุดท้ายของโจทย์ ตรงที่ลงท้ายว่า กี่เมตร",
          "หน่วยเป็นเมตร แปลว่าถามระยะทาง และถามของข้าวหอมคนเดียว"
        ],
        "explain": "ประโยคสุดท้ายถามว่า <b>ข้าวหอมวิ่งได้ระยะทางรวมกี่เมตร</b><br>เวลาที่พบกันเป็นผลระหว่างทาง เราต้องหาก่อนก็จริง แต่ยังไม่ใช่คำตอบ<br>โจทย์มีชื่อ 3 คน แต่ถามของข้าวหอมคนเดียว ขีดเส้นใต้ชื่อไว้เลย จะได้ไม่หยิบตัวเลขของคนอื่นมาตอบ"
      },
      {
        "kind": "given",
        "prompt": "ตัวเลข 60, 75 และ 90 ในโจทย์ คืออะไร",
        "choices": [
          "เวลาที่แต่ละคนใช้วิ่งครบ 1 รอบ (วินาที)",
          "ระยะทางที่แต่ละคนวิ่งได้ (เมตร)",
          "จำนวนรอบที่แต่ละคนวิ่งได้"
        ],
        "answer": 1,
        "hints": [
          "ดูหน่วยที่ตามหลังตัวเลขสามตัวนี้ในโจทย์",
          "โจทย์เขียนว่า วิ่งครบรอบใช้เวลา ... วินาที"
        ],
        "explain": "60, 75 และ 90 คือ<b>เวลาที่ใช้วิ่งครบ 1 รอบ</b> หน่วยเป็นวินาที<br>แปลว่าเก่งกลับมาถึงจุดเริ่มต้นทุก ๆ 60 วินาที ข้าวหอมทุก ๆ 75 วินาที และโอมทุก ๆ 90 วินาที<br>ส่วน 450 เมตร คือความยาวสนาม 1 รอบ เก็บไว้ใช้ตอนท้าย<br>ดูรูป: ขีด 1 ขีดบนเส้นเวลา คือการกลับมาถึงจุดเริ่มต้น 1 ครั้ง"
      },
      {
        "kind": "plan",
        "prompt": "จะรู้ได้อย่างไรว่าทั้งสามคนกลับมาถึงจุดเริ่มต้น<b>พร้อมกัน</b>ครั้งแรกเมื่อไร",
        "choices": [
          "หา ห.ร.ม. ของ 60, 75 และ 90",
          "นำ 60 + 75 + 90",
          "หา ค.ร.น. ของ 60, 75 และ 90"
        ],
        "answer": 3,
        "hints": [
          "เก่งอยู่ที่จุดเริ่มต้นตอนวินาทีที่ 60, 120, 180, ... ตัวเลขพวกนี้เรียกว่าอะไรของ 60",
          "ต้องเป็นเวลาที่เป็นพหุคูณของทั้งสามจำนวน และเป็นตัวที่น้อยที่สุด"
        ],
        "explain": "เก่งอยู่ที่จุดเริ่มต้นตอนวินาทีที่ 60, 120, 180, ... คือ<b>พหุคูณของ 60</b><br>ข้าวหอมอยู่ตอน 75, 150, 225, ... และโอมอยู่ตอน 90, 180, 270, ...<br>จะพบกันพร้อมกัน ต้องเป็นเวลาที่อยู่ในทั้งสามรายการ คือ<b>พหุคูณร่วม</b> และครั้งแรกคือตัวที่<b>น้อยที่สุด</b> จึงใช้ <b>ค.ร.น.</b><br>ห.ร.ม. ใช้ตอนแบ่งของให้เท่ากัน ถ้าหาจะได้ 15 ซึ่งตอนวินาทีที่ 15 ยังไม่มีใครวิ่งครบรอบเลย จึงไม่ใช่"
      },
      {
        "kind": "calc",
        "prompt": "ค.ร.น. ของ 60, 75 และ 90 เท่ากับเท่าใด",
        "choices": [
          "900",
          "450",
          "1,800"
        ],
        "answer": 1,
        "hints": [
          "แยกตัวประกอบ: 60 = 2 × 2 × 3 × 5, 75 = 3 × 5 × 5, 90 = 2 × 3 × 3 × 5",
          "หยิบตัวประกอบแต่ละชนิดตามจำนวนที่มากที่สุด: 2 สองตัว 3 สองตัว 5 สองตัว แล้วคูณกัน"
        ],
        "explain": "60 = 2 × 2 × 3 × 5<br>75 = 3 × 5 × 5<br>90 = 2 × 3 × 3 × 5<br>ค.ร.น. ต้องมีตัวประกอบพอสำหรับทุกจำนวน: 2 สองตัว (จาก 60) 3 สองตัว (จาก 90) และ 5 สองตัว (จาก 75)<br>ค.ร.น. = 2 × 2 × 3 × 3 × 5 × 5 = 4 × 9 × 25 = <b>900</b> แปลว่าพบกันครั้งแรกตอนวินาทีที่ 900<br>450 ผิดเพราะ 450 ÷ 60 ไม่ลงตัว ส่วน 1,800 หารลงตัวทุกตัวก็จริง แต่เป็นการพบกันครั้งที่สอง ไม่ใช่ครั้งแรก",
        "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"เส้นเวลาของทั้งสามคน ขีดตรงกันครั้งแรกที่วินาทีที่ 900\"><rect x=\"294\" y=\"30\" width=\"12\" height=\"122\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"6\" y=\"50\" font-size=\"13\" text-anchor=\"start\" fill=\"#1B2540\">เก่ง</text><line x1=\"74\" y1=\"46\" x2=\"300\" y2=\"46\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"74\" y1=\"40\" x2=\"74\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"2.5\"/><line x1=\"89.07\" y1=\"40\" x2=\"89.07\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"104.13\" y1=\"40\" x2=\"104.13\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"119.2\" y1=\"40\" x2=\"119.2\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"134.27\" y1=\"40\" x2=\"134.27\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"149.33\" y1=\"40\" x2=\"149.33\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"164.4\" y1=\"40\" x2=\"164.4\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"179.47\" y1=\"40\" x2=\"179.47\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"194.53\" y1=\"40\" x2=\"194.53\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"209.6\" y1=\"40\" x2=\"209.6\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"224.67\" y1=\"40\" x2=\"224.67\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"239.73\" y1=\"40\" x2=\"239.73\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"254.8\" y1=\"40\" x2=\"254.8\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"269.87\" y1=\"40\" x2=\"269.87\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"284.93\" y1=\"40\" x2=\"284.93\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"300\" y1=\"40\" x2=\"300\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><text x=\"76\" y=\"34\" font-size=\"11.5\" text-anchor=\"start\" fill=\"#1B2540\">ครบรอบทุก 60 วินาที</text><text x=\"6\" y=\"96\" font-size=\"13\" text-anchor=\"start\" fill=\"#1B2540\">ข้าวหอม</text><line x1=\"74\" y1=\"92\" x2=\"300\" y2=\"92\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"74\" y1=\"86\" x2=\"74\" y2=\"98\" stroke=\"#1B2540\" stroke-width=\"2.5\"/><line x1=\"92.83\" y1=\"86\" x2=\"92.83\" y2=\"98\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"111.67\" y1=\"86\" x2=\"111.67\" y2=\"98\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"130.5\" y1=\"86\" x2=\"130.5\" y2=\"98\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"149.33\" y1=\"86\" x2=\"149.33\" y2=\"98\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"168.17\" y1=\"86\" x2=\"168.17\" y2=\"98\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"187\" y1=\"86\" x2=\"187\" y2=\"98\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"205.83\" y1=\"86\" x2=\"205.83\" y2=\"98\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"224.67\" y1=\"86\" x2=\"224.67\" y2=\"98\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"243.5\" y1=\"86\" x2=\"243.5\" y2=\"98\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"262.33\" y1=\"86\" x2=\"262.33\" y2=\"98\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"281.17\" y1=\"86\" x2=\"281.17\" y2=\"98\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"300\" y1=\"86\" x2=\"300\" y2=\"98\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><text x=\"76\" y=\"80\" font-size=\"11.5\" text-anchor=\"start\" fill=\"#1B2540\">ครบรอบทุก 75 วินาที</text><text x=\"6\" y=\"142\" font-size=\"13\" text-anchor=\"start\" fill=\"#1B2540\">โอม</text><line x1=\"74\" y1=\"138\" x2=\"300\" y2=\"138\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"74\" y1=\"132\" x2=\"74\" y2=\"144\" stroke=\"#1B2540\" stroke-width=\"2.5\"/><line x1=\"96.6\" y1=\"132\" x2=\"96.6\" y2=\"144\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"119.2\" y1=\"132\" x2=\"119.2\" y2=\"144\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"141.8\" y1=\"132\" x2=\"141.8\" y2=\"144\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"164.4\" y1=\"132\" x2=\"164.4\" y2=\"144\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"187\" y1=\"132\" x2=\"187\" y2=\"144\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"209.6\" y1=\"132\" x2=\"209.6\" y2=\"144\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"232.2\" y1=\"132\" x2=\"232.2\" y2=\"144\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"254.8\" y1=\"132\" x2=\"254.8\" y2=\"144\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"277.4\" y1=\"132\" x2=\"277.4\" y2=\"144\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"300\" y1=\"132\" x2=\"300\" y2=\"144\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><text x=\"76\" y=\"126\" font-size=\"11.5\" text-anchor=\"start\" fill=\"#1B2540\">ครบรอบทุก 90 วินาที</text><text x=\"310\" y=\"20\" font-size=\"13\" text-anchor=\"end\" fill=\"#c0392b\" font-weight=\"bold\">วินาทีที่ 900</text><text x=\"160\" y=\"170\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\">ขีดของทั้งสามคนตรงกันครั้งแรกที่ 900 วินาที</text></svg>"
      },
      {
        "kind": "calc",
        "prompt": "ใน 900 วินาที ข้าวหอมวิ่งได้ระยะทางรวมกี่เมตร",
        "choices": [
          "6,750",
          "5,400",
          "4,500",
          "4,050"
        ],
        "answer": 2,
        "hints": [
          "หาก่อนว่าข้าวหอมวิ่งได้กี่รอบ: 900 ÷ 75",
          "ได้ 12 รอบ รอบละ 450 เมตร นำมาคูณกัน"
        ],
        "explain": "ข้าวหอมวิ่งรอบละ 75 วินาที ใน 900 วินาทีจึงวิ่งได้ 900 ÷ 75 = <b>12 รอบ</b><br>สนามยาวรอบละ 450 เมตร ระยะทาง = 12 × 450 = <b>5,400 เมตร</b><br>6,750 คือของเก่ง (900 ÷ 60 = 15 รอบ) และ 4,500 คือของโอม (900 ÷ 90 = 10 รอบ)<br>โจทย์ถามข้าวหอม จึงต้องหารด้วย 75 เท่านั้น",
        "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"ใน 900 วินาที เก่งวิ่ง 15 รอบ ข้าวหอม 12 รอบ โอม 10 รอบ ข้าวหอมวิ่งได้ 5,400 เมตร\"><rect x=\"294\" y=\"30\" width=\"12\" height=\"122\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"6\" y=\"50\" font-size=\"13\" text-anchor=\"start\" fill=\"#1B2540\">เก่ง</text><line x1=\"74\" y1=\"46\" x2=\"300\" y2=\"46\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"74\" y1=\"40\" x2=\"74\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"2.5\"/><line x1=\"89.07\" y1=\"40\" x2=\"89.07\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"104.13\" y1=\"40\" x2=\"104.13\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"119.2\" y1=\"40\" x2=\"119.2\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"134.27\" y1=\"40\" x2=\"134.27\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"149.33\" y1=\"40\" x2=\"149.33\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"164.4\" y1=\"40\" x2=\"164.4\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"179.47\" y1=\"40\" x2=\"179.47\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"194.53\" y1=\"40\" x2=\"194.53\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"209.6\" y1=\"40\" x2=\"209.6\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"224.67\" y1=\"40\" x2=\"224.67\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"239.73\" y1=\"40\" x2=\"239.73\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"254.8\" y1=\"40\" x2=\"254.8\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"269.87\" y1=\"40\" x2=\"269.87\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"284.93\" y1=\"40\" x2=\"284.93\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"300\" y1=\"40\" x2=\"300\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><text x=\"76\" y=\"34\" font-size=\"11.5\" text-anchor=\"start\" fill=\"#1B2540\">ครบรอบทุก 60 วินาที</text><text x=\"6\" y=\"66\" font-size=\"12\" text-anchor=\"start\" fill=\"#c0392b\">15 รอบ</text><text x=\"6\" y=\"96\" font-size=\"13\" text-anchor=\"start\" fill=\"#1B2540\" font-weight=\"bold\">ข้าวหอม</text><line x1=\"74\" y1=\"92\" x2=\"300\" y2=\"92\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"74\" y1=\"86\" x2=\"74\" y2=\"98\" stroke=\"#1B2540\" stroke-width=\"2.5\"/><line x1=\"92.83\" y1=\"86\" x2=\"92.83\" y2=\"98\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"111.67\" y1=\"86\" x2=\"111.67\" y2=\"98\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"130.5\" y1=\"86\" x2=\"130.5\" y2=\"98\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"149.33\" y1=\"86\" x2=\"149.33\" y2=\"98\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"168.17\" y1=\"86\" x2=\"168.17\" y2=\"98\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"187\" y1=\"86\" x2=\"187\" y2=\"98\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"205.83\" y1=\"86\" x2=\"205.83\" y2=\"98\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"224.67\" y1=\"86\" x2=\"224.67\" y2=\"98\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"243.5\" y1=\"86\" x2=\"243.5\" y2=\"98\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"262.33\" y1=\"86\" x2=\"262.33\" y2=\"98\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"281.17\" y1=\"86\" x2=\"281.17\" y2=\"98\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"300\" y1=\"86\" x2=\"300\" y2=\"98\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><text x=\"76\" y=\"80\" font-size=\"11.5\" text-anchor=\"start\" fill=\"#1B2540\">ครบรอบทุก 75 วินาที</text><text x=\"6\" y=\"112\" font-size=\"12\" text-anchor=\"start\" fill=\"#c0392b\" font-weight=\"bold\">12 รอบ</text><text x=\"6\" y=\"142\" font-size=\"13\" text-anchor=\"start\" fill=\"#1B2540\">โอม</text><line x1=\"74\" y1=\"138\" x2=\"300\" y2=\"138\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"74\" y1=\"132\" x2=\"74\" y2=\"144\" stroke=\"#1B2540\" stroke-width=\"2.5\"/><line x1=\"96.6\" y1=\"132\" x2=\"96.6\" y2=\"144\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"119.2\" y1=\"132\" x2=\"119.2\" y2=\"144\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"141.8\" y1=\"132\" x2=\"141.8\" y2=\"144\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"164.4\" y1=\"132\" x2=\"164.4\" y2=\"144\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"187\" y1=\"132\" x2=\"187\" y2=\"144\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"209.6\" y1=\"132\" x2=\"209.6\" y2=\"144\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"232.2\" y1=\"132\" x2=\"232.2\" y2=\"144\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"254.8\" y1=\"132\" x2=\"254.8\" y2=\"144\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"277.4\" y1=\"132\" x2=\"277.4\" y2=\"144\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><line x1=\"300\" y1=\"132\" x2=\"300\" y2=\"144\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><text x=\"76\" y=\"126\" font-size=\"11.5\" text-anchor=\"start\" fill=\"#1B2540\">ครบรอบทุก 90 วินาที</text><text x=\"6\" y=\"158\" font-size=\"12\" text-anchor=\"start\" fill=\"#c0392b\">10 รอบ</text><text x=\"310\" y=\"20\" font-size=\"13\" text-anchor=\"end\" fill=\"#c0392b\" font-weight=\"bold\">วินาทีที่ 900</text><text x=\"160\" y=\"170\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">ข้าวหอม 12 รอบ × 450 = 5,400 เมตร</text></svg>"
      }
    ],
    "answer": "5,400 เมตร",
    "recap": [
      "ค.ร.น. ของ 60, 75 และ 90 = 900 วินาที (พบกันครั้งแรก)",
      "ข้าวหอมวิ่งได้ 900 ÷ 75 = 12 รอบ",
      "ระยะทาง = 12 × 450 = 5,400 เมตร"
    ],
    "trap": "หา ค.ร.น. ได้ 900 แล้วหยุด ทั้งที่ 900 เป็นเวลา ยังไม่ใช่ระยะทาง และตอนหาจำนวนรอบต้องใช้เวลาต่อรอบของ<b>คนที่โจทย์ถาม</b> คือ 75 วินาที"
  },
  {
    "id": "tm-hcflcm-2",
    "type": "hcflcm",
    "level": 2,
    "title": "จัดผลไม้ใส่ตะกร้า",
    "src": "โจทย์ฝึกเพิ่ม",
    "q": "แม่ค้ามีส้ม 24 ผล และแอปเปิล 36 ผล ต้องการจัดใส่ตะกร้าให้<b>ได้จำนวนตะกร้ามากที่สุด</b> โดยทุกตะกร้ามีส้มเท่ากัน มีแอปเปิลเท่ากัน และใช้ผลไม้หมดพอดี แต่ละตะกร้าจะมีผลไม้รวมกี่ผล",
    "fig": "<svg viewBox=\"0 0 320 162\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"ส้ม 24 ผล และแอปเปิล 36 ผล ยังไม่ได้จัดใส่ตะกร้า\"><text x=\"160\" y=\"16\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">ส้ม 24 ผล</text><circle cx=\"22\" cy=\"32\" r=\"4.5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"34\" cy=\"32\" r=\"4.5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"46\" cy=\"32\" r=\"4.5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"58\" cy=\"32\" r=\"4.5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"32\" r=\"4.5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"82\" cy=\"32\" r=\"4.5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"94\" cy=\"32\" r=\"4.5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"106\" cy=\"32\" r=\"4.5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"118\" cy=\"32\" r=\"4.5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"130\" cy=\"32\" r=\"4.5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"142\" cy=\"32\" r=\"4.5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"154\" cy=\"32\" r=\"4.5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"166\" cy=\"32\" r=\"4.5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"178\" cy=\"32\" r=\"4.5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"190\" cy=\"32\" r=\"4.5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"202\" cy=\"32\" r=\"4.5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"214\" cy=\"32\" r=\"4.5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"226\" cy=\"32\" r=\"4.5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"238\" cy=\"32\" r=\"4.5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"250\" cy=\"32\" r=\"4.5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"262\" cy=\"32\" r=\"4.5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"274\" cy=\"32\" r=\"4.5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"286\" cy=\"32\" r=\"4.5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"298\" cy=\"32\" r=\"4.5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"160\" y=\"64\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">แอปเปิล 36 ผล</text><circle cx=\"32.5\" cy=\"80\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"47.5\" cy=\"80\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"62.5\" cy=\"80\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"77.5\" cy=\"80\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"92.5\" cy=\"80\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"107.5\" cy=\"80\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"122.5\" cy=\"80\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"137.5\" cy=\"80\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"152.5\" cy=\"80\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"167.5\" cy=\"80\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"182.5\" cy=\"80\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"197.5\" cy=\"80\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"212.5\" cy=\"80\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"227.5\" cy=\"80\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"242.5\" cy=\"80\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"257.5\" cy=\"80\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"272.5\" cy=\"80\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"287.5\" cy=\"80\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"32.5\" cy=\"95\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"47.5\" cy=\"95\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"62.5\" cy=\"95\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"77.5\" cy=\"95\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"92.5\" cy=\"95\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"107.5\" cy=\"95\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"122.5\" cy=\"95\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"137.5\" cy=\"95\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"152.5\" cy=\"95\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"167.5\" cy=\"95\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"182.5\" cy=\"95\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"197.5\" cy=\"95\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"212.5\" cy=\"95\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"227.5\" cy=\"95\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"242.5\" cy=\"95\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"257.5\" cy=\"95\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"272.5\" cy=\"95\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"287.5\" cy=\"95\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"160\" y=\"128\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\">จัดใส่ตะกร้าให้เหมือนกันทุกใบ ไม่เหลือเศษ</text><text x=\"160\" y=\"150\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">ตะกร้ามากที่สุด ใบละกี่ผล ?</text></svg>",
    "steps": [
      {
        "kind": "ask",
        "prompt": "โจทย์ถามหาอะไร",
        "choices": [
          "จำนวนตะกร้าที่จัดได้มากที่สุด",
          "จำนวนผลไม้ทั้งหมดที่แม่ค้ามี",
          "จำนวนผลไม้รวมในแต่ละตะกร้า"
        ],
        "answer": 3,
        "hints": [
          "ดูประโยคสุดท้ายของโจทย์",
          "โจทย์ถามว่า แต่ละตะกร้าจะมีผลไม้รวมกี่ผล"
        ],
        "explain": "โจทย์ถาม<b>จำนวนผลไม้รวมในแต่ละตะกร้า</b><br>จำนวนตะกร้ามากที่สุดเป็นสิ่งที่ต้องหาก่อน แต่ยังไม่ใช่คำตอบ<br>ข้อนี้จึงมี 2 ช่วง: หาจำนวนตะกร้า แล้วค่อยดูว่าแต่ละใบได้ผลไม้กี่ผล"
      },
      {
        "kind": "plan",
        "prompt": "อยากรู้ว่าจัดได้มากที่สุดกี่ตะกร้า ต้องหาอะไรของ 24 และ 36",
        "choices": [
          "ค.ร.น. ของ 24 และ 36",
          "ห.ร.ม. ของ 24 และ 36",
          "ผลบวก 24 + 36"
        ],
        "answer": 2,
        "hints": [
          "เป็นเรื่องแบ่งของให้เท่ากัน หรือเรื่องวนซ้ำแล้วมาตรงกัน",
          "จำนวนตะกร้าต้องหารทั้ง 24 และ 36 ลงตัว และอยากได้ค่ามากที่สุด"
        ],
        "explain": "ส้ม 24 ผลแบ่งใส่ทุกตะกร้าเท่ากันและหมดพอดี จำนวนตะกร้าจึงต้อง<b>หาร 24 ลงตัว</b><br>แอปเปิลก็เช่นกัน จำนวนตะกร้าต้อง<b>หาร 36 ลงตัว</b>ด้วย<br>จำนวนที่หารลงตัวทั้งสองคือ<b>ตัวหารร่วม</b> และอยากได้มากที่สุด จึงเป็น <b>ห.ร.ม.</b><br>ค.ร.น. ของ 24 และ 36 คือ 72 ซึ่งมากกว่าจำนวนส้มที่มีเสียอีก จัด 72 ตะกร้าไม่ได้แน่นอน"
      },
      {
        "kind": "calc",
        "prompt": "ห.ร.ม. ของ 24 และ 36 เท่ากับเท่าใด",
        "choices": [
          "6",
          "12",
          "72"
        ],
        "answer": 2,
        "hints": [
          "เขียนตัวประกอบของ 24 ออกมาให้ครบ แล้วดูว่าตัวไหนหาร 36 ลงตัวด้วย",
          "ตัวประกอบร่วมคือ 1, 2, 3, 4, 6, 12 เลือกตัวที่มากที่สุด"
        ],
        "explain": "ตัวประกอบของ 24: 1, 2, 3, 4, 6, 8, 12, 24<br>ตัวประกอบของ 36: 1, 2, 3, 4, 6, 9, 12, 18, 36<br>ตัวที่ซ้ำกันคือ 1, 2, 3, 4, 6, 12 ตัวที่มากที่สุดคือ <b>12</b> จึงจัดได้มากที่สุด 12 ตะกร้า<br>6 ก็แบ่งได้ลงตัวเหมือนกัน แต่ยังไม่มากที่สุด ส่วน 72 คือ ค.ร.น.",
        "fig": "<svg viewBox=\"0 0 320 170\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"ตะกร้าเปล่า 12 ใบ\"><text x=\"160\" y=\"16\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">จัดได้มากที่สุด 12 ตะกร้า</text><rect x=\"13\" y=\"26\" width=\"44\" height=\"48\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"35\" y=\"55\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">?</text><rect x=\"63\" y=\"26\" width=\"44\" height=\"48\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"85\" y=\"55\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">?</text><rect x=\"113\" y=\"26\" width=\"44\" height=\"48\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"135\" y=\"55\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">?</text><rect x=\"163\" y=\"26\" width=\"44\" height=\"48\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"185\" y=\"55\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">?</text><rect x=\"213\" y=\"26\" width=\"44\" height=\"48\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"235\" y=\"55\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">?</text><rect x=\"263\" y=\"26\" width=\"44\" height=\"48\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"285\" y=\"55\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">?</text><rect x=\"13\" y=\"84\" width=\"44\" height=\"48\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"35\" y=\"113\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">?</text><rect x=\"63\" y=\"84\" width=\"44\" height=\"48\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"85\" y=\"113\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">?</text><rect x=\"113\" y=\"84\" width=\"44\" height=\"48\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"135\" y=\"113\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">?</text><rect x=\"163\" y=\"84\" width=\"44\" height=\"48\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"185\" y=\"113\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">?</text><rect x=\"213\" y=\"84\" width=\"44\" height=\"48\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"235\" y=\"113\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">?</text><rect x=\"263\" y=\"84\" width=\"44\" height=\"48\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"285\" y=\"113\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">?</text><text x=\"160\" y=\"160\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\">แต่ละใบใส่ส้มกี่ผล แอปเปิลกี่ผล ?</text></svg>"
      },
      {
        "kind": "calc",
        "prompt": "จัดได้ 12 ตะกร้า แต่ละตะกร้ามีผลไม้รวมกี่ผล",
        "choices": [
          "12",
          "2",
          "60",
          "5"
        ],
        "answer": 4,
        "hints": [
          "แบ่งส้ม 24 ผลใส่ 12 ตะกร้า และแบ่งแอปเปิล 36 ผลใส่ 12 ตะกร้า",
          "ส้ม 24 ÷ 12 = 2 ผล แอปเปิล 36 ÷ 12 = 3 ผล แล้วนำมารวมกัน"
        ],
        "explain": "ส้ม 24 ÷ 12 = 2 ผลต่อตะกร้า<br>แอปเปิล 36 ÷ 12 = 3 ผลต่อตะกร้า<br>รวมตะกร้าละ 2 + 3 = <b>5 ผล</b><br>ตรวจ: 12 ตะกร้า × 5 ผล = 60 ผล เท่ากับ 24 + 36 พอดี<br>12 คือจำนวนตะกร้า ไม่ใช่จำนวนผลไม้ในตะกร้า ส่วน 2 นับแค่ส้มอย่างเดียว",
        "fig": "<svg viewBox=\"0 0 320 170\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"ตะกร้า 12 ใบ แต่ละใบมีส้ม 2 ผล และแอปเปิล 3 ผล รวม 5 ผล\"><text x=\"160\" y=\"16\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">12 ตะกร้า เหมือนกันทุกใบ</text><rect x=\"13\" y=\"26\" width=\"44\" height=\"48\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><circle cx=\"28\" cy=\"40\" r=\"5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"42\" cy=\"40\" r=\"5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"23\" cy=\"60\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"35\" cy=\"60\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"47\" cy=\"60\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"63\" y=\"26\" width=\"44\" height=\"48\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><circle cx=\"78\" cy=\"40\" r=\"5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"92\" cy=\"40\" r=\"5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"73\" cy=\"60\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"85\" cy=\"60\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"97\" cy=\"60\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"113\" y=\"26\" width=\"44\" height=\"48\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><circle cx=\"128\" cy=\"40\" r=\"5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"142\" cy=\"40\" r=\"5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"123\" cy=\"60\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"135\" cy=\"60\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"147\" cy=\"60\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"163\" y=\"26\" width=\"44\" height=\"48\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><circle cx=\"178\" cy=\"40\" r=\"5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"192\" cy=\"40\" r=\"5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"173\" cy=\"60\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"185\" cy=\"60\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"197\" cy=\"60\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"213\" y=\"26\" width=\"44\" height=\"48\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><circle cx=\"228\" cy=\"40\" r=\"5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"242\" cy=\"40\" r=\"5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"223\" cy=\"60\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"235\" cy=\"60\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"247\" cy=\"60\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"263\" y=\"26\" width=\"44\" height=\"48\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><circle cx=\"278\" cy=\"40\" r=\"5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"292\" cy=\"40\" r=\"5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"273\" cy=\"60\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"285\" cy=\"60\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"297\" cy=\"60\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"13\" y=\"84\" width=\"44\" height=\"48\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><circle cx=\"28\" cy=\"98\" r=\"5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"42\" cy=\"98\" r=\"5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"23\" cy=\"118\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"35\" cy=\"118\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"47\" cy=\"118\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"63\" y=\"84\" width=\"44\" height=\"48\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><circle cx=\"78\" cy=\"98\" r=\"5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"92\" cy=\"98\" r=\"5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"73\" cy=\"118\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"85\" cy=\"118\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"97\" cy=\"118\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"113\" y=\"84\" width=\"44\" height=\"48\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><circle cx=\"128\" cy=\"98\" r=\"5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"142\" cy=\"98\" r=\"5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"123\" cy=\"118\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"135\" cy=\"118\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"147\" cy=\"118\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"163\" y=\"84\" width=\"44\" height=\"48\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><circle cx=\"178\" cy=\"98\" r=\"5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"192\" cy=\"98\" r=\"5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"173\" cy=\"118\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"185\" cy=\"118\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"197\" cy=\"118\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"213\" y=\"84\" width=\"44\" height=\"48\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><circle cx=\"228\" cy=\"98\" r=\"5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"242\" cy=\"98\" r=\"5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"223\" cy=\"118\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"235\" cy=\"118\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"247\" cy=\"118\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"263\" y=\"84\" width=\"44\" height=\"48\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><circle cx=\"278\" cy=\"98\" r=\"5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"292\" cy=\"98\" r=\"5\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"273\" cy=\"118\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"285\" cy=\"118\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"297\" cy=\"118\" r=\"5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"160\" y=\"160\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">ใบละ ส้ม 2 + แอปเปิล 3 = 5 ผล</text></svg>"
      }
    ],
    "answer": "5 ผล",
    "recap": [
      "ห.ร.ม. ของ 24 และ 36 = 12 จัดได้มากที่สุด 12 ตะกร้า",
      "ส้ม 24 ÷ 12 = 2 ผล แอปเปิล 36 ÷ 12 = 3 ผล",
      "รวมตะกร้าละ 2 + 3 = 5 ผล"
    ],
    "trap": "ตอบ 12 ทันทีที่หา ห.ร.ม. ได้ ทั้งที่ 12 คือจำนวนตะกร้า โจทย์ถามจำนวนผลไม้ในแต่ละตะกร้า ต้องหารต่ออีกขั้น"
  },
  {
    "id": "tm-hcflcm-3",
    "type": "hcflcm",
    "level": 3,
    "title": "รถสามสายออกพร้อมกัน",
    "src": "โจทย์ฝึกเพิ่ม",
    "q": "ที่สถานีขนส่ง รถสาย ก ออกทุก 12 นาที รถสาย ข ออกทุก 18 นาที และรถสาย ค ออกทุก 30 นาที ถ้ารถทั้งสามสายออกพร้อมกันครั้งแรกเวลา 06:00 น. ตั้งแต่ 06:00 น. ถึง 18:00 น. รถทั้งสามสายจะออก<b>พร้อมกัน</b>ทั้งหมดกี่ครั้ง (นับครั้งเวลา 06:00 น. ด้วย)",
    "fig": "<svg viewBox=\"0 0 320 150\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"เส้นเวลา 06:00 น. ถึง 18:00 น. มีจุดออกพร้อมกันที่ 06:00 น.\"><text x=\"160\" y=\"14\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">ก ทุก 12 นาที · ข ทุก 18 นาที · ค ทุก 30 นาที</text><line x1=\"30\" y1=\"84\" x2=\"288\" y2=\"84\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"30\" y1=\"80\" x2=\"30\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"51.5\" y1=\"80\" x2=\"51.5\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"73\" y1=\"80\" x2=\"73\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"94.5\" y1=\"80\" x2=\"94.5\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"116\" y1=\"80\" x2=\"116\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"137.5\" y1=\"80\" x2=\"137.5\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"159\" y1=\"80\" x2=\"159\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"180.5\" y1=\"80\" x2=\"180.5\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"202\" y1=\"80\" x2=\"202\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"223.5\" y1=\"80\" x2=\"223.5\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"245\" y1=\"80\" x2=\"245\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"266.5\" y1=\"80\" x2=\"266.5\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"288\" y1=\"80\" x2=\"288\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><text x=\"30\" y=\"108\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">06:00</text><text x=\"288\" y=\"108\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">18:00</text><circle cx=\"30\" cy=\"84\" r=\"9\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"160\" y=\"138\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\">ออกพร้อมกัน 06:00 น. แล้วครั้งต่อไปเมื่อไร ?</text></svg>",
    "steps": [
      {
        "kind": "ask",
        "prompt": "โจทย์ถามหาอะไร",
        "choices": [
          "จำนวนครั้งที่รถทั้งสามสายออกพร้อมกัน ตั้งแต่ 06:00 น. ถึง 18:00 น.",
          "เวลาที่รถออกพร้อมกันครั้งถัดไป",
          "จำนวนเที่ยวรถของสาย ก ทั้งวัน"
        ],
        "answer": 1,
        "hints": [
          "ดูคำว่า กี่ครั้ง ในประโยคสุดท้าย",
          "ถามจำนวนครั้งที่ออกพร้อมกันทั้งสามสาย ในช่วงเวลาที่กำหนด"
        ],
        "explain": "โจทย์ถาม<b>จำนวนครั้ง</b>ที่รถทั้งสามสายออกพร้อมกัน ในช่วง 06:00 น. ถึง 18:00 น.<br>เวลาที่ออกพร้อมกันครั้งถัดไปเป็นผลระหว่างทาง ต้องหาก่อนแล้วนำไปนับต่อ<br>สังเกตวงเล็บท้ายโจทย์: ให้นับครั้ง 06:00 น. ด้วย"
      },
      {
        "kind": "plan",
        "prompt": "จะรู้ได้อย่างไรว่ารถทั้งสามสายออกพร้อมกันอีกทุก ๆ กี่นาที",
        "choices": [
          "หา ห.ร.ม. ของ 12, 18 และ 30",
          "หา ค.ร.น. ของ 12, 18 และ 30",
          "นำ 12 + 18 + 30"
        ],
        "answer": 2,
        "hints": [
          "สาย ก ออกตอนนาทีที่ 12, 24, 36, ... เป็นเรื่องวนซ้ำ",
          "วนซ้ำแล้วมาตรงกันอีกครั้ง ใช้ ค.ร.น."
        ],
        "explain": "สาย ก ออกตอนนาทีที่ 12, 24, 36, ... สาย ข ออกตอน 18, 36, 54, ... สาย ค ออกตอน 30, 60, 90, ...<br>เป็นเหตุการณ์ที่<b>วนซ้ำ</b> เวลาที่ออกพร้อมกันต้องเป็นพหุคูณของทั้งสามจำนวน และครั้งถัดไปคือตัวที่น้อยที่สุด จึงใช้ <b>ค.ร.น.</b><br>ห.ร.ม. คือ 6 ซึ่งตอนนาทีที่ 6 ยังไม่มีรถสายไหนออกเลย ส่วนการบวกกันไม่ได้บอกเวลาที่ตรงกัน"
      },
      {
        "kind": "calc",
        "prompt": "ค.ร.น. ของ 12, 18 และ 30 เท่ากับเท่าใด",
        "choices": [
          "60 นาที",
          "6 นาที",
          "180 นาที"
        ],
        "answer": 3,
        "hints": [
          "แยกตัวประกอบ: 12 = 2 × 2 × 3, 18 = 2 × 3 × 3, 30 = 2 × 3 × 5",
          "หยิบ 2 สองตัว 3 สองตัว และ 5 หนึ่งตัว แล้วคูณกัน"
        ],
        "explain": "12 = 2 × 2 × 3<br>18 = 2 × 3 × 3<br>30 = 2 × 3 × 5<br>ค.ร.น. = 2 × 2 × 3 × 3 × 5 = 4 × 9 × 5 = <b>180</b> รถจึงออกพร้อมกันทุก ๆ 180 นาที<br>60 ผิดเพราะ 60 ÷ 18 ไม่ลงตัว (สาย ข ไม่ได้ออกตอนนาทีที่ 60) ส่วน 6 คือ ห.ร.ม.",
        "fig": "<svg viewBox=\"0 0 320 150\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"เส้นเวลา กระโดดจาก 06:00 น. ไปอีก 180 นาที\"><text x=\"160\" y=\"14\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">ก ทุก 12 นาที · ข ทุก 18 นาที · ค ทุก 30 นาที</text><line x1=\"30\" y1=\"84\" x2=\"288\" y2=\"84\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"30\" y1=\"80\" x2=\"30\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"51.5\" y1=\"80\" x2=\"51.5\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"73\" y1=\"80\" x2=\"73\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"94.5\" y1=\"80\" x2=\"94.5\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"116\" y1=\"80\" x2=\"116\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"137.5\" y1=\"80\" x2=\"137.5\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"159\" y1=\"80\" x2=\"159\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"180.5\" y1=\"80\" x2=\"180.5\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"202\" y1=\"80\" x2=\"202\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"223.5\" y1=\"80\" x2=\"223.5\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"245\" y1=\"80\" x2=\"245\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"266.5\" y1=\"80\" x2=\"266.5\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"288\" y1=\"80\" x2=\"288\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><text x=\"30\" y=\"108\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">06:00</text><text x=\"288\" y=\"108\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">18:00</text><path d=\"M 30 74 Q 62.25 38 94.5 74\" fill=\"none\" stroke=\"#c0392b\" stroke-width=\"1.6\"/><text x=\"62.25\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">180 นาที</text><circle cx=\"94.5\" cy=\"84\" r=\"9\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"94.5\" y=\"88.5\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">?</text><circle cx=\"30\" cy=\"84\" r=\"9\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"160\" y=\"138\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\">ออกพร้อมกันอีกทุก 180 นาที คือเวลาใด ?</text></svg>"
      },
      {
        "kind": "calc",
        "prompt": "ออกพร้อมกันเวลา 06:00 น. แล้วอีก 180 นาที จะออกพร้อมกันครั้งถัดไปเวลาใด",
        "choices": [
          "09:00 น.",
          "08:20 น.",
          "08:00 น."
        ],
        "answer": 1,
        "hints": [
          "เปลี่ยน 180 นาทีเป็นชั่วโมงก่อน โดย 1 ชั่วโมงมี 60 นาที",
          "180 ÷ 60 = 3 ชั่วโมง นับต่อจาก 06:00 น. ไปอีก 3 ชั่วโมง"
        ],
        "explain": "1 ชั่วโมงมี 60 นาที ดังนั้น 180 นาที = 180 ÷ 60 = <b>3 ชั่วโมง</b><br>06:00 น. บวกอีก 3 ชั่วโมง ได้ <b>09:00 น.</b><br>08:20 น. มาจากการคิดว่า 1 ชั่วโมงมี 100 นาที (180 นาทีเป็น 1 ชั่วโมง 80 นาที) ซึ่งผิด เวลาต้องใช้ 60 เสมอ",
        "fig": "<svg viewBox=\"0 0 320 150\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"เส้นเวลา ออกพร้อมกันที่ 06:00 น. และ 09:00 น. ห่างกัน 3 ชั่วโมง\"><text x=\"160\" y=\"14\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">ก ทุก 12 นาที · ข ทุก 18 นาที · ค ทุก 30 นาที</text><line x1=\"30\" y1=\"84\" x2=\"288\" y2=\"84\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"30\" y1=\"80\" x2=\"30\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"51.5\" y1=\"80\" x2=\"51.5\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"73\" y1=\"80\" x2=\"73\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"94.5\" y1=\"80\" x2=\"94.5\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"116\" y1=\"80\" x2=\"116\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"137.5\" y1=\"80\" x2=\"137.5\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"159\" y1=\"80\" x2=\"159\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"180.5\" y1=\"80\" x2=\"180.5\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"202\" y1=\"80\" x2=\"202\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"223.5\" y1=\"80\" x2=\"223.5\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"245\" y1=\"80\" x2=\"245\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"266.5\" y1=\"80\" x2=\"266.5\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"288\" y1=\"80\" x2=\"288\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><text x=\"30\" y=\"108\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">06:00</text><text x=\"94.5\" y=\"108\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">09:00</text><text x=\"288\" y=\"108\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">18:00</text><path d=\"M 30 74 Q 62.25 38 94.5 74\" fill=\"none\" stroke=\"#c0392b\" stroke-width=\"1.6\"/><text x=\"62.25\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">3 ชม.</text><circle cx=\"30\" cy=\"84\" r=\"9\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"94.5\" cy=\"84\" r=\"9\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"160\" y=\"138\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\">ออกพร้อมกันทุก 3 ชั่วโมง ถึง 18:00 น. ได้กี่ครั้ง ?</text></svg>"
      },
      {
        "kind": "calc",
        "prompt": "รถออกพร้อมกันทุก 3 ชั่วโมง ตั้งแต่ 06:00 น. ถึง 18:00 น. ออกพร้อมกันทั้งหมดกี่ครั้ง",
        "choices": [
          "3",
          "4",
          "5",
          "6"
        ],
        "answer": 3,
        "hints": [
          "เขียนเวลาเรียงออกมาเลย เริ่มที่ 06:00 น. แล้วบวกทีละ 3 ชั่วโมง จนถึง 18:00 น.",
          "06:00, 09:00, 12:00, 15:00, 18:00 นับดูว่ามีกี่เวลา"
        ],
        "explain": "เขียนเวลาเรียงกัน: 06:00, 09:00, 12:00, 15:00, 18:00 น. นับได้ <b>5 ครั้ง</b><br>ถ้าคิดด้วยการหาร: ช่วง 06:00 ถึง 18:00 น. ยาว 12 ชั่วโมง 12 ÷ 3 = 4 คือมี 4 <b>ช่วง</b><br>แต่จำนวนครั้งมากกว่าจำนวนช่วงอยู่ 1 เพราะต้องนับครั้งแรกตอน 06:00 น. ด้วย จึงได้ 4 + 1 = 5<br>ดูรูป: มี 4 โค้ง แต่มี 5 จุด",
        "fig": "<svg viewBox=\"0 0 320 150\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"เส้นเวลา ออกพร้อมกันที่ 06:00 09:00 12:00 15:00 และ 18:00 น. รวม 5 ครั้ง\"><text x=\"160\" y=\"14\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">ก ทุก 12 นาที · ข ทุก 18 นาที · ค ทุก 30 นาที</text><line x1=\"30\" y1=\"84\" x2=\"288\" y2=\"84\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"30\" y1=\"80\" x2=\"30\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"51.5\" y1=\"80\" x2=\"51.5\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"73\" y1=\"80\" x2=\"73\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"94.5\" y1=\"80\" x2=\"94.5\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"116\" y1=\"80\" x2=\"116\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"137.5\" y1=\"80\" x2=\"137.5\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"159\" y1=\"80\" x2=\"159\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"180.5\" y1=\"80\" x2=\"180.5\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"202\" y1=\"80\" x2=\"202\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"223.5\" y1=\"80\" x2=\"223.5\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"245\" y1=\"80\" x2=\"245\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"266.5\" y1=\"80\" x2=\"266.5\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><line x1=\"288\" y1=\"80\" x2=\"288\" y2=\"88\" stroke=\"#1B2540\" stroke-width=\"1.4\"/><text x=\"30\" y=\"108\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">06:00</text><text x=\"94.5\" y=\"108\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">09:00</text><text x=\"159\" y=\"108\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">12:00</text><text x=\"223.5\" y=\"108\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">15:00</text><text x=\"288\" y=\"108\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">18:00</text><path d=\"M 30 74 Q 62.25 38 94.5 74\" fill=\"none\" stroke=\"#c0392b\" stroke-width=\"1.6\"/><path d=\"M 94.5 74 Q 126.75 38 159 74\" fill=\"none\" stroke=\"#c0392b\" stroke-width=\"1.6\"/><path d=\"M 159 74 Q 191.25 38 223.5 74\" fill=\"none\" stroke=\"#c0392b\" stroke-width=\"1.6\"/><path d=\"M 223.5 74 Q 255.75 38 288 74\" fill=\"none\" stroke=\"#c0392b\" stroke-width=\"1.6\"/><text x=\"62.25\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">3 ชม.</text><text x=\"126.75\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\">3 ชม.</text><text x=\"191.25\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\">3 ชม.</text><text x=\"255.75\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\">3 ชม.</text><circle cx=\"30\" cy=\"84\" r=\"9\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"30\" y=\"88.5\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">1</text><circle cx=\"94.5\" cy=\"84\" r=\"9\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"94.5\" y=\"88.5\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">2</text><circle cx=\"159\" cy=\"84\" r=\"9\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"159\" y=\"88.5\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">3</text><circle cx=\"223.5\" cy=\"84\" r=\"9\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"223.5\" y=\"88.5\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">4</text><circle cx=\"288\" cy=\"84\" r=\"9\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"288\" y=\"88.5\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">5</text><text x=\"160\" y=\"138\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">นับจุดได้ 5 ครั้ง (รวม 06:00 น. ด้วย)</text></svg>"
      }
    ],
    "answer": "5 ครั้ง",
    "recap": [
      "ค.ร.น. ของ 12, 18 และ 30 = 180 นาที = 3 ชั่วโมง",
      "เวลาที่ออกพร้อมกัน: 06:00, 09:00, 12:00, 15:00, 18:00 น.",
      "นับได้ 5 ครั้ง (12 ÷ 3 = 4 ช่วง แล้วบวกครั้งแรกอีก 1)"
    ],
    "trap": "นำ 12 ชั่วโมง ÷ 3 = 4 แล้วตอบ 4 เลย ซึ่งเป็นจำนวนช่วง ไม่ใช่จำนวนครั้ง ต้องบวกครั้งแรกตอน 06:00 น. อีก 1 ครั้ง"
  },
  {
    "id": "tm-equation-1",
    "type": "equation",
    "level": 1,
    "title": "ย้อนกลับหาจำนวนตั้งต้น",
    "src": "แนวบดินทร ชุดที่ 2 ข้อ 5",
    "ref": {
      "sid": "bd-math",
      "qid": "bd-ma-70n2-05"
    },
    "q": "นำจำนวนนับจำนวนหนึ่งไปคูณด้วย 5 แล้วลบออกด้วย 15 จากนั้นหารด้วย 5 ได้ผลลัพธ์ที่<b>มากกว่า 2 แต่น้อยกว่า 7</b> ผลบวกของจำนวนนับนั้นทุกจำนวนที่เป็นไปได้เท่ากับเท่าใด",
    "fig": "<svg viewBox=\"0 0 320 120\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แผนผัง จำนวนนับ คูณ 5 ลบ 15 หาร 5 ได้ผลลัพธ์ที่มากกว่า 2 แต่น้อยกว่า 7\"><rect x=\"6\" y=\"30\" width=\"56\" height=\"32\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"34\" y=\"51\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">?</text><rect x=\"90\" y=\"30\" width=\"56\" height=\"32\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"174\" y=\"30\" width=\"56\" height=\"32\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"258\" y=\"30\" width=\"56\" height=\"32\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"286\" y=\"51\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">?</text><line x1=\"64\" y1=\"50\" x2=\"83\" y2=\"50\" stroke=\"#1B2540\" stroke-width=\"1.8\"/><polygon points=\"88,50 81,46 81,54\" fill=\"#1B2540\"/><text x=\"76\" y=\"41\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#1B2540\">× 5</text><line x1=\"148\" y1=\"50\" x2=\"167\" y2=\"50\" stroke=\"#1B2540\" stroke-width=\"1.8\"/><polygon points=\"172,50 165,46 165,54\" fill=\"#1B2540\"/><text x=\"160\" y=\"41\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#1B2540\">− 15</text><line x1=\"232\" y1=\"50\" x2=\"251\" y2=\"50\" stroke=\"#1B2540\" stroke-width=\"1.8\"/><polygon points=\"256,50 249,46 249,54\" fill=\"#1B2540\"/><text x=\"244\" y=\"41\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#1B2540\">÷ 5</text><text x=\"34\" y=\"78\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">จำนวนนับ</text><text x=\"286\" y=\"78\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">ผลลัพธ์</text><text x=\"286\" y=\"94\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\">มากกว่า 2</text><text x=\"286\" y=\"110\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\">น้อยกว่า 7</text></svg>",
    "steps": [
      {
        "kind": "ask",
        "prompt": "โจทย์ถามหาอะไร",
        "choices": [
          "ผลลัพธ์หลังจากหารด้วย 5",
          "ผลบวกของจำนวนนับตั้งต้นทุกจำนวนที่เป็นไปได้",
          "จำนวนนับตั้งต้นเพียงจำนวนเดียว"
        ],
        "answer": 2,
        "hints": [
          "ดูประโยคสุดท้าย มีคำว่า ผลบวก และ ทุกจำนวนที่เป็นไปได้",
          "แปลว่าจำนวนตั้งต้นมีได้หลายจำนวน ต้องหาให้ครบแล้วบวกกัน"
        ],
        "explain": "โจทย์ถาม<b>ผลบวกของจำนวนนับตั้งต้นทุกจำนวนที่เป็นไปได้</b><br>คำว่า ทุกจำนวนที่เป็นไปได้ บอกเราว่าคำตอบมีมากกว่า 1 จำนวน เพราะผลลัพธ์ไม่ได้บอกมาเป็นเลขตัวเดียว แต่บอกเป็นช่วง<br>งานของเราคือ หาจำนวนตั้งต้นให้ครบ แล้วนำมาบวกกัน"
      },
      {
        "kind": "given",
        "prompt": "ผลลัพธ์ <b>มากกว่า 2 แต่น้อยกว่า 7</b> ถ้าผลลัพธ์เป็นจำนวนนับ จะเป็นจำนวนใดได้บ้าง",
        "choices": [
          "2, 3, 4, 5, 6, 7",
          "3, 4, 5, 6",
          "3, 4, 5, 6, 7"
        ],
        "answer": 2,
        "hints": [
          "มากกว่า 2 นับ 2 ด้วยหรือไม่ น้อยกว่า 7 นับ 7 ด้วยหรือไม่",
          "มากกว่า 2 เริ่มที่ 3 และน้อยกว่า 7 จบที่ 6"
        ],
        "explain": "<b>มากกว่า 2</b> ไม่รวม 2 จึงเริ่มที่ 3 และ<b>น้อยกว่า 7</b> ไม่รวม 7 จึงจบที่ 6<br>ผลลัพธ์จึงเป็นได้ <b>3, 4, 5 หรือ 6</b><br>ทำไมผลลัพธ์ต้องเป็นจำนวนนับ: จำนวนนับคูณ 5 ได้พหุคูณของ 5 ลบ 15 (ซึ่งเป็นพหุคูณของ 5) ก็ยังเป็นพหุคูณของ 5 จึงหารด้วย 5 ลงตัวเสมอ",
        "fig": "<svg viewBox=\"0 0 320 120\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แผนผังเดิม ผลลัพธ์เป็นได้ 3 4 5 หรือ 6\"><rect x=\"6\" y=\"30\" width=\"56\" height=\"32\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"34\" y=\"51\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">?</text><rect x=\"90\" y=\"30\" width=\"56\" height=\"32\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"174\" y=\"30\" width=\"56\" height=\"32\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"258\" y=\"30\" width=\"56\" height=\"32\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"286\" y=\"51\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">?</text><line x1=\"64\" y1=\"50\" x2=\"83\" y2=\"50\" stroke=\"#1B2540\" stroke-width=\"1.8\"/><polygon points=\"88,50 81,46 81,54\" fill=\"#1B2540\"/><text x=\"76\" y=\"41\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#1B2540\">× 5</text><line x1=\"148\" y1=\"50\" x2=\"167\" y2=\"50\" stroke=\"#1B2540\" stroke-width=\"1.8\"/><polygon points=\"172,50 165,46 165,54\" fill=\"#1B2540\"/><text x=\"160\" y=\"41\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#1B2540\">− 15</text><line x1=\"232\" y1=\"50\" x2=\"251\" y2=\"50\" stroke=\"#1B2540\" stroke-width=\"1.8\"/><polygon points=\"256,50 249,46 249,54\" fill=\"#1B2540\"/><text x=\"244\" y=\"41\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#1B2540\">÷ 5</text><text x=\"34\" y=\"78\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">จำนวนนับ</text><text x=\"286\" y=\"78\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">ผลลัพธ์</text><text x=\"286\" y=\"96\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">3, 4, 5, 6</text></svg>"
      },
      {
        "kind": "plan",
        "prompt": "เรารู้ผลลัพธ์ตอนท้าย แต่อยากรู้จำนวนตั้งต้น ควรทำอย่างไร",
        "choices": [
          "ทำแบบเดิมอีกรอบ: คูณ 5 ลบ 15 หาร 5",
          "ใช้การตรงข้าม แต่เรียงลำดับเดิม: หาร 5 บวก 15 คูณ 5",
          "ย้อนจากท้ายมาต้นด้วยการตรงข้าม: คูณ 5 บวก 15 หาร 5"
        ],
        "answer": 3,
        "hints": [
          "นึกถึงการใส่ถุงเท้าแล้วใส่รองเท้า ตอนถอดต้องถอดอะไรก่อน",
          "ขั้นสุดท้ายคือหาร 5 จึงต้องแก้ขั้นนั้นก่อนด้วยการคูณ 5 แล้วย้อนไปทีละขั้น"
        ],
        "explain": "เหมือนใส่ถุงเท้าก่อนแล้วใส่รองเท้า ตอนถอดต้องถอดรองเท้า (สิ่งที่ทำทีหลัง) ออกก่อน<br>โจทย์ทำ 3 ขั้น: คูณ 5 แล้วลบ 15 แล้วหาร 5<br>ย้อนกลับจึงเริ่มจากขั้นสุดท้าย: หาร 5 แก้ด้วย<b>คูณ 5</b> ลบ 15 แก้ด้วย<b>บวก 15</b> คูณ 5 แก้ด้วย<b>หาร 5</b><br>ถ้าเขียนเป็นสมการ ให้จำนวนตั้งต้นเป็น n จะได้ (n × 5 − 15) ÷ 5 = ผลลัพธ์ การย้อนกลับก็คือการแก้สมการนี้ทีละขั้นนั่นเอง",
        "fig": "<svg viewBox=\"0 0 320 160\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แผนผังเดิม เพิ่มลูกศรย้อนกลับ คูณ 5 บวก 15 หาร 5\"><rect x=\"6\" y=\"30\" width=\"56\" height=\"32\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"34\" y=\"51\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">?</text><rect x=\"90\" y=\"30\" width=\"56\" height=\"32\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"174\" y=\"30\" width=\"56\" height=\"32\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"258\" y=\"30\" width=\"56\" height=\"32\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"286\" y=\"51\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">?</text><line x1=\"64\" y1=\"50\" x2=\"83\" y2=\"50\" stroke=\"#1B2540\" stroke-width=\"1.8\"/><polygon points=\"88,50 81,46 81,54\" fill=\"#1B2540\"/><text x=\"76\" y=\"41\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#1B2540\">× 5</text><line x1=\"148\" y1=\"50\" x2=\"167\" y2=\"50\" stroke=\"#1B2540\" stroke-width=\"1.8\"/><polygon points=\"172,50 165,46 165,54\" fill=\"#1B2540\"/><text x=\"160\" y=\"41\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#1B2540\">− 15</text><line x1=\"232\" y1=\"50\" x2=\"251\" y2=\"50\" stroke=\"#1B2540\" stroke-width=\"1.8\"/><polygon points=\"256,50 249,46 249,54\" fill=\"#1B2540\"/><text x=\"244\" y=\"41\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#1B2540\">÷ 5</text><text x=\"34\" y=\"78\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">จำนวนนับ</text><text x=\"286\" y=\"78\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">ผลลัพธ์</text><text x=\"286\" y=\"96\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">3, 4, 5, 6</text><line x1=\"88\" y1=\"122\" x2=\"69\" y2=\"122\" stroke=\"#c0392b\" stroke-width=\"1.8\"/><polygon points=\"64,122 71,118 71,126\" fill=\"#c0392b\"/><text x=\"76\" y=\"114\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">÷ 5</text><line x1=\"172\" y1=\"122\" x2=\"153\" y2=\"122\" stroke=\"#c0392b\" stroke-width=\"1.8\"/><polygon points=\"148,122 155,118 155,126\" fill=\"#c0392b\"/><text x=\"160\" y=\"114\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">+ 15</text><line x1=\"256\" y1=\"122\" x2=\"237\" y2=\"122\" stroke=\"#c0392b\" stroke-width=\"1.8\"/><polygon points=\"232,122 239,118 239,126\" fill=\"#c0392b\"/><text x=\"244\" y=\"114\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">× 5</text><text x=\"160\" y=\"150\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\">เดินย้อนกลับ ใช้การดำเนินการตรงข้าม</text></svg>"
      },
      {
        "kind": "calc",
        "prompt": "ลองกับผลลัพธ์ตัวแรกก่อน ถ้าผลลัพธ์เป็น 3 จำนวนตั้งต้นคือเท่าใด",
        "choices": [
          "6",
          "0",
          "30"
        ],
        "answer": 1,
        "hints": [
          "เริ่มที่ 3 แล้วคูณ 5 ก่อน",
          "3 × 5 = 15 แล้ว 15 + 15 = 30 เหลืออีก 1 ขั้นคือหาร 5"
        ],
        "explain": "ย้อนกลับจาก 3: 3 × 5 = 15 แล้ว 15 + 15 = 30 แล้ว 30 ÷ 5 = <b>6</b><br>ตรวจโดยเดินหน้า: 6 × 5 = 30 แล้ว 30 − 15 = 15 แล้ว 15 ÷ 5 = 3 ตรงกับผลลัพธ์<br>0 มาจากการนำ 3 ไปทำแบบเดินหน้า (3 × 5 − 15 = 0) ส่วน 30 คือย้อนมาแค่ 2 ขั้น ยังไม่ได้หาร 5",
        "fig": "<svg viewBox=\"0 0 320 160\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"ย้อนกลับจากผลลัพธ์ 3 ได้ 15 แล้ว 30 แล้ว 6\"><rect x=\"6\" y=\"30\" width=\"56\" height=\"32\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"34\" y=\"51\" font-size=\"15\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">6</text><rect x=\"90\" y=\"30\" width=\"56\" height=\"32\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"118\" y=\"51\" font-size=\"15\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">30</text><rect x=\"174\" y=\"30\" width=\"56\" height=\"32\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"202\" y=\"51\" font-size=\"15\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">15</text><rect x=\"258\" y=\"30\" width=\"56\" height=\"32\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"286\" y=\"51\" font-size=\"15\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">3</text><line x1=\"64\" y1=\"50\" x2=\"83\" y2=\"50\" stroke=\"#1B2540\" stroke-width=\"1.8\"/><polygon points=\"88,50 81,46 81,54\" fill=\"#1B2540\"/><text x=\"76\" y=\"41\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#1B2540\">× 5</text><line x1=\"148\" y1=\"50\" x2=\"167\" y2=\"50\" stroke=\"#1B2540\" stroke-width=\"1.8\"/><polygon points=\"172,50 165,46 165,54\" fill=\"#1B2540\"/><text x=\"160\" y=\"41\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#1B2540\">− 15</text><line x1=\"232\" y1=\"50\" x2=\"251\" y2=\"50\" stroke=\"#1B2540\" stroke-width=\"1.8\"/><polygon points=\"256,50 249,46 249,54\" fill=\"#1B2540\"/><text x=\"244\" y=\"41\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#1B2540\">÷ 5</text><text x=\"34\" y=\"78\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">จำนวนนับ</text><text x=\"286\" y=\"78\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">ผลลัพธ์</text><text x=\"286\" y=\"96\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">ลอง 3 ก่อน</text><line x1=\"88\" y1=\"122\" x2=\"69\" y2=\"122\" stroke=\"#c0392b\" stroke-width=\"1.8\"/><polygon points=\"64,122 71,118 71,126\" fill=\"#c0392b\"/><text x=\"76\" y=\"114\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">÷ 5</text><line x1=\"172\" y1=\"122\" x2=\"153\" y2=\"122\" stroke=\"#c0392b\" stroke-width=\"1.8\"/><polygon points=\"148,122 155,118 155,126\" fill=\"#c0392b\"/><text x=\"160\" y=\"114\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">+ 15</text><line x1=\"256\" y1=\"122\" x2=\"237\" y2=\"122\" stroke=\"#c0392b\" stroke-width=\"1.8\"/><polygon points=\"232,122 239,118 239,126\" fill=\"#c0392b\"/><text x=\"244\" y=\"114\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">× 5</text><text x=\"160\" y=\"150\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\">3 × 5 = 15,  15 + 15 = 30,  30 ÷ 5 = 6</text></svg>"
      },
      {
        "kind": "calc",
        "prompt": "ทำแบบเดียวกันกับผลลัพธ์ 4, 5 และ 6 แล้วผลบวกของจำนวนตั้งต้นทั้งหมดเท่ากับเท่าใด",
        "choices": [
          "18",
          "22",
          "24",
          "30"
        ],
        "answer": 4,
        "hints": [
          "ผลลัพธ์ 4 ย้อนได้ 4 × 5 = 20, 20 + 15 = 35, 35 ÷ 5 = 7 ทำต่อกับ 5 และ 6",
          "จำนวนตั้งต้นคือ 6, 7, 8 และ 9 นำมาบวกกัน"
        ],
        "explain": "ผลลัพธ์ 4: 4 × 5 = 20, 20 + 15 = 35, 35 ÷ 5 = <b>7</b><br>ผลลัพธ์ 5: 5 × 5 = 25, 25 + 15 = 40, 40 ÷ 5 = <b>8</b><br>ผลลัพธ์ 6: 6 × 5 = 30, 30 + 15 = 45, 45 ÷ 5 = <b>9</b><br>จำนวนตั้งต้นคือ 6, 7, 8, 9 ผลบวก = 6 + 7 + 8 + 9 = <b>30</b><br>สังเกตว่าจำนวนตั้งต้นมากกว่าผลลัพธ์อยู่ 3 ทุกครั้ง เพราะ (n × 5 − 15) ÷ 5 = n − 3<br>18 ผิดเพราะเป็นผลบวกของผลลัพธ์ 3 + 4 + 5 + 6 ไม่ใช่ของจำนวนตั้งต้น",
        "fig": "<svg viewBox=\"0 0 320 166\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"ผลลัพธ์ 3 4 5 6 ย้อนกลับได้จำนวนตั้งต้น 6 7 8 9 ผลบวกเท่ากับ 30\"><text x=\"160\" y=\"16\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">ผลลัพธ์ + 3 = จำนวนตั้งต้น</text><text x=\"8\" y=\"49\" font-size=\"12\" text-anchor=\"start\" fill=\"#1B2540\">จำนวนตั้งต้น</text><text x=\"8\" y=\"121\" font-size=\"12\" text-anchor=\"start\" fill=\"#1B2540\">ผลลัพธ์</text><rect x=\"96\" y=\"30\" width=\"40\" height=\"30\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"116\" y=\"50\" font-size=\"15\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">6</text><rect x=\"96\" y=\"102\" width=\"40\" height=\"30\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"116\" y=\"122\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1B2540\">3</text><line x1=\"116\" y1=\"100\" x2=\"116\" y2=\"68\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><polygon points=\"116,62 112,69 120,69\" fill=\"#1B2540\"/><text x=\"127\" y=\"86\" font-size=\"11\" text-anchor=\"middle\" fill=\"#c0392b\">+3</text><rect x=\"150\" y=\"30\" width=\"40\" height=\"30\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"170\" y=\"50\" font-size=\"15\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">7</text><rect x=\"150\" y=\"102\" width=\"40\" height=\"30\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"170\" y=\"122\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1B2540\">4</text><line x1=\"170\" y1=\"100\" x2=\"170\" y2=\"68\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><polygon points=\"170,62 166,69 174,69\" fill=\"#1B2540\"/><text x=\"181\" y=\"86\" font-size=\"11\" text-anchor=\"middle\" fill=\"#c0392b\">+3</text><rect x=\"204\" y=\"30\" width=\"40\" height=\"30\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"224\" y=\"50\" font-size=\"15\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">8</text><rect x=\"204\" y=\"102\" width=\"40\" height=\"30\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"224\" y=\"122\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1B2540\">5</text><line x1=\"224\" y1=\"100\" x2=\"224\" y2=\"68\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><polygon points=\"224,62 220,69 228,69\" fill=\"#1B2540\"/><text x=\"235\" y=\"86\" font-size=\"11\" text-anchor=\"middle\" fill=\"#c0392b\">+3</text><rect x=\"258\" y=\"30\" width=\"40\" height=\"30\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"278\" y=\"50\" font-size=\"15\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">9</text><rect x=\"258\" y=\"102\" width=\"40\" height=\"30\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"278\" y=\"122\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1B2540\">6</text><line x1=\"278\" y1=\"100\" x2=\"278\" y2=\"68\" stroke=\"#1B2540\" stroke-width=\"1.6\"/><polygon points=\"278,62 274,69 282,69\" fill=\"#1B2540\"/><text x=\"289\" y=\"86\" font-size=\"11\" text-anchor=\"middle\" fill=\"#c0392b\">+3</text><text x=\"160\" y=\"156\" font-size=\"15\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">6 + 7 + 8 + 9 = 30</text></svg>"
      }
    ],
    "answer": "30",
    "recap": [
      "ผลลัพธ์ที่มากกว่า 2 แต่น้อยกว่า 7 คือ 3, 4, 5, 6",
      "ย้อนกลับ (คูณ 5 บวก 15 หาร 5) ได้จำนวนตั้งต้น 6, 7, 8, 9",
      "ผลบวก = 6 + 7 + 8 + 9 = 30"
    ],
    "trap": "บวกผลลัพธ์ 3 + 4 + 5 + 6 = 18 แล้วตอบเลย ทั้งที่โจทย์ถามผลบวกของ<b>จำนวนตั้งต้น</b> และระวังคำว่า มากกว่า กับ น้อยกว่า ที่ไม่รวมเลข 2 และ 7"
  },
  {
    "id": "tm-equation-2",
    "type": "equation",
    "level": 2,
    "title": "อายุพ่อกับต้นน้ำ",
    "src": "โจทย์ฝึกเพิ่ม",
    "q": "พ่อมีอายุ<b>มากกว่า 3 เท่าของอายุต้นน้ำอยู่ 4 ปี</b> ถ้าอายุของพ่อและต้นน้ำรวมกันได้ 48 ปี ปัจจุบันพ่ออายุกี่ปี",
    "fig": "<svg viewBox=\"0 0 320 142\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"บาร์โมเดล ต้นน้ำ 1 ช่อง พ่อเป็นแท่งยาว รวมกัน 48 ปี\"><text x=\"8\" y=\"47\" font-size=\"13\" text-anchor=\"start\" fill=\"#1B2540\">ต้นน้ำ</text><rect x=\"66\" y=\"28\" width=\"52\" height=\"28\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"92\" y=\"47\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">?</text><text x=\"8\" y=\"95\" font-size=\"13\" text-anchor=\"start\" fill=\"#1B2540\">พ่อ</text><rect x=\"66\" y=\"76\" width=\"180\" height=\"28\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"156\" y=\"95\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">?</text><line x1=\"254\" y1=\"28\" x2=\"262\" y2=\"28\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"262\" y1=\"28\" x2=\"262\" y2=\"104\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"254\" y1=\"104\" x2=\"262\" y2=\"104\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"268\" y=\"62\" font-size=\"13\" text-anchor=\"start\" fill=\"#1B2540\">รวม</text><text x=\"268\" y=\"80\" font-size=\"13\" text-anchor=\"start\" fill=\"#c0392b\" font-weight=\"bold\">48 ปี</text><text x=\"160\" y=\"130\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\">พ่ออายุกี่ปี ?</text></svg>",
    "steps": [
      {
        "kind": "ask",
        "prompt": "โจทย์ถามหาอะไร",
        "choices": [
          "อายุของต้นน้ำ",
          "อายุของพ่อ",
          "ผลรวมอายุของทั้งสองคน"
        ],
        "answer": 2,
        "hints": [
          "ดูประโยคสุดท้ายว่าถามอายุของใคร",
          "โจทย์ถามว่า ปัจจุบันพ่ออายุกี่ปี"
        ],
        "explain": "โจทย์ถาม<b>อายุของพ่อ</b><br>ผลรวมอายุ 48 ปี เป็นสิ่งที่โจทย์ให้มา ส่วนอายุของต้นน้ำเป็นผลระหว่างทาง เราจะหาก่อนแล้วนำไปคิดอายุพ่อต่อ<br>จำไว้เลยว่าข้อนี้ถามพ่อ เพราะตอนท้ายเด็กหลายคนตอบอายุต้นน้ำ"
      },
      {
        "kind": "given",
        "prompt": "ถ้าให้ต้นน้ำอายุ x ปี ประโยค <b>มากกว่า 3 เท่าของอายุต้นน้ำอยู่ 4 ปี</b> เขียนอายุพ่อได้ว่าอย่างไร",
        "choices": [
          "3 × (x + 4)",
          "x + 3 + 4",
          "3 × x + 4"
        ],
        "answer": 3,
        "hints": [
          "อ่านทีละท่อน: 3 เท่าของอายุต้นน้ำ คือเท่าไร",
          "3 เท่าของอายุต้นน้ำ คือ 3 × x แล้ว มากกว่าอยู่ 4 คือบวกเพิ่มอีก 4"
        ],
        "explain": "อ่านทีละท่อน: <b>3 เท่าของอายุต้นน้ำ</b> คือ 3 × x<br><b>มากกว่า ... อยู่ 4 ปี</b> คือบวกเพิ่มอีก 4 อายุพ่อจึงเป็น <b>3 × x + 4</b><br>3 × (x + 4) ผิดเพราะแปลว่าบวก 4 ให้ต้นน้ำก่อนแล้วค่อยคูณ 3 ส่วน x + 3 + 4 ผิดเพราะคำว่า 3 เท่า คือคูณ 3 ไม่ใช่บวก 3<br>ดูรูป: แท่งของพ่อยาวเท่ากับแท่งต้นน้ำ 3 ช่อง แล้วต่ออีกช่องเล็ก 4 ปี",
        "fig": "<svg viewBox=\"0 0 320 142\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"บาร์โมเดล ต้นน้ำ 1 ช่อง พ่อ 3 ช่องกับอีก 4 ปี รวม 48 ปี\"><text x=\"8\" y=\"47\" font-size=\"13\" text-anchor=\"start\" fill=\"#1B2540\">ต้นน้ำ</text><rect x=\"66\" y=\"28\" width=\"52\" height=\"28\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"92\" y=\"47\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">?</text><text x=\"8\" y=\"95\" font-size=\"13\" text-anchor=\"start\" fill=\"#1B2540\">พ่อ</text><rect x=\"66\" y=\"76\" width=\"52\" height=\"28\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"92\" y=\"95\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">?</text><rect x=\"118\" y=\"76\" width=\"52\" height=\"28\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"144\" y=\"95\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">?</text><rect x=\"170\" y=\"76\" width=\"52\" height=\"28\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"196\" y=\"95\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">?</text><rect x=\"222\" y=\"76\" width=\"24\" height=\"28\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"234\" y=\"95\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">4</text><text x=\"144\" y=\"70\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#1B2540\">3 เท่าของต้นน้ำ</text><text x=\"234\" y=\"70\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#1B2540\">อีก 4</text><line x1=\"254\" y1=\"28\" x2=\"262\" y2=\"28\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"262\" y1=\"28\" x2=\"262\" y2=\"104\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"254\" y1=\"104\" x2=\"262\" y2=\"104\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"268\" y=\"62\" font-size=\"13\" text-anchor=\"start\" fill=\"#1B2540\">รวม</text><text x=\"268\" y=\"80\" font-size=\"13\" text-anchor=\"start\" fill=\"#c0392b\" font-weight=\"bold\">48 ปี</text><text x=\"160\" y=\"130\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\">ช่องสีเดียวกันยาวเท่ากัน = อายุต้นน้ำ</text></svg>"
      },
      {
        "kind": "plan",
        "prompt": "อายุสองคนรวมกันได้ 48 ปี เขียนเป็นสมการได้ว่าอย่างไร",
        "choices": [
          "x + (3 × x + 4) = 48",
          "3 × x + 4 = 48",
          "x + (3 × x − 4) = 48"
        ],
        "answer": 1,
        "hints": [
          "รวมกัน คือนำอายุต้นน้ำบวกกับอายุพ่อ",
          "อายุต้นน้ำคือ x อายุพ่อคือ 3 × x + 4 บวกกันแล้วต้องได้ 48"
        ],
        "explain": "รวมกัน คือ อายุต้นน้ำ + อายุพ่อ = 48<br>แทนค่า: <b>x + (3 × x + 4) = 48</b><br>3 × x + 4 = 48 ผิดเพราะมีแต่อายุพ่อ ลืมบวกอายุต้นน้ำ ส่วนตัวเลือกที่เป็น − 4 ผิดเพราะพ่ออายุ<b>มากกว่า</b> ต้องบวก<br>ดูรูป: นับช่องสีได้ 4 ช่อง กับอีก 4 ปี รวมกันเป็น 48 ปี",
        "fig": "<svg viewBox=\"0 0 320 142\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"บาร์โมเดล 4 ช่องกับอีก 4 ปี รวมเป็น 48 ปี\"><text x=\"8\" y=\"47\" font-size=\"13\" text-anchor=\"start\" fill=\"#1B2540\">ต้นน้ำ</text><rect x=\"66\" y=\"28\" width=\"52\" height=\"28\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"92\" y=\"47\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">?</text><text x=\"8\" y=\"95\" font-size=\"13\" text-anchor=\"start\" fill=\"#1B2540\">พ่อ</text><rect x=\"66\" y=\"76\" width=\"52\" height=\"28\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"92\" y=\"95\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">?</text><rect x=\"118\" y=\"76\" width=\"52\" height=\"28\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"144\" y=\"95\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">?</text><rect x=\"170\" y=\"76\" width=\"52\" height=\"28\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"196\" y=\"95\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">?</text><rect x=\"222\" y=\"76\" width=\"24\" height=\"28\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"234\" y=\"95\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">4</text><text x=\"144\" y=\"70\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#1B2540\">3 เท่าของต้นน้ำ</text><text x=\"234\" y=\"70\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#1B2540\">อีก 4</text><line x1=\"254\" y1=\"28\" x2=\"262\" y2=\"28\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"262\" y1=\"28\" x2=\"262\" y2=\"104\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"254\" y1=\"104\" x2=\"262\" y2=\"104\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"268\" y=\"62\" font-size=\"13\" text-anchor=\"start\" fill=\"#1B2540\">รวม</text><text x=\"268\" y=\"80\" font-size=\"13\" text-anchor=\"start\" fill=\"#c0392b\" font-weight=\"bold\">48 ปี</text><text x=\"160\" y=\"130\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\">4 ช่อง กับอีก 4 ปี รวมเป็น 48 ปี</text></svg>"
      },
      {
        "kind": "calc",
        "prompt": "แก้สมการ x + (3 × x + 4) = 48 ได้ x เท่ากับเท่าใด",
        "choices": [
          "12",
          "13",
          "11"
        ],
        "answer": 3,
        "hints": [
          "รวม x กับ 3 × x ก่อน จะได้ 4 × x + 4 = 48",
          "นำ 4 ออกจากทั้งสองข้างก่อน: 4 × x = 44 แล้วค่อยหารด้วย 4"
        ],
        "explain": "x กับ 3 × x รวมกันเป็น 4 × x สมการจึงเป็น 4 × x + 4 = 48<br>ลบ 4 ออกทั้งสองข้าง: 4 × x = 48 − 4 = 44<br>หารด้วย 4 ทั้งสองข้าง: x = 44 ÷ 4 = <b>11</b> ต้นน้ำอายุ 11 ปี<br>12 ผิดเพราะนำ 48 ÷ 4 เลยโดยยังไม่ได้ลบ 4 ส่วน 13 ผิดเพราะนำ 4 ไปบวกแทนที่จะลบ (52 ÷ 4)",
        "fig": "<svg viewBox=\"0 0 320 160\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"บาร์โมเดล หนึ่งช่องเท่ากับ 11 ปี\"><text x=\"8\" y=\"47\" font-size=\"13\" text-anchor=\"start\" fill=\"#1B2540\">ต้นน้ำ</text><rect x=\"66\" y=\"28\" width=\"52\" height=\"28\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"92\" y=\"47\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">11</text><text x=\"8\" y=\"95\" font-size=\"13\" text-anchor=\"start\" fill=\"#1B2540\">พ่อ</text><rect x=\"66\" y=\"76\" width=\"52\" height=\"28\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"92\" y=\"95\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">11</text><rect x=\"118\" y=\"76\" width=\"52\" height=\"28\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"144\" y=\"95\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">11</text><rect x=\"170\" y=\"76\" width=\"52\" height=\"28\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"196\" y=\"95\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">11</text><rect x=\"222\" y=\"76\" width=\"24\" height=\"28\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"234\" y=\"95\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">4</text><text x=\"144\" y=\"70\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#1B2540\">3 เท่าของต้นน้ำ</text><text x=\"234\" y=\"70\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#1B2540\">อีก 4</text><line x1=\"254\" y1=\"28\" x2=\"262\" y2=\"28\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"262\" y1=\"28\" x2=\"262\" y2=\"104\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"254\" y1=\"104\" x2=\"262\" y2=\"104\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"268\" y=\"62\" font-size=\"13\" text-anchor=\"start\" fill=\"#1B2540\">รวม</text><text x=\"268\" y=\"80\" font-size=\"13\" text-anchor=\"start\" fill=\"#c0392b\" font-weight=\"bold\">48 ปี</text><text x=\"160\" y=\"130\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\">4 ช่อง = 48 − 4 = 44</text><text x=\"160\" y=\"150\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\">1 ช่อง = 44 ÷ 4 = 11 ปี</text></svg>"
      },
      {
        "kind": "calc",
        "prompt": "ต้นน้ำอายุ 11 ปี แล้วพ่ออายุกี่ปี",
        "choices": [
          "33",
          "37",
          "11",
          "40"
        ],
        "answer": 2,
        "hints": [
          "อายุพ่อ = 3 × x + 4 แทน x ด้วย 11",
          "3 × 11 = 33 แล้วอย่าลืมบวกอีก 4"
        ],
        "explain": "อายุพ่อ = 3 × 11 + 4 = 33 + 4 = <b>37 ปี</b><br>ตรวจ: 11 + 37 = 48 ตรงกับโจทย์ และ 37 มากกว่า 33 (3 เท่าของ 11) อยู่ 4 พอดี<br>11 คืออายุต้นน้ำ ไม่ใช่สิ่งที่โจทย์ถาม ส่วน 33 ลืมบวก 4 และ 40 มาจาก x = 12 ที่คิดผิดมาจากขั้นก่อน",
        "fig": "<svg viewBox=\"0 0 320 160\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"บาร์โมเดล ต้นน้ำ 11 ปี พ่อ 37 ปี รวม 48 ปี\"><text x=\"8\" y=\"47\" font-size=\"13\" text-anchor=\"start\" fill=\"#1B2540\">ต้นน้ำ</text><rect x=\"66\" y=\"28\" width=\"52\" height=\"28\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"92\" y=\"47\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">11</text><text x=\"8\" y=\"95\" font-size=\"13\" text-anchor=\"start\" fill=\"#1B2540\">พ่อ</text><rect x=\"66\" y=\"76\" width=\"52\" height=\"28\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"92\" y=\"95\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">11</text><rect x=\"118\" y=\"76\" width=\"52\" height=\"28\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"144\" y=\"95\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">11</text><rect x=\"170\" y=\"76\" width=\"52\" height=\"28\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"196\" y=\"95\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">11</text><rect x=\"222\" y=\"76\" width=\"24\" height=\"28\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"234\" y=\"95\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">4</text><text x=\"144\" y=\"70\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#1B2540\">3 เท่าของต้นน้ำ</text><text x=\"234\" y=\"70\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#1B2540\">อีก 4</text><line x1=\"254\" y1=\"28\" x2=\"262\" y2=\"28\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"262\" y1=\"28\" x2=\"262\" y2=\"104\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"254\" y1=\"104\" x2=\"262\" y2=\"104\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"268\" y=\"62\" font-size=\"13\" text-anchor=\"start\" fill=\"#1B2540\">รวม</text><text x=\"268\" y=\"80\" font-size=\"13\" text-anchor=\"start\" fill=\"#c0392b\" font-weight=\"bold\">48 ปี</text><text x=\"160\" y=\"130\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">พ่อ = 3 × 11 + 4 = 37 ปี</text><text x=\"160\" y=\"150\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\">ตรวจ: 11 + 37 = 48</text></svg>"
      }
    ],
    "answer": "37 ปี",
    "recap": [
      "ให้ต้นน้ำอายุ x ปี พ่ออายุ 3 × x + 4 ปี",
      "x + (3 × x + 4) = 48 ได้ 4 × x = 44 ดังนั้น x = 11",
      "พ่ออายุ 3 × 11 + 4 = 37 ปี (ตรวจ: 11 + 37 = 48)"
    ],
    "trap": "แก้สมการได้ x = 11 แล้วตอบ 11 เลย ทั้งที่ x คืออายุต้นน้ำ โจทย์ถามอายุพ่อ ต้องแทนค่ากลับอีกขั้น และอย่านำ 48 ÷ 4 ก่อนลบ 4 ออก"
  },
  {
    "id": "tm-equation-3",
    "type": "equation",
    "level": 3,
    "title": "คะแนนสอบ ถูก ผิด ไม่ตอบ",
    "src": "แนวสามเสน ชุดที่ 1 ข้อ 11",
    "ref": {
      "sid": "ss-math",
      "qid": "ss-ma-69n-11"
    },
    "q": "ข้อสอบชุดหนึ่งมี 24 ข้อ ตอบถูกได้ข้อละ 3 คะแนน ตอบผิดถูกหักข้อละ 1 คะแนน และข้อที่ไม่ตอบได้ข้อละ 1 คะแนน ถ้าน้ำฝนไม่ตอบ 4 ข้อ และได้คะแนนรวม 40 คะแนน น้ำฝนตอบผิดกี่ข้อ",
    "fig": "<svg viewBox=\"0 0 320 124\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แถบข้อสอบ 24 ข้อ ตอบ 20 ข้อ ไม่ตอบ 4 ข้อ คะแนนรวม 40\"><rect x=\"16\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"28\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"40\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"52\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"64\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"76\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"88\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"100\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"112\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"124\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"136\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"148\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"160\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"172\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"184\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"196\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"208\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"220\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"232\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"244\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"256\" y=\"40\" width=\"12\" height=\"22\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"268\" y=\"40\" width=\"12\" height=\"22\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"280\" y=\"40\" width=\"12\" height=\"22\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"292\" y=\"40\" width=\"12\" height=\"22\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"256\" y1=\"34\" x2=\"256\" y2=\"68\" stroke=\"#1B2540\" stroke-width=\"2.5\"/><text x=\"136\" y=\"30\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\">ข้อที่ตอบ 20 ข้อ (ถูก ? ผิด ?)</text><text x=\"280\" y=\"30\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">ไม่ตอบ 4</text><text x=\"160\" y=\"92\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">คะแนนรวม 40 คะแนน</text><text x=\"160\" y=\"114\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">ถูก +3 · ผิด −1 · ไม่ตอบ +1</text></svg>",
    "steps": [
      {
        "kind": "ask",
        "prompt": "โจทย์ถามหาอะไร",
        "choices": [
          "จำนวนข้อที่น้ำฝนตอบถูก",
          "จำนวนข้อที่น้ำฝนไม่ตอบ",
          "จำนวนข้อที่น้ำฝนตอบผิด"
        ],
        "answer": 3,
        "hints": [
          "ดูประโยคสุดท้ายของโจทย์",
          "โจทย์ถามว่า น้ำฝนตอบผิดกี่ข้อ"
        ],
        "explain": "โจทย์ถาม<b>จำนวนข้อที่ตอบผิด</b><br>จำนวนข้อที่ไม่ตอบ (4 ข้อ) โจทย์บอกมาแล้ว ส่วนจำนวนข้อที่ตอบถูกเป็นผลระหว่างทาง<br>ข้อนี้ดูยาว แต่มีข้อสอบแค่ 3 แบบ: ถูก (+3) ผิด (−1) ไม่ตอบ (+1) ค่อย ๆ แยกทีละแบบ"
      },
      {
        "kind": "given",
        "prompt": "น้ำฝนไม่ตอบ 4 ข้อ ได้ข้อละ 1 คะแนน ดังนั้นอีก 20 ข้อที่น้ำฝนตอบ ต้องได้คะแนนรวมกี่คะแนน",
        "choices": [
          "36",
          "40",
          "44"
        ],
        "answer": 1,
        "hints": [
          "ข้อที่ไม่ตอบ 4 ข้อ ได้ไปแล้วกี่คะแนน",
          "ไม่ตอบได้ 4 × 1 = 4 คะแนน นำไปหักออกจากคะแนนรวม 40"
        ],
        "explain": "ข้อที่ไม่ตอบ 4 ข้อ ได้ 4 × 1 = 4 คะแนน เป็นคะแนนที่รู้แน่นอนแล้ว<br>คะแนนรวม 40 จึงมาจากข้อที่ตอบ 40 − 4 = <b>36 คะแนน</b><br>และข้อที่ตอบมี 24 − 4 = 20 ข้อ<br>การแยกส่วนที่รู้แน่นอนออกไปก่อน ทำให้เหลือแค่ 2 แบบให้คิด คือ ถูก กับ ผิด<br>44 ผิดเพราะนำ 4 ไปบวกแทนที่จะหักออก",
        "fig": "<svg viewBox=\"0 0 320 124\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แถบข้อสอบ ข้อที่ไม่ตอบ 4 ข้อได้ 4 คะแนน ข้อที่ตอบ 20 ข้อต้องได้ 36 คะแนน\"><rect x=\"16\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"28\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"40\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"52\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"64\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"76\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"88\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"100\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"112\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"124\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"136\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"148\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"160\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"172\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"184\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"196\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"208\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"220\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"232\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"244\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"256\" y=\"40\" width=\"12\" height=\"22\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"268\" y=\"40\" width=\"12\" height=\"22\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"280\" y=\"40\" width=\"12\" height=\"22\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"292\" y=\"40\" width=\"12\" height=\"22\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"256\" y1=\"34\" x2=\"256\" y2=\"68\" stroke=\"#1B2540\" stroke-width=\"2.5\"/><text x=\"136\" y=\"30\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\">ข้อที่ตอบ 20 ข้อ (ถูก ? ผิด ?)</text><text x=\"280\" y=\"30\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">ไม่ตอบ 4</text><text x=\"136\" y=\"82\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">20 ข้อนี้ต้องได้ 36 คะแนน</text><text x=\"280\" y=\"82\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\">4 คะแนน</text><text x=\"160\" y=\"114\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">40 − 4 = 36</text></svg>"
      },
      {
        "kind": "plan",
        "prompt": "ให้น้ำฝนตอบผิด w ข้อ จากข้อที่ตอบ 20 ข้อ สมการใดถูกต้อง",
        "choices": [
          "3 × (20 − w) + w = 36",
          "3 × (20 − w) − w = 36",
          "3 × (24 − w) − w = 40"
        ],
        "answer": 2,
        "hints": [
          "ตอบ 20 ข้อ ผิด w ข้อ แปลว่าถูกกี่ข้อ",
          "ถูก 20 − w ข้อ ได้ข้อละ 3 คะแนน ส่วนข้อที่ผิดถูกหักข้อละ 1 จึงต้องลบ w"
        ],
        "explain": "ตอบ 20 ข้อ ผิด w ข้อ จึงถูก <b>20 − w</b> ข้อ<br>คะแนนจากข้อถูก = 3 × (20 − w) และข้อผิดถูก<b>หัก</b> w คะแนน จึงต้องลบ<br>สมการคือ <b>3 × (20 − w) − w = 36</b><br>ตัวเลือกที่เป็น + w ผิดเพราะตอบผิดไม่ได้คะแนนเพิ่ม ส่วนตัวเลือกที่ใช้ 24 − w ผิดเพราะนับข้อที่ไม่ตอบเป็นข้อถูกไปด้วย",
        "fig": "<svg viewBox=\"0 0 320 136\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แถบข้อสอบ ถ้าถูกหมด 20 ข้อได้ 60 คะแนน ผิด 1 ข้อหายไป 4 คะแนน\"><rect x=\"16\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"28\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"40\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"52\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"64\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"76\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"88\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"100\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"112\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"124\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"136\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"148\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"160\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"172\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"184\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"196\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"208\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"220\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"232\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"244\" y=\"40\" width=\"12\" height=\"22\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"256\" y=\"40\" width=\"12\" height=\"22\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"268\" y=\"40\" width=\"12\" height=\"22\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"280\" y=\"40\" width=\"12\" height=\"22\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"292\" y=\"40\" width=\"12\" height=\"22\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"256\" y1=\"34\" x2=\"256\" y2=\"68\" stroke=\"#1B2540\" stroke-width=\"2.5\"/><text x=\"136\" y=\"30\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\">ข้อที่ตอบ 20 ข้อ (ถูก ? ผิด ?)</text><text x=\"280\" y=\"30\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">ไม่ตอบ 4</text><text x=\"136\" y=\"82\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">20 ข้อนี้ต้องได้ 36 คะแนน</text><text x=\"280\" y=\"82\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\">4 คะแนน</text><text x=\"160\" y=\"108\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">ถ้าถูกหมด 20 ข้อ ได้ 20 × 3 = 60 คะแนน</text><text x=\"160\" y=\"126\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\">ผิด 1 ข้อ คะแนนหายไป 3 + 1 = 4 คะแนน</text></svg>"
      },
      {
        "kind": "calc",
        "prompt": "แก้สมการ 3 × (20 − w) − w = 36 น้ำฝนตอบผิดกี่ข้อ",
        "choices": [
          "3",
          "4",
          "5",
          "6"
        ],
        "answer": 4,
        "hints": [
          "คูณกระจาย: 3 × 20 = 60 และ 3 × w จึงได้ 60 − 3 × w − w = 36",
          "60 − 4 × w = 36 แปลว่า 4 × w = 60 − 36 = 24"
        ],
        "explain": "คูณกระจาย: 60 − 3 × w − w = 36 จึงได้ 60 − 4 × w = 36<br>4 × w = 60 − 36 = 24 ดังนั้น w = 24 ÷ 4 = <b>6 ข้อ</b><br>คิดแบบเห็นภาพ: ถ้าถูกหมด 20 ข้อ จะได้ 60 คะแนน แต่ได้จริง 36 หายไป 24 คะแนน ผิด 1 ข้อคะแนนหาย 4 (ไม่ได้ 3 และถูกหักอีก 1) จึงผิด 24 ÷ 4 = 6 ข้อ<br>ตรวจ: ถูก 14 ข้อได้ 42 ผิด 6 ข้อหัก 6 ไม่ตอบ 4 ข้อได้ 4 รวม 42 − 6 + 4 = 40 ตรงกับโจทย์<br>5 ผิดเพราะลืมหักคะแนนของข้อที่ไม่ตอบออกก่อน",
        "fig": "<svg viewBox=\"0 0 320 124\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แถบข้อสอบ ถูก 14 ข้อ ผิด 6 ข้อ ไม่ตอบ 4 ข้อ รวม 40 คะแนน\"><rect x=\"16\" y=\"40\" width=\"12\" height=\"22\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"28\" y=\"40\" width=\"12\" height=\"22\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"40\" y=\"40\" width=\"12\" height=\"22\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"52\" y=\"40\" width=\"12\" height=\"22\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"64\" y=\"40\" width=\"12\" height=\"22\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"76\" y=\"40\" width=\"12\" height=\"22\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"88\" y=\"40\" width=\"12\" height=\"22\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"100\" y=\"40\" width=\"12\" height=\"22\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"112\" y=\"40\" width=\"12\" height=\"22\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"124\" y=\"40\" width=\"12\" height=\"22\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"136\" y=\"40\" width=\"12\" height=\"22\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"148\" y=\"40\" width=\"12\" height=\"22\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"160\" y=\"40\" width=\"12\" height=\"22\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"172\" y=\"40\" width=\"12\" height=\"22\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"184\" y=\"40\" width=\"12\" height=\"22\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"196\" y=\"40\" width=\"12\" height=\"22\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"208\" y=\"40\" width=\"12\" height=\"22\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"220\" y=\"40\" width=\"12\" height=\"22\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"232\" y=\"40\" width=\"12\" height=\"22\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"244\" y=\"40\" width=\"12\" height=\"22\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"256\" y=\"40\" width=\"12\" height=\"22\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"268\" y=\"40\" width=\"12\" height=\"22\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"280\" y=\"40\" width=\"12\" height=\"22\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"292\" y=\"40\" width=\"12\" height=\"22\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"256\" y1=\"34\" x2=\"256\" y2=\"68\" stroke=\"#1B2540\" stroke-width=\"2.5\"/><text x=\"100\" y=\"30\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">ถูก 14 ข้อ</text><text x=\"220\" y=\"30\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">ผิด 6 ข้อ</text><text x=\"282\" y=\"30\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#1B2540\">ไม่ตอบ 4</text><text x=\"100\" y=\"82\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">+42</text><text x=\"220\" y=\"82\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">−6</text><text x=\"280\" y=\"82\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">+4</text><text x=\"160\" y=\"114\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">42 − 6 + 4 = 40 คะแนน</text></svg>"
      }
    ],
    "answer": "6 ข้อ",
    "recap": [
      "ไม่ตอบ 4 ข้อได้ 4 คะแนน เหลือ 20 ข้อที่ตอบ ต้องได้ 40 − 4 = 36 คะแนน",
      "ให้ผิด w ข้อ: 3 × (20 − w) − w = 36 ได้ 60 − 4 × w = 36",
      "4 × w = 24 ดังนั้น w = 6 ข้อ (ตรวจ: 42 − 6 + 4 = 40)"
    ],
    "trap": "ลืมว่าข้อที่ไม่ตอบก็ได้คะแนน (ข้อละ 1) และลืมว่าตอบผิด 1 ข้อ คะแนนหายไปถึง 4 คะแนนเมื่อเทียบกับตอบถูก ไม่ใช่แค่ 1 หรือ 3"
  },
  {
    "id": "tm-pattern-1",
    "type": "pattern",
    "level": 1,
    "title": "แบบรูปในสามช่อง",
    "src": "แนวบดินทร ชุดที่ 1 ข้อ 17",
    "ref": {
      "sid": "bd-math",
      "qid": "bd-ma-70n-17"
    },
    "q": "แต่ละรูปมี 3 ช่อง คือ ช่องบน ช่องล่างซ้าย และช่องล่างขวา ตัวเลขในช่องเป็นไปตามแบบรูปเดียวกันทุกรูป (ดูรูปด้านล่าง เรียงเป็น ช่องบน ช่องล่างซ้าย ช่องล่างขวา) ค่าของ a + b + c เท่ากับเท่าใด",
    "fig": "<svg viewBox=\"0 0 320 122\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูป 3 ช่อง 4 รูป ช่องบน ล่างซ้าย ล่างขวา ตามลำดับ รูปที่ 1: 2 5 10 รูปที่ 2: 4 7 c รูปที่ 3: 6 b 54 รูปที่ 4: a 11 88\"><rect x=\"28\" y=\"12\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"43\" y=\"30\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">2</text><rect x=\"11\" y=\"46\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"26\" y=\"64\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">5</text><rect x=\"45\" y=\"46\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"60\" y=\"64\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">10</text><text x=\"43\" y=\"90\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 1</text><rect x=\"106\" y=\"12\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"121\" y=\"30\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">4</text><rect x=\"89\" y=\"46\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"104\" y=\"64\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">7</text><rect x=\"123\" y=\"46\" width=\"30\" height=\"26\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"138\" y=\"64\" font-size=\"15\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\" font-style=\"italic\">c</text><text x=\"121\" y=\"90\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 2</text><rect x=\"184\" y=\"12\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"199\" y=\"30\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">6</text><rect x=\"167\" y=\"46\" width=\"30\" height=\"26\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"182\" y=\"64\" font-size=\"15\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\" font-style=\"italic\">b</text><rect x=\"201\" y=\"46\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"216\" y=\"64\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">54</text><text x=\"199\" y=\"90\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 3</text><rect x=\"262\" y=\"12\" width=\"30\" height=\"26\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"277\" y=\"30\" font-size=\"15\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\" font-style=\"italic\">a</text><rect x=\"245\" y=\"46\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"260\" y=\"64\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">11</text><rect x=\"279\" y=\"46\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"294\" y=\"64\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">88</text><text x=\"277\" y=\"90\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 4</text><text x=\"160\" y=\"112\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">บนสุด = ช่องบน · ซ้าย = ล่างซ้าย · ขวา = ล่างขวา</text></svg>",
    "steps": [
      {
        "kind": "ask",
        "prompt": "โจทย์ถามหาอะไร",
        "choices": [
          "ค่าของ a เพียงตัวเดียว",
          "ค่าของ a + b + c",
          "ตัวเลขในรูปที่ 5"
        ],
        "answer": 2,
        "hints": [
          "ดูท้ายโจทย์ มีตัวอักษรกี่ตัว",
          "ต้องหา a, b และ c ให้ครบ แล้วนำมาบวกกัน"
        ],
        "explain": "โจทย์ถาม <b>a + b + c</b> เราต้องหาให้ครบทั้ง 3 ตัว แล้วบวกกัน<br>ไม่ต้องตกใจที่มีตัวอักษร 3 ตัว เพราะแต่ละตัวอยู่คนละรูป คนละช่อง เราจะค่อย ๆ หาทีละตัว<br>เริ่มจากตัวที่ง่ายที่สุดก่อนเสมอ"
      },
      {
        "kind": "given",
        "prompt": "ดูเฉพาะ<b>ช่องบน</b>ของรูปที่ 1 ถึง 4 คือ 2, 4, 6, <i>a</i> ค่าของ a คือเท่าใด",
        "choices": [
          "7",
          "10",
          "8"
        ],
        "answer": 3,
        "hints": [
          "จาก 2 ไป 4 และจาก 4 ไป 6 เพิ่มขึ้นทีละเท่าไร",
          "เพิ่มทีละ 2 ดังนั้นตัวถัดจาก 6 คือ 6 + 2"
        ],
        "explain": "ช่องบน: 2, 4, 6 เพิ่มขึ้นทีละ 2 ทุกครั้ง<br>ตัวถัดไปจึงเป็น 6 + 2 = 8 ดังนั้น <b>a = 8</b><br>ตรวจกับช่องอื่นของรูปที่ 4 ได้ด้วย เดี๋ยวขั้นถัดไปจะเห็นว่า 8 เข้ากับ 11 และ 88 พอดี",
        "fig": "<svg viewBox=\"0 0 320 122\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูป 3 ช่อง 4 รูป ช่องบน ล่างซ้าย ล่างขวา ตามลำดับ รูปที่ 1: 2 5 10 รูปที่ 2: 4 7 c รูปที่ 3: 6 b 54 รูปที่ 4: a 11 88 โดย a เท่ากับ 8\"><rect x=\"28\" y=\"12\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"43\" y=\"30\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">2</text><rect x=\"11\" y=\"46\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"26\" y=\"64\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">5</text><rect x=\"45\" y=\"46\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"60\" y=\"64\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">10</text><text x=\"43\" y=\"90\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 1</text><rect x=\"106\" y=\"12\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"121\" y=\"30\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">4</text><rect x=\"89\" y=\"46\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"104\" y=\"64\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">7</text><rect x=\"123\" y=\"46\" width=\"30\" height=\"26\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"138\" y=\"64\" font-size=\"15\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\" font-style=\"italic\">c</text><text x=\"121\" y=\"90\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 2</text><rect x=\"184\" y=\"12\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"199\" y=\"30\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">6</text><rect x=\"167\" y=\"46\" width=\"30\" height=\"26\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"182\" y=\"64\" font-size=\"15\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\" font-style=\"italic\">b</text><rect x=\"201\" y=\"46\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"216\" y=\"64\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">54</text><text x=\"199\" y=\"90\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 3</text><rect x=\"262\" y=\"12\" width=\"30\" height=\"26\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"277\" y=\"30\" font-size=\"14\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">8</text><rect x=\"245\" y=\"46\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"260\" y=\"64\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">11</text><rect x=\"279\" y=\"46\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"294\" y=\"64\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">88</text><text x=\"277\" y=\"90\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 4</text><text x=\"160\" y=\"112\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\">ช่องบน เพิ่มทีละ 2: 2, 4, 6, 8</text></svg>"
      },
      {
        "kind": "plan",
        "prompt": "ดูรูปที่ 1 และรูปที่ 2 ช่อง<b>ล่างซ้าย</b>ได้มาจากช่องบนอย่างไร",
        "choices": [
          "ช่องบน + 3",
          "ช่องบน × 2 + 1",
          "ช่องบน × 3 − 1"
        ],
        "answer": 1,
        "hints": [
          "รูปที่ 1 ช่องบน 2 ล่างซ้าย 5 ทั้งสามตัวเลือกใช้ได้หมด ต้องลองกับรูปที่ 2 ด้วย",
          "รูปที่ 2 ช่องบน 4 ล่างซ้าย 7 กติกาไหนเปลี่ยน 4 เป็น 7 ได้"
        ],
        "explain": "รูปที่ 1: ช่องบน 2 ล่างซ้าย 5 ทั้งสามกติกาให้ 5 ได้หมด (2 + 3, 2 × 2 + 1, 2 × 3 − 1) จึงยังตัดสินไม่ได้<br>ต้องตรวจกับรูปที่ 2: ช่องบน 4 ล่างซ้าย 7 มีแต่ <b>ช่องบน + 3</b> ที่ได้ 7 (อีกสองกติกาได้ 9 และ 11)<br>ตรวจรูปที่ 4 อีกรูป: 8 + 3 = 11 ถูกต้อง<br>ดังนั้นรูปที่ 3: <b>b = 6 + 3 = 9</b><br>นี่คือเหตุผลที่ต้องตรวจกติกากับรูปมากกว่า 1 รูปเสมอ",
        "fig": "<svg viewBox=\"0 0 320 122\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูป 3 ช่อง 4 รูป ช่องบน ล่างซ้าย ล่างขวา ตามลำดับ รูปที่ 1: 2 5 10 รูปที่ 2: 4 7 c รูปที่ 3: 6 b 54 รูปที่ 4: a 11 88 โดย a เท่ากับ 8 และ b เท่ากับ 9\"><rect x=\"28\" y=\"12\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"43\" y=\"30\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">2</text><rect x=\"11\" y=\"46\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"26\" y=\"64\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">5</text><rect x=\"45\" y=\"46\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"60\" y=\"64\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">10</text><text x=\"43\" y=\"90\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 1</text><rect x=\"106\" y=\"12\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"121\" y=\"30\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">4</text><rect x=\"89\" y=\"46\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"104\" y=\"64\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">7</text><rect x=\"123\" y=\"46\" width=\"30\" height=\"26\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"138\" y=\"64\" font-size=\"15\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\" font-style=\"italic\">c</text><text x=\"121\" y=\"90\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 2</text><rect x=\"184\" y=\"12\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"199\" y=\"30\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">6</text><rect x=\"167\" y=\"46\" width=\"30\" height=\"26\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"182\" y=\"64\" font-size=\"14\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">9</text><rect x=\"201\" y=\"46\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"216\" y=\"64\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">54</text><text x=\"199\" y=\"90\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 3</text><rect x=\"262\" y=\"12\" width=\"30\" height=\"26\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"277\" y=\"30\" font-size=\"14\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">8</text><rect x=\"245\" y=\"46\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"260\" y=\"64\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">11</text><rect x=\"279\" y=\"46\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"294\" y=\"64\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">88</text><text x=\"277\" y=\"90\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 4</text><text x=\"160\" y=\"112\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\">ล่างซ้าย = ช่องบน + 3</text></svg>"
      },
      {
        "kind": "plan",
        "prompt": "ช่อง<b>ล่างขวา</b>ได้มาจากอีกสองช่องอย่างไร (ลองกับรูปที่ 1 แล้วตรวจกับรูปที่ 4)",
        "choices": [
          "ช่องล่างซ้าย × 2",
          "ช่องบน + ช่องล่างซ้าย + 3",
          "ช่องบน × ช่องล่างซ้าย"
        ],
        "answer": 3,
        "hints": [
          "รูปที่ 1 คือ 2, 5 แล้วได้ 10 ทุกตัวเลือกใช้ได้ ลองรูปที่ 4 ซึ่งคือ 8, 11 แล้วได้ 88",
          "88 เป็นเลขที่ใหญ่มาก การบวกหรือคูณ 2 ไปไม่ถึง ลองนำ 8 × 11"
        ],
        "explain": "รูปที่ 1: 2 กับ 5 ได้ 10 ทั้งสามกติกาใช้ได้ (5 × 2, 2 + 5 + 3, 2 × 5)<br>ตรวจรูปที่ 4: ช่องบน 8 ล่างซ้าย 11 ล่างขวา 88 มีแต่ <b>ช่องบน × ช่องล่างซ้าย</b> ที่ได้ 8 × 11 = 88 (อีกสองกติกาได้ 22)<br>ตรวจรูปที่ 3 อีกรูป: 6 × 9 = 54 ถูกต้อง<br>ดังนั้นรูปที่ 2: <b>c = 4 × 7 = 28</b>",
        "fig": "<svg viewBox=\"0 0 320 122\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูป 3 ช่อง 4 รูป ช่องบน ล่างซ้าย ล่างขวา ตามลำดับ รูปที่ 1: 2 5 10 รูปที่ 2: 4 7 c รูปที่ 3: 6 b 54 รูปที่ 4: a 11 88 โดย a เท่ากับ 8 b เท่ากับ 9 และ c เท่ากับ 28\"><rect x=\"28\" y=\"12\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"43\" y=\"30\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">2</text><rect x=\"11\" y=\"46\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"26\" y=\"64\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">5</text><rect x=\"45\" y=\"46\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"60\" y=\"64\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">10</text><text x=\"43\" y=\"90\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 1</text><rect x=\"106\" y=\"12\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"121\" y=\"30\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">4</text><rect x=\"89\" y=\"46\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"104\" y=\"64\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">7</text><rect x=\"123\" y=\"46\" width=\"30\" height=\"26\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"138\" y=\"64\" font-size=\"14\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">28</text><text x=\"121\" y=\"90\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 2</text><rect x=\"184\" y=\"12\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"199\" y=\"30\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">6</text><rect x=\"167\" y=\"46\" width=\"30\" height=\"26\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"182\" y=\"64\" font-size=\"14\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">9</text><rect x=\"201\" y=\"46\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"216\" y=\"64\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">54</text><text x=\"199\" y=\"90\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 3</text><rect x=\"262\" y=\"12\" width=\"30\" height=\"26\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"277\" y=\"30\" font-size=\"14\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">8</text><rect x=\"245\" y=\"46\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"260\" y=\"64\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">11</text><rect x=\"279\" y=\"46\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"294\" y=\"64\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">88</text><text x=\"277\" y=\"90\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 4</text><text x=\"160\" y=\"112\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\">ล่างขวา = ช่องบน × ล่างซ้าย</text></svg>"
      },
      {
        "kind": "calc",
        "prompt": "รู้ครบทั้งสามตัวแล้ว ค่าของ a + b + c เท่ากับเท่าใด",
        "choices": [
          "39",
          "43",
          "45",
          "49"
        ],
        "answer": 3,
        "hints": [
          "ทบทวน: a อยู่ช่องบนของรูปที่ 4, b อยู่ล่างซ้ายของรูปที่ 3, c อยู่ล่างขวาของรูปที่ 2",
          "a = 8, b = 9, c = 28 นำมาบวกกัน"
        ],
        "explain": "a = 8 (ช่องบนเพิ่มทีละ 2)<br>b = 9 (ล่างซ้าย = ช่องบน + 3)<br>c = 28 (ล่างขวา = ช่องบน × ล่างซ้าย)<br>a + b + c = 8 + 9 + 28 = <b>45</b>",
        "fig": "<svg viewBox=\"0 0 320 122\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูป 3 ช่อง 4 รูป ช่องบน ล่างซ้าย ล่างขวา ตามลำดับ รูปที่ 1: 2 5 10 รูปที่ 2: 4 7 c รูปที่ 3: 6 b 54 รูปที่ 4: a 11 88 โดย a เท่ากับ 8 b เท่ากับ 9 c เท่ากับ 28 ผลบวกเท่ากับ 45\"><rect x=\"28\" y=\"12\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"43\" y=\"30\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">2</text><rect x=\"11\" y=\"46\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"26\" y=\"64\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">5</text><rect x=\"45\" y=\"46\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"60\" y=\"64\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">10</text><text x=\"43\" y=\"90\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 1</text><rect x=\"106\" y=\"12\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"121\" y=\"30\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">4</text><rect x=\"89\" y=\"46\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"104\" y=\"64\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">7</text><rect x=\"123\" y=\"46\" width=\"30\" height=\"26\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"138\" y=\"64\" font-size=\"14\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">28</text><text x=\"121\" y=\"90\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 2</text><rect x=\"184\" y=\"12\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"199\" y=\"30\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">6</text><rect x=\"167\" y=\"46\" width=\"30\" height=\"26\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"182\" y=\"64\" font-size=\"14\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">9</text><rect x=\"201\" y=\"46\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"216\" y=\"64\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">54</text><text x=\"199\" y=\"90\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 3</text><rect x=\"262\" y=\"12\" width=\"30\" height=\"26\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"277\" y=\"30\" font-size=\"14\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">8</text><rect x=\"245\" y=\"46\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"260\" y=\"64\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">11</text><rect x=\"279\" y=\"46\" width=\"30\" height=\"26\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"294\" y=\"64\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1B2540\">88</text><text x=\"277\" y=\"90\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 4</text><text x=\"160\" y=\"112\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">a + b + c = 8 + 9 + 28 = 45</text></svg>"
      }
    ],
    "answer": "45",
    "recap": [
      "ช่องบนเพิ่มทีละ 2 ได้ a = 8",
      "ล่างซ้าย = ช่องบน + 3 ได้ b = 6 + 3 = 9",
      "ล่างขวา = ช่องบน × ล่างซ้าย ได้ c = 4 × 7 = 28",
      "a + b + c = 8 + 9 + 28 = 45"
    ],
    "trap": "เจอกติกาที่ใช้ได้กับรูปที่ 1 แล้วรีบใช้เลย เช่น ล่างขวา = ล่างซ้าย × 2 ซึ่งจะได้ c = 14 ต้องตรวจกติกากับรูปอื่นที่มีตัวเลขครบก่อนทุกครั้ง"
  },
  {
    "id": "tm-pattern-2",
    "type": "pattern",
    "level": 2,
    "title": "ไม้ขีดไฟต่อเป็นแถว",
    "src": "โจทย์ฝึกเพิ่ม",
    "q": "นำไม้ขีดไฟมาเรียงเป็นรูปสี่เหลี่ยมจัตุรัสต่อกันเป็นแถว ดังรูป รูปที่ 1 มี 1 ช่อง รูปที่ 2 มี 2 ช่อง รูปที่ 3 มี 3 ช่อง ถ้าเรียงต่อไปแบบนี้เรื่อย ๆ รูปที่ 12 ต้องใช้ไม้ขีดไฟกี่ก้าน",
    "fig": "<svg viewBox=\"0 0 320 140\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"ไม้ขีดไฟเรียงเป็นสี่เหลี่ยมจัตุรัสต่อกัน รูปที่ 1 มี 1 ช่อง รูปที่ 2 มี 2 ช่อง รูปที่ 3 มี 3 ช่อง\"><line x1=\"22\" y1=\"37\" x2=\"22\" y2=\"59\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"25\" y1=\"34\" x2=\"47\" y2=\"34\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"25\" y1=\"62\" x2=\"47\" y2=\"62\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"37\" x2=\"50\" y2=\"59\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><text x=\"36\" y=\"84\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 1</text><text x=\"36\" y=\"104\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\">? ก้าน</text><line x1=\"92\" y1=\"37\" x2=\"92\" y2=\"59\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"95\" y1=\"34\" x2=\"117\" y2=\"34\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"95\" y1=\"62\" x2=\"117\" y2=\"62\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"120\" y1=\"37\" x2=\"120\" y2=\"59\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"123\" y1=\"34\" x2=\"145\" y2=\"34\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"123\" y1=\"62\" x2=\"145\" y2=\"62\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"148\" y1=\"37\" x2=\"148\" y2=\"59\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><text x=\"120\" y=\"84\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 2</text><text x=\"120\" y=\"104\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\">? ก้าน</text><line x1=\"190\" y1=\"37\" x2=\"190\" y2=\"59\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"193\" y1=\"34\" x2=\"215\" y2=\"34\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"193\" y1=\"62\" x2=\"215\" y2=\"62\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"218\" y1=\"37\" x2=\"218\" y2=\"59\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"221\" y1=\"34\" x2=\"243\" y2=\"34\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"221\" y1=\"62\" x2=\"243\" y2=\"62\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"246\" y1=\"37\" x2=\"246\" y2=\"59\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"249\" y1=\"34\" x2=\"271\" y2=\"34\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"249\" y1=\"62\" x2=\"271\" y2=\"62\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"274\" y1=\"37\" x2=\"274\" y2=\"59\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><text x=\"232\" y=\"84\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 3</text><text x=\"232\" y=\"104\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\">? ก้าน</text><text x=\"160\" y=\"130\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\">รูปที่ 12 ใช้กี่ก้าน ?</text></svg>",
    "steps": [
      {
        "kind": "ask",
        "prompt": "โจทย์ถามหาอะไร",
        "choices": [
          "จำนวนช่องในรูปที่ 12",
          "จำนวนไม้ขีดไฟที่ใช้ในรูปที่ 12",
          "จำนวนไม้ขีดไฟที่ใช้รวมกันทุกรูป"
        ],
        "answer": 2,
        "hints": [
          "ดูท้ายโจทย์ว่าถามถึงรูปที่เท่าใด และนับอะไร",
          "ถามจำนวนไม้ขีดไฟ (ก้าน) ของรูปที่ 12 รูปเดียว"
        ],
        "explain": "โจทย์ถาม<b>จำนวนไม้ขีดไฟของรูปที่ 12</b> รูปเดียว ไม่ใช่รวมทุกรูป<br>จำนวนช่องของรูปที่ 12 รู้อยู่แล้วว่าคือ 12 ช่อง แต่จำนวนไม้ไม่ใช่ 12<br>เราคงไม่วาดถึงรูปที่ 12 จึงต้องหากติกาจากรูปแรก ๆ"
      },
      {
        "kind": "given",
        "prompt": "นับไม้ขีดไฟในรูปที่ 1, 2 และ 3 ได้กี่ก้านตามลำดับ",
        "choices": [
          "4, 8, 12",
          "4, 7, 10",
          "4, 6, 8"
        ],
        "answer": 2,
        "hints": [
          "นับจากรูปจริง ๆ ทีละก้าน ระวังไม้ที่อยู่ตรงกลางระหว่างสองช่อง นับได้ครั้งเดียว",
          "รูปที่ 2 มีไม้แนวตั้ง 3 ก้าน แนวนอนบน 2 ก้าน แนวนอนล่าง 2 ก้าน"
        ],
        "explain": "รูปที่ 1: 4 ก้าน<br>รูปที่ 2: แนวตั้ง 3 + แนวนอน 4 = 7 ก้าน<br>รูปที่ 3: แนวตั้ง 4 + แนวนอน 6 = 10 ก้าน<br>ได้ <b>4, 7, 10</b> เพิ่มทีละ 3<br>4, 8, 12 ผิดเพราะคิดว่าทุกช่องใช้ 4 ก้าน แต่ช่องที่ติดกัน<b>ใช้ไม้ร่วมกัน 1 ก้าน</b> ต่อเพิ่ม 1 ช่องจึงใช้เพิ่มแค่ 3 ก้าน (ไม้สีแดงในรูป)",
        "fig": "<svg viewBox=\"0 0 320 140\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูปที่ 1 ใช้ 4 ก้าน รูปที่ 2 ใช้ 7 ก้าน รูปที่ 3 ใช้ 10 ก้าน เพิ่มทีละ 3\"><line x1=\"22\" y1=\"37\" x2=\"22\" y2=\"59\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"25\" y1=\"34\" x2=\"47\" y2=\"34\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"25\" y1=\"62\" x2=\"47\" y2=\"62\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"37\" x2=\"50\" y2=\"59\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><text x=\"36\" y=\"84\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 1</text><text x=\"36\" y=\"104\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">4 ก้าน</text><line x1=\"92\" y1=\"37\" x2=\"92\" y2=\"59\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"95\" y1=\"34\" x2=\"117\" y2=\"34\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"95\" y1=\"62\" x2=\"117\" y2=\"62\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"120\" y1=\"37\" x2=\"120\" y2=\"59\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"123\" y1=\"34\" x2=\"145\" y2=\"34\" stroke=\"#c0392b\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"123\" y1=\"62\" x2=\"145\" y2=\"62\" stroke=\"#c0392b\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"148\" y1=\"37\" x2=\"148\" y2=\"59\" stroke=\"#c0392b\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><text x=\"120\" y=\"84\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 2</text><text x=\"120\" y=\"104\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">7 ก้าน</text><line x1=\"190\" y1=\"37\" x2=\"190\" y2=\"59\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"193\" y1=\"34\" x2=\"215\" y2=\"34\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"193\" y1=\"62\" x2=\"215\" y2=\"62\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"218\" y1=\"37\" x2=\"218\" y2=\"59\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"221\" y1=\"34\" x2=\"243\" y2=\"34\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"221\" y1=\"62\" x2=\"243\" y2=\"62\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"246\" y1=\"37\" x2=\"246\" y2=\"59\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"249\" y1=\"34\" x2=\"271\" y2=\"34\" stroke=\"#c0392b\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"249\" y1=\"62\" x2=\"271\" y2=\"62\" stroke=\"#c0392b\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"274\" y1=\"37\" x2=\"274\" y2=\"59\" stroke=\"#c0392b\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><text x=\"232\" y=\"84\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 3</text><text x=\"232\" y=\"104\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">10 ก้าน</text><line x1=\"62\" y1=\"100\" x2=\"87\" y2=\"100\" stroke=\"#c0392b\" stroke-width=\"1.8\"/><polygon points=\"92,100 85,96 85,104\" fill=\"#c0392b\"/><text x=\"77\" y=\"94\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#c0392b\">+3</text><line x1=\"148\" y1=\"100\" x2=\"195\" y2=\"100\" stroke=\"#c0392b\" stroke-width=\"1.8\"/><polygon points=\"200,100 193,96 193,104\" fill=\"#c0392b\"/><text x=\"174\" y=\"94\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#c0392b\">+3</text><text x=\"160\" y=\"130\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\">ต่อเพิ่ม 1 ช่อง ใช้ไม้เพิ่มแค่ 3 ก้าน (สีแดง)</text></svg>"
      },
      {
        "kind": "plan",
        "prompt": "รูปที่ 1 ใช้ 4 ก้าน แล้วเพิ่มรูปละ 3 ก้าน รูปที่ 12 ควรคิดอย่างไร",
        "choices": [
          "4 × 12",
          "4 + 3 × 12",
          "4 + 3 × 11"
        ],
        "answer": 3,
        "hints": [
          "จากรูปที่ 1 ไปถึงรูปที่ 12 ต้องเพิ่มกี่ครั้ง ลองนับจากรูปที่ 1 ไปรูปที่ 3 ดูก่อน",
          "รูปที่ 1 ไปรูปที่ 3 เพิ่ม 2 ครั้ง ดังนั้นรูปที่ 1 ไปรูปที่ 12 เพิ่ม 11 ครั้ง"
        ],
        "explain": "เริ่มที่รูปที่ 1 (4 ก้าน) แล้วเพิ่มครั้งละ 3<br>จากรูปที่ 1 ไปรูปที่ 12 ต้องเพิ่ม 12 − 1 = <b>11 ครั้ง</b> จึงคิดเป็น <b>4 + 3 × 11</b><br>ตรวจกติกากับรูปที่ 3: 4 + 3 × 2 = 10 ตรงกับที่นับได้<br>4 + 3 × 12 ผิดเพราะนับการเพิ่มเกินไป 1 ครั้ง (ถ้าใช้กับรูปที่ 3 จะได้ 13 ซึ่งไม่ตรง) ส่วน 4 × 12 ลืมว่าช่องที่ติดกันใช้ไม้ร่วมกัน",
        "fig": "<svg viewBox=\"0 0 320 140\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูปที่ 1 ใช้ 4 ก้าน เพิ่มรูปละ 3 ก้าน ถึงรูปที่ 12 เพิ่ม 11 ครั้ง\"><line x1=\"22\" y1=\"37\" x2=\"22\" y2=\"59\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"25\" y1=\"34\" x2=\"47\" y2=\"34\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"25\" y1=\"62\" x2=\"47\" y2=\"62\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"37\" x2=\"50\" y2=\"59\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><text x=\"36\" y=\"84\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 1</text><text x=\"36\" y=\"104\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">4 ก้าน</text><line x1=\"92\" y1=\"37\" x2=\"92\" y2=\"59\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"95\" y1=\"34\" x2=\"117\" y2=\"34\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"95\" y1=\"62\" x2=\"117\" y2=\"62\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"120\" y1=\"37\" x2=\"120\" y2=\"59\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"123\" y1=\"34\" x2=\"145\" y2=\"34\" stroke=\"#c0392b\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"123\" y1=\"62\" x2=\"145\" y2=\"62\" stroke=\"#c0392b\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"148\" y1=\"37\" x2=\"148\" y2=\"59\" stroke=\"#c0392b\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><text x=\"120\" y=\"84\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 2</text><text x=\"120\" y=\"104\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">7 ก้าน</text><line x1=\"190\" y1=\"37\" x2=\"190\" y2=\"59\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"193\" y1=\"34\" x2=\"215\" y2=\"34\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"193\" y1=\"62\" x2=\"215\" y2=\"62\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"218\" y1=\"37\" x2=\"218\" y2=\"59\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"221\" y1=\"34\" x2=\"243\" y2=\"34\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"221\" y1=\"62\" x2=\"243\" y2=\"62\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"246\" y1=\"37\" x2=\"246\" y2=\"59\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"249\" y1=\"34\" x2=\"271\" y2=\"34\" stroke=\"#c0392b\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"249\" y1=\"62\" x2=\"271\" y2=\"62\" stroke=\"#c0392b\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"274\" y1=\"37\" x2=\"274\" y2=\"59\" stroke=\"#c0392b\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><text x=\"232\" y=\"84\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 3</text><text x=\"232\" y=\"104\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">10 ก้าน</text><line x1=\"62\" y1=\"100\" x2=\"87\" y2=\"100\" stroke=\"#c0392b\" stroke-width=\"1.8\"/><polygon points=\"92,100 85,96 85,104\" fill=\"#c0392b\"/><text x=\"77\" y=\"94\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#c0392b\">+3</text><line x1=\"148\" y1=\"100\" x2=\"195\" y2=\"100\" stroke=\"#c0392b\" stroke-width=\"1.8\"/><polygon points=\"200,100 193,96 193,104\" fill=\"#c0392b\"/><text x=\"174\" y=\"94\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#c0392b\">+3</text><text x=\"160\" y=\"130\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\">รูปที่ 1 ถึงรูปที่ 12 ต้องเพิ่ม 11 ครั้ง</text></svg>"
      },
      {
        "kind": "calc",
        "prompt": "4 + 3 × 11 เท่ากับเท่าใด",
        "choices": [
          "37",
          "40",
          "48",
          "36"
        ],
        "answer": 1,
        "hints": [
          "ต้องคูณก่อนบวก",
          "3 × 11 = 33 แล้วบวก 4"
        ],
        "explain": "คูณก่อนบวก: 3 × 11 = 33 แล้ว 4 + 33 = <b>37 ก้าน</b><br>คิดอีกแบบเพื่อตรวจ: ทุกช่องใช้ 3 ก้าน แล้วมีไม้ปิดหัวแถวอีก 1 ก้าน ได้ 3 × 12 + 1 = 37 เท่ากัน<br>40 มาจาก 4 + 3 × 12 ส่วน 48 มาจาก 4 × 12 และ 36 ลืมไม้ปิดหัวแถว 1 ก้าน",
        "fig": "<svg viewBox=\"0 0 320 140\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"รูปที่ 12 ใช้ 37 ก้าน\"><line x1=\"22\" y1=\"37\" x2=\"22\" y2=\"59\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"25\" y1=\"34\" x2=\"47\" y2=\"34\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"25\" y1=\"62\" x2=\"47\" y2=\"62\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"37\" x2=\"50\" y2=\"59\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><text x=\"36\" y=\"84\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 1</text><text x=\"36\" y=\"104\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">4 ก้าน</text><line x1=\"92\" y1=\"37\" x2=\"92\" y2=\"59\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"95\" y1=\"34\" x2=\"117\" y2=\"34\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"95\" y1=\"62\" x2=\"117\" y2=\"62\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"120\" y1=\"37\" x2=\"120\" y2=\"59\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"123\" y1=\"34\" x2=\"145\" y2=\"34\" stroke=\"#c0392b\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"123\" y1=\"62\" x2=\"145\" y2=\"62\" stroke=\"#c0392b\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"148\" y1=\"37\" x2=\"148\" y2=\"59\" stroke=\"#c0392b\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><text x=\"120\" y=\"84\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 2</text><text x=\"120\" y=\"104\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">7 ก้าน</text><line x1=\"190\" y1=\"37\" x2=\"190\" y2=\"59\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"193\" y1=\"34\" x2=\"215\" y2=\"34\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"193\" y1=\"62\" x2=\"215\" y2=\"62\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"218\" y1=\"37\" x2=\"218\" y2=\"59\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"221\" y1=\"34\" x2=\"243\" y2=\"34\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"221\" y1=\"62\" x2=\"243\" y2=\"62\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"246\" y1=\"37\" x2=\"246\" y2=\"59\" stroke=\"#1B2540\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"249\" y1=\"34\" x2=\"271\" y2=\"34\" stroke=\"#c0392b\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"249\" y1=\"62\" x2=\"271\" y2=\"62\" stroke=\"#c0392b\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"274\" y1=\"37\" x2=\"274\" y2=\"59\" stroke=\"#c0392b\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><text x=\"232\" y=\"84\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 3</text><text x=\"232\" y=\"104\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">10 ก้าน</text><line x1=\"62\" y1=\"100\" x2=\"87\" y2=\"100\" stroke=\"#c0392b\" stroke-width=\"1.8\"/><polygon points=\"92,100 85,96 85,104\" fill=\"#c0392b\"/><text x=\"77\" y=\"94\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#c0392b\">+3</text><line x1=\"148\" y1=\"100\" x2=\"195\" y2=\"100\" stroke=\"#c0392b\" stroke-width=\"1.8\"/><polygon points=\"200,100 193,96 193,104\" fill=\"#c0392b\"/><text x=\"174\" y=\"94\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#c0392b\">+3</text><text x=\"160\" y=\"130\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">รูปที่ 12 = 4 + 3 × 11 = 37 ก้าน</text></svg>"
      }
    ],
    "answer": "37 ก้าน",
    "recap": [
      "นับได้ 4, 7, 10 เพิ่มทีละ 3 ก้าน",
      "รูปที่ 1 ถึงรูปที่ 12 เพิ่ม 11 ครั้ง",
      "รูปที่ 12 = 4 + 3 × 11 = 37 ก้าน"
    ],
    "trap": "นับจำนวนครั้งที่เพิ่มเป็น 12 ครั้ง ทั้งที่จากรูปที่ 1 ไปรูปที่ 12 เพิ่มแค่ 11 ครั้ง ลองตรวจกติกากับรูปที่ 3 ก่อนใช้ทุกครั้ง"
  },
  {
    "id": "tm-pattern-3",
    "type": "pattern",
    "level": 3,
    "title": "จุดเรียงเป็นสี่เหลี่ยมผืนผ้า",
    "src": "โจทย์ฝึกเพิ่ม",
    "q": "จุดเรียงกันเป็นรูปสี่เหลี่ยมผืนผ้าตามแบบรูป รูปที่ 1 มี 2 จุด รูปที่ 2 มี 6 จุด รูปที่ 3 มี 12 จุด รูปที่ 4 มี 20 จุด ถ้าเรียงต่อไปแบบนี้เรื่อย ๆ รูปที่เท่าใดมีจุด 132 จุด",
    "fig": "<svg viewBox=\"0 0 320 160\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"จุดเรียงเป็นสี่เหลี่ยมผืนผ้า รูปที่ 1 มี 1 แถว แถวละ 2 จุด รูปที่ 2 มี 2 แถว แถวละ 3 จุด รูปที่ 3 มี 3 แถว แถวละ 4 จุด รูปที่ 4 มี 4 แถว แถวละ 5 จุด\"><circle cx=\"30\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"43\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"36.5\" y=\"106\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 1</text><text x=\"36.5\" y=\"125\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\">2 จุด</text><circle cx=\"92\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"105\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"118\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"92\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"105\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"118\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"105\" y=\"106\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 2</text><text x=\"105\" y=\"125\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\">6 จุด</text><circle cx=\"160\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"173\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"186\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"199\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"160\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"173\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"186\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"199\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"160\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"173\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"186\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"199\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"179.5\" y=\"106\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 3</text><text x=\"179.5\" y=\"125\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\">12 จุด</text><circle cx=\"240\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"253\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"266\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"279\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"292\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"240\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"253\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"266\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"279\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"292\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"240\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"253\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"266\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"279\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"292\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"240\" cy=\"45\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"253\" cy=\"45\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"266\" cy=\"45\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"279\" cy=\"45\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"292\" cy=\"45\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"266\" y=\"106\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 4</text><text x=\"266\" y=\"125\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\">20 จุด</text><text x=\"160\" y=\"150\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\">รูปที่เท่าใดมี 132 จุด ?</text></svg>",
    "steps": [
      {
        "kind": "ask",
        "prompt": "โจทย์ถามหาอะไร",
        "choices": [
          "จำนวนจุดในรูปที่ 5",
          "จำนวนจุดรวมกันของทุกรูป",
          "ลำดับที่ของรูปที่มีจุด 132 จุด"
        ],
        "answer": 3,
        "hints": [
          "ข้อนี้โจทย์บอกจำนวนจุดมาแล้ว (132 จุด) สิ่งที่ยังไม่รู้คืออะไร",
          "ถามว่า รูปที่เท่าใด คือถามลำดับที่ของรูป"
        ],
        "explain": "ข้อนี้กลับด้านจากปกติ โจทย์<b>บอกจำนวนจุด</b>มาแล้ว (132 จุด) แล้วถามว่าเป็น<b>รูปที่เท่าใด</b><br>วิธีคิดยังเหมือนเดิม: หากติกาให้ได้ก่อนว่ารูปแต่ละรูปมีจุดเท่าไร แล้วค่อยย้อนหาว่ารูปไหนได้ 132"
      },
      {
        "kind": "given",
        "prompt": "จำนวนจุด 2, 6, 12, 20 เพิ่มขึ้นอย่างไร",
        "choices": [
          "เพิ่มทีละ 4 เท่ากันทุกครั้ง",
          "เพิ่ม 4 แล้ว 6 แล้ว 8 (เพิ่มไม่เท่ากัน)",
          "คูณ 3 ทุกครั้ง"
        ],
        "answer": 2,
        "hints": [
          "หาผลต่างทีละคู่: 6 − 2, 12 − 6, 20 − 12",
          "ได้ 4, 6, 8 ซึ่งไม่เท่ากัน"
        ],
        "explain": "6 − 2 = 4, 12 − 6 = 6, 20 − 12 = 8 ส่วนที่เพิ่มคือ <b>4, 6, 8</b> ไม่เท่ากัน<br>คูณ 3 ใช้ได้แค่คู่แรก (2 × 3 = 6) แต่ 6 × 3 = 18 ไม่ใช่ 12<br>เมื่อเพิ่มไม่เท่ากัน สูตร ตัวแรก + ส่วนที่เพิ่ม × จำนวนครั้ง จะใช้ไม่ได้ จะบวกต่อไปเรื่อย ๆ จนถึง 132 ก็ได้ แต่ช้าและพลาดง่าย<br>ลองเปลี่ยนมามอง<b>รูปร่าง</b>ของจุดแทน",
        "fig": "<svg viewBox=\"0 0 320 160\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"จุดเรียงเป็นสี่เหลี่ยมผืนผ้า รูปที่ 1 มี 1 แถว แถวละ 2 จุด รูปที่ 2 มี 2 แถว แถวละ 3 จุด รูปที่ 3 มี 3 แถว แถวละ 4 จุด รูปที่ 4 มี 4 แถว แถวละ 5 จุด จำนวนจุด 2 6 12 20 เพิ่มขึ้น 4 6 8\"><circle cx=\"30\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"43\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"36.5\" y=\"106\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 1</text><text x=\"36.5\" y=\"125\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">2 จุด</text><circle cx=\"92\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"105\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"118\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"92\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"105\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"118\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"105\" y=\"106\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 2</text><text x=\"105\" y=\"125\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">6 จุด</text><circle cx=\"160\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"173\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"186\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"199\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"160\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"173\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"186\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"199\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"160\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"173\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"186\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"199\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"179.5\" y=\"106\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 3</text><text x=\"179.5\" y=\"125\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">12 จุด</text><circle cx=\"240\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"253\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"266\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"279\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"292\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"240\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"253\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"266\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"279\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"292\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"240\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"253\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"266\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"279\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"292\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"240\" cy=\"45\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"253\" cy=\"45\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"266\" cy=\"45\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"279\" cy=\"45\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"292\" cy=\"45\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"266\" y=\"106\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 4</text><text x=\"266\" y=\"125\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">20 จุด</text><text x=\"70\" y=\"142\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\">+4</text><text x=\"142\" y=\"142\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\">+6</text><text x=\"222\" y=\"142\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\">+8</text><text x=\"160\" y=\"157\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\">ส่วนที่เพิ่มไม่เท่ากัน</text></svg>"
      },
      {
        "kind": "plan",
        "prompt": "ดูรูป: รูปที่ 3 มี 3 แถว แถวละ 4 จุด ถ้าเป็นรูปที่ n จะมีจุดเท่าใด",
        "choices": [
          "n × (n + 1)",
          "n × n",
          "n × 2"
        ],
        "answer": 1,
        "hints": [
          "นับแถวและจำนวนจุดในแต่ละแถวของรูปที่ 1, 2 และ 4 เทียบกับเลขลำดับของรูป",
          "จำนวนแถวเท่ากับเลขลำดับของรูป และจุดในแต่ละแถวมากกว่าเลขลำดับอยู่ 1"
        ],
        "explain": "รูปที่ 1: 1 แถว แถวละ 2 จุด = 1 × 2 = 2<br>รูปที่ 2: 2 แถว แถวละ 3 จุด = 2 × 3 = 6<br>รูปที่ 3: 3 × 4 = 12 และรูปที่ 4: 4 × 5 = 20<br>จำนวนแถวเท่ากับเลขลำดับของรูป และจุดในแต่ละแถวมากกว่าอยู่ 1 จึงได้ <b>n × (n + 1)</b><br>n × n ผิดเพราะรูปที่ 1 จะได้ 1 จุด ส่วน n × 2 ใช้ได้แค่รูปที่ 1",
        "fig": "<svg viewBox=\"0 0 320 160\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"จุดเรียงเป็นสี่เหลี่ยมผืนผ้า รูปที่ 1 มี 1 แถว แถวละ 2 จุด รูปที่ 2 มี 2 แถว แถวละ 3 จุด รูปที่ 3 มี 3 แถว แถวละ 4 จุด รูปที่ 4 มี 4 แถว แถวละ 5 จุด จำนวนจุดเท่ากับจำนวนแถวคูณจุดในแต่ละแถว\"><text x=\"160\" y=\"15\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">จำนวนแถว × จำนวนจุดในแต่ละแถว</text><circle cx=\"30\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"43\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"36.5\" y=\"106\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 1</text><text x=\"36.5\" y=\"125\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">1 × 2 = 2</text><circle cx=\"92\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"105\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"118\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"92\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"105\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"118\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"105\" y=\"106\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 2</text><text x=\"105\" y=\"125\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">2 × 3 = 6</text><circle cx=\"160\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"173\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"186\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"199\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"160\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"173\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"186\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"199\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"160\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"173\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"186\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"199\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"179.5\" y=\"106\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 3</text><text x=\"179.5\" y=\"125\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">3 × 4 = 12</text><circle cx=\"240\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"253\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"266\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"279\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"292\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"240\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"253\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"266\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"279\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"292\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"240\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"253\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"266\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"279\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"292\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"240\" cy=\"45\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"253\" cy=\"45\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"266\" cy=\"45\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"279\" cy=\"45\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"292\" cy=\"45\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"266\" y=\"106\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 4</text><text x=\"266\" y=\"125\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">4 × 5 = 20</text><text x=\"160\" y=\"150\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\">รูปที่ n มี n แถว แถวละ n + 1 จุด</text></svg>"
      },
      {
        "kind": "calc",
        "prompt": "จำนวนนับสองจำนวนที่<b>อยู่ติดกัน</b> คูณกันได้ 132 คือคู่ใด",
        "choices": [
          "10 กับ 11",
          "11 กับ 12",
          "12 กับ 13"
        ],
        "answer": 2,
        "hints": [
          "ลองเทียบกับ 10 × 10 = 100 และ 12 × 12 = 144 เลข 132 อยู่ระหว่างสองตัวนี้",
          "ลองคูณ 11 × 12"
        ],
        "explain": "ประมาณก่อน: 10 × 10 = 100 น้อยไป และ 12 × 12 = 144 มากไป คำตอบจึงอยู่แถว ๆ 11<br>ลอง 11 × 12 = <b>132</b> พอดี<br>10 × 11 = 110 น้อยเกินไป และ 12 × 13 = 156 มากเกินไป",
        "fig": "<svg viewBox=\"0 0 320 160\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"จุดเรียงเป็นสี่เหลี่ยมผืนผ้า รูปที่ 1 มี 1 แถว แถวละ 2 จุด รูปที่ 2 มี 2 แถว แถวละ 3 จุด รูปที่ 3 มี 3 แถว แถวละ 4 จุด รูปที่ 4 มี 4 แถว แถวละ 5 จุด 11 คูณ 12 เท่ากับ 132\"><text x=\"160\" y=\"15\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">จำนวนแถว × จำนวนจุดในแต่ละแถว</text><circle cx=\"30\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"43\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"36.5\" y=\"106\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 1</text><text x=\"36.5\" y=\"125\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">1 × 2 = 2</text><circle cx=\"92\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"105\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"118\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"92\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"105\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"118\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"105\" y=\"106\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 2</text><text x=\"105\" y=\"125\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">2 × 3 = 6</text><circle cx=\"160\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"173\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"186\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"199\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"160\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"173\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"186\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"199\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"160\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"173\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"186\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"199\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"179.5\" y=\"106\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 3</text><text x=\"179.5\" y=\"125\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">3 × 4 = 12</text><circle cx=\"240\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"253\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"266\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"279\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"292\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"240\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"253\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"266\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"279\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"292\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"240\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"253\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"266\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"279\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"292\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"240\" cy=\"45\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"253\" cy=\"45\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"266\" cy=\"45\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"279\" cy=\"45\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"292\" cy=\"45\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"266\" y=\"106\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 4</text><text x=\"266\" y=\"125\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">4 × 5 = 20</text><text x=\"160\" y=\"150\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\">11 × 12 = 132</text></svg>"
      },
      {
        "kind": "calc",
        "prompt": "ดังนั้นรูปที่เท่าใดมีจุด 132 จุด",
        "choices": [
          "รูปที่ 10",
          "รูปที่ 12",
          "รูปที่ 66",
          "รูปที่ 11"
        ],
        "answer": 4,
        "hints": [
          "กติกาคือ n × (n + 1) เลขลำดับของรูปคือตัวไหนใน 11 × 12",
          "n คือตัวที่น้อยกว่า ส่วน n + 1 คือตัวที่มากกว่า"
        ],
        "explain": "กติกาคือ n × (n + 1) และ 132 = 11 × 12<br>เลขลำดับของรูปคือ n ซึ่งเป็น<b>ตัวที่น้อยกว่า</b> จึงเป็น <b>รูปที่ 11</b> (มี 11 แถว แถวละ 12 จุด)<br>รูปที่ 12 ผิดเพราะหยิบตัวที่มากกว่ามาตอบ (รูปที่ 12 มี 12 × 13 = 156 จุด) ส่วนรูปที่ 66 มาจาก 132 ÷ 2 ซึ่งไม่เกี่ยวกับกติกานี้",
        "fig": "<svg viewBox=\"0 0 320 160\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"จุดเรียงเป็นสี่เหลี่ยมผืนผ้า รูปที่ 1 มี 1 แถว แถวละ 2 จุด รูปที่ 2 มี 2 แถว แถวละ 3 จุด รูปที่ 3 มี 3 แถว แถวละ 4 จุด รูปที่ 4 มี 4 แถว แถวละ 5 จุด รูปที่ 11 มี 132 จุด\"><text x=\"160\" y=\"15\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">จำนวนแถว × จำนวนจุดในแต่ละแถว</text><circle cx=\"30\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"43\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"36.5\" y=\"106\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 1</text><text x=\"36.5\" y=\"125\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">1 × 2 = 2</text><circle cx=\"92\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"105\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"118\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"92\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"105\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"118\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"105\" y=\"106\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 2</text><text x=\"105\" y=\"125\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">2 × 3 = 6</text><circle cx=\"160\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"173\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"186\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"199\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"160\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"173\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"186\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"199\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"160\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"173\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"186\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"199\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"179.5\" y=\"106\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 3</text><text x=\"179.5\" y=\"125\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">3 × 4 = 12</text><circle cx=\"240\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"253\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"266\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"279\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"292\" cy=\"84\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"240\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"253\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"266\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"279\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"292\" cy=\"71\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"240\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"253\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"266\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"279\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"292\" cy=\"58\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"240\" cy=\"45\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"253\" cy=\"45\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"266\" cy=\"45\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"279\" cy=\"45\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><circle cx=\"292\" cy=\"45\" r=\"4.5\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"266\" y=\"106\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">รูปที่ 4</text><text x=\"266\" y=\"125\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">4 × 5 = 20</text><text x=\"160\" y=\"150\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">รูปที่ 11: 11 แถว แถวละ 12 จุด = 132 จุด</text></svg>"
      }
    ],
    "answer": "รูปที่ 11",
    "recap": [
      "จำนวนจุด 2, 6, 12, 20 คือ 1 × 2, 2 × 3, 3 × 4, 4 × 5",
      "รูปที่ n มี n × (n + 1) จุด",
      "132 = 11 × 12 จึงเป็นรูปที่ 11"
    ],
    "trap": "ได้ 11 × 12 แล้วตอบรูปที่ 12 เลขลำดับของรูปคือจำนวนแถว ซึ่งเป็นตัวที่<b>น้อยกว่า</b>ในสองตัวที่คูณกัน"
  },
  {
    "id": "tm-average-1",
    "type": "average",
    "level": 1,
    "title": "ยอดขายแซนด์วิชกับโดนัท",
    "src": "แนวสามเสน ชุดที่ 2 ข้อ 18",
    "ref": {
      "sid": "ss-math",
      "qid": "ss-ma-69n2-18"
    },
    "q": "แผนภูมิแท่งแสดงยอดขายแซนด์วิชและโดนัทของร้านแห่งหนึ่ง ตั้งแต่วันจันทร์ถึงวันศุกร์ ค่าเฉลี่ยของยอดขายรวมแซนด์วิชและโดนัทในแต่ละวัน เป็นกี่ชิ้น",
    "fig": "<svg viewBox=\"0 0 300 210\" width=\"280\" style=\"max-width:100%;height:auto;display:block;margin:0 auto 6px\" role=\"img\" aria-label=\"ยอดขายขนม (ชิ้น) วันจ. อ. พ. พฤ. ศ. แซนด์วิช 60 45 80 55 70 โดนัท 40 65 30 45 60\"><text x=\"165\" y=\"14\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1B2540\">ยอดขายขนม (ชิ้น)</text><rect x=\"70\" y=\"22\" width=\"12\" height=\"12\" fill=\"#f2a600\"/><text x=\"86\" y=\"32\" font-size=\"12\" fill=\"#1B2540\">แซนด์วิช</text><rect x=\"170\" y=\"22\" width=\"12\" height=\"12\" fill=\"#8a6fd1\"/><text x=\"186\" y=\"32\" font-size=\"12\" fill=\"#1B2540\">โดนัท</text><line x1=\"34\" y1=\"186\" x2=\"296\" y2=\"186\" stroke=\"#d8cbe0\" stroke-width=\"1\"/><text x=\"30\" y=\"190\" font-size=\"11\" text-anchor=\"end\" fill=\"#1B2540\">0</text><line x1=\"34\" y1=\"158\" x2=\"296\" y2=\"158\" stroke=\"#d8cbe0\" stroke-width=\"1\"/><text x=\"30\" y=\"162\" font-size=\"11\" text-anchor=\"end\" fill=\"#1B2540\">20</text><line x1=\"34\" y1=\"130\" x2=\"296\" y2=\"130\" stroke=\"#d8cbe0\" stroke-width=\"1\"/><text x=\"30\" y=\"134\" font-size=\"11\" text-anchor=\"end\" fill=\"#1B2540\">40</text><line x1=\"34\" y1=\"102\" x2=\"296\" y2=\"102\" stroke=\"#d8cbe0\" stroke-width=\"1\"/><text x=\"30\" y=\"106\" font-size=\"11\" text-anchor=\"end\" fill=\"#1B2540\">60</text><line x1=\"34\" y1=\"74\" x2=\"296\" y2=\"74\" stroke=\"#d8cbe0\" stroke-width=\"1\"/><text x=\"30\" y=\"78\" font-size=\"11\" text-anchor=\"end\" fill=\"#1B2540\">80</text><line x1=\"34\" y1=\"46\" x2=\"296\" y2=\"46\" stroke=\"#d8cbe0\" stroke-width=\"1\"/><text x=\"30\" y=\"50\" font-size=\"11\" text-anchor=\"end\" fill=\"#1B2540\">100</text><rect x=\"42\" y=\"102\" width=\"17\" height=\"84\" fill=\"#f2a600\"/><rect x=\"61\" y=\"130\" width=\"17\" height=\"56\" fill=\"#8a6fd1\"/><text x=\"50.5\" y=\"99\" font-size=\"10.5\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1B2540\">60</text><text x=\"69.5\" y=\"127\" font-size=\"10.5\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1B2540\">40</text><text x=\"60\" y=\"202\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">จ.</text><rect x=\"94\" y=\"123\" width=\"17\" height=\"62.99999999999999\" fill=\"#f2a600\"/><rect x=\"113\" y=\"95\" width=\"17\" height=\"91\" fill=\"#8a6fd1\"/><text x=\"102.5\" y=\"120\" font-size=\"10.5\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1B2540\">45</text><text x=\"121.5\" y=\"92\" font-size=\"10.5\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1B2540\">65</text><text x=\"112\" y=\"202\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">อ.</text><rect x=\"146\" y=\"74\" width=\"17\" height=\"112\" fill=\"#f2a600\"/><rect x=\"165\" y=\"144\" width=\"17\" height=\"42\" fill=\"#8a6fd1\"/><text x=\"154.5\" y=\"71\" font-size=\"10.5\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1B2540\">80</text><text x=\"173.5\" y=\"141\" font-size=\"10.5\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1B2540\">30</text><text x=\"164\" y=\"202\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">พ.</text><rect x=\"198\" y=\"109\" width=\"17\" height=\"77\" fill=\"#f2a600\"/><rect x=\"217\" y=\"123\" width=\"17\" height=\"62.99999999999999\" fill=\"#8a6fd1\"/><text x=\"206.5\" y=\"106\" font-size=\"10.5\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1B2540\">55</text><text x=\"225.5\" y=\"120\" font-size=\"10.5\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1B2540\">45</text><text x=\"216\" y=\"202\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">พฤ.</text><rect x=\"250\" y=\"88\" width=\"17\" height=\"98\" fill=\"#f2a600\"/><rect x=\"269\" y=\"102\" width=\"17\" height=\"84\" fill=\"#8a6fd1\"/><text x=\"258.5\" y=\"85\" font-size=\"10.5\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1B2540\">70</text><text x=\"277.5\" y=\"99\" font-size=\"10.5\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1B2540\">60</text><text x=\"268\" y=\"202\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">ศ.</text><line x1=\"34\" y1=\"186\" x2=\"296\" y2=\"186\" stroke=\"#1B2540\" stroke-width=\"1.5\"/></svg>",
    "steps": [
      {
        "kind": "ask",
        "prompt": "โจทย์ถามหาอะไร",
        "choices": [
          "ยอดขายรวมทั้ง 5 วัน",
          "ค่าเฉลี่ยต่อวันของยอดขายรวม (แซนด์วิช + โดนัท)",
          "ค่าเฉลี่ยต่อวันของยอดขายแซนด์วิชอย่างเดียว"
        ],
        "answer": 2,
        "hints": [
          "มองหาคำว่า ค่าเฉลี่ย แล้วดูว่าเฉลี่ยของอะไร",
          "โจทย์เขียนว่า ยอดขายรวมแซนด์วิชและโดนัท ในแต่ละวัน"
        ],
        "explain": "โจทย์ถาม<b>ค่าเฉลี่ยของยอดขายรวม</b>ในแต่ละวัน คำว่า รวม แปลว่าต้องนับทั้งแซนด์วิชและโดนัท<br>ยอดขายรวมทั้ง 5 วันเป็นผลระหว่างทาง ยังต้องนำไปหารอีกขั้น<br>ถ้าคิดแค่แซนด์วิชอย่างเดียว จะได้คำตอบที่มีอยู่ในตัวเลือกด้วย ต้องอ่านให้ครบ"
      },
      {
        "kind": "given",
        "prompt": "ฝึกอ่านแผนภูมิ: วันจันทร์ (จ.) ขายแซนด์วิชและโดนัทได้<b>รวม</b>กี่ชิ้น",
        "choices": [
          "60",
          "20",
          "100"
        ],
        "answer": 3,
        "hints": [
          "วันจันทร์มี 2 แท่ง ดูตัวเลขบนหัวแท่งทั้งสอง",
          "แซนด์วิช 60 ชิ้น โดนัท 40 ชิ้น นำมาบวกกัน"
        ],
        "explain": "แต่ละวันมี 2 แท่ง แท่งสีส้มคือแซนด์วิช แท่งสีม่วงคือโดนัท (ดูกรอบบอกสีด้านบนของแผนภูมิ)<br>วันจันทร์: แซนด์วิช 60 + โดนัท 40 = <b>100 ชิ้น</b><br>60 คือแซนด์วิชอย่างเดียว ส่วน 20 คือผลต่าง (60 − 40) ไม่ใช่ผลรวม"
      },
      {
        "kind": "plan",
        "prompt": "จะหาค่าเฉลี่ยของยอดขายรวมต่อวัน ต้องทำอย่างไร",
        "choices": [
          "รวมยอดขายทั้งหมด แล้วหารด้วย 5 (จำนวนวัน)",
          "รวมยอดขายทั้งหมด แล้วหารด้วย 10 (จำนวนแท่ง)",
          "รวมยอดขายทั้งหมด แล้วหารด้วย 2 (ขนม 2 ชนิด)"
        ],
        "answer": 1,
        "hints": [
          "ค่าเฉลี่ยต่อวัน คือเกลี่ยยอดขายให้เท่ากันทุกวัน มีกี่วัน",
          "ขายวันจันทร์ถึงวันศุกร์ รวม 5 วัน"
        ],
        "explain": "ค่าเฉลี่ย = ผลรวม ÷ จำนวนข้อมูล<br>โจทย์ถามเฉลี่ย<b>ต่อวัน</b> ข้อมูลของเราจึงเป็นยอดรวมของแต่ละวัน ซึ่งมี <b>5 วัน</b> (จันทร์ถึงศุกร์)<br>หารด้วย 10 ผิดเพราะจะได้ค่าเฉลี่ยต่อแท่ง ไม่ใช่ต่อวัน ส่วนหารด้วย 2 จะได้ค่าเฉลี่ยต่อชนิดขนม"
      },
      {
        "kind": "calc",
        "prompt": "ยอดขายรวมทั้ง 5 วัน (ทั้งสองชนิด) เป็นกี่ชิ้น",
        "choices": [
          "310",
          "240",
          "550"
        ],
        "answer": 3,
        "hints": [
          "หายอดรวมของแต่ละวันก่อน เหมือนที่ทำกับวันจันทร์",
          "จ. 100, อ. 110, พ. 110, พฤ. 100, ศ. 130 นำมาบวกกัน"
        ],
        "explain": "จ. 60 + 40 = 100<br>อ. 45 + 65 = 110<br>พ. 80 + 30 = 110<br>พฤ. 55 + 45 = 100<br>ศ. 70 + 60 = 130<br>รวม 100 + 110 + 110 + 100 + 130 = <b>550 ชิ้น</b><br>310 คือแซนด์วิชอย่างเดียว และ 240 คือโดนัทอย่างเดียว (310 + 240 = 550 ใช้ตรวจคำตอบได้)",
        "fig": "<svg viewBox=\"0 0 320 184\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แผนภูมิแท่งยอดขายรวมแต่ละวัน จันทร์ 100 อังคาร 110 พุธ 110 พฤหัสบดี 100 ศุกร์ 130 รวม 550 ชิ้น\"><text x=\"160\" y=\"14\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">ยอดขายรวมของแต่ละวัน (ชิ้น)</text><text x=\"160\" y=\"32\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\">รวม 5 วัน = 100 + 110 + 110 + 100 + 130 = 550</text><rect x=\"76\" y=\"80\" width=\"32\" height=\"80\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"92\" y=\"152\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">100</text><text x=\"92\" y=\"176\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">จ.</text><rect x=\"124\" y=\"72\" width=\"32\" height=\"88\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"140\" y=\"152\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">110</text><text x=\"140\" y=\"176\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">อ.</text><rect x=\"172\" y=\"72\" width=\"32\" height=\"88\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"188\" y=\"152\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">110</text><text x=\"188\" y=\"176\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">พ.</text><rect x=\"220\" y=\"80\" width=\"32\" height=\"80\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"236\" y=\"152\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">100</text><text x=\"236\" y=\"176\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">พฤ.</text><rect x=\"268\" y=\"56\" width=\"32\" height=\"104\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"284\" y=\"152\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">130</text><text x=\"284\" y=\"176\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">ศ.</text><line x1=\"70\" y1=\"160\" x2=\"314\" y2=\"160\" stroke=\"#1B2540\" stroke-width=\"2\"/></svg>"
      },
      {
        "kind": "calc",
        "prompt": "ค่าเฉลี่ยของยอดขายรวมในแต่ละวัน เป็นกี่ชิ้น",
        "choices": [
          "550",
          "110",
          "62",
          "137.5"
        ],
        "answer": 2,
        "hints": [
          "นำผลรวม 550 หารด้วยจำนวนวัน",
          "550 ÷ 5"
        ],
        "explain": "ค่าเฉลี่ย = 550 ÷ 5 = <b>110 ชิ้น</b><br>ดูรูป: ถ้านำส่วนเกิน 20 ชิ้นของวันศุกร์ ไปเติมให้วันจันทร์และวันพฤหัสบดีวันละ 10 ชิ้น ทุกวันจะสูงเท่ากันที่ 110 พอดี นี่คือความหมายของค่าเฉลี่ย<br>550 ผิดเพราะลืมหาร ส่วน 62 คือค่าเฉลี่ยของแซนด์วิชอย่างเดียว (310 ÷ 5) และ 137.5 มาจากการหารด้วย 4",
        "fig": "<svg viewBox=\"0 0 320 184\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แผนภูมิแท่งยอดขายรวมแต่ละวัน มีเส้นค่าเฉลี่ยที่ 110 ส่วนเกิน 20 ของวันศุกร์แบ่งไปเติมวันจันทร์และวันพฤหัสบดีวันละ 10\"><text x=\"160\" y=\"14\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">ยอดขายรวมของแต่ละวัน (ชิ้น)</text><text x=\"160\" y=\"32\" font-size=\"12\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">550 ÷ 5 = 110 ชิ้นต่อวัน</text><rect x=\"76\" y=\"80\" width=\"32\" height=\"80\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"76\" y=\"72\" width=\"32\" height=\"8\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><text x=\"92\" y=\"152\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">100</text><text x=\"92\" y=\"176\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">จ.</text><rect x=\"124\" y=\"72\" width=\"32\" height=\"88\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"140\" y=\"152\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">110</text><text x=\"140\" y=\"176\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">อ.</text><rect x=\"172\" y=\"72\" width=\"32\" height=\"88\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"188\" y=\"152\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">110</text><text x=\"188\" y=\"176\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">พ.</text><rect x=\"220\" y=\"80\" width=\"32\" height=\"80\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"220\" y=\"72\" width=\"32\" height=\"8\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><text x=\"236\" y=\"152\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">100</text><text x=\"236\" y=\"176\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">พฤ.</text><rect x=\"268\" y=\"56\" width=\"32\" height=\"16\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><rect x=\"268\" y=\"72\" width=\"32\" height=\"88\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"284\" y=\"152\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">130</text><text x=\"284\" y=\"176\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">ศ.</text><line x1=\"70\" y1=\"160\" x2=\"314\" y2=\"160\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"66\" y1=\"72\" x2=\"314\" y2=\"72\" stroke=\"#c0392b\" stroke-width=\"1.8\" stroke-dasharray=\"5 4\"/><text x=\"4\" y=\"66\" font-size=\"13\" text-anchor=\"start\" fill=\"#c0392b\" font-weight=\"bold\">เฉลี่ย</text><text x=\"4\" y=\"84\" font-size=\"13\" text-anchor=\"start\" fill=\"#c0392b\" font-weight=\"bold\">110</text></svg>"
      }
    ],
    "answer": "110 ชิ้น",
    "recap": [
      "ยอดรวมแต่ละวัน: 100, 110, 110, 100, 130",
      "รวม 5 วัน = 550 ชิ้น",
      "ค่าเฉลี่ย = 550 ÷ 5 = 110 ชิ้น"
    ],
    "trap": "อ่านไม่ครบว่าโจทย์ถามยอดขาย<b>รวม</b>สองชนิด เลยคิดแค่แซนด์วิช หรือรวมได้ 550 แล้วลืมหารด้วย 5"
  },
  {
    "id": "tm-average-2",
    "type": "average",
    "level": 2,
    "title": "สอบครั้งที่ 5 ต้องได้เท่าไร",
    "src": "โจทย์ฝึกเพิ่ม",
    "q": "มีนาสอบย่อยคณิตศาสตร์ไปแล้ว 4 ครั้ง ได้คะแนนเฉลี่ย 18 คะแนน (แต่ละครั้งคะแนนเต็ม 25 คะแนน) ถ้ามีนาอยากให้คะแนนเฉลี่ยของทั้ง 5 ครั้งเป็น 19 คะแนน การสอบครั้งที่ 5 มีนาต้องได้กี่คะแนน",
    "fig": "<svg viewBox=\"0 0 320 100\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"บาร์โมเดล 5 ช่อง 4 ช่องแรกเฉลี่ย 18 ช่องที่ 5 ยังไม่รู้\"><text x=\"135\" y=\"22\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\">4 ครั้งแรก เฉลี่ย 18 คะแนน</text><text x=\"260\" y=\"22\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">ครั้งที่ 5</text><rect x=\"35\" y=\"30\" width=\"50\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"85\" y=\"30\" width=\"50\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"135\" y=\"30\" width=\"50\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"185\" y=\"30\" width=\"50\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"235\" y=\"30\" width=\"50\" height=\"30\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"260\" y=\"50\" font-size=\"15\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">?</text><text x=\"160\" y=\"88\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\">อยากให้ 5 ครั้งเฉลี่ยเป็น 19 คะแนน</text></svg>",
    "steps": [
      {
        "kind": "ask",
        "prompt": "โจทย์ถามหาอะไร",
        "choices": [
          "คะแนนเฉลี่ยของทั้ง 5 ครั้ง",
          "คะแนนรวมของ 4 ครั้งแรก",
          "คะแนนที่ต้องได้ในการสอบครั้งที่ 5"
        ],
        "answer": 3,
        "hints": [
          "ดูประโยคสุดท้ายของโจทย์",
          "ถามคะแนนของการสอบครั้งที่ 5 เพียงครั้งเดียว"
        ],
        "explain": "โจทย์ถาม<b>คะแนนของครั้งที่ 5</b> เพียงครั้งเดียว<br>คะแนนเฉลี่ย 5 ครั้ง (19) โจทย์ให้มาเป็นเป้าหมายแล้ว ส่วนคะแนนรวม 4 ครั้งแรกเป็นผลระหว่างทาง<br>สังเกตว่าเราไม่รู้คะแนนของแต่ละครั้งเลย รู้แค่ค่าเฉลี่ย แต่แค่นั้นก็พอ"
      },
      {
        "kind": "given",
        "prompt": "สอบ 4 ครั้ง ได้เฉลี่ย 18 คะแนน แปลว่า 4 ครั้งนั้นได้คะแนน<b>รวม</b>เท่าใด",
        "choices": [
          "72",
          "18",
          "22"
        ],
        "answer": 1,
        "hints": [
          "เฉลี่ย 18 เหมือนกับได้ 18 คะแนนเท่ากันทุกครั้ง",
          "ได้ 18 คะแนน 4 ครั้ง คือ 18 × 4"
        ],
        "explain": "ค่าเฉลี่ย 18 หมายความว่า ถ้าเกลี่ยคะแนนให้เท่ากันทุกครั้ง จะได้ครั้งละ 18<br>คะแนนรวม = ค่าเฉลี่ย × จำนวนครั้ง = 18 × 4 = <b>72 คะแนน</b><br>ไม่ว่าคะแนนจริงแต่ละครั้งจะเป็นเท่าไร (เช่น 16, 20, 17, 19) ผลรวมก็ต้องเป็น 72 เสมอ<br>22 ผิดเพราะนำ 18 + 4 ซึ่งไม่มีความหมาย",
        "fig": "<svg viewBox=\"0 0 320 100\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"บาร์โมเดล 4 ช่องแรกช่องละ 18 รวม 72 ช่องที่ 5 ยังไม่รู้\"><text x=\"135\" y=\"22\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\">4 ครั้งแรก เฉลี่ย 18 คะแนน</text><text x=\"260\" y=\"22\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">ครั้งที่ 5</text><rect x=\"35\" y=\"30\" width=\"50\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"60\" y=\"50\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">18</text><rect x=\"85\" y=\"30\" width=\"50\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"110\" y=\"50\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">18</text><rect x=\"135\" y=\"30\" width=\"50\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"160\" y=\"50\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">18</text><rect x=\"185\" y=\"30\" width=\"50\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"210\" y=\"50\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">18</text><rect x=\"235\" y=\"30\" width=\"50\" height=\"30\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"260\" y=\"50\" font-size=\"15\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">?</text><text x=\"135\" y=\"78\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">รวม 18 × 4 = 72</text></svg>"
      },
      {
        "kind": "plan",
        "prompt": "จะหาคะแนนครั้งที่ 5 ได้อย่างไร",
        "choices": [
          "นำ (18 + 19) ÷ 2",
          "หาคะแนนรวมที่ต้องการของ 5 ครั้ง แล้วลบด้วยคะแนนรวมของ 4 ครั้งแรก",
          "นำ 19 + 1 เพราะค่าเฉลี่ยเพิ่มขึ้น 1"
        ],
        "answer": 2,
        "hints": [
          "เราเพิ่งเปลี่ยนค่าเฉลี่ยของ 4 ครั้งเป็นผลรวม ลองทำแบบเดียวกันกับ 5 ครั้ง",
          "รวม 5 ครั้ง = รวม 4 ครั้งแรก + ครั้งที่ 5"
        ],
        "explain": "คะแนนรวม 5 ครั้ง = คะแนนรวม 4 ครั้งแรก + คะแนนครั้งที่ 5<br>ถ้ารู้คะแนนรวมที่ต้องการของ 5 ครั้ง แล้ว<b>ลบ</b>ด้วยคะแนนรวม 4 ครั้งแรก ส่วนที่เหลือก็คือครั้งที่ 5<br>(18 + 19) ÷ 2 ผิดเพราะค่าเฉลี่ยสองค่านี้มาจากจำนวนครั้งไม่เท่ากัน นำมาเฉลี่ยกันตรง ๆ ไม่ได้<br>19 + 1 ก็ผิด เพราะค่าเฉลี่ยที่เพิ่มขึ้น 1 ต้องเพิ่มให้<b>ทุกครั้ง</b> ไม่ใช่แค่ครั้งเดียว"
      },
      {
        "kind": "calc",
        "prompt": "ถ้าจะให้ 5 ครั้งเฉลี่ย 19 คะแนน คะแนนรวมของทั้ง 5 ครั้งต้องเป็นเท่าใด",
        "choices": [
          "76",
          "90",
          "95"
        ],
        "answer": 3,
        "hints": [
          "ใช้ ผลรวม = ค่าเฉลี่ย × จำนวนครั้ง",
          "19 × 5"
        ],
        "explain": "คะแนนรวมที่ต้องการ = 19 × 5 = <b>95 คะแนน</b><br>76 ผิดเพราะคูณด้วย 4 (ต้องนับครั้งที่ 5 ด้วย) ส่วน 90 ผิดเพราะใช้ค่าเฉลี่ยเดิม 18 × 5",
        "fig": "<svg viewBox=\"0 0 320 168\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"บาร์โมเดล แถวบน 72 กับช่องที่ยังไม่รู้ แถวล่าง 5 ช่อง ช่องละ 19 รวม 95\"><text x=\"135\" y=\"22\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\">4 ครั้งแรก เฉลี่ย 18 คะแนน</text><text x=\"260\" y=\"22\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">ครั้งที่ 5</text><rect x=\"35\" y=\"30\" width=\"50\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"60\" y=\"50\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">18</text><rect x=\"85\" y=\"30\" width=\"50\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"110\" y=\"50\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">18</text><rect x=\"135\" y=\"30\" width=\"50\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"160\" y=\"50\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">18</text><rect x=\"185\" y=\"30\" width=\"50\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"210\" y=\"50\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">18</text><rect x=\"235\" y=\"30\" width=\"50\" height=\"30\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"260\" y=\"50\" font-size=\"15\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">?</text><text x=\"135\" y=\"78\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">รวม 18 × 4 = 72</text><text x=\"160\" y=\"100\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">เป้าหมาย: 5 ครั้ง เฉลี่ย 19 คะแนน</text><rect x=\"35\" y=\"108\" width=\"50\" height=\"30\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"60\" y=\"128\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">19</text><rect x=\"85\" y=\"108\" width=\"50\" height=\"30\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"110\" y=\"128\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">19</text><rect x=\"135\" y=\"108\" width=\"50\" height=\"30\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"160\" y=\"128\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">19</text><rect x=\"185\" y=\"108\" width=\"50\" height=\"30\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"210\" y=\"128\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">19</text><rect x=\"235\" y=\"108\" width=\"50\" height=\"30\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"260\" y=\"128\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">19</text><text x=\"160\" y=\"158\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">รวม 19 × 5 = 95</text></svg>"
      },
      {
        "kind": "calc",
        "prompt": "การสอบครั้งที่ 5 มีนาต้องได้กี่คะแนน",
        "choices": [
          "19",
          "20",
          "23",
          "24"
        ],
        "answer": 3,
        "hints": [
          "คะแนนรวมที่ต้องการคือ 95 และมีอยู่แล้ว 72",
          "95 − 72"
        ],
        "explain": "ครั้งที่ 5 = 95 − 72 = <b>23 คะแนน</b> (ไม่เกินคะแนนเต็ม 25 จึงเป็นไปได้)<br>คิดอีกแบบเพื่อตรวจ: ครั้งที่ 5 ต้องได้ 19 ของตัวเอง และต้องมีส่วนเกินไปเติมให้ 4 ครั้งแรกครั้งละ 1 คะแนน รวม 19 + 4 = 23<br>19 ผิดเพราะถ้าได้ 19 ผลรวมจะเป็น 91 เฉลี่ยได้แค่ 18.2 ส่วน 20 เติมให้ครั้งแรก ๆ ได้แค่ 1 คะแนน ไม่ครบ 4 ครั้ง",
        "fig": "<svg viewBox=\"0 0 320 168\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"บาร์โมเดล ช่องที่ 5 เท่ากับ 95 ลบ 72 ได้ 23\"><text x=\"135\" y=\"22\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\">4 ครั้งแรก เฉลี่ย 18 คะแนน</text><text x=\"260\" y=\"22\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">ครั้งที่ 5</text><rect x=\"35\" y=\"30\" width=\"50\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"60\" y=\"50\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">18</text><rect x=\"85\" y=\"30\" width=\"50\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"110\" y=\"50\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">18</text><rect x=\"135\" y=\"30\" width=\"50\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"160\" y=\"50\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">18</text><rect x=\"185\" y=\"30\" width=\"50\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"210\" y=\"50\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">18</text><rect x=\"235\" y=\"30\" width=\"50\" height=\"30\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"260\" y=\"50\" font-size=\"15\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">23</text><text x=\"135\" y=\"78\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">รวม 18 × 4 = 72</text><text x=\"160\" y=\"100\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">เป้าหมาย: 5 ครั้ง เฉลี่ย 19 คะแนน</text><rect x=\"35\" y=\"108\" width=\"50\" height=\"30\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"60\" y=\"128\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">19</text><rect x=\"85\" y=\"108\" width=\"50\" height=\"30\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"110\" y=\"128\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">19</text><rect x=\"135\" y=\"108\" width=\"50\" height=\"30\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"160\" y=\"128\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">19</text><rect x=\"185\" y=\"108\" width=\"50\" height=\"30\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"210\" y=\"128\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">19</text><rect x=\"235\" y=\"108\" width=\"50\" height=\"30\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"260\" y=\"128\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">19</text><text x=\"160\" y=\"158\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">ครั้งที่ 5 = 95 − 72 = 23 คะแนน</text></svg>"
      }
    ],
    "answer": "23 คะแนน",
    "recap": [
      "คะแนนรวม 4 ครั้งแรก = 18 × 4 = 72",
      "คะแนนรวมที่ต้องการของ 5 ครั้ง = 19 × 5 = 95",
      "ครั้งที่ 5 ต้องได้ 95 − 72 = 23 คะแนน"
    ],
    "trap": "คิดว่าอยากได้เฉลี่ย 19 ก็สอบให้ได้ 19 หรือ 20 ซึ่งไม่พอ เพราะครั้งที่ 5 ต้องดึงค่าเฉลี่ยของอีก 4 ครั้งขึ้นด้วย เจอค่าเฉลี่ยให้เปลี่ยนเป็น<b>ผลรวม</b>ก่อนเสมอ"
  },
  {
    "id": "tm-average-3",
    "type": "average",
    "level": 3,
    "title": "แท่งที่หายไปในแผนภูมิ",
    "src": "โจทย์ฝึกเพิ่ม",
    "q": "แผนภูมิแท่งแสดงจำนวนหนังสือที่นักเรียนชั้น ป.6 ห้อง 1 ถึงห้อง 5 ยืมจากห้องสมุดในหนึ่งเดือน แต่แท่งของห้อง 6/3 ถูกหมึกเปื้อนจนอ่านไม่ได้ ถ้าค่าเฉลี่ยของทั้ง 5 ห้องเท่ากับ 43 เล่ม ห้อง 6/3 ยืมหนังสือมากกว่าห้องที่ยืม<b>น้อยที่สุด</b>กี่เล่ม",
    "fig": "<svg viewBox=\"0 0 320 184\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แผนภูมิแท่งจำนวนหนังสือที่ยืม ห้อง 6/1 42 เล่ม ห้อง 6/2 35 เล่ม ห้อง 6/3 อ่านไม่ได้ ห้อง 6/4 48 เล่ม ห้อง 6/5 40 เล่ม เส้นค่าเฉลี่ยอยู่ที่ 43 เล่ม\"><text x=\"160\" y=\"14\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">จำนวนหนังสือที่ยืม (เล่ม)</text><rect x=\"76\" y=\"76\" width=\"32\" height=\"84\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"92\" y=\"152\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">42</text><text x=\"92\" y=\"176\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">6/1</text><rect x=\"124\" y=\"90\" width=\"32\" height=\"70\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"140\" y=\"152\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">35</text><text x=\"140\" y=\"176\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">6/2</text><rect x=\"172\" y=\"44\" width=\"32\" height=\"116\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><text x=\"188\" y=\"132\" font-size=\"16\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">?</text><text x=\"188\" y=\"176\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">6/3</text><rect x=\"220\" y=\"64\" width=\"32\" height=\"96\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"236\" y=\"152\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">48</text><text x=\"236\" y=\"176\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">6/4</text><rect x=\"268\" y=\"80\" width=\"32\" height=\"80\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"284\" y=\"152\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">40</text><text x=\"284\" y=\"176\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">6/5</text><line x1=\"70\" y1=\"160\" x2=\"314\" y2=\"160\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"66\" y1=\"74\" x2=\"314\" y2=\"74\" stroke=\"#c0392b\" stroke-width=\"1.8\" stroke-dasharray=\"5 4\"/><text x=\"4\" y=\"68\" font-size=\"13\" text-anchor=\"start\" fill=\"#c0392b\" font-weight=\"bold\">เฉลี่ย</text><text x=\"4\" y=\"86\" font-size=\"13\" text-anchor=\"start\" fill=\"#c0392b\" font-weight=\"bold\">43</text></svg>",
    "steps": [
      {
        "kind": "ask",
        "prompt": "โจทย์ถามหาอะไร",
        "choices": [
          "ห้อง 6/3 ยืมมากกว่าห้องที่ยืมน้อยที่สุดกี่เล่ม",
          "จำนวนหนังสือที่ห้อง 6/3 ยืม",
          "จำนวนหนังสือรวมของทั้ง 5 ห้อง"
        ],
        "answer": 1,
        "hints": [
          "ดูประโยคสุดท้าย มีคำว่า มากกว่า ... กี่เล่ม",
          "ถามผลต่างระหว่างห้อง 6/3 กับห้องที่ยืมน้อยที่สุด"
        ],
        "explain": "โจทย์ถาม<b>ผลต่าง</b>ระหว่างห้อง 6/3 กับห้องที่ยืมน้อยที่สุด<br>จำนวนหนังสือของห้อง 6/3 เป็นผลระหว่างทาง ต้องหาให้ได้ก่อน แล้วยังต้องลบอีกขั้น<br>ข้อนี้มี 3 ช่วง: หาผลรวม หาแท่งที่หายไป แล้วหาผลต่าง ทำทีละช่วงไม่ยาก"
      },
      {
        "kind": "given",
        "prompt": "ค่าเฉลี่ยของ 5 ห้องเท่ากับ 43 เล่ม แปลว่าทั้ง 5 ห้องยืม<b>รวมกัน</b>กี่เล่ม",
        "choices": [
          "172",
          "215",
          "43"
        ],
        "answer": 2,
        "hints": [
          "ใช้ ผลรวม = ค่าเฉลี่ย × จำนวนข้อมูล",
          "43 × 5 อย่าลืมนับห้อง 6/3 ที่อ่านไม่ได้ด้วย"
        ],
        "explain": "ผลรวม = ค่าเฉลี่ย × จำนวนห้อง = 43 × 5 = <b>215 เล่ม</b><br>ต้องคูณด้วย 5 เพราะค่าเฉลี่ยนี้คิดจากทั้ง 5 ห้อง รวมห้อง 6/3 ที่อ่านไม่ได้ด้วย<br>172 ผิดเพราะคูณด้วย 4 (นับแค่แท่งที่อ่านได้)",
        "fig": "<svg viewBox=\"0 0 320 184\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แผนภูมิแท่งเดิม ผลรวมทั้ง 5 ห้องเท่ากับ 215 เล่ม\"><text x=\"160\" y=\"14\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">จำนวนหนังสือที่ยืม (เล่ม)</text><text x=\"190\" y=\"34\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">รวม 5 ห้อง = 43 × 5 = 215 เล่ม</text><rect x=\"76\" y=\"76\" width=\"32\" height=\"84\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"92\" y=\"152\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">42</text><text x=\"92\" y=\"176\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">6/1</text><rect x=\"124\" y=\"90\" width=\"32\" height=\"70\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"140\" y=\"152\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">35</text><text x=\"140\" y=\"176\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">6/2</text><rect x=\"172\" y=\"44\" width=\"32\" height=\"116\" fill=\"#ffffff\" stroke=\"#1B2540\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><text x=\"188\" y=\"132\" font-size=\"16\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">?</text><text x=\"188\" y=\"176\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">6/3</text><rect x=\"220\" y=\"64\" width=\"32\" height=\"96\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"236\" y=\"152\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">48</text><text x=\"236\" y=\"176\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">6/4</text><rect x=\"268\" y=\"80\" width=\"32\" height=\"80\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"284\" y=\"152\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">40</text><text x=\"284\" y=\"176\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">6/5</text><line x1=\"70\" y1=\"160\" x2=\"314\" y2=\"160\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"66\" y1=\"74\" x2=\"314\" y2=\"74\" stroke=\"#c0392b\" stroke-width=\"1.8\" stroke-dasharray=\"5 4\"/><text x=\"4\" y=\"68\" font-size=\"13\" text-anchor=\"start\" fill=\"#c0392b\" font-weight=\"bold\">เฉลี่ย</text><text x=\"4\" y=\"86\" font-size=\"13\" text-anchor=\"start\" fill=\"#c0392b\" font-weight=\"bold\">43</text></svg>"
      },
      {
        "kind": "plan",
        "prompt": "จะหาจำนวนหนังสือของห้อง 6/3 ได้อย่างไร",
        "choices": [
          "หาค่าเฉลี่ยของ 4 ห้องที่อ่านได้",
          "ตอบ 43 เพราะเป็นค่าเฉลี่ย",
          "นำผลรวมทั้ง 5 ห้อง ลบด้วยผลรวมของ 4 ห้องที่อ่านได้"
        ],
        "answer": 3,
        "hints": [
          "เรารู้ผลรวมทั้ง 5 ห้องแล้ว และอ่านค่าจากแผนภูมิได้ 4 ห้อง",
          "ทั้งหมด ลบด้วย ส่วนที่รู้ จะเหลือส่วนที่ไม่รู้"
        ],
        "explain": "ผลรวมทั้ง 5 ห้อง = ผลรวม 4 ห้องที่อ่านได้ + ห้อง 6/3<br>จึงหาห้อง 6/3 ได้จาก <b>ผลรวมทั้งหมด − ผลรวม 4 ห้องที่อ่านได้</b><br>ตอบ 43 ไม่ได้ เพราะค่าเฉลี่ยไม่จำเป็นต้องเท่ากับข้อมูลตัวใดตัวหนึ่ง<br>ดูแผนภูมิ: มี 3 ห้องที่เตี้ยกว่าเส้นค่าเฉลี่ย แต่มีห้องเดียวที่สูงกว่า ห้อง 6/3 จึงน่าจะต้องสูงกว่าเส้นค่าเฉลี่ยพอสมควร"
      },
      {
        "kind": "calc",
        "prompt": "ห้อง 6/3 ยืมหนังสือกี่เล่ม",
        "choices": [
          "50",
          "41",
          "48"
        ],
        "answer": 1,
        "hints": [
          "บวก 4 ห้องที่อ่านได้: 42 + 35 + 48 + 40",
          "ได้ 165 แล้วนำ 215 − 165"
        ],
        "explain": "ผลรวม 4 ห้องที่อ่านได้ = 42 + 35 + 48 + 40 = 165 เล่ม<br>ห้อง 6/3 = 215 − 165 = <b>50 เล่ม</b><br>ตรวจ: 42 + 35 + 50 + 48 + 40 = 215 และ 215 ÷ 5 = 43 ตรงกับโจทย์<br>41 มาจากการเฉลี่ย 4 ห้องที่อ่านได้ (165 ÷ 4 ได้ประมาณ 41) ซึ่งไม่ใช่วิธีที่ถูก",
        "fig": "<svg viewBox=\"0 0 320 184\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แผนภูมิแท่ง ห้อง 6/3 ยืม 50 เล่ม\"><text x=\"160\" y=\"14\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">จำนวนหนังสือที่ยืม (เล่ม)</text><text x=\"190\" y=\"34\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">ห้อง 6/3 = 215 − 165 = 50 เล่ม</text><rect x=\"76\" y=\"76\" width=\"32\" height=\"84\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"92\" y=\"152\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">42</text><text x=\"92\" y=\"176\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">6/1</text><rect x=\"124\" y=\"90\" width=\"32\" height=\"70\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"140\" y=\"152\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">35</text><text x=\"140\" y=\"176\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">6/2</text><rect x=\"172\" y=\"60\" width=\"32\" height=\"100\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"188\" y=\"152\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">50</text><text x=\"188\" y=\"176\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">6/3</text><rect x=\"220\" y=\"64\" width=\"32\" height=\"96\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"236\" y=\"152\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">48</text><text x=\"236\" y=\"176\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">6/4</text><rect x=\"268\" y=\"80\" width=\"32\" height=\"80\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"284\" y=\"152\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">40</text><text x=\"284\" y=\"176\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">6/5</text><line x1=\"70\" y1=\"160\" x2=\"314\" y2=\"160\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"66\" y1=\"74\" x2=\"314\" y2=\"74\" stroke=\"#c0392b\" stroke-width=\"1.8\" stroke-dasharray=\"5 4\"/><text x=\"4\" y=\"68\" font-size=\"13\" text-anchor=\"start\" fill=\"#c0392b\" font-weight=\"bold\">เฉลี่ย</text><text x=\"4\" y=\"86\" font-size=\"13\" text-anchor=\"start\" fill=\"#c0392b\" font-weight=\"bold\">43</text></svg>"
      },
      {
        "kind": "calc",
        "prompt": "ห้อง 6/3 ยืมมากกว่าห้องที่ยืมน้อยที่สุดกี่เล่ม",
        "choices": [
          "7",
          "8",
          "15",
          "50"
        ],
        "answer": 3,
        "hints": [
          "หาห้องที่แท่งเตี้ยที่สุดในแผนภูมิก่อน",
          "ห้อง 6/2 ยืมน้อยที่สุด 35 เล่ม นำ 50 − 35"
        ],
        "explain": "ห้องที่ยืมน้อยที่สุดคือห้อง 6/2 ยืม 35 เล่ม (แท่งเตี้ยที่สุด)<br>ผลต่าง = 50 − 35 = <b>15 เล่ม</b><br>7 ผิดเพราะนำไปลบกับค่าเฉลี่ย (50 − 43) ส่วน 8 ผิดเพราะลบกับห้อง 6/1 (50 − 42) ซึ่งไม่ใช่ห้องที่น้อยที่สุด และ 50 คือจำนวนของห้อง 6/3 ยังไม่ได้หาผลต่าง",
        "fig": "<svg viewBox=\"0 0 320 184\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แผนภูมิแท่ง ห้อง 6/3 ยืม 50 เล่ม ห้อง 6/2 ยืมน้อยที่สุด 35 เล่ม ต่างกัน 15 เล่ม\"><text x=\"160\" y=\"14\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">จำนวนหนังสือที่ยืม (เล่ม)</text><text x=\"190\" y=\"34\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">50 − 35 = 15 เล่ม</text><rect x=\"76\" y=\"76\" width=\"32\" height=\"84\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"92\" y=\"152\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">42</text><text x=\"92\" y=\"176\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">6/1</text><rect x=\"124\" y=\"90\" width=\"32\" height=\"70\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"140\" y=\"152\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">35</text><text x=\"140\" y=\"176\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">6/2</text><rect x=\"172\" y=\"60\" width=\"32\" height=\"100\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"188\" y=\"152\" font-size=\"13\" text-anchor=\"middle\" fill=\"#c0392b\" font-weight=\"bold\">50</text><text x=\"188\" y=\"176\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">6/3</text><rect x=\"220\" y=\"64\" width=\"32\" height=\"96\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"236\" y=\"152\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">48</text><text x=\"236\" y=\"176\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">6/4</text><rect x=\"268\" y=\"80\" width=\"32\" height=\"80\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"284\" y=\"152\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1B2540\" font-weight=\"bold\">40</text><text x=\"284\" y=\"176\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1B2540\">6/5</text><line x1=\"70\" y1=\"160\" x2=\"314\" y2=\"160\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"66\" y1=\"74\" x2=\"314\" y2=\"74\" stroke=\"#c0392b\" stroke-width=\"1.8\" stroke-dasharray=\"5 4\"/><text x=\"4\" y=\"68\" font-size=\"13\" text-anchor=\"start\" fill=\"#c0392b\" font-weight=\"bold\">เฉลี่ย</text><text x=\"4\" y=\"86\" font-size=\"13\" text-anchor=\"start\" fill=\"#c0392b\" font-weight=\"bold\">43</text></svg>"
      }
    ],
    "answer": "15 เล่ม",
    "recap": [
      "ผลรวม 5 ห้อง = 43 × 5 = 215 เล่ม",
      "4 ห้องที่อ่านได้รวม 42 + 35 + 48 + 40 = 165 เล่ม",
      "ห้อง 6/3 = 215 − 165 = 50 เล่ม",
      "มากกว่าห้องที่น้อยที่สุด (35 เล่ม) อยู่ 50 − 35 = 15 เล่ม"
    ],
    "trap": "หาห้อง 6/3 ได้ 50 แล้วตอบเลย ทั้งที่โจทย์ถามผลต่างกับห้องที่ยืมน้อยที่สุด และตอนคูณกลับเป็นผลรวมต้องคูณด้วย 5 ห้อง ไม่ใช่ 4"
  }
);
