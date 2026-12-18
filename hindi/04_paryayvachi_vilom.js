/* ============================================================
   04_paryayvachi_vilom.js — हिंदी व्याकरण | अध्याय ४
   पर्यायवाची एवं विलोम शब्द — Animated Root-Suffix Formula SVG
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

  /* HERO ANIMATED JAL-MAGIC PARYAYVACHI GENERATOR SVG */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 210" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<style>.pv-f{stroke-dasharray:7 4;animation:pvF 2.2s linear infinite}@keyframes pvF{to{stroke-dashoffset:-22}}</style>'
    + '<defs><marker id="arPv" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#2563EB"/></marker></defs>'
    + '<rect x="1" y="1" width="698" height="208" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="23" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">1 ट्रिक से 40 पर्यायवाची याद! — "जल" (नीर, वारि, तोय, अंबु) जादू</text>'
    + '<rect x="18" y="64" width="166" height="86" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.8"/>'
    + '<text x="101" y="88" text-anchor="middle" fill="#1D4ED8" font-size="13" font-weight="700">जल (पानी)</text>'
    + '<text x="101" y="110" text-anchor="middle" fill="#0F172A" font-size="11">नीर | वारि | तोय</text>'
    + '<text x="101" y="130" text-anchor="middle" fill="#0F172A" font-size="11">अंबु | पय | सलिल</text>'
    + '<line x1="186" y1="82" x2="254" y2="58" stroke="#2563EB" stroke-width="2.2" class="pv-f" marker-end="url(#arPv)"/>'
    + '<line x1="186" y1="107" x2="254" y2="107" stroke="#2563EB" stroke-width="2.2" class="pv-f" marker-end="url(#arPv)"/>'
    + '<line x1="186" y1="132" x2="254" y2="156" stroke="#2563EB" stroke-width="2.2" class="pv-f" marker-end="url(#arPv)"/>'
    + '<rect x="258" y="38" width="424" height="44" rx="9" fill="#FEF2F2" stroke="#DC2626"/><text x="470" y="57" text-anchor="middle" fill="#B91C1C" font-size="12" font-weight="700">+ "ज" (जन्म लेने वाला) = कमल (Lotus)</text><text x="470" y="74" text-anchor="middle" fill="#0F172A" font-size="11">जलज, नीरज, वारिज, तोयज, अंबुज, पंकज, सरोज</text>'
    + '<rect x="258" y="88" width="424" height="44" rx="9" fill="#F0FDFA" stroke="#0D9488"/><text x="470" y="107" text-anchor="middle" fill="#0F766E" font-size="12" font-weight="700">+ "द" (देने वाला) = बादल (Cloud)</text><text x="470" y="124" text-anchor="middle" fill="#0F172A" font-size="11">जलद, नीरद, वारिद, तोयद, अंबुद, पयोद, मेघ, घन</text>'
    + '<rect x="258" y="138" width="424" height="44" rx="9" fill="#FFFBEB" stroke="#D97706"/><text x="470" y="157" text-anchor="middle" fill="#B45309" font-size="12" font-weight="700">+ "धि / निधि" (धारण करने वाला) = समुद्र (Ocean)</text><text x="470" y="174" text-anchor="middle" fill="#0F172A" font-size="11">जलधि, नीरधि, वारिधि, पयोधि, अंबुधि, रत्नाकर, सिंधु</text>'
    + '</svg>';

  /* BRANCH SVG: VILOM OPPOSITE PAIRS */
  const SVG_VILOM = '<svg viewBox="0 0 680 105" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="1" y="1" width="678" height="103" rx="12" fill="#FFFFFF" stroke="#CBD5E1"/>'
    + '<rect x="14" y="16" width="154" height="72" rx="9" fill="#EFF6FF" stroke="#2563EB"/><text x="91" y="38" text-anchor="middle" fill="#1D4ED8" font-size="11.5" font-weight="700">स्थावर <-> जंगम</text><text x="91" y="58" text-anchor="middle" fill="#0F172A" font-size="10.5">अतिशय महत्वपूर्ण</text><text x="91" y="74" text-anchor="middle" fill="#475569" font-size="10">स्थिर vs चलने वाला</text>'
    + '<rect x="180" y="16" width="154" height="72" rx="9" fill="#F0FDFA" stroke="#0D9488"/><text x="257" y="38" text-anchor="middle" fill="#0F766E" font-size="11.5" font-weight="700">अथ <-> इति</text><text x="257" y="58" text-anchor="middle" fill="#0F172A" font-size="10.5">प्रारंभ <-> समाप्ति</text><text x="257" y="74" text-anchor="middle" fill="#475569" font-size="10">अनुरक्त <-> विरक्त</text>'
    + '<rect x="346" y="16" width="154" height="72" rx="9" fill="#FFFBEB" stroke="#D97706"/><text x="423" y="38" text-anchor="middle" fill="#B45309" font-size="11.5" font-weight="700">उत्कर्ष <-> अपकर्ष</text><text x="423" y="58" text-anchor="middle" fill="#0F172A" font-size="10.5">आकर्षण <-> विकर्षण</text><text x="423" y="74" text-anchor="middle" fill="#475569" font-size="10">आहूत <-> अनाहूत</text>'
    + '<rect x="512" y="16" width="154" height="72" rx="9" fill="#FEF2F2" stroke="#DC2626"/><text x="589" y="38" text-anchor="middle" fill="#B91C1C" font-size="11.5" font-weight="700">तिमिर <-> आलोक</text><text x="589" y="58" text-anchor="middle" fill="#0F172A" font-size="10.5">अंधकार <-> प्रकाश</text><text x="589" y="74" text-anchor="middle" fill="#475569" font-size="10">अर्वाचीन <-> प्राचीन</text>'
    + '</svg>';

  const DATA = {
    id: "hindi_04_paryayvachi_vilom",
    subject: "हिंदी व्याकरण",
    root: {
      title: "पर्यायवाची एवं विलोम शब्द",
      weight: "2–3 प्रश्न (प्रतियोगी परीक्षा)",
      svgIcon: "book",
      diagramSvg: DIAGRAM_SVG,
      core: "प्रकृति, देवता, शरीर व पशु-पक्षियों के Top पर्यायवाची तथा परीक्षा में बार-बार पूछे जाने वाले कठिन विलोम शब्द — ट्रिक व चार्ट सहित!"
    },
    branches: [
      {
        title: "१. प्रकृति एवं आकाश से जुड़े Top पर्यायवाची",
        color: "#2563EB",
        svgIcon: "compass",
        nodes: [
          {
            title: "सूर्य, चंद्रमा, अग्नि, वायु, नदी, पहाड़, रात",
            badge: "१००% हमखास",
            summary: "समान अर्थ वाले शब्दों को पर्यायवाची (समानार्थी) कहते हैं। प्रकृति के शब्द सबसे अधिक पूछे जाते हैं।",
            smartHint: "सूर्य में 'कर/भानु' (दिनकर, भास्कर, रवि, अंशुमाली) | चंद्रमा में 'निशा/शशि' (शशांक, राकेश, इंदु, मयंक) | रात में 'निशा/यामिनी/विभावरी'!",
            weakSpotAlert: "'तरणि' (छोटी इ) = सूर्य होता है, जबकि 'तरणी' (बड़ी ई) = नाव होती है! और 'अनिल' = हवा, 'अनल' = आग — इसमें छात्र हमेशा फँसते हैं!",
            rows: [
              ["सूर्य", "दिनकर, दिवाकर, भास्कर, रवि, मार्तंड, सविता, अंशुमाली"],
              ["चंद्रमा", "शशि, राकेश, मयंक, सुधांशु, हिमांशु, इंदु, रजनीश"],
              ["अग्नि (आग)", "अनल, पावक, दहन, कृशानु, हुताशन, वैश्वानर"],
              ["वायु (हवा)", "अनिल, पवन, समीर, मारुत, बयार, वात"],
              ["नदी / पहाड़", "नदी: सरिता, तटिनी, निर्झरिणी | पहाड़: गिरी, अचल, नग, भूधर"],
              ["रात्रि / बिजली", "रात्रि: निशा, रजनी, यामिनी, विभावरी | बिजली: दामिनी, चपला, सौदामिनी, तड़ित"]
            ],
            stepByStepExamples: [
              { word: "'सौदामिनी' और 'तड़ित' किसके पर्यायवाची हैं?", reason: "आकाश में चमकने वाली -> उत्तर: बिजली (विद्युत)।" },
              { word: "'हुताशन' और 'कृशानु' किसके पर्यायवाची हैं?", reason: "यज्ञ/आहुति से संबंधित -> उत्तर: अग्नि (आग)।" }
            ]
          }
        ]
      },
      {
        title: "२. देवता, मनुष्य व पशु-पक्षी के प्रमुख पर्यायवाची",
        color: "#0D9488",
        svgIcon: "target",
        nodes: [
          {
            title: "गणेश, सरस्वती, इंद्र, कामदेव, घोड़ा, सिंह, साँप",
            badge: "सुपर हिट PYQ",
            summary: "प्रतियोगी परीक्षाओं में कामदेव (मनोज, अनंग), घोड़ा (हय, तुरंग, घोटक), सिंह (मृगेंद्र, शार्दूल) और साँप (भुजंग, पन्नग) बार-बार पूछे जाते हैं।",
            smartHint: "कामदेव = मन से जुड़े नाम (मनोज, मन्मथ, अनंग, रतिपति)। घोड़ा = 'अश्व, हय, बाजि, तुरंग, घोटक, सैंधव'।",
            weakSpotAlert: "'द्विज' के कई अर्थ होते हैं: पक्षी, दाँत, ब्राह्मण और चंद्रमा! 'सारंग' के भी अनेक अर्थ (मोर, साँप, हिरण) होते हैं।",
            rows: [
              ["सरस्वती / लक्ष्मी", "भारती, शारदा, वीणापाणि, वागीश्वरी | रमा, इंदिरा, कमला, पद्मा"],
              ["इंद्र / कामदेव", "देवेंद्र, सुरेश, पुरंदर, शक्र | अनंग, मनोज, मदन, कंदर्प, रतिपति"],
              ["घोड़ा / हाथी", "अश्व, हय, तुरंग, बाजि, घोटक | गज, कुंजर, मतंग, करी, हस्ती"],
              ["सिंह (शेर) / साँप", "मृगेंद्र, शार्दूल, केसरी, वनराज | अहि, भुजंग, नाग, विषधर, पन्नग, उरग"],
              ["पक्षी / भँवरा", "खग, विहग, द्विज, नभचर | भ्रमर, अलि, मधुप, षट्पद, भृंग"]
            ],
            stepByStepExamples: [
              { word: "'शार्दूल' और 'मृगेंद्र' किसके पर्यायवाची हैं?", reason: "जंगल का राजा -> उत्तर: सिंह (शेर)।" },
              { word: "'षट्पद' और 'अलि' किसके पर्यायवाची हैं?", reason: "छह पैरों वाला व फूलों का रस पीने वाला -> उत्तर: भँवरा (भ्रमर)।" }
            ]
          }
        ]
      },
      {
        title: "३. सर्वाधिक पूछे जाने वाले विलोम शब्द (Antonyms)",
        color: "#D97706",
        svgIcon: "compare",
        branchSvg: SVG_VILOM,
        nodes: [
          {
            title: "Top 25 कठिन व परीक्षा-फेवरेट विलोम जोड़े",
            badge: "१००% हमखास",
            summary: "विलोम बनाते समय हमेशा सजातीय नियम लागू होता है — तत्सम का विलोम तत्सम, और तद्भव का विलोम तद्भव ही होता है!",
            smartHint: "जैसे 'राजा' का विलोम 'रंक' (या प्रजा/रानी), 'अमृत' का 'विष', 'अनुराग' का 'विराग', 'ऋजु' (सीधा) का 'वक्र' (टेढ़ा)!",
            weakSpotAlert: "'सृष्टि' का विलोम 'प्रलय' है, 'आमिष' (मांसाहारी) का 'निरामिष' है, और 'अभिज्ञ' (जानकार) का विलोम 'अनभिज्ञ' है!",
            rows: [
              ["स्थावर / जंगम", "ऋजु (सीधा) / वक्र (टेढ़ा)"],
              ["अर्वाचीन / प्राचीन", "आलोक (प्रकाश) / तिमिर (अंधकार)"],
              ["अथ / इति", "उत्कर्ष / अपकर्ष | उन्नति / अवनति"],
              ["अनुराग / विराग", "अभिज्ञ / अनभिज्ञ | विज्ञ / अज्ञ"],
              ["सृष्टि / प्रलय", "आमिष / निरामिष | संकीर्ण / विस्तीर्ण"],
              ["कृतज्ञ / कृतघ्न", "उन्मूलन / रोपण | इहलोक / परलोक"]
            ],
            stepByStepExamples: [
              { word: "'ऋजु' शब्द का सही विलोम क्या होगा?", reason: "ऋजु का अर्थ 'सीधा' होता है -> इसलिए इसका विलोम 'वक्र' (टेढ़ा) होगा।" },
              { word: "'स्थावर' का विलोम क्या है?", reason: "स्थावर = एक जगह स्थिर, जंगम = जो चल सके -> उत्तर: जंगम।" }
            ]
          }
        ]
      },
      {
        title: "४. श्रुतिसम भिन्नार्थक शब्द (अनल-अनिल जैसे जोड़े)",
        color: "#7C3AED",
        svgIcon: "layers",
        nodes: [
          {
            title: "सुनने में समान पर अर्थ में भिन्न शब्द",
            badge: "बोनस अंक",
            summary: "कुछ शब्द उच्चारण में लगभग एक जैसे होते हैं पर एक मात्रा या अक्षर से अर्थ पूरा बदल जाता है।",
            smartHint: "ट्रिक: 'अनल' (नल से पानी निकलता है जो आग बुझाता है) = आग | 'अनिल' = हवा! 'अलि' (छोटी इ) = भँवरा | 'आली' (बड़ी ई) = सखी!",
            weakSpotAlert: "'अंश' (श) = भाग/हिस्सा, जबकि 'अंस' (स) = कंधा होता है!",
            rows: [
              ["अनल / अनिल", "आग / हवा"],
              ["अलि / आली", "भँवरा / सखी (सहेली)"],
              ["अंश / अंस", "हिस्सा (भाग) / कंधा"],
              ["अवधि / अवधी", "समय-सीमा / एक भाषा (बोली)"],
              ["कुल / कूल", "वंश (या योग) / किनारा (तट)"]
            ],
            stepByStepExamples: [
              { word: "'कुल' और 'कूल' शब्द-युग्म का सही अर्थ क्या है?", reason: "छोटा उ (कुल) = वंश/योग, बड़ा ऊ (कूल) = नदी का किनारा।" }
            ]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "अनल vs अनिल और जलज vs जलद vs जलधि",
        leftTitle: "शब्द",
        rightTitle: "सही अर्थ (कभी न भूलें)",
        rows: [
          ["अनल / अनिल", "अनल = अग्नि (आग) | अनिल = वायु (हवा)"],
          ["जलज / जलद / जलधि", "जलज = कमल | जलद = बादल | जलधि = समुद्र"]
        ],
        takeaway: "ज = कमल, द = बादल, धि = समुद्र — एक सूत्र से 40 पर्यायवाची पक्के!"
      }
    ],
    quickCheck: [
      {
        q: "'स्थावर' शब्द का सही विलोम क्या है?",
        o: ["सचल", "जंगम", "चेतन", "चंचल"],
        a: 1,
        hint: "स्थावर (स्थिर) का तत्सम विलोम जो चल सके।",
        e: "स्थावर का विलोम 'जंगम' होता है।",
        explanation: "स्थावर (अचल/स्थिर) का सटीक विलोम 'जंगम' (चलने योग्य) है।"
      },
      {
        q: "निम्नलिखित में से कौन-सा शब्द 'कमल' का पर्यायवाची नहीं है?",
        o: ["नीरज", "वारिज", "जलद", "अंबुज"],
        a: 2,
        hint: "अंत में 'ज' वाले कमल हैं; 'द' वाला क्या होता है?",
        e: "'जलद' बादल का पर्यायवाची है (जल देने वाला)।",
        explanation: "नीरज, वारिज, अंबुज = कमल; जलद (द = देने वाला) = बादल।"
      },
      {
        q: "'अनिल' और 'अनल' शब्द-युग्म का सही अर्थ क्रमशः क्या है?",
        o: ["आग और हवा", "हवा और आग", "पानी और आग", "हवा और पानी"],
        a: 1,
        hint: "अनल = आग; अनिल = हवा। प्रश्न में क्रम ध्यान से देखें!",
        e: "अनिल = हवा, अनल = आग।",
        explanation: "अनिल का अर्थ वायु (हवा) तथा अनल का अर्थ अग्नि (आग) होता है।"
      },
      {
        q: "'ऋजु' शब्द का विलोम क्या होगा?",
        o: ["सरल", "सीधा", "वक्र", "कठोर"],
        a: 2,
        hint: "ऋजु का अर्थ 'सीधा' होता है, इसका उल्टा 'टेढ़ा' का तत्सम शब्द चुनें।",
        e: "ऋजु का विलोम 'वक्र' होता है।",
        explanation: "ऋजु (सीधा) <-> वक्र (टेढ़ा) परीक्षा का अत्यंत प्रसिद्ध विलोम युग्म है।"
      },
      {
        q: "'शार्दूल' किसका पर्यायवाची शब्द है?",
        o: ["हाथी", "घोड़ा", "सिंह (शेर)", "हिरण"],
        a: 2,
        hint: "मृगेंद्र, केसरी और वनराज भी इसी के पर्यायवाची हैं।",
        e: "'शार्दूल' सिंह (शेर) का पर्यायवाची है।",
        explanation: "शार्दूल, मृगेंद्र, केसरी, पंचानन — ये सभी सिंह के पर्यायवाची हैं।"
      },
      {
        q: "'अर्वाचीन' शब्द का सही विलोम क्या है?",
        o: ["नवीन", "प्राचीन", "आधुनिक", "नूतन"],
        a: 1,
        hint: "अर्वाचीन का अर्थ 'नया/आधुनिक' होता है।",
        e: "अर्वाचीन का विलोम 'प्राचीन' होता है।",
        explanation: "अर्वाचीन (नया) का ठीक विलोम प्राचीन (पुराना) होता है।"
      }
    ]
  };

  const CSS = `
  .pbm{--bg:#f8fafc;--card:#ffffff;--tx:#0f172a;--mut:#475569;font-family:system-ui,"Noto Sans Devanagari",sans-serif;color:var(--tx);background:var(--bg);padding:14px;max-width:780px;margin:auto;border-radius:16px;border:1px solid #e2e8f0}
  .pbm *{box-sizing:border-box}
  .pbm-ico{display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;flex-shrink:0}
  .pbm-ico svg{width:100%;height:100%}
  .pbm-root{text-align:center;padding:18px 14px;border-radius:16px;background:linear-gradient(135deg,#9d174d,#db2777);color:#ffffff;margin-bottom:8px}
  .pbm-root-h{display:inline-flex;align-items:center;justify-content:center;gap:10px;margin:0 0 8px}
  .pbm-root-h .pbm-ico{width:24px;height:24px;color:#fde047}
  .pbm-root h1{margin:0;font-size:21px;color:#ffffff}
  .pbm-root .w{display:inline-flex;align-items:center;gap:6px;background:#fde047;color:#0f172a;font-weight:700;font-size:12px;padding:3px 11px;border-radius:99px}
  .pbm-root .w .pbm-ico{width:14px;height:14px;color:#0f172a}
  .pbm-root p{margin:8px 0 0;font-size:14px;color:#fce7f3;line-height:1.55}
  .pbm-diagram,.pbm-branch-svg{margin:10px 0 8px;padding:8px;border-radius:14px;background:#ffffff;border:1px solid #cbd5e1;overflow-x:auto}
  .pbm-trunk{width:3px;height:18px;margin:0 auto;background:linear-gradient(#db2777,#cbd5e1)}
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
      txt.append(h("strong", "", "स्मार्ट ट्रिक: "), document.createTextNode(n.smartHint || n.trick));
      box.append(svgEl("hint"), txt);
      body.append(box);
    }
    if (n.weakSpotAlert) {
      const wb = h("div", "pbm-weak-box");
      const txt = h("div");
      txt.append(h("strong", "", "सावधान (परीक्षा जाल): "), document.createTextNode(n.weakSpotAlert));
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
      sh.append(svgEl("steps"), document.createTextNode("हल किए गए उदाहरण"));
      st.append(sh);
      n.stepByStepExamples.forEach(function (ex) {
        const item = h("div", "pbm-step-item");
        item.append(h("span", "pbm-step-w", ex.word), h("span", "pbm-step-r", ex.reason));
        st.append(item);
      });
      body.append(st);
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
    hdr.append(svgEl("compare"), document.createTextNode("अंतर समझें — Confusion Buster"));
    sec.append(hdr);
    list.forEach(function (c) {
      const card = h("div", "pbm-cb-card");
      card.append(h("h3", "", c.title));
      const tbl = h("table", "pbm-cb-tbl");
      const trh = h("tr");
      trh.append(h("th", "", "बिंदु"), h("th", "", c.leftTitle), h("th", "", c.rightTitle));
      tbl.append(trh);
      c.rows.forEach(function (r) {
        const tr = h("tr");
        tr.append(h("td", "", r[0]), h("td", "", r[1]), h("td", "", r[2]));
        tbl.append(tr);
      });
      card.append(tbl);
      if (c.takeaway) card.append(h("div", "pbm-cb-key", "परीक्षा मंत्र: " + c.takeaway));
      sec.append(card);
    });
    return sec;
  }
  function buildQuickCheck(list) {
    const box = h("section", "pbm-qc");
    const hdr = h("h2", "pbm-qc-h");
    hdr.append(svgEl("check"), document.createTextNode("Quick Check — परीक्षा अभ्यास (" + list.length + " प्रश्न)"));
    box.append(hdr);
    list.forEach(function (item, i) {
      const q = h("div", "pbm-q");
      q.append(h("p", "", (i + 1) + ". " + item.q));
      if (item.hint) {
        const hb = h("button", "pbm-hint-btn");
        hb.type = "button";
        hb.append(svgEl("hint"), document.createTextNode("हिंट देखें"));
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
    if (!container) return console.warn("PBMindMap: container not found");
    if (!document.getElementById("pbm-style-hindi")) {
      const s = document.createElement("style");
      s.id = "pbm-style-hindi";
      s.textContent = CSS;
      document.head.appendChild(s);
    }
    container.textContent = "";
    const wrap = h("div", "pbm");
    const root = h("div", "pbm-root");
    const rh = h("div", "pbm-root-h");
    rh.append(svgEl(data.root.svgIcon || "book"), h("h1", "", data.root.title));
    const w = h("span", "w");
    w.append(svgEl("target"), document.createTextNode("परीक्षा भार: " + data.root.weight));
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
      if (b.branchSvg || b.visualSvg) {
        const bsvg = h("div", "pbm-branch-svg");
        bsvg.innerHTML = b.branchSvg || b.visualSvg;
        br.append(bsvg);
      }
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
