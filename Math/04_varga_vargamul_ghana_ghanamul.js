/* ============================================================
   04_varga_vargamul_ghana_ghanamul.js — पोलीस भरती | गणित | प्रकरण ४
   वर्ग, वर्गमूळ व घन, घनमूळ (SVG Mind-Map Master Reference)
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

  /* WHITE-THEME HIGH-CONTRAST SVG DIAGRAM */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 190" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="1" y="1" width="698" height="188" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="24" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">वर्ग, वर्गमूळ, घन, घनमूळ व घातांक — झटपट ट्रिक नकाशा</text>'
    + '<rect x="20" y="40" width="208" height="68" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.6"/>'
    + '<text x="124" y="60" text-anchor="middle" fill="#2563EB" font-size="12.5" font-weight="700">एकक स्थानी 5 वर्ग ट्रिक</text>'
    + '<text x="124" y="80" text-anchor="middle" fill="#1E293B" font-size="11.5">65² -> 6×7 = 42 | शेवटी 25</text>'
    + '<text x="124" y="97" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="700">उत्तर = 4225 (फक्त 2 सेकंद!)</text>'
    + '<rect x="246" y="40" width="208" height="68" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.6"/>'
    + '<text x="350" y="60" text-anchor="middle" fill="#0D9488" font-size="12.5" font-weight="700">पूर्ण वर्ग ओळखण्याची खूण</text>'
    + '<text x="350" y="80" text-anchor="middle" fill="#DC2626" font-size="11.5" font-weight="700">शेवटी 2, 3, 7, 8 किंवा विषम शून्ये</text>'
    + '<text x="350" y="97" text-anchor="middle" fill="#1E293B" font-size="11">कधीही पूर्ण वर्ग नसतात!</text>'
    + '<rect x="472" y="40" width="208" height="68" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.6"/>'
    + '<text x="576" y="60" text-anchor="middle" fill="#D97706" font-size="12.5" font-weight="700">घनमूळ शेवटचा अंक ट्रिक</text>'
    + '<text x="576" y="80" text-anchor="middle" fill="#1E293B" font-size="11.5">2 <-> 8  |  3 <-> 7</text>'
    + '<text x="576" y="97" text-anchor="middle" fill="#0F172A" font-size="11">बाकी सर्व अंक (0,1,4,5,6,9) तसेच!</text>'
    + '<rect x="20" y="122" width="660" height="54" rx="10" fill="#F5F3FF" stroke="#7C3AED" stroke-width="1.6"/>'
    + '<text x="350" y="142" text-anchor="middle" fill="#7C3AED" font-size="12.5" font-weight="700">घातांकाचे ४ सुवर्ण नियम (पाया समान असताना)</text>'
    + '<text x="350" y="162" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="700">aᵐ × aⁿ = aᵐ⁺ⁿ   |   aᵐ ÷ aⁿ = aᵐ⁻ⁿ   |   (aᵐ)ⁿ = aᵐⁿ   |   a⁰ = 1</text>'
    + '</svg>';

  const DATA = {
    id: "04_varga_vargamul_ghana_ghanamul",
    root: {
      title: "वर्ग, वर्गमूळ व घन, घनमूळ",
      weight: "२–३ गुण फिक्स",
      core: "१ ते ३० वर्ग व १ ते १५ घन तोंडपाठ असतील, तर गणिताचा वेग तिप्पट होतो! सोबतच शेवटच्या अंकाची वर्गमूळ-घनमूळ ट्रिक व घातांक नियम शिकल्यास वेळ निम्म्यावर येतो.",
      svgIcon: "book",
      diagramSvg: DIAGRAM_SVG
    },
    branches: [
      {
        id: "varga_chart",
        title: "१. वर्ग (१ ते ३० चार्ट व एकक स्थानी ५ ट्रिक)",
        color: "#2563EB",
        icon: "व",
        svgIcon: "layers",
        nodes: [
          {
            title: "१ ते ३० वर्ग पाठांतर चार्ट व झटपट वर्ग ट्रिक",
            badge: "१ ते ३० वर्ग",
            summary: "कोणत्याही संख्येचा स्वतःशी गुणाकार म्हणजे वर्ग (n²). पोलीस भरतीत १ ते ३० पर्यंतचे वर्ग थेट आणि भूमिती/चक्रवाढ व्याजात वारंवार लागतात.",
            trick: "एकक स्थानी 5 असलेल्या संख्येचा वर्ग: आधीच्या अंकाला त्याच्या पुढच्या अंकाने गुणा व शेवटी 25 लिहा! उदा. 85² = (8×9)25 = 7225.",
            smartHint: "कोणत्याही पूर्ण वर्ग संख्येच्या एकक स्थानी 2, 3, 7 किंवा 8 कधीच येत नाही! यावरून पर्याय २ सेकंदांत कट करता येतात.",
            weakSpotAlert: "दशांश वर्गात (उदा. 0.04²) दशांश स्थळे दुप्पट होतात: 2 स्थळांची 4 स्थळे -> 0.0016! विद्यार्थी 0.16 किंवा 0.016 लिहून चुकतात.",
            rows: [
              ["१ ते १० वर्ग", "1²=1, 2²=4, 3²=9, 4²=16, 5²=25, 6²=36, 7²=49, 8²=64, 9²=81, 10²=100"],
              ["११ ते २० वर्ग", "11²=121, 12²=144, 13²=169, 14²=196, 15²=225, 16²=256, 17²=289, 18²=324, 19²=361, 20²=400"],
              ["२१ ते ३० वर्ग", "21²=441, 22²=484, 23²=529, 24²=576, 25²=625, 26²=676, 27²=729, 28²=784, 29²=841, 30²=900"],
              ["एकक स्थानी ५ ट्रिक", "35²=1225 | 45²=2025 | 75²=5625 | 95²=9025 | 105²=11025"]
            ],
            stepByStepExamples: [
              {
                word: "75 चा वर्ग (75²) तोंडी काढा.",
                reason: "दिलेली माहिती: एकक स्थानी 5 आहे, दशक स्थानी 7 -> ट्रिक: 7 × पुढचा अंक (8) आणि शेवटी 25 -> पायरी १: 7 × 8 = 56 -> पायरी २: शेवटी 25 जोडा -> अंतिम उत्तर: ५६२५."
              },
              {
                word: "(0.07)² ची किंमत काढा.",
                reason: "पायरी १: 7² = 49 -> पायरी २: दशांश स्थळे दुप्पट करा (2 × 2 = 4 स्थळे) -> पायरी ३: 49 च्या डावीकडे 4 स्थळे -> अंतिम उत्तर: ०.००४९."
              },
              {
                word: "42² - 38² ची किंमत काढा.",
                reason: "सूत्र: a² - b² = (a + b)(a - b) -> पायरी १: (42 + 38) × (42 - 38) -> पायरी २: 80 × 4 -> अंतिम उत्तर: ३२०."
              }
            ],
            traps: ["दशांश वर्गात स्थळे दुप्पट होतात, आणि वर्गमूळात निम्मी होतात"]
          }
        ]
      },
      {
        id: "vargamul_trick",
        title: "२. वर्गमूळ काढण्याची ५ सेकंदांची ट्रिक",
        color: "#0D9488",
        icon: "√",
        svgIcon: "branch",
        nodes: [
          {
            title: "मोठ्या संख्येचे वर्गमूळ (उजवीकडून २ अंकांचा गट)",
            badge: "फास्ट ट्रिक",
            summary: "उजवीकडून शेवटच्या २ अंकांचा गट करा. शेवटच्या अंकावरून उत्तराचा एकक अंक ठरवा आणि उरलेल्या डाव्या संख्येआधीच्या वर्गावरून दशक अंक ठरवा.",
            trick: "शेवटचा अंक 1 -> (1/9) | 4 -> (2/8) | 5 -> (5) | 6 -> (4/6) | 9 -> (3/7). दोन्ही पर्यायांतून अचूक निवडण्यासाठी दशक अंकाला त्याच्या पुढच्या अंकाने गुणा!",
            smartHint: "दशांश वर्गमूळात (√0.0064): आधी 64 चे वर्गमूळ 8 काढा; एकूण 4 दशांश स्थळांचे निम्मे = 2 स्थळे -> 0.08!",
            weakSpotAlert: "√0.9 चे उत्तर विद्यार्थी 0.3 लिहितात — महाचूक! 0.3² = 0.09 होते (2 दशांश स्थळे)! √0.09 = 0.3 असते, √0.9 ≈ 0.948 असते!",
            stepByStepExamples: [
              {
                word: "√2304 ची किंमत ५ सेकंदांत काढा.",
                reason: "पायरी १: उजवीकडून २ अंकांचा गट: 23 | 04 -> पायरी २: शेवटी 4 म्हणून एकक अंक 2 किंवा 8 -> पायरी ३: 23 च्या आधीचा वर्ग 16 (4²), म्हणून दशक अंक = 4 -> पायरी ४: 4 × 5 = 20; 23 > 20 म्हणून मोठा अंक 8 घ्या -> अंतिम उत्तर: ४८."
              },
              {
                word: "√0.0144 + √0.0025 = किती?",
                reason: "पायरी १: √0.0144 = 0.12 (4 स्थळांचे निम्मे 2) -> पायरी २: √0.0025 = 0.05 -> पायरी ३: 0.12 + 0.05 -> अंतिम उत्तर: ०.१७."
              },
              {
                word: "√(10 + √(25 + √(108 + √169))) सोडवा.",
                reason: "ट्रिक: सर्वात आतील वर्गमूळापासून बाहेर या -> पायरी १: √169 = 13 -> 108 + 13 = 121 -> √121 = 11 -> पायरी २: 25 + 11 = 36 -> √36 = 6 -> पायरी ३: 10 + 6 = 16 -> √16 -> अंतिम उत्तर: ४."
              }
            ],
            traps: ["√0.09 = 0.3 पण √0.9 ≠ 0.3 (दशांश स्थळे सम संख्येत असावीत!)"]
          }
        ]
      },
      {
        id: "ghana_ghanamul",
        title: "३. घन व घनमूळ (१ ते १५ घन चार्ट व ३-अंक ट्रिक)",
        color: "#D97706",
        icon: "घ",
        svgIcon: "compass",
        nodes: [
          {
            title: "१ ते १५ घन चार्ट व घनमूळ ३ सेकंदांत ओळखा",
            badge: "१ ते १५ घन",
            summary: "संख्येचा स्वतःशी ३ वेळा गुणाकार म्हणजे घन (n³). घनमूळ काढणे हे वर्गमूळापेक्षाही सोपे आहे कारण यात फक्त एकच अचूक एकक अंक येतो!",
            trick: "घनमूळासाठी उजवीकडून ३ अंकांचा गट सोडा. एकक अंकासाठी फक्त २ जोड्या उलट: 2 <-> 8 आणि 3 <-> 7! बाकी सर्व अंक (0, 1, 4, 5, 6, 9) जसेच्या तसे राहतात!",
            smartHint: "दशांश घनमूळात (∛0.000027): एकूण 6 दशांश स्थळांचे एक-तृतीयांश (6 ÷ 3 = 2 स्थळे) करा -> ∛27 = 3 -> म्हणून 0.03!",
            weakSpotAlert: "ऋण संख्येचा घन नेहमी ऋण (-) असतो! उदा. (-4)³ = -64 आणि ∛(-64) = -4. पण (-4)² = +16 (धन) असते!",
            rows: [
              ["१ ते ५ घन", "1³=1, 2³=8, 3³=27, 4³=64, 5³=125"],
              ["६ ते १० घन", "6³=216, 7³=343, 8³=512, 9³=729, 10³=1000"],
              ["११ ते १५ घन", "11³=1331, 12³=1728, 13³=2197, 14³=2744, 15³=3375"]
            ],
            stepByStepExamples: [
              {
                word: "∛17576 चे घनमूळ ३ सेकंदांत काढा.",
                reason: "पायरी १: उजवीकडून ३ अंक वेगळे करा: 17 | 576 -> पायरी २: शेवटी 6 म्हणून एकक अंक = 6 (बदल नाही) -> पायरी ३: 17 च्या आधीचा घन 8 (2³), म्हणून दशक अंक = 2 -> अंतिम उत्तर: २६."
              },
              {
                word: "∛50653 चे घनमूळ काढा.",
                reason: "पायरी १: गट पाडा: 50 | 653 -> पायरी २: शेवटी 3 म्हणून (3 <-> 7) एकक अंक = 7 -> पायरी ३: 50 च्या आधीचा घन 27 (3³), म्हणून दशक अंक = 3 -> अंतिम उत्तर: ३७."
              },
              {
                word: "∛0.000216 ची किंमत किती?",
                reason: "पायरी १: ∛216 = 6 -> पायरी २: एकूण 6 दशांश स्थळे ÷ 3 = 2 दशांश स्थळे -> अंतिम उत्तर: ०.०६."
              }
            ],
            traps: ["घनमूळात फक्त 2<->8 आणि 3<->7 बदलतात; बाकी सर्व अंक तेच राहतात"]
          }
        ]
      },
      {
        id: "ghatank_niyam",
        title: "४. घातांकाचे नियम व करणी (Indices & Surds)",
        color: "#7C3AED",
        icon: "घा",
        svgIcon: "shield",
        nodes: [
          {
            title: "घातांकाचे सर्व नियम व पोलीस भरती PYQ प्रकार",
            badge: "घातांक नियम",
            summary: "समान पाया असलेल्या संख्यांचा गुणाकार करताना घातांकांची बेरीज होते आणि भागाकार करताना घातांकांची वजाबाकी होते.",
            trick: "कोणत्याही संख्येचा ० वा घात = नेहमी १ (उदा. 999⁰ = 1). ऋण घात धन करण्यासाठी संख्या उलट करा: a⁻ⁿ = 1/aⁿ.",
            smartHint: "समीकरणात पाया समान करा (उदा. 8 = 2³, 27 = 3³, 16 = 2⁴) -> पाया समान झाला की घातांक बरोबर (=) माना!",
            weakSpotAlert: "(2³)² आणि 2^(3²) यांत फरक आहे! कंस असल्यास गुणाकार होतो: (2³)² = 2⁶ = 64. कंस नसल्यास वरून खाली घात घ्या: 2^(3²) = 2⁹ = 512!",
            rows: [
              ["गुणाकार नियम", "aᵐ × aⁿ = aᵐ⁺ⁿ (उदा. 2³ × 2⁴ = 2⁷)"],
              ["भागाकार नियम", "aᵐ ÷ aⁿ = aᵐ⁻ⁿ (उदा. 5⁶ ÷ 5² = 5⁴)"],
              ["घाताचा घात", "(aᵐ)ⁿ = aᵐ×ⁿ (उदा. (3²)⁴ = 3⁸)"],
              ["शून्य घात", "a⁰ = 1 (येथे a ≠ 0)"],
              ["ऋण घात", "a⁻ᵐ = 1 / aᵐ (उदा. 2⁻³ = 1/8)"]
            ],
            stepByStepExamples: [
              {
                word: "जर 2ˣ = 32 असेल, तर x ची किंमत किती?",
                reason: "पायरी १: 32 ला 2 च्या घातात लिहा -> 32 = 2⁵ -> पायरी २: 2ˣ = 2⁵ -> पाया समान म्हणून घातांक समान -> अंतिम उत्तर: x = ५."
              },
              {
                word: "(5⁰ + 7⁰) × 3² ची किंमत काढा.",
                reason: "पायरी १: 5⁰ = 1 आणि 7⁰ = 1 -> पायरी २: (1 + 1) × 9 = 2 × 9 -> अंतिम उत्तर: १८."
              },
              {
                word: "256^(3/4) ची किंमत किती?",
                reason: "पायरी १: 256 = 4⁴ -> पायरी २: (4⁴)^(3/4) -> 4 व 4 कट झाले = 4³ -> पायरी ३: 4³ = 64 -> अंतिम उत्तर: ६४."
              }
            ],
            traps: ["कोणत्याही शून्येतर संख्येचा ० वा घात नेहमी १ असतो (० नव्हे!)"]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "दशांश वर्गमूळ vs दशांश घनमूळ (स्थळांचा हिशेब)",
        leftTitle: "वर्गमूळ (√)",
        rightTitle: "घनमूळ (∛)",
        rows: [
          ["दशांश स्थळे", "दिलेल्या स्थळांचे निम्मे (÷ 2)", "दिलेल्या स्थळांचे एक-तृतीयांश (÷ 3)"],
          ["उदाहरण १", "√0.0064 -> 4÷2 = 2 स्थळे -> 0.08", "∛0.000064 -> 6÷3 = 2 स्थळे -> 0.04"],
          ["ऋण संख्या", "वास्तव वर्गमूळ निघत नाही", "ऋण संख्येचे घनमूळ ऋणच येते (∛-27 = -3)"]
        ],
        takeaway: "वर्गमूळात दशांश स्थळे निम्मी (÷2) करा, घनमूळात एक-तृतीयांश (÷3) करा!"
      }
    ],
    quickCheck: [
      {
        q: "85 चा वर्ग (85²) किती?",
        o: ["६४२५", "७२२५", "८१२५", "७०२५"],
        a: 1,
        hint: "एकक स्थानी 5 ची ट्रिक: 8 × पुढचा अंक (9) आणि शेवटी 25.",
        e: "8 × 9 = 72 आणि शेवटी 25 -> ७२२५.",
        explanation: "एकक स्थानी 5 असल्याने: (8 × 9) = 72 आणि 5² = 25 -> ७२२५."
      },
      {
        q: "√0.0225 ची अचूक किंमत किती?",
        o: ["१.५", "०.१५", "०.०१५", "०.२५"],
        a: 1,
        hint: "225 चे वर्गमूळ 15 आणि 4 दशांश स्थळांचे निम्मे = 2 स्थळे.",
        e: "√225 = 15; 4 स्थळांचे निम्मे 2 स्थळे -> ०.१५.",
        explanation: "√225 = 15. चार दशांश स्थळांचे निम्मे दोन स्थळे घेतल्यास ०.१५ मिळते."
      },
      {
        q: "∛13824 चे घनमूळ किती?",
        o: ["२२", "२४", "२६", "२८"],
        a: 1,
        hint: "उजवीकडून ३ अंक (824) बाजूला करा: शेवटी 4 म्हणून एकक अंक 4; 13 च्या आधीचा घन 8 (2³).",
        e: "13 | 824 -> एकक अंक 4, दशक अंक 2 -> २४.",
        explanation: "शेवटी 4 म्हणून एकक अंक 4; 13 च्या आधीचा घन 8 = 2³, म्हणून दशक अंक 2 -> २४."
      },
      {
        q: "खालीलपैकी कोणती संख्या पूर्ण वर्ग संख्या असू शकत नाही?",
        o: ["७८४", "१०२४", "२३४७", "२९१६"],
        a: 2,
        hint: "पूर्ण वर्ग संख्येच्या शेवटी 2, 3, 7, 8 कधीच येत नाहीत.",
        e: "२३४७ च्या एकक स्थानी ७ आहे, म्हणून ती कधीही पूर्ण वर्ग असू शकत नाही.",
        explanation: "कोणत्याही पूर्ण वर्ग संख्येच्या एकक स्थानी 2, 3, 7 किंवा 8 कधीच येत नाही; 2347 च्या शेवटी 7 आहे."
      },
      {
        q: "(4⁰ + 9⁰ + 15⁰) ची किंमत किती?",
        o: ["०", "१", "३", "२८"],
        a: 2,
        hint: "कोणत्याही संख्येचा ० वा घात = १ असतो.",
        e: "1 + 1 + 1 = ३.",
        explanation: "a⁰ = 1 या नियमानुसार 4⁰ = 1, 9⁰ = 1, 15⁰ = 1 -> 1 + 1 + 1 = ३."
      },
      {
        q: "√(30 + √(31 + √25)) ची किंमत काढा.",
        o: ["५", "६", "७", "८"],
        a: 1,
        hint: "आतून बाहेर सोडवा: √25 = 5 -> 31 + 5 = 36 -> √36 = 6.",
        e: "√25 = 5; 31+5 = 36 -> √36 = 6; 30+6 = 36 -> √36 = ६.",
        explanation: "पायरी १: √25 = 5. पायरी २: √(31+5) = √36 = 6. पायरी ३: √(30+6) = √36 = ६."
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
