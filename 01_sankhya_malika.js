/* ============================================================
   01_sankhya_malika.js — पोलीस भरती | बुद्धिमत्ता | प्रकरण १
   संख्या मालिका (Number Series — Arrow-Driven SVG Mind-Map)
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

  /* WHITE-THEME ARROW-DRIVEN JUMP-ARC SVG DIAGRAM */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 205" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<defs>'
    + '<marker id="arrB1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#2563EB"/></marker>'
    + '<marker id="arrT1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#0D9488"/></marker>'
    + '<marker id="arrR1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#DC2626"/></marker>'
    + '</defs>'
    + '<rect x="1" y="1" width="698" height="203" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="23" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">संख्या मालिका ओळखण्याचा ५ सेकंदांचा अ‍ॅरो-नकाशा (Jump-Arc Method)</text>'
    + '<rect x="20" y="36" width="320" height="82" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.5"/>'
    + '<text x="180" y="53" text-anchor="middle" fill="#2563EB" font-size="12" font-weight="700">हळूहळू वाढ = फरक मालिका (Step Difference)</text>'
    + '<rect x="34" y="76" width="38" height="28" rx="6" fill="#FFFFFF" stroke="#2563EB"/><text x="53" y="95" text-anchor="middle" fill="#0F172A" font-size="12.5" font-weight="700">3</text>'
    + '<rect x="96" y="76" width="38" height="28" rx="6" fill="#FFFFFF" stroke="#2563EB"/><text x="115" y="95" text-anchor="middle" fill="#0F172A" font-size="12.5" font-weight="700">5</text>'
    + '<rect x="158" y="76" width="38" height="28" rx="6" fill="#FFFFFF" stroke="#2563EB"/><text x="177" y="95" text-anchor="middle" fill="#0F172A" font-size="12.5" font-weight="700">9</text>'
    + '<rect x="220" y="76" width="38" height="28" rx="6" fill="#FFFFFF" stroke="#2563EB"/><text x="239" y="95" text-anchor="middle" fill="#0F172A" font-size="12.5" font-weight="700">17</text>'
    + '<rect x="282" y="76" width="44" height="28" rx="6" fill="#FEF3C7" stroke="#D97706" stroke-width="1.6"/><text x="304" y="95" text-anchor="middle" fill="#B45309" font-size="12.5" font-weight="700">33</text>'
    + '<path d="M58 76 Q84 56 108 75" stroke="#2563EB" stroke-width="1.6" marker-end="url(#arrB1)"/>'
    + '<text x="84" y="65" text-anchor="middle" fill="#2563EB" font-size="10.5" font-weight="700">+2</text>'
    + '<path d="M120 76 Q146 56 170 75" stroke="#2563EB" stroke-width="1.6" marker-end="url(#arrB1)"/>'
    + '<text x="146" y="65" text-anchor="middle" fill="#2563EB" font-size="10.5" font-weight="700">+4</text>'
    + '<path d="M182 76 Q208 56 232 75" stroke="#2563EB" stroke-width="1.6" marker-end="url(#arrB1)"/>'
    + '<text x="208" y="65" text-anchor="middle" fill="#2563EB" font-size="10.5" font-weight="700">+8</text>'
    + '<path d="M244 76 Q270 56 294 75" stroke="#DC2626" stroke-width="1.8" marker-end="url(#arrR1)"/>'
    + '<text x="270" y="65" text-anchor="middle" fill="#DC2626" font-size="10.5" font-weight="700">+16</text>'
    + '<rect x="358" y="36" width="322" height="82" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5"/>'
    + '<text x="519" y="53" text-anchor="middle" fill="#0D9488" font-size="12" font-weight="700">वेगाने वाढ = गुणाकार मालिका (×2 + 1)</text>'
    + '<rect x="372" y="76" width="38" height="28" rx="6" fill="#FFFFFF" stroke="#0D9488"/><text x="391" y="95" text-anchor="middle" fill="#0F172A" font-size="12.5" font-weight="700">2</text>'
    + '<rect x="434" y="76" width="38" height="28" rx="6" fill="#FFFFFF" stroke="#0D9488"/><text x="453" y="95" text-anchor="middle" fill="#0F172A" font-size="12.5" font-weight="700">5</text>'
    + '<rect x="496" y="76" width="38" height="28" rx="6" fill="#FFFFFF" stroke="#0D9488"/><text x="515" y="95" text-anchor="middle" fill="#0F172A" font-size="12.5" font-weight="700">11</text>'
    + '<rect x="558" y="76" width="38" height="28" rx="6" fill="#FFFFFF" stroke="#0D9488"/><text x="577" y="95" text-anchor="middle" fill="#0F172A" font-size="12.5" font-weight="700">23</text>'
    + '<rect x="620" y="76" width="44" height="28" rx="6" fill="#FEF3C7" stroke="#D97706" stroke-width="1.6"/><text x="642" y="95" text-anchor="middle" fill="#B45309" font-size="12.5" font-weight="700">47</text>'
    + '<path d="M396 76 Q422 56 446 75" stroke="#0D9488" stroke-width="1.6" marker-end="url(#arrT1)"/>'
    + '<text x="422" y="65" text-anchor="middle" fill="#0D9488" font-size="10" font-weight="700">×2+1</text>'
    + '<path d="M458 76 Q484 56 508 75" stroke="#0D9488" stroke-width="1.6" marker-end="url(#arrT1)"/>'
    + '<text x="484" y="65" text-anchor="middle" fill="#0D9488" font-size="10" font-weight="700">×2+1</text>'
    + '<path d="M520 76 Q546 56 570 75" stroke="#0D9488" stroke-width="1.6" marker-end="url(#arrT1)"/>'
    + '<text x="546" y="65" text-anchor="middle" fill="#0D9488" font-size="10" font-weight="700">×2+1</text>'
    + '<path d="M582 76 Q608 56 632 75" stroke="#DC2626" stroke-width="1.8" marker-end="url(#arrR1)"/>'
    + '<text x="608" y="65" text-anchor="middle" fill="#DC2626" font-size="10" font-weight="700">×2+1</text>'
    + '<rect x="20" y="130" width="660" height="60" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.5"/>'
    + '<text x="350" y="150" text-anchor="middle" fill="#B45309" font-size="12.5" font-weight="700">परीक्षा निर्णय साखळी (Decision Flow): मालिका कशी ओळखायची?</text>'
    + '<text x="350" y="170" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="700">१) हळू वाढ -> फरक काढा  |  २) झपाट्याने वाढ -> गुणाकार / वर्ग-घन  |  ३) चढ-उतार -> एकआड एक (Alternate) मालिका!</text>'
    + '</svg>';

  const DATA = {
    id: "01_sankhya_malika",
    root: {
      title: "संख्या मालिका (Number Series)",
      weight: "३–४ गुण फिक्स",
      core: "बुद्धिमत्तेतील सर्वात जास्त गुण देणारे प्रकरण! फक्त मालिकेचा वेग पहा: हळू वाढ = फरक, वेगाने वाढ = गुणाकार/वर्ग-घन, आणि चढ-उतार = एकआड एक मालिका.",
      svgIcon: "book",
      diagramSvg: DIAGRAM_SVG
    },
    branches: [
      {
        id: "farak_malika",
        title: "१. फरक मालिका व दुहेरी फरक (Step Difference)",
        color: "#2563EB",
        icon: "+/-",
        svgIcon: "layers",
        nodes: [
          {
            title: "पहिला फरक व दुसरा फरक (Double Difference Trick)",
            badge: "१००% IMP",
            summary: "जेव्हा मालिकेतील संख्या हळूहळू वाढतात किंवा कमी होतात, तेव्हा लगतच्या दोन संख्यांमधील फरक काढला की लगेच नियम सापडतो.",
            trick: "पहिल्या फरकात नियम न दिसल्यास 'फरकाचा पुन्हा फरक' (Double Difference) काढा — ९०% कठीण मालिका या एका पायरीने सुटतात!",
            smartHint: "फरक बहुधा सम (2,4,6), विषम (3,5,7), मूळ (2,3,5,7,11) किंवा वर्ग (4,9,16) या स्वरूपात असतो.",
            weakSpotAlert: "विद्यार्थी 2, 3, 5, 7 च्या पुढचा फरक 9 घेतात — चूक! 2, 3, 5, 7 या मूळ संख्या आहेत, म्हणून पुढचा फरक 11 येतो (विषम असल्यास 1 पासून सुरू होते: 1, 3, 5, 7, 9)!",
            stepByStepExamples: [
              {
                word: "4, 7, 12, 19, 28, ?",
                reason: "पायरी १: फरक काढा -> +3, +5, +7, +9 -> लॉजिक: क्रमवार विषम संख्यांची बेरीज -> पायरी २: 28 + 11 -> अंतिम उत्तर: ३९."
              },
              {
                word: "5, 7, 10, 15, 22, ?",
                reason: "पायरी १: फरक काढा -> +2, +3, +5, +7 -> लॉजिक: क्रमवार मूळ संख्या (2, 3, 5, 7, 11) -> पायरी २: 22 + 11 -> अंतिम उत्तर: ३३."
              },
              {
                word: "2, 6, 14, 26, 42, ?",
                reason: "पायरी १: पहिला फरक -> +4, +8, +12, +16 -> पायरी २: दुसरा फरक (समान +4) -> म्हणून पुढचा फरक = 16 + 4 = +20 -> पायरी ३: 42 + 20 -> अंतिम उत्तर: ६२."
              }
            ],
            traps: ["+2, +3, +5, +7 नंतर +11 येते (+9 नव्हे!)"]
          }
        ]
      },
      {
        id: "varga_ghana_malika",
        title: "२. वर्ग व घन मालिका (n²±1, n³±1 पॅटर्न)",
        color: "#0D9488",
        icon: "n²",
        svgIcon: "branch",
        nodes: [
          {
            title: "वर्ग-घन आणि त्यांच्या शेजारील संख्या ओळखण्याची ट्रिक",
            badge: "१००% PYQ",
            summary: "पोलीस भरतीत थेट वर्ग (4, 9, 16) न देता त्यापेक्षा १ किंवा २ जास्त/कमी (n²+1, n²-1, n³-1, n²+n) संख्या दिल्या जातात.",
            trick: "0, 7, 26, 63, 124, 215 दिसले की ताबडतोब ओळखा = n³ - 1 (1³-1, 2³-1, 3³-1, 4³-1...)! आणि 2, 6, 12, 20, 30, 42 = n² + n (किंवा 1×2, 2×3, 3×4...)!",
            smartHint: "१ ते २० वर्ग आणि १ ते १० घन तोंडपाठ असतील तर या मालिका पेन न उचलता ३ सेकंदांत सुटतात!",
            weakSpotAlert: "0, 2, 6, 12, 20, 30 आणि 2, 10, 30, 68, 130 (n³ + n) या दोन मालिका विद्यार्थ्यांना सर्वात कठीण जातात — या दोन पॅटर्न तोंडपाठ ठेवा!",
            rows: [
              ["n² + 1 मालिका", "2, 5, 10, 17, 26, 37, 50..."],
              ["n² - 1 मालिका", "0, 3, 8, 15, 24, 35, 48..."],
              ["n² + n मालिका", "2, 6, 12, 20, 30, 42, 56..."],
              ["n³ - 1 मालिका", "0, 7, 26, 63, 124, 215, 342..."],
              ["n³ + 1 मालिका", "2, 9, 28, 65, 126, 217..."]
            ],
            stepByStepExamples: [
              {
                word: "0, 7, 26, 63, 124, ?",
                reason: "पायरी १: प्रत्येक संख्येत +1 करून पहा -> 1, 8, 27, 64, 125 -> लॉजिक: n³ - 1 (1³-1 ते 5³-1) -> पायरी २: 6³ - 1 = 216 - 1 -> अंतिम उत्तर: २१५."
              },
              {
                word: "2, 6, 12, 20, 30, ?",
                reason: "लॉजिक: क्रमवार गुणाकार (1×2, 2×3, 3×4, 4×5, 5×6) किंवा n² + n -> पायरी १: पुढील पद = 6 × 7 -> अंतिम उत्तर: ४२."
              },
              {
                word: "3, 8, 15, 24, 35, ?",
                reason: "लॉजिक: n² - 1 (2²-1, 3²-1, 4²-1, 5²-1, 6²-1) -> पायरी १: 7² - 1 = 49 - 1 -> अंतिम उत्तर: ४८."
              }
            ],
            traps: ["0, 7, 26, 63, 124 = n³ - 1 ही पोलीस भरतीची सर्वात आवडती मालिका आहे"]
          }
        ]
      },
      {
        id: "gunakar_mishra",
        title: "३. गुणाकार, भागाकार व एकआड एक (Alternate) मालिका",
        color: "#D97706",
        icon: "×/÷",
        svgIcon: "compass",
        nodes: [
          {
            title: "झपाट्याने वाढणारी मालिका व चढ-उतार (दोन मालिका एकत्र)",
            badge: "सुपर ट्रिक",
            summary: "संख्या अचानक मोठी होत असेल तर गुणाकार (×2+1, ×3-1) असतो. संख्या कधी वाढत व कधी कमी होत असेल (चढ-उतार) तर त्यात दोन स्वतंत्र मालिका एकत्र असतात!",
            trick: "चढ-उतार दिसला की १ली, ३री, ५वी संख्या वेगळी आणि २री, ४थी, ६वी संख्या वेगळी जोडा (Jump-by-2 Arrows)!",
            smartHint: "फिबोनाची मालिका (मागील दोन संख्यांची बेरीज = पुढची संख्या): उदा. 1, 1, 2, 3, 5, 8, 13, 21!",
            weakSpotAlert: "एकआड एक मालिकेत दोन प्रश्नचिन्हे (?, ?) नसून एकच (?) असते, त्यामुळे चुकीच्या गटाचा नियम लावू नका — प्रश्नचिन्ह विषम स्थानी आहे की सम स्थानी ते आधी मोजा!",
            stepByStepExamples: [
              {
                word: "3, 7, 15, 31, 63, ?",
                reason: "लॉजिक: प्रत्येक पद × 2 + 1 (3×2+1=7, 7×2+1=15, 15×2+1=31, 31×2+1=63) -> पायरी १: 63 × 2 + 1 = 126 + 1 -> अंतिम उत्तर: १२७."
              },
              {
                word: "10, 20, 15, 25, 20, 30, ?",
                reason: "पायरी १: चढ-उतार म्हणून एकआड एक गट -> गट १ (विषम स्थाने): 10 -> 15 -> 20 -> ? (+5 वाढ) -> गट २: 20 -> 25 -> 30 -> पायरी २: 20 + 5 -> अंतिम उत्तर: २५."
              },
              {
                word: "2, 3, 5, 8, 13, 21, ?",
                reason: "लॉजिक: फिबोनाची (मागील दोन संख्यांची बेरीज) -> 2+3=5, 3+5=8, 5+8=13, 8+13=21 -> पायरी १: 13 + 21 -> अंतिम उत्तर: ३४."
              }
            ],
            traps: ["चढ-उतार मालिका = ९९% एकआड एक (Alternate) मालिका असते"]
          }
        ]
      },
      {
        id: "chukiche_pad",
        title: "४. मालिकेतील चुकीचे पद ओळखणे (Wrong Number Series)",
        color: "#DC2626",
        icon: "!",
        svgIcon: "shield",
        nodes: [
          {
            title: "चुकीची संख्या अचूक ओळखण्याची ३-पायरी पद्धत",
            badge: "WEAK SPOT",
            summary: "या प्रकारात मालिका पूर्ण दिलेली असते, पण त्यातील एकच संख्या नियम मोडते. ती चुकीची संख्या शोधायची असते.",
            trick: "सलग दोन फरक बिघडले असतील, तर त्या दोन्ही बिघडलेल्या फरकांच्या अगदी मधली संख्या ही १००% चुकीची संख्या असते!",
            smartHint: "आधी वर्ग/घन किंवा सरळ फरक तपासा. ज्या एका संख्येमुळे आधीचा व नंतरचा दोन्ही फरक चुकतात तीच चुकीची संख्या!",
            weakSpotAlert: "पहिली किंवा शेवटची संख्या चुकीची असल्यास फक्त एकच फरक बिघडतो; मधली संख्या चुकीची असल्यास नेहमी २ फरक बिघडतात!",
            stepByStepExamples: [
              {
                word: "चुकीचे पद ओळखा: 4, 9, 16, 25, 35, 49",
                reason: "लॉजिक: 2², 3², 4², 5², 6², 7² -> पायरी १: 6² = 36 हवे होते, पण येथे 35 दिले आहे -> अंतिम उत्तर: ३५."
              },
              {
                word: "चुकीचे पद ओळखा: 5, 10, 17, 26, 38, 50",
                reason: "पायरी १: फरक काढा -> +5, +7, +9, +12 (चूक!), +12 (चूक!) -> पायरी २: +11 व +13 हवे होते (26+11=37, 37+13=50) -> दोन्ही बिघडलेल्या फरकांच्या मधली संख्या 38 -> अंतिम उत्तर: ३८."
              },
              {
                word: "चुकीचे पद ओळखा: 2, 4, 8, 16, 30, 64",
                reason: "लॉजिक: प्रत्येक पद × 2 -> 16 × 2 = 32 हवे होते (आणि 32 × 2 = 64) -> अंतिम उत्तर: ३०."
              }
            ],
            traps: ["दोन बिघडलेल्या फरकांच्या मधली संख्या = चुकीचे पद"]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "विषम संख्या फरक vs मूळ संख्या फरक",
        leftTitle: "विषम संख्या (Odd)",
        rightTitle: "मूळ संख्या (Prime)",
        rows: [
          ["सुरुवात", "1, 3, 5, 7, 9, 11", "2, 3, 5, 7, 11, 13"],
          ["7 नंतर काय?", "9 येते", "11 येते (9 संयुक्त आहे!)"]
        ],
        takeaway: "फरकाची सुरुवात +2 पासून असेल तर ती मूळ संख्या मालिका (+2, +3, +5, +7, +11) असते!"
      }
    ],
    quickCheck: [
      {
        q: "पुढील संख्या ओळखा: 0, 7, 26, 63, 124, ?",
        o: ["१९५", "२१५", "२१६", "२२५"],
        a: 1,
        hint: "प्रत्येक संख्येत 1 मिळवून पहा (1, 8, 27, 64, 125).",
        e: "नियम: n³ - 1 -> 6³ - 1 = 216 - 1 = २१५.",
        explanation: "1³-1=0, 2³-1=7, 3³-1=26, 4³-1=63, 5³-1=124 -> म्हणून 6³-1 = २१५."
      },
      {
        q: "प्रश्नचिन्हाच्या जागी कोणती संख्या येईल? 4, 9, 19, 39, 79, ?",
        o: ["१४९", "१५८", "१५९", "१६९"],
        a: 2,
        hint: "लगतच्या संख्यांमध्ये 'दुप्पट + १' (×2 + 1) हा संबंध तपासा.",
        e: "79 × 2 + 1 = 158 + 1 = १५९.",
        explanation: "4×2+1=9, 9×2+1=19, 19×2+1=39, 39×2+1=79 -> 79×2+1 = १५९."
      },
      {
        q: "पुढील पद काढा: 2, 6, 12, 20, 30, 42, ?",
        o: ["५२", "५४", "५६", "६०"],
        a: 2,
        hint: "फरक पहा (+4, +6, +8, +10, +12) किंवा 1×2, 2×3, 3×4...",
        e: "42 + 14 = ५६ (किंवा 7 × 8 = ५६).",
        explanation: "फरक +4, +6, +8, +10, +12, +14 असा वाढत आहे -> 42 + 14 = ५६."
      },
      {
        q: "मालिकेतील चुकीचे पद ओळखा: 3, 6, 11, 18, 28, 38",
        o: ["११", "१८", "२८", "३८"],
        a: 2,
        hint: "फरक काढा: +3, +5, +7, पुढचा +9 असायला हवा!",
        e: "18 + 9 = 27 हवे होते (आणि 27 + 11 = 38), म्हणून २८ हे चुकीचे पद आहे.",
        explanation: "फरक +3, +5, +7, +9, +11 हवा -> 18+9 = 27 ऐवजी 28 दिले आहे."
      },
      {
        q: "प्रश्नचिन्हाच्या जागी काय येईल? 12, 25, 17, 30, 22, 35, ?",
        o: ["२५", "२७", "४०", "२८"],
        a: 1,
        hint: "चढ-उतार आहे म्हणून एकआड एक मालिका (12 -> 17 -> 22 -> ?) पहा.",
        e: "विषम स्थाने: 12 + 5 = 17, 17 + 5 = 22 -> 22 + 5 = २७.",
        explanation: "एकआड एक मालिका: 12, 17, 22, ? प्रत्येकात +5 वाढ -> 22 + 5 = २७."
      },
      {
        q: "पुढील संख्या ओळखा: 3, 5, 8, 13, 20, ?",
        o: ["२९", "३१", "२८", "३३"],
        a: 1,
        hint: "फरक पहा: +2, +3, +5, +7 (मूळ संख्या!).",
        e: "क्रमवार मूळ संख्यांची बेरीज (+2, +3, +5, +7, +11) -> 20 + 11 = ३१.",
        explanation: "फरक 2, 3, 5, 7 या मूळ संख्या आहेत, म्हणून पुढचा फरक 11 -> 20 + 11 = ३१."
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
