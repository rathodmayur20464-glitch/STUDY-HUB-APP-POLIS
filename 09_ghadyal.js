/* ============================================================
   09_ghadyal.js — पोलीस भरती | बुद्धिमत्ता | प्रकरण ९
   घड्याळ (Clock — Angle Arc & Mirror/Water Time SVG Mind-Map)
   वापर: <div id="pb-mindmap"></div> + हा JS लोड करा -> आपोआप रेंडर
   ============================================================ */
(function () {
  "use strict";

  const ICONS = {
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    branch: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>',
    compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
    alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    hint: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
    compare: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="7" height="16" rx="1.5"/><rect x="14" y="4" width="7" height="16" rx="1.5"/></svg>',
    steps: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/></svg>'
  };

  /* WHITE-THEME CLOCK DIAL ANGLE ARC & FORMULA ARROW SVG DIAGRAM */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 225" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<defs>'
    + '<marker id="arrB9" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#2563EB"/></marker>'
    + '<marker id="arrR9" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#DC2626"/></marker>'
    + '<marker id="arrT9" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#0D9488"/></marker>'
    + '</defs>'
    + '<rect x="1" y="1" width="698" height="223" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="23" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">घड्याळ (Clock) — कोन चाप (30°/तास, 6°/मिनिट) व आरसा-पाणी शॉर्टकट</text>'
    + '<rect x="18" y="36" width="236" height="175" rx="12" fill="#F8FAFC" stroke="#2563EB" stroke-width="1.5"/>'
    + '<circle cx="136" cy="126" r="68" fill="#FFFFFF" stroke="#2563EB" stroke-width="2.5"/>'
    + '<text x="136" y="73" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="700">12</text>'
    + '<text x="192" y="130" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="700">3</text>'
    + '<text x="136" y="187" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="700">6</text>'
    + '<text x="80" y="130" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="700">9</text>'
    + '<text x="165" y="83" text-anchor="middle" fill="#64748B" font-size="10">1</text>'
    + '<text x="184" y="102" text-anchor="middle" fill="#64748B" font-size="10">2</text>'
    + '<path d="M 136 90 A 36 36 0 0 1 172 126" stroke="#D97706" stroke-width="2.2" fill="none" marker-end="url(#arrR9)"/>'
    + '<text x="162" y="105" text-anchor="middle" fill="#DC2626" font-size="11" font-weight="700">90°</text>'
    + '<line x1="136" y1="126" x2="136" y2="78" stroke="#2563EB" stroke-width="3" stroke-linecap="round" marker-end="url(#arrB9)"/>'
    + '<line x1="136" y1="126" x2="178" y2="126" stroke="#DC2626" stroke-width="3.5" stroke-linecap="round" marker-end="url(#arrR9)"/>'
    + '<circle cx="136" cy="126" r="4.5" fill="#2563EB"/>'
    + '<text x="136" y="51" text-anchor="middle" fill="#2563EB" font-size="11" font-weight="700">3:00 वाजता कोन = 90°</text>'
    + '<rect x="270" y="36" width="412" height="54" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.5"/>'
    + '<text x="476" y="56" text-anchor="middle" fill="#1D4ED8" font-size="13" font-weight="700">मास्टर कोन सूत्र: कोन (θ) = | 30 × तास (H) − 5.5 × मिनिटे (M) |</text>'
    + '<text x="476" y="77" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="600">१ तासाचा भाग = 30° | १ मिनिटाचा भाग = 6° | तास काटा वेगाने = 0.5° / मिनिट</text>'
    + '<rect x="270" y="100" width="200" height="54" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5"/>'
    + '<text x="370" y="120" text-anchor="middle" fill="#0D9488" font-size="12" font-weight="700">आरशातील वेळ (Mirror)</text>'
    + '<text x="370" y="140" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="700">11:60 − दिलेली वेळ</text>'
    + '<rect x="482" y="100" width="200" height="54" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.5"/>'
    + '<text x="582" y="120" text-anchor="middle" fill="#B45309" font-size="12" font-weight="700">पाण्यातील वेळ (Water)</text>'
    + '<text x="582" y="140" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="700">18:30 किंवा 17:90 − वेळ</text>'
    + '<rect x="270" y="164" width="412" height="47" rx="10" fill="#F5F3FF" stroke="#7C3AED" stroke-width="1.5"/>'
    + '<text x="476" y="183" text-anchor="middle" fill="#6D28D9" font-size="12" font-weight="700">१२ तासांत काटे: 0° (एकत्र) = 11 वेळा | 180° (विरुद्ध) = 11 वेळा | 90° = 22 वेळा</text>'
    + '<text x="476" y="201" text-anchor="middle" fill="#0F172A" font-size="11">२४ तासांत (१ दिवस): 0° = 22 वेळा | 180° = 22 वेळा | 90° = 44 वेळा</text>'
    + '</svg>';

  const DATA = {
    id: "09_ghadyal",
    subject: "बुद्धिमत्ता",
    root: {
      title: "घड्याळ (Clock)",
      weight: "2–3 प्रश्न हमखास (पोलीस भरती)",
      svgIcon: "compass",
      diagramSvg: DIAGRAM_SVG,
      core: "घड्याळावरील ९०% प्रश्न फक्त तीन गोष्टींवर सुटतात — (१) कोन सूत्र |30H − 5.5M|, (२) काट्यांचे १२/२४ तासांतील वेळा, आणि (३) आरसा (11:60) व पाणी (18:30) प्रतिमा वजाबाकी!"
    },
    branches: [
      {
        title: "१. दोन्ही काट्यांमधील कोन काढणे (Angle Formula)",
        color: "#2563EB",
        svgIcon: "compass",
        nodes: [
          {
            title: "मास्टर सूत्र: |30H − 5.5M| (किंवा 11/2 M)",
            badge: "हमखास १ प्रश्न",
            summary: "घड्याळाचे पूर्ण वर्तुळ 360° असते. त्यात १२ तास असल्याने प्रत्येक तासाचा भाग 360 ÷ 12 = 30° असतो. ६० मिनिटे असल्याने मिनिट काटा १ मिनिटात 6° फिरतो, तर तास काटा १ मिनिटात फक्त 0.5° फिरतो.",
            smartHint: "तासाला 30 ने गुणा आणि मिनिटाला 5.5 ने गुणा (म्हणजे मिनिटाच्या ५ पटीत त्याची निम्मी बेरीज करा). दोन्हीतील फरक म्हणजे अचूक कोन! जर उत्तर 180° पेक्षा मोठे आले तर त्याला 360° मधून वजा करा.",
            weakSpotAlert: "उत्तर 180° पेक्षा जास्त (उदा. 240°) आले आणि पर्यायात 120° असेल तर विद्यार्थी गोंधळतात. लक्षात ठेवा: घड्याळात नेहमी दोन कोन तयार होतात — एक लहान (<=180°) आणि एक प्रविशाल (>180°). पर्यायात जो असेल तो निवडा (सामान्यतः लहान कोन विचारतात).",
            rows: [
              ["मिनिट काट्याचा वेग", "१ मिनिटात = 6° | ५ मिनिटांत = 30° | ६० मिनिटांत = 360°"],
              ["तास काट्याचा वेग", "१ तासात = 30° | १ मिनिटात = 0.5° (अर्धा अंश)"],
              ["सापेक्ष वेग (Relative)", "मिनिट काटा तास काट्यापेक्षा दर मिनिटाला 5.5° पुढे जातो"],
              ["झटपट गुणोत्तर ट्रिक", "H:M = 1:5 असेल तर कोन = M/2 (उदा. 4:20 -> 20/2 = 10°)"],
              ["झटपट गुणोत्तर ट्रिक २", "H:M = 1:4 असेल तर कोन = 2×M (उदा. 3:12 -> 2×12 = 24°)"]
            ],
            stepByStepExamples: [
              {
                word: "उदा. १: ४ वाजून २० मिनिटांनी (4:20) तास व मिनिट काट्यात किती अंशाचा कोन असेल?",
                reason: "पायरी १: H = 4, M = 20 -> सूत्र: |30H − 5.5M| -> पायरी २: 30 × 4 = 120 आणि 5.5 × 20 = 110 -> पायरी ३: |120 − 110| = 10° (ट्रिक: 4:20 हे 1:5 गुणोत्तर आहे, म्हणून 20 ÷ 2 = 10°)."
              },
              {
                word: "उदा. २: ८ वाजून ३० मिनिटांनी (8:30) दोन्ही काट्यांमधील कोन किती?",
                reason: "पायरी १: H = 8, M = 30 -> पायरी २: 30 × 8 = 240 आणि 5.5 × 30 = 165 -> पायरी ३: |240 − 165| = 75° -> अंतिम उत्तर: 75°."
              },
              {
                word: "उदा. ३: १० वाजून १० मिनिटांनी (10:10) दोन्ही काट्यांमधील लहान कोन किती?",
                reason: "पायरी १: 30 × 10 = 300 आणि 5.5 × 10 = 55 -> पायरी २: |300 − 55| = 245° (हे 180° पेक्षा मोठे आहे) -> पायरी ३: लहान कोन = 360° − 245° = 115°."
              },
              {
                word: "उदा. ४: १२ वाजून २० मिनिटांनी (12:20) कोन किती? (12 म्हणजे 0 माना)",
                reason: "पायरी १: 12 वाजले की H = 0 घेतल्यास सोपे पडते -> पायरी २: |30 × 0 − 5.5 × 20| = 110° -> अंतिम उत्तर: 110°."
              }
            ]
          }
        ]
      },
      {
        title: "२. काट्यांच्या विशेष स्थिती (0°, 90°, 180° — किती वेळा?)",
        color: "#7C3AED",
        svgIcon: "target",
        nodes: [
          {
            title: "एकत्र येणे (0°), विरुद्ध (180°) व काटकोन (90°)",
            badge: "थेट पाठांतराचे गुण",
            summary: "प्रत्येक तासात दोन्ही काटे १ वेळा एकत्र (0°), १ वेळा विरुद्ध (180°) आणि २ वेळा काटकोनात (90°) येतात. पण काही ठराविक तासांत ते कमी वेळा येतात, त्यामुळे १२ तासांत अनुक्रमे ११, ११ आणि २२ वेळाच होतात.",
            smartHint: "अपवाद लक्षात ठेवा: 0° (एकत्र) साठी ११ ते १ दरम्यान फक्त १२ वाजता (१ वेळ); 180° (विरुद्ध) साठी ५ ते ७ दरम्यान फक्त ६ वाजता (१ वेळ); 90° (काटकोन) साठी २-४ व ८-१० दरम्यान प्रत्येकी ३ वेळाच!",
            weakSpotAlert: "प्रश्न नीट वाचा — 'सरळ रेषेत' (Straight Line) विचारले असेल तर त्यात 0° (एकावर एक) आणि 180° (विरुद्ध) दोन्ही येतात! म्हणून सरळ रेषेत = 11 + 11 = 22 वेळा (१२ तासांत) आणि 44 वेळा (२४ तासांत).",
            rows: [
              ["0° (एकावर एक / एकत्र)", "१२ तासांत = 11 वेळा | २४ तासांत = 22 वेळा (अपवाद: 11 ते 1)"],
              ["180° (परस्पर विरुद्ध)", "१२ तासांत = 11 वेळा | २४ तासांत = 22 वेळा (अपवाद: 5 ते 7)"],
              ["सरळ रेषेत (0° + 180°)", "१२ तासांत = 22 वेळा | २४ तासांत = 44 वेळा"],
              ["90° (काटकोन)", "१२ तासांत = 22 वेळा | २४ तासांत = 44 वेळा (अपवाद: 3 व 9)"],
              ["एकत्र येण्याची वेळ सूत्र", "H वाजून (60/11 × H) मिनिटांनी काटे एकत्र (0°) येतात"]
            ],
            stepByStepExamples: [
              {
                word: "उदा. १: सकाळी ६ ते संध्याकाळी ६ वाजेपर्यंत (१२ तासांत) तास व मिनिट काटा किती वेळा काटकोनात (90°) येईल?",
                reason: "१२ तासांत नेहमी 22 वेळा काटकोन तयार होतो (सकाळी 9 व दुपारी 3 च्या वेळी प्रत्येकी 1-1 कमी होतो) -> अंतिम उत्तर: 22 वेळा."
              },
              {
                word: "उदा. २: दुपारी २ ते रात्री ८ वाजेपर्यंत दोन्ही काटे किती वेळा परस्पर विरुद्ध (180°) येतील?",
                reason: "पायरी १: एकूण तास = 8 − 2 = 6 तास -> पायरी २: या दरम्यान 5 ते 7 (6 वाजताची अपवाद वेळ) येते, म्हणून 1 वेळा कमी -> पायरी ३: 6 − 1 = 5 वेळा."
              },
              {
                word: "उदा. ३: ३ ते ४ वाजेदरम्यान दोन्ही काटे नेमके कधी एकत्र (0°) येतील?",
                reason: "पायरी १: H = 3 -> सूत्र: 60/11 × H -> पायरी २: 60 × 3 / 11 = 180/11 = 16 पूर्णांक 4/11 -> अंतिम उत्तर: ३ वाजून 16 4/11 मिनिटांनी."
              }
            ]
          }
        ]
      },
      {
        title: "३. आरशातील वेळ व पाण्यातील वेळ (Mirror & Water Time)",
        color: "#0D9488",
        svgIcon: "layers",
        nodes: [
          {
            title: "५ सेकंदांत वजाबाकी ट्रिक (11:60 आणि 18:30)",
            badge: "अतिशय सोपा प्रकार",
            summary: "घड्याळ आरशासमोर धरल्यास डावी-उजवी बाजू बदलते, तर पाण्यात पाहिल्यास वर-खाली बाजू बदलते. चित्र काढत न बसता थेट दिलेल्या संख्येतून वजाबाकी केल्यास अचूक उत्तर मिळते.",
            smartHint: "आरशातील वेळेसाठी 11:60 मधून वजा करा (वेळ 12 च्या पुढे उदा. 12:25 असेल तर 23:60 मधून वजा करा). पाण्यातील वेळेसाठी मिनिटे 30 पेक्षा कमी असतील तर 18:30 मधून, आणि 30 पेक्षा जास्त असतील तर 17:90 मधून वजा करा!",
            weakSpotAlert: "12:15 ची आरशातील वेळ काढताना विद्यार्थी 11:60 मधून 12:15 वजा करत बसतात आणि अडकतात. 12:15 ला '00:15' माना किंवा 23:60 मधून वजा करा -> 23:60 − 12:15 = 11:45!",
            rows: [
              ["आरशातील वेळ (1 ते 11 दरम्यान)", "11:60 − दिलेली वेळ"],
              ["आरशातील वेळ (12 ते 1 दरम्यान)", "23:60 − दिलेली वेळ (किंवा 12 ला 00 माना)"],
              ["पाण्यातील वेळ (मिनिटे <= 30)", "18:30 − दिलेली वेळ"],
              ["पाण्यातील वेळ (मिनिटे > 30)", "17:90 − दिलेली वेळ"],
              ["सेकंद दिले असल्यास (आरसा)", "11:59:60 − दिलेली वेळ (तास:मिनिटे:सेकंद)"]
            ],
            stepByStepExamples: [
              {
                word: "उदा. १: घड्याळात ३ वाजून ४० मिनिटे (3:40) झाले असतील, तर आरशात किती वाजलेले दिसतील?",
                reason: "पायरी १: आरसा ट्रिक = 11:60 − दिलेली वेळ -> पायरी २: 11:60 − 3:40 = 8:20 -> अंतिम उत्तर: 8 वाजून 20 मिनिटे."
              },
              {
                word: "उदा. २: घड्याळात १२ वाजून ३५ मिनिटे (12:35) झाले असतील, तर आरशातील वेळ काय?",
                reason: "पायरी १: वेळ 12 च्या पुढे आहे, म्हणून 23:60 मधून वजा करा -> पायरी २: 23:60 − 12:35 = 11:25 -> अंतिम उत्तर: 11 वाजून 25 मिनिटे."
              },
              {
                word: "उदा. ३: घड्याळात ४ वाजून २० मिनिटे (4:20) झाले असतील, तर पाण्यातील प्रतिमा वेळ काय?",
                reason: "पायरी १: मिनिटे 20 (30 पेक्षा कमी) आहेत, म्हणून 18:30 मधून वजा करा -> पायरी २: 18:30 − 4:20 = 14:10 -> १४:१० म्हणजेच २ वाजून १० मिनिटे (2:10)."
              },
              {
                word: "उदा. ४: घड्याळात ८ वाजून ५० मिनिटे (8:50) झाले असतील, तर पाण्यातील वेळ काय?",
                reason: "पायरी १: मिनिटे 50 (30 पेक्षा जास्त) आहेत, म्हणून 17:90 मधून वजा करा -> पायरी २: 17:90 − 8:50 = 9:40 -> अंतिम उत्तर: 9 वाजून 40 मिनिटे."
              }
            ]
          }
        ]
      },
      {
        title: "४. घड्याळ मागे-पुढे पडणे व घंटा वाजणे (Faulty Clock)",
        color: "#D97706",
        svgIcon: "shield",
        nodes: [
          {
            title: "दोषयुक्त घड्याळ व अचूक वेळ परत दाखवणे",
            badge: "अ‍ॅडव्हान्स पोलीस भरती",
            summary: "एखादे घड्याळ दर तासाला काही मिनिटे पुढे किंवा मागे पडते. ते पुन्हा अचूक वेळ तेव्हाच दाखवते जेव्हा एकूण फरक १२ तास (720 मिनिटे) पूर्ण होतो!",
            smartHint: "पुन्हा बरोबर वेळ दाखवण्यासाठी लागणारे तास = 720 ÷ (एका तासात पडणारा मिनिटांचा फरक). आणि जर ठराविक तासांनंतरची वेळ विचारली तर: एकूण फरक = तास × दर तासाचा फरक.",
            weakSpotAlert: "घड्याळ 'मागे' पडत असेल तर मूळ वेळेपेक्षा कमी वेळ दाखवते (वजाबाकी), आणि 'पुढे' जात असेल तर जास्त वेळ दाखवते (बेरीज). तसेच १२ तासांचा दिवस नाही तर १२ तासांचे चक्र (720 मिनिटे) घ्यायचे असते, २४ तास नाही!",
            rows: [
              ["पुन्हा बरोबर वेळ (12 तास चक्र)", "लागणारे तास = 720 ÷ (दर तासाचा मिनिट फरक)"],
              ["पुढे जाणारे घड्याळ", "दाखवलेली वेळ = खरी वेळ + एकूण पुढे गेलेली मिनिटे"],
              ["मागे पडणारे घड्याळ", "दाखवलेली वेळ = खरी वेळ − एकूण मागे पडलेली मिनिटे"],
              ["टोल वाजण्याचा वेळ", "N टोलमध्ये (N − 1) अंतराल असतात! (उदा. 6 टोल = 5 अंतराल)"]
            ],
            stepByStepExamples: [
              {
                word: "उदा. १: एक घड्याळ दर तासाला ५ मिनिटे पुढे जाते. सकाळी ६ वाजता बरोबर लावले तर दुपारी २ वाजता ते किती वेळ दाखवेल?",
                reason: "पायरी १: सकाळी 6 ते दुपारी 2 = एकूण 8 तास -> पायरी २: 8 तासांत पुढे जाईल = 8 × 5 = 40 मिनिटे -> पायरी ३: दाखवलेली वेळ = 2:00 + 40 मि. = 2 वाजून 40 मिनिटे."
              },
              {
                word: "उदा. २: एक घड्याळ ६ टोल वाजायला १० सेकंद घेते, तर १२ टोल वाजायला किती सेकंद घेईल?",
                reason: "पायरी १: 6 टोल म्हणजे (6 − 1) = 5 अंतराल -> पायरी २: 5 अंतराल = 10 सेकंद, म्हणून 1 अंतराल = 2 सेकंद -> पायरी ३: 12 टोल म्हणजे (12 − 1) = 11 अंतराल -> 11 × 2 = 22 सेकंद (20 सेकंद नाही!)."
              },
              {
                word: "उदा. ३: एक घड्याळ दर तासाला १० मिनिटे मागे पडते. ते किती तासांनंतर पुन्हा बरोबर वेळ दाखवेल?",
                reason: "पायरी १: चक्र = 12 तास = 720 मिनिटे -> पायरी २: 720 ÷ 10 = 72 तास (म्हणजेच ३ दिवसांनी)."
              }
            ]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "आरशातील वेळ (Mirror) vs पाण्यातील वेळ (Water)",
        leftTitle: "आरशातील वेळ (Mirror)",
        rightTitle: "पाण्यातील वेळ (Water)",
        rows: [
          ["अदलाबदल", "डावी <-> उजवी बाजू बदलते", "वर <-> खाली बाजू बदलते"],
          ["वजाबाकी संख्या", "11:60 किंवा 23:60", "18:30 किंवा 17:90"],
          ["अपरिवर्तित वेळ", "12:00 व 6:00 बदलत नाही", "3:00 व 9:00 च्या जवळपास"],
          ["उदा. 4:20 चे उत्तर", "11:60 − 4:20 = 7:40", "18:30 − 4:20 = 14:10 (2:10)"]
        ],
        takeaway: "आरसा = 11:60 | पाणी = 18:30 (मिनिटे > 30 असल्यास 17:90). कधीच गोंधळ होणार नाही!"
      },
      {
        title: "सरळ रेषेत (Straight Line) vs परस्पर विरुद्ध (Opposite)",
        leftTitle: "परस्पर विरुद्ध (180° फक्त)",
        rightTitle: "सरळ रेषेत (0° आणि 180° दोन्ही)",
        rows: [
          ["कोन", "फक्त 180° कोन", "0° (एकत्र) + 180° (विरुद्ध) दोन्ही"],
          ["१२ तासांत", "11 वेळा", "22 वेळा"],
          ["२४ तासांत", "22 वेळा", "44 वेळा"]
        ],
        takeaway: "प्रश्नात 'विरुद्ध दिशेने' म्हटले की 11/22, आणि फक्त 'सरळ रेषेत' म्हटले की 22/44!"
      }
    ],
    quickCheck: [
      {
        q: "घड्याळात ५ वाजून १० मिनिटे (5:10) झाले असतील, तर तास व मिनिट काट्यात किती अंशाचा कोन होईल? (पोलीस भरती PYQ)",
        o: ["85°", "90°", "95°", "105°"],
        a: 2,
        hint: "कोन सूत्र वापरा: |30H − 5.5M| येथे H=5, M=10.",
        e: "|30×5 − 5.5×10| = |150 − 55| = 95°.",
        explanation: "30 × 5 = 150 आणि 5.5 × 10 = 55 -> 150 − 55 = 95°."
      },
      {
        q: "एका दिवसात (२४ तासांत) घड्याळाचे तास काटा व मिनिट काटा किती वेळा काटकोनात (90°) येतात?",
        o: ["22 वेळा", "24 वेळा", "44 वेळा", "48 वेळा"],
        a: 2,
        hint: "१२ तासांत 22 वेळा, तर २४ तासांत दुप्पट.",
        e: "२४ तासांत एकूण 44 वेळा काटकोन होतो.",
        explanation: "१२ तासांत 22 वेळा काटकोन तयार होतो, म्हणून २४ तासांत 22 × 2 = 44 वेळा."
      },
      {
        q: "घड्याळात ७ वाजून २५ मिनिटे (7:25) झाले आहेत, तर आरशातील प्रतिमेत किती वाजलेले दिसतील?",
        o: ["4:35", "5:35", "4:25", "5:25"],
        a: 0,
        hint: "आरशातील वेळेसाठी 11:60 मधून दिलेली वेळ वजा करा.",
        e: "11:60 − 7:25 = 4:35.",
        explanation: "आरसा सूत्र: 11:60 − 7:25 = 4 वाजून 35 मिनिटे."
      },
      {
        q: "घड्याळात ९ वाजून ४० मिनिटे (9:40) झाले आहेत, तर पाण्यातील प्रतिमेत किती वेळ दिसेल?",
        o: ["8:50", "9:50", "8:40", "7:50"],
        a: 0,
        hint: "मिनिटे 30 पेक्षा जास्त (40) असल्याने 17:90 मधून वजा करा.",
        e: "17:90 − 9:40 = 8:50.",
        explanation: "पाणी सूत्र (मिनिटे > 30): 17:90 − 9:40 = 8 वाजून 50 मिनिटे."
      },
      {
        q: "एक घड्याळ ५ टोल वाजायला ८ सेकंद घेते, तर १० टोल वाजायला किती सेकंद घेईल? (पोलीस भरती PYQ)",
        o: ["16 सेकंद", "18 सेकंद", "20 सेकंद", "15 सेकंद"],
        a: 1,
        hint: "5 टोलमध्ये 4 अंतराल असतात; 10 टोलमध्ये 9 अंतराल असतात!",
        e: "4 अंतराल = 8 सेकंद -> 1 अंतराल = 2 सेकंद -> 9 अंतराल = 18 सेकंद.",
        explanation: "5 टोल = 4 अंतराल (प्रत्येकी 2 सेकंद). 10 टोल = 9 अंतराल -> 9 × 2 = 18 सेकंद."
      },
      {
        q: "घड्याळात २ वाजून ३० मिनिटे (2:30) झाले असताना दोन्ही काट्यांमधील कोन किती असेल?",
        o: ["90°", "105°", "115°", "120°"],
        a: 1,
        hint: "|30×2 − 5.5×30| काढा.",
        e: "|60 − 165| = 105°.",
        explanation: "30 × 2 = 60 आणि 5.5 × 30 = 165 -> |60 − 165| = 105°."
      },
      {
        q: "घड्याळात १२ वाजून १५ मिनिटे (12:15) झाले असतील, तर आरशात किती वाजलेले दिसतील?",
        o: ["11:45", "12:45", "10:45", "11:15"],
        a: 0,
        hint: "12 च्या पुढील वेळेसाठी 23:60 मधून वजा करा.",
        e: "23:60 − 12:15 = 11:45.",
        explanation: "23:60 − 12:15 = 11 वाजून 45 मिनिटे."
      }
    ]
  };

  const CSS = `
  .pbm{--bg:#f8fafc;--card:#ffffff;--tx:#0f172a;--mut:#475569;font-family:system-ui,"Noto Sans Devanagari",sans-serif;color:var(--tx);background:var(--bg);padding:14px;max-width:780px;margin:auto;border-radius:16px;border:1px solid #e2e8f0}
  .pbm *{box-sizing:border-box}
  .pbm-ico{display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;flex-shrink:0}
  .pbm-ico svg{width:100%;height:100%}
  .pbm-root{text-align:center;padding:18px 14px;border-radius:16px;background:linear-gradient(135deg,#1e3a8a,#1d4ed8);color:#ffffff;margin-bottom:8px}
  .pbm-root-h{display:inline-flex;align-items:center;justify-content:center;gap:10px;margin:0 0 8px}
  .pbm-root-h .pbm-ico{width:24px;height:24px;color:#fde047}
  .pbm-root h1{margin:0;font-size:21px;color:#ffffff}
  .pbm-root .w{display:inline-flex;align-items:center;gap:6px;background:#fde047;color:#0f172a;font-weight:700;font-size:12px;padding:3px 11px;border-radius:99px}
  .pbm-root .w .pbm-ico{width:14px;height:14px;color:#0f172a}
  .pbm-root p{margin:8px 0 0;font-size:14px;color:#e0f2fe;line-height:1.55}
  .pbm-diagram{margin:12px 0 6px;padding:8px;border-radius:14px;background:#ffffff;border:1px solid #cbd5e1;overflow-x:auto}
  .pbm-trunk{width:3px;height:18px;margin:0 auto;background:linear-gradient(#2563eb,#cbd5e1)}
  .pbm-branch{position:relative;margin:10px 0 18px 14px;padding-left:16px;border-left:3px solid var(--c)}
  .pbm-bh{display:flex;align-items:center;gap:10px;font-weight:700;font-size:17px;color:var(--c);margin:0 0 10px -30px}
  .pbm-bh i{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-style:normal;background:#ffffff;border:2px solid var(--c);color:var(--c)}
  .pbm-bh i svg{width:16px;height:16px}
  .pbm-node{position:relative;background:var(--card);border:1px solid #e2e8f0;border-radius:12px;margin:8px 0;overflow:hidden;box-shadow:0 1px 3px rgba(15,23,42,.05)}
  .pbm-node::before{content:"";position:absolute;left:-16px;top:22px;width:16px;height:2px;background:var(--c)}
  .pbm-node.sub{margin-left:10px;background:#f8fafc}
  .pbm-node.sub::before{left:-10px;width:10px}
  .pbm-h{width:100%;display:flex;align-items:center;gap:8px;padding:12px;background:none;border:0;color:var(--tx);font:inherit;text-align:left;cursor:pointer}
  .pbm-h b{flex:1;font-size:15px}
  .pbm-badge{font-size:11px;font-weight:700;padding:2px 8px;border-radius:99px;background:var(--c);color:#ffffff;white-space:nowrap}
  .pbm-arrow{display:inline-flex;width:16px;height:16px;transition:transform .25s;color:var(--mut)}
  .pbm-node.open>.pbm-h .pbm-arrow{transform:rotate(90deg)}
  .pbm-body{max-height:0;overflow:hidden;transition:max-height .35s ease;padding:0 12px}
  .pbm-node.open>.pbm-body{max-height:8000px;padding-bottom:12px}
  .pbm-sum{margin:0 0 8px;font-size:14px;line-height:1.6;color:var(--mut)}
  .pbm-hint-box{display:flex;align-items:flex-start;gap:8px;background:#eff6ff;border:1px solid #93c5fd;color:#1e3a8a;border-radius:10px;padding:9px 11px;font-size:13.5px;margin:7px 0;line-height:1.5}
  .pbm-hint-box .pbm-ico{color:#2563eb;margin-top:2px}
  .pbm-weak-box{display:flex;align-items:flex-start;gap:8px;background:#fffbeb;border:1px solid #fcd34d;color:#78350f;border-radius:10px;padding:9px 11px;font-size:13.5px;margin:7px 0;line-height:1.5}
  .pbm-weak-box .pbm-ico{color:#d97706;margin-top:2px}
  .pbm-steps{margin:9px 0;padding:9px 11px;border-radius:10px;background:#f8fafc;border:1px solid #e2e8f0}
  .pbm-steps-h{display:flex;align-items:center;gap:6px;font-size:12.5px;font-weight:700;color:#0f172a;margin-bottom:6px}
  .pbm-step-item{padding:6px 0;border-top:1px dashed #cbd5e1;font-size:13.5px;line-height:1.55}
  .pbm-step-item:first-of-type{border-top:0}
  .pbm-step-w{font-weight:700;color:#0f172a}
  .pbm-step-r{color:#334155;display:block;margin-top:2px;font-size:13px}
  .pbm-ex{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
  .pbm-ex em{font-style:normal;font-size:12.5px;background:#f1f5f9;border:1px solid #cbd5e1;padding:4px 9px;border-radius:8px;color:#0f172a}
  .pbm-tbl{width:100%;border-collapse:collapse;font-size:13px;margin:8px 0}
  .pbm-tbl td{border-bottom:1px solid #e2e8f0;padding:6px 5px;vertical-align:top;color:#1e293b}
  .pbm-tbl td:first-child{font-weight:700;color:var(--c);white-space:nowrap;padding-right:10px}
  .pbm-cb{margin-top:16px;padding:14px;border-radius:14px;background:#ffffff;border:1px solid #c7d2fe}
  .pbm-cb-h{display:flex;align-items:center;gap:8px;margin:0 0 10px;font-size:16.5px;font-weight:700;color:#4338ca}
  .pbm-cb-card{background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:11px;margin:10px 0}
  .pbm-cb-card h3{margin:0 0 8px;font-size:14.5px;color:#0f172a}
  .pbm-cb-tbl{width:100%;border-collapse:collapse;font-size:13px}
  .pbm-cb-tbl th{text-align:left;padding:6px;background:#e0e7ff;color:#1e3a8a;font-weight:700;border-bottom:1px solid #c7d2fe}
  .pbm-cb-tbl td{padding:6px;border-bottom:1px solid #e2e8f0;vertical-align:top;color:#1e293b}
  .pbm-cb-tbl td:first-child{color:#475569;font-weight:600;white-space:nowrap}
  .pbm-cb-key{margin-top:8px;font-size:13px;color:#065f46;background:#ecfdf5;border:1px solid #6ee7b7;padding:7px 9px;border-radius:8px}
  .pbm-qc{margin-top:18px;padding:14px;border-radius:14px;background:#ffffff;border:1px solid #a7f3d0}
  .pbm-qc-h{display:flex;align-items:center;gap:8px;margin:0 0 10px;font-size:17px;color:#047857}
  .pbm-q{margin:12px 0;padding-bottom:12px;border-bottom:1px dashed #cbd5e1}
  .pbm-q p{margin:0 0 8px;font-size:14.5px;font-weight:600;line-height:1.5;color:#0f172a}
  .pbm-hint-btn{display:inline-flex;align-items:center;gap:6px;margin:0 0 8px;padding:5px 10px;border-radius:8px;border:1px solid #93c5fd;background:#eff6ff;color:#1d4ed8;font:inherit;font-size:12.5px;font-weight:600;cursor:pointer}
  .pbm-hint-btn .pbm-ico{width:14px;height:14px}
  .pbm-q-hint{display:none;margin:0 0 8px;padding:7px 10px;border-radius:8px;background:#eff6ff;border-left:3px solid #2563eb;font-size:13px;color:#1e3a8a}
  .pbm-q-hint.show{display:block}
  .pbm-opt{display:block;width:100%;text-align:left;margin:5px 0;padding:9px 11px;border-radius:9px;border:1px solid #cbd5e1;background:#f8fafc;color:#0f172a;font:inherit;font-size:14px;cursor:pointer}
  .pbm-opt.ok{background:#dcfce7;border-color:#16a34a;color:#14532d}
  .pbm-opt.no{background:#fee2e2;border-color:#dc2626;color:#7f1d1d}
  .pbm-opt:disabled{cursor:default}
  .pbm-exp{display:none;align-items:flex-start;gap:7px;margin-top:7px;padding:8px 10px;border-radius:8px;background:#ecfdf5;border:1px solid #6ee7b7;font-size:13.5px;color:#065f46}
  .pbm-exp .pbm-ico{color:#059669;margin-top:2px}
  .pbm-q.done .pbm-exp{display:flex}
  `;

  function h(tag, cls, text) {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text != null) el.textContent = text;
    return el;
  }
  function svgEl(name) {
    const sp = h("span", "pbm-ico");
    sp.innerHTML = ICONS[name] || ICONS.layers;
    return sp;
  }
  function buildNode(n, isSub) {
    const node = h("div", "pbm-node" + (isSub ? " sub" : ""));
    const head = h("button", "pbm-h");
    head.type = "button";
    head.setAttribute("aria-expanded", "false");
    const arrow = h("span", "pbm-arrow");
    arrow.innerHTML = ICONS.chevron;
    head.append(h("b", "", n.title), h("span", "pbm-badge", n.badge), arrow);
    const body = h("div", "pbm-body");
    if (n.summary) body.append(h("p", "pbm-sum", n.summary));
    if (n.smartHint || n.trick) {
      const box = h("div", "pbm-hint-box");
      const txt = h("div");
      txt.append(h("strong", "", "५ सेकंदांत उत्तर काढण्याची स्मार्ट ट्रिक: "), document.createTextNode(n.smartHint || n.trick));
      box.append(svgEl("hint"), txt);
      body.append(box);
    }
    if (n.weakSpotAlert) {
      const wb = h("div", "pbm-weak-box");
      const txt = h("div");
      txt.append(h("strong", "", "इथे विद्यार्थी नक्की चुकतात: "), document.createTextNode(n.weakSpotAlert));
      wb.append(svgEl("alert"), txt);
      body.append(wb);
    }
    if (n.rows && n.rows.length) {
      const t = h("table", "pbm-tbl");
      n.rows.forEach(function (r) {
        const tr = h("tr");
        tr.append(h("td", "", r[0]), h("td", "", r[1]));
        t.append(tr);
      });
      body.append(t);
    }
    if (n.stepByStepExamples && n.stepByStepExamples.length) {
      const st = h("div", "pbm-steps");
      const sh = h("div", "pbm-steps-h");
      sh.append(svgEl("steps"), document.createTextNode("सखोल सोडवलेली उदाहरणे"));
      st.append(sh);
      n.stepByStepExamples.forEach(function (ex) {
        const item = h("div", "pbm-step-item");
        item.append(h("span", "pbm-step-w", ex.word), h("span", "pbm-step-r", ex.reason));
        st.append(item);
      });
      body.append(st);
    } else if (n.examples && n.examples.length) {
      const ex = h("div", "pbm-ex");
      n.examples.forEach(function (e) { ex.append(h("em", "", e)); });
      body.append(ex);
    }
    if (n.children && n.children.length) {
      n.children.forEach(function (c) { body.append(buildNode(c, true)); });
    }
    head.addEventListener("click", function () {
      const open = node.classList.toggle("open");
      head.setAttribute("aria-expanded", String(open));
    });
    node.append(head, body);
    return node;
  }
  function buildConfusionBuster(list) {
    if (!list || !list.length) return null;
    const sec = h("section", "pbm-cb");
    const hdr = h("h2", "pbm-cb-h");
    hdr.append(svgEl("compare"), document.createTextNode("फरक ओळखा — Confusion Buster"));
    sec.append(hdr);
    list.forEach(function (c) {
      const card = h("div", "pbm-cb-card");
      card.append(h("h3", "", c.title));
      const tbl = h("table", "pbm-cb-tbl");
      const trh = h("tr");
      trh.append(h("th", "", "मुद्दा"), h("th", "", c.leftTitle), h("th", "", c.rightTitle));
      tbl.append(trh);
      c.rows.forEach(function (r) {
        const tr = h("tr");
        tr.append(h("td", "", r[0]), h("td", "", r[1]), h("td", "", r[2]));
        tbl.append(tr);
      });
      card.append(tbl);
      if (c.takeaway) card.append(h("div", "pbm-cb-key", "परीक्षा गुरुकिल्ली: " + c.takeaway));
      sec.append(card);
    });
    return sec;
  }
  function buildQuickCheck(list) {
    const box = h("section", "pbm-qc");
    const hdr = h("h2", "pbm-qc-h");
    hdr.append(svgEl("check"), document.createTextNode("Quick Check — पोलीस भरती PYQ सराव (" + list.length + " प्रश्न)"));
    box.append(hdr);
    list.forEach(function (item, i) {
      const q = h("div", "pbm-q");
      q.append(h("p", "", (i + 1) + ". " + item.q));
      if (item.hint) {
        const hb = h("button", "pbm-hint-btn");
        hb.type = "button";
        hb.append(svgEl("hint"), document.createTextNode("हिंट पहा"));
        const htxt = h("div", "pbm-q-hint", item.hint);
        hb.addEventListener("click", function () { htxt.classList.toggle("show"); });
        q.append(hb, htxt);
      }
      const btns = [];
      item.o.forEach(function (txt, idx) {
        const b = h("button", "pbm-opt", txt);
        b.type = "button";
        b.addEventListener("click", function () {
          btns.forEach(function (x, k) {
            x.disabled = true;
            if (k === item.a) x.classList.add("ok");
          });
          if (idx !== item.a) b.classList.add("no");
          q.classList.add("done");
        });
        btns.push(b);
        q.append(b);
      });
      const exp = h("div", "pbm-exp");
      exp.append(svgEl("check"), h("span", "", item.explanation || item.e));
      q.append(exp);
      box.append(q);
    });
    return box;
  }
  function render(container, data) {
    data = data || DATA;
    if (typeof container === "string") container = document.querySelector(container);
    if (!container) return console.warn("PBMindMap: container सापडला नाही");
    if (!document.getElementById("pbm-style-buddhi")) {
      const s = document.createElement("style");
      s.id = "pbm-style-buddhi";
      s.textContent = CSS;
      document.head.appendChild(s);
    }
    container.textContent = "";
    const wrap = h("div", "pbm");
    const root = h("div", "pbm-root");
    const rh = h("div", "pbm-root-h");
    rh.append(svgEl(data.root.svgIcon || "book"), h("h1", "", data.root.title));
    const w = h("span", "w");
    w.append(svgEl("target"), document.createTextNode("परीक्षा वेटेज: " + data.root.weight));
    root.append(rh, w, h("p", "", data.root.core));
    wrap.append(root);
    if (data.root.diagramSvg) {
      const dg = h("div", "pbm-diagram");
      dg.innerHTML = data.root.diagramSvg;
      wrap.append(dg);
    }
    wrap.append(h("div", "pbm-trunk"));
    data.branches.forEach(function (b) {
      const br = h("section", "pbm-branch");
      br.style.setProperty("--c", b.color);
      const bh = h("div", "pbm-bh");
      const ico = h("i");
      ico.innerHTML = ICONS[b.svgIcon] || ICONS.layers;
      bh.append(ico, document.createTextNode(b.title));
      br.append(bh);
      b.nodes.forEach(function (n) { br.append(buildNode(n, false)); });
      wrap.append(br);
    });
    const cb = buildConfusionBuster(data.confusionBuster);
    if (cb) wrap.append(cb);
    wrap.append(buildQuickCheck(data.quickCheck));
    container.append(wrap);
    const first = wrap.querySelector(".pbm-node .pbm-h");
    if (first) first.click();
  }

  const api = { id: DATA.id, data: DATA, render: render };
  if (typeof window !== "undefined") {
    window.PB_CHAPTERS = window.PB_CHAPTERS || {};
    window.PB_CHAPTERS[DATA.id] = api;
    window.PBMindMap = api;
    if (document.readyState !== "loading") autoMount(); else document.addEventListener("DOMContentLoaded", autoMount);
  }
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  function autoMount() {
    const el = document.getElementById("pb-mindmap");
    if (el) render(el, DATA);
  }
})();
