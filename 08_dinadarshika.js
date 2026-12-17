/* ============================================================
   08_dinadarshika.js — पोलीस भरती | बुद्धिमत्ता | प्रकरण ८
   दिनदर्शिका / कॅलेंडर (Calendar — Odd-Day Cycle SVG Mind-Map)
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

  /* WHITE-THEME ODD-DAY CYCLE & CALENDAR JUMP ARROW SVG DIAGRAM */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 205" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<defs>'
    + '<marker id="arrB8" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#2563EB"/></marker>'
    + '<marker id="arrT8" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#0D9488"/></marker>'
    + '</defs>'
    + '<rect x="1" y="1" width="698" height="203" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="23" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">दिनदर्शिका (Calendar) — जादा दिवस चक्र व समान कॅलेंडर अ‍ॅरो</text>'
    + '<rect x="18" y="36" width="322" height="84" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.5"/>'
    + '<text x="179" y="54" text-anchor="middle" fill="#2563EB" font-size="12" font-weight="700">पुढच्या वर्षी त्याच तारखेचा वार (Year Jump)</text>'
    + '<rect x="34" y="68" width="110" height="36" rx="7" fill="#FFFFFF" stroke="#2563EB"/><text x="89" y="84" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="700">सामान्य वर्ष</text><text x="89" y="99" text-anchor="middle" fill="#475569" font-size="10">365 दिवस</text>'
    + '<line x1="146" y1="86" x2="200" y2="86" stroke="#2563EB" stroke-width="2" marker-end="url(#arrB8)"/>'
    + '<text x="173" y="79" text-anchor="middle" fill="#DC2626" font-size="11" font-weight="700">+1 वार</text>'
    + '<rect x="206" y="68" width="120" height="36" rx="7" fill="#FEF3C7" stroke="#D97706"/><text x="266" y="84" text-anchor="middle" fill="#B45309" font-size="11" font-weight="700">लीप वर्ष (29 फेब्रु.)</text><text x="266" y="99" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="700">+2 वार पुढे!</text>'
    + '<rect x="356" y="36" width="326" height="84" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5"/>'
    + '<text x="519" y="54" text-anchor="middle" fill="#0D9488" font-size="12" font-weight="700">समान कॅलेंडर वर्षे (Repeat Cycle Trick)</text>'
    + '<text x="519" y="76" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="700">लीप वर्ष (÷4 बाकी 0)  --->  +28 वर्षे</text>'
    + '<text x="519" y="94" text-anchor="middle" fill="#1E293B" font-size="11.5" font-weight="700">लीप + 1 (बाकी 1)  --->  +6 वर्षे</text>'
    + '<text x="519" y="112" text-anchor="middle" fill="#1E293B" font-size="11.5" font-weight="700">लीप + 2 / + 3 (बाकी 2, 3)  --->  +11 वर्षे</text>'
    + '<rect x="18" y="132" width="664" height="58" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.5"/>'
    + '<text x="350" y="152" text-anchor="middle" fill="#B45309" font-size="12.5" font-weight="700">जादा दिवस (Odd Days = एकूण दिवस ÷ 7 ची बाकी) | ७ दिवस = तोच वार!</text>'
    + '<text x="350" y="173" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="700">३१ दिवसांचा महिना = +3 | ३० दिवसांचा महिना = +2 | २८ फेब्रु. = 0 | २९ फेब्रु. = +1</text>'
    + '</svg>';

  const DATA = {
    id: "08_dinadarshika",
    root: {
      title: "दिनदर्शिका / कॅलेंडर (Calendar)",
      weight: "२ गुण फिक्स",
      core: "कॅलेंडर म्हणजे फक्त '७ ने भागल्यावर उरणारी बाकी (जादा दिवस)'! सामान्य vs लीप वर्ष, शतक लीप वर्ष (÷400), समान कॅलेंडर (+28, +6, +11) आणि महापुरुष जयंती/सण वार ट्रिक पक्की करा.",
      svgIcon: "book",
      diagramSvg: DIAGRAM_SVG
    },
    branches: [
      {
        id: "samanya_leap",
        title: "१. सामान्य वर्ष, लीप वर्ष व शतक लीप वर्ष",
        color: "#2563EB",
        icon: "३६५",
        svgIcon: "layers",
        nodes: [
          {
            title: "लीप वर्ष ओळखणे (÷4 vs ÷400) आणि १ जानेवारी - ३१ डिसेंबर नियम",
            badge: "१००% IMP",
            summary: "सामान्य वर्षात 365 दिवस (52 आठवडे + 1 जादा दिवस) असतात. लीप वर्षात 366 दिवस (52 आठवडे + 2 जादा दिवस, फेब्रुवारी 29 दिवसांचा) असतात.",
            trick: "१) सामान्य वर्ष: 1 जानेवारी आणि 31 डिसेंबरला 'तोच वार' असतो! २) लीप वर्ष: 31 डिसेंबरचा वार 1 जानेवारीच्या '+1 वार' पुढे असतो!",
            smartHint: "शतक वर्ष (ज्यांच्या शेवटी 00 आहे, उदा. 1700, 1800, 1900, 2000): त्यांना 4 ने नाही तर '400' ने भाग गेला तरच ते लीप वर्ष असते! म्हणून 1900 हे लीप वर्ष नाही, 2000 हे लीप वर्ष आहे!",
            weakSpotAlert: "पोलीस भरतीचा सर्वात मोठा ट्रॅप: 'खालीलपैकी कोणते लीप वर्ष नाही: 1600, 1900, 2000, 2024?' -> विद्यार्थी 1900 ला 4 ने भाग जातो म्हणून चूक करतात! शतक वर्षाला 400 ने भाग जाणे आवश्यक आहे -> म्हणून 1900 लीप वर्ष नाही!",
            stepByStepExamples: [
              {
                word: "1 जानेवारी 2023 ला रविवार होता, तर 31 डिसेंबर 2023 आणि 1 जानेवारी 2024 ला कोणता वार असेल?",
                reason: "पायरी १: 2023 हे सामान्य वर्ष आहे -> म्हणून 31 डिसेंबर 2023 ला तोच वार = रविवार -> पायरी २: 1 जानेवारी 2024 (+1 वार) -> अंतिम उत्तर: 31 डिसेंबर = रविवार, 1 जानेवारी 2024 = सोमवार."
              },
              {
                word: "1 जानेवारी 2024 ला सोमवार होता, तर 1 जानेवारी 2025 ला कोणता वार असेल?",
                reason: "पायरी १: 2024 हे लीप वर्ष आहे (यात 29 फेब्रुवारी येते) -> पायरी २: पुढच्या वर्षी +2 वार पुढे जा -> सोमवार + 2 -> अंतिम उत्तर: बुधवार."
              },
              {
                word: "15 मार्च 2024 ला शुक्रवार होता, तर 15 मार्च 2025 ला कोणता वार असेल? (ट्रॅप!)",
                reason: "पायरी १: 2024 जरी लीप वर्ष असले तरी आपण 15 मार्चपासून पुढे मोजतोय (29 फेब्रुवारी आधीच निघून गेली आहे!) -> पायरी २: म्हणून फक्त +1 वार पुढे जा -> शुक्रवार + 1 -> अंतिम उत्तर: शनिवार."
              }
            ],
            traps: ["२९ फेब्रुवारी मध्ये येत असेल तरच +2 घ्या; अन्यथा फक्त +1 घ्या!"]
          }
        ]
      },
      {
        id: "jada_divas_mahine",
        title: "२. जादा दिवस (Odd Days) व एकाच वर्षातील दोन तारखा",
        color: "#0D9488",
        icon: "÷7",
        svgIcon: "branch",
        nodes: [
          {
            title: "दिवस ÷ 7 ची बाकी आणि एकाच वर्षातील समान वाराचे दिवस",
            badge: "१००% PYQ",
            summary: "दोन तारखांमधील एकूण दिवस मोजून त्यांना 7 ने भागा. जी बाकी उरेल तितकेच वार पुढे (भविष्यासाठी +) किंवा मागे (भूतकाळासाठी -) जा!",
            trick: "महाराष्ट्र पोलीस भरतीची सुवर्ण जोडी (नेहमी समान वार): एकाच वर्षात गांधी जयंती (2 ऑक्टोबर), स्वातंत्र्यदिन (15 ऑगस्ट नाही -> 'महाराष्ट्र दिन 1 मे' व 'शिक्षक दिन 5 सप्टेंबर' नाही) — लक्षात ठेवा: २६ जानेवारी (प्रजासत्ताक), १५ ऑगस्ट (स्वातंत्र्य) यांच्यातील फरक तोंडपाठ ठेवा!",
            smartHint: "एकाच सामान्य वर्षात: 26 जानेवारी ते 15 ऑगस्ट = 201 दिवस (201 ÷ 7 -> बाकी 5; म्हणजे 26 जानेवारीला जो वार त्याच्या 2 दिवस आधी 15 ऑगस्ट असतो!). लीप वर्षात 1 दिवस आधी!",
            weakSpotAlert: "समान महिन्यातील तारखा: 1, 8, 15, 22, 29 या तारखांना नेहमी एकच वार असतो! तसेच 31 दिवसांच्या महिन्यात 1, 2, 3 तारखेचे वार महिन्यात '५ वेळा' येतात!",
            rows: [
              ["३१ दिवसांचे महिने (+3)", "जाने, मार्च, मे, जुलै, ऑगस्ट, ऑक्टो, डिसें (७ महिने)"],
              ["३० दिवसांचे महिने (+2)", "एप्रिल, जून, सप्टें, नोव्हें (४ महिने)"],
              ["फेब्रुवारी", "सामान्य = 28 (0 जादा) | लीप = 29 (+1 जादा)"],
              ["गांधी जयंती (2 ऑक्टो) व बालदिन (14 नोव्हें)", "नेहमी समान वारापासून +1 वार (43 दिवस ÷ 7 -> बाकी 1)"]
            ],
            stepByStepExamples: [
              {
                word: "आज सोमवार आहे, तर आजपासून 65 दिवसांनंतर कोणता वार येईल?",
                reason: "पायरी १: 65 ÷ 7 = भागाकार 9, बाकी = 2 जादा दिवस -> पायरी २: सोमवार + 2 वार -> अंतिम उत्तर: बुधवार."
              },
              {
                word: "5 मार्चला मंगळवार असेल, तर त्याच महिन्यातील 29 तारखेला कोणता वार असेल?",
                reason: "पायरी १: दिवसांतील फरक = 29 - 5 = 24 दिवस -> पायरी २: 24 ÷ 7 -> बाकी = 3 -> पायरी ३: मंगळवार + 3 -> अंतिम उत्तर: शुक्रवार."
              },
              {
                word: "एका सामान्य वर्षात 15 ऑगस्टला मंगळवार होता, तर त्याच वर्षी 2 ऑक्टोबरला कोणता वार असेल?",
                reason: "पायरी १: ऑगस्टचे उरलेले (31-15 = 16 -> बाकी 2) + सप्टेंबर (30 -> बाकी 2) + ऑक्टोबर (2) = 6 जादा दिवस -> पायरी २: मंगळवार + 6 (किंवा -1) -> अंतिम उत्तर: सोमवार."
              }
            ],
            traps: ["+6 वार पुढे जाणे म्हणजेच -1 वार मागे येणे (वेळ वाचतो!)"]
          }
        ]
      },
      {
        id: "saman_calendar",
        title: "३. समान कॅलेंडर वर्षे (Same Calendar Year)",
        color: "#D97706",
        icon: "+28",
        svgIcon: "compass",
        nodes: [
          {
            title: "एखाद्या वर्षाचे कॅलेंडर पुन्हा कधी वापरता येईल? (+28 / +6 / +11)",
            badge: "३ सेकंद ट्रिक",
            summary: "दिलेल्या वर्षाच्या शेवटच्या दोन अंकांना 4 ने भागा आणि उरलेल्या बाकीवरून थेट पुढचे समान कॅलेंडर वर्ष काढा!",
            trick: "÷ 4 केल्यावर बाकी 0 (लीप वर्ष) -> +28 वर्षे! बाकी 1 (लीप+1) -> +6 वर्षे! बाकी 2 किंवा 3 -> +11 वर्षे!",
            smartHint: "उदा. 2024 (लीप वर्ष, बाकी 0) चे कॅलेंडर 2024 + 28 = 2052 मध्ये पुन्हा वापरता येईल! 2025 (बाकी 1) चे 2025 + 6 = 2031 मध्ये!",
            weakSpotAlert: "ही ट्रिक एकाच शतकात (उदा. 2001 ते 2099) १००% चालते. मध्ये 1900 सारखे नॉन-लीप शतक आल्यास जादा दिवस मोजावे लागतात.",
            stepByStepExamples: [
              {
                word: "2020 या वर्षाचे कॅलेंडर पुन्हा कोणत्या वर्षी जसेच्या तसे वापरता येईल?",
                reason: "पायरी १: 2020 ÷ 4 -> बाकी 0 (लीप वर्ष) -> ट्रिक: +28 वर्षे -> पायरी २: 2020 + 28 -> अंतिम उत्तर: २०४८."
              },
              {
                word: "2021 या वर्षासारखे समान कॅलेंडर पुढे कोणत्या वर्षी असेल?",
                reason: "पायरी १: 2021 ÷ 4 -> बाकी 1 (लीप + 1) -> ट्रिक: +6 वर्षे -> पायरी २: 2021 + 6 -> अंतिम उत्तर: २०२७."
              },
              {
                word: "2023 चे कॅलेंडर पुन्हा कधी रिपीट होईल?",
                reason: "पायरी १: 2023 ÷ 4 -> बाकी 3 -> ट्रिक: +11 वर्षे -> पायरी २: 2023 + 11 -> अंतिम उत्तर: २०३४."
              }
            ],
            traps: ["बाकी 0 = +28 | बाकी 1 = +6 | बाकी 2 किंवा 3 = +11"]
          }
        ]
      },
      {
        id: "konatyahi_tarikhecha_var",
        title: "४. कोणत्याही तारखेचा वार काढणे (Month Code ट्रिक)",
        color: "#7C3AED",
        icon: "वार",
        svgIcon: "shield",
        nodes: [
          {
            title: "१४४-०२५-०३६-१४६ महिना कोडने कोणत्याही तारखेचा वार",
            badge: "मास्टर ट्रिक",
            summary: "15 ऑगस्ट 1947 किंवा 26 जानेवारी 1950 सारख्या ऐतिहासिक तारखांचा वार काढण्यासाठी १२ महिन्यांचा मोबाईल कोड पाठ करा.",
            trick: "महिना कोड (सामान्य वर्ष): 144 - 025 - 036 - 146 (12² - 5² - 6² - 146)! (लीप वर्षात फक्त जाने = 0, फेब्रु = 3). सूत्र: (तारीख + महिना कोड + वर्षाचे शेवटचे २ अंक + लीप वर्षे + शतक कोड) ÷ 7 ची बाकी!",
            smartHint: "शतक कोड: 1900 साठी = 0 | 2000 साठी = 6. बाकीनुसार वार: 1=रवि, 2=सोम, 3=मंगळ, 4=बुध, 5=गुरु, 6=शुक्र, 0=शनि!",
            weakSpotAlert: "लीप वर्षात फक्त 'जानेवारी किंवा फेब्रुवारी' महिना असेल तरच जाने=0, फेब्रु=3 घ्या! मार्च ते डिसेंबरसाठी लीप वर्षातही कोड बदलत नाही!",
            rows: [
              ["महिना कोड (जाने ते डिसें)", "जाने(1), फेब्रु(4), मार्च(4), एप्रि(0), मे(2), जून(5), जुलै(0), ऑग(3), सप्टें(6), ऑक्टो(1), नोव्हें(4), डिसें(6)"],
              ["शतक कोड", "1900s = 0  |  2000s = 6  |  1800s = 2"],
              ["बाकी -> वार", "1=रवि, 2=सोम, 3=मंगळ, 4=बुध, 5=गुरु, 6=शुक्र, 0=शनि"]
            ],
            stepByStepExamples: [
              {
                word: "15 ऑगस्ट 1947 ला कोणता वार होता?",
                reason: "दिलेली माहिती: तारीख=15, ऑगस्ट कोड=3, वर्ष=47, लीप वर्षे (47÷4)=11, 1900 कोड=0 -> पायरी १: बेरीज = 15 + 3 + 47 + 11 + 0 = 76 -> पायरी २: 76 ÷ 7 -> बाकी = 6 -> पायरी ३: 6 = शुक्रवार -> अंतिम उत्तर: शुक्रवार."
              },
              {
                word: "26 जानेवारी 1950 ला कोणता वार होता?",
                reason: "दिलेली माहिती: तारीख=26, जाने कोड=1, वर्ष=50, लीप (50÷4)=12, 1900 कोड=0 -> पायरी १: 26 + 1 + 50 + 12 + 0 = 89 -> पायरी २: 89 ÷ 7 -> बाकी = 5 -> पायरी ३: 5 = गुरुवार -> अंतिम उत्तर: गुरुवार."
              }
            ],
            traps: ["१५ ऑगस्ट १९४७ = शुक्रवार आणि २६ जानेवारी १९५० = गुरुवार — हे दोन्ही तोंडपाठ ठेवा!"]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "सामान्य वर्ष vs लीप वर्ष",
        leftTitle: "सामान्य वर्ष (उदा. 2023, 1900)",
        rightTitle: "लीप वर्ष (उदा. 2024, 2000)",
        rows: [
          ["एकूण दिवस", "365 दिवस (1 जादा दिवस)", "366 दिवस (2 जादा दिवस)"],
          ["1 जाने. ते 31 डिसें.", "तोच वार असतो", "+1 वार पुढे असतो"],
          ["पुढच्या वर्षी तोच दिवस", "+1 वार पुढे", "+2 वार पुढे (29 फेब्रु. मध्ये असल्यास)"]
        ],
        takeaway: "शतक वर्षासाठी (1700, 1800, 1900, 2000) नेहमी 400 ने भागूनच लीप वर्ष तपासा!"
      }
    ],
    quickCheck: [
      {
        q: "खालीलपैकी कोणते वर्ष लीप वर्ष नाही?",
        o: ["१६००", "१९००", "२०००", "२०२४"],
        a: 1,
        hint: "शतक वर्षाला 400 ने नि:शेष भाग गेला तरच ते लीप वर्ष असते.",
        e: "1900 ला 400 ने नि:शेष भाग जात नाही, म्हणून १९०० हे लीप वर्ष नाही.",
        explanation: "शतक वर्षांसाठी 400 ची कसोटी लागते — 1900 ÷ 400 नि:शेष नाही, म्हणून 1900 सामान्य वर्ष आहे."
      },
      {
        q: "आज गुरुवार आहे, तर आजपासून 50 दिवसांनंतर कोणता वार येईल?",
        o: ["शुक्रवार", "शनिवार", "रविवार", "सोमवार"],
        a: 0,
        hint: "50 ला 7 ने भागा आणि उरलेली बाकी गुरुवारमध्ये मिळवा.",
        e: "50 ÷ 7 = बाकी 1 -> गुरुवार + 1 = शुक्रवार.",
        explanation: "50 ÷ 7 = 7 आठवडे + 1 जादा दिवस -> गुरुवार + 1 = शुक्रवार."
      },
      {
        q: "2024 या लीप वर्षाचे कॅलेंडर पुन्हा कोणत्या वर्षी जसेच्या तसे वापरता येईल?",
        o: ["२०३०", "२०३५", "२०४८", "२०५२"],
        a: 3,
        hint: "लीप वर्षाचे कॅलेंडर दर किती वर्षांनी (+28) पुन्हा येते?",
        e: "2024 + 28 = २०५२.",
        explanation: "लीप वर्षासाठी +28 वर्षे ट्रिक -> 2024 + 28 = २०५२."
      },
      {
        q: "1 जानेवारी 2023 ला रविवार होता, तर 31 डिसेंबर 2023 ला कोणता वार असेल?",
        o: ["शनिवार", "रविवार", "सोमवार", "मंगळवार"],
        a: 1,
        hint: "2023 हे सामान्य वर्ष आहे — सामान्य वर्षाचा पहिला व शेवटचा दिवस कोणता असतो?",
        e: "सामान्य वर्षात 1 जानेवारी आणि 31 डिसेंबरला तोच वार असतो -> रविवार.",
        explanation: "सामान्य वर्षात पहिला दिवस (1 जाने.) व शेवटचा दिवस (31 डिसें.) समान असतो -> रविवार."
      },
      {
        q: "15 ऑगस्ट 1947 (भारताचा स्वातंत्र्यदिन) या दिवशी कोणता वार होता?",
        o: ["गुरुवार", "शुक्रवार", "शनिवार", "रविवार"],
        a: 1,
        hint: "महिना कोड ट्रिक: (15 + 3 + 47 + 11 + 0) ÷ 7 ची बाकी 6 येते.",
        e: "15 ऑगस्ट 1947 ला शुक्रवार होता.",
        explanation: "76 ÷ 7 -> बाकी 6 = शुक्रवार."
      },
      {
        q: "जर 1 जानेवारी 2024 (लीप वर्ष) ला सोमवार होता, तर 1 जानेवारी 2025 ला कोणता वार असेल?",
        o: ["मंगळवार", "बुधवार", "गुरुवार", "रविवार"],
        a: 1,
        hint: "मध्ये 29 फेब्रुवारी 2024 येत असल्याने +2 वार पुढे जा.",
        e: "सोमवार + 2 = बुधवार.",
        explanation: "2024 मध्ये 29 फेब्रुवारी असल्याने 2 जादा दिवस -> सोमवार + 2 = बुधवार."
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
