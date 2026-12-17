/* ============================================================
   02_lasavi_masavi.js — पोलीस भरती | गणित | प्रकरण २
   लसावि व मसावि (LCM & HCF — SVG Mind-Map Master Reference)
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
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 195" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="1" y="1" width="698" height="193" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="25" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">लसावि (LCM) व मसावि (HCF) — संपूर्ण सूत्र नकाशा</text>'
    + '<rect x="20" y="40" width="320" height="72" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.6"/>'
    + '<text x="180" y="61" text-anchor="middle" fill="#2563EB" font-size="13" font-weight="700">लसावि (LCM) = लहानात लहान विभाज्य</text>'
    + '<text x="180" y="81" text-anchor="middle" fill="#1E293B" font-size="11.5">कीवर्ड: लहानात लहान, एकत्र घंटा, सिग्नल दिवे</text>'
    + '<text x="180" y="99" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="700">अपूर्णांक लसावि = अंशांचा लसावि / छेदांचा मसावि</text>'
    + '<rect x="360" y="40" width="320" height="72" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.6"/>'
    + '<text x="520" y="61" text-anchor="middle" fill="#0D9488" font-size="13" font-weight="700">मसावि (HCF) = मोठ्यात मोठा विभाजक</text>'
    + '<text x="520" y="81" text-anchor="middle" fill="#1E293B" font-size="11.5">कीवर्ड: मोठ्यात मोठा, कमाल माप, समान गट</text>'
    + '<text x="520" y="99" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="700">अपूर्णांक मसावि = अंशांचा मसावि / छेदांचा लसावि</text>'
    + '<rect x="90" y="126" width="520" height="54" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.8"/>'
    + '<text x="350" y="148" text-anchor="middle" fill="#B45309" font-size="13" font-weight="700">महा-सूत्र: पहिली संख्या × दुसरी संख्या = लसावि × मसावि</text>'
    + '<text x="350" y="168" text-anchor="middle" fill="#1E293B" font-size="11.5">लसावि = मसावि × असामाईक अवयवांचा गुणाकार | सहमूळ संख्या: मसावि = 1, लसावि = गुणाकार</text>'
    + '</svg>';

  const DATA = {
    id: "02_lasavi_masavi",
    root: {
      title: "लसावि व मसावि (LCM & HCF)",
      weight: "२–३ गुण फिक्स",
      core: "लसावि व मसावि हे पोलीस भरतीतील सर्वात स्कोरिंग प्रकरण आहे. फक्त कीवर्ड ओळखा ('लहानात लहान' = लसावि, 'मोठ्यात मोठा' = मसावि) आणि महा-सूत्र लावा!",
      svgIcon: "book",
      diagramSvg: DIAGRAM_SVG
    },
    branches: [
      {
        id: "mool_avayav",
        title: "१. मूळ अवयव व भागाकार पद्धत (बेसिक ते फास्ट)",
        color: "#2563EB",
        icon: "प",
        svgIcon: "layers",
        nodes: [
          {
            title: "लसावि व मसावि काढण्याची सर्वात सोपी पद्धत",
            badge: "बेसिक पाया",
            summary: "मसावि म्हणजे सर्व संख्यांना नि:शेष भाग जाणारा मोठ्यात मोठा सामाईक विभाजक. लसावि म्हणजे सर्व संख्यांच्या पाढ्यात येणारी लहानात लहान सामाईक संख्या.",
            trick: "लसाविसाठी सर्वात मोठ्या संख्येचा पाढा म्हणा — ज्या संख्येला इतर सर्वांनी भाग जाईल तोच लसावि! (उदा. 12, 15, 20 -> 20, 40, 60 -> 60 ला 12 व 15 ने भाग जातो = लसावि 60!).",
            smartHint: "दिलेल्या संख्यांपैकी एक संख्या दुसरीच्या पटीत असेल (उदा. 12 आणि 36), तर लहान संख्या (12) = मसावि आणि मोठी संख्या (36) = लसावि!",
            weakSpotAlert: "घातांक असलेल्या प्रश्नात (उदा. 2³×3² आणि 2²×3⁴): लसाविसाठी 'सर्वात मोठा घात' (2³×3⁴) घ्या आणि मसाविसाठी 'सर्वात लहान सामाईक घात' (2²×3²) घ्या. विद्यार्थी उलटे करतात!",
            rows: [
              ["मसावि (HCF)", "फक्त सामाईक अवयवांचा गुणाकार (किंवा सर्वात लहान घात)."],
              ["लसावि (LCM)", "सामाईक × असामाईक अवयव (किंवा सर्वात मोठा घात)."],
              ["सहमूळ संख्या (उदा. 7 व 9)", "मसावि = 1 | लसावि = 7 × 9 = 63."],
              ["क्रमवार सम संख्या (उदा. 14 व 16)", "मसावि = नेहमी 2 | लसावि = (14 × 16) / 2 = 112."]
            ],
            stepByStepExamples: [
              {
                word: "24, 36 आणि 48 यांचा मसावि व लसावि काढा.",
                reason: "दिलेली माहिती: 24, 36, 48 -> पायरी १ (मसावि): तिन्हीला 12 ने भाग जातो (2, 3, 4 मध्ये सामाईक काही नाही), म्हणून मसावि = 12 -> पायरी २ (लसावि): 48 चा पाढा -> 48, 96, 144 (144 ला 24 व 36 ने भाग जातो) -> अंतिम उत्तर: मसावि = १२, लसावि = १४४."
              },
              {
                word: "2³ × 3² × 5 आणि 2² × 3³ × 7 यांचा मसावि व लसावि किती?",
                reason: "पायरी १ (मसावि = सामाईक लहान घात): 2² × 3² = 4 × 9 = 36 -> पायरी २ (लसावि = सर्व अवयवांचा मोठा घात): 2³ × 3³ × 5 × 7 = 8 × 27 × 35 = 7560 -> अंतिम उत्तर: मसावि = ३६, लसावि = ७५६०."
              },
              {
                word: "15 आणि 16 यांचा लसावि किती?",
                reason: "दिलेली माहिती: 15 व 16 क्रमवार (सहमूळ) संख्या आहेत -> ट्रिक: सहमूळ संख्यांचा लसावि = गुणाकार -> पायरी १: 15 × 16 -> अंतिम उत्तर: २४०."
              }
            ],
            traps: ["लसावि नेहमी मसाविच्या पटीत (विभाज्य) असतो"]
          }
        ]
      },
      {
        id: "maha_sutra",
        title: "२. महा-सूत्र (दोन संख्या, लसावि व मसावि संबंध)",
        color: "#0D9488",
        icon: "सू",
        svgIcon: "branch",
        nodes: [
          {
            title: "पहिली संख्या × दुसरी संख्या = लसावि × मसावि",
            badge: "१००% PYQ",
            summary: "दोन संख्या, त्यांचा लसावि आणि मसावि या ४ पैकी कोणतेही ३ घटक दिले असतील तर चौथा घटक या एकाच सूत्राने ५ सेकंदांत निघतो.",
            trick: "दुसरी संख्या = (लसावि × मसावि) / पहिली संख्या. तसेच, असामाईक अवयवांचा गुणाकार = लसावि / मसावि.",
            smartHint: "दोन संख्यांचे गुणोत्तर a : b आणि मसावि H दिला असेल, तर त्या संख्या = H×a आणि H×b, आणि लसावि = H × a × b!",
            weakSpotAlert: "हे सूत्र फक्त २ संख्यांसाठीच लागू होते! ३ संख्यांसाठी (a×b×c = लसावि×मसावि) कधीही वापरू नका — ते चुकीचे ठरते!",
            stepByStepExamples: [
              {
                word: "दोन संख्यांचा मसावि 12 व लसावि 144 आहे. त्यापैकी एक संख्या 36 असल्यास दुसरी संख्या कोणती?",
                reason: "दिलेली माहिती: मसावि = 12, लसावि = 144, पहिली संख्या = 36 -> सूत्र: दुसरी संख्या = (लसावि × मसावि) / पहिली संख्या -> पायरी १: (144 × 12) / 36 -> पायरी २: 144 / 3 = 48 -> अंतिम उत्तर: ४८."
              },
              {
                word: "दोन संख्यांचे गुणोत्तर 3 : 4 असून त्यांचा मसावि 7 आहे, तर त्यांचा लसावि किती?",
                reason: "दिलेली माहिती: गुणोत्तर 3:4, मसावि = 7 -> ट्रिक: लसावि = मसावि × a × b -> पायरी १: 7 × 3 × 4 -> अंतिम उत्तर: ८४."
              },
              {
                word: "दोन संख्यांचा मसावि 6 व लसावि 72 आहे. त्या दोन संख्या कोणत्या असू शकतात?",
                reason: "पायरी १: असामाईक अवयवांचा गुणाकार = लसावि / मसावि = 72 / 6 = 12 -> पायरी २: 12 चे सहमूळ अवयव = (3, 4) -> पायरी ३: संख्या = 6×3 = 18 व 6×4 = 24 -> अंतिम उत्तर: १८ आणि २४."
              }
            ],
            traps: ["असामाईक अवयवांच्या जोड्या नेहमी सहमूळच घ्या (उदा. 12 = 3×4, 2×6 घेऊ नका!)"]
          }
        ]
      },
      {
        id: "apurnank_lcm_hcf",
        title: "३. अपूर्णांक व दशांश संख्यांचा लसावि-मसावि",
        color: "#D97706",
        icon: "अ",
        svgIcon: "compass",
        nodes: [
          {
            title: "अपूर्णांकांचा लसावि व मसावि काढण्याचे अचूक सूत्र",
            badge: "फॉर्म्युला ट्रिक",
            summary: "जे काढायचे आहे ते अंशांचे काढा आणि त्याच्या उलट छेदांचे काढा!",
            trick: "अपूर्णांकांचा लसावि = (अंशांचा लसावि) / (छेदांचा मसावि) | अपूर्णांकांचा मसावि = (अंशांचा मसावि) / (छेदांचा लसावि).",
            smartHint: "दशांश संख्यांचा (उदा. 0.4, 0.08, 1.2) लसावि-मसावि काढताना आधी सर्व संख्यांतील दशांश स्थळे समान करा (0.40, 0.08, 1.20 -> 40, 8, 120), नंतर उत्तराला परत दशांश द्या!",
            weakSpotAlert: "दशांश स्थळे समान न करता थेट 4, 8, 12 चा लसावि काढल्यास उत्तर १००% चुकते! उदा. 0.4 व 0.08 यांना 0.40 व 0.08 करा -> मसावि = 0.08 (0.4 नाही!).",
            stepByStepExamples: [
              {
                word: "2/3, 4/9 आणि 8/15 यांचा लसावि काढा.",
                reason: "सूत्र: अंशांचा लसावि / छेदांचा मसावि -> पायरी १: (2, 4, 8) चा लसावि = 8 -> पायरी २: (3, 9, 15) चा मसावि = 3 -> अंतिम उत्तर: ८/३."
              },
              {
                word: "3/4, 6/7 आणि 9/14 यांचा मसावि काढा.",
                reason: "सूत्र: अंशांचा मसावि / छेदांचा लसावि -> पायरी १: (3, 6, 9) चा मसावि = 3 -> पायरी २: (4, 7, 14) चा लसावि = 28 -> अंतिम उत्तर: ३/२८."
              },
              {
                word: "0.6, 0.12 आणि 1.8 यांचा मसावि किती?",
                reason: "पायरी १: दशांश स्थळे समान करा -> 0.60, 0.12, 1.80 -> पायरी २: पूर्णांक 60, 12, 180 यांचा मसावि = 12 -> पायरी ३: २ घरे डावीकडे दशांश द्या -> अंतिम उत्तर: ०.१२."
              }
            ],
            traps: ["अपूर्णांक आधी संक्षिप्त (लहान) रूपात आणूनच सूत्र लावा"]
          }
        ]
      },
      {
        id: "shabdik_udaharane",
        title: "४. शाब्दिक उदाहरणे (घंटा, दिवे व बाकी उरणारी गणिते)",
        color: "#DC2626",
        icon: "शा",
        svgIcon: "shield",
        nodes: [
          {
            title: "घंटा/सिग्नल एकत्र वाजणे आणि समान बाकी उरणे",
            badge: "सुपर PYQ",
            summary: "घंटा पुन्हा एकत्र कधी वाजतील, धावपटू पुन्हा एकत्र कधी भेटतील किंवा 'कोणत्या संख्येला भागल्यास बाकी उरेल' ही पोलीस भरतीतील सर्वाधिक विचारलेली शाब्दिक गणिते आहेत.",
            trick: "१) घंटा/सिग्नल एकत्र = लसावि काढा. २) 'ने भागल्यास प्रत्येक वेळी बाकी r उरते' = (लसावि + r). ३) 'ला भागल्यास बाकी r उरते' = (प्रत्येक संख्येतून r वजा करून मसावि काढा).",
            smartHint: "'तासात एकूण किती वेळा एकत्र वाजतील?' या प्रश्नात (एकूण वेळ / लसावि) + १ (सुरुवातीची वेळ) नेहमी मिळवा!",
            weakSpotAlert: "सुरुवातीला सर्व घंटा एकत्र वाजल्या असतील, तर '१ तासात एकूण किती वेळा एकत्र वाजतील?' मध्ये विद्यार्थी +१ करायला विसरतात आणि १ मार्क गमावतात!",
            stepByStepExamples: [
              {
                word: "३ घंटा अनुक्रमे 4, 6 व 8 सेकंदांनी वाजतात. सकाळी 8 वाजता त्या एकत्र वाजल्या, तर पुन्हा एकत्र कधी वाजतील?",
                reason: "दिलेली माहिती: अंतर = 4, 6, 8 सेकंद -> ट्रिक: लसावि काढा -> पायरी १: (4, 6, 8) चा लसावि = 24 सेकंद -> पायरी २: 8 वाजून 24 सेकंदांनी -> अंतिम उत्तर: ८ वा. ० मि. २४ सेकंदांनी."
              },
              {
                word: "अशी लहानात लहान संख्या कोणती जिला 12, 15 व 20 ने भागल्यास प्रत्येक वेळी बाकी 5 उरते?",
                reason: "दिलेली माहिती: भाजक = 12, 15, 20; बाकी = 5 -> सूत्र: लसावि + बाकी -> पायरी १: (12, 15, 20) चा लसावि = 60 -> पायरी २: 60 + 5 -> अंतिम उत्तर: ६५."
              },
              {
                word: "अशी मोठ्यात मोठी संख्या कोणती जिने 38 आणि 53 ला भागल्यास प्रत्येक वेळी बाकी 3 उरते?",
                reason: "दिलेली माहिती: संख्या 38 व 53, बाकी = 3 -> ट्रिक: आधी बाकी वजा करा, मग मसावि काढा -> पायरी १: 38 - 3 = 35 आणि 53 - 3 = 50 -> पायरी २: (35, 50) चा मसावि = 5 -> अंतिम उत्तर: ५."
              }
            ],
            traps: ["'ने भागल्यास' = लसावि + बाकी | 'ला भागल्यास' = (संख्या - बाकी) चा मसावि"]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "लसावि कधी काढायचा vs मसावि कधी काढायचा?",
        leftTitle: "लसावि (LCM) काढा",
        rightTitle: "मसावि (HCF) काढा",
        rows: [
          ["कीवर्ड्स", "लहानात लहान, किमान, पुन्हा एकत्र कधी?", "मोठ्यात मोठी, कमाल माप, जास्तीत जास्त"],
          ["बाकी प्रश्न", "या संख्यांनी भागल्यास बाकी r उरते -> (लसावि + r)", "या संख्यांना भागल्यास बाकी r उरते -> (संख्या - r) चा मसावि"],
          ["उदाहरण", "घंटा/सिग्नल एकत्र वाजणे, धावपटू एकत्र भेटणे", "दोन डब्यांतील दूध मोजणारे कमाल माप, समान रांगा"]
        ],
        takeaway: "लहान संख्या शोधायची किंवा एकत्र वेळ काढायची = लसावि; मोठे माप किंवा समान वाटप काढायचे = मसावि!"
      }
    ],
    quickCheck: [
      {
        q: "दोन संख्यांचा मसावि 15 व लसावि 180 आहे. त्यापैकी एक संख्या 45 असल्यास दुसरी संख्या कोणती?",
        o: ["५०", "६०", "७५", "९०"],
        a: 1,
        hint: "दुसरी संख्या = (लसावि × मसावि) / पहिली संख्या हे सूत्र वापरा.",
        e: "(180 × 15) / 45 = 180 / 3 = ६०.",
        explanation: "दुसरी संख्या = (180 × 15) / 45 = 4 × 15 = ६०."
      },
      {
        q: "3/5, 6/7 आणि 9/10 यांचा लसावि किती?",
        o: ["१८", "१८/५", "३/७०", "९/५"],
        a: 0,
        hint: "अपूर्णांकांचा लसावि = अंशांचा लसावि / छेदांचा मसावि.",
        e: "(3, 6, 9) चा लसावि = 18 आणि (5, 7, 10) चा मसावि = 1 -> 18/1 = १८.",
        explanation: "अंश (3, 6, 9) लसावि = 18; छेद (5, 7, 10) मसावि = 1. उत्तर = 18/1 = १८."
      },
      {
        q: "अशी लहानात लहान संख्या कोणती जिला 8, 12 व 16 ने भागल्यास प्रत्येक वेळी बाकी 3 उरते?",
        o: ["४५", "४८", "५१", "५५"],
        a: 2,
        hint: "आधी 8, 12, 16 चा लसावि काढा आणि त्यात बाकी 3 मिळवा.",
        e: "(8, 12, 16) चा लसावि = 48. उत्तर = 48 + 3 = ५१.",
        explanation: "8, 12, 16 चा लसावि = 48. प्रत्येक वेळी बाकी 3 उरण्यासाठी 48 + 3 = ५१."
      },
      {
        q: "दोन क्रमवार सम संख्यांचा मसावि नेहमी किती असतो?",
        o: ["१", "२", "४", "सांगता येत नाही"],
        a: 1,
        hint: "उदाहरण घ्या: 10 आणि 12 किंवा 18 आणि 20 यांचा मसावि किती येतो?",
        e: "कोणत्याही दोन क्रमवार सम संख्यांचा मसावि नेहमी २ असतो.",
        explanation: "दोन क्रमवार सम संख्यांतील फरक २ असल्याने त्यांचा मसावि नेहमी २ असतो."
      },
      {
        q: "३ सिग्नल दिवे अनुक्रमे 10, 15 व 20 सेकंदांनी लागतात. ते एकत्र लागल्यानंतर किती मिनिटांनी पुन्हा एकत्र लागतील?",
        o: ["१ मिनिट", "२ मिनिटे", "३ मिनिटे", "६० मिनिटे"],
        a: 0,
        hint: "10, 15, 20 चा लसावि सेकंदांत काढा आणि त्याचे मिनिटांत रूपांतर करा.",
        e: "(10, 15, 20) चा लसावि = 60 सेकंद = १ मिनिट.",
        explanation: "10, 15 आणि 20 चा लसावि = 60 सेकंद. 60 सेकंद म्हणजे १ मिनिट."
      },
      {
        q: "दोन संख्यांचे गुणोत्तर 2 : 5 असून त्यांचा मसावि 9 आहे, तर त्यांचा लसावि किती?",
        o: ["४५", "६३", "९०", "१८०"],
        a: 2,
        hint: "लसावि = मसावि × गुणोत्तरातील संख्यांचा गुणाकार.",
        e: "लसावि = 9 × 2 × 5 = ९०.",
        explanation: "संख्या = 18 व 45. लसावि = मसावि × a × b = 9 × 2 × 5 = ९०."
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
