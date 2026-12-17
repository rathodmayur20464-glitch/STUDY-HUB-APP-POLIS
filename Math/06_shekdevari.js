/* ============================================================
   06_shekdevari.js — पोलीस भरती | गणित | प्रकरण ६
   शेकडेवारी (Percentage — SVG Mind-Map Master Reference)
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
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 190" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="1" y="1" width="698" height="188" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="24" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">शेकडेवारी (Percentage) — अपूर्णांक रूपांतर व वाढ-घट सूत्र</text>'
    + '<rect x="20" y="40" width="210" height="66" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.6"/>'
    + '<text x="125" y="60" text-anchor="middle" fill="#2563EB" font-size="12.5" font-weight="700">% <-> अपूर्णांक जादू</text>'
    + '<text x="125" y="79" text-anchor="middle" fill="#0F172A" font-size="11.5">50%=1/2 | 25%=1/4 | 20%=1/5</text>'
    + '<text x="125" y="96" text-anchor="middle" fill="#1E293B" font-size="11">12.5%=1/8 | 16.66%=1/6</text>'
    + '<rect x="245" y="40" width="210" height="66" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.6"/>'
    + '<text x="350" y="60" text-anchor="middle" fill="#0D9488" font-size="12.5" font-weight="700">सलग वाढ-घट महा-सूत्र</text>'
    + '<text x="350" y="80" text-anchor="middle" fill="#0F172A" font-size="12.5" font-weight="700">x + y + (xy / 100)</text>'
    + '<text x="350" y="96" text-anchor="middle" fill="#475569" font-size="10.5">वाढ = (+) | घट = (-)</text>'
    + '<rect x="470" y="40" width="210" height="66" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.6"/>'
    + '<text x="575" y="60" text-anchor="middle" fill="#D97706" font-size="12.5" font-weight="700">तुलना (जास्त / कमी)</text>'
    + '<text x="575" y="80" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="700">[R / (100 ± R)] × 100</text>'
    + '<text x="575" y="96" text-anchor="middle" fill="#475569" font-size="10.5">भाव वाढला -> वापर किती % कमी?</text>'
    + '<rect x="20" y="120" width="660" height="54" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.6"/>'
    + '<text x="350" y="140" text-anchor="middle" fill="#DC2626" font-size="12.5" font-weight="700">१०० मानून सोडवण्याची सुवर्ण सवय (निवडणूक, पगार, परीक्षा, लोकसंख्या)</text>'
    + '<text x="350" y="159" text-anchor="middle" fill="#0F172A" font-size="11.5">नेहमी एकूण मूल्य = 100% माना -> उरलेले % काढा -> तिरकस गुणाकाराने ५ सेकंदांत उत्तर!</text>'
    + '</svg>';

  const DATA = {
    id: "06_shekdevari",
    root: {
      title: "शेकडेवारी (Percentage)",
      weight: "२–३ गुण फिक्स",
      core: "शेकडेवारी हा नफा-तोटा आणि व्याज या प्रकरणांचा कणा आहे! अपूर्णांक चार्ट, x + y + xy/100 सूत्र आणि निवडणूक-परीक्षा-लोकसंख्या ट्रिक्स पक्क्या करा.",
      svgIcon: "book",
      diagramSvg: DIAGRAM_SVG
    },
    branches: [
      {
        id: "fraction_chart",
        title: "१. अपूर्णांक-टक्केवारी झटपट चार्ट व मूलभूत गणिते",
        color: "#2563EB",
        icon: "%",
        svgIcon: "layers",
        nodes: [
          {
            title: "टक्केवारीचे अपूर्णांक रूपांतर (वेळ वाचवणारा चार्ट)",
            badge: "१००% IMP",
            summary: "'शेकडा' म्हणजे १०० पैकी किती. अपूर्णांकाचे टक्केवारीत रूपांतर करण्यासाठी × 100 करा, आणि टक्केवारीचे अपूर्णांकात रूपांतर करण्यासाठी ÷ 100 करा.",
            trick: "१०% काढायचे = शेवटचे एक शून्य काढा (किंवा १ घर डावीकडे दशांश). १% काढायचे = २ घरे डावीकडे दशांश! उदा. 450 चे 10% = 45, 20% = 90!",
            smartHint: "x चे y% = y चे x% नेहमी समान असते! उदा. '25 चे 48%' काढण्यापेक्षा '48 चे 25%' (= 48/4 = 12) काढणे १ सेकंदात होते!",
            weakSpotAlert: "'A हा B च्या किती टक्के आहे?' या प्रश्नात 'च्या / पेक्षा' ज्या शब्दासोबत असतो तो नेहमी छेदात (खाली) घ्या! उदा. '20 हे 80 च्या किती टक्के?' = (20/80)×100 = 25%.",
            rows: [
              ["1/2 = 50%", "1/3 = 33.33% (33 1/3%)"],
              ["1/4 = 25%", "1/5 = 20%"],
              ["1/6 = 16.66% (16 2/3%)", "1/7 = 14.28% (14 2/7%)"],
              ["1/8 = 12.5%", "1/9 = 11.11%"],
              ["1/10 = 10%", "1/12 = 8.33%"],
              ["3/4 = 75%", "2/5 = 40% | 3/5 = 60% | 4/5 = 80%"]
            ],
            stepByStepExamples: [
              {
                word: "480 चे 12.5% किती?",
                reason: "ट्रिक: चार्टनुसार 12.5% = 1/8 -> पायरी १: 480 × (1/8) -> पायरी २: 480 ÷ 8 -> अंतिम उत्तर: ६०."
              },
              {
                word: "एका संख्येचे 35% म्हणजे 140 आहे, तर ती संख्या कोणती?",
                reason: "दिलेली माहिती: 35% = 140 -> पायरी १: 1% = 140 / 35 = 4 -> पायरी २: 100% = 4 × 100 -> अंतिम उत्तर: ४००."
              },
              {
                word: "150 हे 600 च्या किती टक्के आहे?",
                reason: "ट्रिक: '600 च्या' म्हणून 600 छेदात -> पायरी १: (150 / 600) × 100 -> पायरी २: (1/4) × 100 -> अंतिम उत्तर: २५%."
              }
            ],
            traps: ["'च्या' किंवा 'पेक्षा' असलेली संख्या नेहमी छेदात (खाली) ठेवा"]
          }
        ]
      },
      {
        id: "vadh_ghat",
        title: "२. सलग वाढ-घट सूत्र व भाववाढ-वापर गणिते",
        color: "#0D9488",
        icon: "±",
        svgIcon: "branch",
        nodes: [
          {
            title: "सलग वाढ-घट (x + y + xy/100) आणि भाववाढ ट्रिक",
            badge: "१००% PYQ",
            summary: "एखाद्या संख्येत, पगारात किंवा आयताच्या लांबी-रुंदीत दोन वेळा बदल (वाढ/घट) झाल्यास एकूण शेकडा बदल या सूत्राने ५ सेकंदांत निघतो.",
            trick: "१) सलग बदल = x + y + (xy/100). २) समान % वाढ व घट (उदा. +20% आणि -20%) = नेहमी घटच होते = x²/100%! ३) भाव R% वाढला तर वापर किती % कमी करावा = [R / (100 + R)] × 100!",
            smartHint: "साखरेचा भाव 25% वाढला -> वापर किती % कमी? 25% = 1/4 वाढ -> एक घर खाली या 1/5 = 20% कमी! (भाव 20% = 1/5 कमी -> एक घर वर जा 1/4 = 25% जास्त वापर!).",
            weakSpotAlert: "एकाचा पगार आधी 20% वाढवला आणि नंतर 20% कमी केला, तर विद्यार्थी '0% बदल (तोच राहील)' टिक करतात — महाचूक! समान % वाढ व घट झाल्यास नेहमी x²/100 = 400/100 = 4% घटच होते!",
            stepByStepExamples: [
              {
                word: "एका वस्तूची किंमत आधी 20% वाढवली आणि नंतर 10% कमी केली, तर मूळ किमतीत किती % बदल झाला?",
                reason: "दिलेली माहिती: x = +20, y = -10 -> सूत्र: x + y + (xy/100) -> पायरी १: 20 - 10 + (20 × -10)/100 -> पायरी २: 10 - 2 = +8 -> अंतिम उत्तर: ८% वाढ."
              },
              {
                word: "साखरेचे भाव 25% वाढले, तर गृहिणीने साखरेचा वापर किती % कमी करावा म्हणजे खर्च तोच राहील?",
                reason: "दिलेली माहिती: R = 25% वाढ -> सूत्र: [R / (100 + R)] × 100 -> पायरी १: (25 / 125) × 100 -> पायरी २: (1/5) × 100 -> अंतिम उत्तर: २०% कमी."
              },
              {
                word: "एका चौरसाची बाजू 10% वाढवली, तर त्याच्या क्षेत्रफळात किती % वाढ होईल?",
                reason: "दिलेली माहिती: x = +10, y = +10 -> सूत्र: 10 + 10 + (10×10)/100 -> पायरी १: 20 + 1 -> अंतिम उत्तर: २१% वाढ."
              }
            ],
            traps: ["समान % वाढ व घट = नेहमी (x²/100)% घटच होते"]
          }
        ]
      },
      {
        id: "nivadnuk_pagar",
        title: "३. निवडणूक मतांची व पगार-खर्चाची गणिते",
        color: "#D97706",
        icon: "नि",
        svgIcon: "compass",
        nodes: [
          {
            title: "निवडणूक (विजयी vs पराभूत) आणि पगार (उरलेल्या रकमेपैकी)",
            badge: "सुपर PYQ",
            summary: "निवडणुकीत एकूण मते 100% मानून जिंकलेला व हरलेला उमेदवार यांच्या मतांतील % फरक = मताधिक्य असते.",
            trick: "विजयी उमेदवाराला 60% मते मिळाली -> पराभूताला 40% -> फरक = (60 - 40) = 20% = मताधिक्य!",
            smartHint: "पगारात 'उरलेल्या रकमेपैकी' (Remaining) शब्द आल्यास साखळी गुणाकार करा: पगार × (100-a)/100 × (100-b)/100 = शिल्लक!",
            weakSpotAlert: "पगाराच्या गणितात 'एकूण पगाराच्या 20% भाड्यावर व 30% जेवणावर' (सरळ बेरीज = 50% खर्च) आणि '20% भाड्यावर व उरलेल्याच्या 30% जेवणावर' (साखळी पद्धत!) यात खूप मोठा फरक आहे!",
            stepByStepExamples: [
              {
                word: "एका निवडणुकीत दोन उमेदवार होते. विजयी उमेदवाराला 58% मते मिळाली व तो 320 मतांनी जिंकला, तर एकूण मतदान किती झाले?",
                reason: "पायरी १: विजयी = 58%, पराभूत = 100 - 58 = 42% -> पायरी २: मतांतील % फरक = 58% - 42% = 16% -> पायरी ३: 16% = 320 -> 1% = 20 -> 100% = 20 × 100 -> अंतिम उत्तर: २००० मते."
              },
              {
                word: "रमेश त्याच्या पगाराच्या 20% घरभाड्यावर व उरलेल्या रकमेच्या 25% शिक्षणावर खर्च करतो. तरीही त्याच्याकडे 6000 रुपये उरतात, तर त्याचा पगार किती?",
                reason: "सूत्र: पगार × (80/100) × (75/100) = 6000 -> पायरी १: पगार × (4/5) × (3/4) = 6000 -> पायरी २: पगार × (3/5) = 6000 -> पायरी ३: पगार = (6000 × 5) / 3 -> अंतिम उत्तर: १०,००० रुपये."
              },
              {
                word: "सीता आपल्या पगाराच्या 30% अन्नावर व 45% इतर खर्चावर खर्च करते. तिची बचत 5000 रुपये असल्यास तिचा पगार किती?",
                reason: "येथे 'उरलेल्या' शब्द नाही -> पायरी १: एकूण खर्च = 30% + 45% = 75% -> पायरी २: बचत = 100% - 75% = 25% -> पायरी ३: 25% = 5000 -> 100% = 5000 × 4 -> अंतिम उत्तर: २०,००० रुपये."
              }
            ],
            traps: ["'उरलेल्यापैकी' शब्द असल्यास साखळी गुणाकार करा; नसल्यास टक्केवारीची थेट बेरीज करा"]
          }
        ]
      },
      {
        id: "pariksha_loksankhya",
        title: "४. परीक्षा (उत्तीर्ण-अनुत्तीर्ण) व लोकसंख्या वाढ-घट",
        color: "#DC2626",
        icon: "प",
        svgIcon: "shield",
        nodes: [
          {
            title: "परीक्षा पास-नापास आणि लोकसंख्या चक्रवाढ वाढ/घट",
            badge: "WEAK SPOT",
            summary: "परीक्षेत पास होण्यासाठी लागणारे किमान गुण (Passing Marks) समान करून टक्केवारीचा फरक काढला जातो. लोकसंख्या दरवर्षी चक्रवाढ पद्धतीने वाढते किंवा घटते.",
            trick: "१) परीक्षा: एका विद्यार्थ्याला A% गुण मिळून तो X गुणांनी नापास झाला -> पासिंग गुण = A% + X. २) लोकसंख्या: n वर्षांनंतर = P × [(100 ± R)/100]ⁿ.",
            smartHint: "दोन विषयांच्या वेन आकृती (Venn Diagram) गणितात: एकूण पास % = (विषय १ पास + विषय २ पास) - दोन्हीत पास!",
            weakSpotAlert: "लोकसंख्येच्या प्रश्नात '२ वर्षांपूर्वीची लोकसंख्या किती?' विचारल्यास अपूर्णांक उलटा करा: आजची लोकसंख्या × [100 / (100 + R)]²!",
            stepByStepExamples: [
              {
                word: "एका परीक्षेत पास होण्यासाठी 40% गुण लागतात. एका विद्यार्थ्याला 130 गुण मिळाले व तो 30 गुणांनी नापास झाला, तर परीक्षा किती गुणांची होती?",
                reason: "पायरी १: पासिंग गुण = 130 + 30 = 160 -> पायरी २: 40% = 160 -> 1% = 4 -> पायरी ३: 100% = 4 × 100 -> अंतिम उत्तर: ४०० गुण."
              },
              {
                word: "एका वर्गात 70% विद्यार्थी गणितात, 60% इंग्रजीत आणि 40% दोन्ही विषयांत पास झाले, तर एकूण किती % विद्यार्थी पास झाले?",
                reason: "सूत्र: एकूण पास = (70 + 60) - 40 -> पायरी १: 130 - 40 = 90% -> अंतिम उत्तर: ९०% पास (म्हणजेच १०% दोन्ही विषयांत नापास)."
              },
              {
                word: "एका गावाची लोकसंख्या 10,000 असून ती दरवर्षी 10% ने वाढते, तर २ वर्षांनंतर लोकसंख्या किती होईल?",
                reason: "सूत्र: P × (110/100) × (110/100) -> पायरी १: 10000 × (11/10) × (11/10) -> पायरी २: 100 × 121 -> अंतिम उत्तर: १२,१००."
              }
            ],
            traps: ["लोकसंख्या 'नंतरची' = (100+R)/100 ने गुणा | 'पूर्वीची' = 100/(100+R) ने गुणा"]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "'सरळ खर्च' vs 'उरलेल्या रकमेपैकी खर्च'",
        leftTitle: "सरळ खर्च (उरलेल्या शब्द नाही)",
        rightTitle: "उरलेल्या रकमेपैकी खर्च",
        rows: [
          ["उदाहरण", "20% अन्नावर व 30% भाड्यावर", "20% अन्नावर व उरलेल्याच्या 30% भाड्यावर"],
          ["बचत %", "100 - (20+30) = 50%", "100 × (80/100) × (70/100) = 56%"]
        ],
        takeaway: "'उरलेल्या' हा एक शब्द संपूर्ण उत्तर बदलतो — प्रश्न वाचताना त्या शब्दाला लगेच अधोरेखित करा!"
      }
    ],
    quickCheck: [
      {
        q: "एका वस्तूची किंमत आधी 10% वाढवली व नंतर 10% कमी केली, तर मूळ किमतीत काय बदल होईल?",
        o: ["काहीच बदल नाही", "१% वाढ", "१% घट", "२% घट"],
        a: 2,
        hint: "समान % वाढ व घट झाल्यास नेहमी (x² / 100)% घटच होते.",
        e: "(10 × 10) / 100 = १% घट.",
        explanation: "समान % वाढ व घट असल्याने नेहमी घटच होते = 10²/100 = १% घट."
      },
      {
        q: "तेलाचे भाव 20% वाढले, तर गृहिणीने वापर किती % कमी करावा म्हणजे खर्च तोच राहील?",
        o: ["२०%", "२५%", "१६.६६%", "१५%"],
        a: 2,
        hint: "सूत्र: [R / (100 + R)] × 100 = (20 / 120) × 100.",
        e: "(20 / 120) × 100 = (1/6) × 100 = १६.६६% (16 2/3%).",
        explanation: "वापर घट % = (20 / 120) × 100 = 100/6 = १६.६६%."
      },
      {
        q: "एका निवडणुकीत विजयी उमेदवाराला 62% मते मिळाली व तो 480 मतांनी जिंकला, तर एकूण मते किती?",
        o: ["१५००", "२०००", "२४००", "३०००"],
        a: 1,
        hint: "पराभूताला 38% मते मिळाली. फरक = 62% - 38% = 24% = 480.",
        e: "24% = 480 -> 1% = 20 -> 100% = २००० मते.",
        explanation: "विजयी 62%, पराभूत 38%. फरक = 24% = 480 -> एकूण मते = (480 / 24) × 100 = २०००."
      },
      {
        q: "एका परीक्षेत पास होण्यासाठी 35% गुण आवश्यक आहेत. राजूला 115 गुण मिळाले व तो 25 गुणांनी नापास झाला, तर एकूण गुण किती?",
        o: ["३००", "३५०", "४००", "५००"],
        a: 2,
        hint: "पास होण्यासाठी लागणारे गुण = 115 + 25 = 140 म्हणजेच 35%.",
        e: "35% = 140 -> 1% = 4 -> 100% = ४०० गुण.",
        explanation: "पासिंग गुण = 115 + 25 = 140. जर 35% = 140, तर 100% = (140 / 35) × 100 = ४००."
      },
      {
        q: "एका शहराची लोकसंख्या 20,000 असून दरवर्षी 5% ने वाढते, तर २ वर्षांनंतर लोकसंख्या किती होईल?",
        o: ["२२,०००", "२२,०५०", "२२,५००", "२१,०५०"],
        a: 1,
        hint: "20000 × (105/100) × (105/100) सोडवा.",
        e: "20000 × (21/20) × (21/20) = 50 × 441 = २२,०५०.",
        explanation: "20000 × (105/100) × (105/100) = 2 × 105 × 105 = २२,०५०."
      },
      {
        q: "एका संख्येचे 20% म्हणजे 50 आहे, तर त्या संख्येचे 60% किती?",
        o: ["१००", "१२५", "१५०", "२५०"],
        a: 2,
        hint: "20% च्या तिप्पट म्हणजे 60% — मग 50 ची थेट तिप्पट करा!",
        e: "20% = 50 -> 60% (तिप्पट) = 50 × 3 = १५०.",
        explanation: "20% च्या ३ पट = 60%, म्हणून 50 × 3 = १५० (मूळ संख्या काढण्याचीही गरज नाही!)."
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
