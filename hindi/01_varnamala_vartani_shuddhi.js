/* ============================================================
   01_varnamala_vartani_shuddhi.js — हिंदी व्याकरण | अध्याय १
   वर्णमाला एवं वर्तनी शुद्धि — Animated White-Theme SVG Mind-Map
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

  /* HERO ANIMATED SVG: 52 HINDI VARNAMALA BREAKDOWN */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 210" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<style>.hn-f{stroke-dasharray:7 4;animation:hnF 2.3s linear infinite}@keyframes hnF{to{stroke-dashoffset:-22}}</style>'
    + '<defs><marker id="arHn1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#2563EB"/></marker></defs>'
    + '<rect x="1" y="1" width="698" height="208" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<rect x="190" y="14" width="320" height="36" rx="9" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.8"/>'
    + '<text x="350" y="37" text-anchor="middle" fill="#1D4ED8" font-size="13.5" font-weight="700">हिंदी वर्णमाला — कुल 52 वर्ण (देवनागरी लिपि)</text>'
    + '<line x1="260" y1="50" x2="102" y2="82" stroke="#2563EB" stroke-width="2" class="hn-f" marker-end="url(#arHn1)"/>'
    + '<line x1="330" y1="50" x2="270" y2="82" stroke="#2563EB" stroke-width="2" class="hn-f" marker-end="url(#arHn1)"/>'
    + '<line x1="380" y1="50" x2="436" y2="82" stroke="#2563EB" stroke-width="2" class="hn-f" marker-end="url(#arHn1)"/>'
    + '<line x1="440" y1="50" x2="598" y2="82" stroke="#2563EB" stroke-width="2" class="hn-f" marker-end="url(#arHn1)"/>'
    + '<rect x="18" y="86" width="160" height="104" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.6"/>'
    + '<text x="98" y="106" text-anchor="middle" fill="#0F766E" font-size="12" font-weight="700">स्वर (11) + अयोगवाह (2)</text>'
    + '<text x="98" y="126" text-anchor="middle" fill="#0F172A" font-size="10.5">ह्रस्व (4): अ, इ, उ, ऋ</text>'
    + '<text x="98" y="146" text-anchor="middle" fill="#0F172A" font-size="10.5">दीर्घ (7): आ, ई, ऊ, ए, ऐ, ओ, औ</text>'
    + '<text x="98" y="168" text-anchor="middle" fill="#0F766E" font-size="10.5" font-weight="700">अयोगवाह: अं, अः</text>'
    + '<rect x="190" y="86" width="160" height="104" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.6"/>'
    + '<text x="270" y="106" text-anchor="middle" fill="#B45309" font-size="12" font-weight="700">स्पर्श व्यंजन (25)</text>'
    + '<text x="270" y="126" text-anchor="middle" fill="#0F172A" font-size="10.5">क-वर्ग (कंठ्य) | च-वर्ग (तालव्य)</text>'
    + '<text x="270" y="146" text-anchor="middle" fill="#0F172A" font-size="10.5">ट-वर्ग (मूर्धन्य) | त-वर्ग (दंत्य)</text>'
    + '<text x="270" y="168" text-anchor="middle" fill="#B45309" font-size="10.5" font-weight="700">प-वर्ग (ओष्ठ्य) + ड़, ढ़ (2)</text>'
    + '<rect x="362" y="86" width="150" height="104" rx="10" fill="#F5F3FF" stroke="#7C3AED" stroke-width="1.6"/>'
    + '<text x="437" y="106" text-anchor="middle" fill="#6D28D9" font-size="12" font-weight="700">अंतःस्थ (4) + ऊष्म (4)</text>'
    + '<text x="437" y="128" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="700">अंतःस्थ: य, र, ल, व</text>'
    + '<text x="437" y="150" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="700">ऊष्म: श, ष, स, ह</text>'
    + '<text x="437" y="172" text-anchor="middle" fill="#475569" font-size="10">कुल मूल व्यंजन = 33</text>'
    + '<rect x="524" y="86" width="158" height="104" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.6"/>'
    + '<text x="603" y="106" text-anchor="middle" fill="#B91C1C" font-size="12" font-weight="700">संयुक्त व्यंजन (4)</text>'
    + '<text x="603" y="128" text-anchor="middle" fill="#0F172A" font-size="11">क्ष = क् + ष | त्र = त् + र</text>'
    + '<text x="603" y="150" text-anchor="middle" fill="#0F172A" font-size="11">ज्ञ = ज् + ञ | श्र = श् + र</text>'
    + '<text x="603" y="172" text-anchor="middle" fill="#B91C1C" font-size="10" font-weight="700">11+2+25+2+4+4+4 = 52!</text>'
    + '</svg>';

  /* BRANCH SVG: VARTANI SHUDDHI TRAPS */
  const SVG_VARTANI = '<svg viewBox="0 0 680 108" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="1" y="1" width="678" height="106" rx="12" fill="#FFFFFF" stroke="#CBD5E1"/>'
    + '<rect x="14" y="16" width="154" height="74" rx="9" fill="#FEF2F2" stroke="#DC2626"/><text x="91" y="38" text-anchor="middle" fill="#B91C1C" font-size="11" font-weight="700">अशुद्ध -> शुद्ध</text><text x="91" y="58" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="700">कवयित्री (शुद्ध)</text><text x="91" y="76" text-anchor="middle" fill="#475569" font-size="10">कवियित्री गलत है!</text>'
    + '<rect x="180" y="16" width="154" height="74" rx="9" fill="#EFF6FF" stroke="#2563EB"/><text x="257" y="38" text-anchor="middle" fill="#1D4ED8" font-size="11" font-weight="700">अशुद्ध -> शुद्ध</text><text x="257" y="58" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="700">उज्ज्वल (दो आधे ज्)</text><text x="257" y="76" text-anchor="middle" fill="#475569" font-size="10">उज्जवल गलत है!</text>'
    + '<rect x="346" y="16" width="154" height="74" rx="9" fill="#F0FDFA" stroke="#0D9488"/><text x="423" y="38" text-anchor="middle" fill="#0F766E" font-size="11" font-weight="700">अशुद्ध -> शुद्ध</text><text x="423" y="58" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="700">आशीर्वाद (वा पर रेफ)</text><text x="423" y="76" text-anchor="middle" fill="#475569" font-size="10">आर्शीवाद गलत है!</text>'
    + '<rect x="512" y="16" width="154" height="74" rx="9" fill="#FFFBEB" stroke="#D97706"/><text x="589" y="38" text-anchor="middle" fill="#B45309" font-size="11" font-weight="700">अशुद्ध -> शुद्ध</text><text x="589" y="58" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="700">श्रृंगार -> शृंगार</text><text x="589" y="76" text-anchor="middle" fill="#475569" font-size="10">संन्यासी (बिंदु + न्)</text>'
    + '</svg>';

  const DATA = {
    id: "hindi_01_varnamala_vartani_shuddhi",
    subject: "हिंदी व्याकरण",
    root: {
      title: "वर्णमाला एवं वर्तनी शुद्धि",
      weight: "2–3 प्रश्न (प्रतियोगी परीक्षा)",
      svgIcon: "book",
      diagramSvg: DIAGRAM_SVG,
      core: "हिंदी वर्णमाला के 52 वर्ण, उच्चारण स्थान (क-च-ट-त-प = क-ता-मू-दं-ओ), अल्पप्राण-महाप्राण, अघोष-सघोष और सर्वाधिक पूछे जाने वाले शुद्ध वर्तनी शब्द!"
    },
    branches: [
      {
        title: "१. स्वर, व्यंजन और उच्चारण स्थान (KTMDO ट्रिक)",
        color: "#2563EB",
        svgIcon: "layers",
        nodes: [
          {
            title: "52 वर्णों का वर्गीकरण व उच्चारण स्थान चार्ट",
            badge: "१००% महत्वपूर्ण",
            summary: "भाषा की सबसे छोटी इकाई 'ध्वनि' या 'वर्ण' है। हिंदी में कुल 52 वर्ण हैं जिनमें 11 स्वर और 33 मूल व्यंजन होते हैं।",
            smartHint: "उच्चारण स्थान ट्रिक 'क-ता-मू-दं-ओ' (KTMDO): क-वर्ग = कंठ्य | च-वर्ग = तालव्य | ट-वर्ग = मूर्धन्य | त-वर्ग = दंत्य | प-वर्ग = ओष्ठ्य!",
            weakSpotAlert: "हिंदी में 'अं' और 'अः' स्वर नहीं बल्कि 'अयोगवाह' हैं। संयुक्त व्यंजन 'ज्ञ' = ज् + ञ से बनता है (ग् + य से नहीं!)।",
            rows: [
              ["ह्रस्व स्वर (4) / दीर्घ स्वर (7)", "अ, इ, उ, ऋ | आ, ई, ऊ, ए, ऐ, ओ, औ"],
              ["अर्धस्वर / लुंठित / पार्श्विक", "अर्धस्वर: य, व | लुंठित: र | पार्श्विक: ल"],
              ["उत्क्षिप्त / द्विगुण व्यंजन (2)", "ड़, ढ़ (इनसे किसी शब्द की शुरुआत नहीं होती)"],
              ["संयुक्त व्यंजन (4)", "क्ष (क्+ष), त्र (त्+र), ज्ञ (ज्+ञ), श्र (श्+र)"]
            ],
            stepByStepExamples: [
              { word: "'च, छ, ज, झ' का उच्चारण स्थान क्या है?", reason: "ट्रिक KTMDO में दूसरा वर्ग (च-वर्ग) -> T (तालव्य) -> उत्तर: तालु (तालव्य)।" },
              { word: "'क्ष' वर्ण किन दो वर्णों के योग से बनता है?", reason: "आधा क् + ष = क्ष (इसीलिए शब्दकोश में 'क्ष' का स्थान 'क' के ठीक बाद आता है)।" }
            ]
          }
        ]
      },
      {
        title: "२. अल्पप्राण-महाप्राण और अघोष-सघोष (घोषत्व)",
        color: "#0D9488",
        svgIcon: "branch",
        nodes: [
          {
            title: "1-3-5 (अल्पप्राण) vs 2-4 (महाप्राण) शॉर्टकट",
            badge: "5 सेकंड ट्रिक",
            summary: "उच्चारण में कम वायु निकले तो 'अल्पप्राण' और अधिक वायु (हकार जैसी ध्वनि) निकले तो 'महाप्राण' कहलाता है।",
            smartHint: "नंबर ट्रिक याद रखें: अल्पप्राण = वर्ग का 1, 3, 5वाँ वर्ण + य,र,ल,व | महाप्राण = वर्ग का 2, 4था वर्ण + श,ष,स,ह | अघोष = 1, 2 + श,ष,स | सघोष = 3, 4, 5 + सभी स्वर + य,र,ल,व,ह!",
            weakSpotAlert: "'ह' ऊष्म व्यंजन होते हुए भी 'सघोष' है, जबकि श, ष, स 'अघोष' हैं — परीक्षा में 'ह' पर ही सबसे ज्यादा फँसाया जाता है!",
            rows: [
              ["अल्पप्राण (कम वायु)", "प्रत्येक वर्ग का 1, 3, 5 (क, ग, ङ) + य, र, ल, व + सभी स्वर"],
              ["महाप्राण (अधिक वायु)", "प्रत्येक वर्ग का 2, 4 (ख, घ) + श, ष, स, ह"],
              ["अघोष (कंपन नहीं)", "प्रत्येक वर्ग का 1, 2 (क, ख) + श, ष, स"],
              ["सघोष / घोष (कंपन होता है)", "प्रत्येक वर्ग का 3, 4, 5 (ग, घ, ङ) + सभी स्वर + य, र, ल, व, ह"]
            ],
            stepByStepExamples: [
              { word: "'घ' वर्ण किस श्रेणी में आता है?", reason: "क(1) ख(2) ग(3) घ(4) -> 4था वर्ण है, इसलिए 'महाप्राण' और 'सघोष' दोनों है।" },
              { word: "'क' और 'ख' घोषत्व के आधार पर क्या हैं?", reason: "वर्ग के पहले दो वर्ण (1, 2) हमेशा 'अघोष' होते हैं।" }
            ]
          }
        ]
      },
      {
        title: "३. वर्तनी शुद्धि (सबसे अधिक पूछे जाने वाले शुद्ध शब्द)",
        color: "#DC2626",
        svgIcon: "target",
        branchSvg: SVG_VARTANI,
        nodes: [
          {
            title: "Top 15 परीक्षा-फेवरेट शुद्ध-अशुद्ध शब्द",
            badge: "हमखास 1–2 प्रश्न",
            summary: "हिंदी परीक्षाओं में वर्तनी शुद्धि के शब्द बार-बार दोहराए जाते हैं — विशेषकर कवयित्री, उज्ज्वल, आशीर्वाद, संन्यासी और ज्योत्स्ना।",
            smartHint: "प्रत्यय 'इक' नियम: किसी शब्द में 'इक' प्रत्यय जुड़ते ही पहला स्वर दीर्घ हो जाता है! जैसे: समाज + इक = सामाजिक, व्यवहार + इक = व्यावहारिक, सप्ताह + इक = साप्ताहिक।",
            weakSpotAlert: "'कवयित्री' (व पर कोई मात्रा नहीं!), 'उज्ज्वल' (दोनों ज आधे), 'अहल्या' (अहिल्या गलत है!), और 'अंत्याक्षरी' (अंताक्षरी गलत है) — इन्हें लिखकर पक्का करें!",
            rows: [
              ["कवियित्री (गलत) -> कवयित्री (शुद्ध)", "उज्जवल (गलत) -> उज्ज्वल (शुद्ध)"],
              ["आर्शीवाद (गलत) -> आशीर्वाद (शुद्ध)", "संसारिक (गलत) -> सांसारिक (शुद्ध)"],
              ["अहिल्या (गलत) -> अहल्या (शुद्ध)", "सन्यासी (गलत) -> संन्यासी (शुद्ध)"],
              ["ज्योत्सना (गलत) -> ज्योत्स्ना (शुद्ध)", "वाल्मिकी (गलत) -> वाल्मीकि (शुद्ध)"],
              ["अनाधिकार (गलत) -> अनधिकार (शुद्ध)", "उपरोक्त (गलत) -> उपर्युक्त (शुद्ध)"]
            ],
            stepByStepExamples: [
              { word: "व्यवहार + इक = ?", reason: "'इक' प्रत्यय नियम से प्रथम वर्ण 'व्य' दीर्घ होकर 'व्या' बनेगा -> शुद्ध शब्द: व्यावहारिक।" },
              { word: "अन् + अधिकार = ?", reason: "'अन्' उपसर्ग में 'अ' मिलने से 'न' पूरा होता है ('ना' नहीं) -> शुद्ध शब्द: अनधिकार।" }
            ]
          }
        ]
      },
      {
        title: "४. हिंदी शब्दकोश क्रम व लिपि तथ्य",
        color: "#7C3AED",
        svgIcon: "shield",
        nodes: [
          {
            title: "देवनागरी लिपि, राजभाषा (अनुच्छेद 343) व शब्दकोश क्रम",
            badge: "बोनस अंक",
            summary: "संविधान के अनुच्छेद 343 के अनुसार संघ की राजभाषा हिंदी और लिपि देवनागरी है। 14 सितंबर को 'राष्ट्रीय हिंदी दिवस' मनाया जाता है।",
            smartHint: "हिंदी शब्दकोश में अनुस्वार (अं) सबसे पहले आता है, और संयुक्त व्यंजन अपने मूल अक्षर के ठीक बाद आते हैं (क्ष -> क के बाद, त्र -> त के बाद, ज्ञ -> ज के बाद)।",
            weakSpotAlert: "राष्ट्रीय हिंदी दिवस 14 सितंबर को होता है, जबकि विश्व हिंदी दिवस 10 जनवरी को मनाया जाता है!",
            rows: [
              ["राजभाषा अनुच्छेद", "अनुच्छेद 343 (14 सितंबर 1949 को स्वीकृत)"],
              ["शब्दकोश में 'क्ष' का स्थान", "'क' वर्ण के ठीक बाद"],
              ["शब्दकोश में 'ज्ञ' का स्थान", "'ज' वर्ण के ठीक बाद"]
            ],
            stepByStepExamples: [
              { word: "हिंदी शब्दकोश में 'क्ष' का क्रम किस वर्ण के बाद आता है?", reason: "क्ष = क् + ष -> इसलिए 'क' वर्ण के बाद आता है।" }
            ]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "अल्पप्राण vs महाप्राण (वर्ग तालिका)",
        leftTitle: "अल्पप्राण (1, 3, 5)",
        rightTitle: "महाप्राण (2, 4)",
        rows: [
          ["क-वर्ग उदाहरण", "क, ग, ङ", "ख, घ"],
          ["अन्य व्यंजन", "अंतःस्थ (य, र, ल, व)", "ऊष्म (श, ष, स, ह)"]
        ],
        takeaway: "विषम संख्या (1,3,5) = अल्पप्राण | सम संख्या (2,4) = महाप्राण!"
      }
    ],
    quickCheck: [
      {
        q: "निम्नलिखित में से शुद्ध वर्तनी वाला शब्द चुनिए:",
        o: ["कवियित्री", "कवयित्री", "कवियत्री", "कविइत्री"],
        a: 1,
        hint: "'व' पर कोई मात्रा नहीं होती, 'य' पर छोटी 'इ' की मात्रा होती है।",
        e: "शुद्ध वर्तनी 'कवयित्री' है।",
        explanation: "कवि का स्त्रीलिंग शुद्ध रूप 'कवयित्री' होता है।"
      },
      {
        q: "शुद्ध वर्तनी का चयन कीजिए:",
        o: ["उज्वल", "उज्जवल", "उज्ज्वल", "उज्ज्वल्"],
        a: 2,
        hint: "उत् + ज्वल से संधि बनती है — दोनों 'ज' आधे होते हैं!",
        e: "'उज्ज्वल' (उत् + ज्वल) शुद्ध रूप है।",
        explanation: "व्यंजन संधि उत् + ज्वल = उज्ज्वल (दोनों ज आधे) होता है।"
      },
      {
        q: "'ज्ञ' संयुक्त व्यंजन किन दो वर्णों के मेल से बना है?",
        o: ["ग् + य", "ज् + ञ", "ज् + न", "द् + य"],
        a: 1,
        hint: "च-वर्ग के तीसरे और पाँचवें वर्ण का मेल।",
        e: "ज्ञ = ज् + ञ।",
        explanation: "संयुक्त व्यंजन ज्ञ का निर्माण ज् + ञ से होता है।"
      },
      {
        q: "'ट, ठ, ड, ढ' का उच्चारण स्थान कौन-सा है?",
        o: ["कंठ्य", "तालव्य", "मूर्धन्य", "दंत्य"],
        a: 2,
        hint: "KTMDO ट्रिक में तीसरा स्थान (M) याद कीजिए।",
        e: "ट-वर्ग का उच्चारण स्थान 'मूर्धा' (मूर्धन्य) है।",
        explanation: "क-कंठ्य, च-तालव्य, ट-मूर्धन्य, त-दंत्य, प-ओष्ठ्य।"
      },
      {
        q: "निम्न में से कौन-सा वर्ण 'अघोष' और 'महाप्राण' दोनों है?",
        o: ["क", "ख", "ग", "घ"],
        a: 1,
        hint: "अघोष (1, 2) और महाप्राण (2, 4) में कॉमन संख्या = 2!",
        e: "'ख' वर्ग का दूसरा वर्ण है, अतः अघोष और महाप्राण दोनों है।",
        explanation: "वर्ग का 2रा वर्ण (ख, छ, ठ, थ, फ) हमेशा अघोष व महाप्राण होता है।"
      },
      {
        q: "राष्ट्रीय हिंदी दिवस प्रतिवर्ष कब मनाया जाता है?",
        o: ["10 जनवरी", "26 जनवरी", "14 सितंबर", "15 अगस्त"],
        a: 2,
        hint: "14 सितंबर 1949 को हिंदी को राजभाषा का दर्जा मिला था।",
        e: "14 सितंबर को राष्ट्रीय हिंदी दिवस मनाया जाता है।",
        explanation: "14 सितंबर 1949 को संविधान सभा ने हिंदी को राजभाषा स्वीकार किया था।"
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
