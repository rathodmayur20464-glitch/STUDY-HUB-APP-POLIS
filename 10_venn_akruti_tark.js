/* ============================================================
   10_venn_akruti_tark.js — पोलीस भरती | बुद्धिमत्ता | प्रकरण १०
   वेन आकृती व तर्क-अनुमान (Venn Diagrams & Syllogism SVG Mind-Map)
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

  /* WHITE-THEME VENN DIAGRAM & SYLLOGISM ARROW SVG DIAGRAM */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 220" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<defs>'
    + '<marker id="arrB10" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#2563EB"/></marker>'
    + '<marker id="arrT10" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#0D9488"/></marker>'
    + '<marker id="arrR10" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#DC2626"/></marker>'
    + '</defs>'
    + '<rect x="1" y="1" width="698" height="218" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="23" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">वेन आकृती व तर्क-अनुमान — ३ मुख्य संबंध (सर्व, काही, कोणताही नाही)</text>'
    + '<rect x="18" y="38" width="212" height="168" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.5"/>'
    + '<text x="124" y="56" text-anchor="middle" fill="#1D4ED8" font-size="12" font-weight="700">१. सर्व A हे B आहेत (All)</text>'
    + '<circle cx="124" cy="116" r="46" fill="#FFFFFF" stroke="#2563EB" stroke-width="2"/>'
    + '<circle cx="124" cy="126" r="24" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/>'
    + '<text x="124" y="88" text-anchor="middle" fill="#1D4ED8" font-size="11.5" font-weight="700">B</text>'
    + '<text x="124" y="130" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="700">A</text>'
    + '<line x1="124" y1="168" x2="124" y2="180" stroke="#2563EB" stroke-width="1.8" marker-end="url(#arrB10)"/>'
    + '<text x="124" y="196" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="600">आतून बाहेर: सर्व व काही सत्य</text>'
    + '<rect x="244" y="38" width="212" height="168" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5"/>'
    + '<text x="350" y="56" text-anchor="middle" fill="#0F766E" font-size="12" font-weight="700">२. काही A हे B आहेत (Some)</text>'
    + '<circle cx="324" cy="116" r="36" fill="#FFFFFF" fill-opacity="0.85" stroke="#0D9488" stroke-width="2"/>'
    + '<circle cx="376" cy="116" r="36" fill="#CCFBF1" fill-opacity="0.65" stroke="#0F766E" stroke-width="2"/>'
    + '<text x="308" y="120" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="700">A</text>'
    + '<text x="392" y="120" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="700">B</text>'
    + '<line x1="350" y1="158" x2="350" y2="178" stroke="#0D9488" stroke-width="1.8" marker-end="url(#arrT10)"/>'
    + '<text x="350" y="196" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="600">दोन्हीकडून फक्त "काही" सत्य</text>'
    + '<rect x="470" y="38" width="212" height="168" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.5"/>'
    + '<text x="576" y="56" text-anchor="middle" fill="#B91C1C" font-size="12" font-weight="700">३. कोणताही A, B नाही (No)</text>'
    + '<circle cx="528" cy="116" r="30" fill="#FFFFFF" stroke="#DC2626" stroke-width="2"/>'
    + '<circle cx="624" cy="116" r="30" fill="#FEE2E2" stroke="#DC2626" stroke-width="2"/>'
    + '<line x1="560" y1="116" x2="592" y2="116" stroke="#DC2626" stroke-width="2" stroke-dasharray="3 2" marker-end="url(#arrR10)"/>'
    + '<text x="576" y="108" text-anchor="middle" fill="#DC2626" font-size="12" font-weight="700">X</text>'
    + '<text x="528" y="120" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="700">A</text>'
    + '<text x="624" y="120" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="700">B</text>'
    + '<text x="576" y="196" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="600">दोन्ही वर्तुळे पूर्ण वेगळी!</text>'
    + '</svg>';

  const DATA = {
    id: "10_venn_akruti_tark",
    subject: "बुद्धिमत्ता",
    root: {
      title: "वेन आकृती व तर्क-अनुमान (Venn Diagrams & Syllogism)",
      weight: "2–3 प्रश्न हमखास (पोलीस भरती)",
      svgIcon: "layers",
      diagramSvg: DIAGRAM_SVG,
      core: "वेन आकृतीत दिलेल्या शब्दांचे वास्तव संबंध ओळखायचे असतात, तर तर्क-अनुमानात (Syllogism) वास्तवाचा विचार न करता फक्त दिलेल्या विधानावरून वर्तुळे काढून १००% निश्चित निष्कर्ष शोधायचा असतो."
    },
    branches: [
      {
        title: "१. तार्किक वेन आकृती (३ घटकांमधील संबंध)",
        color: "#2563EB",
        svgIcon: "layers",
        nodes: [
          {
            title: "पोलीस भरतीतील ६ सर्वाधिक विचारल्या जाणाऱ्या वेन आकृत्या",
            badge: "१००% हमखास",
            summary: "तीन शब्दांमधील संबंध ओळखताना नेहमी २-२ शब्दांची जोडी घ्या आणि त्यांना विचारा — 'सर्व आहेत का?', 'काही आहेत का?', की 'काहीच संबंध नाही?'.",
            smartHint: "तीनही शब्द एकात एक (जिल्हा < राज्य < देश) असतील तर ३ एकात एक वर्तुळे. तिन्हींचा काही संबंध नसेल (वाघ, पेन, खुर्ची) तर ३ वेगळी वर्तुळे. एका मोठ्या वर्गात दोन वेगळे गट (फळे -> आंबा, केळी) असतील तर मोठ्या वर्तुळात दोन वेगळी वर्तुळे!",
            weakSpotAlert: "'डॉक्टर, स्त्रिया, माता' किंवा 'भाऊ, पती, पुरुष' अशा शब्दांत विद्यार्थी चुकतात. लक्षात ठेवा: सर्व माता या स्त्रियाच असतात (आत वर्तुळ), पण काही स्त्रिया व काही माता डॉक्टर असू शकतात (छेदणारे वर्तुळ)!",
            rows: [
              ["एकात एक ३ वर्तुळे", "सेकंद, मिनिट, तास | पुणे, महाराष्ट्र, भारत"],
              ["मोठ्यात २ वेगळी वर्तुळे", "प्राणी -> कुत्रा, मांजर | धातू -> लोखंड, सोने"],
              ["मोठ्यात २ छेदणारी वर्तुळे", "पुरुष -> वडील, डॉक्टर | स्त्रिया -> बहीण, शिक्षिका"],
              ["तिन्ही पूर्ण वेगळी", "सफरचंद, कार, शिक्षक | तांबे, कागद, तार"],
              ["साखळी (A-B-C छेदणारी)", "गायक, नर्तक, खेळाडू (तिन्ही एकमेकांना छेदणारे)"]
            ],
            stepByStepExamples: [
              {
                word: "उदा. १: 'भारत, महाराष्ट्र, मुंबई' साठी योग्य वेन आकृती कोणती?",
                reason: "पायरी १: मुंबई पूर्णपणे महाराष्ट्रात आहे -> पायरी २: महाराष्ट्र पूर्णपणे भारतात आहे -> अंतिम उत्तर: एकात एक ३ समकेंद्री वर्तुळे (मुंबई < महाराष्ट्र < भारत)."
              },
              {
                word: "उदा. २: 'फळे, आंबा, बटाटा' साठी योग्य वेन आकृती कोणती?",
                reason: "पायरी १: सर्व आंबे ही फळे आहेत (आंबा वर्तुळ फळांच्या आत) -> पायरी २: बटाटा ही भाजी आहे, फळ नाही (वेगळे वर्तुळ) -> अंतिम उत्तर: एकात एक २ वर्तुळे आणि १ वर्तुळ बाहेर."
              },
              {
                word: "उदा. ३: 'शिक्षक, लेखक, पुरुष' यांसाठी योग्य वेन आकृती कोणती?",
                reason: "पायरी १: काही शिक्षक लेखक असू शकतात, काही पुरुष शिक्षक व लेखक दोन्ही असू शकतात -> अंतिम उत्तर: तिन्ही वर्तुळे एकमेकांना छेदणारी (तिन्हीचा सामाईक मध्यभाग)."
              }
            ]
          }
        ]
      },
      {
        title: "२. संख्यात्मक वेन आकृती (आकृतीवरून संख्या शोधणे)",
        color: "#0D9488",
        svgIcon: "target",
        nodes: [
          {
            title: "फक्त (Only), दोन्ही (Both) आणि एकूण (Total) ओळखणे",
            badge: "सोपे व पक्के गुण",
            summary: "चौरस = शिक्षक, वर्तुळ = खेळाडू, त्रिकोण = गायक अशा आकृतीमध्ये विविध अंक दिलेले असतात. प्रश्न नीट वाचून हव्या असलेल्या आकारांचा सामाईक भाग शोधायचा असतो.",
            smartHint: "'फक्त' (Only) हा शब्द असेल तर इतर आकारातील अंक अजिबात घ्यायचे नाहीत. पण 'फक्त' शब्द नसेल (उदा. 'खेळाडू व गायक किती?') तर तिसऱ्या आकारातील सामाईक अंकसुद्धा बेरजेत घ्यायचा!",
            weakSpotAlert: "सर्वांत मोठी चूक 'फक्त' शब्द दुर्लक्षित केल्याने होते! 'किती शिक्षक खेळाडू आहेत?' = चौरस व वर्तुळाचा पूर्ण सामाईक भाग (त्रिकोणातील अंक धरून). 'फक्त शिक्षक व खेळाडू किती?' = त्रिकोणातील अंक वगळून!",
            rows: [
              ["फक्त A (Only A)", "फक्त A च्या आकारात असणारा, बाकी कोणालाही न स्पर्श करणारा अंक"],
              ["A आणि B दोन्ही", "A व B च्या सामाईक भागातील सर्व अंकांची बेरीज"],
              ["फक्त A आणि B (C नाही)", "A व B मध्ये असणारा पण C च्या बाहेर असणारा अंक"],
              ["तिन्ही गुण असणारे", "तीनही आकारांच्या मधोमध असलेला एकच सामाईक अंक"]
            ],
            stepByStepExamples: [
              {
                word: "उदा. १: वर्गात ५० विद्यार्थी आहेत. ३० जण क्रिकेट, २५ जण कबड्डी आणि १० जण दोन्ही खेळ खेळतात. किती जण कोणताच खेळ खेळत नाहीत?",
                reason: "पायरी १: किमान एक खेळ खेळणारे = क्रिकेट + कबड्डी − दोन्ही = 30 + 25 − 10 = 45 -> पायरी २: कोणताच खेळ न खेळणारे = 50 − 45 = 5 विद्यार्थी."
              },
              {
                word: "उदा. २: वरील उदाहरणात 'फक्त क्रिकेट' खेळणारे विद्यार्थी किती?",
                reason: "पायरी १: एकूण क्रिकेट = 30, दोन्ही खेळ = 10 -> पायरी २: फक्त क्रिकेट = 30 − 10 = 20 विद्यार्थी."
              },
              {
                word: "उदा. ३: चौरस=पोलीस, वर्तुळ=पदवीधर, त्रिकोण=खेळाडू. चौरस+वर्तुळात 7 आहे आणि तिन्हीत 4 आहे. 'किती पोलीस पदवीधर आहेत?'",
                reason: "पायरी १: इथे 'फक्त' शब्द नाही -> पायरी २: चौरस व वर्तुळातील दोन्ही सामाईक अंक घ्या = 7 + 4 = 11 पोलीस पदवीधर आहेत."
              }
            ]
          }
        ]
      },
      {
        title: "३. तर्क व अनुमान — विधाने व निष्कर्ष (Syllogism)",
        color: "#7C3AED",
        svgIcon: "branch",
        nodes: [
          {
            title: "आतून बाहेर (All & Some) आणि बाहेरून आत (फक्त Some) नियम",
            badge: "अतिशय महत्त्वाचे",
            summary: "या प्रश्नात दिलेली विधाने कितीही विचित्र वाटली (उदा. 'सर्व कुत्रे मांजरी आहेत') तरी ती १००% खरी मानायची आणि त्यावरून वेन आकृती काढून निष्कर्ष तपासायचे.",
            smartHint: "सोनेरी नियम: (१) एकात एक वर्तुळात आतल्याकडून बाहेर जाताना 'सर्व' व 'काही' दोन्ही सत्य. (२) बाहेरून आत येताना फक्त 'काही' सत्य, 'सर्व' चूक! (३) सकारात्मक विधानांमधून नकारात्मक ('नाही') निष्कर्ष कधीच सत्य येत नाही.",
            weakSpotAlert: "दोन वर्तुळे एकमेकांना स्पर्श करत नसतील (त्यांचा थेट संबंध दिला नसेल), तर त्यांच्याबद्दल 'काही आहेत' हे चूक असते आणि 'कोणताही नाही' हे सुद्धा निश्चितपणे चूकच असते!",
            rows: [
              ["सर्व A हे B आहेत", "आतून बाहेर: सर्व A, B आहेत (सत्य) | बाहेरून आत: काही B, A आहेत (सत्य)"],
              ["काही A हे B आहेत", "काही B हे A आहेत (सत्य) | सर्व A, B आहेत (चूक)"],
              ["कोणताही A, B नाही", "कोणताही B, A नाही (सत्य) | काही A, B नाहीत (सत्य)"],
              ["सकारात्मक विधाने", "विधान सकारात्मक असेल तर 'नाही' असलेला निष्कर्ष नेहमी चूक!"]
            ],
            stepByStepExamples: [
              {
                word: "उदा. १: विधाने — (1) सर्व पेन पेन्सिली आहेत. (2) सर्व पेन्सिली पुस्तके आहेत. निष्कर्ष — (I) सर्व पेन पुस्तके आहेत. (II) काही पुस्तके पेन आहेत.",
                reason: "पायरी १: आकृती = पेन < पेन्सिली < पुस्तके -> पायरी २: (I) आतून बाहेर = सर्व पेन पुस्तके आहेत (सत्य) -> पायरी ३: (II) बाहेरून आत = काही पुस्तके पेन आहेत (सत्य) -> अंतिम उत्तर: दोन्ही निष्कर्ष (I व II) सत्य."
              },
              {
                word: "उदा. २: विधाने — (1) काही फुले झाडे आहेत. (2) सर्व झाडे पाने आहेत. निष्कर्ष — (I) काही फुले पाने आहेत. (II) सर्व पाने झाडे आहेत.",
                reason: "पायरी १: फुले व झाडे छेदतात आणि झाडे पानांच्या आत आहेत -> पायरी २: फुलांचा जो भाग झाडात आहे तो पानातही आला, म्हणून (I) सत्य -> पायरी ३: बाहेरून आत 'सर्व' चालत नाही, म्हणून (II) चूक -> अंतिम उत्तर: फक्त निष्कर्ष I सत्य."
              },
              {
                word: "उदा. ३: विधाने — (1) सर्व टेबल खुर्च्या आहेत. (2) कोणतीही खुर्ची पलंग नाही. निष्कर्ष — (I) कोणताही टेबल पलंग नाही.",
                reason: "पायरी १: टेबल हे खुर्च्यांच्या आत आहेत आणि खुर्च्यांचा पलंगाशी संबंध नाही -> पायरी २: म्हणून टेबलचाही पलंगाशी संबंध नाही -> अंतिम उत्तर: निष्कर्ष I सत्य."
              }
            ]
          }
        ]
      },
      {
        title: "४. 'यापैकी एक किंवा दुसरा' नियम (Either-Or Case)",
        color: "#D97706",
        svgIcon: "shield",
        nodes: [
          {
            title: "Either I or II कधी निवडायचे? (३ अटी)",
            badge: "मास्टर ट्रिक",
            summary: "कधीकधी दोन्ही निष्कर्ष स्वतंत्रपणे चूक असतात, पण त्यातील एक नक्कीच खरा असावा लागतो (जसे की 'काही A, B आहेत' आणि 'कोणताही A, B नाही'). यालाच 'एकतर I किंवा II' म्हणतात.",
            smartHint: "Either-Or च्या ३ पक्क्या अटी: (१) दोन्ही निष्कर्ष स्वतंत्रपणे चूक असावेत, (२) दोन्हीतील दोन्ही शब्द (Subject-Predicate) सारखे असावेत, (३) एक निष्कर्ष होकारार्थी ('काही') व दुसरा नकारार्थी ('कोणताही नाही') असावा!",
            weakSpotAlert: "'सर्व A, B आहेत' आणि 'कोणताही A, B नाही' या जोडीसाठी Either-Or नियम लागू होत नाही! फक्त 'काही + कोणताही नाही' किंवा 'सर्व + काही नाही' साठीच लागू होतो.",
            rows: [
              ["अट १", "दोन्ही निष्कर्ष वैयक्तिकरीत्या चूक (निश्चित नाहीत)"],
              ["अट २", "दोन्ही निष्कर्षांतील दोन घटक (उदा. पेन आणि पुस्तक) समान"],
              ["अट ३ (पूरक जोडी)", "काही A, B आहेत + कोणताही A, B नाही = Either I or II"]
            ],
            stepByStepExamples: [
              {
                word: "उदा. १: विधाने — (1) काही कप प्लेट आहेत. (2) काही प्लेट चमचे आहेत. निष्कर्ष — (I) काही कप चमचे आहेत. (II) कोणताही कप चमचा नाही.",
                reason: "पायरी १: कप आणि चमचे यांचा थेट संबंध नाही, म्हणून I आणि II दोन्ही स्वतंत्रपणे चूक -> पायरी २: दोन्हीत शब्द समान (कप, चमचे) आणि जोडी 'काही + कोणताही नाही' आहे -> अंतिम उत्तर: एकतर निष्कर्ष I किंवा II सत्य."
              },
              {
                word: "उदा. २: वरीलच विधानांवर निष्कर्ष — (I) सर्व कप चमचे आहेत. (II) कोणताही कप चमचा नाही.",
                reason: "पायरी १: 'सर्व + कोणताही नाही' ही Either-Or ची पूरक जोडी नाही -> अंतिम उत्तर: दोन्ही निष्कर्ष असत्य (Neither I nor II)."
              }
            ]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "तार्किक वेन आकृती vs तर्क-अनुमान (Syllogism)",
        leftTitle: "वेन आकृती (Venn Diagram)",
        rightTitle: "तर्क-अनुमान (Syllogism)",
        rows: [
          ["आधार", "सामान्य ज्ञान व वास्तव संबंध", "फक्त दिलेल्या विधानांवर आधारित"],
          ["वास्तविकता", "खरे वास्तव तपासायचे (उदा. आंबा फळ आहे)", "वास्तव विसरायचे ('सर्व आंबे दगड आहेत' खरे माना)"],
          ["उत्तर प्रकार", "योग्य वर्तुळांची आकृती निवडणे", "कोणता निष्कर्ष सत्य आहे ते निवडणे"]
        ],
        takeaway: "वेन आकृतीत तुमचे सामान्य ज्ञान वापरा; Syllogism मध्ये तुमचे सामान्य ज्ञान बाजूला ठेवा!"
      },
      {
        title: "आतून बाहेर vs बाहेरून आत (एकात एक वर्तुळ)",
        leftTitle: "आतून बाहेर (A -> B)",
        rightTitle: "बाहेरून आत (B -> A)",
        rows: [
          ["'सर्व' (All)", "१००% सत्य (सर्व A हे B आहेत)", "नेहमी चूक (सर्व B हे A आहेत — चूक)"],
          ["'काही' (Some)", "१००% सत्य (काही A हे B आहेत)", "१००% सत्य (काही B हे A आहेत)"]
        ],
        takeaway: "बाहेरून आत येताना फक्त 'काही' (Some) पास होते; 'सर्व' (All) फेल होते!"
      }
    ],
    quickCheck: [
      {
        q: "'वाघ, सिंह, प्राणी' या शब्दांसाठी खालीलपैकी कोणती वेन आकृती अचूक आहे? (पोलीस भरती PYQ)",
        o: ["एकात एक तीन वर्तुळे", "एका मोठ्या वर्तुळात दोन वेगवेगळी वर्तुळे", "तीन पूर्णपणे वेगळी वर्तुळे", "तीन एकमेकांना छेदणारी वर्तुळे"],
        a: 1,
        hint: "वाघ आणि सिंह दोन्ही प्राणी आहेत, पण वाघ हा सिंह नसतो.",
        e: "प्राणी हे मोठे वर्तुळ व त्यात वाघ आणि सिंह ही दोन वेगळी वर्तुळे.",
        explanation: "वाघ व सिंह वेगळे आहेत पण दोन्ही प्राण्यांच्या वर्गात येतात, म्हणून मोठ्या वर्तुळात दोन वेगळी वर्तुळे."
      },
      {
        q: "विधाने: (1) सर्व फुलपाखरे पक्षी आहेत. (2) सर्व पक्षी प्राणी आहेत. निष्कर्ष: (I) सर्व फुलपाखरे प्राणी आहेत. (II) सर्व प्राणी फुलपाखरे आहेत.",
        o: ["फक्त निष्कर्ष I सत्य", "फक्त निष्कर्ष II सत्य", "दोन्ही सत्य", "दोन्ही असत्य"],
        a: 0,
        hint: "आतून बाहेर 'सर्व' सत्य असते; बाहेरून आत 'सर्व' चूक असते!",
        e: "फुलपाखरे < पक्षी < प्राणी. म्हणून फक्त I सत्य.",
        explanation: "आतून बाहेर (फुलपाखरे -> प्राणी) 'सर्व' सत्य आहे; बाहेरून आत (प्राणी -> फुलपाखरे) 'सर्व' चूक आहे."
      },
      {
        q: "एका गटात ६० विद्यार्थी आहेत. ३५ जण मराठी, ३० जण हिंदी आणि १५ जण दोन्ही भाषा बोलतात. किती विद्यार्थी यापैकी एकही भाषा बोलत नाहीत?",
        o: ["5", "10", "15", "20"],
        a: 1,
        hint: "किमान एक भाषा = 35 + 30 − 15 काढा आणि 60 मधून वजा करा.",
        e: "35 + 30 − 15 = 50; म्हणून 60 − 50 = 10.",
        explanation: "किमान एक भाषा बोलणारे = 35 + 30 − 15 = 50. एकही न बोलणारे = 60 − 50 = 10."
      },
      {
        q: "विधाने: (1) काही मुले खेळाडू आहेत. (2) सर्व खेळाडू हुशार आहेत. निष्कर्ष: (I) काही मुले हुशार आहेत. (II) काही हुशार मुले आहेत.",
        o: ["फक्त I सत्य", "फक्त II सत्य", "दोन्ही I व II सत्य", "दोन्ही असत्य"],
        a: 2,
        hint: "मुले व खेळाडू छेदतात आणि सर्व खेळाडू हुशार वर्तुळात आहेत.",
        e: "मुलांचा काही भाग हुशारमध्ये आला, म्हणून दोन्हीकडून 'काही' सत्य.",
        explanation: "मुले व हुशार ही वर्तुळे छेदतात, त्यामुळे 'काही मुले हुशार' व 'काही हुशार मुले' दोन्ही सत्य आहेत."
      },
      {
        q: "'चोर, गुन्हेगार, न्यायाधीश' यांसाठी योग्य वेन आकृती कोणती? (पोलीस भरती PYQ)",
        o: ["एकात एक ३ वर्तुळे", "गुन्हेगाराच्या आत चोर आणि न्यायाधीश पूर्ण वेगळे वर्तुळ", "तिन्ही छेदणारी वर्तुळे", "तिन्ही वेगळी वर्तुळे"],
        a: 1,
        hint: "सर्व चोर गुन्हेगार असतात, पण न्यायाधीश गुन्हेगार नसतो.",
        e: "चोर हे गुन्हेगाराच्या आत, आणि न्यायाधीश बाहेर स्वतंत्र वर्तुळात.",
        explanation: "सर्व चोर गुन्हेगार वर्गात येतात, तर न्यायाधीश पूर्णपणे वेगळा वर्ग आहे."
      },
      {
        q: "विधाने: (1) काही पेन रबर आहेत. (2) काही रबर पेन्सिली आहेत. निष्कर्ष: (I) काही पेन पेन्सिली आहेत. (II) कोणताही पेन पेन्सिल नाही.",
        o: ["फक्त I सत्य", "फक्त II सत्य", "एकतर I किंवा II सत्य", "दोन्ही असत्य"],
        a: 2,
        hint: "पेन व पेन्सिलचा थेट संबंध नाही, पण 'काही + कोणताही नाही' ही पूरक जोडी आहे!",
        e: "Either-Or च्या तिन्ही अटी पूर्ण होतात -> एकतर I किंवा II सत्य.",
        explanation: "दोन्ही स्वतंत्रपणे चूक, शब्द समान आणि 'काही + कोणताही नाही' जोडी असल्याने एकतर I किंवा II सत्य."
      },
      {
        q: "विधाने: (1) सर्व मांजरी कुत्रे आहेत. (2) कोणताही कुत्रा वाघ नाही. निष्कर्ष: (I) कोणतीही मांजर वाघ नाही.",
        o: ["निष्कर्ष I निश्चित सत्य", "निष्कर्ष I असत्य", "सांगता येत नाही", "यापैकी नाही"],
        a: 0,
        hint: "बाहेरच्या वर्तुळाचा (कुत्रे) वाघाशी संबंध नाही, तर आतल्या (मांजरी) चाही नसतो.",
        e: "मांजरी कुत्र्यांच्या आत असल्याने वाघाशी त्यांचा शून्य संबंध -> I सत्य.",
        explanation: "सर्व मांजरी कुत्र्यांच्या वर्तुळात आहेत आणि कुत्र्याचा वाघाशी संबंध नसल्याने कोणतीही मांजर वाघ नाही हे सत्य आहे."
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
