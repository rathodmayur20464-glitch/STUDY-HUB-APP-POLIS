/* ============================================================
   09_gunottar_praman.js — पोलीस भरती | गणित | प्रकरण ९
   गुणोत्तर व प्रमाण (Ratio & Proportion — SVG Mind-Map)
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

  /* WHITE-THEME HIGH-CONTRAST ULTA-N & PROPORTION SVG DIAGRAM */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 185" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="1" y="1" width="698" height="183" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="24" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">गुणोत्तर व प्रमाण — उलटा-N ट्रिक (A:B:C) आणि प्रमाणाचे सूत्र</text>'
    + '<rect x="20" y="38" width="220" height="130" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.6"/>'
    + '<text x="130" y="58" text-anchor="middle" fill="#2563EB" font-size="12.5" font-weight="700">उलटा-N ट्रिक (A : B : C)</text>'
    + '<text x="85" y="84" text-anchor="middle" fill="#0F172A" font-size="13" font-weight="700">A = 2</text>'
    + '<text x="175" y="84" text-anchor="middle" fill="#0F172A" font-size="13" font-weight="700">B = 3</text>'
    + '<text x="85" y="124" text-anchor="middle" fill="#0F172A" font-size="13" font-weight="700">B = 4</text>'
    + '<text x="175" y="124" text-anchor="middle" fill="#0F172A" font-size="13" font-weight="700">C = 5</text>'
    + '<path d="M85 90 L85 110 M85 110 L175 90 M175 90 L175 110" stroke="#DC2626" stroke-width="2"/>'
    + '<text x="130" y="152" text-anchor="middle" fill="#1E3A8A" font-size="12" font-weight="700">2×4 : 4×3 : 3×5 = 8 : 12 : 15</text>'
    + '<rect x="255" y="38" width="205" height="130" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.6"/>'
    + '<text x="357" y="58" text-anchor="middle" fill="#0D9488" font-size="12.5" font-weight="700">प्रमाणाची ३ मुख्य सूत्रे</text>'
    + '<text x="357" y="84" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="700">मध्यम प्रमाण = √(a × b)</text>'
    + '<text x="357" y="110" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="700">तृतीय प्रमाण = b² / a</text>'
    + '<text x="357" y="136" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="700">चतुर्थ प्रमाण = (b × c) / a</text>'
    + '<text x="357" y="158" text-anchor="middle" fill="#475569" font-size="10.5">अंत्यपद गुणाकार = मध्यपद गुणाकार</text>'
    + '<rect x="475" y="38" width="205" height="130" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.6"/>'
    + '<text x="577" y="58" text-anchor="middle" fill="#D97706" font-size="12.5" font-weight="700">मिश्रण व नाणी ट्रिक</text>'
    + '<text x="577" y="84" text-anchor="middle" fill="#0F172A" font-size="11.5">जे बदलले नाही ते गुणोत्तर</text>'
    + '<text x="577" y="102" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="700">नेहमी समान (Equal) करा!</text>'
    + '<text x="577" y="130" text-anchor="middle" fill="#1E293B" font-size="11">नाण्यांचे मूल्य = संख्या × किंमत</text>'
    + '<text x="577" y="152" text-anchor="middle" fill="#B45309" font-size="11" font-weight="700">सर्व रक्कम पैशांत किंवा रुपयांत!</text>'
    + '</svg>';

  const DATA = {
    id: "09_gunottar_praman",
    root: {
      title: "गुणोत्तर व प्रमाण (Ratio & Proportion)",
      weight: "२ गुण फिक्स",
      core: "उलटा-N ट्रिकने A:B:C ५ सेकंदांत काढा, मध्यम-तृतीय-चतुर्थ प्रमाणाची सूत्रे पाठ करा आणि दूध-पाणी मिश्रण व नाण्यांची गणिते एकाच युनिट पद्धतीने सोडवा!",
      svgIcon: "book",
      diagramSvg: DIAGRAM_SVG
    },
    branches: [
      {
        id: "ulta_n_ratio",
        title: "१. गुणोत्तर व उलटा-N ट्रिक (A:B:C काढणे)",
        color: "#2563EB",
        icon: "N",
        svgIcon: "layers",
        nodes: [
          {
            title: "समान एकक नियम व A:B आणि B:C वरून A:B:C",
            badge: "१००% IMP",
            summary: "दोन समान एककांच्या राशींची तुलना म्हणजे गुणोत्तर (a : b). गुणोत्तराला कोणतेही एकक नसते.",
            trick: "A:B = 2:3 आणि B:C = 4:5 -> 'शेजारी प्लॉट भरा' किंवा 'उलटा-N': A = 2×4 = 8, B = 4×3 = 12, C = 3×5 = 15 -> 8 : 12 : 15!",
            smartHint: "जर 2A = 3B = 4C दिले असेल, तर A:B:C काढण्यासाठी 'लपवा ट्रिक' वापरा: A साठी A ला लपवा (3×4=12), B साठी B ला लपवा (2×4=8), C साठी C ला लपवा (2×3=6) -> 12:8:6 = 6:4:3!",
            weakSpotAlert: "वेगवेगळी एकके (उदा. 50 पैसे आणि 2 रुपये किंवा 500 ग्रॅम आणि 2 किग्रॅ) असल्यास आधी एकके समान करा (50 पैसे : 200 पैसे = 1 : 4). थेट 50 : 2 करू नका!",
            stepByStepExamples: [
              {
                word: "जर A : B = 3 : 4 आणि B : C = 5 : 6 असेल, तर A : B : C आणि A : C किती?",
                reason: "ट्रिक: उलटा-N -> पायरी १: A = 3×5 = 15, B = 4×5 = 20, C = 4×6 = 24 -> पायरी २: A:B:C = 15:20:24 -> पायरी ३: A:C = 15:24 = 5:8 -> अंतिम उत्तर: 15:20:24 आणि 5:8."
              },
              {
                word: "जर 3A = 4B = 5C असेल, तर A : B : C किती?",
                reason: "ट्रिक: लपवा पद्धत -> पायरी १: A = 4×5 = 20; B = 3×5 = 15; C = 3×4 = 12 -> अंतिम उत्तर: २० : १५ : १२."
              },
              {
                word: "1200 रुपये A, B व C मध्ये 2 : 3 : 5 या प्रमाणात वाटल्यास B ला किती रुपये मिळतील?",
                reason: "पायरी १: एकूण भाग = 2 + 3 + 5 = 10 भाग = 1200 रुपये -> पायरी २: 1 भाग = 120 रुपये -> पायरी ३: B चा वाटा (3 भाग) = 3 × 120 -> अंतिम उत्तर: ३६० रुपये."
              }
            ],
            traps: ["गुणोत्तर काढण्यापूर्वी दोन्ही राशींची एकके (रुपये-पैसे, मी-सेमी) नेहमी समान करा"]
          }
        ]
      },
      {
        id: "praman_sutre",
        title: "२. समान प्रमाण, मध्यम, तृतीय व चतुर्थ प्रमाण",
        color: "#0D9488",
        icon: "प्र",
        svgIcon: "branch",
        nodes: [
          {
            title: "प्रमाणाचे ४ प्रकार व ५ सेकंदांची सूत्रे",
            badge: "१००% PYQ",
            summary: "जेव्हा दोन गुणोत्तरे समान असतात (a : b :: c : d) तेव्हा त्या ४ संख्या प्रमाणात आहेत असे म्हणतात. यात अंत्यपदांचा गुणाकार (a × d) = मध्यपदांचा गुणाकार (b × c) असतो.",
            trick: "मध्यम प्रमाण (Mean) = √(a × b) | तृतीय प्रमाण (Third) = b² / a | चतुर्थ प्रमाण (Fourth) = (b × c) / a!",
            smartHint: "तृतीय प्रमाण काढताना दुसऱ्या संख्येचा वर्ग करून पहिल्या संख्येने भागा (b²/a). मध्यम प्रमाणासाठी गुणाकाराचे वर्गमूळ काढा!",
            weakSpotAlert: "विद्यार्थी 'तृतीय प्रमाण' (b²/a) काढताना चुकून a²/b करतात! लक्षात ठेवा: a : b :: b : x -> म्हणून x = (b × b) / a!",
            rows: [
              ["समान प्रमाण (a:b::c:d)", "a × d = b × c (बाहेरच्यांचा गुणाकार = मधल्यांचा गुणाकार)"],
              ["मध्यम प्रमाणपद (a, b)", "x = √(a × b)"],
              ["तृतीय प्रमाणपद (a, b)", "x = b² / a"],
              ["चतुर्थ प्रमाणपद (a, b, c)", "x = (b × c) / a"]
            ],
            stepByStepExamples: [
              {
                word: "9 आणि 16 यांचे मध्यम प्रमाणपद (Mean Proportional) किती?",
                reason: "सूत्र: √(a × b) -> पायरी १: √(9 × 16) = √144 -> अंतिम उत्तर: १२."
              },
              {
                word: "4 आणि 12 यांचे तृतीय प्रमाणपद (Third Proportional) काढा.",
                reason: "सूत्र: b² / a -> पायरी १: (12 × 12) / 4 = 144 / 4 -> अंतिम उत्तर: ३६."
              },
              {
                word: "5, 8 आणि 15 यांचे चतुर्थ प्रमाणपद (Fourth Proportional) किती?",
                reason: "सूत्र: (b × c) / a -> पायरी १: (8 × 15) / 5 = 8 × 3 -> अंतिम उत्तर: २४."
              }
            ],
            traps: ["तृतीय प्रमाणपद = b² / a (दुसऱ्याचा वर्ग भागिले पहिला!)"]
          }
        ]
      },
      {
        id: "mishran_dudh_pani",
        title: "३. मिश्रण गणिते (दूध व पाणी गुणोत्तर)",
        color: "#D97706",
        icon: "मि",
        svgIcon: "compass",
        nodes: [
          {
            title: "मिश्रणात पाणी किंवा दूध मिसळल्यास नवीन गुणोत्तर",
            badge: "सुपर PYQ",
            summary: "दूध व पाण्याच्या मिश्रणात फक्त पाणी मिसळले तर दुधाचे प्रमाण (लिटर) कधीही बदलत नाही! याच एका लॉजिकवर सर्व मिश्रण गणिते सुटतात.",
            trick: "जे मिसळले नाही (स्थिर आहे), त्याचे गुणोत्तर आधी समान करा -> मग वाढलेल्या भागाची किंमत काढा!",
            smartHint: "उदा. 40 लिटर मिश्रणात दूध:पाणी = 3:1 (म्हणजे दूध 30L, पाणी 10L). किती पाणी मिसळल्यास गुणोत्तर 3:2 होईल? दूध 30L कायम (3 भाग) -> पाणी 1 भागावरून 2 भाग म्हणजे +1 भाग = +10 लिटर!",
            weakSpotAlert: "प्रश्न नीट वाचा: 'किती पाणी मिसळावे?' विचारले आहे की 'एकूण नवीन मिश्रण किती लिटर होईल?' विचारले आहे!",
            stepByStepExamples: [
              {
                word: "60 लिटर मिश्रणात दूध व पाण्याचे गुणोत्तर 2 : 1 आहे. त्यात किती लिटर पाणी मिसळल्यास गुणोत्तर 1 : 2 होईल?",
                reason: "पायरी १: 60L मध्ये दूध = 40L, पाणी = 20L -> पायरी २: फक्त पाणी मिसळले म्हणून दूध 40L च राहील; नवीन गुणोत्तरात दूध 1 भाग = 40L -> पायरी ३: नवीन पाणी (2 भाग) = 80L -> पायरी ४: मिसळलेले पाणी = 80 - 20 -> अंतिम उत्तर: ६० लिटर."
              },
              {
                word: "45 लिटर मिश्रणात दूध व पाण्याचे प्रमाण 4 : 1 आहे. त्यात 5 लिटर पाणी मिसळल्यास नवीन गुणोत्तर किती होईल?",
                reason: "पायरी १: 5 भाग = 45L -> 1 भाग = 9L -> म्हणून दूध = 36L, पाणी = 9L -> पायरी २: 5L पाणी मिसळले -> नवीन पाणी = 9 + 5 = 14L -> पायरी ३: नवीन गुणोत्तर = 36 : 14 = 18 : 7 -> अंतिम उत्तर: १८ : ७."
              },
              {
                word: "दोन भांड्यांत दूध व पाण्याचे गुणोत्तर अनुक्रमे 2:1 व 3:1 आहे. दोन्ही समान आकारमानाची भांडी एकत्र केल्यास नवीन गुणोत्तर किती?",
                reason: "पायरी १: बेरीज समान करा -> (2+1=3) ला 4 ने गुणा = 8:4; (3+1=4) ला 3 ने गुणा = 9:3 -> पायरी २: दूध+दूध आणि पाणी+पाणी = (8+9) : (4+3) -> अंतिम उत्तर: १७ : ७."
              }
            ],
            traps: ["फक्त पाणी मिसळले तर दुधाचे प्रमाण (लिटर) स्थिर राहते"]
          }
        ]
      },
      {
        id: "nanyanchi_ganite",
        title: "४. नाण्यांची गणिते (पिशवीतील १ रु, ५० पैसे, २५ पैसे)",
        color: "#DC2626",
        icon: "ना",
        svgIcon: "shield",
        nodes: [
          {
            title: "नाण्यांच्या संख्येचे गुणोत्तर व एकूण रक्कम",
            badge: "१००% PYQ",
            summary: "एका पिशवीत 1 रु., 50 पैसे व 25 पैशांची नाणी ठरावीक गुणोत्तरात असतात आणि एकूण रक्कम दिलेली असते — हा पोलीस भरतीचा फिक्स प्रश्न आहे.",
            trick: "एकूण रक्कम (पैसे) = (नाण्यांचे गुणोत्तर × प्रत्येक नाण्याची पैशांतील किंमत) यांची बेरीज! 1 रु = 100 पैसे, 50 पैसे = 50, 25 पैसे = 25.",
            smartHint: "पैसे ऐवजी रुपयांतही सोपे पडते: 1 रु = 1, 50 पैसे = 1/2 रु, 25 पैसे = 1/4 रु!",
            weakSpotAlert: "गणितात 'नाण्यांच्या संख्येचे गुणोत्तर' दिले आहे की 'नाण्यांच्या किमतीचे (मूल्याचे) गुणोत्तर' दिले आहे हे काळजीपूर्वक वाचा! मूल्याचे गुणोत्तर दिल्यास नाण्यांची संख्या काढण्यासाठी 1, 2, 4 ने गुणावे लागते.",
            stepByStepExamples: [
              {
                word: "एका पिशवीत 1 रु., 50 पैसे व 25 पैशांची नाणी 2 : 3 : 4 या प्रमाणात असून एकूण रक्कम 180 रुपये आहे, तर 50 पैशांची नाणी किती?",
                reason: "पायरी १: रुपयांत मूल्य काढा -> (2×1) + (3×0.50) + (4×0.25) = 2 + 1.5 + 1 = 4.5 रुपये (1 युनिट संचाचे मूल्य) -> पायरी २: एकूण 180 / 4.5 = 40 युनिट -> पायरी ३: 50 पैशांची नाणी (3 भाग) = 3 × 40 -> अंतिम उत्तर: १२० नाणी."
              },
              {
                word: "एका गल्ल्यात 5 रु., 2 रु. व 1 रु. ची नाणी 1 : 2 : 3 प्रमाणात असून एकूण रक्कम 120 रुपये आहे, तर 5 रुपयांची नाणी किती?",
                reason: "पायरी १: 1 संचाचे मूल्य = (1×5) + (2×2) + (3×1) = 5 + 4 + 3 = 12 रुपये -> पायरी २: 120 / 12 = 10 युनिट -> पायरी ३: 5 रु. नाणी (1 भाग) = 1 × 10 -> अंतिम उत्तर: १० नाणी."
              },
              {
                word: "एका पिशवीत 50 पैसे व 25 पैशांची समान संख्या असून एकूण रक्कम 30 रुपये आहे, तर प्रत्येक प्रकारची नाणी किती?",
                reason: "पायरी १: 1 जोडी (1 नाणे 50 पै. + 1 नाणे 25 पै.) = 75 पैसे = 0.75 रुपये -> पायरी २: 30 / 0.75 = 3000 / 75 -> अंतिम उत्तर: प्रत्येकी ४० नाणी."
              }
            ],
            traps: ["सर्व रक्कम एकाच एककात (सर्व रुपये किंवा सर्व पैसे) रूपांतरित करा"]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "मध्यम प्रमाणपद vs तृतीय प्रमाणपद vs चतुर्थ प्रमाणपद",
        leftTitle: "प्रकार",
        rightTitle: "सूत्र व उदाहरण",
        rows: [
          ["मध्यम प्रमाण (2 संख्या: a, b)", "√(a × b) -> उदा. 4 व 9 चे = √36 = 6"],
          ["तृतीय प्रमाण (2 संख्या: a, b)", "b² / a -> उदा. 4 व 8 चे = 64 / 4 = 16"],
          ["चतुर्थ प्रमाण (3 संख्या: a, b, c)", "(b × c) / a -> उदा. 2, 4, 6 चे = 24 / 2 = 12"]
        ],
        takeaway: "दोन संख्या दिल्यास मध्यम = √ab, तृतीय = b²/a; तीन संख्या दिल्यास चतुर्थ = bc/a!"
      }
    ],
    quickCheck: [
      {
        q: "जर A : B = 2 : 3 आणि B : C = 4 : 5 असेल, तर A : B : C किती?",
        o: ["२ : ३ : ५", "८ : १२ : १५", "६ : १२ : १५", "८ : १० : १५"],
        a: 1,
        hint: "उलटा-N ट्रिक वापरा: (2×4) : (4×3) : (3×5).",
        e: "2×4 = 8, 4×3 = 12, 3×5 = 15 -> ८ : १२ : १५.",
        explanation: "उलटा-N ट्रिकनुसार A=8, B=12, C=15 -> ८ : १२ : १५."
      },
      {
        q: "4 आणि 25 यांचे मध्यम प्रमाणपद किती?",
        o: ["१०", "१२", "१५", "२०"],
        a: 0,
        hint: "मध्यम प्रमाणपद = √(a × b) = √(4 × 25).",
        e: "√(4 × 25) = √100 = १०.",
        explanation: "मध्यम प्रमाण = √(4 × 25) = √100 = १०."
      },
      {
        q: "6 आणि 18 यांचे तृतीय प्रमाणपद कोणते?",
        o: ["३६", "४८", "५४", "७२"],
        a: 2,
        hint: "तृतीय प्रमाणपद = b² / a = (18 × 18) / 6.",
        e: "(18 × 18) / 6 = 18 × 3 = ५४.",
        explanation: "सूत्र: b²/a = (18 × 18) / 6 = ५४."
      },
      {
        q: "50 पैसे आणि 2 रुपये यांचे गुणोत्तर किती?",
        o: ["२५ : १", "१ : ४", "४ : १", "१ : २०"],
        a: 1,
        hint: "2 रुपये = 200 पैसे. आता 50 : 200 चे संक्षिप्त रूप काढा.",
        e: "50 पैसे : 200 पैसे = १ : ४.",
        explanation: "एकके समान केली: 50 पैसे : 200 पैसे -> ५० ने भाग द्या = १ : ४."
      },
      {
        q: "40 लिटर मिश्रणात दूध व पाण्याचे गुणोत्तर 3 : 1 आहे. त्यात किती लिटर पाणी मिसळल्यास गुणोत्तर 3 : 2 होईल?",
        o: ["५ लिटर", "१० लिटर", "१५ लिटर", "२० लिटर"],
        a: 1,
        hint: "दूध = 30L (3 भाग कायम), पाणी 1 भाग (10L) वरून 2 भाग (20L) करायचे आहे.",
        e: "पाणी 10L वरून 20L होण्यासाठी १० लिटर पाणी मिसळावे लागेल.",
        explanation: "मूळ मिश्रणात दूध = 30L, पाणी = 10L. गुणोत्तर 3:2 होण्यासाठी पाणी 20L हवे -> 20 - 10 = १० लिटर."
      },
      {
        q: "एका पिशवीत 1 रु., 50 पैसे व 25 पैशांची नाणी 1 : 2 : 4 या प्रमाणात असून एकूण रक्कम 90 रुपये आहे, तर 25 पैशांची नाणी किती?",
        o: ["३०", "६०", "९०", "१२०"],
        a: 3,
        hint: "1 संचाचे मूल्य = (1×1) + (2×0.5) + (4×0.25) = 1 + 1 + 1 = 3 रुपये.",
        e: "90 / 3 = 30 युनिट -> 25 पैशांची नाणी (4 भाग) = 4 × 30 = १२०.",
        explanation: "1 संचाचे मूल्य = 3 रु. एकूण युनिट = 90/3 = 30. 25 पैशांची नाणी = 30 × 4 = १२०."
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
