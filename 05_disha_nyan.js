/* ============================================================
   05_disha_nyan.js — पोलीस भरती | बुद्धिमत्ता | प्रकरण ५
   दिशा व अंतर (Direction Sense — Compass & Path SVG Mind-Map)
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

  /* WHITE-THEME 8-DIRECTION COMPASS ROSE & PYTHAGORAS PATH SVG DIAGRAM */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 220" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<defs>'
    + '<marker id="arrB5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#2563EB"/></marker>'
    + '<marker id="arrT5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#0D9488"/></marker>'
    + '<marker id="arrR5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#DC2626"/></marker>'
    + '</defs>'
    + '<rect x="1" y="1" width="698" height="218" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="22" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">८ दिशा होकायंत्र (Compass Rose), वळण अ‍ॅरो व पायथागोरस सरळ अंतर</text>'
    + '<rect x="18" y="34" width="320" height="172" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.5"/>'
    + '<line x1="178" y1="62" x2="178" y2="178" stroke="#2563EB" stroke-width="2" marker-end="url(#arrB5)"/>'
    + '<line x1="178" y1="178" x2="178" y2="62" stroke="#2563EB" stroke-width="2" marker-end="url(#arrB5)"/>'
    + '<line x1="110" y1="120" x2="246" y2="120" stroke="#2563EB" stroke-width="2" marker-end="url(#arrB5)"/>'
    + '<line x1="246" y1="120" x2="110" y2="120" stroke="#2563EB" stroke-width="2" marker-end="url(#arrB5)"/>'
    + '<line x1="130" y1="74" x2="226" y2="166" stroke="#94A3B8" stroke-width="1.4" stroke-dasharray="4 3"/>'
    + '<line x1="226" y1="74" x2="130" y2="166" stroke="#94A3B8" stroke-width="1.4" stroke-dasharray="4 3"/>'
    + '<text x="178" y="54" text-anchor="middle" fill="#DC2626" font-size="12" font-weight="700">उत्तर (N)</text>'
    + '<text x="178" y="196" text-anchor="middle" fill="#1E3A8A" font-size="12" font-weight="700">दक्षिण (S)</text>'
    + '<text x="275" y="124" text-anchor="middle" fill="#1E3A8A" font-size="12" font-weight="700">पूर्व (E)</text>'
    + '<text x="76" y="124" text-anchor="middle" fill="#1E3A8A" font-size="12" font-weight="700">पश्चिम (W)</text>'
    + '<text x="242" y="72" text-anchor="middle" fill="#0D9488" font-size="10.5" font-weight="700">ईशान्य (NE)</text>'
    + '<text x="246" y="176" text-anchor="middle" fill="#0D9488" font-size="10.5" font-weight="700">आग्नेय (SE)</text>'
    + '<text x="112" y="176" text-anchor="middle" fill="#0D9488" font-size="10.5" font-weight="700">नैऋत्य (SW)</text>'
    + '<text x="112" y="72" text-anchor="middle" fill="#0D9488" font-size="10.5" font-weight="700">वायव्य (NW)</text>'
    + '<rect x="356" y="34" width="326" height="172" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5"/>'
    + '<text x="519" y="54" text-anchor="middle" fill="#0D9488" font-size="12" font-weight="700">पायथागोरस सरळ अंतर (Shortest Distance)</text>'
    + '<line x1="410" y1="158" x2="410" y2="82" stroke="#2563EB" stroke-width="2.4" marker-end="url(#arrB5)"/>'
    + '<line x1="410" y1="80" x2="530" y2="80" stroke="#0D9488" stroke-width="2.4" marker-end="url(#arrT5)"/>'
    + '<line x1="410" y1="158" x2="532" y2="82" stroke="#DC2626" stroke-width="2.4" stroke-dasharray="5 3" marker-end="url(#arrR5)"/>'
    + '<text x="384" y="122" text-anchor="middle" fill="#2563EB" font-size="11.5" font-weight="700">3 किमी</text>'
    + '<text x="470" y="72" text-anchor="middle" fill="#0D9488" font-size="11.5" font-weight="700">4 किमी</text>'
    + '<text x="492" y="132" text-anchor="middle" fill="#DC2626" font-size="12" font-weight="700">कर्ण = √(3²+4²) = 5 किमी</text>'
    + '<rect x="372" y="168" width="294" height="28" rx="6" fill="#FFFBEB" stroke="#D97706"/>'
    + '<text x="519" y="186" text-anchor="middle" fill="#B45309" font-size="11" font-weight="700">उजवे वळण = 90° घड्याळाच्या दिशेने (CW) | डावे = विरुद्ध (ACW)</text>'
    + '</svg>';

  const DATA = {
    id: "05_disha_nyan",
    root: {
      title: "दिशा व अंतर (Direction Sense)",
      weight: "२–३ गुण फिक्स",
      core: "उजवे म्हणजे घड्याळाच्या काट्याच्या दिशेने 90°, डावे म्हणजे विरुद्ध 90°! ८ दिशा, कोनात्मक वळण (45°/135°), सकाळ-संध्याकाळची सावली आणि पायथागोरस त्रिकुटे पक्की करा.",
      svgIcon: "book",
      diagramSvg: DIAGRAM_SVG
    },
    branches: [
      {
        id: "disha_valan",
        title: "१. ८ दिशा, उजवे-डावे वळण व कोनात्मक वळण (45°/90°/135°)",
        color: "#2563EB",
        icon: "N",
        svgIcon: "compass",
        nodes: [
          {
            title: "उजवे-डावे कट करण्याची सुपर ट्रिक व कोन वजाबाकी",
            badge: "१००% IMP",
            summary: "दोन मुख्य दिशांमधील कोन 90° असतो, आणि मुख्य व उपदिशेमधील कोन 45° असतो. उजवीकडे वळणे = घड्याळाच्या दिशेने (CW) 90°; डावीकडे वळणे = विरुद्ध (ACW) 90°.",
            trick: "१) फक्त शेवटची दिशा विचारल्यास आकृती काढू नका! एक उजवे (R) व एक डावे (L) परस्परांना कट (Cancel) करतात! २) कोनात्मक वळणात एकूण CW कोन व एकूण ACW कोन यांची वजाबाकी करा!",
            smartHint: "४ वेळा उजवीकडे (किंवा ४ वेळा डावीकडे) वळले तर व्यक्ती पुन्हा त्याच मूळ दिशेला येते (360° = 0°)! २ वेळा वळले तर बरोबर विरुद्ध दिशेला जाते (180°)!",
            weakSpotAlert: "दक्षिणेकडे तोंड असताना आपली उजवी बाजू पश्चिम असते (पूर्व नव्हे!). म्हणून कधीही स्वतःच्या हातावर विसंबून न राहता नेहमी 'घड्याळाचा काटा (CW = उजवे)' हा नियम वापरा!",
            stepByStepExamples: [
              {
                word: "रामचे तोंड पूर्वेकडे आहे. तो अनुक्रमे उजवीकडे, डावीकडे, उजवीकडे, उजवीकडे व डावीकडे वळला, तर आता त्याचे तोंड कोणत्या दिशेला आहे?",
                reason: "ट्रिक: R व L कट करा -> R, L, R, R, L -> दोन R आणि दोन L कट झाले -> उरले फक्त १ उजवे (R) -> पायरी १: पूर्वेपासून 1 वेळा उजवीकडे (CW 90°) -> अंतिम उत्तर: दक्षिण."
              },
              {
                word: "एका मुलाचे तोंड उत्तरेकडे आहे. तो घड्याळाच्या दिशेने 135° वळतो व नंतर विरुद्ध दिशेने 45° वळतो, तर आता त्याचे तोंड कोणत्या दिशेला आहे?",
                reason: "पायरी १: निव्वळ कोन = 135° (CW) - 45° (ACW) = 90° (CW) -> पायरी २: उत्तरेपासून 90° घड्याळाच्या दिशेने -> अंतिम उत्तर: पूर्व."
              },
              {
                word: "जर आग्नेयला उत्तर म्हटले, तर पश्चिमेला काय म्हणाल?",
                reason: "पायरी १: आग्नेय (SE) पासून उत्तर (N) हे 135° घड्याळाच्या विरुद्ध (ACW) आहे -> पायरी २: पश्चिमेपासून (W) 135° ACW मोजा -> नैऋत्य (45°), दक्षिण (90°), आग्नेय (135°) -> अंतिम उत्तर: आग्नेय."
              }
            ],
            traps: ["दक्षिण दिशेला उजवी बाजू = पश्चिम, डावी बाजू = पूर्व!"]
          }
        ]
      },
      {
        id: "pythagoras_antar",
        title: "२. पायथागोरस सरळ अंतर (Shortest Distance)",
        color: "#0D9488",
        icon: "km",
        svgIcon: "layers",
        nodes: [
          {
            title: "मूळ स्थानापासून सरळ अंतर व दिशा (NSEW ट्रिक)",
            badge: "१००% PYQ",
            summary: "व्यक्ती वेगवेगळ्या दिशांना चालत गेल्यास मूळ ठिकाणापासूनचे किमान (सरळ) अंतर काढण्यासाठी काटकोन त्रिकोणाचा कर्ण काढावा लागतो.",
            trick: "उत्तर (N) व दक्षिण (S) ची वजाबाकी करा; पूर्व (E) व पश्चिम (W) ची वजाबाकी करा! उरलेल्या दोन संख्यांचे पायथागोरस वर्गमूळ √(a² + b²) = सरळ अंतर!",
            smartHint: "पायथागोरस त्रिकुटे पाठ ठेवा: (3,4->5), (6,8->10), (5,12->13), (8,15->17), (7,24->25) — वर्गमूळ काढायचीही गरज पडणार नाही!",
            weakSpotAlert: "प्रश्नात 'एकूण चाललेले अंतर' (सरळ बेरीज) विचारले आहे की 'मूळ ठिकाणापासूनचे अंतर' (कर्ण) विचारले आहे हे शेवटच्या ओळीत नीट तपासा!",
            stepByStepExamples: [
              {
                word: "अमित उत्तरेकडे 6 किमी चालला, नंतर उजवीकडे वळून 8 किमी चालला, तर तो मूळ ठिकाणापासून किती किमी अंतरावर व कोणत्या दिशेला आहे?",
                reason: "पायरी १: उत्तर (N) = 6, पूर्व (E) = 8 -> पायरी २: सरळ अंतर = √(6² + 8²) = √(36+64) = √100 = 10 किमी -> पायरी ३: दिशा (उत्तर + पूर्व) = ईशान्य -> अंतिम उत्तर: १० किमी, ईशान्य."
              },
              {
                word: "सीता पूर्वेकडे 10 मी चालली, नंतर उजवीकडे 5 मी व पुन्हा उजवीकडे 10 मी चालली, तर ती मूळ ठिकाणापासून किती दूर आहे?",
                reason: "पायरी १: पूर्व 10 मी व पश्चिम 10 मी एकमेकांना कट करतात (= 0) -> पायरी २: उरले फक्त दक्षिण 5 मी -> अंतिम उत्तर: ५ मीटर (दक्षिण)."
              },
              {
                word: "रमेश दक्षिणेकडे 12 मी चालला व डावीकडे वळून 5 मी चालला, तर मूळ ठिकाणापासून सरळ अंतर किती?",
                reason: "पायरी १: दक्षिण = 12 मी, पूर्व = 5 मी -> पायरी २: (5, 12, 13) त्रिकुट -> अंतिम उत्तर: १३ मीटर (आग्नेय)."
              }
            ],
            traps: ["N-S वजाबाकी आणि E-W वजाबाकी करून थेट कर्ण काढा!"]
          }
        ]
      },
      {
        id: "savali_niyam",
        title: "३. सावलीचे नियम (सकाळ व संध्याकाळची सावली)",
        color: "#D97706",
        icon: "सा",
        svgIcon: "branch",
        nodes: [
          {
            title: "सूर्योदय (सकाळी) व सूर्यास्त (संध्याकाळी) सावली ट्रिक",
            badge: "१००% PYQ",
            summary: "सकाळी सूर्य पूर्वेला असतो म्हणून प्रत्येक वस्तूची सावली नेहमी 'पश्चिमेला' पडते! संध्याकाळी सूर्य पश्चिमेला असतो म्हणून सावली नेहमी 'पूर्वेला' पडते!",
            trick: "सकाळ (सावली पश्चिमेला): सावली डावीकडे पडली -> तोंड 'उत्तर'! सावली उजवीकडे पडली -> तोंड 'दक्षिण'! (संध्याकाळी अगदी उलट: डावीकडे -> दक्षिण, उजवीकडे -> उत्तर!).",
            smartHint: "दुपारी ठीक 12 वाजता सूर्य डोक्यावर असल्याने कोणाचीही सावली पडत नाही!",
            weakSpotAlert: "दोन मित्र समोरासमोर बोलत असताना: 'रामची सावली शामच्या उजवीकडे पडली' — लक्षात ठेवा सावली कोणाचीही असो, ज्याच्या डावी/उजवीकडे पडली त्याचे तोंड आधी काढा (येथे शामचे तोंड दक्षिण -> म्हणून रामचे तोंड उत्तर)!",
            rows: [
              ["सकाळी (सूर्य पूर्व -> सावली पश्चिम)", "डावीकडे सावली = उत्तर | उजवीकडे सावली = दक्षिण"],
              ["संध्याकाळी (सूर्य पश्चिम -> सावली पूर्व)", "डावीकडे सावली = दक्षिण | उजवीकडे सावली = उत्तर"],
              ["सावली समोर / मागे (सकाळी)", "समोर सावली = पश्चिम | मागे सावली = पूर्व"]
            ],
            stepByStepExamples: [
              {
                word: "सकाळी सूर्योदयानंतर राम व शाम समोरासमोर उभे राहून बोलत होते. जर रामची सावली शामच्या बरोबर डावीकडे पडली, तर रामचे तोंड कोणत्या दिशेला होते?",
                reason: "पायरी १: सकाळची वेळ -> शामच्या 'डावीकडे' सावली म्हणजे शामचे तोंड = उत्तर -> पायरी २: राम शामच्या समोर उभा आहे, म्हणून रामचे तोंड = दक्षिण -> अंतिम उत्तर: दक्षिण."
              },
              {
                word: "संध्याकाळी सूर्यास्ताच्या वेळी मीरा चालत असताना तिची सावली तिच्या उजवीकडे पडली, तर मीरा कोणत्या दिशेला चालली होती?",
                reason: "पायरी १: संध्याकाळ (सूर्य पश्चिम, सावली पूर्व) -> सावली उजवीकडे (पूर्व दिशेला) पडण्यासाठी तोंड उत्तरेकडे हवे -> अंतिम उत्तर: उत्तर."
              }
            ],
            traps: ["ज्या व्यक्तीच्या डाव्या/उजव्या हाताला सावली पडली, नियम आधी त्या व्यक्तीला लावा!"]
          }
        ]
      },
      {
        id: "ghadyal_disha",
        title: "४. घड्याळाचे काटे व दिशा (Clock Direction)",
        color: "#7C3AED",
        icon: "ता",
        svgIcon: "shield",
        nodes: [
          {
            title: "घड्याळात तास काटा व मिनिट काटा कोणत्या दिशेला?",
            badge: "सोपी ट्रिक",
            summary: "सामान्य घड्याळात 12 = उत्तर, 3 = पूर्व, 6 = दक्षिण आणि 9 = पश्चिम असते. पण परीक्षेत घड्याळ फिरवून ठेवतात (उदा. 12 ला पूर्व दिशा म्हटले).",
            trick: "दिलेला काटा मूळ दिशेपासून किती अंश (CW किंवा ACW) फिरला आहे ते काढा -> विचारलेल्या काट्यालाही तितकेच अंश फिरवा!",
            smartHint: "उदा. 3 वाजता तास काटा (3 वर) पूर्वेऐवजी दक्षिणेला दाखवत आहे (+90° CW फिरले) -> तर मिनिट काटा (12 वर) उत्तरेऐवजी +90° CW = पूर्वेला दाखवेल!",
            weakSpotAlert: "साडेचार (4:30) किंवा साडेसात (7:30) वाजता तास काटा बरोबर दोन अंकांच्या मध्यभागी (उपदिशेला) असतो — हे विसरू नका!",
            stepByStepExamples: [
              {
                word: "एका घड्याळात 3 वाजले आहेत. जर मिनिट काटा ईशान्य (NE) दिशा दाखवत असेल, तर तास काटा कोणती दिशा दाखवेल?",
                reason: "पायरी १: 3 वाजता मिनिट काटा 12 (उत्तर) वर असतो; तो ईशान्येला म्हणजे +45° CW फिरला आहे -> पायरी २: तास काटा 3 (पूर्व) वर असतो -> पूर्वेला +45° CW फिरवा -> अंतिम उत्तर: आग्नेय (SE)."
              },
              {
                word: "एका घड्याळात 9 वाजले आहेत. जर तास काटा दक्षिण दिशा दाखवत असेल, तर मिनिट काटा कोणती दिशा दाखवेल?",
                reason: "पायरी १: 9 म्हणजे पश्चिम -> तो दक्षिणेला (-90° ACW) फिरला आहे -> पायरी २: मिनिट काटा 12 (उत्तर) ला -90° ACW फिरवा -> अंतिम उत्तर: पश्चिम."
              }
            ],
            traps: ["घड्याळ जितके अंश फिरले, दोन्ही काटे तितकेच अंश फिरतात"]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "सकाळची सावली vs संध्याकाळची सावली",
        leftTitle: "सकाळी (सूर्योदय)",
        rightTitle: "संध्याकाळी (सूर्यास्त)",
        rows: [
          ["सावलीची दिशा", "नेहमी पश्चिम", "नेहमी पूर्व"],
          ["डावीकडे सावली असल्यास तोंड", "उत्तर", "दक्षिण"],
          ["उजवीकडे सावली असल्यास तोंड", "दक्षिण", "उत्तर"]
        ],
        takeaway: "फक्त सकाळचे लक्षात ठेवा (डावी = उत्तर, उजवी = दक्षिण); संध्याकाळसाठी बरोबर उलट करा!"
      }
    ],
    quickCheck: [
      {
        q: "अजय पश्चिमेकडे 4 किमी चालला व नंतर उजवीकडे वळून 3 किमी चालला, तर तो मूळ ठिकाणापासून किती किमी अंतरावर आहे?",
        o: ["५ किमी", "७ किमी", "६ किमी", "१ किमी"],
        a: 0,
        hint: "(3, 4, 5) हे पायथागोरस त्रिकुट लावा.",
        e: "√(4² + 3²) = √(16 + 9) = √25 = ५ किमी.",
        explanation: "पश्चिम 4 व उत्तर 3 -> सरळ अंतर = √(4² + 3²) = ५ किमी (वायव्य)."
      },
      {
        q: "सकाळी सूर्योदयानंतर राजूचे तोंड उत्तरेकडे असताना त्याची सावली त्याच्या कोणत्या बाजूला पडेल?",
        o: ["उजव्या बाजूला", "डाव्या बाजूला", "समोर", "मागे"],
        a: 1,
        hint: "सकाळी सावली नेहमी पश्चिमेला पडते, आणि उत्तरेकडे तोंड असताना पश्चिम कोणत्या हाताला असते?",
        e: "उत्तरेकडे तोंड असताना पश्चिम दिशा डाव्या हाताला असते, म्हणून सावली डाव्या बाजूला पडेल.",
        explanation: "सकाळी सावली पश्चिमेला पडते -> उत्तरेकडे तोंड असलेल्या व्यक्तीच्या डाव्या बाजूला पश्चिम असते."
      },
      {
        q: "विजयचे तोंड दक्षिणेकडे आहे. तो घड्याळाच्या दिशेने 180° वळतो व नंतर विरुद्ध दिशेने 90° वळतो, तर आता त्याचे तोंड कोणत्या दिशेला आहे?",
        o: ["पूर्व", "पश्चिम", "उत्तर", "दक्षिण"],
        a: 1,
        hint: "180° (CW) - 90° (ACW) = 90° (CW). दक्षिणेपासून 90° घड्याळाच्या दिशेने जा!",
        e: "दक्षिणेपासून 90° CW म्हणजे पश्चिम दिशा.",
        explanation: "निव्वळ वळण = 180° - 90° = 90° घड्याळाच्या दिशेने -> दक्षिण + 90° CW = पश्चिम."
      },
      {
        q: "एक व्यक्ती पूर्वेकडे 5 मी, नंतर डावीकडे 12 मी चालला, तर मूळ ठिकाणापासूनचे किमान अंतर किती?",
        o: ["१७ मी", "१३ मी", "१५ मी", "७ मी"],
        a: 1,
        hint: "(5, 12, 13) हे प्रसिद्ध पायथागोरस त्रिकुट आठवा!",
        e: "√(5² + 12²) = √(25 + 144) = √169 = १३ मी.",
        explanation: "पूर्व 5 मी व उत्तर 12 मी -> कर्ण = √(25+144) = १३ मीटर."
      },
      {
        q: "जर उत्तरेला ईशान्य म्हटले, तर पूर्वेला काय म्हणाल?",
        o: ["दक्षिण", "आग्नेय", "नैऋत्य", "वायव्य"],
        a: 1,
        hint: "उत्तर -> ईशान्य म्हणजे +45° घड्याळाच्या दिशेने (CW) फिरले आहे.",
        e: "पूर्व + 45° CW = आग्नेय.",
        explanation: "दिशा 45° CW फिरल्या आहेत, म्हणून पूर्वेपासून 45° CW = आग्नेय."
      },
      {
        q: "दुपारी ठीक 12 वाजता सूर्य डोक्यावर असताना तुमची सावली कोणत्या दिशेला पडेल?",
        o: ["पूर्व", "पश्चिम", "दक्षिण", "सावली पडणार नाही"],
        a: 3,
        hint: "सूर्य बरोबर डोक्यावर (90°) असताना सावली कोणत्या बाजूला जाते?",
        e: "दुपारी ठीक 12 वाजता सूर्य डोक्यावर असल्याने सावली पडत नाही.",
        explanation: "दुपारी 12 वाजता प्रकाशकिरणे सरळ डोक्यावर पडल्याने सावली तयार होत नाही."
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
