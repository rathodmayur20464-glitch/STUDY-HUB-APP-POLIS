/* ============================================================
   11_arsha_pani_pratima.js — पोलीस भरती | बुद्धिमत्ता | प्रकरण ११
   आरशातील व पाण्यातील प्रतिमा (Mirror & Water Images SVG Mind-Map)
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

  /* WHITE-THEME SIDE-BY-SIDE MIRROR (LEFT-RIGHT) & WATER (TOP-BOTTOM) FLIP SVG DIAGRAM */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 230" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<defs>'
    + '<marker id="arrB11" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#2563EB"/></marker>'
    + '<marker id="arrT11" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#0D9488"/></marker>'
    + '</defs>'
    + '<rect x="1" y="1" width="698" height="228" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="23" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">आरशातील प्रतिमा (डावी <-> उजवी) vs पाण्यातील प्रतिमा (वर <-> खाली)</text>'
    + '<rect x="18" y="38" width="324" height="178" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.5"/>'
    + '<text x="180" y="56" text-anchor="middle" fill="#1D4ED8" font-size="12.5" font-weight="700">आरशातील प्रतिमा (Vertical Mirror Line)</text>'
    + '<rect x="34" y="72" width="120" height="92" rx="8" fill="#FFFFFF" stroke="#93C5FD" stroke-width="1.5"/>'
    + '<text x="94" y="88" text-anchor="middle" fill="#475569" font-size="10.5" font-weight="700">मूळ अक्षरे</text>'
    + '<text x="94" y="122" text-anchor="middle" fill="#0F172A" font-size="22" font-weight="700" letter-spacing="4">B R E</text>'
    + '<text x="94" y="152" text-anchor="middle" fill="#2563EB" font-size="22" font-weight="700" letter-spacing="4">F 3 7</text>'
    + '<line x1="180" y1="68" x2="180" y2="170" stroke="#DC2626" stroke-width="2.5" stroke-dasharray="5 3"/>'
    + '<text x="180" y="184" text-anchor="middle" fill="#DC2626" font-size="10.5" font-weight="700">आरसा (Mirror)</text>'
    + '<rect x="206" y="72" width="120" height="92" rx="8" fill="#FFFFFF" stroke="#2563EB" stroke-width="1.5"/>'
    + '<text x="266" y="88" text-anchor="middle" fill="#1D4ED8" font-size="10.5" font-weight="700">आरशात उलटे</text>'
    + '<g transform="translate(266, 0) scale(-1, 1)">'
    + '<text x="0" y="122" text-anchor="middle" fill="#0F172A" font-size="22" font-weight="700" letter-spacing="4">B R E</text>'
    + '<text x="0" y="152" text-anchor="middle" fill="#2563EB" font-size="22" font-weight="700" letter-spacing="4">F 3 7</text>'
    + '</g>'
    + '<path d="M 142 198 L 218 198" stroke="#2563EB" stroke-width="2" marker-end="url(#arrB11)"/>'
    + '<text x="180" y="211" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="700">डावी <-> उजवी बदलते (वर-खाली नाही!)</text>'
    + '<rect x="358" y="38" width="324" height="178" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5"/>'
    + '<text x="520" y="56" text-anchor="middle" fill="#0F766E" font-size="12.5" font-weight="700">पाण्यातील प्रतिमा (Horizontal Water Line)</text>'
    + '<rect x="386" y="66" width="268" height="48" rx="8" fill="#FFFFFF" stroke="#5EEAD4" stroke-width="1.5"/>'
    + '<text x="520" y="98" text-anchor="middle" fill="#0F172A" font-size="22" font-weight="700" letter-spacing="8">B R E F 3 7</text>'
    + '<line x1="378" y1="126" x2="662" y2="126" stroke="#0D9488" stroke-width="2.5" stroke-dasharray="6 3"/>'
    + '<text x="520" y="122" text-anchor="middle" fill="#0F766E" font-size="10" font-weight="700">पाण्याची पातळी (Water Line)</text>'
    + '<rect x="386" y="136" width="268" height="48" rx="8" fill="#FFFFFF" stroke="#0D9488" stroke-width="1.5"/>'
    + '<g transform="translate(0, 320) scale(1, -1)">'
    + '<text x="520" y="168" text-anchor="middle" fill="#0F766E" font-size="22" font-weight="700" letter-spacing="8">B R E F 3 7</text>'
    + '</g>'
    + '<line x1="370" y1="78" x2="370" y2="174" stroke="#0D9488" stroke-width="2" marker-end="url(#arrT11)"/>'
    + '<text x="520" y="206" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="700">वर <-> खाली बदलते (डावी-उजवी नाही!)</text>'
    + '</svg>';

  const DATA = {
    id: "11_arsha_pani_pratima",
    subject: "बुद्धिमत्ता",
    root: {
      title: "आरशातील व पाण्यातील प्रतिमा (Mirror & Water Images)",
      weight: "2–3 प्रश्न हमखास (पोलीस भरती)",
      svgIcon: "compare",
      diagramSvg: DIAGRAM_SVG,
      core: "आरशात फक्त डावी-उजवी बाजू उलटी होते (जवळची गोष्ट जवळ, दूरची दूर). पाण्यात फक्त वर-खाली बाजू उलटी होते (डावी-उजवी जशीच्या तशी राहते). या एका नियमाने ५ सेकंदांत पर्याय कट होतात!"
    },
    branches: [
      {
        title: "१. आरशातील प्रतिमा (Mirror Image — डावी <-> उजवी)",
        color: "#2563EB",
        svgIcon: "compare",
        nodes: [
          {
            title: "अपरिवर्तित ११ इंग्रजी अक्षरे व शब्द उलटण्याची ट्रिक",
            badge: "हमखास १ प्रश्न",
            summary: "उभ्या आरशासमोर कोणताही शब्द किंवा आकृती ठेवल्यास तिची उजवी बाजू डावीकडे व डावी बाजू उजवीकडे जाते. शब्दातील शेवटचे अक्षर आरशात सर्वात पहिले दिसते!",
            smartHint: "पूर्ण शब्द वाचत बसू नका! शब्दाचे 'शेवटचे अक्षर' आरशात पहिले व उलटे दिसते का ते तपासा — यामुळे ३ पैकी २ पर्याय पहिल्या २ सेकंदांत बाद होतात. आरशात न बदलणारी ११ मोठी अक्षरे: A, H, I, M, O, T, U, V, W, X, Y (ट्रिक: 'A HI MOTU VWXY').",
            weakSpotAlert: "आरसा नेहमी उजवीकडे असतो असे नाही! जर प्रश्नात आरसा (MN रेषा) आकृतीच्या 'खाली' किंवा 'वर' दिला असेल, तर ती आरशाची नाही तर 'पाण्यातील प्रतिमा' (वर-खाली उलट) असते!",
            rows: [
              ["अपरिवर्तित मोठी अक्षरे (11)", "A, H, I, M, O, T, U, V, W, X, Y"],
              ["अपरिवर्तित लहान अक्षरे", "i, l, o, v, w, x"],
              ["अपरिवर्तित अंक", "0 आणि 8 (काही फॉन्टमध्ये 1)"],
              ["दिशांचा बदल", "पूर्व <-> पश्चिम बदलते | उत्तर व दक्षिण तशीच राहते"],
              ["शब्दाचा क्रम", "POLICE -> शेवटचा E पहिला उलटा, आणि पहिला P शेवटी उलटा"]
            ],
            stepByStepExamples: [
              {
                word: "उदा. १: 'POLICE' या शब्दाची आरशातील प्रतिमा कशी दिसेल?",
                reason: "पायरी १: क्रम उलटा करा -> E C I L O P -> पायरी २: I व O बदलत नाहीत, बाकी E, C, L, P डावी-उजवीकडे उलटे होतात -> अंतिम उत्तर: पहिल्या अक्षरी उलटा E आणि शेवटी उलटा P असलेला पर्याय."
              },
              {
                word: "उदा. २: 'AMBULANCE' गाडीवर उलटे का लिहिलेले असते?",
                reason: "पायरी १: पुढील गाडीच्या आरशात (Mirror) पाहिल्यावर डावी-उजवी अदलाबदल होऊन ते सरळ 'AMBULANCE' वाचता यावे म्हणून -> ट्रिक: A, M, U ही अक्षरे आरशात बदलत नाहीत!"
              },
              {
                word: "उदा. ३: इंग्रजीतील एकूण किती मोठ्या (Capital) अक्षरांची आरशातील प्रतिमा मूळ अक्षरासारखीच असते?",
                reason: "पायरी १: मोजा -> A, H, I, M, O, T, U, V, W, X, Y -> अंतिम उत्तर: एकूण 11 अक्षरे (हा पोलीस भरतीचा थेट विचारलेला प्रश्न आहे!)."
              }
            ]
          }
        ]
      },
      {
        title: "२. पाण्यातील प्रतिमा (Water Image — वर <-> खाली)",
        color: "#0D9488",
        svgIcon: "layers",
        nodes: [
          {
            title: "पाण्यात न बदलणारी ९ अक्षरे व वर-खाली उलट ट्रिक",
            badge: "अतिशय सोपा प्रकार",
            summary: "पाण्यात पाहिल्यावर आपले डोके खाली आणि पाय वर दिसतात, पण उजवा हात उजवीकडेच व डावा हात डावीकडेच राहतो. म्हणजेच पाण्यात शब्दाचा क्रम (पहिले अक्षर पहिलेच) कधीच बदलत नाही!",
            smartHint: "पाण्यातील प्रतिमेत पहिले अक्षर पहिल्याच जागी राहते — फक्त ते वर-खाली उलटे होते! पाण्यात न बदलणारी ९ मोठी अक्षरे: B, C, D, E, H, I, K, O, X (ट्रिक: 'BCDE HIKOX').",
            weakSpotAlert: "विद्यार्थी पाण्यातील प्रतिमेतसुद्धा शब्दाचा क्रम (डावी-उजवी) उलटा करून टाकतात आणि चुकतात! लक्षात ठेवा: पाण्यात क्रम तोच राहतो, फक्त वरचा भाग खाली येतो.",
            rows: [
              ["अपरिवर्तित मोठी अक्षरे (9)", "B, C, D, E, H, I, K, O, X"],
              ["अपरिवर्तित लहान अक्षरे", "c, l, o, x"],
              ["अपरिवर्तित अंक", "0, 3 आणि 8"],
              ["दोन्हीत (आरसा + पाणी) न बदलणारे (4)", "H, I, O, X (अतिशय महत्त्वाचा PYQ!)"],
              ["दिशांचा बदल", "उत्तर <-> दक्षिण बदलते | पूर्व व पश्चिम तशीच राहते"]
            ],
            stepByStepExamples: [
              {
                word: "उदा. १: 'BRIDGE' या शब्दाची पाण्यातील प्रतिमा कशी दिसेल?",
                reason: "पायरी १: क्रम तोच राहील (सुरुवात B नेच व शेवट E नेच) -> पायरी २: B, I, D, E ही अक्षरे पाण्यात बदलत नाहीत, फक्त R व G वर-खाली उलटी होतील -> अंतिम उत्तर: B ने सुरू होणारा व R, G उलटे असलेला पर्याय."
              },
              {
                word: "उदा. २: कोणती इंग्रजी मोठी अक्षरे आरशात व पाण्यात दोन्हीकडे सारखीच दिसतात?",
                reason: "पायरी १: आरसा (A,H,I,M,O,T,U,V,W,X,Y) व पाणी (B,C,D,E,H,I,K,O,X) मधील सामाईक अक्षरे काढा -> अंतिम उत्तर: H, I, O, X (एकूण 4 अक्षरे)."
              },
              {
                word: "उदा. ३: '69' या संख्येची पाण्यातील प्रतिमा कशी दिसेल?",
                reason: "पायरी १: क्रम तोच (आधी 6 ची प्रतिमा, मग 9 ची) -> पायरी २: 6 चे वर्तुळ खाली आहे ते पाण्यात वर जाईल, आणि 9 चे वरचे वर्तुळ खाली येईल -> अंतिम उत्तर: पहिला अंक वर गोलाकार, दुसरा खाली गोलाकार."
              }
            ]
          }
        ]
      },
      {
        title: "३. आकृत्यांची प्रतिमा (Figure Mirror & Water Elimination)",
        color: "#7C3AED",
        svgIcon: "target",
        nodes: [
          {
            title: "कोपरा (Corner) आणि बाण (Arrow) पकडून ३ सेकंदांत उत्तर",
            badge: "स्पीड ट्रिक",
            summary: "गुंतागुंतीच्या भौमितिक आकृत्यांची आरशातील किंवा पाण्यातील प्रतिमा काढताना संपूर्ण आकृतीची कल्पना करू नका — फक्त एक ठळक चिन्ह (काळा ठिपका, बाण किंवा रेषा) पकडा.",
            smartHint: "जवळचे जवळ नियम: आरशाच्या रेषेजवळ असलेला बाण/ठिपका प्रतिमेतही आरशाच्या रेषेजवळच असायला हवा! पाण्याच्या रेषेजवळ (तळाशी) असलेली गोष्ट प्रतिमेतही रेषेजवळ (वरच्या बाजूला) असायला हवी.",
            weakSpotAlert: "तिरप्या रेषेत (उदा. ईशान्य बाण -> वायव्य बाण) विद्यार्थी दिशा चुकवतात. आरशात बाणाचे टोक आरशाकडे असेल तर प्रतिमेतही ते आरशाकडेच (उलट दिशेने) येते!",
            rows: [
              ["आरसा: उजवीकडे बाण (->)", "प्रतिमेत डावीकडे बाण (<-)"],
              ["आरसा: वरच्या उजव्या कोपऱ्यात ठिपका", "प्रतिमेत वरच्या डाव्या कोपऱ्यात ठिपका"],
              ["पाणी: वर बाण", "प्रतिमेत खाली बाण"],
              ["पाणी: वरच्या उजव्या कोपऱ्यात ठिपका", "प्रतिमेत खालच्या उजव्या कोपऱ्यात ठिपका"]
            ],
            stepByStepExamples: [
              {
                word: "उदा. १: एका चौरसात वरच्या उजव्या कोपऱ्यात काळा बिंदू आहे. उभ्या आरशात तो कुठे दिसेल?",
                reason: "पायरी १: आरशात वर-खाली बदलत नाही (म्हणून बिंदू 'वरच' राहील) -> पायरी २: उजवा कोपरा डावा होईल -> अंतिम उत्तर: वरच्या डाव्या कोपऱ्यात."
              },
              {
                word: "उदा. २: त्याच चौरसाची पाण्यातील प्रतिमा पाहिल्यास वरचा उजवा बिंदू कुठे दिसेल?",
                reason: "पायरी १: पाण्यात डावी-उजवी बदलत नाही (म्हणून बिंदू 'उजवीकडेच' राहील) -> पायरी २: वरचा भाग खाली येईल -> अंतिम उत्तर: खालच्या उजव्या कोपऱ्यात."
              },
              {
                word: "उदा. ३: त्रिकोणाचे टोक वर आहे. आरशात आणि पाण्यात ते कसे दिसेल?",
                reason: "पायरी १: समद्विभुज त्रिकोण आरशात जसाच्या तसाच (टोक वर) दिसेल -> पायरी २: पाण्यात वर-खाली उलटा होऊन त्याचे टोक खाली येईल."
              }
            ]
          }
        ]
      },
      {
        title: "४. कागदाची घडी व कटिंग (Paper Folding & Cutting)",
        color: "#D97706",
        svgIcon: "shield",
        nodes: [
          {
            title: "घडी उघडणे = आरसा व पाणी प्रतिमेचाच वापर!",
            badge: "बोनस मार्क्स",
            summary: "कागदाची घडी घालून काप मारला जातो आणि उघडल्यावर तो कसा दिसेल असे विचारले जाते. उभी घडी उघडणे म्हणजे आरशाची प्रतिमा आणि आडवी घडी उघडणे म्हणजे पाण्याची प्रतिमा!",
            smartHint: "शेवटच्या घडीपासून उलट क्रमाने कागद उघडा: जर ४ थर असतील आणि १ भोक पाडले तर उघडल्यावर नेहमी ४ भोके दिसतील (जोवर भोक घडीच्या अगदी कडेवर नसेल).",
            weakSpotAlert: "घडीच्या अगदी मधल्या कडेवर अर्धे वर्तुळ कापले असेल तर उघडल्यावर ते २ नाही तर १ पूर्ण वर्तुळ तयार होते — संख्या मोजताना हे नक्की तपासा!",
            rows: [
              ["उभी घडी उघडताना", "आरशाची प्रतिमा (डावी <-> उजवी) काढा"],
              ["आडवी घडी उघडताना", "पाण्याची प्रतिमा (वर <-> खाली) काढा"],
              ["दोन घड्या (४ भाग)", "आत कापलेला १ ठिपका = उघडल्यावर ४ सममित ठिपके"],
              ["मधल्या कोपऱ्यात काप", "चारही थरांचा सामाईक कोपरा कापला तर मध्यभागी १ मोठा आकार तयार होतो"]
            ],
            stepByStepExamples: [
              {
                word: "उदा. १: चौरसाकार कागदाची एक आडवी व एक उभी घडी घालून मध्यभागी १ छोटे वर्तुळ कापले. कागद पूर्ण उघडल्यावर किती वर्तुळे दिसतील?",
                reason: "पायरी १: एकूण थर = 2 × 2 = 4 -> पायरी २: काप कडेवर नसून आत मध्यभागी आहे -> पायरी ३: प्रत्येक चौकोनात १ याप्रमाणे 4 वर्तुळे दिसतील."
              },
              {
                word: "उदा. २: वरीलप्रमाणे घडी घालून सर्व घड्या एकत्र येणाऱ्या कोपऱ्यावर छोटा चौरस कापला तर उघडल्यावर मध्यभागी काय दिसेल?",
                reason: "पायरी १: चारही चौकोनांचे सामाईक कोपरे जुळून मध्यभागी १ मोठा चौरस (किंवा काप तिरपा असल्यास समभुज चौकोन/डायमंड) तयार होईल."
              }
            ]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "आरशातील प्रतिमा (Mirror) vs पाण्यातील प्रतिमा (Water)",
        leftTitle: "आरशातील प्रतिमा (Mirror)",
        rightTitle: "पाण्यातील प्रतिमा (Water)",
        rows: [
          ["रेषेची दिशा", "उभी रेषा (डावीकडे / उजवीकडे)", "आडवी रेषा (खाली / वर)"],
          ["काय बदलते?", "डावी <-> उजवी बाजू", "वर <-> खाली बाजू"],
          ["काय बदलत नाही?", "वर आणि खाली बाजू तशीच", "डावी आणि उजवी बाजू तशीच"],
          ["अपरिवर्तित अक्षरे", "11 अक्षरे (A,H,I,M,O,T,U,V,W,X,Y)", "9 अक्षरे (B,C,D,E,H,I,K,O,X)"],
          ["शब्दाचा क्रम", "उलटा होतो (शेवटचे अक्षर पहिले)", "तोच राहतो (पहिले अक्षर पहिलेच)"]
        ],
        takeaway: "आरशात शब्द उलट क्रमाने येतो; पाण्यात शब्द त्याच क्रमाने राहतो फक्त उलटा लटकलेला दिसतो!"
      }
    ],
    quickCheck: [
      {
        q: "इंग्रजी वर्णमालेतील किती मोठ्या (Capital) अक्षरांची आरशातील प्रतिमा मूळ अक्षरासारखीच दिसते? (पोलीस भरती PYQ)",
        o: ["9", "10", "11", "12"],
        a: 2,
        hint: "ट्रिक आठवा: 'A HI MOTU VWXY' मधील अक्षरे मोजा.",
        e: "A, H, I, M, O, T, U, V, W, X, Y अशी एकूण 11 अक्षरे.",
        explanation: "A, H, I, M, O, T, U, V, W, X, Y या 11 अक्षरांची आरशातील प्रतिमा बदलत नाही."
      },
      {
        q: "खालीलपैकी कोणता अक्षरगट आरशात आणि पाण्यात दोन्हीकडे अपरिवर्तित राहतो?",
        o: ["A, M, O, X", "H, I, O, X", "B, C, D, E", "H, I, M, W"],
        a: 1,
        hint: "अशी अक्षरे शोधा जी उभी व आडवी दोन्हीकडून सममित आहेत.",
        e: "H, I, O, X ही 4 अक्षरे आरशात व पाण्यात दोन्हीकडे बदलत नाहीत.",
        explanation: "H, I, O आणि X ही 4 मोठी अक्षरे उभी व आडवी दोन्ही प्रकारे सममित असल्याने त्यांची प्रतिमा बदलत नाही."
      },
      {
        q: "'MUMBAI' या शब्दाची पाण्यातील प्रतिमा कोणत्या अक्षराने सुरू होईल?",
        o: ["I (उलटा)", "M (वर-खाली उलटा, W सारखा)", "M (जसाच्या तसा)", "A (उलटा)"],
        a: 1,
        hint: "पाण्यात शब्दाचा क्रम बदलत नाही; पहिले अक्षर M पहिल्याच जागी राहून वर-खाली उलटते.",
        e: "M चे वर-खाली उलट रूप W सारखे दिसते आणि ते पहिल्याच जागी राहील.",
        explanation: "पाण्यातील प्रतिमेत पहिले अक्षर पहिल्याच जागी राहते, त्यामुळे M वर-खाली उलटून W सारखे दिसेल."
      },
      {
        q: "'POLICE' या शब्दाची उभ्या आरशातील प्रतिमा कोणत्या अक्षराने सुरू होईल?",
        o: ["P (उलटा)", "E (उलटा)", "C (उलटा)", "E (जसाच्या तसा)"],
        a: 1,
        hint: "आरशात शेवटचे अक्षर सर्वात पहिले येते आणि डावी-उजवीकडे उलटते.",
        e: "शेवटचे अक्षर E हे आरशात पहिले आणि उलटे दिसेल.",
        explanation: "आरशातील प्रतिमेत क्रम उलटतो, म्हणून POLICE मधील शेवटचा E सर्वात पुढे उलटा दिसेल."
      },
      {
        q: "जर आरसा (MN रेषा) एखाद्या आकृतीच्या अगदी खाली आडवा ठेवला असेल, तर मिळणारी प्रतिमा कशासारखी असेल?",
        o: ["डावी-उजवी बदललेली", "पाण्यातील प्रतिमेसारखी (वर-खाली बदललेली)", "काहीच बदल होणार नाही", "90° फिरलेली"],
        a: 1,
        hint: "आडवा आरसा खाली ठेवणे म्हणजे पाण्याचा पृष्ठभाग!",
        e: "आडवा आरसा नेहमी पाण्यातील प्रतिमा (वर <-> खाली) तयार करतो.",
        explanation: "आकृतीच्या खाली आडवा आरसा ठेवल्यास वरचा भाग खाली व खालचा भाग वर दिसतो (पाण्यातील प्रतिमा)."
      },
      {
        q: "एका चौरसात खालच्या डाव्या कोपऱ्यात तारा आहे. त्याची उभ्या आरशातील प्रतिमा कुठे असेल?",
        o: ["वरच्या डाव्या कोपऱ्यात", "खालच्या उजव्या कोपऱ्यात", "वरच्या उजव्या कोपऱ्यात", "खालच्या डाव्या कोपऱ्यातच"],
        a: 1,
        hint: "उभ्या आरशात 'खाली' हे खालीच राहते; फक्त डावे <-> उजवे बदलते.",
        e: "खालचा डावा -> खालचा उजवा कोपरा.",
        explanation: "आरशात वर-खाली बदलत नाही, फक्त डावी बाजू उजवी होते -> खालच्या उजव्या कोपऱ्यात."
      },
      {
        q: "'CODE' या शब्दातील किती अक्षरे पाण्यातील प्रतिमेत अजिबात बदलत नाहीत?",
        o: ["1", "2", "3", "4 (सर्वच)"],
        a: 3,
        hint: "पाण्यात न बदलणारी अक्षरे: B, C, D, E, H, I, K, O, X.",
        e: "C, O, D आणि E ही चारही अक्षरे पाण्यात अपरिवर्तित राहतात!",
        explanation: "C, O, D, E ही चारही अक्षरे आडव्या सममितीची असल्याने 'CODE' हा शब्द पाण्यात जसाच्या तसाच दिसतो."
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
