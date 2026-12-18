/* ============================================================
   02_sandhi_samas.js — हिंदी व्याकरण | अध्याय २
   संधि व समास — Animated Split-Join Bridge & Samas Flowchart SVG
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

  /* HERO ANIMATED SANDHI SPLIT-JOIN BRIDGE SVG */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 215" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<style>.sd-f{stroke-dasharray:8 5;animation:sdF 2.2s linear infinite}@keyframes sdF{to{stroke-dashoffset:-26}}</style>'
    + '<defs><marker id="arSd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#2563EB"/></marker></defs>'
    + '<rect x="1" y="1" width="698" height="213" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="23" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">संधि (वर्णों का मेल) व समास (शब्दों का संक्षेप) — विजुअल ब्रिज</text>'
    + '<rect x="18" y="38" width="664" height="72" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.5"/>'
    + '<rect x="34" y="54" width="110" height="38" rx="8" fill="#FFFFFF" stroke="#2563EB"/><text x="89" y="78" text-anchor="middle" fill="#0F172A" font-size="13" font-weight="700">विद्या (आ)</text>'
    + '<text x="162" y="79" text-anchor="middle" fill="#DC2626" font-size="16" font-weight="700">+</text>'
    + '<rect x="180" y="54" width="110" height="38" rx="8" fill="#FFFFFF" stroke="#2563EB"/><text x="235" y="78" text-anchor="middle" fill="#0F172A" font-size="13" font-weight="700">आलय (आ)</text>'
    + '<line x1="296" y1="73" x2="366" y2="73" stroke="#2563EB" stroke-width="2.5" class="sd-f" marker-end="url(#arSd)"/>'
    + '<text x="331" y="64" text-anchor="middle" fill="#1D4ED8" font-size="10.5" font-weight="700">आ + आ = आ</text>'
    + '<rect x="372" y="54" width="128" height="38" rx="8" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="1.8"/><text x="436" y="78" text-anchor="middle" fill="#1D4ED8" font-size="13.5" font-weight="700">विद्यालय (दीर्घ)</text>'
    + '<text x="590" y="69" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="700">संधि के 3 भेद:</text>'
    + '<text x="590" y="88" text-anchor="middle" fill="#475569" font-size="10.5">स्वर | व्यंजन | विसर्ग</text>'
    + '<rect x="18" y="122" width="664" height="78" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5"/>'
    + '<text x="350" y="141" text-anchor="middle" fill="#0F766E" font-size="12" font-weight="700">समास के 6 भेद (पद प्रधानता ट्रिक)</text>'
    + '<rect x="30" y="152" width="148" height="36" rx="7" fill="#FFFFFF" stroke="#0D9488"/><text x="104" y="168" text-anchor="middle" fill="#0F766E" font-size="10.5" font-weight="700">प्रथम पद प्रधान</text><text x="104" y="182" text-anchor="middle" fill="#0F172A" font-size="10">अव्ययीभाव (यथाशक्ति)</text>'
    + '<rect x="190" y="152" width="166" height="36" rx="7" fill="#FFFFFF" stroke="#2563EB"/><text x="273" y="168" text-anchor="middle" fill="#1D4ED8" font-size="10.5" font-weight="700">द्वितीय पद प्रधान</text><text x="273" y="182" text-anchor="middle" fill="#0F172A" font-size="10">तत्पुरुष, कर्मधारय, द्विगु</text>'
    + '<rect x="368" y="152" width="144" height="36" rx="7" fill="#FFFFFF" stroke="#D97706"/><text x="440" y="168" text-anchor="middle" fill="#B45309" font-size="10.5" font-weight="700">दोनों पद प्रधान</text><text x="440" y="182" text-anchor="middle" fill="#0F172A" font-size="10">द्वंद्व (माता-पिता)</text>'
    + '<rect x="524" y="152" width="146" height="36" rx="7" fill="#FEF2F2" stroke="#DC2626"/><text x="597" y="168" text-anchor="middle" fill="#B91C1C" font-size="10.5" font-weight="700">अन्य (तीसरा) प्रधान</text><text x="597" y="182" text-anchor="middle" fill="#0F172A" font-size="10">बहुव्रीहि (दशानन)</text>'
    + '</svg>';

  /* BRANCH SVG: 5 SWAR SANDHI MATRA TRICK */
  const SVG_SWAR = '<svg viewBox="0 0 680 108" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="1" y="1" width="678" height="106" rx="12" fill="#FFFFFF" stroke="#CBD5E1"/>'
    + '<rect x="12" y="16" width="124" height="74" rx="8" fill="#EFF6FF" stroke="#2563EB"/><text x="74" y="38" text-anchor="middle" fill="#1D4ED8" font-size="11.5" font-weight="700">१. दीर्घ संधि</text><text x="74" y="56" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="700">आ, ई, ऊ</text><text x="74" y="74" text-anchor="middle" fill="#475569" font-size="10">हिमालय, भानूदय</text>'
    + '<rect x="144" y="16" width="124" height="74" rx="8" fill="#F0FDFA" stroke="#0D9488"/><text x="206" y="38" text-anchor="middle" fill="#0F766E" font-size="11.5" font-weight="700">२. गुण संधि</text><text x="206" y="56" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="700">एक मात्रा (ए, ओ, अर्)</text><text x="206" y="74" text-anchor="middle" fill="#475569" font-size="10">नरेश, महोदय</text>'
    + '<rect x="276" y="16" width="124" height="74" rx="8" fill="#FFFBEB" stroke="#D97706"/><text x="338" y="38" text-anchor="middle" fill="#B45309" font-size="11.5" font-weight="700">३. वृद्धि संधि</text><text x="338" y="56" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="700">दो मात्रा (ऐ, औ)</text><text x="338" y="74" text-anchor="middle" fill="#475569" font-size="10">सदैव, महौषध</text>'
    + '<rect x="408" y="16" width="124" height="74" rx="8" fill="#F5F3FF" stroke="#7C3AED"/><text x="470" y="38" text-anchor="middle" fill="#6D28D9" font-size="11.5" font-weight="700">४. यण संधि</text><text x="470" y="56" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="700">य, व से पहले आधा</text><text x="470" y="74" text-anchor="middle" fill="#475569" font-size="10">इत्यादि, स्वागत</text>'
    + '<rect x="540" y="16" width="128" height="74" rx="8" fill="#FEF2F2" stroke="#DC2626"/><text x="604" y="38" text-anchor="middle" fill="#B91C1C" font-size="11.5" font-weight="700">५. अयादि संधि</text><text x="604" y="56" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="700">अय, आय, अव, आव</text><text x="604" y="74" text-anchor="middle" fill="#475569" font-size="10">नयन, पावक</text>'
    + '</svg>';

  const DATA = {
    id: "hindi_02_sandhi_samas",
    subject: "हिंदी व्याकरण",
    root: {
      title: "संधि व समास",
      weight: "2–4 प्रश्न (अत्यंत महत्वपूर्ण)",
      svgIcon: "branch",
      diagramSvg: DIAGRAM_SVG,
      core: "संधि = दो वर्णों का मेल (स्वर, व्यंजन, विसर्ग) और समास = दो शब्दों का संक्षिप्तीकरण (6 भेद) — मात्रा और पद-प्रधानता ट्रिक से 5 सेकंड में पहचानें!"
    },
    branches: [
      {
        title: "१. स्वर संधि के 5 भेद (मात्रा पहचान ट्रिक)",
        color: "#2563EB",
        svgIcon: "branch",
        branchSvg: SVG_SWAR,
        nodes: [
          {
            title: "दीर्घ, गुण, वृद्धि, यण और अयादि संधि",
            badge: "१००% हमखास",
            summary: "दो स्वरों के आपस में मिलने से जो विकार (परिवर्तन) होता है, उसे स्वर संधि कहते हैं। इसके 5 मुख्य भेद हैं।",
            smartHint: "1 सेकंड पहचान: बड़ी मात्रा (आ/ई/ऊ) = दीर्घ | 1 चोटी (ए/ओ) = गुण | 2 चोटी (ऐ/औ) = वृद्धि | य/व से पहले आधा अक्षर = यण | 3 अक्षर बिना मात्रा (नयन, पवन) = अयादि!",
            weakSpotAlert: "'स्वागत' = सु + आगत (यण संधि है, दीर्घ नहीं!) और 'इत्यादि' = इति + आदि (यण संधि)। 'सदैव' = सदा + एव (वृद्धि संधि)।",
            rows: [
              ["दीर्घ संधि", "विद्या + आलय = विद्यालय | कपी + ईश = कपीश"],
              ["गुण संधि", "महा + ईश = महेश | सूर्य + उदय = सूर्योदय | महा + ऋषि = महर्षि"],
              ["वृद्धि संधि", "एक + एक = एकैक | सदा + एव = सदैव | वन + औषध = वनौषध"],
              ["यण संधि", "प्रति + एक = प्रत्येक | सु + आगत = स्वागत | अति + अधिक = अत्यधिक"],
              ["अयादि संधि", "ने + अन = नयन | पो + अन = पवन | पौ + अक = पावक"]
            ],
            stepByStepExamples: [
              { word: "'पावक' का सही संधि-विच्छेद क्या होगा?", reason: "'आव' ध्वनि आ रही है -> अयादि संधि -> पौ + अक = पावक।" },
              { word: "'महर्षि' में कौन-सी संधि है?", reason: "महा + ऋषि (आ + ऋ = अर्) -> गुण संधि।" }
            ]
          }
        ]
      },
      {
        title: "२. व्यंजन संधि व विसर्ग संधि के मुख्य नियम",
        color: "#0D9488",
        svgIcon: "layers",
        nodes: [
          {
            title: "हलंत (्) और विसर्ग (ः) के परिवर्तन नियम",
            badge: "महत्वपूर्ण",
            summary: "व्यंजन के साथ स्वर या व्यंजन के मेल से व्यंजन संधि, और विसर्ग (ः) के बाद स्वर/व्यंजन आने पर विसर्ग संधि होती है।",
            smartHint: "यदि शब्द में आधा च्, ज्, द् या अनुस्वार (सं-) दिखे तो व्यंजन संधि (सत् + जन = सज्जन, सम् + तोष = संतोष)। यदि ओ/र्/श्/ष्/स् दिखे तो विसर्ग संधि (मनः + बल = मनोबल, निः + चल = निश्चल)!",
            weakSpotAlert: "'मनोरथ' (मनः + रथ) और 'तपोवन' (तपः + वन) में 'ओ' की मात्रा देखकर छात्र इसे गुण संधि मान लेते हैं — ये दोनों विसर्ग संधि हैं!",
            rows: [
              ["जगदीश / दिगंबर (व्यंजन)", "जगत् + ईश = जगदीश | दिक् + अंबर = दिगंबर"],
              ["सज्जन / उज्ज्वल (व्यंजन)", "सत् + जन = सज्जन | उत् + ज्वल = उज्ज्वल"],
              ["नमस्ते / निश्चल (विसर्ग)", "नमः + ते = नमस्ते | निः + चल = निश्चल"],
              ["निर्धन / मनोरंजन (विसर्ग)", "निः + धन = निर्धन | मनः + रंजन = मनोरंजन"]
            ],
            stepByStepExamples: [
              { word: "'दिगंबर' का संधि-विच्छेद क्या है?", reason: "वर्ग का 1ला वर्ण (क्) तीसरे (ग्) में बदलता है -> दिक् + अंबर = दिगंबर (व्यंजन संधि)।" },
              { word: "'निरोग' का सही संधि-विच्छेद?", reason: "विसर्ग का लोप व ह्रस्व स्वर दीर्घ -> निः + रोग = नीरोग (विसर्ग संधि)।" }
            ]
          }
        ]
      },
      {
        title: "३. समास के 6 भेद (अव्ययीभाव, तत्पुरुष, द्वंद्व)",
        color: "#D97706",
        svgIcon: "target",
        nodes: [
          {
            title: "पहचान के कीवर्ड्स (उपसर्ग, कारक चिह्न, योजक चिह्न)",
            badge: "१००% हमखास",
            summary: "दो या अधिक शब्दों को मिलाकर नया संक्षिप्त शब्द बनाना 'समास' कहलाता है। इसके 6 भेद हैं।",
            smartHint: "अव्ययीभाव = शुरू में उपसर्ग (यथा, आ, प्रति, भर, बे — यथाशक्ति, आजन्म) | तत्पुरुष = बीच में कारक चिह्न गायब (राजपुत्र = राजा का पुत्र) | द्वंद्व = बीच में 'और/या' या योजक (-) (रात-दिन, पाप-पुण्य)!",
            weakSpotAlert: "यदि एक ही शब्द दो बार आए (जैसे: दिनोंदिन, रातोंरात, हाथोंहाथ), तो वह द्वंद्व नहीं बल्कि 'अव्ययीभाव समास' होता है!",
            rows: [
              ["अव्ययीभाव (प्रथम पद प्रधान)", "यथाशक्ति, प्रतिदिन, आजन्म, भरपेट, रातोंरात"],
              ["तत्पुरुष (दूसरा पद प्रधान)", "राजपुत्र (का), रसोईघर (के लिए), देशभक्ति, रोगमुक्त (से)"],
              ["द्वंद्व (दोनों पद प्रधान)", "माता-पिता, भाई-बहन, सुख-दुःख, दाल-रोटी"]
            ],
            stepByStepExamples: [
              { word: "'हाथोंहाथ' में कौन-सा समास है?", reason: "एक ही शब्द की पुनरावृत्ति होने पर हमेशा 'अव्ययीभाव समास' होता है।" },
              { word: "'रसोईघर' में कौन-सा तत्पुरुष है?", reason: "विग्रह: रसोई के लिए घर -> संप्रदान तत्पुरुष समास।" }
            ]
          }
        ]
      },
      {
        title: "४. कर्मधारय, द्विगु व बहुव्रीहि समास (सबसे बड़ी उलझन)",
        color: "#7C3AED",
        svgIcon: "shield",
        nodes: [
          {
            title: "संख्या (द्विगु), विशेषता (कर्मधारय) व तीसरा अर्थ (बहुव्रीहि)",
            badge: "सुपर हिट PYQ",
            summary: "द्विगु में पहला पद संख्यावाचक (चौराहा, तिरंगा), कर्मधारय में विशेषण-विशेष्य (नीलकमल), और बहुव्रीहि में कोई तीसरा विशेष अर्थ (पीतांबर = विष्णु) निकलता है।",
            smartHint: "यदि किसी शब्द में द्विगु/कर्मधारय और बहुव्रीहि दोनों लग रहे हों (जैसे: दशानन, पीतांबर, लंबोदर, नीलकंठ), तो परीक्षा में हमेशा 'बहुव्रीहि समास' को प्राथमिकता दें!",
            weakSpotAlert: "'दशानन' (दस हैं आनन जिसके = रावण) में 'दस' संख्या देखकर द्विगु मत टिक करिए — जब तक बहुव्रीहि विकल्प में है, सही उत्तर बहुव्रीहि होगा!",
            rows: [
              ["द्विगु समास (पहला पद संख्या)", "त्रिफला, चौराहा, नवरात्र, पंचवटी, शताब्दी"],
              ["कर्मधारय (है जो / के समान)", "नीलकमल (नीला है जो कमल), चंद्रमुख, महादेव"],
              ["बहुव्रीहि (तीसरा अर्थ — देवता/विशेष)", "लंबोदर (गणेश), पीतांबर (विष्णु), दशानन (रावण), वीणापाणि (सरस्वती)"]
            ],
            stepByStepExamples: [
              { word: "'नीलकंठ' में कौन-सा समास है?", reason: "नीला है कंठ जिसका अर्थात् भगवान शिव (तीसरा अर्थ) -> बहुव्रीहि समास।" },
              { word: "'चौराहा' में कौन-सा समास है?", reason: "चार राहों का समूह (पहला पद संख्या) -> द्विगु समास।" }
            ]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "संधि vs समास (मूलभूत अंतर)",
        leftTitle: "संधि (Sandhi)",
        rightTitle: "समास (Samas)",
        rows: [
          ["मेल किसका?", "दो वर्णों (ध्वनियों) का मेल", "दो शब्दों (पदों) का मेल"],
          ["अलग करने को क्या कहते हैं?", "संधि-विच्छेद (विद्या + आलय)", "समास-विग्रह (राजा का पुत्र)"]
        ],
        takeaway: "संधि = वर्णों का मेल (विच्छेद) | समास = शब्दों का मेल (विग्रह)!"
      }
    ],
    quickCheck: [
      {
        q: "'स्वागत' शब्द का सही संधि-विच्छेद क्या है?",
        o: ["स्वा + गत", "सु + आगत", "स्व + आगत", "सू + आगत"],
        a: 1,
        hint: "'व' से पहले आधा 'स्' है -> यण संधि (उ + आ = वा)।",
        e: "सु + आगत = स्वागत (यण स्वर संधि)।",
        explanation: "यण संधि के नियम से उ + आ = वा बनता है, अतः सु + आगत = स्वागत।"
      },
      {
        q: "'यथाशक्ति' में कौन-सा समास है?",
        o: ["तत्पुरुष", "द्वंद्व", "अव्ययीभाव", "बहुव्रीहि"],
        a: 2,
        hint: "प्रारंभ में 'यथा' अव्यय/उपसर्ग लगा है।",
        e: "यथाशक्ति (शक्ति के अनुसार) में अव्ययीभाव समास है।",
        explanation: "जिसका प्रथम पद अव्यय/उपसर्ग (यथा, प्रति, आ, भर) हो, वहाँ अव्ययीभाव समास होता है।"
      },
      {
        q: "'दशानन' शब्द में मुख्यतः कौन-सा समास है?",
        o: ["द्वंद्व", "तत्पुरुष", "बहुव्रीहि", "अव्ययीभाव"],
        a: 2,
        hint: "दस हैं आनन (मुख) जिसके अर्थात् रावण (तीसरा अर्थ)।",
        e: "दशानन में बहुव्रीहि समास है।",
        explanation: "दशानन का विशेष तीसरा अर्थ 'रावण' निकलता है, इसलिए यह बहुव्रीहि समास है।"
      },
      {
        q: "'सदैव' में कौन-सी संधि है?",
        o: ["दीर्घ संधि", "गुण संधि", "वृद्धि संधि", "यण संधि"],
        a: 2,
        hint: "शब्द के बीच में दो चोटियाँ ('ऐ' की मात्रा) हैं!",
        e: "सदा + एव = सदैव (वृद्धि स्वर संधि)।",
        explanation: "जहाँ 'ऐ' या 'औ' (दो मात्राएँ) बनें, वहाँ वृद्धि संधि होती है।"
      },
      {
        q: "'मनोरथ' का सही संधि-विच्छेद क्या होगा?",
        o: ["मनो + रथ", "मनः + रथ", "मन + ओरथ", "मन् + रथ"],
        a: 1,
        hint: "यह विसर्ग संधि का उदाहरण है।",
        e: "मनः + रथ = मनोरथ (विसर्ग संधि)।",
        explanation: "विसर्ग (ः) का 'ओ' में परिवर्तन -> मनः + रथ = मनोरथ।"
      },
      {
        q: "'चौराहा' किस समास का उदाहरण है?",
        o: ["द्विगु", "द्वंद्व", "कर्मधारय", "अव्ययीभाव"],
        a: 0,
        hint: "प्रथम पद संख्यावाचक (चार) है।",
        e: "चौराहा (चार राहों का समूह) = द्विगु समास।",
        explanation: "जहाँ प्रथम पद संख्यावाचक और समस्त पद समूह का बोध कराए, वहाँ द्विगु समास होता है।"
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
