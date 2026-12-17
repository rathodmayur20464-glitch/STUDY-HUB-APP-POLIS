/* ============================================================
   07_baithak_vyavastha.js — पोलीस भरती | बुद्धिमत्ता | प्रकरण ७
   बैठक व्यवस्था व क्रमवारी (Seating & Ranking — Arrow SVG)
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

  /* WHITE-THEME CIRCULAR TABLE & LINEAR ROW ARROW SVG DIAGRAM */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 215" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<defs>'
    + '<marker id="arrB7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#2563EB"/></marker>'
    + '<marker id="arrT7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#0D9488"/></marker>'
    + '<marker id="arrR7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#DC2626"/></marker>'
    + '</defs>'
    + '<rect x="1" y="1" width="698" height="213" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="22" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">वर्तुळाकार बैठक (केंद्राकडे तोंड) आणि रेषीय रांग सूत्रे — व्हिज्युअल अ‍ॅरो</text>'
    + '<rect x="18" y="34" width="320" height="168" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.5"/>'
    + '<text x="178" y="53" text-anchor="middle" fill="#2563EB" font-size="12" font-weight="700">वर्तुळाकार टेबल (केंद्राकडे तोंड)</text>'
    + '<circle cx="178" cy="124" r="46" fill="#FFFFFF" stroke="#2563EB" stroke-width="2"/>'
    + '<circle cx="178" cy="124" r="4" fill="#2563EB"/>'
    + '<text x="178" y="138" text-anchor="middle" fill="#475569" font-size="10">केंद्र</text>'
    + '<circle cx="178" cy="170" r="11" fill="#FEF3C7" stroke="#D97706" stroke-width="1.6"/>'
    + '<text x="178" y="174" text-anchor="middle" fill="#B45309" font-size="10.5" font-weight="700">A</text>'
    + '<path d="M196 170 Q232 162 232 132" stroke="#0D9488" stroke-width="2" marker-end="url(#arrT7)"/>'
    + '<text x="275" y="152" text-anchor="middle" fill="#0D9488" font-size="10.5" font-weight="700">उजवी (ACW)</text>'
    + '<path d="M160 170 Q124 162 124 132" stroke="#DC2626" stroke-width="2" marker-end="url(#arrR7)"/>'
    + '<text x="82" y="152" text-anchor="middle" fill="#DC2626" font-size="10.5" font-weight="700">डावी (CW)</text>'
    + '<text x="178" y="196" text-anchor="middle" fill="#1E3A8A" font-size="10.5" font-weight="700">सुरुवात नेहमी तळाच्या (A) जागेपासून करा!</text>'
    + '<rect x="356" y="34" width="326" height="168" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5"/>'
    + '<text x="519" y="53" text-anchor="middle" fill="#0D9488" font-size="12" font-weight="700">रेषीय रांग व क्रमवारी (Ranking Formula)</text>'
    + '<line x1="382" y1="96" x2="656" y2="96" stroke="#2563EB" stroke-width="2.4" marker-end="url(#arrB7)"/>'
    + '<circle cx="519" cy="96" r="13" fill="#FEF3C7" stroke="#D97706" stroke-width="1.8"/>'
    + '<text x="519" y="100" text-anchor="middle" fill="#B45309" font-size="11" font-weight="700">X</text>'
    + '<text x="438" y="84" text-anchor="middle" fill="#2563EB" font-size="11" font-weight="700">डावीकडून (L)</text>'
    + '<text x="600" y="84" text-anchor="middle" fill="#DC2626" font-size="11" font-weight="700">उजवीकडून (R)</text>'
    + '<rect x="374" y="118" width="290" height="32" rx="7" fill="#FFFFFF" stroke="#0D9488"/>'
    + '<text x="519" y="139" text-anchor="middle" fill="#0F172A" font-size="12.5" font-weight="700">एकूण (Total) = L + R - 1</text>'
    + '<rect x="374" y="158" width="290" height="32" rx="7" fill="#FFFBEB" stroke="#D97706"/>'
    + '<text x="519" y="179" text-anchor="middle" fill="#B45309" font-size="11.5" font-weight="700">दुसऱ्या बाजूने क्रमांक = (Total - दिलेला) + 1</text>'
    + '</svg>';

  const DATA = {
    id: "07_baithak_vyavastha",
    root: {
      title: "बैठक व्यवस्था व क्रमवारी (Seating & Ranking)",
      weight: "२–३ गुण फिक्स",
      core: "रांगेतील क्रमवारीसाठी Total = L + R - 1 हे एकमेव सूत्र आणि वर्तुळाकार बैठकीसाठी 'केंद्राकडे तोंड: डावी = CW, उजवी = ACW' हा नियम पक्का करा!",
      svgIcon: "book",
      diagramSvg: DIAGRAM_SVG
    },
    branches: [
      {
        id: "rangetil_sthan",
        title: "१. रांगेतील स्थान व एकूण संख्या (Ranking Basic)",
        color: "#2563EB",
        icon: "L+R",
        svgIcon: "layers",
        nodes: [
          {
            title: "Total = L + R - 1 आणि मधली संख्या काढणे",
            badge: "१००% IMP",
            summary: "एकाच व्यक्तीचा क्रमांक दोन्ही टोकांकडून (डावीकडून L व उजवीकडून R) मोजल्यामुळे तो व्यक्ती दोनदा मोजला जातो, म्हणून एकूण संख्या काढताना -1 करतात!",
            trick: "१) एकूण मुले = (डावीकडून क्रमांक + उजवीकडून क्रमांक) - 1. २) दुसऱ्या बाजूने क्रमांक = (एकूण मुले - दिलेला क्रमांक) + 1. ३) अगदी मध्यभागी असलेली व्यक्ती = (एकूण + 1) / 2!",
            smartHint: "कोणत्याही रांगेत एका व्यक्तीच्या 'पुढे 8 जण' आणि 'मागे 12 जण' असतील, तर तो स्वतः +1 मिळून एकूण = 8 + 12 + 1 = 21 जण! ('क्रमांक' दिला तर -1, 'व्यक्ती' दिल्या तर +1!).",
            weakSpotAlert: "'रामचा क्रमांक डावीकडून 10 वा' (L=10) आणि 'रामच्या डावीकडे 10 मुले आहेत' (म्हणजे रामचा क्रमांक 11 वा!) — या दोन वाक्यांतील सूक्ष्म फरक नीट वाचा!",
            stepByStepExamples: [
              {
                word: "एका रांगेत राजूचा क्रमांक डावीकडून 15 वा व उजवीकडून 20 वा आहे, तर रांगेत एकूण मुले किती?",
                reason: "सूत्र: Total = L + R - 1 -> पायरी १: 15 + 20 - 1 = 35 - 1 -> अंतिम उत्तर: ३४ मुले."
              },
              {
                word: "45 विद्यार्थ्यांच्या रांगेत सीताचा वरून 18 वा क्रमांक आहे, तर तिचा खालून क्रमांक कितवा?",
                reason: "सूत्र: खालून क्रमांक = (एकूण - वरून) + 1 -> पायरी १: (45 - 18) + 1 = 27 + 1 -> अंतिम उत्तर: २८ वा."
              },
              {
                word: "एका रांगेत अमितच्या पुढे 7 मुले व मागे 13 मुले आहेत, तर रांगेत एकूण किती मुले आहेत?",
                reason: "पायरी १: पुढे 7 + स्वतः अमित 1 + मागे 13 -> पायरी २: 7 + 1 + 13 -> अंतिम उत्तर: २१ मुले."
              }
            ],
            traps: ["'क्रमांक' दिला तर -1 करा; 'पुढे/मागे असलेली मुले' दिली तर +1 करा!"]
          }
        ]
      },
      {
        id: "adalabadal_trick",
        title: "२. जागांची अदलाबदल (Interchange Position Trick)",
        color: "#0D9488",
        icon: "<->",
        svgIcon: "branch",
        nodes: [
          {
            title: "A व B ने आपापल्या जागा बदलल्या (५ सेकंद ट्रिक)",
            badge: "१००% PYQ",
            summary: "दोन व्यक्तींनी आपल्या जागांची अदलाबदल केल्यावर एकाचा नवीन क्रमांक दिला जातो आणि एकूण मुले किंवा दुसऱ्याचा नवीन क्रमांक विचारला जातो.",
            trick: "१) एकूण मुले = (एकाचा नवीन क्रमांक + दुसऱ्याचा जुना क्रमांक) - 1! २) दुसऱ्याचा नवीन क्रमांक = पहिल्याचा क्रमांक जितक्याने वाढला/कमी झाला, तितक्यानेच दुसऱ्याचा वाढवा/कमी करा!",
            smartHint: "दोघांमधील मधली मुले = (एकाच्या नवीन व जुन्या क्रमांकातील फरक) - 1!",
            weakSpotAlert: "एकूण मुले काढताना नेहमी 'एकाचा नवीन' आणि 'दुसऱ्याचा जुना' यांचीच बेरीज करून -1 करा! एकाच व्यक्तीचे दोन्ही क्रमांक जोडू नका!",
            stepByStepExamples: [
              {
                word: "एका रांगेत A डावीकडून 10 वा व B उजवीकडून 15 वा आहे. त्यांनी जागा बदलल्यावर A डावीकडून 18 वा होतो, तर रांगेत एकूण मुले किती व B चा उजवीकडून नवीन क्रमांक कोणता?",
                reason: "पायरी १ (एकूण): (A चा नवीन 18 + B चा जुना 15) - 1 = 33 - 1 = 32 मुले -> पायरी २ (B चा नवीन): A हा 10 वरून 18 (+8 ने वाढला), म्हणून B सुद्धा 15 + 8 = 23 वा होईल -> अंतिम उत्तर: एकूण ३२ मुले, B चा नवीन क्रमांक २३ वा."
              },
              {
                word: "वरीलच उदाहरणात A आणि B यांच्या दरम्यान किती मुले आहेत?",
                reason: "ट्रिक: (A चा नवीन - A चा जुना) - 1 -> पायरी १: (18 - 10) - 1 = 8 - 1 -> अंतिम उत्तर: ७ मुले."
              }
            ],
            traps: ["जागा बदलल्यावर दोघांच्या क्रमांकात सारखाच (+ किंवा -) बदल होतो!"]
          }
        ]
      },
      {
        id: "vartulakar_baithak",
        title: "३. वर्तुळाकार बैठक व्यवस्था (Circular Seating)",
        color: "#D97706",
        icon: "O",
        svgIcon: "compass",
        nodes: [
          {
            title: "केंद्राकडे तोंड vs केंद्राबाहेर तोंड (CW / ACW नियम)",
            badge: "१००% PYQ",
            summary: "४, ६ किंवा ८ व्यक्ती गोलाकार टेबलाभोवती बसलेल्या असतात. सुरुवात नेहमी तळाच्या जागेवर (6 वाजल्याच्या जागेवर) बसवून करा कारण तिथे आपला उजवा हात = उजवी बाजू असते!",
            trick: "केंद्राकडे तोंड: डावी बाजू = घड्याळाच्या दिशेने (CW) | उजवी बाजू = घड्याळाच्या विरुद्ध (ACW)! केंद्राबाहेर तोंड असल्यास अगदी उलट!",
            smartHint: "'आणि / परंतु / पण' हा शब्द नेहमी पहिल्या व्यक्तीसाठी येतो; तर 'जो / जी / ज्याच्या' हा शब्द नेहमी लगतच्या (दुसऱ्या) व्यक्तीसाठी येतो!",
            weakSpotAlert: "'A हा B च्या उजवीकडे दुसरा आहे, जो C च्या डावीकडे आहे' -> येथे 'जो' म्हणजे B (A नव्हे!). या एका शब्दामुळे संपूर्ण आकृती चुकू शकते!",
            stepByStepExamples: [
              {
                word: "A, B, C, D हे चार मित्र गोलाकार टेबलाभोवती केंद्राकडे तोंड करून बसले आहेत. A हा B च्या समोर आहे. C हा A च्या उजवीकडे आहे, तर D च्या उजवीकडे कोण बसले आहे?",
                reason: "पायरी १: तळाशी A बसवा -> A च्या समोर वर B -> पायरी २: A च्या उजवीकडे (ACW) C -> पायरी ३: उरलेली डावी जागा D ची -> पायरी ४: D (डावी बाजू) च्या उजवीकडे (ACW) तळाचा A आहे -> अंतिम उत्तर: A."
              },
              {
                word: "६ मित्र गोलाकार बसले आहेत. P हा Q च्या समोर आहे. R हा P च्या उजवीकडे व S च्या डावीकडे आहे. T हा Q च्या उजवीकडे आहे, तर U कोणाच्या समोर आहे?",
                reason: "पायरी १: वर्तुळावर ६ समोरासमोर बिंदू काढा -> तळाशी P, वर Q -> P च्या उजवीकडे R, R च्या उजवीकडे S -> Q च्या उजवीकडे (डाव्या वरच्या बाजूला) T -> उरलेली जागा (डाव्या खालच्या बाजूला) U -> U च्या बरोबर समोर S -> अंतिम उत्तर: S."
              }
            ],
            traps: ["'जो / जी' = लगतच्या व्यक्तीसाठी | 'आणि / पण' = पहिल्या व्यक्तीसाठी"]
          }
        ]
      },
      {
        id: "reshiy_baithak",
        title: "४. रेषीय बैठक व तुलनात्मक क्रमवारी (उंच-ठेंगणा / जड-हलका)",
        color: "#7C3AED",
        icon: ">/<",
        svgIcon: "shield",
        nodes: [
          {
            title: "रेषीय रांग (उत्तरेकडे तोंड) व > चिन्हाने उंची/वजन क्रम",
            badge: "सोपे गुण",
            summary: "रेषीय बैठकीत दिशा दिली नसेल तर नेहमी सर्वांचे तोंड 'उत्तरेकडे' माना — म्हणजे आपली डावी तीच त्यांची डावी व आपली उजवी तीच त्यांची उजवी!",
            trick: "उंच-ठेंगणा किंवा हुशार-कमकुवत गणितात नेहमी '>' (मोठा) चिन्हाची एकच सरळ रांग बनवा (डावीकडे सर्वात मोठा, उजवीकडे सर्वात लहान)!",
            smartHint: "'A हा फक्त B पेक्षा उंच आहे' याचा अर्थ A हा शेवटून दुसरा आणि B सर्वात ठेंगणा (शेवटचा) आहे!",
            weakSpotAlert: "रांगेत दक्षिण दिशेला तोंड असेल तर आपला उजवा हात ही त्यांची डावी बाजू होते — दिशा उत्तरेकडे आहे की दक्षिणेकडे ते आधी पहा!",
            stepByStepExamples: [
              {
                word: "पाच मित्रांत राम शामपेक्षा उंच आहे पण अजयपेक्षा ठेंगणा आहे. विजय फक्त अमितपेक्षा उंच आहे, तर सर्वात उंच कोण?",
                reason: "पायरी १: अजय > राम > शाम -> पायरी २: विजय फक्त अमितपेक्षा उंच म्हणजे विजय > अमित हे दोघे सर्वात शेवटी -> पायरी ३: पूर्ण क्रम: अजय > राम > शाम > विजय > अमित -> अंतिम उत्तर: अजय."
              },
              {
                word: "A, B, C, D, E हे उत्तरेकडे तोंड करून एका रांगेत बसले आहेत. C अगदी मध्यभागी आहे. A व B टोकांना आहेत. D हा A च्या लगेच उजवीकडे आहे, तर E च्या लगेच उजवीकडे कोण?",
                reason: "पायरी १: 5 जागा: _ _ C _ _ -> पायरी २: D हा A च्या उजवीकडे म्हणून A डाव्या टोकावर (1), D (2), C (3), उरलेली जागा E (4) आणि उजव्या टोकावर B (5) -> क्रम: A D C E B -> पायरी ३: E च्या लगेच उजवीकडे = B -> अंतिम उत्तर: B."
              }
            ],
            traps: ["दिशा दिली नसल्यास रेषीय बैठकीत नेहमी उत्तरेकडे तोंड माना"]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "'आणि / पण' vs 'जो / जी' (बैठक व्यवस्थेतील मोठा सापळा)",
        leftTitle: "'आणि / परंतु / पण' शब्द",
        rightTitle: "'जो / जी / ज्याच्या' शब्द",
        rows: [
          ["कोणासाठी वापरतात?", "नेहमी वाक्यातील पहिल्या व्यक्तीसाठी", "नेहमी लगतच्या (दुसऱ्या) व्यक्तीसाठी"],
          ["उदा. 'A हा B च्या उजवीकडे आहे...'", "...आणि C च्या डावीकडे (म्हणजे A)", "...जो C च्या डावीकडे (म्हणजे B)"]
        ],
        takeaway: "'जो/जी' दिसले की लगेच मागच्या नावाशी जोडा; 'आणि/पण' दिसले की पहिल्या नावाशी जोडा!"
      }
    ],
    quickCheck: [
      {
        q: "एका रांगेत रमेशचा क्रमांक डावीकडून 12 वा व उजवीकडून 18 वा आहे, तर त्या रांगेत एकूण किती मुले आहेत?",
        o: ["२८", "२९", "३०", "३१"],
        a: 1,
        hint: "Total = L + R - 1 हे सूत्र वापरा.",
        e: "12 + 18 - 1 = 30 - 1 = २९ मुले.",
        explanation: "एकूण मुले = (12 + 18) - 1 = २९."
      },
      {
        q: "50 विद्यार्थ्यांच्या रांगेत प्रियाचा वरून 21 वा क्रमांक आहे, तर तिचा खालून क्रमांक कितवा?",
        o: ["२९ वा", "३० वा", "३१ वा", "३२ वा"],
        a: 1,
        hint: "खालून क्रमांक = (एकूण - वरून) + 1.",
        e: "(50 - 21) + 1 = 29 + 1 = ३० वा.",
        explanation: "दुसऱ्या बाजूने क्रमांक = (50 - 21) + 1 = ३० वा."
      },
      {
        q: "एका रांगेत A डावीकडून 8 वा व B उजवीकडून 12 वा आहे. त्यांनी जागा बदलल्यावर A डावीकडून 15 वा होतो, तर रांगेत एकूण मुले किती?",
        o: ["२५", "२६", "२७", "२८"],
        a: 1,
        hint: "एकूण = (एकाचा नवीन 15 + दुसऱ्याचा जुना 12) - 1.",
        e: "(15 + 12) - 1 = 27 - 1 = २६ मुले.",
        explanation: "अदलाबदल सूत्र: (A चा नवीन + B चा जुना) - 1 = (15 + 12) - 1 = २६."
      },
      {
        q: "वर्तुळाकार टेबलाभोवती केंद्राकडे तोंड करून बसल्यास 'उजवी बाजू' म्हणजे कोणती दिशा असते?",
        o: ["घड्याळाच्या दिशेने (CW)", "घड्याळाच्या विरुद्ध दिशेने (ACW)", "वरची बाजू", "खालची बाजू"],
        a: 1,
        hint: "तळाच्या (6 वाजल्याच्या) जागेवर बसून विचार करा — तुमचा उजवा हात 5, 4, 3 कडे जातो!",
        e: "केंद्राकडे तोंड असताना उजवी बाजू म्हणजे घड्याळाच्या काट्याच्या विरुद्ध दिशा (ACW).",
        explanation: "केंद्राकडे तोंड: उजवी = ACW (घड्याळाच्या विरुद्ध), डावी = CW (घड्याळाच्या दिशेने)."
      },
      {
        q: "एका रांगेत किरण अगदी मध्यभागी असून त्याचा क्रमांक 14 वा आहे, तर रांगेत एकूण मुले किती?",
        o: ["२६", "२७", "२८", "२९"],
        a: 1,
        hint: "मध्यभागी 14 वा म्हणजे डावीकडूनही 14 वा आणि उजवीकडूनही 14 वा!",
        e: "14 + 14 - 1 = २७ मुले (किंवा 2 × 14 - 1 = २७).",
        explanation: "दोन्ही बाजूंनी 14 वा असल्याने एकूण = 14 + 14 - 1 = २७."
      },
      {
        q: "P, Q, R, S, T मध्ये P हा Q पेक्षा उंच पण R पेक्षा ठेंगणा आहे. S हा फक्त T पेक्षा उंच आहे, तर सर्वात ठेंगणा कोण?",
        o: ["Q", "S", "T", "P"],
        a: 2,
        hint: "'S हा फक्त T पेक्षा उंच आहे' या वाक्याचा अर्थ पहा!",
        e: "S फक्त एकाच व्यक्तीपेक्षा (T पेक्षा) उंच आहे, म्हणजे T सर्वात ठेंगणा आहे.",
        explanation: "क्रम: R > P > Q > S > T -> सर्वात ठेंगणा = T."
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
