/* ============================================================
   12_ghana_akrutya_mojane.js — पोलीस भरती | बुद्धिमत्ता | प्रकरण १२
   घन, फासा व आकृत्या मोजणे (Dice & Counting Figures SVG Mind-Map)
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

  /* WHITE-THEME OPEN DICE OPPOSITE ARROWS & TRIANGLE/SQUARE COUNTING SVG DIAGRAM */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 235" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<defs>'
    + '<marker id="arrB12" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#2563EB"/></marker>'
    + '<marker id="arrR12" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#DC2626"/></marker>'
    + '<marker id="arrT12" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#0D9488"/></marker>'
    + '</defs>'
    + '<rect x="1" y="1" width="698" height="233" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="23" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">उघडा फासा (एकआड एक विरुद्ध) व त्रिकोण-चौरस मोजणी शॉर्टकट</text>'
    + '<rect x="18" y="38" width="234" height="184" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.5"/>'
    + '<text x="135" y="56" text-anchor="middle" fill="#1D4ED8" font-size="12" font-weight="700">उघडा फासा (Open Dice)</text>'
    + '<rect x="115" y="68" width="38" height="32" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.5"/><text x="134" y="89" text-anchor="middle" fill="#0F172A" font-size="13" font-weight="700">1</text>'
    + '<rect x="77" y="100" width="38" height="32" fill="#FEF3C7" stroke="#D97706" stroke-width="1.5"/><text x="96" y="121" text-anchor="middle" fill="#0F172A" font-size="13" font-weight="700">5</text>'
    + '<rect x="115" y="100" width="38" height="32" fill="#FFFFFF" stroke="#2563EB" stroke-width="1.5"/><text x="134" y="121" text-anchor="middle" fill="#0F172A" font-size="13" font-weight="700">2</text>'
    + '<rect x="153" y="100" width="38" height="32" fill="#FEF3C7" stroke="#D97706" stroke-width="1.5"/><text x="172" y="121" text-anchor="middle" fill="#0F172A" font-size="13" font-weight="700">6</text>'
    + '<rect x="115" y="132" width="38" height="32" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.5"/><text x="134" y="153" text-anchor="middle" fill="#0F172A" font-size="13" font-weight="700">3</text>'
    + '<rect x="115" y="164" width="38" height="32" fill="#FFFFFF" stroke="#2563EB" stroke-width="1.5"/><text x="134" y="185" text-anchor="middle" fill="#0F172A" font-size="13" font-weight="700">4</text>'
    + '<path d="M 155 84 C 210 84, 210 148, 158 148" stroke="#2563EB" stroke-width="1.8" fill="none" marker-end="url(#arrB12)"/>'
    + '<path d="M 113 116 C 50 116, 50 180, 110 180" stroke="#DC2626" stroke-width="1.8" fill="none" marker-end="url(#arrR12)"/>'
    + '<text x="135" y="213" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="700">विरुद्ध: 1<->3 | 2<->4 | 5<->6</text>'
    + '<rect x="266" y="38" width="204" height="184" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5"/>'
    + '<text x="368" y="56" text-anchor="middle" fill="#0F766E" font-size="12" font-weight="700">त्रिकोण मोजणे (बेरीज ट्रिक)</text>'
    + '<polygon points="368,72 294,168 442,168" fill="#FFFFFF" stroke="#0D9488" stroke-width="2"/>'
    + '<line x1="368" y1="72" x2="343" y2="168" stroke="#0D9488" stroke-width="1.6"/>'
    + '<line x1="368" y1="72" x2="393" y2="168" stroke="#0D9488" stroke-width="1.6"/>'
    + '<text x="328" y="156" text-anchor="middle" fill="#DC2626" font-size="13" font-weight="700">1</text>'
    + '<text x="368" y="156" text-anchor="middle" fill="#DC2626" font-size="13" font-weight="700">2</text>'
    + '<text x="408" y="156" text-anchor="middle" fill="#DC2626" font-size="13" font-weight="700">3</text>'
    + '<line x1="368" y1="172" x2="368" y2="190" stroke="#0D9488" stroke-width="1.8" marker-end="url(#arrT12)"/>'
    + '<text x="368" y="209" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="700">1 + 2 + 3 = 6 त्रिकोण!</text>'
    + '<rect x="484" y="38" width="198" height="184" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.5"/>'
    + '<text x="583" y="56" text-anchor="middle" fill="#B45309" font-size="12" font-weight="700">चौरस (2×2 ग्रिड ट्रिक)</text>'
    + '<rect x="533" y="74" width="100" height="100" fill="#FFFFFF" stroke="#D97706" stroke-width="2"/>'
    + '<line x1="583" y1="74" x2="583" y2="174" stroke="#D97706" stroke-width="1.6"/>'
    + '<line x1="533" y1="124" x2="633" y2="124" stroke="#D97706" stroke-width="1.6"/>'
    + '<text x="558" y="105" text-anchor="middle" fill="#2563EB" font-size="13" font-weight="700">1</text>'
    + '<text x="608" y="105" text-anchor="middle" fill="#2563EB" font-size="13" font-weight="700">2</text>'
    + '<text x="558" y="155" text-anchor="middle" fill="#2563EB" font-size="13" font-weight="700">2</text>'
    + '<text x="608" y="155" text-anchor="middle" fill="#64748B" font-size="12">4+1</text>'
    + '<text x="583" y="196" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="700">चौरस = 1² + 2² = 5</text>'
    + '<text x="583" y="213" text-anchor="middle" fill="#B45309" font-size="11" font-weight="700">आयत = (1+2)×(1+2) = 9</text>'
    + '</svg>';

  const DATA = {
    id: "12_ghana_akrutya_mojane",
    subject: "बुद्धिमत्ता",
    root: {
      title: "घन, फासा व आकृत्या मोजणे (Cube, Dice & Counting Figures)",
      weight: "2–4 प्रश्न हमखास (पोलीस भरती)",
      svgIcon: "layers",
      diagramSvg: DIAGRAM_SVG,
      core: "फाशाचे प्रश्न क्लॉकवाईज ट्रिकने ५ सेकंदांत सुटतात, तर त्रिकोण, चौरस व आयत मोजताना एक-एक मोजत बसू नका — थेट नंबर देऊन बेरीज किंवा वर्ग सूत्र वापरा!"
    },
    branches: [
      {
        title: "१. फासा (Dice) — मानक, सामान्य व क्लॉकवाईज ट्रिक",
        color: "#2563EB",
        svgIcon: "layers",
        nodes: [
          {
            title: "१-अंक सामाईक, २-अंक सामाईक व मानक फासा नियम",
            badge: "१००% हमखास",
            summary: "फाशाला ६ पृष्ठभाग (१ ते ६ अंक) असतात. एकाच वेळी आपल्याला फक्त ३ लगतचे पृष्ठभाग दिसतात. विरुद्ध पृष्ठभाग कधीच एकत्र दिसू शकत नाहीत!",
            smartHint: "नियम १ (१ अंक सामाईक): दोन्ही फाशांतील सामाईक अंकापासून घड्याळाच्या दिशेने (Clockwise) अंक लिहा — एकाखाली एक येणारे अंक विरुद्ध असतात! नियम २ (२ अंक सामाईक): उरलेले दोन अंक एकमेकांच्या विरुद्ध असतात!",
            weakSpotAlert: "दिसणाऱ्या कोणत्याही दोन लगतच्या अंकांची बेरीज ७ होत असेल तर तो 'सामान्य फासा' आहे (तिथे १ च्या विरुद्ध ६ असेलच असे नाही). जर लगतच्या कोणत्याच जोडीची बेरीज ७ नसेल, तरच तो 'मानक फासा' असतो!",
            rows: [
              ["मानक फासा (Standard)", "लगतच्या कोणत्याही २ अंकांची बेरीज ≠ 7 | विरुद्ध: 1<->6, 2<->5, 3<->4"],
              ["सामान्य फासा (Ordinary)", "लगतच्या कोणत्यातरी २ अंकांची बेरीज = 7 (उदा. 4 आणि 3 एकत्र दिसतात)"],
              ["१ अंक सामाईक ट्रिक", "सामाईक अंकापासून दोन्ही फाशांवर क्लॉकवाईज फिरा"],
              ["२ अंक सामाईक ट्रिक", "दोन्ही सामाईक अंक कट करा -> उरलेले दोन्ही अंक परस्पर विरुद्ध!"],
              ["सामाईक अंकाच्या विरुद्ध", "जो अंक दोन्ही फाशांवर अजिबात दिसत नाही तोच विरुद्ध असतो"]
            ],
            stepByStepExamples: [
              {
                word: "उदा. १: फाशाच्या दोन स्थिती — (१) [3, 5, 2] आणि (२) [3, 6, 4]. तर 5 च्या विरुद्ध कोणता अंक असेल?",
                reason: "पायरी १: सामाईक अंक = 3 -> पायरी २: क्लॉकवाईज लिहा: फासा १ = 3 -> 5 -> 2 | फासा २ = 3 -> 6 -> 4 -> पायरी ३: 5 च्या खाली 6 आला -> अंतिम उत्तर: 5 च्या विरुद्ध 6 (आणि 3 च्या विरुद्ध न दिसणारा 1)."
              },
              {
                word: "उदा. २: फाशाच्या दोन स्थिती — (१) [2, 4, 6] आणि (२) [4, 6, 1]. तर 2 च्या विरुद्ध कोणता अंक?",
                reason: "पायरी १: दोन अंक (4 आणि 6) दोन्हीत सामाईक आहेत -> पायरी २: 4 व 6 कट करा -> उरले 2 आणि 1 -> अंतिम उत्तर: 2 च्या विरुद्ध 1."
              },
              {
                word: "उदा. ३: एकाच फाशावर [1, 2, 3] दिसत आहेत. तर 2 च्या विरुद्ध कोणता अंक असेल?",
                reason: "पायरी १: लगतची बेरीज तपासा: 1+2=3, 2+3=5, 1+3=4 (कोणाचीही बेरीज 7 नाही) -> पायरी २: म्हणजे हा 'मानक फासा' आहे -> 7 − 2 = 5 -> अंतिम उत्तर: 5."
              }
            ]
          }
        ]
      },
      {
        title: "२. उघडा फासा (Open Dice — एकआड एक नियम)",
        color: "#0D9488",
        svgIcon: "branch",
        nodes: [
          {
            title: "उघड्या फाशावरून विरुद्ध पृष्ठभाग व बंद फासा ओळखणे",
            badge: "सोपी व पक्की ट्रिक",
            summary: "उघड्या फाशाच्या सरळ रांगेत एक चौकोन सोडून पुढचा चौकोन (Alternate) नेहमी एकमेकांच्या विरुद्ध असतो.",
            smartHint: "बंद फासा निवडताना: 'दोन विरुद्ध अंक कधीच एकत्र दिसू शकत नाहीत आणि दोन्ही एकत्र लपूही शकत नाहीत!' या एका वाक्याने चुकीचे ३ पर्याय लगेच बाद होतात.",
            weakSpotAlert: "Z-आकाराच्या (झिगझॅग) उघड्या फाशात एकआड एक करताना गोंधळ होतो. तिथे Z च्या दोन्ही टोकांचे (पहिले व शेवटचे) चौकोन एकमेकांच्या विरुद्ध असतात!",
            rows: [
              ["सरळ रांग (1-2-3-4)", "1 <-> 3 विरुद्ध | 2 <-> 4 विरुद्ध"],
              ["उरलेले २ बाजूचे चौकोन", "ते दोघे आपोआप एकमेकांच्या विरुद्ध असतात (5 <-> 6)"],
              ["बंद फासा तपासणी", "ज्या पर्यायात विरुद्ध जोडीतील दोन्ही अंक एकत्र दिसतात तो पर्याय चूक!"]
            ],
            stepByStepExamples: [
              {
                word: "उदा. १: सरळ उभ्या रांगेत 1, 2, 3, 4 आहेत आणि 2 च्या डावीकडे 5 व उजवीकडे 6 आहे. तर 4 च्या विरुद्ध काय?",
                reason: "पायरी १: एकआड एक नियम -> 1 च्या विरुद्ध 3 आणि 2 च्या विरुद्ध 4 -> पायरी २: उरलेले 5 व 6 परस्पर विरुद्ध -> अंतिम उत्तर: 4 च्या विरुद्ध 2."
              },
              {
                word: "उदा. २: वरील उघडा फासा बंद केल्यास [1, 3, 5] दिसणारा फासा तयार होईल का?",
                reason: "पायरी १: 1 आणि 3 हे परस्पर विरुद्ध आहेत -> पायरी २: विरुद्ध अंक कधीच एकत्र दिसू शकत नाहीत -> अंतिम उत्तर: नाही, हा फासा तयार होऊ शकत नाही!"
              }
            ]
          }
        ]
      },
      {
        title: "३. त्रिकोण मोजणे (Counting Triangles — झटपट सूत्रे)",
        color: "#7C3AED",
        svgIcon: "target",
        nodes: [
          {
            title: "पोलीस भरतीतील त्रिकोण मोजण्याचे ५ सुपरफास्ट प्रकार",
            badge: "हमखास १–२ प्रश्न",
            summary: "त्रिकोण मोजताना बोटाने मोजल्यास नेहमी १-२ त्रिकोण सुटतात. त्याऐवजी आकृतीतील भागांना 1, 2, 3... अंक देऊन थेट सूत्र लावा.",
            smartHint: "(१) उभ्या रेषा असलेला त्रिकोण: भागांची बेरीज (1+2+3+...). (२) आडव्या रेषा असतील तर बेरजेला आडव्या भागांच्या संख्येने गुणा! (३) चौकोनात दोन्ही कर्ण (X) असतील तर आतल्या छोट्या त्रिकोणांची संख्या × 2!",
            weakSpotAlert: "जेव्हा दोन X-असलेले चौकोन एकमेकांना जोडून ठेवतात, तेव्हा प्रत्येकाचे 8 + 8 = 16 त्रिकोण होतात, पण त्यांच्या मधल्या जोड-रेषेवर (Joint) अजून 2 मोठे त्रिकोण तयार होतात -> एकूण 18 त्रिकोण! हे Joint त्रिकोण मोजायला विसरू नका.",
            rows: [
              ["प्रकार १: उभे भाग (n)", "एकूण त्रिकोण = 1 + 2 + ... + n = n(n+1)/2"],
              ["प्रकार २: उभे (n) + आडवे थर (h)", "त्रिकोण = [n(n+1)/2] × h"],
              ["प्रकार ३: चौकोनात X (4 भाग)", "एकूण त्रिकोण = 4 × 2 = 8 (6 भाग -> 12 | 8 भाग -> 16)"],
              ["प्रकार ४: त्रिकोणात उलटा त्रिकोण", "प्रत्येक आतल्या त्रिकोणामुळे +4 वाढतात (1 + 4 = 5 त्रिकोण)"],
              ["प्रकार ५: ५-टोकी तारा (Star)", "नेहमी 10 त्रिकोण | ६-टोकी तारा (२ त्रिकोण) = 8 त्रिकोण"]
            ],
            stepByStepExamples: [
              {
                word: "उदा. १: एका त्रिकोणात वरच्या शिरोबिंदूतून पायावर ३ उभ्या रेषा काढल्या (४ भाग झाले). एकूण त्रिकोण किती?",
                reason: "पायरी १: पायावरील भागांना अंक द्या -> 1, 2, 3, 4 -> पायरी २: सर्वांची बेरीज करा -> 1 + 2 + 3 + 4 = 10 -> अंतिम उत्तर: 10 त्रिकोण."
              },
              {
                word: "उदा. २: वरीलच त्रिकोणात जर २ आडव्या रेषा (एकूण ३ आडवे थर) काढल्या तर किती त्रिकोण होतील?",
                reason: "पायरी १: एका थराचे त्रिकोण = 1+2+3+4 = 10 -> पायरी २: एकूण 3 थर आहेत म्हणून 10 × 3 = 30 -> अंतिम उत्तर: 30 त्रिकोण."
              },
              {
                word: "उदा. ३: एका चौरसात दोन्ही कर्ण व मधून उभी-आडवी रेषा काढली (आत ८ छोटे त्रिकोण झाले). एकूण त्रिकोण किती?",
                reason: "पायरी १: चौकोन ट्रिक = आतले छोटे भाग × 2 -> पायरी २: 8 × 2 = 16 -> अंतिम उत्तर: 16 त्रिकोण."
              },
              {
                word: "उदा. ४: दोन X-असलेले चौकोन शेजारी जोडून ठेवले आहेत. एकूण त्रिकोण किती?",
                reason: "पायरी १: पहिल्या चौकोनात = 8, दुसऱ्यात = 8 -> पायरी २: मधल्या सामाईक रेषेचे 2 मोठे त्रिकोण -> पायरी ३: 8 + 8 + 2 = 18 त्रिकोण."
              }
            ]
          }
        ]
      },
      {
        title: "४. चौरस, आयत मोजणे व रंगवलेला घन (Squares, Rectangles & Painted Cube)",
        color: "#D97706",
        svgIcon: "shield",
        nodes: [
          {
            title: "चौरस (वर्ग बेरीज), आयत (बेरीज गुणाकार) व घन सूत्रे",
            badge: "मास्टर सूत्र चार्ट",
            summary: "चौरस व आयत मोजताना रांगा (Rows = R) आणि स्तंभ (Columns = C) मोजा. चौरस आणि आयत यांचे सूत्र वेगवेगळे आहे — दोन्हीत गोंधळ करू नका!",
            smartHint: "समान ग्रिड (n×n) मध्ये: चौरस = 1² + 2² + ... + n². असमान ग्रिड (R×C) मध्ये: (R×C) + (R-1)(C-1) + ... जोवर 1 येत नाही! आयत (कोणत्याही R×C साठी) = (1+2+...+R) × (1+2+...+C).",
            weakSpotAlert: "प्रश्नात 'फक्त आयत' (Only Rectangles — चौरस वगळून) विचारले तर: एकूण आयत − एकूण चौरस करा! तसेच 'प्रत्येक चौरस हा आयत असतो', म्हणून एकूण आयत काढताना चौरस आपोआप त्यात मोजले जातात.",
            rows: [
              ["3×3 ग्रिडमध्ये चौरस", "1² + 2² + 3² = 1 + 4 + 9 = 14 चौरस"],
              ["3×3 ग्रिडमध्ये एकूण आयत", "(1+2+3) × (1+2+3) = 6 × 6 = 36 आयत"],
              ["3×3 ग्रिडमध्ये फक्त आयत", "36 − 14 = 22 फक्त आयत"],
              ["रंगवलेला घन (n×n×n काप)", "एकूण लहान घन = n³ | ३ बाजू रंगलेले = नेहमी 8 (कोपरे)"],
              ["२ बाजू / १ बाजू / ० बाजू रंगलेले", "२ बाजू = 12(n−2) | १ बाजू = 6(n−2)² | ० बाजू = (n−2)³"]
            ],
            stepByStepExamples: [
              {
                word: "उदा. १: 4×4 च्या चौकोनी जाळीत (Grid) एकूण किती चौरस असतील?",
                reason: "पायरी १: रांगा = 4, स्तंभ = 4 (समान ग्रिड) -> पायरी २: 1² + 2² + 3² + 4² = 1 + 4 + 9 + 16 = 30 -> अंतिम उत्तर: 30 चौरस."
              },
              {
                word: "उदा. २: 3 रांगा आणि 4 स्तंभ (3×4 ग्रिड) असलेल्या आकृतीत एकूण किती चौरस असतील?",
                reason: "पायरी १: असमान ग्रिड सूत्र -> (3×4) + (2×3) + (1×2) -> पायरी २: 12 + 6 + 2 = 20 -> अंतिम उत्तर: 20 चौरस."
              },
              {
                word: "उदा. ३: 3×4 ग्रिडमध्ये एकूण किती आयत असतील?",
                reason: "पायरी १: रांगांची बेरीज = 1+2+3 = 6 | स्तंभांची बेरीज = 1+2+3+4 = 10 -> पायरी २: 6 × 10 = 60 -> अंतिम उत्तर: 60 आयत."
              },
              {
                word: "उदा. ४: 4 सेमी बाजूचा रंगवलेला घन कापून 1 सेमीचे लहान घन केले. किती घनांच्या फक्त ३ बाजू रंगलेल्या असतील?",
                reason: "पायरी १: कोणत्याही मोठ्या घनाला फक्त ८ कोपरे असतात -> अंतिम उत्तर: नेहमी 8 घन (आणि एकूण घन = 4³ = 64)."
              }
            ]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "मानक फासा (Standard) vs सामान्य फासा (Ordinary)",
        leftTitle: "मानक फासा (Standard Dice)",
        rightTitle: "सामान्य फासा (Ordinary Dice)",
        rows: [
          ["लगतच्या अंकांची बेरीज", "कधीच 7 होत नाही", "कोणत्यातरी २ लगतच्या अंकांची बेरीज 7 होते"],
          ["विरुद्ध अंकांची बेरीज", "नेहमी 7 असते (1-6, 2-5, 3-4)", "निश्चित नाही; क्लॉकवाईज ट्रिकने काढावे लागते"],
          ["उदाहरण (दिसणारे अंक)", "[1, 2, 3] किंवा [2, 4, 6]", "[3, 4, 1] किंवा [5, 2, 6]"]
        ],
        takeaway: "दिसणाऱ्या अंकांत बेरीज ७ झाली की तो सामान्य फासा; नाही झाली की मानक फासा!"
      },
      {
        title: "चौरस मोजणे vs आयत मोजणे (Grid मध्ये)",
        leftTitle: "चौरस (Squares)",
        rightTitle: "आयत (Rectangles)",
        rows: [
          ["समान ग्रिड (n×n) सूत्र", "वर्गांची बेरीज (1² + 2² + ...)", "बेरजेचा वर्ग (1+2+...)²"],
          ["2×2 ग्रिड उत्तर", "1 + 4 = 5 चौरस", "(1+2) × (1+2) = 9 आयत"],
          ["3×3 ग्रिड उत्तर", "1 + 4 + 9 = 14 चौरस", "6 × 6 = 36 आयत"]
        ],
        takeaway: "चौरस = वर्गांची बेरीज | आयत = रांगांची बेरीज × स्तंभांची बेरीज."
      }
    ],
    quickCheck: [
      {
        q: "एका फाशाच्या दोन स्थिती [2, 3, 5] आणि [2, 6, 4] आहेत. तर 3 च्या विरुद्ध पृष्ठभागावर कोणता अंक असेल? (पोलीस भरती PYQ)",
        o: ["4", "5", "6", "1"],
        a: 2,
        hint: "सामाईक अंक 2 पासून दोन्ही फाशांवर क्लॉकवाईज फिरा.",
        e: "2->3->5 आणि 2->6->4 म्हणून 3 च्या विरुद्ध 6.",
        explanation: "क्लॉकवाईज मांडणी: (2, 3, 5) व (2, 6, 4) -> 3 च्या खाली 6 येतो, म्हणून 3 च्या विरुद्ध 6."
      },
      {
        q: "एका त्रिकोणाच्या पायाचे उभ्या रेषांनी ५ समान भाग पाडले आहेत. आकृतीत एकूण किती त्रिकोण आहेत?",
        o: ["10", "12", "15", "20"],
        a: 2,
        hint: "1 + 2 + 3 + 4 + 5 ची बेरीज करा.",
        e: "1 + 2 + 3 + 4 + 5 = 15 त्रिकोण.",
        explanation: "त्रिकोण सूत्र n(n+1)/2 = 5×6/2 = 15 त्रिकोण."
      },
      {
        q: "3×3 च्या चौकोनी जाळीत (Grid) एकूण किती चौरस असतात? (पोलीस भरती PYQ)",
        o: ["9", "12", "14", "16"],
        a: 2,
        hint: "1² + 2² + 3² काढा.",
        e: "1 + 4 + 9 = 14 चौरस.",
        explanation: "3×3 ग्रिडमधील चौरस = 1² + 2² + 3² = 1 + 4 + 9 = 14."
      },
      {
        q: "एका चौरसात दोन्ही कर्ण काढल्यास आत ४ छोटे त्रिकोण तयार होतात. तर त्या चौरसात एकूण किती त्रिकोण असतात?",
        o: ["4", "6", "8", "10"],
        a: 2,
        hint: "आतल्या भागांची संख्या × 2 करा.",
        e: "4 × 2 = 8 त्रिकोण.",
        explanation: "दोन्ही कर्ण असलेल्या चौकोनात एकूण त्रिकोण = छोटे भाग × 2 = 4 × 2 = 8."
      },
      {
        q: "फाशाच्या दोन स्थिती [1, 4, 5] आणि [4, 5, 6] आहेत. तर 1 च्या विरुद्ध कोणता अंक असेल?",
        o: ["2", "3", "6", "4"],
        a: 2,
        hint: "दोन अंक (4 व 5) सामाईक आहेत — त्यांना कट करा!",
        e: "4 व 5 कट केल्यावर 1 व 6 उरतात -> 1 च्या विरुद्ध 6.",
        explanation: "२-अंक सामाईक नियमानुसार 4 व 5 वगळता उरलेले 1 आणि 6 परस्पर विरुद्ध आहेत."
      },
      {
        q: "2×2 च्या चौकोनी जाळीत एकूण किती आयत (चौरसांसह) असतात?",
        o: ["4", "5", "8", "9"],
        a: 3,
        hint: "रांगांची बेरीज × स्तंभांची बेरीज = (1+2) × (1+2).",
        e: "3 × 3 = 9 आयत.",
        explanation: "2×2 ग्रिडमध्ये एकूण आयत = (1+2) × (1+2) = 3 × 3 = 9 (यात 5 चौरस व 4 फक्त आयत)."
      },
      {
        q: "सर्व बाजूंनी लाल रंगवलेला 3×3×3 चा मोठा घन कापून 27 लहान घन केले. त्यातील किती घनांची एकही बाजू रंगवलेली नसेल?",
        o: ["0", "1", "6", "8"],
        a: 1,
        hint: "० बाजू रंगलेले घन सूत्र: (n − 2)³ येथे n = 3.",
        e: "(3 − 2)³ = 1³ = 1 घन (अगदी मधोमध असलेला).",
        explanation: "० बाजू रंगलेले घन = (n − 2)³ = (3 − 2)³ = 1."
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
