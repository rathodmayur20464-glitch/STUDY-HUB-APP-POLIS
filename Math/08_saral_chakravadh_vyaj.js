/* ============================================================
   08_saral_chakravadh_vyaj.js — पोलीस भरती | गणित | प्रकरण ८
   सरळव्याज व चक्रवाढ व्याज (SI & CI — SVG Mind-Map Reference)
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

  /* WHITE-THEME HIGH-CONTRAST CI vs SI TREE SVG DIAGRAM */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 205" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="1" y="1" width="698" height="203" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="24" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">चक्रवाढ व्याज ट्री-मेथड (Tree Method) — मुद्दल = 10,000, दर = 10%, मुदत = 2 वर्षे</text>'
    + '<rect x="255" y="34" width="190" height="32" rx="8" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.6"/>'
    + '<text x="350" y="55" text-anchor="middle" fill="#1E3A8A" font-size="12.5" font-weight="700">मुद्दल (P) = 10,000 रु.</text>'
    + '<path d="M300 66 L175 94 M400 66 L525 94" stroke="#64748B" stroke-width="1.8"/>'
    + '<rect x="85" y="94" width="180" height="42" rx="9" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.6"/>'
    + '<text x="175" y="112" text-anchor="middle" fill="#0D9488" font-size="12" font-weight="700">१ ले वर्ष (10%)</text>'
    + '<text x="175" y="129" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="700">1000 रु. (SI = CI)</text>'
    + '<rect x="435" y="94" width="180" height="42" rx="9" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.6"/>'
    + '<text x="525" y="112" text-anchor="middle" fill="#0D9488" font-size="12" font-weight="700">२ रे वर्ष (10%)</text>'
    + '<text x="525" y="129" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="700">1000 रु. + व्याजावर व्याज</text>'
    + '<path d="M175 136 L175 154 L350 154" stroke="#DC2626" stroke-width="1.6" stroke-dasharray="4 3"/>'
    + '<rect x="350" y="142" width="230" height="48" rx="9" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.6"/>'
    + '<text x="465" y="161" text-anchor="middle" fill="#DC2626" font-size="12" font-weight="700">व्याजावर व्याज (1000 चे 10%)</text>'
    + '<text x="465" y="180" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="700">= 100 रु. (हाच CI - SI फरक!)</text>'
    + '<rect x="30" y="148" width="295" height="42" rx="9" fill="#FFFBEB" stroke="#D97706" stroke-width="1.5"/>'
    + '<text x="177" y="166" text-anchor="middle" fill="#B45309" font-size="11.5" font-weight="700">एकूण सरळव्याज (SI) = 1000 + 1000 = 2000</text>'
    + '<text x="177" y="182" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="700">एकूण चक्रवाढ व्याज (CI) = 2000 + 100 = 2100</text>'
    + '</svg>';

  const DATA = {
    id: "08_saral_chakravadh_vyaj",
    root: {
      title: "सरळव्याज व चक्रवाढ व्याज (SI & CI)",
      weight: "२–३ गुण फिक्स",
      core: "सरळव्याजाचे PNR/100 सूत्र, दामदुप्पट ट्रिक, चक्रवाढ व्याजाची ट्री-मेथड व रेशो मेथड, सहामाही व्याज आणि २ व ३ वर्षांतील SI-CI फरक शॉर्टकट एकाच ठिकाणी!",
      svgIcon: "book",
      diagramSvg: DIAGRAM_SVG
    },
    branches: [
      {
        id: "saralvyaj",
        title: "१. सरळव्याज (PNR/100) व दिवस-महिन्यांत रूपांतर",
        color: "#2563EB",
        icon: "स",
        svgIcon: "layers",
        nodes: [
          {
            title: "सरळव्याज मूलभूत सूत्रे व मुदत रूपांतर नियम",
            badge: "१००% IMP",
            summary: "फक्त मुद्दलावरच दरवर्षी सारखे व्याज आकारले जाते त्याला सरळव्याज म्हणतात. रास (A) = मुद्दल (P) + व्याज (I).",
            trick: "सरळव्याज (SI) = (P × N × R) / 100. जर मुदत महिन्यांत असेल तर ÷ 12 करा; दिवसांत असेल तर ÷ 365 करा (उदा. 73 दिवस = 1/5 वर्ष, 146 दिवस = 2/5 वर्ष, 219 दिवस = 3/5 वर्ष!).",
            smartHint: "७३ चा पाढा पाठ ठेवा: 73 दिवस = 1/5 वर्ष | 146 दिवस = 2/5 वर्ष | 219 दिवस = 3/5 वर्ष | 292 दिवस = 4/5 वर्ष!",
            weakSpotAlert: "तारीख दिली असल्यास (उदा. 5 जानेवारी ते 19 मार्च) दिवस मोजताना फक्त शेवटचा दिवस किंवा पहिला दिवस मोजा (दोन्ही मोजू नका!) आणि लीप वर्ष असल्यास फेब्रुवारीचे 29 दिवस घ्या!",
            rows: [
              ["सरळव्याज (SI)", "(P × N × R) / 100"],
              ["रास (Amount)", "P + SI"],
              ["मुद्दल (P)", "(SI × 100) / (N × R)"],
              ["दर (R) किंवा मुदत (N)", "R = (SI × 100) / (P × N)  |  N = (SI × 100) / (P × R)"]
            ],
            stepByStepExamples: [
              {
                word: "5000 रुपये मुद्दलाचे द.सा.द.शे. 8% दराने 3 वर्षांचे सरळव्याज व रास किती?",
                reason: "दिलेली माहिती: P = 5000, R = 8, N = 3 -> सूत्र: (P × N × R) / 100 -> पायरी १: (5000 × 3 × 8) / 100 = 50 × 24 = 1200 रु. व्याज -> पायरी २: रास = 5000 + 1200 -> अंतिम उत्तर: व्याज = १२०० रु., रास = ६२०० रु."
              },
              {
                word: "4000 रुपयांचे 10% दराने 73 दिवसांचे सरळव्याज किती?",
                reason: "दिलेली माहिती: 73 दिवस = 73/365 = 1/5 वर्ष -> पायरी १: (4000 × 10 × 1) / (100 × 5) -> पायरी २: 400 / 5 -> अंतिम उत्तर: ८० रुपये."
              },
              {
                word: "6000 रुपयांचे 12% दराने 9 महिन्यांचे सरळव्याज किती?",
                reason: "दिलेली माहिती: 9 महिने = 9/12 = 3/4 वर्ष -> पायरी १: (6000 × 12 × 3) / (100 × 4) -> पायरी २: 60 × 9 -> अंतिम उत्तर: ५४० रुपये."
              }
            ],
            traps: ["७३ दिवस = १/५ वर्ष ही ट्रिक पोलीस भरतीत वारंवार येते"]
          }
        ]
      },
      {
        id: "damduppat",
        title: "२. दामदुप्पट / तिप्पट / चौपट ट्रिक (SI vs CI)",
        color: "#0D9488",
        icon: "दु",
        svgIcon: "branch",
        nodes: [
          {
            title: "रक्कम दुप्पट, तिप्पट किंवा चौपट होण्याची ५ सेकंद ट्रिक",
            badge: "सुपर PYQ",
            summary: "सरळव्याजाने रक्कम किती वर्षांत दुप्पट/तिप्पट होईल हे काढण्याचे सर्वात सोपे सूत्र आहे.",
            trick: "सरळव्याज दामपट सूत्र: R × N = (पट - 1) × 100! दुप्पट (2 पट) = 100 | तिप्पट (3 पट) = 200 | चौपट (4 पट) = 300!",
            smartHint: "चक्रवाढ व्याजाने रक्कम ५ वर्षांत दुप्पट (2¹) होत असेल, तर ८ पट (2³) होण्यासाठी 5 × 3 = 15 वर्षे लागतात! (घातांक × वर्षे!).",
            weakSpotAlert: "सरळव्याजात 'पट - 1' करतात (उदा. 4 पट = 300), पण चक्रवाढ व्याजात 'घातांक' करतात (2 पट -> 4 पट = 2² -> दुप्पट वर्षे; 8 पट = 2³ -> तिप्पट वर्षे)! दोन्ही एकत्र करू नका!",
            stepByStepExamples: [
              {
                word: "द.सा.द.शे. 10% सरळव्याजाने एका रकमेची दामदुप्पट होण्यास किती वर्षे लागतील?",
                reason: "सूत्र: R × N = (पट - 1) × 100 -> पायरी १: 10 × N = (2 - 1) × 100 = 100 -> पायरी २: N = 100 / 10 -> अंतिम उत्तर: १० वर्षे."
              },
              {
                word: "सरळव्याजाने एक रक्कम 8 वर्षांत तिप्पट होते, तर व्याजाचा दर किती?",
                reason: "सूत्र: R × N = (3 - 1) × 100 -> पायरी १: R × 8 = 200 -> पायरी २: R = 200 / 8 -> अंतिम उत्तर: २५%."
              },
              {
                word: "चक्रवाढ व्याजाने एक रक्कम 6 वर्षांत दुप्पट होते, तर ती 8 पट होण्यास किती वर्षे लागतील?",
                reason: "पायरी १: 8 पट = 2³ (दुप्पटीचा ३ रा घात) -> पायरी २: लागणारी वर्षे = 6 × 3 -> अंतिम उत्तर: १८ वर्षे."
              }
            ],
            traps: ["सरळव्याज = (पट - 1) × 100 | चक्रवाढ व्याज = घातांक × वर्षे"]
          }
        ]
      },
      {
        id: "chakravadh_vyaj",
        title: "३. चक्रवाढ व्याज (रेशो मेथड, ट्री-मेथड व सहामाही/तिमाही)",
        color: "#D97706",
        icon: "च",
        svgIcon: "compass",
        nodes: [
          {
            title: "रेशो मेथड, २:१ / ३:३:१ ट्रिक आणि सहामाही चक्रवाढ व्याज",
            badge: "१००% PYQ",
            summary: "चक्रवाढ व्याजात पहिल्या वर्षाचे व्याज पुढच्या वर्षी मुद्दलात मिळते व त्या व्याजावरही व्याज लागते. १ल्या वर्षासाठी सरळव्याज व चक्रवाढ व्याज नेहमी समान असते!",
            trick: "१) २ वर्षांसाठी: 2 : 1 ट्रिक | ३ वर्षांसाठी: 3 : 3 : 1 ट्रिक! २) सहामाही (दर ६ महिन्यांनी): दर अर्धा (R/2) आणि मुदत दुप्पट (2N) करा! ३) तिमाही: दर चौथा भाग (R/4) व मुदत चौपट (4N) करा!",
            smartHint: "रेशो मेथड: दर 10% = 1/10 -> मुद्दल 10 ची रास 11 झाली -> २ वर्षांसाठी वर्ग करा (10² = 100 ची 11² = 121 -> व्याज = 21)!",
            weakSpotAlert: "सहामाही चक्रवाढ व्याजात (उदा. दर 10%, मुदत 1 वर्ष, व्याज सहामाही आकारणी) विद्यार्थी R=10 व N=1 घेतात — महाचूक! सहामाही म्हणजे दर अर्धा (5%) आणि मुदत दुप्पट (2 सहामाही) घ्या!",
            stepByStepExamples: [
              {
                word: "8000 रुपयांचे द.सा.द.शे. 10% दराने 2 वर्षांचे चक्रवाढ व्याज किती?",
                reason: "ट्री / 2:1 ट्रिक -> पायरी १: 8000 चे 10% = 800 -> पायरी २: 800 चे 10% = 80 -> पायरी ३: (2 × 800) + (1 × 80) = 1600 + 80 -> अंतिम उत्तर: १६८० रुपये."
              },
              {
                word: "10,000 रुपयांचे 10% दराने 3 वर्षांचे चक्रवाढ व्याज काढा.",
                reason: "3 : 3 : 1 ट्रिक -> पायरी १: 10000 चे 10% = 1000 -> पायरी २: 1000 चे 10% = 100 -> पायरी ३: 100 चे 10% = 10 -> पायरी ४: (3×1000) + (3×100) + (1×10) = 3000 + 300 + 10 -> अंतिम उत्तर: ३३१० रुपये."
              },
              {
                word: "4000 रुपयांचे द.सा.द.शे. 10% दराने 1 वर्षाचे सहामाही आकारणीने चक्रवाढ व्याज किती?",
                reason: "दिलेली माहिती: सहामाही -> दर = 10/2 = 5%, मुदत = 1×2 = 2 सहामाही -> 2:1 ट्रिक -> पायरी १: 4000 चे 5% = 200; 200 चे 5% = 10 -> पायरी २: (2×200) + (1×10) = 410 -> अंतिम उत्तर: ४१० रुपये."
              }
            ],
            traps: ["सहामाही = दर अर्धा (R/2), मुदत दुप्पट (2N) | तिमाही = दर चौथा भाग (R/4), मुदत चौपट (4N)"]
          }
        ]
      },
      {
        id: "si_ci_farak",
        title: "४. सरळव्याज व चक्रवाढ व्याजातील फरक (२ व ३ वर्षे शॉर्टकट)",
        color: "#DC2626",
        icon: "फ",
        svgIcon: "shield",
        nodes: [
          {
            title: "२ वर्षे आणि ३ वर्षांतील CI - SI फरकाचे जादुई सूत्र",
            badge: "५ सेकंद ट्रिक",
            summary: "पोलीस भरतीच्या पेपरमध्ये '२ वर्षांतील सरळव्याज व चक्रवाढ व्याजातील फरक' हा प्रश्न जवळपास प्रत्येक वर्षी येतो.",
            trick: "२ वर्षांसाठी फरक (D) = P × (R / 100)² ! आणि ३ वर्षांसाठी फरक (D) = P × (R / 100)² × [(300 + R) / 100]!",
            smartHint: "१ल्या वर्षासाठी CI - SI फरक नेहमी ० रुपये असतो! २ वर्षांसाठी फक्त P × R² / 10000 करा!",
            weakSpotAlert: "फरक दिला असताना मुद्दल (P) काढायचे असल्यास सूत्र उलटे करा: P = (फरक × 100 × 100) / (R × R)!",
            stepByStepExamples: [
              {
                word: "5000 रुपयांचे 10% दराने 2 वर्षांच्या चक्रवाढ व्याज व सरळव्याजातील फरक किती?",
                reason: "सूत्र: D = P × (R/100)² -> पायरी १: 5000 × (10/100) × (10/100) -> पायरी २: 5000 × (1/100) -> अंतिम उत्तर: ५० रुपये."
              },
              {
                word: "एका रकमेचे 5% दराने 2 वर्षांच्या चक्रवाढ व सरळव्याजातील फरक 25 रुपये आहे, तर ती रक्कम (मुद्दल) किती?",
                reason: "सूत्र: P = (D × 100 × 100) / (R × R) -> पायरी १: (25 × 100 × 100) / (5 × 5) -> पायरी २: (25 × 10000) / 25 -> अंतिम उत्तर: १०,००० रुपये."
              },
              {
                word: "10,000 रुपयांचे 10% दराने 3 वर्षांच्या CI व SI मधील फरक किती?",
                reason: "सूत्र: D = P × (R/100)² × (300+R)/100 -> पायरी १: 10000 × (1/100) × (310/100) -> पायरी २: 100 × (310/100) -> अंतिम उत्तर: ३१० रुपये."
              }
            ],
            traps: ["२ वर्षे फरक = P × (R/100)² | ३ वर्षे फरक = P × (R/100)² × (300+R)/100"]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "सरळव्याज (SI) vs चक्रवाढ व्याज (CI)",
        leftTitle: "सरळव्याज (SI)",
        rightTitle: "चक्रवाढ व्याज (CI)",
        rows: [
          ["व्याजाचा आधार", "दरवर्षी फक्त मूळ मुद्दलावर", "मुद्दल + मागील वर्षाच्या व्याजावर"],
          ["१ ले वर्ष", "SI = CI (समान)", "CI = SI (समान)"],
          ["दामपट ट्रिक", "R × N = (पट - 1) × 100", "पट = 2ᵏ असल्यास वर्षे = k × जुनी वर्षे"]
        ],
        takeaway: "दोन वर्षांतील CI आणि SI मधील फरक म्हणजे पहिल्या वर्षाच्या व्याजावर लागलेले व्याज होय!"
      }
    ],
    quickCheck: [
      {
        q: "4000 रुपये मुद्दलाचे द.सा.द.शे. 5% दराने 3 वर्षांचे सरळव्याज किती?",
        o: ["५०० रुपये", "६०० रुपये", "७०० रुपये", "८०० रुपये"],
        a: 1,
        hint: "SI = (P × N × R) / 100 सूत्र लावा.",
        e: "(4000 × 3 × 5) / 100 = 40 × 15 = ६०० रुपये.",
        explanation: "सरळव्याज = (4000 × 3 × 5) / 100 = ६०० रुपये."
      },
      {
        q: "द.सा.द.शे. 12.5% सरळव्याजाने एका रकमेची दामदुप्पट होण्यास किती वर्षे लागतील?",
        o: ["६ वर्षे", "८ वर्षे", "१० वर्षे", "१२ वर्षे"],
        a: 1,
        hint: "दामदुप्पट ट्रिक: R × N = 100 -> N = 100 / 12.5.",
        e: "N = 100 / 12.5 = ८ वर्षे.",
        explanation: "दामदुप्पट साठी R × N = 100 -> N = 100 / 12.5 = ८ वर्षे."
      },
      {
        q: "10,000 रुपयांचे 10% दराने 2 वर्षांचे चक्रवाढ व्याज किती?",
        o: ["२००० रुपये", "२१०० रुपये", "२२०० रुपये", "२५०० रुपये"],
        a: 1,
        hint: "2:1 ट्रिक: 10000 चे 10% = 1000, आणि 1000 चे 10% = 100.",
        e: "(2 × 1000) + (1 × 100) = २१०० रुपये.",
        explanation: "१ ले वर्ष = 1000, २ रे वर्ष = 1000 + 100 = 1100 -> एकूण चक्रवाढ व्याज = २१०० रुपये."
      },
      {
        q: "8000 रुपयांचे 10% दराने 2 वर्षांच्या चक्रवाढ व्याज व सरळव्याजातील फरक किती?",
        o: ["४० रुपये", "६० रुपये", "८० रुपये", "१०० रुपये"],
        a: 2,
        hint: "२ वर्षांसाठी फरक = P × (R / 100)².",
        e: "8000 × (10/100) × (10/100) = ८० रुपये.",
        explanation: "फरक = 8000 × (10/100)² = 8000 / 100 = ८० रुपये."
      },
      {
        q: "चक्रवाढ व्याजाने एक रक्कम 5 वर्षांत दुप्पट होते, तर ती 4 पट होण्यास किती वर्षे लागतील?",
        o: ["१० वर्षे", "१५ वर्षे", "२० वर्षे", "२५ वर्षे"],
        a: 0,
        hint: "4 पट = 2² (दुप्पटीचा २ रा घात) -> 5 × 2 करा!",
        e: "4 = 2², म्हणून लागणारी वर्षे = 5 × 2 = १० वर्षे.",
        explanation: "चक्रवाढ व्याजात 5 वर्षांत 2 पट, म्हणून पुढच्या 5 वर्षांत 4 पट -> एकूण १० वर्षे."
      },
      {
        q: "सहामाही चक्रवाढ व्याज आकारणीत दर व मुदत यांत कोणता बदल करतात?",
        o: ["दर दुप्पट व मुदत अर्धी", "दर अर्धा व मुदत दुप्पट", "दोन्ही दुप्पट", "काहीच बदल नाही"],
        a: 1,
        hint: "एका वर्षात २ सहामाही (६-६ महिने) असतात.",
        e: "सहामाही आकारणीत व्याजाचा दर अर्धा (R/2) आणि मुदत दुप्पट (2N) करतात.",
        explanation: "दर ६ महिन्यांनी व्याज आकारल्याने दर निम्मा (R/2) व मुदत दुप्पट (2N) होते."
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
