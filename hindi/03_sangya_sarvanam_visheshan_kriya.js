/* ============================================================
   03_sangya_sarvanam_visheshan_kriya.js — हिंदी व्याकरण | अध्याय ३
   संज्ञा-सर्वनाम-विशेषण-क्रिया — Animated Vikari Shabd & Kaal SVG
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

  /* HERO ANIMATED 4 VIKARI SHABD & KAAL TIMELINE SVG */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 215" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<style>.vk-f{stroke-dasharray:7 4;animation:vkF 2.3s linear infinite}@keyframes vkF{to{stroke-dashoffset:-22}}</style>'
    + '<defs><marker id="arVk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#7C3AED"/></marker></defs>'
    + '<rect x="1" y="1" width="698" height="213" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="23" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">चार विकारी शब्द (संज्ञा, सर्वनाम, विशेषण, क्रिया) व काल-रेखा</text>'
    + '<rect x="18" y="38" width="156" height="96" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.6"/>'
    + '<text x="96" y="58" text-anchor="middle" fill="#1D4ED8" font-size="12" font-weight="700">१. संज्ञा (5 भेद)</text>'
    + '<text x="96" y="78" text-anchor="middle" fill="#0F172A" font-size="10.5">व्यक्ति, जाति, भाव</text>'
    + '<text x="96" y="96" text-anchor="middle" fill="#0F172A" font-size="10.5">समूह, द्रव्यवाचक</text>'
    + '<text x="96" y="118" text-anchor="middle" fill="#1D4ED8" font-size="10" font-weight="700">उदा: राम, नदी, मिठास</text>'
    + '<rect x="188" y="38" width="156" height="96" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.6"/>'
    + '<text x="266" y="58" text-anchor="middle" fill="#0F766E" font-size="12" font-weight="700">२. सर्वनाम (6 भेद)</text>'
    + '<text x="266" y="78" text-anchor="middle" fill="#0F172A" font-size="10.5">कुल 11 मूल सर्वनाम</text>'
    + '<text x="266" y="96" text-anchor="middle" fill="#0F172A" font-size="10.5">मैं, तू, आप, यह, वह</text>'
    + '<text x="266" y="118" text-anchor="middle" fill="#0F766E" font-size="10" font-weight="700">निजवाचक: स्वयं/आप</text>'
    + '<rect x="358" y="38" width="156" height="96" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.6"/>'
    + '<text x="436" y="58" text-anchor="middle" fill="#B45309" font-size="12" font-weight="700">३. विशेषण (4 भेद)</text>'
    + '<text x="436" y="78" text-anchor="middle" fill="#0F172A" font-size="10.5">गुण, संख्या, परिमाण</text>'
    + '<text x="436" y="96" text-anchor="middle" fill="#0F172A" font-size="10.5">सार्वनामिक विशेषण</text>'
    + '<text x="436" y="118" text-anchor="middle" fill="#B45309" font-size="10" font-weight="700">प्रविशेषण: बहुत सुंदर</text>'
    + '<rect x="528" y="38" width="154" height="96" rx="10" fill="#F5F3FF" stroke="#7C3AED" stroke-width="1.6"/>'
    + '<text x="605" y="58" text-anchor="middle" fill="#6D28D9" font-size="12" font-weight="700">४. क्रिया (2 मुख्य भेद)</text>'
    + '<text x="605" y="78" text-anchor="middle" fill="#0F172A" font-size="10.5">सकर्मक (कर्म सहित)</text>'
    + '<text x="605" y="96" text-anchor="middle" fill="#0F172A" font-size="10.5">अकर्मक (कर्म रहित)</text>'
    + '<text x="605" y="118" text-anchor="middle" fill="#6D28D9" font-size="10" font-weight="700">प्रेरणार्थक: लिखवाना</text>'
    + '<rect x="18" y="148" width="664" height="52" rx="10" fill="#FEF2F2" stroke="#DC2626"/>'
    + '<text x="350" y="167" text-anchor="middle" fill="#B91C1C" font-size="11.5" font-weight="700">काल (Tense) प्रवाह — भूतकाल (6 भेद)  --->  वर्तमानकाल (5 भेद)  --->  भविष्यकाल (3 भेद)</text>'
    + '<line x1="180" y1="184" x2="520" y2="184" stroke="#7C3AED" stroke-width="2" class="vk-f" marker-end="url(#arVk)"/>'
    + '</svg>';

  /* BRANCH SVG: SAKARMAK vs AKARMAK TEST */
  const SVG_KRIYA = '<svg viewBox="0 0 680 105" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="1" y="1" width="678" height="103" rx="12" fill="#FFFFFF" stroke="#CBD5E1"/>'
    + '<rect x="16" y="16" width="314" height="72" rx="9" fill="#EFF6FF" stroke="#2563EB"/><text x="173" y="38" text-anchor="middle" fill="#1D4ED8" font-size="12" font-weight="700">सकर्मक क्रिया ("क्या" का उत्तर मिले)</text><text x="173" y="58" text-anchor="middle" fill="#0F172A" font-size="11">राम पुस्तक पढ़ता है -> क्या पढ़ता है? = पुस्तक</text><text x="173" y="76" text-anchor="middle" fill="#475569" font-size="10">खाना, पीना, लिखना, पढ़ना, तोड़ना</text>'
    + '<rect x="350" y="16" width="314" height="72" rx="9" fill="#FFFBEB" stroke="#D97706"/><text x="507" y="38" text-anchor="middle" fill="#B45309" font-size="12" font-weight="700">अकर्मक क्रिया ("क्या" का उत्तर न मिले)</text><text x="507" y="58" text-anchor="middle" fill="#0F172A" font-size="11">पक्षी उड़ते हैं -> क्या उड़ते हैं? (उत्तर नहीं!)</text><text x="507" y="76" text-anchor="middle" fill="#475569" font-size="10">हँसना, रोना, सोना, दौड़ना, उड़ना</text>'
    + '</svg>';

  const DATA = {
    id: "hindi_03_sangya_sarvanam_visheshan_kriya",
    subject: "हिंदी व्याकरण",
    root: {
      title: "संज्ञा-सर्वनाम-विशेषण-क्रिया",
      weight: "2–3 प्रश्न (प्रतियोगी परीक्षा)",
      svgIcon: "layers",
      diagramSvg: DIAGRAM_SVG,
      core: "संज्ञा के 5 भेद, सर्वनाम के 6 भेद (11 मूल सर्वनाम), विशेषण के 4 भेद (व प्रविशेषण), और क्रिया (सकर्मक-अकर्मक व काल) — 100% सरल हिंदी में!"
    },
    branches: [
      {
        title: "१. संज्ञा (Noun — 5 भेद) व कारक (8 भेद)",
        color: "#2563EB",
        svgIcon: "book",
        nodes: [
          {
            title: "संज्ञा के 5 भेद व भाववाचक संज्ञा पहचान",
            badge: "हमखास प्रश्न",
            summary: "किसी व्यक्ति, वस्तु, स्थान या भाव के नाम को संज्ञा कहते हैं। अर्थ के आधार पर संज्ञा के 5 भेद हैं।",
            smartHint: "जिसे छू न सकें केवल महसूस करें = भाववाचक (मिठास, बुढ़ापा, बचपन, ईमानदारी)! पूरी जाति का बोध = जातिवाचक (नदी, शहर, लड़का); विशेष नाम = व्यक्तिवाचक (गंगा, दिल्ली, राम)।",
            weakSpotAlert: "कारक में 'से' चिह्न दो जगह आता है: साधन के लिए 'करण कारक' (चाकू से काटा) और अलग होने के लिए 'अपादान कारक' (पेड़ से पत्ता गिरा)!",
            rows: [
              ["व्यक्तिवाचक / जातिवाचक", "हिमालय, गंगा (व्यक्ति) | पर्वत, नदी (जाति)"],
              ["भाववाचक संज्ञा", "मित्रता, बुढ़ापा, मिठास, लंबाई, जवानी"],
              ["समूहवाचक / द्रव्यवाचक", "सेना, कक्षा, गुच्छा | सोना, दूध, पानी, घी"],
              ["प्रमुख कारक विभक्ति", "कर्ता(ने), कर्म(को), करण(से-साधन), अपादान(से-अलग), अधिकरण(में/पर)"]
            ],
            stepByStepExamples: [
              { word: "'पेड़ से पत्ता गिरा' में कौन-सा कारक है?", reason: "पत्ता पेड़ से अलग हो रहा है -> उत्तर: अपादान कारक।" },
              { word: "'बुढ़ापा' किस प्रकार की संज्ञा है?", reason: "अवस्था/भाव का बोध (दिखाई नहीं देता, अनुभव होता है) -> भाववाचक संज्ञा।" }
            ]
          }
        ]
      },
      {
        title: "२. सर्वनाम (Pronoun — 6 भेद, 11 मूल सर्वनाम)",
        color: "#0D9488",
        svgIcon: "branch",
        nodes: [
          {
            title: "पुरुषवाचक, निश्चय, अनिश्चय, संबंध, प्रश्न व निजवाचक",
            badge: "अति महत्वपूर्ण",
            summary: "संज्ञा के स्थान पर प्रयुक्त होने वाले शब्द सर्वनाम कहलाते हैं। हिंदी में कुल 11 मूल सर्वनाम हैं (मैं, तू, आप, यह, वह, जो, सो, कौन, क्या, कोई, कुछ)।",
            smartHint: "पहचान ट्रिक: निश्चय = यह/वह | अनिश्चय = कोई/कुछ | संबंध = जो-सो | निजवाचक = आप ही, स्वयं, खुद ('मैं अपना काम आप कर लूँगा')!",
            weakSpotAlert: "'आप' का प्रयोग दो तरह होता है: आदर के लिए 'मध्यम पुरुषवाचक' (आप बैठिए), और स्वयं के लिए 'निजवाचक' (वह आप चला गया)!",
            rows: [
              ["पुरुषवाचक (3 उपभेद)", "उत्तम (मैं/हम), मध्यम (तू/तुम/आप), अन्य (वह/वे)"],
              ["निश्चयवाचक / अनिश्चयवाचक", "यह मेरी किताब है | दरवाजे पर कोई खड़ा है"],
              ["संबंधवाचक / निजवाचक", "जो करेगा सो भरेगा | मैं स्वयं पढ़ लूँगा"]
            ],
            stepByStepExamples: [
              { word: "'दाल में कुछ काला है' — रेखांकित 'कुछ' कौन-सा सर्वनाम है?", reason: "निश्चित वस्तु का पता नहीं चलता -> अनिश्चयवाचक सर्वनाम।" }
            ]
          }
        ]
      },
      {
        title: "३. विशेषण (Adjective — 4 भेद) व प्रविशेषण",
        color: "#D97706",
        svgIcon: "target",
        nodes: [
          {
            title: "गुण, संख्या, परिमाण, सार्वनामिक विशेषण व प्रविशेषण",
            badge: "सुपर हिट PYQ",
            summary: "संज्ञा या सर्वनाम की विशेषता बताने वाले शब्द विशेषण कहलाते हैं, और विशेषण की भी विशेषता बताने वाले शब्द 'प्रविशेषण' कहलाते हैं।",
            smartHint: "गिन सकें = संख्यावाचक (चार लड़के) | नाप-तोल सकें = परिमाणवाचक (दो लीटर दूध, थोड़ा पानी) | सर्वनाम के तुरंत बाद संज्ञा आए = सार्वनामिक विशेषण ('यह घर मेरा है')!",
            weakSpotAlert: "'राम बहुत तेज दौड़ता है' में 'बहुत' प्रविशेषण है क्योंकि यह 'तेज' (विशेषण) की विशेषता बता रहा है!",
            rows: [
              ["गुणवाचक विशेषण", "काला घोड़ा, मीठा आम, ईमानदार व्यक्ति"],
              ["संख्यावाचक / परिमाणवाचक", "पाँच किताबें (गिनती) | चार किलो चीनी (माप-तौल)"],
              ["सार्वनामिक विशेषण", "वह लड़का, यह पुस्तक (संज्ञा से ठीक पहले सर्वनाम)"],
              ["प्रविशेषण", "अत्यंत सुंदर, बहुत बड़ा (विशेषण की विशेषता)"]
            ],
            stepByStepExamples: [
              { word: "'मुझे दो मीटर कपड़ा चाहिए' में कौन-सा विशेषण है?", reason: "कपड़ा नापा जाता है (निश्चित माप) -> निश्चित परिमाणवाचक विशेषण।" }
            ]
          }
        ]
      },
      {
        title: "४. क्रिया (Verb — सकर्मक/अकर्मक) व काल (Tense)",
        color: "#7C3AED",
        svgIcon: "shield",
        branchSvg: SVG_KRIYA,
        nodes: [
          {
            title: "सकर्मक-अकर्मक, प्रेरणार्थक, पूर्वकालिक क्रिया व काल",
            badge: "5 सेकंड ट्रिक",
            summary: "जिस शब्द से किसी कार्य के करने या होने का बोध हो, उसे क्रिया कहते हैं। क्रिया के मूल रूप को 'धातु' (जैसे: पढ़, लिख, जा) कहते हैं।",
            smartHint: "क्रिया से पहले 'क्या' या 'किसको' प्रश्न पूछें — सार्थक उत्तर मिले तो सकर्मक, न मिले तो अकर्मक! 'कर' लगा हो (पढ़कर सो गया) = पूर्वकालिक क्रिया! दूसरों से काम करवाना (लिखवाना) = प्रेरणार्थक क्रिया!",
            weakSpotAlert: "'चिड़िया आकाश में उड़ रही है' में 'आकाश में' अधिकरण कारक है, कर्म नहीं — इसलिए 'उड़ना' हमेशा अकर्मक क्रिया है!",
            rows: [
              ["सकर्मक / अकर्मक", "गीता गाना गाती है (सकर्मक) | बच्चा रोता है (अकर्मक)"],
              ["पूर्वकालिक क्रिया", "वह नहाकर मंदिर गया ('नहाकर' पहले हुई क्रिया)"],
              ["प्रेरणार्थक क्रिया", "माँ बच्चे को दूध पिलवाती है (कर्ता स्वयं न करके करवाए)"],
              ["नामधातु क्रिया", "संज्ञा/विशेषण से बनी क्रिया: बात -> बतियाना, गरम -> गरमाना"]
            ],
            stepByStepExamples: [
              { word: "'वह खाना खाकर सो गया' में 'खाकर' कौन-सी क्रिया है?", reason: "मुख्य क्रिया (सो गया) से पहले समाप्त हुई क्रिया ('कर' जुड़ा) -> पूर्वकालिक क्रिया।" }
            ]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "सर्वनाम vs सार्वनामिक विशेषण",
        leftTitle: "सर्वनाम (Pronoun)",
        rightTitle: "सार्वनामिक विशेषण",
        rows: [
          ["स्थिति", "संज्ञा के स्थान पर अकेले आता है", "संज्ञा से ठीक पहले आकर उसकी ओर संकेत करता है"],
          ["उदाहरण", "'वह' स्कूल जाता है।", "'वह' लड़का स्कूल जाता है।"]
        ],
        takeaway: "यदि 'यह/वह' के ठीक बाद संज्ञा आ जाए तो वह 'सार्वनामिक विशेषण' बन जाता है!"
      }
    ],
    quickCheck: [
      {
        q: "'पेड़ से पत्ता गिरा' — इस वाक्य में कौन-सा कारक है?",
        o: ["करण कारक", "अपादान कारक", "संप्रदान कारक", "अधिकरण कारक"],
        a: 1,
        hint: "अलग होने (अलगाव) के भाव में 'से' का प्रयोग हुआ है।",
        e: "अलग होने के अर्थ में अपादान कारक होता है।",
        explanation: "पत्ता पेड़ से अलग हो रहा है, इसलिए यहाँ अपादान कारक है।"
      },
      {
        q: "निम्नलिखित में से कौन-सी क्रिया 'अकर्मक' है?",
        o: ["पढ़ना", "खाना", "सोना", "लिखना"],
        a: 2,
        hint: "'क्या' प्रश्न पूछकर देखें — 'क्या सोता है?' का कोई कर्म नहीं होता।",
        e: "'सोना' अकर्मक क्रिया है।",
        explanation: "सोना, हँसना, रोना, उड़ना ये स्वाभाविक अकर्मक क्रियाएँ हैं।"
      },
      {
        q: "'कश्मीरी सेब सिंदूरी लाल होता है' — इसमें 'सिंदूरी' शब्द क्या है?",
        o: ["विशेषण", "प्रविशेषण", "क्रियाविशेषण", "संज्ञा"],
        a: 1,
        hint: "'लाल' विशेषण है, और 'सिंदूरी' उस विशेषण की विशेषता बता रहा है!",
        e: "'सिंदूरी' प्रविशेषण है।",
        explanation: "विशेषण (लाल) की विशेषता बताने वाले शब्द को प्रविशेषण कहते हैं।"
      },
      {
        q: "हिंदी में कुल कितने मूल सर्वनाम होते हैं?",
        o: ["6", "8", "11", "12"],
        a: 2,
        hint: "भेद 6 होते हैं, लेकिन मूल सर्वनाम शब्दों की संख्या 11 है।",
        e: "हिंदी में 6 भेद और कुल 11 मूल सर्वनाम हैं।",
        explanation: "मैं, तू, आप, यह, वह, जो, सो, कौन, क्या, कोई, कुछ — कुल 11 मूल सर्वनाम।"
      },
      {
        q: "'मैं अपना काम स्वयं कर लूँगा' — इसमें 'स्वयं' कौन-सा सर्वनाम है?",
        o: ["पुरुषवाचक", "निश्चयवाचक", "निजवाचक", "संबंधवाचक"],
        a: 2,
        hint: "कर्ता अपने लिए (खुद/स्वयं) प्रयोग कर रहा है।",
        e: "'स्वयं' निजवाचक सर्वनाम है।",
        explanation: "जहाँ कर्ता स्वयं के लिए 'आप, खुद, स्वयं' का प्रयोग करे, वहाँ निजवाचक सर्वनाम होता है।"
      },
      {
        q: "'वह पढ़कर सो गया' वाक्य में 'पढ़कर' कौन-सी क्रिया है?",
        o: ["प्रेरणार्थक क्रिया", "पूर्वकालिक क्रिया", "नामधातु क्रिया", "संयुक्त क्रिया"],
        a: 1,
        hint: "क्रिया में 'कर' प्रत्यय जुड़कर पहले समाप्त हुई क्रिया दर्शाती है।",
        e: "'पढ़कर' पूर्वकालिक क्रिया है।",
        explanation: "मुख्य क्रिया से पहले पूर्ण होने वाली क्रिया को पूर्वकालिक क्रिया कहते हैं।"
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
