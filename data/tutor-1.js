// ติวเข้มคณิต ชุดที่ 1: ร้อยละ / อัตราส่วน / เศษส่วนของจำนวน / ระยะทาง เวลา อัตราเร็ว
// ข้อที่ 1 ของแต่ละแบบหยิบจากคลังของเว็บเอง (data/bodin-math.js) ถ้ามี ref ส่วนข้ออื่นแต่งขึ้นใหม่ทั้งหมด
window.TUTOR = window.TUTOR || {};
(window.TUTOR.types = window.TUTOR.types || []).push(
  {
    "id": "percent",
    "name": "ร้อยละ ลดราคา กำไรขาดทุน",
    "signal": [
      "ลด ...%",
      "กำไร ...%",
      "ขาดทุน",
      "คิดเป็นร้อยละ",
      "...% ของ ..."
    ],
    "idea": "ร้อยละ คือการแบ่งของทั้งหมดเป็น <b>100 ช่องเท่า ๆ กัน</b> เช่น 20% คือ 20 ช่องจาก 100 ช่อง ก่อนคิดเลขให้ถามตัวเองว่า <b>100% คือของอะไร</b> (ลดราคาคิดจากราคาป้าย กำไรขาดทุนคิดจากราคาทุน)",
    "method": [
      "หาให้เจอว่า 100% คืออะไร (ราคาป้าย หรือราคาทุน)",
      "หา 1% (หารด้วย 100) หรือ 10% (หารด้วย 10) ก่อน",
      "คูณให้ได้ร้อยละที่ต้องการ จะได้คำตอบเป็นบาท",
      "อ่านคำถามอีกรอบ ว่าถามส่วนที่ลด เงินที่จ่าย หรือร้อยละ"
    ],
    "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แท่ง 10 ช่อง ช่องละ 10 เปอร์เซ็นต์ ลด 20 เปอร์เซ็นต์ จ่าย 80 เปอร์เซ็นต์\"><line x1=\"20\" y1=\"48\" x2=\"300\" y2=\"48\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"20\" y1=\"44\" x2=\"20\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"300\" y1=\"44\" x2=\"300\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"160\" y=\"41\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ทั้งหมด = 100% แบ่ง 10 ช่อง ช่องละ 10%</text><rect x=\"20\" y=\"62\" width=\"28\" height=\"38\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"48\" y=\"62\" width=\"28\" height=\"38\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"76\" y=\"62\" width=\"28\" height=\"38\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"104\" y=\"62\" width=\"28\" height=\"38\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"132\" y=\"62\" width=\"28\" height=\"38\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"160\" y=\"62\" width=\"28\" height=\"38\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"188\" y=\"62\" width=\"28\" height=\"38\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"216\" y=\"62\" width=\"28\" height=\"38\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"244\" y=\"62\" width=\"28\" height=\"38\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"272\" y=\"62\" width=\"28\" height=\"38\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"20\" y1=\"114\" x2=\"76\" y2=\"114\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"20\" y1=\"110\" x2=\"20\" y2=\"118\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"76\" y1=\"110\" x2=\"76\" y2=\"118\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"48\" y=\"131\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">ลด 20%</text><line x1=\"76\" y1=\"114\" x2=\"300\" y2=\"114\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"76\" y1=\"110\" x2=\"76\" y2=\"118\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"300\" y1=\"110\" x2=\"300\" y2=\"118\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"188\" y=\"131\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">จ่าย 80%</text></svg>",
    "trap": "คิดส่วนลดเป็นบาทได้แล้วรีบตอบเลย ทั้งที่โจทย์ถาม<b>เงินที่ต้องจ่าย</b> และอีกจุดคือเอาเปอร์เซ็นต์ไปลบกับจำนวนบาทตรง ๆ ซึ่งทำไม่ได้ เพราะเป็นคนละหน่วย",
    "topics": {
      "bd-math": [
        "อัตราส่วนและร้อยละ"
      ],
      "ss-math": [
        "อัตราส่วนและร้อยละ"
      ]
    }
  },
  {
    "id": "ratio",
    "name": "อัตราส่วนและสัดส่วน",
    "signal": [
      "อัตราส่วน a : b",
      "... ต่อ ...",
      "แบ่งตามอัตราส่วน",
      "มากกว่ากันอยู่",
      "รวมกันทั้งหมด"
    ],
    "idea": "อัตราส่วน 3 : 5 แปลว่า ฝ่ายหนึ่งมี <b>3 ช่อง</b> อีกฝ่ายมี <b>5 ช่อง</b> โดยทุกช่อง<b>ใหญ่เท่ากัน</b> ถ้ารู้ว่า 1 ช่องเท่ากับเท่าไร ก็หาได้ทุกอย่าง",
    "method": [
      "วาดแท่งตามอัตราส่วน แบ่งเป็นช่องเท่า ๆ กัน",
      "ดูว่าตัวเลขที่โจทย์ให้ ตรงกับกี่ช่อง (ของฝ่ายเดียว ผลรวม หรือผลต่าง)",
      "หารเพื่อหาว่า 1 ช่องเท่ากับเท่าไร",
      "คูณด้วยจำนวนช่องของสิ่งที่โจทย์ถาม"
    ],
    "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แท่งอัตราส่วน ก ต่อ ข เท่ากับ 3 ต่อ 5 ทุกช่องใหญ่เท่ากัน\"><text x=\"160\" y=\"22\" font-size=\"15\" fill=\"#1B2540\" text-anchor=\"middle\" font-weight=\"bold\">ก : ข = 3 : 5</text><text x=\"34\" y=\"66\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\" font-weight=\"bold\">ก</text><rect x=\"50\" y=\"45\" width=\"34\" height=\"32\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"84\" y=\"45\" width=\"34\" height=\"32\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"118\" y=\"45\" width=\"34\" height=\"32\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"34\" y=\"116\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\" font-weight=\"bold\">ข</text><rect x=\"50\" y=\"95\" width=\"34\" height=\"32\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"84\" y=\"95\" width=\"34\" height=\"32\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"118\" y=\"95\" width=\"34\" height=\"32\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"152\" y=\"95\" width=\"34\" height=\"32\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"186\" y=\"95\" width=\"34\" height=\"32\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"224\" y=\"66\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">ต่างกัน 2 ช่อง</text><text x=\"160\" y=\"156\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">รวมกัน 3 + 5 = 8 ช่อง ทุกช่องใหญ่เท่ากัน</text></svg>",
    "trap": "เอาตัวเลขที่โจทย์ให้ไปหารด้วยจำนวนช่อง<b>ผิดชุด</b> เช่น โจทย์ให้ผลต่าง แต่ไปหารด้วยช่องรวม ต้องถามก่อนเสมอว่า ตัวเลขนี้เป็นของกี่ช่อง",
    "topics": {
      "bd-math": [
        "อัตราส่วนและร้อยละ"
      ],
      "ss-math": [
        "อัตราส่วนและร้อยละ"
      ]
    }
  },
  {
    "id": "fraction",
    "name": "เศษส่วนของจำนวน (ใช้ไป เหลือเท่าไร)",
    "signal": [
      "ใช้ไป ... ของ",
      "เหลืออีก",
      "... ของที่เหลือ",
      "ตอนแรกมีเท่าไร",
      "ทั้งหมดเท่าไร"
    ],
    "idea": "<b>ตัวส่วน</b>บอกว่าแบ่งของทั้งหมดเป็นกี่ช่องเท่า ๆ กัน <b>ตัวเศษ</b>บอกว่าพูดถึงกี่ช่อง เช่น ใช้ไป <sup>3</sup>/<sub>8</sub> คือแบ่ง 8 ช่อง ใช้ไป 3 ช่อง จึงเหลือ 5 ช่อง",
    "method": [
      "วาดแท่ง 1 แท่ง แบ่งเป็นช่องตามตัวส่วน",
      "แรเงาส่วนที่ใช้ไปตามตัวเศษ ช่องที่ไม่แรเงาคือส่วนที่เหลือ",
      "ดูว่าตัวเลขที่โจทย์ให้ ตรงกับกี่ช่อง แล้วหา 1 ช่อง",
      "คูณด้วยจำนวนช่องของสิ่งที่โจทย์ถาม"
    ],
    "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แท่ง 8 ช่อง แรเงา 3 ช่องคือใช้ไป 3 ส่วน 8 เหลือ 5 ส่วน 8\"><line x1=\"24\" y1=\"50\" x2=\"296\" y2=\"50\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"24\" y1=\"46\" x2=\"24\" y2=\"54\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"296\" y1=\"46\" x2=\"296\" y2=\"54\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"160\" y=\"43\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ทั้งหมด แบ่ง 8 ช่องเท่า ๆ กัน</text><rect x=\"24\" y=\"64\" width=\"34\" height=\"40\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"58\" y=\"64\" width=\"34\" height=\"40\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"92\" y=\"64\" width=\"34\" height=\"40\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"126\" y=\"64\" width=\"34\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"160\" y=\"64\" width=\"34\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"194\" y=\"64\" width=\"34\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"228\" y=\"64\" width=\"34\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"262\" y=\"64\" width=\"34\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"24\" y1=\"118\" x2=\"126\" y2=\"118\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"24\" y1=\"114\" x2=\"24\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"126\" y1=\"114\" x2=\"126\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"75\" y=\"135\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">ใช้ไป 3/8</text><line x1=\"126\" y1=\"118\" x2=\"296\" y2=\"118\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"126\" y1=\"114\" x2=\"126\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"296\" y1=\"114\" x2=\"296\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"211\" y=\"135\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">เหลือ 5/8</text></svg>",
    "trap": "คำว่า <b>ของที่เหลือ</b> ไม่ได้คิดจากของทั้งหมด ต้องคิดจากส่วนที่เหลืออยู่ตอนนั้น และอย่าลืมดูว่าโจทย์ถามส่วนที่<b>ใช้ไป</b>หรือส่วนที่<b>เหลือ</b>",
    "topics": {
      "bd-math": [
        "เศษส่วนและทศนิยม"
      ],
      "ss-math": [
        "เศษส่วนและทศนิยม"
      ]
    }
  },
  {
    "id": "speed",
    "name": "ระยะทาง เวลา อัตราเร็ว และการแปลงหน่วย",
    "signal": [
      "กิโลเมตรต่อชั่วโมง",
      "ใช้เวลาเดินทาง",
      "ระยะทาง",
      "ออกเวลา ... ถึงเวลา ...",
      "หน่วยไม่เหมือนกัน"
    ],
    "idea": "อัตราเร็ว 60 กิโลเมตรต่อชั่วโมง แปลว่า <b>ทุก 1 ชั่วโมงไปได้ 60 กิโลเมตร</b> จึงได้ ระยะทาง = อัตราเร็ว × เวลา และก่อนคิดเลขต้อง<b>ทำหน่วยให้เหมือนกัน</b>ก่อนเสมอ",
    "method": [
      "วาดเส้นทาง แล้วเขียนสิ่งที่รู้ลงไป: ระยะทาง เวลา อัตราเร็ว",
      "ทำหน่วยให้เหมือนกัน เช่น นาทีเป็นชั่วโมง เมตรเป็นเซนติเมตร",
      "เลือกวิธี: ระยะทาง = อัตราเร็ว × เวลา หรือ อัตราเร็ว = ระยะทาง ÷ เวลา",
      "คิดเลข แล้วดูว่าคำตอบสมเหตุสมผลไหม"
    ],
    "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"เส้นทาง ทุก 1 ชั่วโมงไปได้ 60 กิโลเมตร 3 ชั่วโมงไปได้ 180 กิโลเมตร\"><text x=\"160\" y=\"28\" font-size=\"15\" fill=\"#1B2540\" text-anchor=\"middle\" font-weight=\"bold\">ทุก 1 ชั่วโมง ไปได้ 60 กม.</text><line x1=\"30\" y1=\"90\" x2=\"270\" y2=\"90\" stroke=\"#1B2540\" stroke-width=\"3\"/><line x1=\"30\" y1=\"82\" x2=\"30\" y2=\"98\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"110\" y1=\"82\" x2=\"110\" y2=\"98\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"190\" y1=\"82\" x2=\"190\" y2=\"98\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"270\" y1=\"82\" x2=\"270\" y2=\"98\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"70\" y=\"78\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">60 กม.</text><text x=\"150\" y=\"78\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">60 กม.</text><text x=\"230\" y=\"78\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">60 กม.</text><text x=\"30\" y=\"116\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">เริ่ม</text><text x=\"110\" y=\"116\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">1 ชม.</text><text x=\"190\" y=\"116\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">2 ชม.</text><text x=\"270\" y=\"116\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">3 ชม.</text><text x=\"160\" y=\"154\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">3 ชั่วโมง ไปได้ 60 × 3 = 180 กม.</text></svg>",
    "trap": "เอาตัวเลขมาคูณหารกันทั้งที่หน่วยยังไม่เหมือนกัน เช่น 2 ชั่วโมง 30 นาที <b>ไม่ใช่</b> 2.3 ชั่วโมง แต่เป็น 2.5 ชั่วโมง เพราะ 30 นาทีคือครึ่งชั่วโมง",
    "topics": {
      "bd-math": [
        "การวัด หน่วย และเวลา"
      ]
    }
  }
);
(window.TUTOR.problems = window.TUTOR.problems || []).push(
  {
    "id": "tm-percent-1",
    "type": "percent",
    "level": 1,
    "title": "ร้านไหนลดน้อยที่สุด",
    "src": "แนวบดินทร ชุดที่ 2 ข้อ 9",
    "ref": {
      "sid": "bd-math",
      "qid": "bd-ma-70n2-09"
    },
    "q": "ร้านค้า 4 ร้านลดราคาสินค้า ดังนี้<br>ร้าน A ลด 15% ของราคา 2,400 บาท<br>ร้าน B ลด 12% ของราคา 3,100 บาท<br>ร้าน C ลด 8% ของราคา 4,500 บาท<br>ร้าน D ลด 20% ของราคา 1,750 บาท<br>ร้านใดลดราคาเป็นจำนวนเงิน<b>น้อยที่สุด</b>",
    "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"ร้าน 4 ร้าน แท่งแสดงราคาและส่วนที่ลด ยังไม่รู้ว่าลดกี่บาท\"><text x=\"20\" y=\"18\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ร้าน A ราคา 2,400 บาท ลด 15% = <tspan fill=\"#c0392b\" font-weight=\"bold\">? บาท</tspan></text><rect x=\"20\" y=\"24\" width=\"139\" height=\"14\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"20\" y=\"24\" width=\"21\" height=\"14\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"20\" y=\"58\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ร้าน B ราคา 3,100 บาท ลด 12% = <tspan fill=\"#c0392b\" font-weight=\"bold\">? บาท</tspan></text><rect x=\"20\" y=\"64\" width=\"179\" height=\"14\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"20\" y=\"64\" width=\"21\" height=\"14\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"20\" y=\"98\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ร้าน C ราคา 4,500 บาท ลด 8% = <tspan fill=\"#c0392b\" font-weight=\"bold\">? บาท</tspan></text><rect x=\"20\" y=\"104\" width=\"260\" height=\"14\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"20\" y=\"104\" width=\"21\" height=\"14\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"20\" y=\"138\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ร้าน D ราคา 1,750 บาท ลด 20% = <tspan fill=\"#c0392b\" font-weight=\"bold\">? บาท</tspan></text><rect x=\"20\" y=\"144\" width=\"101\" height=\"14\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"20\" y=\"144\" width=\"20\" height=\"14\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/></svg>",
    "steps": [
      {
        "kind": "ask",
        "prompt": "อ่านบรรทัดสุดท้ายของโจทย์ โจทย์ให้หาอะไร",
        "choices": [
          "ร้านที่ลดเป็นเปอร์เซ็นต์น้อยที่สุด",
          "ร้านที่ลดเป็นจำนวนเงิน (บาท) น้อยที่สุด",
          "ร้านที่ตั้งราคาถูกที่สุด"
        ],
        "answer": 2,
        "hints": [
          "ดูคำที่เป็นตัวหนาในโจทย์ และคำที่อยู่หน้าคำนั้น",
          "โจทย์เขียนว่า ลดราคาเป็น<b>จำนวนเงิน</b>น้อยที่สุด จำนวนเงินมีหน่วยเป็นอะไร"
        ],
        "explain": "โจทย์ถามว่า ร้านใดลดราคาเป็น<b>จำนวนเงิน</b>น้อยที่สุด จำนวนเงินมีหน่วยเป็น<b>บาท</b><br>ถ้าถามเปอร์เซ็นต์น้อยที่สุด เราตอบร้าน C (8%) ได้ทันทีโดยไม่ต้องคิดเลข แต่ข้อนี้ไม่ได้ถามแบบนั้น<br>ดังนั้นเป้าหมายคือ หาให้ได้ว่าแต่ละร้านลดกี่บาท"
      },
      {
        "kind": "plan",
        "prompt": "จะรู้ได้อย่างไรว่าร้านไหนลดเป็นเงินน้อยที่สุด",
        "choices": [
          "ดูว่าร้านไหนเปอร์เซ็นต์น้อยที่สุด แล้วตอบเลย",
          "ดูว่าร้านไหนราคาถูกที่สุด แล้วตอบเลย",
          "คิดส่วนลดเป็นบาทของทุกร้าน แล้วค่อยเทียบกัน"
        ],
        "answer": 3,
        "hints": [
          "ดูในรูป ส่วนที่แรเงาของ 4 ร้านยาวพอ ๆ กัน มองด้วยตาแล้วตัดสินได้ไหม",
          "ส่วนลดเป็นบาทขึ้นกับ 2 อย่างพร้อมกัน คือเปอร์เซ็นต์ และราคา จึงต้องคิดออกมาเป็นบาทก่อน"
        ],
        "explain": "ส่วนลดเป็นบาท = เปอร์เซ็นต์ที่ลด × ราคา จึงขึ้นกับ<b>ทั้งสองอย่าง</b><br>เปอร์เซ็นต์น้อย แต่ราคาแพง ก็อาจลดเป็นเงินเยอะได้ เปอร์เซ็นต์มาก แต่ราคาถูก ก็อาจลดเป็นเงินน้อยได้<br>จึงตัดสินจากเปอร์เซ็นต์อย่างเดียว หรือราคาอย่างเดียวไม่ได้ ต้อง<b>คิดเป็นบาททุกร้าน</b>แล้วค่อยเทียบ"
      },
      {
        "kind": "calc",
        "prompt": "ร้าน A ลด 15% ของราคา 2,400 บาท ลดไปกี่บาท",
        "choices": [
          "36 บาท",
          "360 บาท",
          "2,040 บาท"
        ],
        "answer": 2,
        "hints": [
          "หา 1% ของ 2,400 ก่อน โดยเอา 2,400 ÷ 100",
          "1% ของ 2,400 คือ 24 บาท แล้ว 15% ก็คือ 15 เท่าของ 24"
        ],
        "explain": "100% ของร้าน A คือ 2,400 บาท<br><b>1%</b> = 2,400 ÷ 100 = 24 บาท<br><b>15%</b> = 15 × 24 = <b>360 บาท</b><br>ส่วน 2,040 บาท คือราคาหลังลดแล้ว (2,400 − 360) ไม่ใช่ส่วนลด และ 36 บาทมาจากการเลื่อนจุดทศนิยมเกินไป 1 ตำแหน่ง",
        "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"ร้าน 4 ร้าน แท่งแสดงราคาและส่วนที่ลด ใส่ส่วนลดเป็นบาทของร้าน A\"><text x=\"20\" y=\"18\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ร้าน A ราคา 2,400 บาท ลด 15% = <tspan fill=\"#c0392b\" font-weight=\"bold\">360 บาท</tspan></text><rect x=\"20\" y=\"24\" width=\"139\" height=\"14\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"20\" y=\"24\" width=\"21\" height=\"14\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"20\" y=\"58\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ร้าน B ราคา 3,100 บาท ลด 12% = <tspan fill=\"#c0392b\" font-weight=\"bold\">? บาท</tspan></text><rect x=\"20\" y=\"64\" width=\"179\" height=\"14\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"20\" y=\"64\" width=\"21\" height=\"14\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"20\" y=\"98\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ร้าน C ราคา 4,500 บาท ลด 8% = <tspan fill=\"#c0392b\" font-weight=\"bold\">? บาท</tspan></text><rect x=\"20\" y=\"104\" width=\"260\" height=\"14\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"20\" y=\"104\" width=\"21\" height=\"14\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"20\" y=\"138\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ร้าน D ราคา 1,750 บาท ลด 20% = <tspan fill=\"#c0392b\" font-weight=\"bold\">? บาท</tspan></text><rect x=\"20\" y=\"144\" width=\"101\" height=\"14\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"20\" y=\"144\" width=\"20\" height=\"14\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/></svg>"
      },
      {
        "kind": "calc",
        "prompt": "ร้าน B ลด 12% ของ 3,100 บาท และร้าน C ลด 8% ของ 4,500 บาท ลดร้านละกี่บาท",
        "choices": [
          "ร้าน B 372 บาท ร้าน C 360 บาท",
          "ร้าน B 360 บาท ร้าน C 372 บาท",
          "ร้าน B 37.2 บาท ร้าน C 36 บาท"
        ],
        "answer": 1,
        "hints": [
          "ทำแบบเดียวกับร้าน A คือหา 1% ของแต่ละร้านก่อน",
          "1% ของ 3,100 คือ 31 บาท และ 1% ของ 4,500 คือ 45 บาท แล้วคูณด้วย 12 และ 8"
        ],
        "explain": "<b>ร้าน B</b> 1% = 3,100 ÷ 100 = 31 บาท ดังนั้น 12% = 12 × 31 = <b>372 บาท</b><br><b>ร้าน C</b> 1% = 4,500 ÷ 100 = 45 บาท ดังนั้น 8% = 8 × 45 = <b>360 บาท</b><br>สังเกตว่าร้าน C เปอร์เซ็นต์น้อยที่สุด (8%) แต่ลดเป็นเงินเท่ากับร้าน A พอดี เพราะราคาแพงกว่า",
        "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"ร้าน 4 ร้าน แท่งแสดงราคาและส่วนที่ลด ใส่ส่วนลดเป็นบาทของร้าน A B C\"><text x=\"20\" y=\"18\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ร้าน A ราคา 2,400 บาท ลด 15% = <tspan fill=\"#c0392b\" font-weight=\"bold\">360 บาท</tspan></text><rect x=\"20\" y=\"24\" width=\"139\" height=\"14\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"20\" y=\"24\" width=\"21\" height=\"14\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"20\" y=\"58\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ร้าน B ราคา 3,100 บาท ลด 12% = <tspan fill=\"#c0392b\" font-weight=\"bold\">372 บาท</tspan></text><rect x=\"20\" y=\"64\" width=\"179\" height=\"14\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"20\" y=\"64\" width=\"21\" height=\"14\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"20\" y=\"98\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ร้าน C ราคา 4,500 บาท ลด 8% = <tspan fill=\"#c0392b\" font-weight=\"bold\">360 บาท</tspan></text><rect x=\"20\" y=\"104\" width=\"260\" height=\"14\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"20\" y=\"104\" width=\"21\" height=\"14\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"20\" y=\"138\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ร้าน D ราคา 1,750 บาท ลด 20% = <tspan fill=\"#c0392b\" font-weight=\"bold\">? บาท</tspan></text><rect x=\"20\" y=\"144\" width=\"101\" height=\"14\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"20\" y=\"144\" width=\"20\" height=\"14\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/></svg>"
      },
      {
        "kind": "calc",
        "prompt": "คิดร้าน D (ลด 20% ของ 1,750 บาท) แล้วเทียบทั้ง 4 ร้าน ร้านใดลดเป็นเงินน้อยที่สุด",
        "choices": [
          "ร้าน A",
          "ร้าน B",
          "ร้าน C",
          "ร้าน D"
        ],
        "answer": 4,
        "hints": [
          "20% คือ 2 เท่าของ 10% และ 10% ของ 1,750 คือ 1,750 ÷ 10",
          "10% ของ 1,750 คือ 175 บาท ดังนั้น 20% คือ 350 บาท แล้วเทียบกับ 360, 372, 360"
        ],
        "explain": "<b>ร้าน D</b> 10% = 1,750 ÷ 10 = 175 บาท ดังนั้น 20% = 2 × 175 = <b>350 บาท</b><br>เรียงส่วนลด: A 360 บาท, B 372 บาท, C 360 บาท, D 350 บาท<br>น้อยที่สุดคือ <b>ร้าน D</b><br>ร้าน D ลดเปอร์เซ็นต์มากที่สุด แต่ราคาตั้งต้นถูกที่สุด เลยลดเป็นเงินน้อยที่สุด",
        "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"ร้าน 4 ร้าน แท่งแสดงราคาและส่วนที่ลด ใส่ส่วนลดเป็นบาทของร้าน A B C D\"><text x=\"20\" y=\"18\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ร้าน A ราคา 2,400 บาท ลด 15% = <tspan fill=\"#c0392b\" font-weight=\"bold\">360 บาท</tspan></text><rect x=\"20\" y=\"24\" width=\"139\" height=\"14\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"20\" y=\"24\" width=\"21\" height=\"14\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"20\" y=\"58\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ร้าน B ราคา 3,100 บาท ลด 12% = <tspan fill=\"#c0392b\" font-weight=\"bold\">372 บาท</tspan></text><rect x=\"20\" y=\"64\" width=\"179\" height=\"14\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"20\" y=\"64\" width=\"21\" height=\"14\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"20\" y=\"98\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ร้าน C ราคา 4,500 บาท ลด 8% = <tspan fill=\"#c0392b\" font-weight=\"bold\">360 บาท</tspan></text><rect x=\"20\" y=\"104\" width=\"260\" height=\"14\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"20\" y=\"104\" width=\"21\" height=\"14\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"20\" y=\"138\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ร้าน D ราคา 1,750 บาท ลด 20% = <tspan fill=\"#c0392b\" font-weight=\"bold\">350 บาท</tspan></text><rect x=\"20\" y=\"144\" width=\"101\" height=\"14\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"20\" y=\"144\" width=\"20\" height=\"14\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/></svg>"
      }
    ],
    "answer": "ร้าน D (ลด 350 บาท)",
    "recap": [
      "ร้าน A: 15% ของ 2,400 = 15 × 24 = 360 บาท",
      "ร้าน B: 12 × 31 = 372 บาท และร้าน C: 8 × 45 = 360 บาท",
      "ร้าน D: 20% ของ 1,750 = 2 × 175 = 350 บาท น้อยที่สุด"
    ],
    "trap": "ร้าน D ลดเปอร์เซ็นต์<b>มากที่สุด</b> แต่ลดเป็นเงิน<b>น้อยที่สุด</b> ห้ามตัดสินจากเปอร์เซ็นต์อย่างเดียว ต้องคูณออกมาเป็นบาทก่อน"
  },
  {
    "id": "tm-percent-2",
    "type": "percent",
    "level": 2,
    "title": "กระเป๋าลดราคา 20%",
    "src": "โจทย์ฝึกเพิ่ม",
    "q": "กระเป๋านักเรียนใบหนึ่งติดป้ายราคา 450 บาท ร้านลดราคาให้ 20% ต้นข้าวซื้อกระเป๋าใบนี้ ต้องจ่ายเงินกี่บาท",
    "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แท่งราคาป้าย 450 บาท แบ่ง 10 ช่อง แรเงา 2 ช่องคือส่วนลด 20 เปอร์เซ็นต์\"><line x1=\"25\" y1=\"52\" x2=\"295\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"25\" y1=\"48\" x2=\"25\" y2=\"56\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"295\" y1=\"48\" x2=\"295\" y2=\"56\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"160\" y=\"45\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ราคาป้าย 450 บาท = 100%</text><rect x=\"25\" y=\"66\" width=\"27\" height=\"40\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"52\" y=\"66\" width=\"27\" height=\"40\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"79\" y=\"66\" width=\"27\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"106\" y=\"66\" width=\"27\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"133\" y=\"66\" width=\"27\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"160\" y=\"66\" width=\"27\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"187\" y=\"66\" width=\"27\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"214\" y=\"66\" width=\"27\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"241\" y=\"66\" width=\"27\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"268\" y=\"66\" width=\"27\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"25\" y1=\"120\" x2=\"79\" y2=\"120\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"25\" y1=\"116\" x2=\"25\" y2=\"124\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"79\" y1=\"116\" x2=\"79\" y2=\"124\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"52\" y=\"137\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">ลด 20%</text><line x1=\"79\" y1=\"120\" x2=\"295\" y2=\"120\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"79\" y1=\"116\" x2=\"79\" y2=\"124\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"295\" y1=\"116\" x2=\"295\" y2=\"124\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"187\" y=\"137\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">จ่าย ? บาท</text></svg>",
    "steps": [
      {
        "kind": "ask",
        "prompt": "โจทย์ถามหาอะไร",
        "choices": [
          "ส่วนลดกี่บาท",
          "ราคาป้ายกี่บาท",
          "เงินที่ต้องจ่ายหลังลดราคา"
        ],
        "answer": 3,
        "hints": [
          "อ่านประโยคสุดท้ายของโจทย์",
          "โจทย์ถามว่า ต้อง<b>จ่าย</b>เงินกี่บาท ซึ่งเป็นเงินหลังหักส่วนลดแล้ว"
        ],
        "explain": "ประโยคสุดท้ายถามว่า ต้นข้าว<b>ต้องจ่ายเงินกี่บาท</b><br>ราคาป้าย 450 บาท โจทย์ให้มาแล้ว ไม่ต้องหา ส่วนลดกี่บาทเป็นแค่<b>ผลระหว่างทาง</b> ที่ต้องหาก่อนจะไปถึงคำตอบ<br>ในรูปคือส่วนที่เขียนว่า จ่าย ? บาท"
      },
      {
        "kind": "given",
        "prompt": "คำว่า ลด 20% ในข้อนี้ คือ 20% ของอะไร",
        "choices": [
          "ของราคาป้าย 450 บาท",
          "ของเงินที่ต้องจ่าย",
          "ของเงิน 100 บาท"
        ],
        "answer": 1,
        "hints": [
          "ร้านลดราคาจากราคาไหน",
          "การลดราคาคิดจากราคาที่ติดป้ายเสมอ ราคาป้ายจึงเป็น 100%"
        ],
        "explain": "ร้านลดราคาจาก<b>ราคาป้าย</b> ดังนั้นราคาป้าย 450 บาท คือ 100% หรือทั้งแท่งในรูป<br>ลด 20% คือเอาออก 20 ส่วนจาก 100 ส่วนของ 450 บาท<br>ไม่ใช่ลด 20 บาท และไม่ใช่ 20% ของ 100 บาท เพราะของข้อนี้ราคา 450 บาท ไม่ใช่ 100 บาท"
      },
      {
        "kind": "calc",
        "prompt": "ในรูปแบ่งราคาป้ายเป็น 10 ช่อง ช่องละ 10% แล้ว 10% ของ 450 บาท เท่ากับกี่บาท",
        "choices": [
          "4.5 บาท",
          "45 บาท",
          "90 บาท"
        ],
        "answer": 2,
        "hints": [
          "10% คือ 1 ช่องจาก 10 ช่อง จึงเอา 450 ไปแบ่ง 10 ส่วนเท่า ๆ กัน",
          "450 ÷ 10 ได้เท่าไร (ตัดเลข 0 ออก 1 ตัว)"
        ],
        "explain": "10% คือ 10 จาก 100 หรือ <b>1 ช่องจาก 10 ช่อง</b><br>450 ÷ 10 = <b>45 บาท</b><br>ส่วน 4.5 บาท คือ 1% (หารด้วย 100) และ 90 บาท คือ 20% ซึ่งยังไม่ได้ถามในขั้นนี้<br>การหา 10% ก่อนช่วยให้คิดในใจได้ง่าย เพราะแค่ตัด 0 ออก 1 ตัว",
        "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แท่งราคาป้าย 450 บาท แบ่ง 10 ช่อง แรเงา 2 ช่องคือส่วนลด 20 เปอร์เซ็นต์\"><line x1=\"25\" y1=\"52\" x2=\"295\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"25\" y1=\"48\" x2=\"25\" y2=\"56\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"295\" y1=\"48\" x2=\"295\" y2=\"56\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"160\" y=\"45\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ราคาป้าย 450 บาท = 100%</text><rect x=\"25\" y=\"66\" width=\"27\" height=\"40\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"38.5\" y=\"91\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">45</text><rect x=\"52\" y=\"66\" width=\"27\" height=\"40\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"65.5\" y=\"91\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">45</text><rect x=\"79\" y=\"66\" width=\"27\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"92.5\" y=\"91\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">45</text><rect x=\"106\" y=\"66\" width=\"27\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"119.5\" y=\"91\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">45</text><rect x=\"133\" y=\"66\" width=\"27\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"146.5\" y=\"91\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">45</text><rect x=\"160\" y=\"66\" width=\"27\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"173.5\" y=\"91\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">45</text><rect x=\"187\" y=\"66\" width=\"27\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"200.5\" y=\"91\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">45</text><rect x=\"214\" y=\"66\" width=\"27\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"227.5\" y=\"91\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">45</text><rect x=\"241\" y=\"66\" width=\"27\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"254.5\" y=\"91\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">45</text><rect x=\"268\" y=\"66\" width=\"27\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"281.5\" y=\"91\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">45</text><line x1=\"25\" y1=\"120\" x2=\"79\" y2=\"120\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"25\" y1=\"116\" x2=\"25\" y2=\"124\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"79\" y1=\"116\" x2=\"79\" y2=\"124\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"52\" y=\"137\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">ลด 20%</text><line x1=\"79\" y1=\"120\" x2=\"295\" y2=\"120\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"79\" y1=\"116\" x2=\"79\" y2=\"124\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"295\" y1=\"116\" x2=\"295\" y2=\"124\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"187\" y=\"137\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">จ่าย ? บาท</text></svg>"
      },
      {
        "kind": "calc",
        "prompt": "ส่วนลด 20% เป็นเงินกี่บาท",
        "choices": [
          "90 บาท",
          "20 บาท",
          "45 บาท"
        ],
        "answer": 1,
        "hints": [
          "20% คือกี่ช่องในรูป",
          "20% คือ 2 ช่อง ช่องละ 45 บาท"
        ],
        "explain": "20% คือ <b>2 ช่อง</b> (ส่วนที่แรเงา) ช่องละ 45 บาท<br>2 × 45 = <b>90 บาท</b><br>ส่วน 20 บาทผิด เพราะ 20 เป็นเปอร์เซ็นต์ ยังไม่ใช่จำนวนบาท",
        "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แท่งราคาป้าย 450 บาท แบ่ง 10 ช่อง แรเงา 2 ช่องคือส่วนลด 20 เปอร์เซ็นต์\"><line x1=\"25\" y1=\"52\" x2=\"295\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"25\" y1=\"48\" x2=\"25\" y2=\"56\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"295\" y1=\"48\" x2=\"295\" y2=\"56\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"160\" y=\"45\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ราคาป้าย 450 บาท = 100%</text><rect x=\"25\" y=\"66\" width=\"27\" height=\"40\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"38.5\" y=\"91\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">45</text><rect x=\"52\" y=\"66\" width=\"27\" height=\"40\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"65.5\" y=\"91\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">45</text><rect x=\"79\" y=\"66\" width=\"27\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"92.5\" y=\"91\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">45</text><rect x=\"106\" y=\"66\" width=\"27\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"119.5\" y=\"91\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">45</text><rect x=\"133\" y=\"66\" width=\"27\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"146.5\" y=\"91\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">45</text><rect x=\"160\" y=\"66\" width=\"27\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"173.5\" y=\"91\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">45</text><rect x=\"187\" y=\"66\" width=\"27\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"200.5\" y=\"91\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">45</text><rect x=\"214\" y=\"66\" width=\"27\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"227.5\" y=\"91\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">45</text><rect x=\"241\" y=\"66\" width=\"27\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"254.5\" y=\"91\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">45</text><rect x=\"268\" y=\"66\" width=\"27\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"281.5\" y=\"91\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">45</text><line x1=\"25\" y1=\"120\" x2=\"79\" y2=\"120\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"25\" y1=\"116\" x2=\"25\" y2=\"124\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"79\" y1=\"116\" x2=\"79\" y2=\"124\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"52\" y=\"137\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">ลด 90 บาท</text><line x1=\"79\" y1=\"120\" x2=\"295\" y2=\"120\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"79\" y1=\"116\" x2=\"79\" y2=\"124\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"295\" y1=\"116\" x2=\"295\" y2=\"124\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"187\" y=\"137\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">จ่าย ? บาท</text></svg>"
      },
      {
        "kind": "calc",
        "prompt": "ต้นข้าวต้องจ่ายเงินกี่บาท",
        "choices": [
          "90 บาท",
          "430 บาท",
          "360 บาท",
          "540 บาท"
        ],
        "answer": 3,
        "hints": [
          "ลดราคาแปลว่าจ่ายน้อยลง ต้องเอาส่วนลดไปทำอะไรกับราคาป้าย",
          "450 − 90 ได้เท่าไร หรือนับช่องที่ไม่แรเงา 8 ช่อง ช่องละ 45 บาท"
        ],
        "explain": "เงินที่จ่าย = ราคาป้าย − ส่วนลด = 450 − 90 = <b>360 บาท</b><br>ตรวจอีกทาง: จ่าย 80% คือ 8 ช่อง ได้ 8 × 45 = 360 บาท ตรงกัน<br>ตัวเลือก 90 บาทคือส่วนลด ยังไม่ใช่เงินที่จ่าย ตัวเลือก 430 มาจาก 450 − 20 ซึ่งเอาเปอร์เซ็นต์ไปลบกับบาท และ 540 มาจากการบวกส่วนลดเข้าไป ทั้งที่ลดราคาต้องจ่ายน้อยลง",
        "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แท่งราคาป้าย 450 บาท แบ่ง 10 ช่อง แรเงา 2 ช่องคือส่วนลด 20 เปอร์เซ็นต์\"><line x1=\"25\" y1=\"52\" x2=\"295\" y2=\"52\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"25\" y1=\"48\" x2=\"25\" y2=\"56\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"295\" y1=\"48\" x2=\"295\" y2=\"56\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"160\" y=\"45\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ราคาป้าย 450 บาท = 100%</text><rect x=\"25\" y=\"66\" width=\"27\" height=\"40\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"38.5\" y=\"91\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">45</text><rect x=\"52\" y=\"66\" width=\"27\" height=\"40\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"65.5\" y=\"91\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">45</text><rect x=\"79\" y=\"66\" width=\"27\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"92.5\" y=\"91\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">45</text><rect x=\"106\" y=\"66\" width=\"27\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"119.5\" y=\"91\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">45</text><rect x=\"133\" y=\"66\" width=\"27\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"146.5\" y=\"91\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">45</text><rect x=\"160\" y=\"66\" width=\"27\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"173.5\" y=\"91\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">45</text><rect x=\"187\" y=\"66\" width=\"27\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"200.5\" y=\"91\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">45</text><rect x=\"214\" y=\"66\" width=\"27\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"227.5\" y=\"91\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">45</text><rect x=\"241\" y=\"66\" width=\"27\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"254.5\" y=\"91\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">45</text><rect x=\"268\" y=\"66\" width=\"27\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"281.5\" y=\"91\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">45</text><line x1=\"25\" y1=\"120\" x2=\"79\" y2=\"120\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"25\" y1=\"116\" x2=\"25\" y2=\"124\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"79\" y1=\"116\" x2=\"79\" y2=\"124\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"52\" y=\"137\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">ลด 90 บาท</text><line x1=\"79\" y1=\"120\" x2=\"295\" y2=\"120\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"79\" y1=\"116\" x2=\"79\" y2=\"124\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"295\" y1=\"116\" x2=\"295\" y2=\"124\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"187\" y=\"137\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">จ่าย 360 บาท</text></svg>"
      }
    ],
    "answer": "360 บาท",
    "recap": [
      "10% ของ 450 = 450 ÷ 10 = 45 บาท",
      "ลด 20% = 2 × 45 = 90 บาท",
      "จ่าย 450 − 90 = 360 บาท (หรือ 80% = 8 × 45 = 360 บาท)"
    ],
    "trap": "450 − 20 = 430 ผิด เพราะ 20 คือเปอร์เซ็นต์ ยังไม่ใช่บาท ต้องแปลงเป็นบาทก่อน (90 บาท) แล้วจึงลบ"
  },
  {
    "id": "tm-percent-3",
    "type": "percent",
    "level": 3,
    "title": "ลำโพงตั้งกำไรแล้วลดราคา",
    "src": "แนวบดินทร ชุดที่ 1 ข้อ 13",
    "ref": {
      "sid": "bd-math",
      "qid": "bd-ma-70n-13"
    },
    "q": "ปั้นซื้อลำโพงมาเครื่องหนึ่งราคา 3,500 บาท ต่อมาตั้งราคาขายโดยคิดกำไร 20% แต่ขายไม่ออก จึงลดราคาลง 245 บาท ถ้าขายได้หลังลดราคาแล้ว ปั้นได้กำไรร้อยละเท่าใดของราคาที่ซื้อมา",
    "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แท่งราคาทุน 3,500 บาท ต่อด้วยส่วนกำไร และส่วนที่ลดราคา 245 บาท\"><rect x=\"20\" y=\"70\" width=\"200\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"120\" y=\"95\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ทุน 3,500 บาท</text><rect x=\"220\" y=\"70\" width=\"40\" height=\"40\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"250\" y=\"58\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">กำไร 20%</text><line x1=\"20\" y1=\"142\" x2=\"260\" y2=\"142\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"20\" y1=\"138\" x2=\"20\" y2=\"146\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"260\" y1=\"138\" x2=\"260\" y2=\"146\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"140\" y=\"159\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ราคาที่ตั้ง = ทุน + กำไร</text></svg>",
    "steps": [
      {
        "kind": "ask",
        "prompt": "โจทย์ถามหาอะไร",
        "choices": [
          "ราคาที่ตั้งขายตอนแรก",
          "กำไรหลังลดราคา คิดเป็นกี่เปอร์เซ็นต์ของราคาที่ซื้อมา",
          "ลดราคาไปกี่เปอร์เซ็นต์"
        ],
        "answer": 2,
        "hints": [
          "อ่านประโยคสุดท้าย มีคำว่า กำไรร้อยละเท่าใด",
          "โจทย์ถามกำไร<b>หลังลดราคา</b> เป็นร้อยละของ<b>ราคาที่ซื้อมา</b>"
        ],
        "explain": "ประโยคสุดท้ายถามว่า <b>ได้กำไรร้อยละเท่าใดของราคาที่ซื้อมา</b><br>คำตอบจึงเป็นเปอร์เซ็นต์ และต้องเทียบกับ<b>ราคาทุน 3,500 บาท</b> (ราคาทุนคือ 100%)<br>ราคาที่ตั้งขายตอนแรกเป็นผลระหว่างทาง ส่วนเปอร์เซ็นต์ที่ลดราคา โจทย์ไม่ได้ถาม"
      },
      {
        "kind": "given",
        "prompt": "โจทย์ให้ข้อมูลมา 3 อย่าง ข้อใดเขียนหน่วยถูกทั้งหมด",
        "choices": [
          "ทุน 3,500 บาท ตั้งกำไร 20% ลดราคา 245 บาท",
          "ทุน 3,500 บาท ตั้งกำไร 20 บาท ลดราคา 245 บาท",
          "ทุน 3,500 บาท ตั้งกำไร 20% ลดราคา 245%"
        ],
        "answer": 1,
        "hints": [
          "ดูหน่วยที่ตามหลังตัวเลขแต่ละตัวในโจทย์",
          "กำไรเขียนว่า 20% ส่วนลดราคาเขียนว่า 245 บาท หน่วยไม่เหมือนกัน"
        ],
        "explain": "ทุน <b>3,500 บาท</b> ตั้งกำไร <b>20%</b> ลดราคา <b>245 บาท</b><br>ข้อนี้ยากตรงที่กำไรให้มาเป็น<b>เปอร์เซ็นต์</b> แต่ส่วนที่ลดให้มาเป็น<b>บาท</b> จึงเอา 20 กับ 245 มาลบกันตรง ๆ ไม่ได้<br>วิธีที่ปลอดภัยคือ แปลงทุกอย่างเป็นบาทก่อน แล้วค่อยแปลงกลับเป็นเปอร์เซ็นต์ตอนท้าย"
      },
      {
        "kind": "calc",
        "prompt": "กำไรที่ตั้งไว้ตอนแรก 20% ของราคาทุน 3,500 บาท เป็นเงินกี่บาท",
        "choices": [
          "4,200 บาท",
          "70 บาท",
          "700 บาท"
        ],
        "answer": 3,
        "hints": [
          "หา 10% ของ 3,500 ก่อน โดยเอา 3,500 ÷ 10",
          "10% ของ 3,500 คือ 350 บาท แล้ว 20% คือ 2 เท่า"
        ],
        "explain": "กำไรคิดจากราคาทุน ดังนั้น 100% คือ 3,500 บาท<br>10% = 3,500 ÷ 10 = 350 บาท<br>20% = 2 × 350 = <b>700 บาท</b><br>ราคาที่ตั้งขาย = 3,500 + 700 = 4,200 บาท (4,200 จึงเป็นราคาที่ตั้ง ไม่ใช่กำไร)",
        "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แท่งราคาทุน 3,500 บาท ต่อด้วยส่วนกำไร และส่วนที่ลดราคา 245 บาท\"><rect x=\"20\" y=\"70\" width=\"200\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"120\" y=\"95\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ทุน 3,500 บาท</text><rect x=\"220\" y=\"70\" width=\"40\" height=\"40\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"250\" y=\"58\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">กำไร 700</text><line x1=\"20\" y1=\"142\" x2=\"260\" y2=\"142\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"20\" y1=\"138\" x2=\"20\" y2=\"146\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"260\" y1=\"138\" x2=\"260\" y2=\"146\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"140\" y=\"159\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ราคาที่ตั้ง 4,200 บาท</text></svg>"
      },
      {
        "kind": "calc",
        "prompt": "เมื่อลดราคาลง 245 บาท กำไรจะเหลือกี่บาท",
        "choices": [
          "455 บาท",
          "945 บาท",
          "3,255 บาท"
        ],
        "answer": 1,
        "hints": [
          "ราคาทุนยังเท่าเดิม เงินที่ลดให้ลูกค้าจึงหายไปจากส่วนไหนของแท่ง",
          "ลดราคา 245 บาท กำไรก็หายไป 245 บาท ลองคิด 700 − 245"
        ],
        "explain": "ปั้นจ่ายค่าลำโพงไปแล้ว 3,500 บาท ทุนจึง<b>เท่าเดิม</b><br>ลดราคาให้ลูกค้า 245 บาท ก็คือ<b>กำไรหายไป 245 บาท</b> (ดูส่วนสีเหลืองในรูป)<br>กำไรเหลือ 700 − 245 = <b>455 บาท</b><br>ตรวจอีกทาง: ขายจริง 4,200 − 245 = 3,955 บาท แล้ว 3,955 − 3,500 = 455 บาท ตรงกัน",
        "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แท่งราคาทุน 3,500 บาท ต่อด้วยส่วนกำไร และส่วนที่ลดราคา 245 บาท\"><rect x=\"20\" y=\"70\" width=\"200\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"120\" y=\"95\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ทุน 3,500 บาท</text><rect x=\"220\" y=\"70\" width=\"26\" height=\"40\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"246\" y=\"70\" width=\"14\" height=\"40\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"240\" y=\"58\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">กำไรเหลือ 455</text><text x=\"253\" y=\"128\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"start\" font-weight=\"bold\">ลด 245</text><line x1=\"20\" y1=\"142\" x2=\"260\" y2=\"142\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"20\" y1=\"138\" x2=\"20\" y2=\"146\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"260\" y1=\"138\" x2=\"260\" y2=\"146\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"140\" y=\"159\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ราคาที่ตั้ง 4,200 บาท</text></svg>"
      },
      {
        "kind": "calc",
        "prompt": "กำไร 455 บาท คิดเป็นร้อยละเท่าใดของราคาที่ซื้อมา 3,500 บาท",
        "choices": [
          "7%",
          "13%",
          "10%",
          "12%"
        ],
        "answer": 2,
        "hints": [
          "1% ของ 3,500 คือกี่บาท แล้ว 455 บาทมี 1% อยู่กี่ก้อน",
          "1% ของ 3,500 คือ 35 บาท ลองคิด 455 ÷ 35"
        ],
        "explain": "ถามว่าเป็นร้อยละเท่าใด<b>ของราคาที่ซื้อมา</b> จึงให้ 3,500 บาท เป็น 100%<br>1% = 3,500 ÷ 100 = 35 บาท<br>455 ÷ 35 = <b>13</b> ดังนั้นกำไร <b>13%</b><br>เขียนแบบสูตร: 455 ÷ 3,500 × 100 = 13%<br>ตัวเลือก 7% มาจาก 245 ÷ 3,500 × 100 ซึ่งเป็นเปอร์เซ็นต์ที่<b>ลด</b> ไม่ใช่กำไรที่เหลือ",
        "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แท่งราคาทุน 3,500 บาท ต่อด้วยส่วนกำไร และส่วนที่ลดราคา 245 บาท\"><rect x=\"20\" y=\"70\" width=\"200\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"120\" y=\"95\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ทุน 3,500 บาท</text><rect x=\"220\" y=\"70\" width=\"26\" height=\"40\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"246\" y=\"70\" width=\"14\" height=\"40\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"240\" y=\"58\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">กำไรเหลือ 455</text><text x=\"253\" y=\"128\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"start\" font-weight=\"bold\">ลด 245</text><line x1=\"20\" y1=\"142\" x2=\"260\" y2=\"142\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"20\" y1=\"138\" x2=\"20\" y2=\"146\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"260\" y1=\"138\" x2=\"260\" y2=\"146\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"140\" y=\"159\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ราคาที่ตั้ง 4,200 บาท</text><text x=\"120\" y=\"40\" font-size=\"14\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">455 จาก 3,500 = 13%</text></svg>"
      }
    ],
    "answer": "13%",
    "recap": [
      "กำไรที่ตั้งไว้ 20% ของ 3,500 = 700 บาท (ตั้งราคา 4,200 บาท)",
      "ลดราคา 245 บาท กำไรเหลือ 700 − 245 = 455 บาท",
      "455 ÷ 3,500 × 100 = 13%"
    ],
    "trap": "คิด 245 ÷ 3,500 ได้ 7% แล้วตอบเลย อันนั้นคือเปอร์เซ็นต์ที่<b>ลด</b> ยังไม่ใช่กำไร ต้องเอาไปหักจากกำไรที่ตั้งไว้อีกที (20% − 7% = 13%)"
  },
  {
    "id": "tm-ratio-1",
    "type": "ratio",
    "level": 2,
    "title": "ขนมปังไส้ครีมกับไส้ถั่ว",
    "src": "แนวบดินทร ชุดที่ 1 ข้อ 12",
    "ref": {
      "sid": "bd-math",
      "qid": "bd-ma-70n-12"
    },
    "q": "ร้านเบเกอรีทำขนมปังไส้ครีมและขนมปังไส้ถั่วในอัตราส่วน 7 : 4 วันนี้ทำขนมปังไส้ครีม 56 ชิ้น และขายขนมปังทั้งสองไส้ในราคาชิ้นละเท่ากัน เมื่อขายหมดได้เงินทั้งสิ้น 2,200 บาท ร้านนี้ขายขนมปังชิ้นละกี่บาท",
    "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แท่งขนมปังไส้ครีม 7 ช่อง เท่ากับ 56 ชิ้น และไส้ถั่ว 4 ช่อง\"><line x1=\"70\" y1=\"36\" x2=\"294\" y2=\"36\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"32\" x2=\"70\" y2=\"40\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"294\" y1=\"32\" x2=\"294\" y2=\"40\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"182\" y=\"29\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ไส้ครีม 7 ช่อง = 56 ชิ้น</text><text x=\"8\" y=\"66\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ไส้ครีม</text><rect x=\"70\" y=\"46\" width=\"32\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"102\" y=\"46\" width=\"32\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"134\" y=\"46\" width=\"32\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"166\" y=\"46\" width=\"32\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"198\" y=\"46\" width=\"32\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"230\" y=\"46\" width=\"32\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"262\" y=\"46\" width=\"32\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"8\" y=\"121\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ไส้ถั่ว</text><rect x=\"70\" y=\"101\" width=\"32\" height=\"30\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"102\" y=\"101\" width=\"32\" height=\"30\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"134\" y=\"101\" width=\"32\" height=\"30\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"166\" y=\"101\" width=\"32\" height=\"30\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"208\" y=\"121\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"start\" font-weight=\"bold\">? ชิ้น</text><text x=\"160\" y=\"164\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ขายหมดทั้งสองไส้ ได้เงิน 2,200 บาท</text></svg>",
    "steps": [
      {
        "kind": "ask",
        "prompt": "โจทย์ถามหาอะไร",
        "choices": [
          "ขนมปังไส้ถั่วมีกี่ชิ้น",
          "ขนมปังราคาชิ้นละกี่บาท",
          "ขนมปังทั้งหมดมีกี่ชิ้น"
        ],
        "answer": 2,
        "hints": [
          "อ่านประโยคสุดท้ายของโจทย์",
          "โจทย์ถามว่า ขาย<b>ชิ้นละกี่บาท</b>"
        ],
        "explain": "ประโยคสุดท้ายถามว่า ขายขนมปัง<b>ชิ้นละกี่บาท</b><br>จะรู้ราคาต่อชิ้น ต้องรู้ 2 อย่าง คือ เงินทั้งหมด (โจทย์ให้แล้ว 2,200 บาท) และ<b>จำนวนชิ้นทั้งหมด</b> (ยังไม่รู้)<br>จำนวนไส้ถั่วและจำนวนทั้งหมดจึงเป็นผลระหว่างทางที่เราต้องหาก่อน"
      },
      {
        "kind": "given",
        "prompt": "ตัวเลข 56 ชิ้น ในโจทย์ ตรงกับกี่ช่องในรูป",
        "choices": [
          "7 ช่อง (ไส้ครีม)",
          "4 ช่อง (ไส้ถั่ว)",
          "11 ช่อง (ทั้งสองไส้รวมกัน)"
        ],
        "answer": 1,
        "hints": [
          "56 ชิ้น เป็นจำนวนของขนมปังไส้อะไร",
          "อัตราส่วน ไส้ครีม : ไส้ถั่ว = 7 : 4 ตัวเลขตัวแรกเป็นของไส้ครีม"
        ],
        "explain": "โจทย์บอกว่าทำ<b>ไส้ครีม 56 ชิ้น</b> และอัตราส่วน ไส้ครีม : ไส้ถั่ว = 7 : 4<br>ลำดับในอัตราส่วนตรงกับลำดับชื่อ ไส้ครีมจึงเป็น <b>7 ช่อง</b><br>ดังนั้น 7 ช่อง = 56 ชิ้น ถ้าเอา 56 ไปจับกับ 4 ช่องหรือ 11 ช่อง คำตอบจะผิดทั้งข้อ"
      },
      {
        "kind": "calc",
        "prompt": "1 ช่อง เท่ากับขนมปังกี่ชิ้น",
        "choices": [
          "14 ชิ้น",
          "5 ชิ้นกว่า ๆ",
          "8 ชิ้น"
        ],
        "answer": 3,
        "hints": [
          "7 ช่อง เท่ากับ 56 ชิ้น ทุกช่องเท่ากัน ต้องแบ่ง 56 เป็นกี่ส่วน",
          "56 ÷ 7 ได้เท่าไร"
        ],
        "explain": "7 ช่อง = 56 ชิ้น และทุกช่องใหญ่เท่ากัน<br>1 ช่อง = 56 ÷ 7 = <b>8 ชิ้น</b><br>ส่วน 14 มาจาก 56 ÷ 4 (จับผิดช่อง) และ 5 กว่า ๆ มาจาก 56 ÷ 11 ซึ่งหารไม่ลงตัว เป็นสัญญาณว่าจับผิดช่อง",
        "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แท่งขนมปังไส้ครีม 7 ช่อง เท่ากับ 56 ชิ้น และไส้ถั่ว 4 ช่อง\"><line x1=\"70\" y1=\"36\" x2=\"294\" y2=\"36\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"32\" x2=\"70\" y2=\"40\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"294\" y1=\"32\" x2=\"294\" y2=\"40\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"182\" y=\"29\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ไส้ครีม 7 ช่อง = 56 ชิ้น</text><text x=\"8\" y=\"66\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ไส้ครีม</text><rect x=\"70\" y=\"46\" width=\"32\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"86\" y=\"66\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">8</text><rect x=\"102\" y=\"46\" width=\"32\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"118\" y=\"66\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">8</text><rect x=\"134\" y=\"46\" width=\"32\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"150\" y=\"66\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">8</text><rect x=\"166\" y=\"46\" width=\"32\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"182\" y=\"66\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">8</text><rect x=\"198\" y=\"46\" width=\"32\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"214\" y=\"66\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">8</text><rect x=\"230\" y=\"46\" width=\"32\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"246\" y=\"66\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">8</text><rect x=\"262\" y=\"46\" width=\"32\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"278\" y=\"66\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">8</text><text x=\"8\" y=\"121\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ไส้ถั่ว</text><rect x=\"70\" y=\"101\" width=\"32\" height=\"30\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"86\" y=\"121\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">8</text><rect x=\"102\" y=\"101\" width=\"32\" height=\"30\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"118\" y=\"121\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">8</text><rect x=\"134\" y=\"101\" width=\"32\" height=\"30\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"150\" y=\"121\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">8</text><rect x=\"166\" y=\"101\" width=\"32\" height=\"30\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"182\" y=\"121\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">8</text><text x=\"208\" y=\"121\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"start\" font-weight=\"bold\">? ชิ้น</text><text x=\"160\" y=\"164\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ขายหมดทั้งสองไส้ ได้เงิน 2,200 บาท</text></svg>"
      },
      {
        "kind": "calc",
        "prompt": "ขนมปังทั้งสองไส้ รวมกันมีกี่ชิ้น",
        "choices": [
          "32 ชิ้น",
          "88 ชิ้น",
          "60 ชิ้น"
        ],
        "answer": 2,
        "hints": [
          "หาไส้ถั่วก่อน ไส้ถั่วมี 4 ช่อง ช่องละ 8 ชิ้น",
          "ไส้ถั่ว 4 × 8 = 32 ชิ้น แล้วบวกกับไส้ครีม 56 ชิ้น"
        ],
        "explain": "ไส้ถั่วมี 4 ช่อง ช่องละ 8 ชิ้น ได้ 4 × 8 = <b>32 ชิ้น</b><br>รวมทั้งสองไส้ 56 + 32 = <b>88 ชิ้น</b><br>ตรวจอีกทาง: ทั้งหมด 7 + 4 = 11 ช่อง ได้ 11 × 8 = 88 ชิ้น ตรงกัน<br>ส่วน 32 ชิ้นเป็นแค่ไส้ถั่ว และ 60 มาจาก 56 + 4 ซึ่งเอา 4 ช่องไปบวกทั้งที่ยังไม่ได้แปลงเป็นชิ้น",
        "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แท่งขนมปังไส้ครีม 7 ช่อง เท่ากับ 56 ชิ้น และไส้ถั่ว 4 ช่อง\"><line x1=\"70\" y1=\"36\" x2=\"294\" y2=\"36\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"32\" x2=\"70\" y2=\"40\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"294\" y1=\"32\" x2=\"294\" y2=\"40\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"182\" y=\"29\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ไส้ครีม 7 ช่อง = 56 ชิ้น</text><text x=\"8\" y=\"66\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ไส้ครีม</text><rect x=\"70\" y=\"46\" width=\"32\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"86\" y=\"66\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">8</text><rect x=\"102\" y=\"46\" width=\"32\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"118\" y=\"66\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">8</text><rect x=\"134\" y=\"46\" width=\"32\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"150\" y=\"66\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">8</text><rect x=\"166\" y=\"46\" width=\"32\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"182\" y=\"66\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">8</text><rect x=\"198\" y=\"46\" width=\"32\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"214\" y=\"66\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">8</text><rect x=\"230\" y=\"46\" width=\"32\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"246\" y=\"66\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">8</text><rect x=\"262\" y=\"46\" width=\"32\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"278\" y=\"66\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">8</text><text x=\"8\" y=\"121\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ไส้ถั่ว</text><rect x=\"70\" y=\"101\" width=\"32\" height=\"30\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"86\" y=\"121\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">8</text><rect x=\"102\" y=\"101\" width=\"32\" height=\"30\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"118\" y=\"121\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">8</text><rect x=\"134\" y=\"101\" width=\"32\" height=\"30\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"150\" y=\"121\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">8</text><rect x=\"166\" y=\"101\" width=\"32\" height=\"30\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"182\" y=\"121\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">8</text><text x=\"208\" y=\"121\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"start\" font-weight=\"bold\">32 ชิ้น</text><text x=\"160\" y=\"164\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">รวม 56 + 32 = 88 ชิ้น ขายได้ 2,200 บาท</text></svg>"
      },
      {
        "kind": "calc",
        "prompt": "ขายหมด 88 ชิ้น ได้เงิน 2,200 บาท ขนมปังราคาชิ้นละกี่บาท",
        "choices": [
          "20 บาท",
          "22 บาท",
          "25 บาท",
          "40 บาท"
        ],
        "answer": 3,
        "hints": [
          "ทุกชิ้นราคาเท่ากัน จึงเอาเงินทั้งหมดไปแบ่งให้ทุกชิ้นเท่า ๆ กัน",
          "2,200 ÷ 88 ลองคิดว่า 88 × 25 ได้เท่าไร"
        ],
        "explain": "ทุกชิ้นราคาเท่ากัน ราคาต่อชิ้น = เงินทั้งหมด ÷ จำนวนชิ้นทั้งหมด<br>2,200 ÷ 88 = <b>25 บาท</b><br>ตรวจ: 88 × 25 = 2,200 พอดี<br>ตัวเลือก 40 มาจากการหารด้วย 56 ชิ้นอย่างเดียว (ลืมนับไส้ถั่ว) ซึ่งได้ประมาณ 39 กว่า ๆ จึงไม่ใช่คำตอบ",
        "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แท่งขนมปังไส้ครีม 7 ช่อง เท่ากับ 56 ชิ้น และไส้ถั่ว 4 ช่อง\"><line x1=\"70\" y1=\"36\" x2=\"294\" y2=\"36\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"32\" x2=\"70\" y2=\"40\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"294\" y1=\"32\" x2=\"294\" y2=\"40\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"182\" y=\"29\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ไส้ครีม 7 ช่อง = 56 ชิ้น</text><text x=\"8\" y=\"66\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ไส้ครีม</text><rect x=\"70\" y=\"46\" width=\"32\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"86\" y=\"66\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">8</text><rect x=\"102\" y=\"46\" width=\"32\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"118\" y=\"66\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">8</text><rect x=\"134\" y=\"46\" width=\"32\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"150\" y=\"66\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">8</text><rect x=\"166\" y=\"46\" width=\"32\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"182\" y=\"66\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">8</text><rect x=\"198\" y=\"46\" width=\"32\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"214\" y=\"66\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">8</text><rect x=\"230\" y=\"46\" width=\"32\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"246\" y=\"66\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">8</text><rect x=\"262\" y=\"46\" width=\"32\" height=\"30\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"278\" y=\"66\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">8</text><text x=\"8\" y=\"121\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ไส้ถั่ว</text><rect x=\"70\" y=\"101\" width=\"32\" height=\"30\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"86\" y=\"121\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">8</text><rect x=\"102\" y=\"101\" width=\"32\" height=\"30\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"118\" y=\"121\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">8</text><rect x=\"134\" y=\"101\" width=\"32\" height=\"30\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"150\" y=\"121\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">8</text><rect x=\"166\" y=\"101\" width=\"32\" height=\"30\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"182\" y=\"121\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">8</text><text x=\"208\" y=\"121\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"start\" font-weight=\"bold\">32 ชิ้น</text><text x=\"160\" y=\"164\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">2,200 ÷ 88 ชิ้น = ชิ้นละ 25 บาท</text></svg>"
      }
    ],
    "answer": "25 บาท",
    "recap": [
      "ไส้ครีม 7 ช่อง = 56 ชิ้น ดังนั้น 1 ช่อง = 56 ÷ 7 = 8 ชิ้น",
      "ไส้ถั่ว 4 × 8 = 32 ชิ้น รวม 56 + 32 = 88 ชิ้น",
      "ราคาชิ้นละ 2,200 ÷ 88 = 25 บาท"
    ],
    "trap": "เงิน 2,200 บาทมาจากขนมปัง<b>ทั้งสองไส้</b> ถ้าหารด้วย 56 ชิ้นอย่างเดียวจะได้ประมาณ 40 บาท ซึ่งผิด เพราะลืมนับไส้ถั่ว"
  },
  {
    "id": "tm-ratio-2",
    "type": "ratio",
    "level": 1,
    "title": "ชายมากกว่าหญิง 12 คน",
    "src": "โจทย์ฝึกเพิ่ม",
    "q": "ชมรมหมากรุกมีนักเรียนชายต่อนักเรียนหญิงเป็นอัตราส่วน 5 : 3 ถ้านักเรียนชายมากกว่านักเรียนหญิง 12 คน ชมรมนี้มีนักเรียนทั้งหมดกี่คน",
    "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แท่งนักเรียนชาย 5 ช่อง นักเรียนหญิง 3 ช่อง ชายเกินมา 2 ช่อง เท่ากับ 12 คน\"><line x1=\"180\" y1=\"34\" x2=\"260\" y2=\"34\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"180\" y1=\"30\" x2=\"180\" y2=\"38\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"260\" y1=\"30\" x2=\"260\" y2=\"38\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"220\" y=\"27\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">มากกว่า 12 คน</text><text x=\"12\" y=\"66\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ชาย</text><rect x=\"60\" y=\"45\" width=\"40\" height=\"32\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"100\" y=\"45\" width=\"40\" height=\"32\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"140\" y=\"45\" width=\"40\" height=\"32\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"180\" y=\"45\" width=\"40\" height=\"32\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"220\" y=\"45\" width=\"40\" height=\"32\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"12\" y=\"121\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">หญิง</text><rect x=\"60\" y=\"100\" width=\"40\" height=\"32\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"100\" y=\"100\" width=\"40\" height=\"32\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"140\" y=\"100\" width=\"40\" height=\"32\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"160\" y=\"162\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ทั้งหมด 5 + 3 = 8 ช่อง = ? คน</text></svg>",
    "steps": [
      {
        "kind": "ask",
        "prompt": "โจทย์ถามหาอะไร",
        "choices": [
          "นักเรียนชายกี่คน",
          "นักเรียนทั้งหมดกี่คน",
          "ชายมากกว่าหญิงกี่คน"
        ],
        "answer": 2,
        "hints": [
          "อ่านประโยคสุดท้ายของโจทย์",
          "โจทย์ถามนักเรียน<b>ทั้งหมด</b> คือชายรวมกับหญิง"
        ],
        "explain": "ประโยคสุดท้ายถามว่า ชมรมนี้มีนักเรียน<b>ทั้งหมด</b>กี่คน คือชายรวมหญิง<br>ส่วนชายมากกว่าหญิงกี่คน โจทย์บอกมาแล้วว่า 12 คน ไม่ต้องหา<br>ในรูป นักเรียนทั้งหมดคือ ช่องของชาย 5 ช่อง รวมกับช่องของหญิง 3 ช่อง"
      },
      {
        "kind": "given",
        "prompt": "ตัวเลข 12 คน ในโจทย์ ตรงกับกี่ช่องในรูป",
        "choices": [
          "8 ช่อง (ชายรวมหญิง)",
          "5 ช่อง (ชายทั้งหมด)",
          "2 ช่อง (ส่วนที่ชายเกินหญิง)"
        ],
        "answer": 3,
        "hints": [
          "12 คน คือจำนวนที่ชาย<b>มากกว่า</b>หญิง ดูช่องสีเหลืองในรูป",
          "ชาย 5 ช่อง หญิง 3 ช่อง ชายเกินมา 5 − 3 = กี่ช่อง"
        ],
        "explain": "คำว่า <b>มากกว่า</b> คือผลต่าง ไม่ใช่ผลรวม<br>ชายมี 5 ช่อง หญิงมี 3 ช่อง ชายเกินมา 5 − 3 = <b>2 ช่อง</b> (ช่องสีเหลือง)<br>ดังนั้น 2 ช่อง = 12 คน<br>ถ้าจับ 12 คนไปเท่ากับ 8 ช่อง จะแปลว่าทั้งชมรมมีแค่ 12 คน ซึ่งไม่ใช่สิ่งที่โจทย์บอก"
      },
      {
        "kind": "calc",
        "prompt": "1 ช่อง เท่ากับนักเรียนกี่คน",
        "choices": [
          "6 คน",
          "4 คน",
          "1.5 คน"
        ],
        "answer": 1,
        "hints": [
          "2 ช่อง เท่ากับ 12 คน ต้องแบ่ง 12 เป็นกี่ส่วน",
          "12 ÷ 2 ได้เท่าไร"
        ],
        "explain": "2 ช่อง = 12 คน<br>1 ช่อง = 12 ÷ 2 = <b>6 คน</b><br>ส่วน 4 คนมาจาก 12 ÷ 3 และ 1.5 คนมาจาก 12 ÷ 8 ซึ่งคนเป็นทศนิยมไม่ได้ ถ้าคิดแล้วได้คนเป็นทศนิยม ให้กลับไปดูว่าหารถูกช่องหรือยัง",
        "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แท่งนักเรียนชาย 5 ช่อง นักเรียนหญิง 3 ช่อง ชายเกินมา 2 ช่อง เท่ากับ 12 คน\"><line x1=\"180\" y1=\"34\" x2=\"260\" y2=\"34\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"180\" y1=\"30\" x2=\"180\" y2=\"38\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"260\" y1=\"30\" x2=\"260\" y2=\"38\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"220\" y=\"27\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">มากกว่า 12 คน</text><text x=\"12\" y=\"66\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ชาย</text><rect x=\"60\" y=\"45\" width=\"40\" height=\"32\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"80\" y=\"66\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">6</text><rect x=\"100\" y=\"45\" width=\"40\" height=\"32\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"120\" y=\"66\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">6</text><rect x=\"140\" y=\"45\" width=\"40\" height=\"32\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"160\" y=\"66\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">6</text><rect x=\"180\" y=\"45\" width=\"40\" height=\"32\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"200\" y=\"66\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">6</text><rect x=\"220\" y=\"45\" width=\"40\" height=\"32\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"240\" y=\"66\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">6</text><text x=\"12\" y=\"121\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">หญิง</text><rect x=\"60\" y=\"100\" width=\"40\" height=\"32\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"80\" y=\"121\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">6</text><rect x=\"100\" y=\"100\" width=\"40\" height=\"32\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"120\" y=\"121\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">6</text><rect x=\"140\" y=\"100\" width=\"40\" height=\"32\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"160\" y=\"121\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">6</text><text x=\"160\" y=\"162\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ทั้งหมด 5 + 3 = 8 ช่อง = ? คน</text></svg>"
      },
      {
        "kind": "calc",
        "prompt": "ชมรมนี้มีนักเรียนทั้งหมดกี่คน",
        "choices": [
          "30 คน",
          "18 คน",
          "48 คน",
          "96 คน"
        ],
        "answer": 3,
        "hints": [
          "นักเรียนทั้งหมดมีกี่ช่อง นับทั้งชายและหญิง",
          "ทั้งหมด 5 + 3 = 8 ช่อง ช่องละ 6 คน"
        ],
        "explain": "ทั้งหมดมี 5 + 3 = <b>8 ช่อง</b> ช่องละ 6 คน<br>8 × 6 = <b>48 คน</b><br>ตรวจ: ชาย 5 × 6 = 30 คน หญิง 3 × 6 = 18 คน ต่างกัน 30 − 18 = 12 คน ตรงกับโจทย์<br>ตัวเลือก 30 คือชายอย่างเดียว 18 คือหญิงอย่างเดียว และ 96 มาจาก 12 × 8 ซึ่งคิดว่า 1 ช่องเท่ากับ 12 คน",
        "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แท่งนักเรียนชาย 5 ช่อง นักเรียนหญิง 3 ช่อง ชายเกินมา 2 ช่อง เท่ากับ 12 คน\"><line x1=\"180\" y1=\"34\" x2=\"260\" y2=\"34\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"180\" y1=\"30\" x2=\"180\" y2=\"38\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"260\" y1=\"30\" x2=\"260\" y2=\"38\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"220\" y=\"27\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">มากกว่า 12 คน</text><text x=\"12\" y=\"66\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ชาย</text><rect x=\"60\" y=\"45\" width=\"40\" height=\"32\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"80\" y=\"66\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">6</text><rect x=\"100\" y=\"45\" width=\"40\" height=\"32\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"120\" y=\"66\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">6</text><rect x=\"140\" y=\"45\" width=\"40\" height=\"32\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"160\" y=\"66\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">6</text><rect x=\"180\" y=\"45\" width=\"40\" height=\"32\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"200\" y=\"66\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">6</text><rect x=\"220\" y=\"45\" width=\"40\" height=\"32\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"240\" y=\"66\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">6</text><text x=\"12\" y=\"121\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">หญิง</text><rect x=\"60\" y=\"100\" width=\"40\" height=\"32\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"80\" y=\"121\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">6</text><rect x=\"100\" y=\"100\" width=\"40\" height=\"32\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"120\" y=\"121\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">6</text><rect x=\"140\" y=\"100\" width=\"40\" height=\"32\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"160\" y=\"121\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">6</text><text x=\"160\" y=\"162\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">ทั้งหมด 8 ช่อง = 8 × 6 = 48 คน</text></svg>"
      }
    ],
    "answer": "48 คน",
    "recap": [
      "ชาย 5 ช่อง หญิง 3 ช่อง ต่างกัน 5 − 3 = 2 ช่อง = 12 คน",
      "1 ช่อง = 12 ÷ 2 = 6 คน",
      "ทั้งหมด 5 + 3 = 8 ช่อง = 8 × 6 = 48 คน"
    ],
    "trap": "12 คนคือ<b>ผลต่าง</b> ไม่ใช่ผลรวม ต้องหารด้วย 2 ช่อง (5 − 3) ไม่ใช่ 8 ช่อง (5 + 3)"
  },
  {
    "id": "tm-ratio-3",
    "type": "ratio",
    "level": 3,
    "title": "ลูกปัดของสามพี่น้อง",
    "src": "โจทย์ฝึกเพิ่ม",
    "q": "แม่แบ่งลูกปัดให้ลูก 3 คน โดยอัตราส่วนจำนวนลูกปัดของก้อยต่อขิมเป็น 2 : 3 และของขิมต่อแก้มเป็น 4 : 5 ถ้าลูกปัดมีทั้งหมด 350 เม็ด แก้มได้ลูกปัดกี่เม็ด",
    "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"สองคู่อัตราส่วน ก้อยต่อขิม 2 ต่อ 3 และขิมต่อแก้ม 4 ต่อ 5 แท่งของขิมยาวเท่ากันแต่แบ่งช่องไม่เท่ากัน\"><text x=\"8\" y=\"28\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ก้อย</text><rect x=\"60\" y=\"14\" width=\"32\" height=\"18\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"92\" y=\"14\" width=\"32\" height=\"18\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"8\" y=\"50\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ขิม</text><rect x=\"60\" y=\"36\" width=\"32\" height=\"18\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"92\" y=\"36\" width=\"32\" height=\"18\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"124\" y=\"36\" width=\"32\" height=\"18\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"170\" y=\"40\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"start\" font-weight=\"bold\">ก้อย : ขิม = 2 : 3</text><text x=\"8\" y=\"98\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ขิม</text><rect x=\"60\" y=\"84\" width=\"24\" height=\"18\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"84\" y=\"84\" width=\"24\" height=\"18\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"108\" y=\"84\" width=\"24\" height=\"18\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"132\" y=\"84\" width=\"24\" height=\"18\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"8\" y=\"120\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">แก้ม</text><rect x=\"60\" y=\"106\" width=\"24\" height=\"18\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"84\" y=\"106\" width=\"24\" height=\"18\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"108\" y=\"106\" width=\"24\" height=\"18\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"132\" y=\"106\" width=\"24\" height=\"18\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"156\" y=\"106\" width=\"24\" height=\"18\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"190\" y=\"98\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"start\" font-weight=\"bold\">ขิม : แก้ม = 4 : 5</text><text x=\"160\" y=\"160\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ลูกปัดรวม 350 เม็ด แก้มได้ ? เม็ด</text></svg>",
    "steps": [
      {
        "kind": "ask",
        "prompt": "โจทย์ถามหาอะไร",
        "choices": [
          "ลูกปัดทั้งหมดกี่เม็ด",
          "แก้มได้ลูกปัดกี่เม็ด",
          "ขิมได้ลูกปัดกี่เม็ด"
        ],
        "answer": 2,
        "hints": [
          "อ่านประโยคสุดท้าย ดูว่าถามถึงใคร",
          "โจทย์ถามจำนวนลูกปัดของ<b>แก้ม</b>"
        ],
        "explain": "ประโยคสุดท้ายถามว่า <b>แก้ม</b>ได้ลูกปัดกี่เม็ด<br>ลูกปัดทั้งหมด 350 เม็ด โจทย์ให้มาแล้ว<br>ข้อนี้มี 3 คน จึงต้องระวังชื่อให้ดี ตอนท้ายต้องตอบของแก้ม ไม่ใช่ของขิมหรือก้อย"
      },
      {
        "kind": "given",
        "prompt": "โจทย์ให้อัตราส่วนมา 2 คู่ ใครมีชื่ออยู่ใน<b>ทั้งสองคู่</b>",
        "choices": [
          "ก้อย",
          "แก้ม",
          "ขิม"
        ],
        "answer": 3,
        "hints": [
          "คู่แรกคือ ก้อยกับขิม คู่หลังคือ ขิมกับแก้ม",
          "ชื่อที่ซ้ำกันในสองคู่ คือคนที่เชื่อมสองอัตราส่วนเข้าด้วยกัน"
        ],
        "explain": "คู่แรก ก้อย : ขิม = 2 : 3 คู่หลัง ขิม : แก้ม = 4 : 5 คนที่อยู่ทั้งสองคู่คือ <b>ขิม</b><br>ขิมเป็นคนเดียวกัน มีลูกปัดเท่าเดิม ในรูปแท่งของขิมจึงยาวเท่ากันทั้งสองคู่<br>แต่คู่แรกแบ่งขิมเป็น 3 ช่อง คู่หลังแบ่งเป็น 4 ช่อง แสดงว่า<b>ขนาดช่องของสองคู่ไม่เท่ากัน</b> จึงยังเอามาต่อกันไม่ได้"
      },
      {
        "kind": "plan",
        "prompt": "จะรวมสองอัตราส่วนเป็นอันเดียว ต้องทำให้ช่องของขิมเท่ากันก่อน ควรทำให้ขิมเป็นกี่ช่อง",
        "choices": [
          "7 ช่อง (เอา 3 + 4)",
          "12 ช่อง (ค.ร.น. ของ 3 กับ 4)",
          "3 ช่อง (ใช้ของคู่แรกเลย)"
        ],
        "answer": 2,
        "hints": [
          "ต้องหาจำนวนที่ทั้ง 3 และ 4 คูณขึ้นไปถึงได้พอดี",
          "3 × 4 = 12 และ 4 × 3 = 12 จำนวนนี้คือ ค.ร.น. ของ 3 กับ 4"
        ],
        "explain": "เราขยายอัตราส่วนได้ด้วยการ<b>คูณ</b>ทุกตัวด้วยจำนวนเดียวกัน (เหมือนซอยช่องให้เล็กลงเท่า ๆ กัน)<br>ขิมเป็น 3 ช่องในคู่แรก และ 4 ช่องในคู่หลัง จำนวนที่ทั้งคู่คูณไปถึงได้คือ ค.ร.น. ของ 3 กับ 4 = <b>12</b><br>การบวก 3 + 4 = 7 ใช้ไม่ได้ เพราะอัตราส่วนขยายด้วยการคูณเท่านั้น ถ้าบวก อัตราส่วนจะเปลี่ยนไป"
      },
      {
        "kind": "calc",
        "prompt": "เมื่อทำให้ขิมเป็น 12 ช่อง อัตราส่วน ก้อย : ขิม : แก้ม เป็นเท่าใด",
        "choices": [
          "8 : 12 : 15",
          "2 : 12 : 5",
          "11 : 12 : 13"
        ],
        "answer": 1,
        "hints": [
          "คู่แรก ขิมจาก 3 เป็น 12 คือคูณ 4 ก้อยก็ต้องคูณ 4 ด้วย",
          "คู่แรกคูณ 4 ได้ 8 : 12 คู่หลังคูณ 3 ได้ 12 : 15"
        ],
        "explain": "<b>คู่แรก</b> 2 : 3 ขิมจาก 3 เป็น 12 ต้องคูณ 4 ก้อยก็คูณ 4 ด้วย ได้ 8 : 12<br><b>คู่หลัง</b> 4 : 5 ขิมจาก 4 เป็น 12 ต้องคูณ 3 แก้มก็คูณ 3 ด้วย ได้ 12 : 15<br>ตอนนี้ขิมเป็น 12 ช่องเท่ากันแล้ว จึงต่อกันได้เป็น ก้อย : ขิม : แก้ม = <b>8 : 12 : 15</b><br>ส่วน 2 : 12 : 5 ผิดเพราะเปลี่ยนแต่ขิม ไม่ได้คูณก้อยกับแก้มตาม",
        "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แท่งรวม ก้อย 8 ช่อง ขิม 12 ช่อง แก้ม 15 ช่อง รวม 35 ช่อง เท่ากับ 350 เม็ด\"><text x=\"8\" y=\"39\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ก้อย</text><rect x=\"60\" y=\"22\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"68\" y=\"22\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"76\" y=\"22\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"84\" y=\"22\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"92\" y=\"22\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"100\" y=\"22\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"108\" y=\"22\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"116\" y=\"22\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"134\" y=\"39\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"start\" font-weight=\"bold\">8 ช่อง</text><text x=\"8\" y=\"79\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ขิม</text><rect x=\"60\" y=\"62\" width=\"8\" height=\"24\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"68\" y=\"62\" width=\"8\" height=\"24\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"76\" y=\"62\" width=\"8\" height=\"24\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"84\" y=\"62\" width=\"8\" height=\"24\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"92\" y=\"62\" width=\"8\" height=\"24\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"100\" y=\"62\" width=\"8\" height=\"24\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"108\" y=\"62\" width=\"8\" height=\"24\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"116\" y=\"62\" width=\"8\" height=\"24\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"124\" y=\"62\" width=\"8\" height=\"24\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"132\" y=\"62\" width=\"8\" height=\"24\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"140\" y=\"62\" width=\"8\" height=\"24\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"148\" y=\"62\" width=\"8\" height=\"24\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"166\" y=\"79\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"start\" font-weight=\"bold\">12 ช่อง</text><text x=\"8\" y=\"119\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">แก้ม</text><rect x=\"60\" y=\"102\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"68\" y=\"102\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"76\" y=\"102\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"84\" y=\"102\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"92\" y=\"102\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"100\" y=\"102\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"108\" y=\"102\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"116\" y=\"102\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"124\" y=\"102\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"132\" y=\"102\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"140\" y=\"102\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"148\" y=\"102\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"156\" y=\"102\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"164\" y=\"102\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"172\" y=\"102\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"190\" y=\"119\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"start\" font-weight=\"bold\">15 ช่อง</text><text x=\"160\" y=\"160\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">รวม 8 + 12 + 15 = 35 ช่อง = 350 เม็ด</text></svg>"
      },
      {
        "kind": "calc",
        "prompt": "ลูกปัดทั้งหมด 350 เม็ด แก้มได้กี่เม็ด",
        "choices": [
          "80 เม็ด",
          "120 เม็ด",
          "150 เม็ด",
          "175 เม็ด"
        ],
        "answer": 3,
        "hints": [
          "350 เม็ด ตรงกับช่องทั้งหมดกี่ช่อง ลองบวก 8 + 12 + 15",
          "รวม 35 ช่อง = 350 เม็ด ดังนั้น 1 ช่อง = 10 เม็ด และแก้มมี 15 ช่อง"
        ],
        "explain": "350 เม็ดคือลูกปัด<b>ทั้งหมด</b> จึงตรงกับช่องรวม 8 + 12 + 15 = <b>35 ช่อง</b><br>1 ช่อง = 350 ÷ 35 = 10 เม็ด<br>แก้มมี 15 ช่อง ได้ 15 × 10 = <b>150 เม็ด</b><br>ตรวจ: ก้อย 80 + ขิม 120 + แก้ม 150 = 350 เม็ด ตรงกับโจทย์<br>ตัวเลือก 80 เป็นของก้อย 120 เป็นของขิม และ 175 มาจากการใช้ 2 : 3 : 5 (รวม 10 ช่อง) โดยไม่ได้ปรับขิมให้เท่ากันก่อน",
        "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แท่งรวม ก้อย 8 ช่อง ขิม 12 ช่อง แก้ม 15 ช่อง รวม 35 ช่อง เท่ากับ 350 เม็ด\"><text x=\"8\" y=\"39\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ก้อย</text><rect x=\"60\" y=\"22\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"68\" y=\"22\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"76\" y=\"22\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"84\" y=\"22\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"92\" y=\"22\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"100\" y=\"22\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"108\" y=\"22\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"116\" y=\"22\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"134\" y=\"39\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"start\" font-weight=\"bold\">8 ช่อง = 80 เม็ด</text><text x=\"8\" y=\"79\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ขิม</text><rect x=\"60\" y=\"62\" width=\"8\" height=\"24\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"68\" y=\"62\" width=\"8\" height=\"24\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"76\" y=\"62\" width=\"8\" height=\"24\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"84\" y=\"62\" width=\"8\" height=\"24\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"92\" y=\"62\" width=\"8\" height=\"24\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"100\" y=\"62\" width=\"8\" height=\"24\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"108\" y=\"62\" width=\"8\" height=\"24\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"116\" y=\"62\" width=\"8\" height=\"24\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"124\" y=\"62\" width=\"8\" height=\"24\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"132\" y=\"62\" width=\"8\" height=\"24\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"140\" y=\"62\" width=\"8\" height=\"24\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"148\" y=\"62\" width=\"8\" height=\"24\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"166\" y=\"79\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"start\" font-weight=\"bold\">12 ช่อง = 120 เม็ด</text><text x=\"8\" y=\"119\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">แก้ม</text><rect x=\"60\" y=\"102\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"68\" y=\"102\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"76\" y=\"102\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"84\" y=\"102\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"92\" y=\"102\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"100\" y=\"102\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"108\" y=\"102\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"116\" y=\"102\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"124\" y=\"102\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"132\" y=\"102\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"140\" y=\"102\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"148\" y=\"102\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"156\" y=\"102\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"164\" y=\"102\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><rect x=\"172\" y=\"102\" width=\"8\" height=\"24\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"1\"/><text x=\"190\" y=\"119\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"start\" font-weight=\"bold\">15 ช่อง = 150 เม็ด</text><text x=\"160\" y=\"160\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">1 ช่อง = 350 ÷ 35 = 10 เม็ด</text></svg>"
      }
    ],
    "answer": "150 เม็ด",
    "recap": [
      "ทำขิมให้เป็น 12 ช่อง: 2 : 3 = 8 : 12 และ 4 : 5 = 12 : 15",
      "ก้อย : ขิม : แก้ม = 8 : 12 : 15 รวม 35 ช่อง = 350 เม็ด",
      "1 ช่อง = 350 ÷ 35 = 10 เม็ด แก้มได้ 15 × 10 = 150 เม็ด"
    ],
    "trap": "เอา 2 : 3 กับ 4 : 5 มาต่อกันเป็น 2 : 3 : 5 เลยไม่ได้ เพราะขิมในคู่แรกเป็น 3 ช่อง แต่ในคู่หลังเป็น 4 ช่อง ต้องปรับให้เท่ากันก่อน"
  },
  {
    "id": "tm-fraction-1",
    "type": "fraction",
    "level": 1,
    "title": "ใช้เงินไป 3/8",
    "src": "โจทย์ฝึกเพิ่ม",
    "q": "น้ำหวานมีเงิน 240 บาท ใช้ซื้อสมุดวาดเขียนไป <sup>3</sup>/<sub>8</sub> ของเงินที่มี น้ำหวานเหลือเงินกี่บาท",
    "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แท่งเงิน 240 บาท แบ่ง 8 ช่อง แรเงา 3 ช่องคือส่วนที่ใช้ไป\"><line x1=\"24\" y1=\"50\" x2=\"296\" y2=\"50\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"24\" y1=\"46\" x2=\"24\" y2=\"54\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"296\" y1=\"46\" x2=\"296\" y2=\"54\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"160\" y=\"43\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">เงินทั้งหมด 240 บาท</text><rect x=\"24\" y=\"64\" width=\"34\" height=\"40\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"58\" y=\"64\" width=\"34\" height=\"40\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"92\" y=\"64\" width=\"34\" height=\"40\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"126\" y=\"64\" width=\"34\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"160\" y=\"64\" width=\"34\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"194\" y=\"64\" width=\"34\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"228\" y=\"64\" width=\"34\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"262\" y=\"64\" width=\"34\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"24\" y1=\"118\" x2=\"126\" y2=\"118\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"24\" y1=\"114\" x2=\"24\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"126\" y1=\"114\" x2=\"126\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"75\" y=\"135\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ใช้ไป 3 ช่อง</text><line x1=\"126\" y1=\"118\" x2=\"296\" y2=\"118\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"126\" y1=\"114\" x2=\"126\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"296\" y1=\"114\" x2=\"296\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"211\" y=\"135\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">เหลือ ? บาท</text></svg>",
    "steps": [
      {
        "kind": "ask",
        "prompt": "โจทย์ถามหาอะไร",
        "choices": [
          "เงินที่ใช้ซื้อสมุด",
          "เงินที่เหลือ",
          "เงินที่มีตอนแรก"
        ],
        "answer": 2,
        "hints": [
          "อ่านประโยคสุดท้ายของโจทย์",
          "โจทย์ถามว่า <b>เหลือ</b>เงินกี่บาท"
        ],
        "explain": "ประโยคสุดท้ายถามว่า น้ำหวาน<b>เหลือ</b>เงินกี่บาท<br>เงินตอนแรก 240 บาท โจทย์ให้มาแล้ว ส่วนเงินที่ใช้ซื้อสมุดเป็นผลระหว่างทาง<br>ในรูป ส่วนที่เหลือคือช่องที่<b>ไม่ได้แรเงา</b>"
      },
      {
        "kind": "given",
        "prompt": "ใช้ไป 3/8 ของเงินที่มี หมายความว่าอย่างไร",
        "choices": [
          "แบ่งเงินเป็น 8 ช่องเท่า ๆ กัน ใช้ไป 3 ช่อง",
          "แบ่งเงินเป็น 3 ช่องเท่า ๆ กัน ใช้ไป 8 ช่อง",
          "ใช้เงินไป 3 บาท จาก 8 บาท"
        ],
        "answer": 1,
        "hints": [
          "ตัวเลขข้างล่างของเศษส่วน (ตัวส่วน) บอกว่าแบ่งเป็นกี่ช่อง",
          "ตัวส่วนคือ 8 จึงแบ่ง 8 ช่อง ตัวเศษคือ 3 จึงใช้ไป 3 ช่อง"
        ],
        "explain": "<b>ตัวส่วน 8</b> บอกว่าแบ่งเงินทั้งหมดเป็น 8 ช่องเท่า ๆ กัน<br><b>ตัวเศษ 3</b> บอกว่าใช้ไป 3 ช่อง (ช่องที่แรเงาในรูป)<br>เศษส่วนไม่ได้บอกจำนวนบาทตรง ๆ จึงไม่ใช่ 3 บาทจาก 8 บาท เราต้องหาก่อนว่า 1 ช่องเท่ากับกี่บาท"
      },
      {
        "kind": "calc",
        "prompt": "เงิน 240 บาท แบ่ง 8 ช่องเท่า ๆ กัน 1 ช่อง เท่ากับกี่บาท",
        "choices": [
          "80 บาท",
          "48 บาท",
          "30 บาท"
        ],
        "answer": 3,
        "hints": [
          "เงินทั้งหมดคือทั้ง 8 ช่อง ไม่ใช่แค่ช่องที่แรเงา",
          "240 ÷ 8 ได้เท่าไร (24 ÷ 8 = 3)"
        ],
        "explain": "240 บาทคือเงิน<b>ทั้งหมด</b> จึงตรงกับ 8 ช่อง<br>1 ช่อง = 240 ÷ 8 = <b>30 บาท</b><br>ส่วน 80 มาจาก 240 ÷ 3 และ 48 มาจาก 240 ÷ 5 ซึ่งหารผิดจำนวนช่อง เพราะ 240 บาทไม่ใช่ของ 3 ช่องหรือ 5 ช่อง",
        "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แท่งเงิน 240 บาท แบ่ง 8 ช่อง แรเงา 3 ช่องคือส่วนที่ใช้ไป\"><line x1=\"24\" y1=\"50\" x2=\"296\" y2=\"50\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"24\" y1=\"46\" x2=\"24\" y2=\"54\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"296\" y1=\"46\" x2=\"296\" y2=\"54\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"160\" y=\"43\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">เงินทั้งหมด 240 บาท</text><rect x=\"24\" y=\"64\" width=\"34\" height=\"40\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"41\" y=\"89\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">30</text><rect x=\"58\" y=\"64\" width=\"34\" height=\"40\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"75\" y=\"89\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">30</text><rect x=\"92\" y=\"64\" width=\"34\" height=\"40\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"109\" y=\"89\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">30</text><rect x=\"126\" y=\"64\" width=\"34\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"143\" y=\"89\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">30</text><rect x=\"160\" y=\"64\" width=\"34\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"177\" y=\"89\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">30</text><rect x=\"194\" y=\"64\" width=\"34\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"211\" y=\"89\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">30</text><rect x=\"228\" y=\"64\" width=\"34\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"245\" y=\"89\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">30</text><rect x=\"262\" y=\"64\" width=\"34\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"279\" y=\"89\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">30</text><line x1=\"24\" y1=\"118\" x2=\"126\" y2=\"118\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"24\" y1=\"114\" x2=\"24\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"126\" y1=\"114\" x2=\"126\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"75\" y=\"135\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ใช้ไป 3 ช่อง</text><line x1=\"126\" y1=\"118\" x2=\"296\" y2=\"118\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"126\" y1=\"114\" x2=\"126\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"296\" y1=\"114\" x2=\"296\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"211\" y=\"135\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">เหลือ ? บาท</text></svg>"
      },
      {
        "kind": "calc",
        "prompt": "น้ำหวานเหลือเงินกี่บาท",
        "choices": [
          "90 บาท",
          "150 บาท",
          "210 บาท",
          "237 บาท"
        ],
        "answer": 2,
        "hints": [
          "ใช้ไป 3 ช่อง จาก 8 ช่อง เหลือกี่ช่อง",
          "เหลือ 8 − 3 = 5 ช่อง ช่องละ 30 บาท"
        ],
        "explain": "ใช้ไป 3 ช่อง จาก 8 ช่อง จึงเหลือ 8 − 3 = <b>5 ช่อง</b><br>5 × 30 = <b>150 บาท</b><br>ตรวจอีกทาง: ใช้ไป 3 × 30 = 90 บาท แล้ว 240 − 90 = 150 บาท ตรงกัน<br>ตัวเลือก 90 บาทคือเงินที่<b>ใช้ไป</b> ไม่ใช่ที่เหลือ ตัวเลือก 210 มาจากการลบออกแค่ 1 ช่อง และ 237 มาจาก 240 − 3 ซึ่งเอาตัวเศษไปลบเป็นบาท",
        "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แท่งเงิน 240 บาท แบ่ง 8 ช่อง แรเงา 3 ช่องคือส่วนที่ใช้ไป\"><line x1=\"24\" y1=\"50\" x2=\"296\" y2=\"50\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"24\" y1=\"46\" x2=\"24\" y2=\"54\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"296\" y1=\"46\" x2=\"296\" y2=\"54\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"160\" y=\"43\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">เงินทั้งหมด 240 บาท</text><rect x=\"24\" y=\"64\" width=\"34\" height=\"40\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"41\" y=\"89\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">30</text><rect x=\"58\" y=\"64\" width=\"34\" height=\"40\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"75\" y=\"89\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">30</text><rect x=\"92\" y=\"64\" width=\"34\" height=\"40\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"109\" y=\"89\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">30</text><rect x=\"126\" y=\"64\" width=\"34\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"143\" y=\"89\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">30</text><rect x=\"160\" y=\"64\" width=\"34\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"177\" y=\"89\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">30</text><rect x=\"194\" y=\"64\" width=\"34\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"211\" y=\"89\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">30</text><rect x=\"228\" y=\"64\" width=\"34\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"245\" y=\"89\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">30</text><rect x=\"262\" y=\"64\" width=\"34\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"279\" y=\"89\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">30</text><line x1=\"24\" y1=\"118\" x2=\"126\" y2=\"118\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"24\" y1=\"114\" x2=\"24\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"126\" y1=\"114\" x2=\"126\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"75\" y=\"135\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">ใช้ไป 90 บาท</text><line x1=\"126\" y1=\"118\" x2=\"296\" y2=\"118\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"126\" y1=\"114\" x2=\"126\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"296\" y1=\"114\" x2=\"296\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"211\" y=\"135\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">เหลือ 5 × 30 = 150 บาท</text></svg>"
      }
    ],
    "answer": "150 บาท",
    "recap": [
      "แบ่ง 240 บาทเป็น 8 ช่อง ช่องละ 240 ÷ 8 = 30 บาท",
      "ใช้ไป 3 ช่อง เหลือ 8 − 3 = 5 ช่อง",
      "เหลือ 5 × 30 = 150 บาท"
    ],
    "trap": "คิดได้ 3 × 30 = 90 บาทแล้วรีบตอบ อันนั้นคือเงินที่<b>ใช้ไป</b> แต่โจทย์ถามเงินที่<b>เหลือ</b>"
  },
  {
    "id": "tm-fraction-2",
    "type": "fraction",
    "level": 2,
    "title": "เหลืออีก 90 หน้า",
    "src": "โจทย์ฝึกเพิ่ม",
    "q": "ภูผาอ่านหนังสือเล่มหนึ่งไปแล้ว <sup>2</sup>/<sub>5</sub> ของเล่ม ยังเหลืออีก 90 หน้าที่ยังไม่ได้อ่าน หนังสือเล่มนี้มีทั้งหมดกี่หน้า",
    "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แท่งหนังสือแบ่ง 5 ช่อง แรเงา 2 ช่องคืออ่านแล้ว อีก 3 ช่องคือเหลือ 90 หน้า\"><line x1=\"25\" y1=\"50\" x2=\"295\" y2=\"50\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"25\" y1=\"46\" x2=\"25\" y2=\"54\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"295\" y1=\"46\" x2=\"295\" y2=\"54\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"160\" y=\"43\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">ทั้งเล่ม ? หน้า</text><rect x=\"25\" y=\"64\" width=\"54\" height=\"40\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"79\" y=\"64\" width=\"54\" height=\"40\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"133\" y=\"64\" width=\"54\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"187\" y=\"64\" width=\"54\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"241\" y=\"64\" width=\"54\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"25\" y1=\"118\" x2=\"133\" y2=\"118\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"25\" y1=\"114\" x2=\"25\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"133\" y1=\"114\" x2=\"133\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"79\" y=\"135\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">อ่านแล้ว 2/5</text><line x1=\"133\" y1=\"118\" x2=\"295\" y2=\"118\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"133\" y1=\"114\" x2=\"133\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"295\" y1=\"114\" x2=\"295\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"214\" y=\"135\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">เหลือ 90 หน้า</text></svg>",
    "steps": [
      {
        "kind": "ask",
        "prompt": "โจทย์ถามหาอะไร",
        "choices": [
          "หนังสือทั้งเล่มมีกี่หน้า",
          "อ่านไปแล้วกี่หน้า",
          "เหลืออีกกี่หน้า"
        ],
        "answer": 1,
        "hints": [
          "อ่านประโยคสุดท้ายของโจทย์",
          "โจทย์ถามจำนวนหน้า<b>ทั้งหมด</b>ของหนังสือ"
        ],
        "explain": "ประโยคสุดท้ายถามว่า หนังสือมี<b>ทั้งหมด</b>กี่หน้า<br>ข้อนี้กลับด้านกับข้อที่แล้ว คือรู้ส่วนที่เหลือ (90 หน้า) แล้วให้ย้อนหาทั้งหมด<br>ในรูป ทั้งหมดคือทั้งแท่ง 5 ช่อง"
      },
      {
        "kind": "given",
        "prompt": "อ่านไปแล้ว 2/5 ของเล่ม ส่วนที่ยังไม่ได้อ่านเป็นเศษส่วนเท่าใดของเล่ม",
        "choices": [
          "2/5",
          "3/5",
          "5/2"
        ],
        "answer": 2,
        "hints": [
          "ทั้งเล่มมี 5 ช่อง อ่านไปแล้ว 2 ช่อง นับช่องที่ไม่แรเงาในรูป",
          "เหลือ 5 − 2 = 3 ช่อง จาก 5 ช่อง"
        ],
        "explain": "ทั้งเล่มคือ 5 ช่อง จาก 5 ช่อง อ่านไปแล้ว 2 ช่อง<br>เหลือ 5 − 2 = 3 ช่อง จาก 5 ช่อง คือ <b>3/5</b> ของเล่ม<br>เขียนเป็นเลข: 1 − 2/5 = 5/5 − 2/5 = 3/5<br>ระวัง 2/5 เป็นส่วนที่<b>อ่านแล้ว</b> ไม่ใช่ส่วนที่เหลือ"
      },
      {
        "kind": "plan",
        "prompt": "ตัวเลข 90 หน้า ในโจทย์ ตรงกับกี่ช่องในรูป",
        "choices": [
          "2 ช่อง (ที่อ่านแล้ว)",
          "5 ช่อง (ทั้งเล่ม)",
          "3 ช่อง (ที่ยังไม่ได้อ่าน)"
        ],
        "answer": 3,
        "hints": [
          "90 หน้า เป็นหน้าที่อ่านแล้ว หรือหน้าที่ยังไม่ได้อ่าน",
          "โจทย์บอกว่า ยัง<b>เหลือ</b>อีก 90 หน้า และส่วนที่เหลือคือ 3 ช่อง"
        ],
        "explain": "โจทย์บอกว่า <b>ยังเหลืออีก 90 หน้า</b> ที่ยังไม่ได้อ่าน<br>ส่วนที่ยังไม่ได้อ่านคือ <b>3 ช่อง</b> ดังนั้น 3 ช่อง = 90 หน้า<br>ขั้นนี้สำคัญที่สุดของข้อ ถ้าจับ 90 ไปเท่ากับ 2 ช่อง (ส่วนที่อ่านแล้ว) หรือ 5 ช่อง (ทั้งเล่ม) ที่เหลือจะผิดหมด"
      },
      {
        "kind": "calc",
        "prompt": "1 ช่อง เท่ากับกี่หน้า",
        "choices": [
          "30 หน้า",
          "45 หน้า",
          "18 หน้า"
        ],
        "answer": 1,
        "hints": [
          "3 ช่อง เท่ากับ 90 หน้า ต้องแบ่ง 90 เป็นกี่ส่วน",
          "90 ÷ 3 ได้เท่าไร"
        ],
        "explain": "3 ช่อง = 90 หน้า<br>1 ช่อง = 90 ÷ 3 = <b>30 หน้า</b><br>ส่วน 45 มาจาก 90 ÷ 2 และ 18 มาจาก 90 ÷ 5 ซึ่งจับ 90 หน้าผิดช่อง",
        "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แท่งหนังสือแบ่ง 5 ช่อง แรเงา 2 ช่องคืออ่านแล้ว อีก 3 ช่องคือเหลือ 90 หน้า\"><line x1=\"25\" y1=\"50\" x2=\"295\" y2=\"50\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"25\" y1=\"46\" x2=\"25\" y2=\"54\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"295\" y1=\"46\" x2=\"295\" y2=\"54\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"160\" y=\"43\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">ทั้งเล่ม ? หน้า</text><rect x=\"25\" y=\"64\" width=\"54\" height=\"40\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"52\" y=\"89\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">30</text><rect x=\"79\" y=\"64\" width=\"54\" height=\"40\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"106\" y=\"89\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">30</text><rect x=\"133\" y=\"64\" width=\"54\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"160\" y=\"89\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">30</text><rect x=\"187\" y=\"64\" width=\"54\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"214\" y=\"89\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">30</text><rect x=\"241\" y=\"64\" width=\"54\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"268\" y=\"89\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">30</text><line x1=\"25\" y1=\"118\" x2=\"133\" y2=\"118\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"25\" y1=\"114\" x2=\"25\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"133\" y1=\"114\" x2=\"133\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"79\" y=\"135\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">อ่านแล้ว 2/5</text><line x1=\"133\" y1=\"118\" x2=\"295\" y2=\"118\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"133\" y1=\"114\" x2=\"133\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"295\" y1=\"114\" x2=\"295\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"214\" y=\"135\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">เหลือ 90 หน้า</text></svg>"
      },
      {
        "kind": "calc",
        "prompt": "หนังสือเล่มนี้มีทั้งหมดกี่หน้า",
        "choices": [
          "60 หน้า",
          "36 หน้า",
          "150 หน้า",
          "225 หน้า"
        ],
        "answer": 3,
        "hints": [
          "ทั้งเล่มมีกี่ช่อง",
          "ทั้งเล่ม 5 ช่อง ช่องละ 30 หน้า"
        ],
        "explain": "ทั้งเล่มมี <b>5 ช่อง</b> ช่องละ 30 หน้า<br>5 × 30 = <b>150 หน้า</b><br>ตรวจ: อ่านแล้ว 2 × 30 = 60 หน้า เหลือ 150 − 60 = 90 หน้า ตรงกับโจทย์<br>ตัวเลือก 60 คือหน้าที่อ่านแล้ว ตัวเลือก 36 มาจาก 2/5 × 90 ซึ่งได้น้อยกว่า 90 หน้าเสียอีก ทั้งเล่มต้องมากกว่าส่วนที่เหลือ และ 225 มาจากการคิดว่า 90 หน้าเป็น 2 ช่อง",
        "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แท่งหนังสือแบ่ง 5 ช่อง แรเงา 2 ช่องคืออ่านแล้ว อีก 3 ช่องคือเหลือ 90 หน้า\"><line x1=\"25\" y1=\"50\" x2=\"295\" y2=\"50\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"25\" y1=\"46\" x2=\"25\" y2=\"54\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"295\" y1=\"46\" x2=\"295\" y2=\"54\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"160\" y=\"43\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">ทั้งเล่ม 5 × 30 = 150 หน้า</text><rect x=\"25\" y=\"64\" width=\"54\" height=\"40\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"52\" y=\"89\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">30</text><rect x=\"79\" y=\"64\" width=\"54\" height=\"40\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"106\" y=\"89\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">30</text><rect x=\"133\" y=\"64\" width=\"54\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"160\" y=\"89\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">30</text><rect x=\"187\" y=\"64\" width=\"54\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"214\" y=\"89\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">30</text><rect x=\"241\" y=\"64\" width=\"54\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"268\" y=\"89\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">30</text><line x1=\"25\" y1=\"118\" x2=\"133\" y2=\"118\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"25\" y1=\"114\" x2=\"25\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"133\" y1=\"114\" x2=\"133\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"79\" y=\"135\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">อ่านแล้ว 2/5</text><line x1=\"133\" y1=\"118\" x2=\"295\" y2=\"118\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"133\" y1=\"114\" x2=\"133\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"295\" y1=\"114\" x2=\"295\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"214\" y=\"135\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">เหลือ 90 หน้า</text></svg>"
      }
    ],
    "answer": "150 หน้า",
    "recap": [
      "อ่านแล้ว 2 ช่อง จาก 5 ช่อง เหลือ 5 − 2 = 3 ช่อง",
      "3 ช่อง = 90 หน้า ดังนั้น 1 ช่อง = 90 ÷ 3 = 30 หน้า",
      "ทั้งเล่ม 5 ช่อง = 5 × 30 = 150 หน้า"
    ],
    "trap": "90 หน้าเป็นของส่วนที่<b>เหลือ</b> (3 ช่อง) ไม่ใช่ของส่วนที่อ่านแล้ว (2 ช่อง) ถ้าเอา 90 ÷ 2 จะได้คำตอบ 225 หน้า ซึ่งผิด"
  },
  {
    "id": "tm-fraction-3",
    "type": "fraction",
    "level": 3,
    "title": "ใช้ 1/4 ของที่เหลือ",
    "src": "โจทย์ฝึกเพิ่ม",
    "q": "ใบเตยได้เงินค่าขนมมาก้อนหนึ่ง ใช้ <sup>1</sup>/<sub>3</sub> ของเงินทั้งหมดซื้อหนังสือ แล้วใช้ <sup>1</sup>/<sub>4</sub> ของเงิน<b>ที่เหลือ</b>ซื้อขนม สุดท้ายเหลือเงิน 180 บาท ตอนแรกใบเตยมีเงินกี่บาท",
    "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แท่งเงินแบ่ง 3 ช่อง แรเงา 1 ช่องคือซื้อหนังสือ อีก 2 ช่องคือเงินที่เหลือหลังซื้อหนังสือ\"><line x1=\"25\" y1=\"50\" x2=\"295\" y2=\"50\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"25\" y1=\"46\" x2=\"25\" y2=\"54\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"295\" y1=\"46\" x2=\"295\" y2=\"54\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"160\" y=\"43\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">เงินทั้งหมด ? บาท</text><rect x=\"25\" y=\"64\" width=\"90\" height=\"40\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"115\" y=\"64\" width=\"90\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"205\" y=\"64\" width=\"90\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"70\" y=\"89\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">หนังสือ</text><line x1=\"115\" y1=\"118\" x2=\"295\" y2=\"118\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"115\" y1=\"114\" x2=\"115\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"295\" y1=\"114\" x2=\"295\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"205\" y=\"135\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">เหลือหลังซื้อหนังสือ</text><text x=\"160\" y=\"164\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ซื้อขนม 1/4 ของส่วนที่เหลือนี้ แล้วเหลือ 180 บาท</text></svg>",
    "steps": [
      {
        "kind": "ask",
        "prompt": "โจทย์ถามหาอะไร",
        "choices": [
          "เงินที่เหลือตอนสุดท้าย",
          "เงินที่มีตอนแรก",
          "เงินที่ใช้ซื้อขนม"
        ],
        "answer": 2,
        "hints": [
          "อ่านประโยคสุดท้ายของโจทย์",
          "โจทย์ถามว่า <b>ตอนแรก</b>มีเงินกี่บาท"
        ],
        "explain": "ประโยคสุดท้ายถามว่า <b>ตอนแรก</b>ใบเตยมีเงินกี่บาท คือเงินทั้งหมดก่อนซื้อของ<br>เงินที่เหลือตอนสุดท้าย 180 บาท โจทย์ให้มาแล้ว<br>ข้อนี้ต้องคิดย้อนจากเงินที่เหลือ กลับไปหาเงินทั้งแท่ง"
      },
      {
        "kind": "given",
        "prompt": "ซื้อหนังสือไป 1/3 ของเงินทั้งหมด เงินที่เหลือหลังซื้อหนังสือเป็นเศษส่วนเท่าใดของเงินทั้งหมด",
        "choices": [
          "1/3",
          "3/4",
          "2/3"
        ],
        "answer": 3,
        "hints": [
          "ดูรูป แท่งแบ่ง 3 ช่อง แรเงาไป 1 ช่อง เหลือกี่ช่อง",
          "เหลือ 3 − 1 = 2 ช่อง จาก 3 ช่อง"
        ],
        "explain": "แบ่งเงินทั้งหมดเป็น 3 ช่อง ซื้อหนังสือ 1 ช่อง<br>เหลือ 3 − 1 = 2 ช่อง จาก 3 ช่อง คือ <b>2/3</b> ของเงินทั้งหมด<br>จำไว้ว่าตอนนี้ <b>ที่เหลือ</b> คือ 2 ช่องนี้ ค่าขนมจะคิดจากส่วนนี้ ไม่ใช่จากทั้งแท่ง"
      },
      {
        "kind": "plan",
        "prompt": "ค่าขนมคือ 1/4 ของเงินที่เหลือ (คือ 1/4 ของ 2/3) ค่าขนมเป็นเศษส่วนเท่าใดของเงิน<b>ทั้งหมด</b>",
        "choices": [
          "1/4",
          "1/6",
          "1/12"
        ],
        "answer": 2,
        "hints": [
          "คำว่า ของ ในเศษส่วน คือการคูณ ลองคิด 1/4 × 2/3",
          "1/4 × 2/3 = 2/12 แล้วทอนให้เป็นเศษส่วนอย่างต่ำ"
        ],
        "explain": "คำว่า <b>ของ</b> แปลว่าคูณ: 1/4 × 2/3 = 2/12 = <b>1/6</b> ของเงินทั้งหมด<br>ดูจากรูปก็ได้: เอา 2 ช่องที่เหลือมาแบ่ง 4 ส่วน แต่ละส่วนจะเท่ากับ<b>ครึ่งช่อง</b> ถ้าซอยทุกช่องเป็นครึ่ง ทั้งแท่งจะมี 6 ช่องเล็ก ค่าขนมคือ 1 ช่องเล็ก<br>ตัวเลือก 1/4 ผิดเพราะนั่นคือ 1/4 ของทั้งแท่ง แต่โจทย์บอกว่า 1/4 ของ<b>ที่เหลือ</b>",
        "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แท่งเงินแบ่ง 6 ช่องเล็ก หนังสือ 2 ช่อง ขนม 1 ช่อง เหลือ 3 ช่อง เท่ากับ 180 บาท\"><line x1=\"25\" y1=\"50\" x2=\"295\" y2=\"50\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"25\" y1=\"46\" x2=\"25\" y2=\"54\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"295\" y1=\"46\" x2=\"295\" y2=\"54\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"160\" y=\"43\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">เงินทั้งหมด ? บาท</text><rect x=\"25\" y=\"64\" width=\"45\" height=\"40\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"70\" y=\"64\" width=\"45\" height=\"40\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"115\" y=\"64\" width=\"45\" height=\"40\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"160\" y=\"64\" width=\"45\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"205\" y=\"64\" width=\"45\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><rect x=\"250\" y=\"64\" width=\"45\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"25\" y1=\"118\" x2=\"115\" y2=\"118\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"25\" y1=\"114\" x2=\"25\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"115\" y1=\"114\" x2=\"115\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"70\" y=\"135\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">หนังสือ</text><line x1=\"115\" y1=\"118\" x2=\"160\" y2=\"118\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"115\" y1=\"114\" x2=\"115\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"160\" y1=\"114\" x2=\"160\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"137.5\" y=\"135\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ขนม</text><line x1=\"160\" y1=\"118\" x2=\"295\" y2=\"118\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"160\" y1=\"114\" x2=\"160\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"295\" y1=\"114\" x2=\"295\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"227.5\" y=\"135\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">เหลือ 180 บาท</text></svg>"
      },
      {
        "kind": "calc",
        "prompt": "ตอนนี้แท่งมี 6 ช่องเล็ก หนังสือ 2 ช่อง ขนม 1 ช่อง เงินที่เหลือ 180 บาท ตรงกับกี่ช่องเล็ก",
        "choices": [
          "3 ช่อง",
          "4 ช่อง",
          "5 ช่อง"
        ],
        "answer": 1,
        "hints": [
          "เอาช่องทั้งหมด ลบช่องหนังสือ และลบช่องขนม",
          "6 − 2 − 1 ได้เท่าไร"
        ],
        "explain": "ทั้งหมด 6 ช่องเล็ก หนังสือ 1/3 = 2 ช่อง ขนม 1/6 = 1 ช่อง<br>เหลือ 6 − 2 − 1 = <b>3 ช่อง</b> ดังนั้น 3 ช่อง = 180 บาท<br>ตัวเลือก 4 ช่องคือเงินที่เหลือหลังซื้อหนังสือ (ยังไม่ได้หักค่าขนม) และ 5 ช่องคือหักแต่ค่าขนม ลืมหักค่าหนังสือ"
      },
      {
        "kind": "calc",
        "prompt": "ตอนแรกใบเตยมีเงินกี่บาท",
        "choices": [
          "270 บาท",
          "360 บาท",
          "432 บาท",
          "540 บาท"
        ],
        "answer": 2,
        "hints": [
          "หา 1 ช่องเล็กก่อน จาก 3 ช่อง = 180 บาท",
          "1 ช่อง = 180 ÷ 3 = 60 บาท และเงินทั้งหมดมี 6 ช่อง"
        ],
        "explain": "3 ช่อง = 180 บาท ดังนั้น 1 ช่อง = 180 ÷ 3 = 60 บาท<br>เงินทั้งหมด 6 ช่อง = 6 × 60 = <b>360 บาท</b><br>ตรวจ: ซื้อหนังสือ 1/3 ของ 360 = 120 บาท เหลือ 240 บาท ซื้อขนม 1/4 ของ 240 = 60 บาท เหลือ 240 − 60 = 180 บาท ตรงกับโจทย์<br>ตัวเลือก 432 มาจากการคิดว่าใช้ไป 1/3 + 1/4 = 7/12 ของทั้งหมด ซึ่งผิด เพราะ 1/4 เป็นของที่เหลือ",
        "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"แท่งเงินแบ่ง 6 ช่องเล็ก หนังสือ 2 ช่อง ขนม 1 ช่อง เหลือ 3 ช่อง เท่ากับ 180 บาท\"><line x1=\"25\" y1=\"50\" x2=\"295\" y2=\"50\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"25\" y1=\"46\" x2=\"25\" y2=\"54\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"295\" y1=\"46\" x2=\"295\" y2=\"54\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"160\" y=\"43\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">เงินทั้งหมด 6 × 60 = 360 บาท</text><rect x=\"25\" y=\"64\" width=\"45\" height=\"40\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"47.5\" y=\"89\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">60</text><rect x=\"70\" y=\"64\" width=\"45\" height=\"40\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"92.5\" y=\"89\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">60</text><rect x=\"115\" y=\"64\" width=\"45\" height=\"40\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"137.5\" y=\"89\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">60</text><rect x=\"160\" y=\"64\" width=\"45\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"182.5\" y=\"89\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">60</text><rect x=\"205\" y=\"64\" width=\"45\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"227.5\" y=\"89\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">60</text><rect x=\"250\" y=\"64\" width=\"45\" height=\"40\" fill=\"#f6eddc\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"272.5\" y=\"89\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">60</text><line x1=\"25\" y1=\"118\" x2=\"115\" y2=\"118\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"25\" y1=\"114\" x2=\"25\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"115\" y1=\"114\" x2=\"115\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"70\" y=\"135\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">หนังสือ</text><line x1=\"115\" y1=\"118\" x2=\"160\" y2=\"118\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"115\" y1=\"114\" x2=\"115\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"160\" y1=\"114\" x2=\"160\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"137.5\" y=\"135\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ขนม</text><line x1=\"160\" y1=\"118\" x2=\"295\" y2=\"118\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"160\" y1=\"114\" x2=\"160\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><line x1=\"295\" y1=\"114\" x2=\"295\" y2=\"122\" stroke=\"#1B2540\" stroke-width=\"1.5\"/><text x=\"227.5\" y=\"135\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">เหลือ 180 บาท</text></svg>"
      }
    ],
    "answer": "360 บาท",
    "recap": [
      "ซื้อหนังสือ 1/3 เหลือ 2/3 ของเงินทั้งหมด",
      "ค่าขนม 1/4 ของ 2/3 = 1/6 ของทั้งหมด จึงเหลือ 6 − 2 − 1 = 3 ช่อง จาก 6 ช่อง",
      "3 ช่อง = 180 บาท ดังนั้น 1 ช่อง = 60 บาท เงินทั้งหมด 6 × 60 = 360 บาท"
    ],
    "trap": "เอา 1/3 + 1/4 = 7/12 แล้วคิดว่าเหลือ 5/12 จะได้ 432 บาท ซึ่งผิด เพราะ 1/4 เป็นของ<b>ที่เหลือ</b> ไม่ใช่ของเงินทั้งหมด"
  },
  {
    "id": "tm-speed-1",
    "type": "speed",
    "level": 1,
    "title": "เชือกของใครยาวกว่า",
    "src": "แนวบดินทร ชุดที่ 1 ข้อ 8",
    "ref": {
      "sid": "bd-math",
      "qid": "bd-ma-70n-08"
    },
    "q": "นักเรียน 4 คนเตรียมเชือกมาทำงานประดิษฐ์ โดยที่<br>เชือกของต้นกล้ายาว 2.4 เมตร<br>เชือกของใบบัวยาว 2 เมตร กับ 4 เซนติเมตร<br>เชือกของภูผายาว 2,400 มิลลิเมตร<br>เชือกของน้ำใสยาว 204 เซนติเมตร<br>ข้อใดกล่าว<b>ไม่ถูกต้อง</b>",
    "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"เชือก 4 เส้น ยังใช้หน่วยไม่เหมือนกัน\"><text x=\"12\" y=\"18\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ต้นกล้า 2.4 ม. = <tspan fill=\"#c0392b\" font-weight=\"bold\">? ซม.</tspan></text><text x=\"12\" y=\"58\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ใบบัว 2 ม. กับ 4 ซม. = <tspan fill=\"#c0392b\" font-weight=\"bold\">? ซม.</tspan></text><text x=\"12\" y=\"98\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ภูผา 2,400 มม. = <tspan fill=\"#c0392b\" font-weight=\"bold\">? ซม.</tspan></text><text x=\"12\" y=\"138\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">น้ำใส 204 ซม.</text><rect x=\"12\" y=\"144\" width=\"224\" height=\"12\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/></svg>",
    "steps": [
      {
        "kind": "ask",
        "prompt": "โจทย์ให้หาข้อความแบบไหน",
        "choices": [
          "ข้อความที่ถูกต้อง",
          "ข้อความที่ไม่ถูกต้อง",
          "เชือกเส้นที่ยาวที่สุด"
        ],
        "answer": 2,
        "hints": [
          "ดูคำที่เป็นตัวหนาในประโยคสุดท้าย",
          "โจทย์เขียนว่า ข้อใดกล่าว<b>ไม่</b>ถูกต้อง"
        ],
        "explain": "โจทย์ถามว่า ข้อใดกล่าว<b>ไม่ถูกต้อง</b><br>แปลว่าในตัวเลือกจะมีข้อความที่ถูก 3 ข้อ และผิด 1 ข้อ เราต้องเลือกข้อที่<b>ผิด</b><br>โจทย์แบบนี้พลาดง่ายมาก เพราะพอเจอข้อที่ถูกข้อแรกก็รีบตอบ ให้วงคำว่า ไม่ ไว้ก่อนเริ่มทำ"
      },
      {
        "kind": "plan",
        "prompt": "เชือก 4 เส้นใช้หน่วยไม่เหมือนกัน ควรทำอย่างไรก่อนเทียบความยาว",
        "choices": [
          "เทียบตัวเลขได้เลย ตัวเลขมากกว่าคือยาวกว่า",
          "ปัดทุกเส้นให้เป็นจำนวนเต็มก่อน",
          "แปลงทุกเส้นให้เป็นหน่วยเดียวกัน เช่น เซนติเมตร"
        ],
        "answer": 3,
        "hints": [
          "2,400 มิลลิเมตร กับ 2.4 เมตร ตัวเลขต่างกันมาก แต่ยาวต่างกันมากจริงไหม",
          "จะเทียบความยาวได้ ต้องใช้ไม้บรรทัดอันเดียวกัน คือหน่วยเดียวกัน"
        ],
        "explain": "ตัวเลขจะเทียบกันได้ก็ต่อเมื่อ<b>หน่วยเหมือนกัน</b><br>2,400 มิลลิเมตรดูเป็นเลขเยอะ แต่มิลลิเมตรเป็นหน่วยเล็กมาก จึงยังบอกไม่ได้ว่ายาวกว่าเส้นอื่น<br>เลือกแปลงเป็น<b>เซนติเมตร</b> เพราะเป็นหน่วยกลาง ๆ และเชือกของน้ำใสเป็นเซนติเมตรอยู่แล้ว<br>ใช้ 1 เมตร = 100 เซนติเมตร และ 10 มิลลิเมตร = 1 เซนติเมตร"
      },
      {
        "kind": "calc",
        "prompt": "เชือกของต้นกล้า 2.4 เมตร และของภูผา 2,400 มิลลิเมตร เท่ากับกี่เซนติเมตร",
        "choices": [
          "ต้นกล้า 240 ซม. ภูผา 240 ซม.",
          "ต้นกล้า 24 ซม. ภูผา 240 ซม.",
          "ต้นกล้า 240 ซม. ภูผา 24 ซม."
        ],
        "answer": 1,
        "hints": [
          "เมตรเป็นเซนติเมตร ให้คูณ 100 ส่วนมิลลิเมตรเป็นเซนติเมตร ให้หาร 10",
          "2.4 × 100 และ 2,400 ÷ 10 ได้เท่าไร"
        ],
        "explain": "<b>ต้นกล้า</b> 1 เมตร = 100 เซนติเมตร ดังนั้น 2.4 เมตร = 2.4 × 100 = <b>240 ซม.</b><br><b>ภูผา</b> 10 มิลลิเมตร = 1 เซนติเมตร ดังนั้น 2,400 มิลลิเมตร = 2,400 ÷ 10 = <b>240 ซม.</b><br>จำง่าย: แปลงไปหน่วยที่<b>เล็กลง</b> ตัวเลขต้องมากขึ้น (คูณ) แปลงไปหน่วยที่<b>ใหญ่ขึ้น</b> ตัวเลขต้องน้อยลง (หาร)<br>สองเส้นนี้ยาวเท่ากันพอดี",
        "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"เชือก 4 เส้น แปลงเป็นเซนติเมตรแล้วของ น้ำใส ต้นกล้า ภูผา\"><text x=\"12\" y=\"18\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ต้นกล้า 2.4 ม. = <tspan fill=\"#c0392b\" font-weight=\"bold\">240 ซม.</tspan></text><rect x=\"12\" y=\"24\" width=\"264\" height=\"12\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"12\" y=\"58\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ใบบัว 2 ม. กับ 4 ซม. = <tspan fill=\"#c0392b\" font-weight=\"bold\">? ซม.</tspan></text><text x=\"12\" y=\"98\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ภูผา 2,400 มม. = <tspan fill=\"#c0392b\" font-weight=\"bold\">240 ซม.</tspan></text><rect x=\"12\" y=\"104\" width=\"264\" height=\"12\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"12\" y=\"138\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">น้ำใส 204 ซม.</text><rect x=\"12\" y=\"144\" width=\"224\" height=\"12\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/></svg>"
      },
      {
        "kind": "calc",
        "prompt": "เชือกของใบบัวยาว 2 เมตร กับ 4 เซนติเมตร เท่ากับกี่เซนติเมตร",
        "choices": [
          "240 ซม.",
          "204 ซม.",
          "24 ซม."
        ],
        "answer": 2,
        "hints": [
          "แปลงเฉพาะ 2 เมตรเป็นเซนติเมตรก่อน แล้วค่อยบวกอีก 4 เซนติเมตร",
          "2 เมตร = 200 เซนติเมตร แล้ว 200 + 4 ได้เท่าไร"
        ],
        "explain": "2 เมตร = 2 × 100 = 200 เซนติเมตร แล้วบวกอีก 4 เซนติเมตร<br>200 + 4 = <b>204 ซม.</b><br>ตัวเลือก 240 ซม. ผิด เพราะนั่นคือ 2.4 เมตร (2 เมตร กับ 40 เซนติเมตร) ส่วน 2 เมตร กับ 4 เซนติเมตร เขียนเป็นทศนิยมได้ 2.04 เมตร<br>ตอนนี้รู้ครบแล้ว: ต้นกล้า 240, ใบบัว 204, ภูผา 240, น้ำใส 204 ซม.",
        "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"เชือก 4 เส้น แปลงเป็นเซนติเมตรแล้วของ น้ำใส ต้นกล้า ภูผา ใบบัว\"><text x=\"12\" y=\"18\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ต้นกล้า 2.4 ม. = <tspan fill=\"#c0392b\" font-weight=\"bold\">240 ซม.</tspan></text><rect x=\"12\" y=\"24\" width=\"264\" height=\"12\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"12\" y=\"58\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ใบบัว 2 ม. กับ 4 ซม. = <tspan fill=\"#c0392b\" font-weight=\"bold\">204 ซม.</tspan></text><rect x=\"12\" y=\"64\" width=\"224\" height=\"12\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"12\" y=\"98\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">ภูผา 2,400 มม. = <tspan fill=\"#c0392b\" font-weight=\"bold\">240 ซม.</tspan></text><rect x=\"12\" y=\"104\" width=\"264\" height=\"12\" fill=\"#d9c2f7\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"12\" y=\"138\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"start\">น้ำใส 204 ซม.</text><rect x=\"12\" y=\"144\" width=\"224\" height=\"12\" fill=\"#dfff45\" stroke=\"#1B2540\" stroke-width=\"2\"/></svg>"
      },
      {
        "kind": "calc",
        "prompt": "ดูความยาวทั้ง 4 เส้นในรูป แล้วเลือกข้อที่กล่าว<b>ไม่ถูกต้อง</b>",
        "choices": [
          "เชือกของต้นกล้ายาวเท่ากับเชือกของภูผา",
          "เชือกของใบบัวยาวเท่ากับเชือกของน้ำใส",
          "เชือกของภูผายาวกว่าเชือกของน้ำใส",
          "เชือกของใบบัวยาวกว่าเชือกของต้นกล้า"
        ],
        "answer": 4,
        "hints": [
          "ตรวจทีละข้อ โดยแทนชื่อด้วยตัวเลขเซนติเมตร แล้วดูว่าจริงหรือไม่จริง",
          "ใบบัว 204 ซม. กับต้นกล้า 240 ซม. เส้นไหนยาวกว่า"
        ],
        "explain": "ตรวจทีละข้อด้วยตัวเลขเซนติเมตร<br>ข้อ 1 ต้นกล้า 240 = ภูผา 240 ถูก<br>ข้อ 2 ใบบัว 204 = น้ำใส 204 ถูก<br>ข้อ 3 ภูผา 240 ยาวกว่าน้ำใส 204 ถูก<br>ข้อ 4 ใบบัว 204 <b>สั้นกว่า</b>ต้นกล้า 240 แต่ข้อความบอกว่ายาวกว่า จึง<b>ไม่ถูกต้อง</b><br>คำตอบคือข้อ 4"
      }
    ],
    "answer": "เชือกของใบบัวยาวกว่าเชือกของต้นกล้า (เป็นข้อที่ไม่ถูกต้อง)",
    "recap": [
      "ต้นกล้า 2.4 ม. = 2.4 × 100 = 240 ซม. และภูผา 2,400 มม. = 2,400 ÷ 10 = 240 ซม.",
      "ใบบัว 2 ม. กับ 4 ซม. = 200 + 4 = 204 ซม. และน้ำใส 204 ซม.",
      "ใบบัว 204 ซม. สั้นกว่าต้นกล้า 240 ซม. ข้อที่บอกว่าใบบัวยาวกว่าจึงไม่ถูกต้อง"
    ],
    "trap": "2 เมตร กับ 4 เซนติเมตร <b>ไม่ใช่</b> 2.4 เมตร เพราะ 2.4 เมตร คือ 2 เมตร กับ 40 เซนติเมตร"
  },
  {
    "id": "tm-speed-2",
    "type": "speed",
    "level": 2,
    "title": "รถตู้ไปทะเล",
    "src": "โจทย์ฝึกเพิ่ม",
    "q": "รถตู้คันหนึ่งวิ่งด้วยอัตราเร็วคงที่ 60 กิโลเมตรต่อชั่วโมง ใช้เวลาเดินทางจากบ้านไปทะเล 2 ชั่วโมง 30 นาที ระยะทางจากบ้านไปทะเลเป็นกี่กิโลเมตร",
    "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"เส้นทางจากบ้านไปทะเล อัตราเร็ว 60 กิโลเมตรต่อชั่วโมง ใช้เวลา 2 ชั่วโมง 30 นาที\"><text x=\"160\" y=\"24\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\" font-weight=\"bold\">อัตราเร็ว 60 กม./ชม.</text><text x=\"160\" y=\"48\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ใช้เวลา 2 ชม. 30 นาที</text><text x=\"30\" y=\"72\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">บ้าน</text><text x=\"285\" y=\"72\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ทะเล</text><line x1=\"30\" y1=\"95\" x2=\"280\" y2=\"95\" stroke=\"#1B2540\" stroke-width=\"3\"/><line x1=\"30\" y1=\"87\" x2=\"30\" y2=\"103\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"280\" y1=\"87\" x2=\"280\" y2=\"103\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"160\" y=\"156\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">ระยะทาง ? กม.</text></svg>",
    "steps": [
      {
        "kind": "ask",
        "prompt": "โจทย์ถามหาอะไร",
        "choices": [
          "เวลาที่ใช้เดินทาง",
          "อัตราเร็วของรถ",
          "ระยะทางจากบ้านไปทะเล"
        ],
        "answer": 3,
        "hints": [
          "อ่านประโยคสุดท้าย และดูหน่วยของคำตอบ",
          "โจทย์ถามว่าเป็นกี่<b>กิโลเมตร</b> กิโลเมตรเป็นหน่วยของอะไร"
        ],
        "explain": "ประโยคสุดท้ายถามว่า <b>ระยะทาง</b>จากบ้านไปทะเลเป็นกี่กิโลเมตร<br>อัตราเร็ว (60 กิโลเมตรต่อชั่วโมง) และเวลา (2 ชั่วโมง 30 นาที) โจทย์ให้มาแล้วทั้งคู่<br>ในรูป ระยะทางคือความยาวของเส้นจากบ้านถึงทะเล"
      },
      {
        "kind": "given",
        "prompt": "อัตราเร็ว 60 กิโลเมตรต่อชั่วโมง หมายความว่าอย่างไร",
        "choices": [
          "ทุก 1 ชั่วโมง รถไปได้ไกล 60 กิโลเมตร",
          "รถวิ่งไปทั้งหมด 60 กิโลเมตร",
          "รถใช้เวลาวิ่ง 60 ชั่วโมง"
        ],
        "answer": 1,
        "hints": [
          "คำว่า ต่อชั่วโมง แปลว่า ในทุก ๆ 1 ชั่วโมง",
          "60 กิโลเมตร <b>ต่อ</b> 1 ชั่วโมง คือวิ่ง 1 ชั่วโมงได้ระยะเท่าไร"
        ],
        "explain": "คำว่า <b>ต่อชั่วโมง</b> แปลว่า ในทุก ๆ 1 ชั่วโมง<br>60 กิโลเมตรต่อชั่วโมง จึงแปลว่า <b>วิ่ง 1 ชั่วโมง ไปได้ 60 กิโลเมตร</b><br>วิ่ง 2 ชั่วโมงก็ได้ 120 กิโลเมตร ยิ่งวิ่งนานก็ยิ่งไปได้ไกล<br>60 จึงไม่ใช่ระยะทางทั้งหมด เป็นแค่ระยะทางของ 1 ชั่วโมง"
      },
      {
        "kind": "calc",
        "prompt": "อัตราเร็วใช้หน่วยชั่วโมง จึงต้องทำเวลาให้เป็นชั่วโมงทั้งหมด 2 ชั่วโมง 30 นาที เท่ากับกี่ชั่วโมง",
        "choices": [
          "2.3 ชั่วโมง",
          "2.5 ชั่วโมง",
          "3 ชั่วโมง"
        ],
        "answer": 2,
        "hints": [
          "1 ชั่วโมงมี 60 นาที แล้ว 30 นาทีเป็นเศษส่วนเท่าใดของชั่วโมง",
          "30 นาที คือครึ่งชั่วโมง ครึ่งเขียนเป็นทศนิยมได้ 0.5"
        ],
        "explain": "1 ชั่วโมง = 60 นาที ดังนั้น 30 นาที = 30 ÷ 60 = 1/2 ชั่วโมง = 0.5 ชั่วโมง<br>2 ชั่วโมง 30 นาที = 2 + 0.5 = <b>2.5 ชั่วโมง</b><br>ตัวเลือก 2.3 ผิด เพราะทศนิยมแบ่งเป็น 10 ส่วน แต่ชั่วโมงแบ่งเป็น 60 นาที 0.3 ชั่วโมงคือ 18 นาที ไม่ใช่ 30 นาที<br>ส่วน 3 ชั่วโมงเป็นการปัดขึ้น ซึ่งจะทำให้ระยะทางมากเกินจริง",
        "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"เส้นทางจากบ้านไปทะเล อัตราเร็ว 60 กิโลเมตรต่อชั่วโมง ใช้เวลา 2 ชั่วโมง 30 นาที\"><text x=\"160\" y=\"24\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\" font-weight=\"bold\">อัตราเร็ว 60 กม./ชม.</text><text x=\"160\" y=\"48\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ใช้เวลา 2 ชม. 30 นาที = 2.5 ชม.</text><text x=\"30\" y=\"72\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">บ้าน</text><text x=\"285\" y=\"72\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ทะเล</text><line x1=\"30\" y1=\"95\" x2=\"280\" y2=\"95\" stroke=\"#1B2540\" stroke-width=\"3\"/><line x1=\"30\" y1=\"87\" x2=\"30\" y2=\"103\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"280\" y1=\"87\" x2=\"280\" y2=\"103\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"160\" y=\"156\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">ระยะทาง ? กม.</text></svg>"
      },
      {
        "kind": "plan",
        "prompt": "รู้อัตราเร็วและเวลาแล้ว จะหาระยะทางต้องใช้วิธีใด",
        "choices": [
          "อัตราเร็ว ÷ เวลา",
          "อัตราเร็ว + เวลา",
          "อัตราเร็ว × เวลา"
        ],
        "answer": 3,
        "hints": [
          "1 ชั่วโมงได้ 60 กม. แล้ว 2 ชั่วโมงได้กี่ กม. เราคิดเลขแบบไหน",
          "ได้ 60 กม. ซ้ำ ๆ กันทุกชั่วโมง การบวกจำนวนเดิมซ้ำ ๆ ก็คือการคูณ"
        ],
        "explain": "ทุก 1 ชั่วโมงไปได้ 60 กิโลเมตร ถ้าวิ่งหลายชั่วโมง ก็ได้ 60 ซ้ำ ๆ กัน<br>การบวกจำนวนเดิมซ้ำ ๆ คือ<b>การคูณ</b> จึงได้ <b>ระยะทาง = อัตราเร็ว × เวลา</b><br>การหารจะทำให้ยิ่งวิ่งนานยิ่งได้ระยะน้อย ซึ่งไม่สมเหตุสมผล ส่วนการบวกก็ไม่ได้ เพราะกิโลเมตรต่อชั่วโมงกับชั่วโมงเป็นคนละหน่วย",
        "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"เส้นทางจากบ้านไปทะเล อัตราเร็ว 60 กิโลเมตรต่อชั่วโมง ใช้เวลา 2 ชั่วโมง 30 นาที\"><text x=\"160\" y=\"24\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\" font-weight=\"bold\">อัตราเร็ว 60 กม./ชม.</text><text x=\"160\" y=\"48\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ใช้เวลา 2 ชม. 30 นาที = 2.5 ชม.</text><text x=\"30\" y=\"72\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">บ้าน</text><text x=\"285\" y=\"72\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ทะเล</text><line x1=\"30\" y1=\"95\" x2=\"280\" y2=\"95\" stroke=\"#1B2540\" stroke-width=\"3\"/><line x1=\"30\" y1=\"87\" x2=\"30\" y2=\"103\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"280\" y1=\"87\" x2=\"280\" y2=\"103\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"130\" y1=\"87\" x2=\"130\" y2=\"103\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"230\" y1=\"87\" x2=\"230\" y2=\"103\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"30\" y=\"120\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">0</text><text x=\"130\" y=\"120\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">1 ชม.</text><text x=\"230\" y=\"120\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">2 ชม.</text><text x=\"284\" y=\"120\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">2.5 ชม.</text><text x=\"160\" y=\"156\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">ระยะทาง ? กม.</text></svg>"
      },
      {
        "kind": "calc",
        "prompt": "ระยะทางจากบ้านไปทะเลเป็นกี่กิโลเมตร",
        "choices": [
          "150 กิโลเมตร",
          "120 กิโลเมตร",
          "138 กิโลเมตร",
          "180 กิโลเมตร"
        ],
        "answer": 1,
        "hints": [
          "คิด 60 × 2.5 โดยแยกเป็น 2 ชั่วโมง กับอีกครึ่งชั่วโมง",
          "2 ชั่วโมงได้ 120 กม. ครึ่งชั่วโมงได้ครึ่งของ 60 คือ 30 กม."
        ],
        "explain": "ระยะทาง = 60 × 2.5<br>คิดแยกเป็นช่วงตามรูป: ชั่วโมงที่ 1 ได้ 60 กม. ชั่วโมงที่ 2 ได้ 60 กม. ครึ่งชั่วโมงสุดท้ายได้ครึ่งของ 60 คือ 30 กม.<br>60 + 60 + 30 = <b>150 กิโลเมตร</b><br>ตัวเลือก 120 ลืมคิด 30 นาทีสุดท้าย ตัวเลือก 138 มาจาก 60 × 2.3 (แปลงเวลาผิด) และ 180 มาจากการปัดเวลาเป็น 3 ชั่วโมง",
        "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"เส้นทางจากบ้านไปทะเล อัตราเร็ว 60 กิโลเมตรต่อชั่วโมง ใช้เวลา 2 ชั่วโมง 30 นาที\"><text x=\"160\" y=\"24\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\" font-weight=\"bold\">อัตราเร็ว 60 กม./ชม.</text><text x=\"160\" y=\"48\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ใช้เวลา 2 ชม. 30 นาที = 2.5 ชม.</text><text x=\"30\" y=\"72\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">บ้าน</text><text x=\"285\" y=\"72\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ทะเล</text><line x1=\"30\" y1=\"95\" x2=\"280\" y2=\"95\" stroke=\"#1B2540\" stroke-width=\"3\"/><line x1=\"30\" y1=\"87\" x2=\"30\" y2=\"103\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"280\" y1=\"87\" x2=\"280\" y2=\"103\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"130\" y1=\"87\" x2=\"130\" y2=\"103\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"230\" y1=\"87\" x2=\"230\" y2=\"103\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"30\" y=\"120\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">0</text><text x=\"130\" y=\"120\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">1 ชม.</text><text x=\"230\" y=\"120\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">2 ชม.</text><text x=\"284\" y=\"120\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">2.5 ชม.</text><text x=\"80\" y=\"88\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">60 กม.</text><text x=\"180\" y=\"88\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">60 กม.</text><text x=\"250\" y=\"88\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">30</text><text x=\"160\" y=\"156\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">ระยะทาง 60 + 60 + 30 = 150 กม.</text></svg>"
      }
    ],
    "answer": "150 กิโลเมตร",
    "recap": [
      "30 นาที = 30 ÷ 60 = 0.5 ชั่วโมง ดังนั้น 2 ชั่วโมง 30 นาที = 2.5 ชั่วโมง",
      "ระยะทาง = อัตราเร็ว × เวลา = 60 × 2.5",
      "= 60 + 60 + 30 = 150 กิโลเมตร"
    ],
    "trap": "2 ชั่วโมง 30 นาที ไม่ใช่ 2.3 ชั่วโมง เพราะ 1 ชั่วโมงมี 60 นาที ไม่ใช่ 100 นาที ถ้าใช้ 2.3 จะได้ 138 กิโลเมตร ซึ่งผิด"
  },
  {
    "id": "tm-speed-3",
    "type": "speed",
    "level": 3,
    "title": "ขับรถไปบ้านคุณยาย",
    "src": "โจทย์ฝึกเพิ่ม",
    "q": "ครอบครัวของข้าวปั้นขับรถออกจากบ้านเวลา 7.40 น. และถึงบ้านคุณยายเวลา 10.10 น. โดยไม่ได้หยุดพักระหว่างทาง ถ้าระยะทางจากบ้านถึงบ้านคุณยายเป็น 180 กิโลเมตร รถคันนี้วิ่งด้วยอัตราเร็วเฉลี่ยกี่กิโลเมตรต่อชั่วโมง",
    "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"เส้นทางจากบ้านไปบ้านคุณยาย 180 กิโลเมตร ออก 7.40 น. ถึง 10.10 น.\"><text x=\"160\" y=\"24\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\" font-weight=\"bold\">ระยะทาง 180 กม.</text><text x=\"160\" y=\"48\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">ใช้เวลา ? ชั่วโมง</text><text x=\"30\" y=\"72\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">บ้าน</text><text x=\"268\" y=\"72\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">บ้านคุณยาย</text><line x1=\"30\" y1=\"95\" x2=\"280\" y2=\"95\" stroke=\"#1B2540\" stroke-width=\"3\"/><line x1=\"30\" y1=\"87\" x2=\"30\" y2=\"103\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"280\" y1=\"87\" x2=\"280\" y2=\"103\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"30\" y=\"120\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">7.40 น.</text><text x=\"280\" y=\"120\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">10.10 น.</text><text x=\"160\" y=\"158\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">อัตราเร็วเฉลี่ย ? กม./ชม.</text></svg>",
    "steps": [
      {
        "kind": "ask",
        "prompt": "โจทย์ถามหาอะไร",
        "choices": [
          "เวลาที่ใช้เดินทาง",
          "อัตราเร็วเฉลี่ยของรถ",
          "ระยะทางทั้งหมด"
        ],
        "answer": 2,
        "hints": [
          "อ่านประโยคสุดท้าย และดูหน่วยของคำตอบ",
          "คำตอบมีหน่วยเป็น<b>กิโลเมตรต่อชั่วโมง</b> ซึ่งเป็นหน่วยของอะไร"
        ],
        "explain": "ประโยคสุดท้ายถาม<b>อัตราเร็วเฉลี่ย</b> เป็นกี่กิโลเมตรต่อชั่วโมง<br>แปลเป็นภาษาง่าย ๆ ว่า ถ้ารถวิ่งเร็วเท่ากันตลอดทาง <b>1 ชั่วโมงจะไปได้กี่กิโลเมตร</b><br>ระยะทาง 180 กิโลเมตร โจทย์ให้มาแล้ว ส่วนเวลาที่ใช้เป็นผลระหว่างทาง"
      },
      {
        "kind": "given",
        "prompt": "จะหาอัตราเร็วต้องรู้ระยะทางและเวลาที่ใช้ ข้อมูลใดที่โจทย์<b>ไม่ได้</b>บอกมาตรง ๆ ต้องคิดเอง",
        "choices": [
          "ระยะทาง",
          "เวลาที่ออกจากบ้าน",
          "เวลาที่ใช้เดินทาง"
        ],
        "answer": 3,
        "hints": [
          "โจทย์บอกเวลาออกและเวลาถึง แต่บอกไหมว่าใช้เวลากี่ชั่วโมง",
          "7.40 น. และ 10.10 น. เป็น<b>เวลาบนนาฬิกา</b> ยังไม่ใช่ระยะเวลาที่ใช้"
        ],
        "explain": "โจทย์บอกระยะทาง 180 กิโลเมตร บอกเวลาออก 7.40 น. และเวลาถึง 10.10 น.<br>แต่<b>ไม่ได้บอกว่าใช้เวลาเดินทางเท่าไร</b> เราต้องคิดเองจากเวลาออกและเวลาถึง<br>ระวังอย่าเอา 7.40 หรือ 10.10 ไปคิดกับ 180 ตรง ๆ เพราะนั่นเป็นเวลาบนนาฬิกา ไม่ใช่ช่วงเวลาที่ใช้"
      },
      {
        "kind": "calc",
        "prompt": "จาก 7.40 น. ถึง 10.10 น. ใช้เวลาเดินทางเท่าไร",
        "choices": [
          "2 ชั่วโมง 30 นาที",
          "3 ชั่วโมง 30 นาที",
          "2 ชั่วโมง 70 นาที"
        ],
        "answer": 1,
        "hints": [
          "นับเป็นช่วง ๆ: จาก 7.40 น. ไปถึง 8.00 น. ก่อน แล้วไป 10.00 น. แล้วไป 10.10 น.",
          "20 นาที + 2 ชั่วโมง + 10 นาที รวมได้เท่าไร"
        ],
        "explain": "นับเป็นช่วงเพื่อไม่ให้พลาด<br>7.40 น. ถึง 8.00 น. = 20 นาที<br>8.00 น. ถึง 10.00 น. = 2 ชั่วโมง<br>10.00 น. ถึง 10.10 น. = 10 นาที<br>รวม 2 ชั่วโมง กับ 20 + 10 = 30 นาที คือ <b>2 ชั่วโมง 30 นาที</b> หรือ 2.5 ชั่วโมง<br>ตัวเลือก 2 ชั่วโมง 70 นาที มาจากการเอา 10.10 − 7.40 แบบทศนิยม ซึ่งใช้กับเวลาไม่ได้ เพราะ 1 ชั่วโมงมี 60 นาที",
        "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"เส้นทางจากบ้านไปบ้านคุณยาย 180 กิโลเมตร ออก 7.40 น. ถึง 10.10 น.\"><text x=\"160\" y=\"24\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\" font-weight=\"bold\">ระยะทาง 180 กม.</text><text x=\"160\" y=\"48\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">ใช้เวลา 2 ชม. 30 นาที = 2.5 ชม.</text><text x=\"30\" y=\"72\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">บ้าน</text><text x=\"268\" y=\"72\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">บ้านคุณยาย</text><line x1=\"30\" y1=\"95\" x2=\"280\" y2=\"95\" stroke=\"#1B2540\" stroke-width=\"3\"/><line x1=\"30\" y1=\"87\" x2=\"30\" y2=\"103\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"280\" y1=\"87\" x2=\"280\" y2=\"103\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"30\" y=\"120\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">7.40 น.</text><text x=\"280\" y=\"120\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">10.10 น.</text><text x=\"160\" y=\"158\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">อัตราเร็วเฉลี่ย ? กม./ชม.</text></svg>"
      },
      {
        "kind": "plan",
        "prompt": "รู้ระยะทาง 180 กิโลเมตร และเวลา 2.5 ชั่วโมงแล้ว จะหาอัตราเร็วเฉลี่ยต้องใช้วิธีใด",
        "choices": [
          "ระยะทาง × เวลา",
          "เวลา ÷ ระยะทาง",
          "ระยะทาง ÷ เวลา"
        ],
        "answer": 3,
        "hints": [
          "อัตราเร็วคือ 1 ชั่วโมงไปได้กี่กิโลเมตร ต้องเอาระยะทางทั้งหมดไปแบ่งให้แต่ละชั่วโมงเท่า ๆ กัน",
          "การแบ่งเท่า ๆ กันคือการหาร และสิ่งที่ถูกแบ่งคือระยะทาง"
        ],
        "explain": "อัตราเร็วคือ <b>ระยะทางที่ไปได้ใน 1 ชั่วโมง</b><br>จึงเอาระยะทางทั้งหมดไป<b>แบ่ง</b>ให้แต่ละชั่วโมงเท่า ๆ กัน: <b>อัตราเร็ว = ระยะทาง ÷ เวลา</b><br>ดูจากหน่วยก็ได้ กิโลเมตร<b>ต่อ</b>ชั่วโมง คือ กิโลเมตร ÷ ชั่วโมง<br>ถ้าเอาไปคูณกัน จะได้ 180 × 2.5 = 450 ซึ่งเร็วเกินกว่าที่รถจะวิ่งได้ ไม่สมเหตุสมผล"
      },
      {
        "kind": "calc",
        "prompt": "อัตราเร็วเฉลี่ยของรถเป็นกี่กิโลเมตรต่อชั่วโมง",
        "choices": [
          "60 กิโลเมตรต่อชั่วโมง",
          "72 กิโลเมตรต่อชั่วโมง",
          "ประมาณ 78 กิโลเมตรต่อชั่วโมง",
          "90 กิโลเมตรต่อชั่วโมง"
        ],
        "answer": 2,
        "hints": [
          "2 ชั่วโมง 30 นาที มีครึ่งชั่วโมงอยู่กี่ช่วง ลองหาระยะทางของครึ่งชั่วโมงก่อน",
          "มี 5 ช่วงครึ่งชั่วโมง ช่วงละ 180 ÷ 5 = 36 กม. แล้ว 1 ชั่วโมงคือ 2 ช่วง"
        ],
        "explain": "ต้องคิด 180 ÷ 2.5 ซึ่งหารทศนิยมยาก จึงใช้วิธีแบ่งเป็นครึ่งชั่วโมง<br>2 ชั่วโมง 30 นาที มี <b>5 ช่วงครึ่งชั่วโมง</b> แต่ละช่วงไปได้ 180 ÷ 5 = 36 กิโลเมตร<br>1 ชั่วโมงคือ 2 ช่วง ได้ 2 × 36 = <b>72 กิโลเมตรต่อชั่วโมง</b><br>ตรวจ: 72 × 2.5 = 72 + 72 + 36 = 180 กิโลเมตร ตรงกับโจทย์<br>ตัวเลือก 60 มาจากการปัดเวลาเป็น 3 ชั่วโมง ตัวเลือก 90 ลืมคิด 30 นาที และ 78 มาจากการใช้ 2.3 ชั่วโมง",
        "fig": "<svg viewBox=\"0 0 320 180\" width=\"320\" style=\"max-width:100%;height:auto;display:block;margin:0 auto\" role=\"img\" aria-label=\"เส้นทางจากบ้านไปบ้านคุณยาย 180 กิโลเมตร ออก 7.40 น. ถึง 10.10 น.\"><text x=\"160\" y=\"24\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\" font-weight=\"bold\">ระยะทาง 180 กม.</text><text x=\"160\" y=\"48\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">ใช้เวลา 2 ชม. 30 นาที = 2.5 ชม.</text><text x=\"30\" y=\"72\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">บ้าน</text><text x=\"268\" y=\"72\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">บ้านคุณยาย</text><line x1=\"30\" y1=\"95\" x2=\"280\" y2=\"95\" stroke=\"#1B2540\" stroke-width=\"3\"/><line x1=\"30\" y1=\"87\" x2=\"30\" y2=\"103\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"280\" y1=\"87\" x2=\"280\" y2=\"103\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"30\" y=\"120\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">7.40 น.</text><text x=\"280\" y=\"120\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">10.10 น.</text><line x1=\"80\" y1=\"89\" x2=\"80\" y2=\"101\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"130\" y1=\"89\" x2=\"130\" y2=\"101\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"180\" y1=\"89\" x2=\"180\" y2=\"101\" stroke=\"#1B2540\" stroke-width=\"2\"/><line x1=\"230\" y1=\"89\" x2=\"230\" y2=\"101\" stroke=\"#1B2540\" stroke-width=\"2\"/><text x=\"55\" y=\"90\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">36</text><text x=\"105\" y=\"90\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">36</text><text x=\"155\" y=\"90\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">36</text><text x=\"205\" y=\"90\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">36</text><text x=\"255\" y=\"90\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">36</text><text x=\"155\" y=\"120\" font-size=\"13\" fill=\"#1B2540\" text-anchor=\"middle\">ครึ่งชั่วโมงละ 36 กม.</text><text x=\"160\" y=\"158\" font-size=\"13\" fill=\"#c0392b\" text-anchor=\"middle\" font-weight=\"bold\">อัตราเร็วเฉลี่ย 36 × 2 = 72 กม./ชม.</text></svg>"
      }
    ],
    "answer": "72 กิโลเมตรต่อชั่วโมง",
    "recap": [
      "เวลาที่ใช้: 7.40 ถึง 8.00 = 20 นาที, 8.00 ถึง 10.00 = 2 ชั่วโมง, 10.00 ถึง 10.10 = 10 นาที รวม 2 ชั่วโมง 30 นาที = 2.5 ชั่วโมง",
      "อัตราเร็ว = ระยะทาง ÷ เวลา = 180 ÷ 2.5",
      "ครึ่งชั่วโมงไปได้ 180 ÷ 5 = 36 กม. ดังนั้น 1 ชั่วโมงไปได้ 2 × 36 = 72 กิโลเมตรต่อชั่วโมง"
    ],
    "trap": "เวลาลบกันแบบทศนิยมไม่ได้ (10.10 − 7.40 ไม่ใช่ 2.70) ให้นับเป็นช่วงผ่านชั่วโมงเต็ม และอย่าลืมแปลง 30 นาทีเป็น 0.5 ชั่วโมงก่อนหาร"
  }
);
