/* ============================================================
   13_bhumiti_kshetrafal_ghanfal.js — पोलीस भरती | गणित | प्रकरण १३
   भूमिती, क्षेत्रफळ व घनफळ (Geometry & Mensuration — SVG Mind-Map)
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

  /* WHITE-THEME HIGH-CONTRAST 2D & 3D GEOMETRY SVG DIAGRAM */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 215" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="1" y="1" width="698" height="213" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="23" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">भूमिती: 2D (क्षेत्रफळ व परिमिती) आणि 3D (घनफळ व पृष्ठफळ) व्हिज्युअल चार्ट</text>'
    + '<rect x="16" y="34" width="128" height="82" rx="9" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.5"/>'
    + '<polygon points="80,44 50,82 110,82" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.8"/>'
    + '<text x="80" y="96" text-anchor="middle" fill="#1E3A8A" font-size="11" font-weight="700">त्रिकोण: ½×b×h</text>'
    + '<text x="80" y="110" text-anchor="middle" fill="#475569" font-size="10">पायथागोरस: 3-4-5</text>'
    + '<rect x="152" y="34" width="128" height="82" rx="9" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5"/>'
    + '<rect x="184" y="46" width="64" height="36" fill="#CCFBF1" stroke="#0D9488" stroke-width="1.8"/>'
    + '<text x="216" y="96" text-anchor="middle" fill="#0F766E" font-size="11" font-weight="700">आयत: l×b | 2(l+b)</text>'
    + '<text x="216" y="110" text-anchor="middle" fill="#475569" font-size="10">चौरस: a² | 4a</text>'
    + '<rect x="288" y="34" width="128" height="82" rx="9" fill="#FFFBEB" stroke="#D97706" stroke-width="1.5"/>'
    + '<circle cx="352" cy="64" r="19" fill="#FEF3C7" stroke="#D97706" stroke-width="1.8"/>'
    + '<line x1="352" y1="64" x2="371" y2="64" stroke="#B45309" stroke-width="1.6"/>'
    + '<text x="352" y="96" text-anchor="middle" fill="#B45309" font-size="11" font-weight="700">वर्तुळ: πr² | 2πr</text>'
    + '<text x="352" y="110" text-anchor="middle" fill="#475569" font-size="10">r=7 -> परीघ=44, क्षे.=154</text>'
    + '<rect x="424" y="34" width="128" height="82" rx="9" fill="#F5F3FF" stroke="#7C3AED" stroke-width="1.5"/>'
    + '<ellipse cx="488" cy="49" rx="22" ry="7" fill="#EDE9FE" stroke="#7C3AED" stroke-width="1.6"/>'
    + '<line x1="466" y1="49" x2="466" y2="77" stroke="#7C3AED" stroke-width="1.6"/>'
    + '<line x1="510" y1="49" x2="510" y2="77" stroke="#7C3AED" stroke-width="1.6"/>'
    + '<ellipse cx="488" cy="77" rx="22" ry="7" fill="#EDE9FE" stroke="#7C3AED" stroke-width="1.6"/>'
    + '<text x="488" y="98" text-anchor="middle" fill="#6D28D9" font-size="11" font-weight="700">वृत्तचिती (Cylinder)</text>'
    + '<text x="488" y="111" text-anchor="middle" fill="#475569" font-size="10">घनफळ = πr²h</text>'
    + '<rect x="560" y="34" width="124" height="82" rx="9" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.5"/>'
    + '<polygon points="622,43 598,79 646,79" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.6"/>'
    + '<ellipse cx="622" cy="79" rx="24" ry="6" fill="#FECACA" stroke="#DC2626" stroke-width="1.5"/>'
    + '<text x="622" y="98" text-anchor="middle" fill="#B91C1C" font-size="11" font-weight="700">शंकू (Cone)</text>'
    + '<text x="622" y="111" text-anchor="middle" fill="#475569" font-size="10">घनफळ = ⅓πr²h</text>'
    + '<rect x="16" y="128" width="668" height="74" rx="10" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.5"/>'
    + '<text x="350" y="148" text-anchor="middle" fill="#0F172A" font-size="12.5" font-weight="700">3D घनफळ व पृष्ठफळ — झटपट तुलना (घन, इष्टिकाचिती व गोल)</text>'
    + '<text x="350" y="168" text-anchor="middle" fill="#1E293B" font-size="11.5">घन (Cube): घनफळ = a³ | पृष्ठफळ = 6a² | कर्ण = a√3   ||   इष्टिकाचिती (Cuboid): घनफळ = l×b×h | पृष्ठफळ = 2(lb+bh+hl)</text>'
    + '<text x="350" y="188" text-anchor="middle" fill="#0D9488" font-size="11.5" font-weight="700">गोल (Sphere): घनफळ = (4/3)πr³ | पृष्ठफळ = 4πr²   ||   अर्धगोल: घनफळ = (2/3)πr³ | एकूण पृष्ठफळ = 3πr²</text>'
    + '</svg>';

  const DATA = {
    id: "13_bhumiti_kshetrafal_ghanfal",
    root: {
      title: "भूमिती, क्षेत्रफळ व घनफळ (2D & 3D)",
      weight: "२–३ गुण फिक्स",
      core: "पायथागोरस त्रिकुटे, वर्तुळाचा ७-४४-१५४ जादुई चार्ट, सर्व 2D आकृत्यांचे क्षेत्रफळ-परिमिती आणि 3D घनफळ-पृष्ठफळ एकाच ठिकाणी — पोलीस भरतीत पैकीच्या पैकी गुण!",
      svgIcon: "book",
      diagramSvg: DIAGRAM_SVG
    },
    branches: [
      {
        id: "kon_trikon",
        title: "१. कोन, रेषा, त्रिकोण व पायथागोरस त्रिकुटे",
        color: "#2563EB",
        icon: "को",
        svgIcon: "layers",
        nodes: [
          {
            title: "कोनांचे प्रकार, त्रिकोण व पायथागोरस त्रिकुट शॉर्टकट",
            badge: "१००% IMP",
            summary: "दोन कोनांची बेरीज 90° = कोटिकोन (Complementary); बेरीज 180° = पूरककोन (Supplementary). त्रिकोणाच्या तिन्ही कोनांची बेरीज नेहमी 180° आणि चौकोनाची 360° असते.",
            trick: "पायथागोरस त्रिकुटे तोंडपाठ ठेवा — कर्ण २ सेकंदांत मिळतो: (3,4,5), (5,12,13), (6,8,10), (7,24,25), (8,15,17), (9,40,41)!",
            smartHint: "समभुज त्रिकोणाचे क्षेत्रफळ = (√3 / 4) × बाजू² आणि काटकोन त्रिकोणाचे क्षेत्रफळ = (1/2) × पाया × उंची!",
            weakSpotAlert: "विद्यार्थी कोटिकोन (90°) आणि पूरककोन (180°) यात गोंधळतात! लक्षात ठेवा: 'को' (कोटिकोन) छोटा = 90°; 'पू' (पूरककोन) पूर्ण सरळ रेषा = 180°!",
            rows: [
              ["कोटिकोन (Complementary)", "बेरीज = 90° (उदा. 35° चा कोटिकोन = 90 - 35 = 55°)"],
              ["पूरककोन (Supplementary)", "बेरीज = 180° (उदा. 110° चा पूरककोन = 180 - 110 = 70°)"],
              ["बहुभुजाकृती कोन बेरीज", "(n - 2) × 180°  (पंचकोन = 540°, षटकोन = 720°)"],
              ["पायथागोरस त्रिकुटे", "(3,4,5) | (5,12,13) | (7,24,25) | (8,15,17) | (12,16,20)"]
            ],
            stepByStepExamples: [
              {
                word: "एका काटकोन त्रिकोणाच्या काटकोन करणाऱ्या बाजू 5 सेमी व 12 सेमी आहेत, तर त्याचा कर्ण व क्षेत्रफळ किती?",
                reason: "ट्रिक: (5, 12, 13) हे पायथागोरस त्रिकुट आहे म्हणून कर्ण = 13 सेमी -> पायरी १: क्षेत्रफळ = (1/2) × 5 × 12 = 30 चौ.सेमी -> अंतिम उत्तर: कर्ण = १३ सेमी, क्षेत्रफळ = ३० चौ.सेमी."
              },
              {
                word: "40° मापाच्या कोनाचा कोटिकोन व पूरककोन यांतील फरक किती?",
                reason: "पायरी १: कोटिकोन = 90 - 40 = 50°; पूरककोन = 180 - 40 = 140° -> पायरी २: फरक = 140 - 50 -> अंतिम उत्तर: ९०° (कोणत्याही कोनाच्या पूरक व कोटिकोनातील फरक नेहमी ९०° च असतो!)."
              },
              {
                word: "एका त्रिकोणाचे तीन कोन 2 : 3 : 4 या प्रमाणात आहेत, तर सर्वात मोठ्या कोनाचे माप किती?",
                reason: "पायरी १: 2 + 3 + 4 = 9 भाग = 180° -> 1 भाग = 20° -> पायरी २: सर्वात मोठा कोन (4 भाग) = 4 × 20° -> अंतिम उत्तर: ८०°."
              }
            ],
            traps: ["कोणत्याही कोनाचा पूरककोन व कोटिकोन यांतील फरक नेहमी ९०° असतो"]
          }
        ]
      },
      {
        id: "chauras_ayat_chaukon",
        title: "२. चौरस, आयत, समभुज व समलंब चौकोन (2D)",
        color: "#0D9488",
        icon: "2D",
        svgIcon: "branch",
        nodes: [
          {
            title: "सर्व चौकोनांचे क्षेत्रफळ, परिमिती व कर्ण सूत्रे",
            badge: "१००% PYQ",
            summary: "परिमिती म्हणजे सर्व बाजूंची बेरीज (तारेचे कुंपण); क्षेत्रफळ म्हणजे आतील जागा (फरशी बसवणे).",
            trick: "१) चौरसाचा कर्ण (d) दिला असल्यास क्षेत्रफळ = d² / 2! २) समभुज चौकोनाचे (Rhombus) क्षेत्रफळ = (1/2) × d1 × d2! ३) समलंब चौकोन = (1/2) × (समांतर बाजूंची बेरीज) × उंची!",
            smartHint: "आयताकार मैदानाभोवती कुंपणाचा खर्च विचारल्यास आधी परिमिती 2(l+b) काढा; आणि गवत लावण्याचा किंवा फरशीचा खर्च विचारल्यास क्षेत्रफळ (l × b) काढा!",
            weakSpotAlert: "आयताकार बागेच्या 'बाहेरून' x मीटर रुंद रस्ता असेल तर नवीन लांबी = l + 2x व रुंदी = b + 2x घ्या (दोन्ही बाजूंनी x + x = 2x मिळवा!). विद्यार्थी फक्त +x करतात!",
            rows: [
              ["चौरस (Square)", "क्षेत्रफळ = बाजू² किंवा कर्ण²/2 | परिमिती = 4×बाजू | कर्ण = बाजू√2"],
              ["आयत (Rectangle)", "क्षेत्रफळ = l × b | परिमिती = 2(l + b) | कर्ण = √(l² + b²)"],
              ["समभुज चौकोन (Rhombus)", "क्षेत्रफळ = (1/2) × कर्ण1 × कर्ण2 | परिमिती = 4 × बाजू"],
              ["समलंब चौकोन (Trapezium)", "क्षेत्रफळ = (1/2) × (a + b) × उंची (h)"]
            ],
            stepByStepExamples: [
              {
                word: "एका चौरसाचा कर्ण 10 सेमी आहे, तर त्याचे क्षेत्रफळ किती?",
                reason: "सूत्र: क्षेत्रफळ = कर्ण² / 2 -> पायरी १: (10 × 10) / 2 = 100 / 2 -> अंतिम उत्तर: ५० चौ.सेमी."
              },
              {
                word: "एका आयताची लांबी 15 मी व रुंदी 8 मी आहे, तर त्याचा कर्ण व परिमिती किती?",
                reason: "पायरी १: (8, 15, 17) हे पायथागोरस त्रिकुट म्हणून कर्ण = 17 मी -> पायरी २: परिमिती = 2(15 + 8) = 2 × 23 -> अंतिम उत्तर: कर्ण = १७ मी, परिमिती = ४६ मी."
              },
              {
                word: "एका समभुज चौकोनाचे दोन कर्ण 12 सेमी व 16 सेमी आहेत, तर त्याचे क्षेत्रफळ व बाजू किती?",
                reason: "पायरी १: क्षेत्रफळ = (1/2) × 12 × 16 = 96 चौ.सेमी -> पायरी २: कर्णाचे निम्मे भाग = 6 व 8 -> (6, 8, 10) त्रिकुट म्हणून बाजू = 10 सेमी -> अंतिम उत्तर: क्षेत्रफळ = ९६ चौ.सेमी, बाजू = १० सेमी."
              }
            ],
            traps: ["कुंपण/फेऱ्या = परिमिती | फरशी/रंग/गवत = क्षेत्रफळ"]
          }
        ]
      },
      {
        id: "vartul_circle",
        title: "३. वर्तुळ (त्रिज्या ७-४४-१५४ जादुई चार्ट व चाकाच्या फेऱ्या)",
        color: "#D97706",
        icon: "O",
        svgIcon: "compass",
        nodes: [
          {
            title: "वर्तुळाचा परीघ, क्षेत्रफळ आणि चाकाचे फेरे शॉर्टकट",
            badge: "जादुई चार्ट",
            summary: "वर्तुळाचा व्यास (d) = 2r. परीघ = 2πr आणि क्षेत्रफळ = πr² (येथे π = 22/7).",
            trick: "जर त्रिज्या r = 7 असेल -> परीघ = 44 व क्षेत्रफळ = 154! त्रिज्या k पट केली, तर परीघ k पट होतो आणि क्षेत्रफळ k² पट होते! (उदा. r = 14 म्हणजे दुप्पट -> परीघ = 88, क्षेत्रफळ = 154 × 4 = 616!).",
            smartHint: "गाडीच्या चाकाचे फेरे (Revolutions) = एकूण कापलेले अंतर / एका फेरीतील अंतर (परीघ 2πr)!",
            weakSpotAlert: "अर्धवर्तुळाची परिमिती विद्यार्थी फक्त πr लिहितात — चूक! अर्धवर्तुळाची परिमिती = πr + व्यास (2r) = (36/7) × r असते!",
            rows: [
              ["त्रिज्या r = 3.5", "परीघ = 22 | क्षेत्रफळ = 38.5"],
              ["त्रिज्या r = 7", "परीघ = 44 | क्षेत्रफळ = 154"],
              ["त्रिज्या r = 14", "परीघ = 88 | क्षेत्रफळ = 616"],
              ["त्रिज्या r = 21", "परीघ = 132 | क्षेत्रफळ = 1386"],
              ["अर्धवर्तुळ (Semicircle)", "क्षेत्रफळ = (1/2)πr² | परिमिती = πr + 2r"]
            ],
            stepByStepExamples: [
              {
                word: "एका वर्तुळाचा परीघ 88 सेमी आहे, तर त्याचे क्षेत्रफळ किती?",
                reason: "ट्रिक: 7-44-154 चार्ट -> परीघ 88 हा 44 च्या दुप्पट आहे, म्हणून त्रिज्या r = 7×2 = 14 सेमी आणि क्षेत्रफळ = 154 × 2² = 154 × 4 -> अंतिम उत्तर: ६१६ चौ.सेमी."
              },
              {
                word: "एका सायकलच्या चाकाची त्रिज्या 35 सेमी आहे. 2.2 किमी अंतर कापताना त्या चाकाचे किती फेरे होतील?",
                reason: "पायरी १: परीघ = 2 × (22/7) × 35 = 220 सेमी = 2.2 मीटर -> पायरी २: एकूण अंतर = 2.2 किमी = 2200 मीटर -> पायरी ३: फेरे = 2200 / 2.2 -> अंतिम उत्तर: १००० फेरे."
              }
            ],
            traps: ["अर्धवर्तुळाची परिमिती = πr + 2r (फक्त πr नव्हे!)"]
          }
        ]
      },
      {
        id: "ghanfal_3d",
        title: "४. 3D घनफळ व पृष्ठफळ (घन, इष्टिकाचिती, वृत्तचिती, शंकू, गोल)",
        color: "#7C3AED",
        icon: "3D",
        svgIcon: "shield",
        nodes: [
          {
            title: "सर्व 3D आकृत्यांची घनफळ व पृष्ठफळ सूत्रे + वितळवण्याची गणिते",
            badge: "१००% PYQ",
            summary: "एखाद्या मोठ्या धातूच्या गोळ्याला किंवा घनाला वितळवून लहान गोळे/घन बनवले असता त्यांचे एकूण 'घनफळ (Volume)' नेहमी समान राहते!",
            trick: "लहान आकृत्यांची संख्या = मोठ्या आकृतीचे घनफळ / एका लहान आकृतीचे घनफळ. खोलीत बसणाऱ्या सर्वात लांब काठीची लांबी = इष्टिकाचितीचा कर्ण = √(l² + b² + h²)!",
            smartHint: "वृत्तचिती (Cylinder) चे घनफळ = πr²h; आणि शंकू (Cone) चे घनफळ त्याच्या बरोबर एक-तृतीयांश = (1/3)πr²h असते!",
            weakSpotAlert: "खोलीच्या ४ भिंतींचे क्षेत्रफळ विचारल्यास 2(lb+bh+hl) वापरू नका! ४ भिंतींचे क्षेत्रफळ = 2 × (लांबी + रुंदी) × उंची = 2(l + b)h असते!",
            rows: [
              ["घन (Cube)", "घनफळ = a³ | एकूण पृष्ठफळ = 6a² | कर्ण = a√3"],
              ["इष्टिकाचिती (Cuboid)", "घनफळ = l×b×h | एकूण पृष्ठफळ = 2(lb+bh+hl) | ४ भिंती = 2(l+b)h"],
              ["वृत्तचिती (Cylinder)", "घनफळ = πr²h | वक्रपृष्ठफळ = 2πrh | एकूण = 2πr(h+r)"],
              ["शंकू (Cone)", "घनफळ = (1/3)πr²h | वक्रपृष्ठफळ = πrl (येथे l = √(r²+h²))"],
              ["गोल (Sphere)", "घनफळ = (4/3)πr³ | पृष्ठफळ = 4πr²"]
            ],
            stepByStepExamples: [
              {
                word: "एका घनाची बाजू 5 सेमी आहे, तर त्याचे घनफळ व एकूण पृष्ठफळ काढा.",
                reason: "पायरी १: घनफळ = a³ = 5³ = 125 घ.सेमी -> पायरी २: एकूण पृष्ठफळ = 6a² = 6 × 25 = 150 चौ.सेमी -> अंतिम उत्तर: घनफळ = १२५ घ.सेमी, पृष्ठफळ = १५० चौ.सेमी."
              },
              {
                word: "8 सेमी बाजूचा लोखंडी घन वितळवून 2 सेमी बाजूचे किती लहान घन तयार होतील?",
                reason: "सूत्र: संख्या = मोठ्याचे घनफळ / लहानाचे घनफळ -> पायरी १: (8 × 8 × 8) / (2 × 2 × 2) -> पायरी २: 4 × 4 × 4 -> अंतिम उत्तर: ६४ लहान घन."
              },
              {
                word: "एका वृत्तचितीची (सिलिंडर) त्रिज्या 7 सेमी व उंची 10 सेमी आहे, तर तिचे घनफळ किती?",
                reason: "सूत्र: πr²h -> पायरी १: (22/7) × 7 × 7 × 10 = 154 × 10 -> अंतिम उत्तर: १५४० घ.सेमी."
              },
              {
                word: "एका शंकूची त्रिज्या 7 सेमी व उंची 15 सेमी आहे, तर त्याचे घनफळ किती?",
                reason: "सूत्र: (1/3)πr²h -> पायरी १: (1/3) × (22/7) × 7 × 7 × 15 -> पायरी २: 154 × 5 -> अंतिम उत्तर: ७७० घ.सेमी."
              }
            ],
            traps: ["खोलीत बसणारी सर्वात लांब काठी = √(l² + b² + h²)", "१ घन मीटर = १००० लिटर पाणी!"]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "2D (क्षेत्रफळ/परिमिती) vs 3D (घनफळ/पृष्ठफळ)",
        leftTitle: "2D आकृत्या (सपाट)",
        rightTitle: "3D आकृत्या (त्रिमितीय)",
        rows: [
          ["एकके", "परिमिती = सेमी/मी | क्षेत्रफळ = चौ.सेमी", "पृष्ठफळ = चौ.सेमी | घनफळ = घ.सेमी (लिटर)"],
          ["आकार बदलल्यास", "तारेची लांबी (परिमिती) समान राहते", "धातू वितळवल्यास घनफळ समान राहते"]
        ],
        takeaway: "तार वाकवून दुसरी आकृती बनवली -> परिमिती समान! धातू वितळवून दुसरी आकृती बनवली -> घनफळ समान!"
      }
    ],
    quickCheck: [
      {
        q: "एका चौरसाचा कर्ण 12 सेमी आहे, तर त्याचे क्षेत्रफळ किती?",
        o: ["३६ चौ.सेमी", "७२ चौ.सेमी", "१४४ चौ.सेमी", "४८ चौ.सेमी"],
        a: 1,
        hint: "चौरसाचे क्षेत्रफळ = कर्ण² / 2.",
        e: "(12 × 12) / 2 = 144 / 2 = ७२ चौ.सेमी.",
        explanation: "सूत्र: कर्ण² / 2 = (12 × 12) / 2 = ७२ चौ.सेमी."
      },
      {
        q: "एका वर्तुळाची त्रिज्या 14 सेमी असल्यास त्याचे क्षेत्रफळ किती?",
        o: ["१५४ चौ.सेमी", "३०८ चौ.सेमी", "६१६ चौ.सेमी", "८८ चौ.सेमी"],
        a: 2,
        hint: "πr² = (22/7) × 14 × 14 (किंवा r दुप्पट -> 154 × 4).",
        e: "(22/7) × 14 × 14 = 22 × 28 = ६१६ चौ.सेमी.",
        explanation: "त्रिज्या 7 चा दुप्पट (14) असल्याने क्षेत्रफळ = 154 × 4 = ६१६ चौ.सेमी."
      },
      {
        q: "6 सेमी बाजूचा घन वितळवून 2 सेमी बाजूचे किती लहान घन बनतील?",
        o: ["९", "१८", "२७", "३६"],
        a: 2,
        hint: "संख्या = (6 × 6 × 6) / (2 × 2 × 2).",
        e: "3 × 3 × 3 = २७ लहान घन.",
        explanation: "मोठ्याचे घनफळ / लहानाचे घनफळ = 216 / 8 = २७."
      },
      {
        q: "एका समभुज चौकोनाचे दोन कर्ण 10 सेमी व 14 सेमी आहेत, तर त्याचे क्षेत्रफळ किती?",
        o: ["१४० चौ.सेमी", "७० चौ.सेमी", "४८ चौ.सेमी", "३५ चौ.सेमी"],
        a: 1,
        hint: "समभुज चौकोनाचे क्षेत्रफळ = (1/2) × कर्ण1 × कर्ण2.",
        e: "(1/2) × 10 × 14 = ७० चौ.सेमी.",
        explanation: "क्षेत्रफळ = (1/2) × 10 × 14 = 5 × 14 = ७० चौ.सेमी."
      },
      {
        q: "एका वृत्तचितीची त्रिज्या 7 सेमी व उंची 10 सेमी असेल, तर तिचे घनफळ किती?",
        o: ["४४० घ.सेमी", "७७० घ.सेमी", "१५४० घ.सेमी", "३०८० घ.सेमी"],
        a: 2,
        hint: "वृत्तचिती घनफळ = πr²h = (22/7) × 7 × 7 × 10.",
        e: "154 × 10 = १५४० घ.सेमी.",
        explanation: "πr²h = (22/7) × 7 × 7 × 10 = 154 × 10 = १५४० घ.सेमी."
      },
      {
        q: "65° मापाच्या कोनाचा पूरककोन किती अंशाचा असेल?",
        o: ["२५°", "१०५°", "११५°", "१२५°"],
        a: 2,
        hint: "पूरककोनांची बेरीज नेहमी 180° असते.",
        e: "180° - 65° = ११५°.",
        explanation: "पूरककोन = 180° - 65° = ११५°."
      },
      {
        q: "10 मी लांब, 8 मी रुंद व 6 मी उंच खोलीच्या चार भिंतींचे क्षेत्रफळ किती?",
        o: ["१०८ चौ.मी", "२१६ चौ.मी", "४८० चौ.मी", "३७६ चौ.मी"],
        a: 1,
        hint: "चार भिंतींचे क्षेत्रफळ = 2 × (लांबी + रुंदी) × उंची.",
        e: "2 × (10 + 8) × 6 = 2 × 18 × 6 = २१६ चौ.मी.",
        explanation: "सूत्र: 2(l + b)h = 2 × (10 + 8) × 6 = 36 × 6 = २१६ चौ.मी."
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
      txt.append(h("strong", "", "५ सेकंदांत उत्तर काढण्याची जादुई ट्रिक: "), document.createTextNode(n.smartHint || n.trick));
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
    if (!document.getElementById("pbm-style-math")) {
      const s = document.createElement("style");
      s.id = "pbm-style-math";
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
