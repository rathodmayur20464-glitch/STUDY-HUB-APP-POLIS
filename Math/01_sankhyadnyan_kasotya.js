/* ============================================================
   01_sankhyadnyan_kasotya.js — पोलीस भरती | गणित | प्रकरण १
   संख्याज्ञान व कसोट्या (SVG Mind-Map Master Reference)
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
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 200" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="1" y="1" width="698" height="198" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="26" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">संख्याज्ञान व विभाज्यतेच्या कसोट्या — झटपट आराखडा</text>'
    + '<rect x="20" y="42" width="154" height="64" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.6"/>'
    + '<text x="97" y="64" text-anchor="middle" fill="#2563EB" font-size="12.5" font-weight="700">नैसर्गिक / पूर्ण</text>'
    + '<text x="97" y="82" text-anchor="middle" fill="#1E293B" font-size="11">N: 1, 2, 3... | W: 0, 1, 2...</text>'
    + '<text x="97" y="98" text-anchor="middle" fill="#475569" font-size="10.5">पूर्णांक (Z): -2, -1, 0, +1</text>'
    + '<rect x="188" y="42" width="154" height="64" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.6"/>'
    + '<text x="265" y="64" text-anchor="middle" fill="#0D9488" font-size="12.5" font-weight="700">मूळ संख्या (१ ते १००)</text>'
    + '<text x="265" y="82" text-anchor="middle" fill="#1E293B" font-size="11">एकूण २५ | एकमेव सम = २</text>'
    + '<text x="265" y="98" text-anchor="middle" fill="#475569" font-size="10.5">कोड: 44-22-322-321</text>'
    + '<rect x="356" y="42" width="154" height="64" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.6"/>'
    + '<text x="433" y="64" text-anchor="middle" fill="#D97706" font-size="12.5" font-weight="700">त्रिकोणी व चौरस</text>'
    + '<text x="433" y="82" text-anchor="middle" fill="#1E293B" font-size="11">त्रिकोणी: n(n+1)/2</text>'
    + '<text x="433" y="98" text-anchor="middle" fill="#475569" font-size="10.5">चौरस: n × n (1, 4, 9, 16)</text>'
    + '<rect x="524" y="42" width="156" height="64" rx="10" fill="#F5F3FF" stroke="#7C3AED" stroke-width="1.6"/>'
    + '<text x="602" y="64" text-anchor="middle" fill="#7C3AED" font-size="12.5" font-weight="700">स्थानिक vs दर्शनी</text>'
    + '<text x="602" y="82" text-anchor="middle" fill="#1E293B" font-size="11">दर्शनी = तोच अंक</text>'
    + '<text x="602" y="98" text-anchor="middle" fill="#475569" font-size="10.5">स्थानिक = अंक × स्थान</text>'
    + '<rect x="20" y="120" width="660" height="66" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.6"/>'
    + '<text x="350" y="140" text-anchor="middle" fill="#DC2626" font-size="12.5" font-weight="700">विभाज्यतेच्या मुख्य कसोट्या (२ ते ११ — ५ सेकंदांत भागाकार न करता ओळखा)</text>'
    + '<text x="350" y="159" text-anchor="middle" fill="#0F172A" font-size="11.5">२: शेवटी 0,2,4,6,8 | ३ व ९: अंकांची बेरीज | ४: शेवटचे २ अंक | ५: शेवटी 0 किंवा 5</text>'
    + '<text x="350" y="177" text-anchor="middle" fill="#1E293B" font-size="11.5">६: (२ व ३ दोन्ही) | ८: शेवटचे ३ अंक | ११: (सम व विषम स्थानांवरील अंकांच्या बेरजेतील फरक = 0 किंवा 11)</text>'
    + '</svg>';

  const DATA = {
    id: "01_sankhyadnyan_kasotya",
    root: {
      title: "संख्याज्ञान व कसोट्या",
      weight: "२–३ गुण फिक्स",
      core: "गणिताचा पाया म्हणजे संख्यांचे प्रकार, १ ते १०० मधील २५ मूळ संख्या, त्रिकोणी संख्या आणि २ ते ११ च्या विभाज्यतेच्या कसोट्या. यावर दरवर्षी जिल्हा, रेल्वे व SRPF पोलीस भरतीत २–३ थेट प्रश्न येतात.",
      svgIcon: "book",
      diagramSvg: DIAGRAM_SVG
    },
    branches: [
      {
        id: "sankhya_prakar",
        title: "१. संख्यांचे मुख्य प्रकार (नैसर्गिक, पूर्ण, पूर्णांक, सम-विषम)",
        color: "#2563EB",
        icon: "सं",
        svgIcon: "layers",
        nodes: [
          {
            title: "नैसर्गिक, पूर्ण, पूर्णांक व सम-विषम संख्या",
            badge: "पायाभूत नियम",
            summary: "मोजणीसाठी वापरल्या जाणाऱ्या १ पासून अनंत संख्या म्हणजे नैसर्गिक संख्या (N). त्यात ० मिळवला की पूर्ण संख्या (W) होतात. आणि धन (+), ऋण (-) व शून्य (०) मिळून पूर्णांक संख्या (Z) बनतात.",
            trick: "१ ते n नैसर्गिक संख्यांची बेरीज = n(n+1)/2 | पहिल्या n सम संख्यांची बेरीज = n(n+1) | पहिल्या n विषम संख्यांची बेरीज = n².",
            smartHint: "सर्वात लहान नैसर्गिक संख्या = १; सर्वात लहान पूर्ण संख्या = ०. कोणत्याही दोन क्रमवार सम किंवा विषम संख्यांतील फरक नेहमी २ असतो!",
            weakSpotAlert: "विद्यार्थी ० ला नैसर्गिक संख्या समजतात — चूक! ० ही पूर्ण संख्या आहे, नैसर्गिक नाही. तसेच १ ते १०० मध्ये ५० सम व ५० विषम संख्या असतात, आणि ० ही सम संख्या मानली जाते.",
            rows: [
              ["नैसर्गिक संख्या (N)", "1, 2, 3, 4... (अनंत). सर्वात लहान = 1."],
              ["पूर्ण संख्या (W)", "0, 1, 2, 3... (अनंत). सर्वात लहान = 0."],
              ["पूर्णांक संख्या (Z)", "...-3, -2, -1, 0, +1, +2, +3... (0 धनही नाही व ऋणही नाही)."],
              ["सम संख्या (Even)", "२ ने पूर्ण भाग जाणाऱ्या (एकक स्थानी 0, 2, 4, 6, 8). उदा. 12, 40, 86."],
              ["विषम संख्या (Odd)", "२ ने भाग न जाणाऱ्या (एकक स्थानी 1, 3, 5, 7, 9). उदा. 13, 55, 99."],
              ["क्रमवार बेरीज सूत्र", "एकूण बेरीज = [(पहिली संख्या + शेवटची संख्या) / 2] × एकूण संख्या"]
            ],
            stepByStepExamples: [
              {
                word: "१ ते ५० पर्यंतच्या सर्व नैसर्गिक संख्यांची बेरीज किती?",
                reason: "दिलेली माहिती: n = 50 -> सूत्र: n(n+1)/2 -> पायरी १: (50 × 51) / 2 -> पायरी २: 25 × 51 -> अंतिम उत्तर: १२७५."
              },
              {
                word: "पहिल्या २० विषम संख्यांची बेरीज किती?",
                reason: "दिलेली माहिती: n = 20 विषम संख्या -> ट्रिक: n² -> पायरी १: 20 × 20 -> अंतिम उत्तर: ४००."
              },
              {
                word: "तीन क्रमवार सम संख्यांची बेरीज ४८ आहे, तर सर्वात मोठी संख्या कोणती?",
                reason: "दिलेली माहिती: ३ संख्यांची बेरीज = 48 -> ट्रिक: मधली संख्या = बेरीज / एकूण संख्या -> पायरी १: मधली संख्या = 48 / 3 = 16 -> पायरी २: संख्या = 14, 16, 18 -> अंतिम उत्तर: १८."
              }
            ],
            traps: ["० ही नैसर्गिक संख्या नाही", "० ही धनही नाही आणि ऋणही नाही"]
          }
        ]
      },
      {
        id: "mool_sankhya",
        title: "२. मूळ, संयुक्त, जोडमूळ व सहमूळ संख्या",
        color: "#0D9488",
        icon: "मू",
        svgIcon: "branch",
        nodes: [
          {
            title: "१ ते १०० मधील २५ मूळ संख्या व मोबाईल नंबर ट्रिक",
            badge: "१००% IMP",
            summary: "ज्या संख्येला फक्त १ ने आणि त्याच संख्येने भाग जातो तिला मूळ संख्या (Prime Number) म्हणतात. १ ही मूळही नाही आणि संयुक्तही नाही!",
            trick: "१ ते १०० मधील प्रत्येक दशकातील मूळ संख्यांचा मोबाईल कोड पाठ करा: 44-22-322-321 (बेरीज = २५ मूळ संख्या).",
            smartHint: "१ ते ५० = १५ मूळ संख्या | ५१ ते १०० = १० मूळ संख्या | एकूण १ ते १०० = २५ मूळ संख्या | एकमेव सम मूळ संख्या = २!",
            weakSpotAlert: "विद्यार्थी ५१ (17×3), ५७ (19×3), ८७ (29×3), ९१ (13×7) यांना मूळ संख्या समजतात! या चारही संयुक्त (भाज्य) संख्या आहेत. विशेषतः ९१ = १३ × ७ हा पोलीस भरतीचा आवडता ट्रॅप आहे!",
            rows: [
              ["१ ते १० (४)", "2, 3, 5, 7 (बेरीज = 17)"],
              ["११ ते २० (४)", "11, 13, 17, 19"],
              ["२१ ते ३० (२)", "23, 29"],
              ["३१ ते ४० (२)", "31, 37"],
              ["४१ ते ५० (३)", "41, 43, 47 (१ ते ५० एकूण = १५)"],
              ["५१ ते ६० (२)", "53, 59"],
              ["६१ ते ७० (२)", "61, 67"],
              ["७१ ते ८० (३)", "71, 73, 79"],
              ["८१ ते ९० (२)", "83, 89"],
              ["९१ ते १०० (१)", "97 (सर्वात मोठी दोन अंकी मूळ संख्या)"]
            ],
            stepByStepExamples: [
              {
                word: "१ ते १०० मध्ये किती मूळ संख्या आहेत व त्यातील सम मूळ संख्या किती?",
                reason: "दिलेली माहिती: 1 ते 100 गट -> कोड: 4+4+2+2+3+2+2+3+2+1 = 25 -> सम मूळ संख्या फक्त '2' ही एकच आहे -> अंतिम उत्तर: एकूण २५ मूळ संख्या, सम मूळ संख्या = १ (फक्त २)."
              },
              {
                word: "खालीलपैकी मूळ संख्या कोणती: 51, 87, 91, 97?",
                reason: "दिलेली माहिती: 51 = 3×17, 87 = 3×29, 91 = 7×13 (या संयुक्त आहेत) -> पायरी १: 97 ला कोणत्याही संख्येने भाग जात नाही -> अंतिम उत्तर: ९७."
              },
              {
                word: "दोन अंकी सर्वात लहान आणि सर्वात मोठ्या मूळ संख्येतील फरक किती?",
                reason: "दिलेली माहिती: सर्वात लहान २-अंकी मूळ = 11, सर्वात मोठी २-अंकी मूळ = 97 -> पायरी १: 97 - 11 -> अंतिम उत्तर: ८६."
              }
            ],
            traps: ["१ ही मूळही नाही व संयुक्तही नाही", "९१ = १३ × ७ ही संयुक्त संख्या आहे"]
          },
          {
            title: "जोडमूळ संख्या (Twin Primes) व सहमूळ संख्या (Co-primes)",
            badge: "८ जोड्या",
            summary: "ज्या दोन मूळ संख्यांमधील फरक फक्त २ असतो त्यांना जोडमूळ संख्या म्हणतात. ज्या दोन संख्यांचा मसावि (सामाईक विभाजक) फक्त १ असतो त्यांना सहमूळ संख्या म्हणतात.",
            trick: "१ ते १०० मध्ये एकूण ८ जोडमूळ जोड्या आहेत: (3,5), (5,7), (11,13), (17,19), (29,31), (41,43), (59,61), (71,73).",
            smartHint: "कोणत्याही दोन क्रमवार नैसर्गिक संख्या (उदा. 8 व 9, 14 व 15) नेहमी सहमूळ (Co-prime) असतात!",
            weakSpotAlert: "सहमूळ संख्यांमध्ये दोन्ही संख्या मूळ असणे गरजेचे नाही! उदा. (8, 9) किंवा (15, 16) या संयुक्त संख्या असल्या तरी त्यांचा मसावि १ असल्याने त्या सहमूळ आहेत.",
            stepByStepExamples: [
              {
                word: "१ ते ५० मध्ये किती जोडमूळ संख्यांच्या जोड्या आहेत?",
                reason: "पायरी १: जोड्या मोजा -> (3,5), (5,7), (11,13), (17,19), (29,31), (41,43) -> अंतिम उत्तर: ६ जोड्या (आणि १ ते १०० मध्ये एकूण ८ जोड्या)."
              },
              {
                word: "खालीलपैकी सहमूळ संख्यांची जोडी कोणती: (12,18), (15,25), (8,9), (14,21)?",
                reason: "पायरी १: (12,18) मसावि 6; (15,25) मसावि 5; (14,21) मसावि 7 -> पायरी २: (8,9) क्रमवार असल्याने मसावि = 1 -> अंतिम उत्तर: (8, 9)."
              }
            ],
            traps: ["जोडमूळ जोड्या १ ते १०० मध्ये = ८", "क्रमवार दोन संख्या नेहमी सहमूळ असतात"]
          }
        ]
      },
      {
        id: "trikoni_chauras",
        title: "३. त्रिकोणी संख्या व चौरस संख्या",
        color: "#D97706",
        icon: "त्रि",
        svgIcon: "compass",
        nodes: [
          {
            title: "त्रिकोणी संख्या व पाया (Base) काढण्याची झटपट ट्रिक",
            badge: "PYQ ट्रिक",
            summary: "दोन क्रमवार नैसर्गिक संख्यांच्या गुणाकाराच्या निमपट येणाऱ्या संख्येला त्रिकोणी संख्या म्हणतात (उदा. 1, 3, 6, 10, 15, 21, 28, 36, 45, 55...).",
            trick: "पाया (n) दिला असल्यास त्रिकोणी संख्या = n(n+1)/2. त्रिकोणी संख्या दिली असल्यास दुप्पट करा -> त्याआधीची पूर्ण वर्ग संख्या बघा -> तिचे वर्गमूळ = पाया!",
            smartHint: "दोन क्रमवार त्रिकोणी संख्यांची बेरीज ही नेहमी एक पूर्ण वर्ग संख्या (चौरस संख्या) असते! उदा. 6 + 10 = 16 (4²), 10 + 15 = 25 (5²).",
            weakSpotAlert: "'५५ या त्रिकोणी संख्येनंतरची तिसरी त्रिकोणी संख्या कोणती?' अशा प्रश्नात आधी ५५ चा पाया (१०) काढा, मग १०+३ = १३ पाया घेऊन १३×१४/२ = ९१ काढा!",
            rows: [
              ["त्रिकोणी संख्या सूत्र", "T = n(n + 1) / 2  (येथे n = पाया)"],
              ["पाया काढण्याची ट्रिक", "त्रिकोणी संख्येची दुप्पट करा -> लगतच्या मागील वर्ग संख्येचे वर्गमूळ = पाया"],
              ["चौरस संख्या (Square)", "1, 4, 9, 16, 25, 36, 49, 64, 81, 100..."],
              ["समान त्रिकोणी व चौरस", "1 आणि 36 या दोन्ही त्रिकोणी तसेच चौरस संख्या आहेत!"]
            ],
            stepByStepExamples: [
              {
                word: "पाया १२ असलेली त्रिकोणी संख्या कोणती?",
                reason: "दिलेली माहिती: पाया n = 12 -> सूत्र: n(n+1)/2 -> पायरी १: (12 × 13) / 2 -> पायरी २: 6 × 13 -> अंतिम उत्तर: ७८."
              },
              {
                word: "४५ या त्रिकोणी संख्येचा पाया किती?",
                reason: "दिलेली माहिती: त्रिकोणी संख्या = 45 -> ट्रिक: दुप्पट करा -> पायरी १: 45 × 2 = 90 -> पायरी २: 90 च्या आधीची वर्ग संख्या = 81, आणि √81 = 9 -> अंतिम उत्तर: पाया = ९."
              },
              {
                word: "२८ या त्रिकोणी संख्येपूर्वीची दुसरी त्रिकोणी संख्या कोणती?",
                reason: "पायरी १: 28 चा पाया -> 28 × 2 = 56 -> आधीचा वर्ग 49 -> पाया = 7 -> पायरी २: पूर्वीची दुसरी म्हणजे पाया = 7 - 2 = 5 -> पायरी ३: (5 × 6) / 2 = 15 -> अंतिम उत्तर: १५."
              }
            ],
            traps: ["दुप्पट करून लगतच्या मागील वर्गाचे वर्गमूळ = त्रिकोणी संख्येचा पाया"]
          }
        ]
      },
      {
        id: "vibhajyata_kasotya",
        title: "४. विभाज्यतेच्या कसोट्या (२ ते ११ पर्यंत)",
        color: "#DC2626",
        icon: "क",
        svgIcon: "shield",
        nodes: [
          {
            title: "२ ते ११ च्या सर्व विभाज्यतेच्या कसोट्या (स्टार * चे प्रश्न)",
            badge: "१००% PYQ",
            summary: "प्रत्यक्ष भागाकार न करता मोठ्या संख्येला २ ते ११ पैकी कोणत्या संख्येने नि:शेष भाग जातो हे ओळखण्याचे नियम म्हणजे विभाज्यतेच्या कसोट्या.",
            trick: "३ व ९ साठी 'अंकांची बेरीज' | ४ साठी 'शेवटचे २ अंक' | ८ साठी 'शेवटचे ३ अंक' | ११ साठी 'एकाआड एक अंकांच्या बेरजेतील फरक = 0 किंवा 11'.",
            smartHint: "३६, ७२, ८८ अशा मोठ्या संख्येच्या कसोटीसाठी तिचे सहमूळ अवयव पाडा: ७२ = ८ × ९; ८८ = ८ × ११; ३६ = ४ × ९!",
            weakSpotAlert: "११ च्या कसोटीत विद्यार्थी एकाआड एक अंकांची बेरीज करून वजाबाकी ० न आल्यास 'भाग जात नाही' असे ठरवतात. चूक! वजाबाकी ० किंवा ११ च्या पटीत (11, 22) आली तरी ११ ने नि:शेष भाग जातो!",
            rows: [
              ["२ ची कसोटी", "एकक स्थानी 0, 2, 4, 6, 8 पैकी अंक असावा."],
              ["३ ची कसोटी", "सर्व अंकांच्या बेरजेला ३ ने नि:शेष भाग जावा."],
              ["४ ची कसोटी", "शेवटच्या २ अंकांनी बनलेल्या संख्येला ४ ने भाग जावा (किंवा शेवटी 00)."],
              ["५ ची कसोटी", "एकक स्थानी 0 किंवा 5 असावा."],
              ["६ ची कसोटी", "ज्या संख्येला २ व ३ या दोन्ही संख्यांनी भाग जातो."],
              ["८ ची कसोटी", "शेवटच्या ३ अंकांना ८ ने भाग जावा (किंवा शेवटी 000)."],
              ["९ ची कसोटी", "सर्व अंकांच्या बेरजेला ९ ने नि:शेष भाग जावा."],
              ["१० ची कसोटी", "एकक स्थानी 0 असावा."],
              ["११ ची कसोटी", "सम व विषम स्थानांवरील अंकांच्या बेरजेतील फरक 0 किंवा 11 च्या पटीत असावा."]
            ],
            stepByStepExamples: [
              {
                word: "54*72 या संख्येला ९ ने नि:शेष भाग जातो, तर * च्या जागी कोणता अंक येईल?",
                reason: "दिलेली माहिती: ९ ची कसोटी = सर्व अंकांची बेरीज ९ च्या पटीत -> पायरी १: 5 + 4 + * + 7 + 2 = 18 + * -> पायरी २: 18 ला ९ ने भाग जातो, म्हणून * = 0 किंवा 9 -> अंतिम उत्तर: ० किंवा ९ (पर्यायानुसार)."
              },
              {
                word: "73*84 या संख्येला ११ ने नि:शेष भाग जातो, तर * च्या जागी कोणता अंक येईल?",
                reason: "दिलेली माहिती: ११ ची कसोटी -> पायरी १: विषम स्थाने (7 + * + 4) = 11 + * -> पायरी २: सम स्थाने (3 + 8) = 11 -> पायरी ३: फरक = (11 + *) - 11 = 0 होण्यासाठी * = 0 -> अंतिम उत्तर: ०."
              },
              {
                word: "8234* या संख्येला ४ ने पूर्ण भाग जाण्यासाठी * च्या जागी सर्वात मोठा कोणता अंक येईल?",
                reason: "दिलेली माहिती: ४ ची कसोटी = शेवटचे २ अंक (4*) ला ४ ने भाग जावा -> पायरी १: 40, 44, 48 ला ४ ने भाग जातो -> पायरी २: सर्वात मोठा अंक = 8 -> अंतिम उत्तर: ८."
              }
            ],
            traps: ["७२ ची कसोटी = ८ व ९ दोन्हीच्या कसोट्या तपासा", "९ ने भाग जाणाऱ्या प्रत्येक संख्येला ३ ने भाग जातोच"]
          }
        ]
      },
      {
        id: "sthanik_darshani",
        title: "५. स्थानिक किंमत व दर्शनी किंमत",
        color: "#7C3AED",
        icon: "स्था",
        svgIcon: "target",
        nodes: [
          {
            title: "स्थानिक किंमत, दर्शनी किंमत व त्यांतील फरक",
            badge: "सोपे गुण",
            summary: "अंकाची स्वतःची किंमत म्हणजे दर्शनी किंमत (कधीही बदलत नाही). अंकाच्या स्थानावरून (एकक, दशक, शतक, हजार) ठरलेली किंमत म्हणजे स्थानिक किंमत.",
            trick: "स्थानिक किंमत काढण्यासाठी तो अंक लिहा आणि त्याच्या उजवीकडे जितके अंक आहेत तितके शून्य (0) लावा!",
            smartHint: "एकक स्थानी असलेल्या अंकाची आणि शून्य (0) या अंकाची स्थानिक व दर्शनी किंमत नेहमी समान असते!",
            weakSpotAlert: "दशांश अपूर्णांकात (उदा. 45.268 मधील 6 ची स्थानिक किंमत) विद्यार्थी 60 लिहितात — चूक! दशांश चिन्हाच्या उजवीकडे 6 हा दुसऱ्या (शतांश) स्थानी आहे, म्हणून 6/100 = 0.06!",
            stepByStepExamples: [
              {
                word: "58432 या संख्येतील 8 च्या स्थानिक व दर्शनी किमतीतील फरक किती?",
                reason: "दिलेली माहिती: संख्या 58432, अंक = 8 -> पायरी १: 8 ची स्थानिक किंमत = 8000, दर्शनी किंमत = 8 -> पायरी २: फरक = 8000 - 8 -> अंतिम उत्तर: ७९९२."
              },
              {
                word: "47.359 या संख्येतील 5 ची स्थानिक किंमत किती?",
                reason: "दिलेली माहिती: 5 हा दशांश चिन्हापासून उजवीकडे दुसऱ्या स्थानी (शतांश) आहे -> पायरी १: 5 / 100 -> अंतिम उत्तर: ०.०५."
              },
              {
                word: "6468 या संख्येतील दोन्ही 6 च्या स्थानिक किमतींची बेरीज किती?",
                reason: "पायरी १: पहिल्या 6 ची स्थानिक किंमत = 6000; दुसऱ्या 6 ची स्थानिक किंमत = 60 -> पायरी २: बेरीज = 6000 + 60 -> अंतिम उत्तर: ६०६०."
              }
            ],
            traps: ["० ची स्थानिक व दर्शनी किंमत कोणत्याही स्थानी ० च असते"]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "जोडमूळ संख्या vs सहमूळ संख्या",
        leftTitle: "जोडमूळ संख्या (Twin Primes)",
        rightTitle: "सहमूळ संख्या (Co-primes)",
        rows: [
          ["व्याख्या", "फरक २ असलेल्या दोन मूळ संख्या", "मसावि १ असलेल्या कोणत्याही दोन संख्या"],
          ["दोन्ही मूळ हव्यात का?", "होय, दोन्ही मूळ असणे बंधनकारक", "नाही, संयुक्त संख्याही चालतात"],
          ["उदाहरणे", "(3, 5), (11, 13), (17, 19), (71, 73)", "(8, 9), (14, 15), (9, 16)"]
        ],
        takeaway: "सर्व जोडमूळ संख्या या सहमूळ असतातच, पण सर्व सहमूळ संख्या जोडमूळ नसतात!"
      },
      {
        title: "स्थानिक किंमत vs दर्शनी किंमत",
        leftTitle: "स्थानिक किंमत (Place Value)",
        rightTitle: "दर्शनी किंमत (Face Value)",
        rows: [
          ["बदलते का?", "स्थानानुसार बदलते", "कधीही बदलत नाही"],
          ["उदा. 7452 मधील 4", "400 (शतक स्थानी)", "4 (फक्त अंक)"]
        ],
        takeaway: "एकक स्थानचा अंक आणि ० यांची स्थानिक व दर्शनी किंमत नेहमी सारखी असते!"
      }
    ],
    quickCheck: [
      {
        q: "१ ते १०० दरम्यान एकूण किती मूळ संख्या आहेत?",
        o: ["२१", "२४", "२५", "२७"],
        a: 2,
        hint: "मोबाईल कोड आठवा: 44-22-322-321 यांची बेरीज करा.",
        e: "१ ते ५० मध्ये १५ व ५१ ते १०० मध्ये १० अशा एकूण २५ मूळ संख्या आहेत.",
        explanation: "१ ते ५० मध्ये १५ आणि ५१ ते १०० मध्ये १०, म्हणून १५ + १० = २५ मूळ संख्या आहेत."
      },
      {
        q: "खालीलपैकी एकमेव सम मूळ संख्या कोणती?",
        o: ["०", "१", "२", "४"],
        a: 2,
        hint: "१ ही मूळ नाही आणि २ च्या पुढील सर्व सम संख्यांना २ ने भाग जातो.",
        e: "२ ही एकमेव सम मूळ संख्या आहे.",
        explanation: "२ ला फक्त १ व २ नेच भाग जातो आणि ती सम आहे; इतर सर्व सम संख्या संयुक्त आहेत."
      },
      {
        q: "६६ या त्रिकोणी संख्येचा पाया किती?",
        o: ["१०", "११", "१२", "१३"],
        a: 1,
        hint: "६६ ची दुप्पट करा (१३२) आणि त्याआधीची पूर्ण वर्ग संख्या शोधा.",
        e: "६६ × २ = १३२; १३२ आधीची वर्ग संख्या १२१ आणि √१२१ = ११, म्हणून पाया = ११.",
        explanation: "पायरी १: 66 × 2 = 132. पायरी २: 132 च्या आधीची वर्ग संख्या 121 (11²). म्हणून पाया = ११."
      },
      {
        q: "45*62 या संख्येला ९ ने नि:शेष भाग जातो, तर * च्या जागी कोणता अंक येईल?",
        o: ["१", "२", "७", "८"],
        a: 0,
        hint: "सर्व अंकांची बेरीज करा आणि ती ९ च्या पटीत (१८ किंवा २७) येण्यासाठी किती लागतील पहा.",
        e: "4 + 5 + * + 6 + 2 = 17 + *. 18 होण्यासाठी * = 1.",
        explanation: "अंकांची बेरीज = 4+5+6+2 = 17. ९ च्या पटीतील पुढची संख्या १८ आहे, म्हणून 18 - 17 = १."
      },
      {
        q: "पहिल्या १५ विषम संख्यांची बेरीज किती?",
        o: ["२००", "२१५", "२२५", "२४०"],
        a: 2,
        hint: "पहिल्या n विषम संख्यांच्या बेरजेचे सूत्र n² आहे.",
        e: "सूत्र: n² = 15² = २२५.",
        explanation: "पहिल्या १५ विषम संख्यांची बेरीज = 15 × 15 = २२५."
      },
      {
        q: "97452 या संख्येतील 7 च्या स्थानिक व दर्शनी किमतीतील फरक किती?",
        o: ["६९९३", "६९३०", "७००७", "६९९७"],
        a: 0,
        hint: "7 हा हजार स्थानी आहे -> स्थानिक किंमत 7000 आणि दर्शनी किंमत 7.",
        e: "7000 - 7 = ६९९३.",
        explanation: "7 ची स्थानिक किंमत = 7000, दर्शनी किंमत = 7. फरक = 7000 - 7 = ६९९३."
      },
      {
        q: "खालीलपैकी कोणती संख्या मूळ संख्या नाही?",
        o: ["७९", "८३", "९१", "९७"],
        a: 2,
        hint: "१३ चा पाढा आठवा — यातील एका संख्येला ७ व १३ ने भाग जातो!",
        e: "९१ = १३ × ७, म्हणून ९१ ही संयुक्त संख्या आहे, मूळ नाही.",
        explanation: "९१ ला ७ आणि १३ ने नि:शेष भाग जातो (13 × 7 = 91), म्हणून ९१ ही मूळ संख्या नाही."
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
