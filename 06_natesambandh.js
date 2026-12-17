/* ============================================================
   06_natesambandh.js — पोलीस भरती | बुद्धिमत्ता | प्रकरण ६
   नातेसंबंध (Blood Relations — 3-Generation Family Tree SVG)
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

  /* WHITE-THEME 3-GENERATION FAMILY TREE SVG DIAGRAM */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 220" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<defs>'
    + '<marker id="arrB6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#2563EB"/></marker>'
    + '</defs>'
    + '<rect x="1" y="1" width="698" height="218" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="22" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">३ पिढ्यांचा फॅमिली ट्री (Family Tree) आणि अचूक चिन्ह प्रणाली</text>'
    + '<rect x="18" y="34" width="210" height="170" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.5"/>'
    + '<text x="123" y="54" text-anchor="middle" fill="#B45309" font-size="12" font-weight="700">फॅमिली ट्री चिन्हे (Symbols)</text>'
    + '<text x="32" y="80" fill="#2563EB" font-size="11.5" font-weight="700">[+]  = पुरुष (Male)</text>'
    + '<text x="32" y="102" fill="#DC2626" font-size="11.5" font-weight="700">[-]  = स्त्री (Female)</text>'
    + '<text x="32" y="124" fill="#0D9488" font-size="11.5" font-weight="700"> =   = पती-पत्नी (Married)</text>'
    + '<text x="32" y="146" fill="#7C3AED" font-size="11.5" font-weight="700"> —   = भाऊ-बहीण (Sibling)</text>'
    + '<text x="32" y="168" fill="#0F172A" font-size="11.5" font-weight="700"> |   = पालक -> मुले (पिढी)</text>'
    + '<text x="32" y="192" fill="#475569" font-size="10.5">नावावरून लिंग ठरवू नका!</text>'
    + '<rect x="242" y="34" width="440" height="170" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.5"/>'
    + '<rect x="330" y="44" width="90" height="28" rx="6" fill="#FFFFFF" stroke="#2563EB"/><text x="375" y="62" text-anchor="middle" fill="#2563EB" font-size="11.5" font-weight="700">आजोबा [+]</text>'
    + '<text x="435" y="63" text-anchor="middle" fill="#0D9488" font-size="14" font-weight="700">=</text>'
    + '<rect x="450" y="44" width="90" height="28" rx="6" fill="#FFFFFF" stroke="#DC2626"/><text x="495" y="62" text-anchor="middle" fill="#DC2626" font-size="11.5" font-weight="700">आजी [-]</text>'
    + '<line x1="435" y1="68" x2="435" y2="96" stroke="#2563EB" stroke-width="1.8" marker-end="url(#arrB6)"/>'
    + '<rect x="275" y="100" width="84" height="28" rx="6" fill="#FFFFFF" stroke="#2563EB"/><text x="317" y="118" text-anchor="middle" fill="#2563EB" font-size="11" font-weight="700">काका [+]</text>'
    + '<line x1="359" y1="114" x2="393" y2="114" stroke="#7C3AED" stroke-width="1.8"/>'
    + '<rect x="393" y="100" width="84" height="28" rx="6" fill="#FFFFFF" stroke="#2563EB"/><text x="435" y="118" text-anchor="middle" fill="#2563EB" font-size="11" font-weight="700">वडील [+]</text>'
    + '<text x="492" y="119" text-anchor="middle" fill="#0D9488" font-size="14" font-weight="700">=</text>'
    + '<rect x="506" y="100" width="84" height="28" rx="6" fill="#FFFFFF" stroke="#DC2626"/><text x="548" y="118" text-anchor="middle" fill="#DC2626" font-size="11" font-weight="700">आई [-]</text>'
    + '<line x1="492" y1="124" x2="492" y2="152" stroke="#2563EB" stroke-width="1.8" marker-end="url(#arrB6)"/>'
    + '<rect x="380" y="156" width="96" height="28" rx="6" fill="#FEF3C7" stroke="#D97706" stroke-width="1.6"/><text x="428" y="174" text-anchor="middle" fill="#B45309" font-size="11.5" font-weight="700">मी (स्वतः)</text>'
    + '<line x1="476" y1="170" x2="510" y2="170" stroke="#7C3AED" stroke-width="1.8"/>'
    + '<rect x="510" y="156" width="96" height="28" rx="6" fill="#FFFFFF" stroke="#DC2626"/><text x="558" y="174" text-anchor="middle" fill="#DC2626" font-size="11.5" font-weight="700">बहीण [-]</text>'
    + '</svg>';

  const DATA = {
    id: "06_natesambandh",
    root: {
      title: "नातेसंबंध (Blood Relations)",
      weight: "२–३ गुण फिक्स",
      core: "नातेसंबंध कधीही मनातल्या मनात सोडवू नका — फक्त ३ पिढ्यांचा छोटा फॅमिली ट्री ([+], [-], =, —, |) काढा आणि शेवटच्या ओळीतील 'चा/ची' कोणासाठी आहे ते तपासा!",
      svgIcon: "book",
      diagramSvg: DIAGRAM_SVG
    },
    branches: [
      {
        id: "family_tree",
        title: "१. फॅमिली ट्री व मराठी नात्यांचा अचूक तक्ता",
        color: "#2563EB",
        icon: "पि",
        svgIcon: "layers",
        nodes: [
          {
            title: "मराठीतील कठीण नाती (भाचा, पुतण्या, जावई, सून, मेहुणा, दीर)",
            badge: "१००% IMP",
            summary: "नातेसंबंधात सर्वात जास्त चुका मराठी नात्यांच्या नावांत (पुतण्या vs भाचा, आत्या vs मावशी, दीर vs मेहुणा) होतात.",
            trick: "बहिणीचा मुलगा = भाचा | भावाचा मुलगा = पुतण्या! वडिलांची बहीण = आत्या | आईची बहीण = मावशी! पतीचा भाऊ = दीर/भावजी | पत्नीचा भाऊ = मेहुणा!",
            smartHint: "'माझ्या वडिलांचा एकुलता एक मुलगा' = बोलणारा पुरुष असेल तर 'स्वतः मी' आणि स्त्री असेल तर 'माझा भाऊ'!",
            weakSpotAlert: "'A चा B शी काय संबंध?' किंवा 'A हा B चा कोण?' यात नेहमी पहिल्या व्यक्तीचे (A चे) नाते सांगायचे असते! 'B हा A ला काय म्हणेल?' असे स्वतःला विचारा म्हणजे कधीच चुकणार नाही!",
            rows: [
              ["भावाचा मुलगा / मुलगी", "पुतण्या / पुतणी"],
              ["बहिणीचा मुलगा / मुलगी", "भाचा / भाची"],
              ["वडिलांचा भाऊ / बहीण", "काका / आत्या"],
              ["आईचा भाऊ / बहीण", "मामा / मावशी"],
              ["मुलीचा नवरा / मुलाची बायको", "जावई / सून"],
              ["पतीचा भाऊ / बहीण", "दीर (लहान) किंवा भावजी (मोठा) / नणंद"],
              ["पत्नीचा भाऊ / बहीण", "मेहुणा (साळा) / मेहुणी"]
            ],
            stepByStepExamples: [
              {
                word: "A हा B चा भाऊ आहे. C ही B ची आई आहे. D हा C चा वडील आहे. तर A चा D शी काय संबंध?",
                reason: "पायरी १: D[+] -> मुलगी C[-] -> मुले B आणि A[+] -> पायरी २: D हे A च्या आईचे वडील (आजोबा) आहेत -> पायरी ३: विचारले आहे 'A चा D शी संबंध' (D हा A ला काय म्हणेल?) -> अंतिम उत्तर: नातू."
              },
              {
                word: "X व Y हे भाऊ आहेत. R हा Y चा वडील आहे. S हा T चा भाऊ व X चा मामा आहे, तर T चा R शी काय संबंध?",
                reason: "पायरी १: S हा X चा मामा आहे म्हणजे S ची बहीण T ही X ची आई आहे -> पायरी २: R हे X चे वडील आणि T ही X ची आई -> अंतिम उत्तर: T ही R ची पत्नी आहे."
              }
            ],
            traps: ["'A चा B शी संबंध' = B हा A ला काय म्हणेल?"]
          }
        ]
      },
      {
        id: "photo_bot_dakhavun",
        title: "२. फोटो / बोट दाखवून ओळख करून देण्याची उदाहरणे",
        color: "#0D9488",
        icon: "फो",
        svgIcon: "branch",
        nodes: [
          {
            title: "'माझ्या' शब्दापासून वाक्य उलटे सोडवण्याची सुपर ट्रिक",
            badge: "१००% PYQ",
            summary: "फोटोतील व्यक्तीकडे बोट दाखवून बोलणारा सांगतो: 'ही माझ्या आजोबांच्या एकुलत्या एका मुलाची मुलगी आहे.' हे प्रश्न 'माझ्या' पासून स्वतःवर घेतले की ५ सेकंदांत सुटतात!",
            trick: "वाक्यात जिथे 'माझ्या / माझा' शब्द आहे तिथून स्वतःला (बोलणाऱ्याला) ठेवा आणि एक-एक पायरी पुढे सरका!",
            smartHint: "नेहमी 'एकुलता एक (Only)' शब्दावर लक्ष ठेवा — 'माझ्या वडिलांचा एकुलता एक मुलगा' = मी स्वतः (जर बोलणारा पुरुष असेल)!",
            weakSpotAlert: "बोलणारी व्यक्ती 'स्त्री' असेल आणि ती म्हणाली 'माझ्या वडिलांचा एकुलता एक मुलगा' -> तर तो तिचा 'भाऊ' असतो, ती स्वतः नव्हे! बोलणाऱ्याचे लिंग आधी तपासा.",
            stepByStepExamples: [
              {
                word: "एका फोटोतील मुलाकडे बोट दाखवून रमेश म्हणाला, 'तो माझ्या आजोबांच्या एकुलत्या एका मुलाचा मुलगा आहे.' तर तो मुलगा रमेशचा कोण?",
                reason: "पायरी १: माझ्या (रमेशच्या) आजोबांचा एकुलता एक मुलगा = रमेशचे वडील -> पायरी २: रमेशच्या वडिलांचा मुलगा = रमेशचा भाऊ (किंवा रमेश स्वतः) -> अंतिम उत्तर: भाऊ."
              },
              {
                word: "एका स्त्रीकडे बोट दाखवून सुरेश म्हणाला, 'तिची आई ही माझ्या सासूची एकुलती एक मुलगी आहे.' तर सुरेशचा त्या स्त्रीशी काय संबंध?",
                reason: "पायरी १: माझ्या (सुरेशच्या) सासूची एकुलती एक मुलगी = सुरेशची पत्नी -> पायरी २: त्या स्त्रीची आई = सुरेशची पत्नी -> म्हणजे ती स्त्री सुरेशची मुलगी -> पायरी ३: विचारले आहे सुरेश कोण? -> अंतिम उत्तर: वडील."
              }
            ],
            traps: ["बोलणाऱ्या व्यक्तीचे लिंग (पुरुष/स्त्री) आधी पक्के तपासा"]
          }
        ]
      },
      {
        id: "sanketik_natesambandh",
        title: "३. सांकेतिक नातेसंबंध (Coded Relations: A+B, A-B)",
        color: "#D97706",
        icon: "A+B",
        svgIcon: "compass",
        nodes: [
          {
            title: "चिन्हांचे अर्थ (+, -, ×, ÷) ठेवून फॅमिली ट्री बनवणे",
            badge: "अ‍ॅडव्हान्स PYQ",
            summary: "येथे नाती थेट न सांगता 'A + B म्हणजे A हा B चा भाऊ' अशा सांकेतिक चिन्हांतून दिलेली असतात.",
            trick: "समीकरण नेहमी डावीकडून उजवीकडे किंवा उजवीकडून डावीकडे वाचून प्रत्येक अक्षरावर [+] किंवा [-] लिहा! (शेवटच्या अक्षराचे लिंग बहुधा ठरत नाही!).",
            smartHint: "ऑप्शन एलिमिनेशन: जर 'P ही Q ची आई आहे' सिद्ध करायचे असेल, तर P वर स्त्री [-] चिन्ह असणे बंधनकारक आहे — ज्या पर्यायात P पुरुष [+] होतो ते पर्याय १ सेकंदात कट करा!",
            weakSpotAlert: "काही वेळा नियम उलटा दिला असतो ('A + B म्हणजे B हा A चा वडील') — म्हणून सुरुवातीच्या अटी नीट वाचा की पहिले अक्षर सांगितले आहे की दुसरे!",
            stepByStepExamples: [
              {
                word: "जर A+B म्हणजे A हा B चा वडील, A-B म्हणजे A ही B ची बहीण, A×B म्हणजे A हा B चा भाऊ, तर P+Q×R-S मध्ये P चा S शी काय संबंध?",
                reason: "पायरी १: P[+] हा Q चा वडील -> पायरी २: Q[+] हा R चा भाऊ -> पायरी ३: R[-] ही S ची बहीण -> पायरी ४: म्हणजे Q, R, S हे भावंडे असून P त्यांचा वडील आहे -> अंतिम उत्तर: वडील."
              },
              {
                word: "वरीलच संकेतानुसार 'M ही N ची आत्या आहे' हे कोणत्या समीकरणातून दिसते: M-K+N की M+K-N?",
                reason: "पायरी १: आत्या म्हणजे स्त्री [-] -> M-K मध्ये M[-] ही K ची बहीण -> पायरी २: K+N मध्ये K[+] हा N चा वडील -> वडिलांची बहीण = आत्या -> अंतिम उत्तर: M - K + N."
              }
            ],
            traps: ["नावावरून किंवा अक्षरावरून कधीही लिंग (पुरुष/स्त्री) स्वतःहून मानू नका!"]
          }
        ]
      },
      {
        id: "kutumb_kode",
        title: "४. कौटुंबिक कोडे (Family Puzzle — सदस्य व जोडपी)",
        color: "#7C3AED",
        icon: "कु",
        svgIcon: "shield",
        nodes: [
          {
            title: "एकूण सदस्य संख्या व 'किमान किती पुरुष/स्त्रिया' गणिते",
            badge: "लॉजिकल PYQ",
            summary: "एका कुटुंबात 1 आजोबा, 1 आजी, 2 वडील, 2 आई, 4 मुले... असे दिले असते तेव्हा एकच व्यक्ती अनेक भूमिका (उदा. वडील आणि मुलगा दोन्ही) बजावते!",
            trick: "किमान व्यक्तींची संख्या विचारल्यास नेहमी ३ पिढ्यांचा ट्री काढा (आजोबा-आजी -> आई-वडील -> मुले) म्हणजे वडील हेच आजोबांचे मुलगे होतात!",
            smartHint: "'एकुलता एक' आणि 'प्रत्येकाला १ बहीण आहे' यांत सर्व भावांना मिळून एकच बहीण असते (प्रत्येकाला वेगवेगळी नाही!)!",
            weakSpotAlert: "एका माणसाला 5 मुले आहेत आणि प्रत्येक मुलाला एक बहीण आहे -> विद्यार्थी 5 + 5 = 10 मुले मोजतात — महाचूक! पाचही भावांना मिळून ती एकच बहीण असते, म्हणून एकूण मुले = 5 + 1 = 6!",
            stepByStepExamples: [
              {
                word: "एका कुटुंबात आई-वडील, त्यांना 4 मुले असून प्रत्येक मुलाला एक बहीण आहे, तर कुटुंबात एकूण किती सदस्य आहेत?",
                reason: "पायरी १: आई-वडील = 2 -> पायरी २: 4 मुले + सर्वांना मिळून 1 बहीण = 5 मुले -> पायरी ३: एकूण सदस्य = 2 + 5 -> अंतिम उत्तर: ७ सदस्य."
              },
              {
                word: "दोन वडील व दोन मुलगे सहलीला गेले, पण एकूण व्यक्ती फक्त ३ होत्या — हे कसे शक्य आहे?",
                reason: "पायरी १: आजोबा (वडील १) -> वडील (मुलगा १ व वडील २) -> नातू (मुलगा २) -> अंतिम उत्तर: आजोबा, वडील आणि मुलगा (एकूण ३ व्यक्ती)."
              }
            ],
            traps: ["'प्रत्येक भावाला १ बहीण' म्हणजे सर्वांना मिळून एकच बहीण असते!"]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "'A चा B शी संबंध' vs 'B चा A शी संबंध'",
        leftTitle: "A चा B शी काय संबंध?",
        rightTitle: "B चा A शी काय संबंध?",
        rows: [
          ["अर्थ", "A हा B चा कोण? (B हा A ला काय म्हणेल?)", "B हा A चा कोण? (A हा B ला काय म्हणेल?)"],
          ["उदा. A = वडील, B = मुलगा", "उत्तर = वडील", "उत्तर = मुलगा"]
        ],
        takeaway: "नेहमी 'चा' च्या आधीचे (पहिले) नाव कोण आहे हे शोधा — तुमचे नाते कधीच उलटे होणार नाही!"
      }
    ],
    quickCheck: [
      {
        q: "A ही B ची बहीण आहे. C ही B ची आई आहे. D हा C चा वडील आहे. तर A ही D ची कोण?",
        o: ["मुलगी", "नात", "आजी", "बहीण"],
        a: 1,
        hint: "D हे C चे वडील आणि C ही A ची आई आहे (आईचे वडील = आजोबा).",
        e: "D हे A चे आजोबा आहेत आणि A ही स्त्री (बहीण) असल्याने A ही D ची 'नात' आहे.",
        explanation: "A[-] ही C[-] ची मुलगी आणि C ही D[+] ची मुलगी -> म्हणून A ही D ची नात."
      },
      {
        q: "एका फोटोतील पुरुषाकडे बोट दाखवून सीता म्हणाली, 'त्याच्या आईचा एकुलता एक मुलगा माझा वडील आहे.' तर तो पुरुष सीतेचा कोण?",
        o: ["काका", "भाऊ", "वडील", "मामा"],
        a: 2,
        hint: "त्या पुरुषाच्या आईचा एकुलता एक मुलगा = तो पुरुष स्वतःच!",
        e: "त्याच्या आईचा एकुलता एक मुलगा म्हणजे तो पुरुष स्वतः — आणि तो सीतेचा वडील आहे!",
        explanation: "एकुलता एक मुलगा म्हणजे तो पुरुष स्वतः -> म्हणून तो सीतेचा वडील आहे."
      },
      {
        q: "एका कुटुंबात पती-पत्नी, त्यांचे 3 मुलगे आणि प्रत्येक मुलाला एक बहीण आहे, तर कुटुंबात एकूण किती व्यक्ती आहेत?",
        o: ["६", "८", "५", "९"],
        a: 0,
        hint: "तिन्ही मुलांना मिळून एकच बहीण असते (3 वेगळ्या बहिणी नव्हे!).",
        e: "पती-पत्नी (2) + 3 मुलगे + 1 मुलगी = ६ व्यक्ती.",
        explanation: "2 (आई-वडील) + 3 (मुलगे) + 1 (सर्वांची मिळून बहीण) = ६ व्यक्ती."
      },
      {
        q: "तुमच्या वडिलांच्या बहिणीच्या मुलाची आई तुमची कोण लागेल?",
        o: ["मावशी", "मामी", "आत्या", "काकी"],
        a: 2,
        hint: "वडिलांची बहीण = आत्या. आत्याच्या मुलाची आई म्हणजे कोण?",
        e: "वडिलांची बहीण म्हणजे आत्या — आणि तिच्या मुलाची आई म्हणजे ती आत्याच!",
        explanation: "वडिलांच्या बहिणीच्या मुलाची आई म्हणजे स्वतः आत्याच!"
      },
      {
        q: "राम हा शामचा भाऊ आहे. महेश हा रामचा वडील आहे. जगत हा प्रियाचा भाऊ असून प्रिया ही शामची मुलगी आहे, तर जगतचा काका कोण?",
        o: ["महेश", "राम", "शाम", "माहिती अपुरी"],
        a: 1,
        hint: "प्रिया व जगत हे शामची मुले आहेत. शामचा भाऊ कोण आहे?",
        e: "जगतचे वडील शाम आहेत आणि शामचा भाऊ राम आहे -> वडिलांचा भाऊ = काका (राम).",
        explanation: "जगत हा शामचा मुलगा असून राम हा शामचा भाऊ असल्याने राम हा जगतचा काका आहे."
      },
      {
        q: "बहिणीच्या मुलाला मराठीत काय म्हणतात?",
        o: ["पुतण्या", "भाचा", "जावई", "मेहुणा"],
        a: 1,
        hint: "भावाचा मुलगा = पुतण्या; मग बहिणीचा मुलगा = ?",
        e: "बहिणीच्या मुलाला 'भाचा' आणि भावाच्या मुलाला 'पुतण्या' म्हणतात.",
        explanation: "बहिणीचा मुलगा = भाचा; भावाचा मुलगा = पुतण्या."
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
