/* ============================================================
   11_kaal_kaam_veg.js — पोलीस भरती | गणित | प्रकरण ११
   काळ, काम व वेग (Time, Work & Pipes — SVG Mind-Map)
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

  /* WHITE-THEME HIGH-CONTRAST LCM & MDH SVG DIAGRAM */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 190" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="1" y="1" width="698" height="188" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="24" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">काळ, काम व नळ-टाकी — LCM मेथड आणि साखळी नियम (MDH)</text>'
    + '<rect x="20" y="38" width="215" height="78" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.6"/>'
    + '<text x="127" y="58" text-anchor="middle" fill="#2563EB" font-size="12.5" font-weight="700">LCM मेथड (अपूर्णांक नको!)</text>'
    + '<text x="127" y="77" text-anchor="middle" fill="#0F172A" font-size="11.5">A = 10 दिवस | B = 15 दिवस</text>'
    + '<text x="127" y="94" text-anchor="middle" fill="#1E293B" font-size="11.5">एकूण काम (LCM) = 30 युनिट</text>'
    + '<text x="127" y="110" text-anchor="middle" fill="#0D9488" font-size="11" font-weight="700">क्षमता: A=3, B=2 -> 30/5 = 6 दिवस</text>'
    + '<rect x="248" y="38" width="204" height="78" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.6"/>'
    + '<text x="350" y="58" text-anchor="middle" fill="#0D9488" font-size="12.5" font-weight="700">MDH साखळी नियम</text>'
    + '<text x="350" y="82" text-anchor="middle" fill="#0F172A" font-size="12.5" font-weight="700">M1×D1×H1 / W1</text>'
    + '<text x="350" y="102" text-anchor="middle" fill="#0F172A" font-size="12.5" font-weight="700">= M2×D2×H2 / W2</text>'
    + '<rect x="465" y="38" width="215" height="78" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.6"/>'
    + '<text x="572" y="58" text-anchor="middle" fill="#D97706" font-size="12.5" font-weight="700">नळ व टाकी (Pipes)</text>'
    + '<text x="572" y="78" text-anchor="middle" fill="#0D9488" font-size="11.5" font-weight="700">भरणारा नळ = (+) धन क्षमता</text>'
    + '<text x="572" y="96" text-anchor="middle" fill="#DC2626" font-size="11.5" font-weight="700">रिकामा करणारा = (-) ऋण क्षमता</text>'
    + '<text x="572" y="111" text-anchor="middle" fill="#475569" font-size="10.5">एकत्र वेळ = LCM / निव्वळ क्षमता</text>'
    + '<rect x="20" y="128" width="660" height="46" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.5"/>'
    + '<text x="350" y="148" text-anchor="middle" fill="#DC2626" font-size="12.5" font-weight="700">झटपट सूत्रे: दोघे एकत्र = (A × B) / (A + B)  |  एक भरणारा व एक रिकामा करणारा = (A × B) / (B - A)</text>'
    + '<text x="350" y="166" text-anchor="middle" fill="#0F172A" font-size="11">मजुरीचे वाटप नेहमी केलेल्या कामाच्या (किंवा कार्यक्षमतेच्या) गुणोत्तरात होते!</text>'
    + '</svg>';

  const DATA = {
    id: "11_kaal_kaam_veg",
    root: {
      title: "काळ, काम व वेग (Time, Work & Pipes)",
      weight: "२–३ गुण फिक्स",
      core: "अपूर्णांकात न अडकता 'LCM पद्धत' शिका — कामगार, साखळी नियम (MDH), सोडून गेलेले कामगार आणि नळ-टाकी ही सर्व गणिते एकाच पद्धतीने ५ सेकंदांत सुटतात!",
      svgIcon: "book",
      diagramSvg: DIAGRAM_SVG
    },
    branches: [
      {
        id: "lcm_method",
        title: "१. काळ-काम LCM पद्धत (अपूर्णांकाशिवाय सुपरफास्ट)",
        color: "#2563EB",
        icon: "का",
        svgIcon: "layers",
        nodes: [
          {
            title: "एकत्र काम, एकेकटे काम आणि मजुरी वाटप",
            badge: "१००% IMP",
            summary: "कामाचा एकूण आकार म्हणजे दिलेल्या दिवसांचा लसावि (LCM) माना. १ दिवसाचे काम (क्षमता) = एकूण काम / दिवस. दिवस = एकूण काम / एकत्र क्षमता!",
            trick: "दोघे एकत्र: (A × B) / (A + B). (A+B) व A दिले असताना B काढण्यासाठी: (A × दोन्ही) / (A - दोन्ही)!",
            smartHint: "कार्यक्षमता (Efficiency) ही नेहमी दिवसांच्या व्यस्त प्रमाणात असते! A हा B पेक्षा दुप्पट वेगवान असेल, तर A ला B पेक्षा निम्मे दिवस लागतात.",
            weakSpotAlert: "मजुरीचे (पैसे) वाटप दिवसांच्या गुणोत्तरात कधीच करू नका! मजुरी नेहमी प्रत्येकाच्या '१ दिवसाच्या क्षमतेच्या (केलेल्या कामाच्या)' गुणोत्तरात वाटली जाते!",
            stepByStepExamples: [
              {
                word: "A एक काम 12 दिवसांत आणि B तेच काम 18 दिवसांत करतो, तर दोघे मिळून ते काम किती दिवसांत पूर्ण करतील?",
                reason: "LCM पद्धत -> पायरी १: (12, 18) चा लसावि = 36 युनिट (एकूण काम) -> पायरी २: A ची क्षमता = 36/12 = 3; B ची क्षमता = 36/18 = 2 -> पायरी ३: एकत्र क्षमता = 3 + 2 = 5 -> पायरी ४: दिवस = 36 / 5 -> अंतिम उत्तर: ७.२ दिवस (७ १/५ दिवस)."
              },
              {
                word: "A व B मिळून एक काम 6 दिवसांत करतात. एकटा A ते काम 10 दिवसांत करतो, तर एकटा B किती दिवसांत करेल?",
                reason: "सूत्र: (10 × 6) / (10 - 6) -> पायरी १: 60 / 4 -> अंतिम उत्तर: १५ दिवस."
              },
              {
                word: "A, B व C एक काम अनुक्रमे 10, 12 व 15 दिवसांत करतात, तर तिघे मिळून ते काम किती दिवसांत करतील?",
                reason: "पायरी १: (10, 12, 15) चा लसावि = 60 युनिट -> पायरी २: क्षमता: A = 6, B = 5, C = 4 -> एकत्र क्षमता = 15 -> पायरी ३: दिवस = 60 / 15 -> अंतिम उत्तर: ४ दिवस."
              }
            ],
            traps: ["मजुरी नेहमी कामाच्या / कार्यक्षमतेच्या प्रमाणात वाटतात, दिवसांच्या नव्हे!"]
          }
        ]
      },
      {
        id: "mdh_chain_rule",
        title: "२. साखळी नियम (MDH Formula) व सैनिक-धान्य गणिते",
        color: "#0D9488",
        icon: "M",
        svgIcon: "branch",
        nodes: [
          {
            title: "M1 × D1 × H1 / W1 = M2 × D2 × H2 / W2",
            badge: "१००% PYQ",
            summary: "माणसे (M), दिवस (D), तास (H) यांचा गुणाकार वर ठेवा आणि त्यांनी केलेले काम/वस्तू/पैसे (W) नेहमी छेदात (खाली) ठेवा!",
            trick: "कामगार वाढले की दिवस कमी होतात (व्यस्त प्रमाण) -> M1 × D1 = M2 × D2. किल्ल्यावरील सैनिक व धान्य गणितात 'उरलेले दिवस' नेहमी आधी वजा करून घ्या!",
            smartHint: "5 मांजरी 5 मिनिटांत 5 उंदीर पकडतात, तर 1 मांजर 1 उंदीर किती मिनिटांत पकडेल? सूत्र: (5×5)/5 = (1×D2)/1 -> D2 = 5 मिनिटे (1 मिनिट नव्हे!)!",
            weakSpotAlert: "किल्ल्यावर 200 सैनिकांना 30 दिवस पुरेल इतके धान्य होते. 10 दिवसांनी 50 सैनिक निघून गेले -> येथे D1 = 30 नाही, तर उरलेले (30 - 10) = 20 दिवस घ्यावे लागतात! 200 × 20 = 150 × D2!",
            stepByStepExamples: [
              {
                word: "15 मजूर रोज 8 तास काम करून एक काम 12 दिवसांत पूर्ण करतात, तर 20 मजूर रोज 6 तास काम करून तेच काम किती दिवसांत पूर्ण करतील?",
                reason: "सूत्र: M1 × D1 × H1 = M2 × D2 × H2 -> पायरी १: 15 × 12 × 8 = 20 × D2 × 6 -> पायरी २: 1440 = 120 × D2 -> पायरी ३: D2 = 1440 / 120 -> अंतिम उत्तर: १२ दिवस."
              },
              {
                word: "एका किल्ल्यावर 300 सैनिकांना 40 दिवस पुरेल इतके धान्य आहे. 10 दिवसांनंतर 100 सैनिक निघून गेले, तर उरलेले धान्य राहिलेल्या सैनिकांना किती दिवस पुरेल?",
                reason: "पायरी १: 10 दिवसांनंतर उरलेले दिवस = 40 - 10 = 30 दिवस; उरलेले सैनिक = 300 - 100 = 200 -> पायरी २: 300 × 30 = 200 × D2 -> पायरी ३: D2 = 9000 / 200 -> अंतिम उत्तर: ४५ दिवस."
              },
              {
                word: "8 मजूर 6 दिवसांत 24 खुर्च्या बनवतात, तर 12 मजूर 4 दिवसांत किती खुर्च्या बनवतील?",
                reason: "सूत्र: (M1×D1)/W1 = (M2×D2)/W2 -> पायरी १: (8 × 6) / 24 = (12 × 4) / W2 -> पायरी २: 48 / 24 = 48 / W2 -> पायरी ३: 2 = 48 / W2 -> अंतिम उत्तर: २४ खुर्च्या."
              }
            ],
            traps: ["केलेले काम (खुर्च्या, भिंत, उंदीर, पैसे) नेहमी छेदात (खाली) ठेवा"]
          }
        ]
      },
      {
        id: "sodun_gele_stri_purush",
        title: "३. सोडून गेलेले कामगार व स्त्री-पुरुष क्षमता गणिते",
        color: "#D97706",
        icon: "सो",
        svgIcon: "compass",
        nodes: [
          {
            title: "काम सोडून जाणे आणि 'किंवा / आणि' (Or / And) ट्रिक",
            badge: "अ‍ॅडव्हान्स PYQ",
            summary: "काही दिवस एकत्र काम करून एक जण निघून जातो तेव्हा LCM मधून त्याने केलेले काम वजा करून उरलेले काम दुसऱ्याच्या क्षमतेने भागा!",
            trick: "जर '3 पुरुष किंवा 5 स्त्रिया एक काम 12 दिवसांत करतात' (किंवा = बराबर), तर '6 पुरुष आणि 5 स्त्रिया' साठी ट्रिक: दिवस = 12 / [(6/3) + (5/5)] = 12 / (2 + 1) = 4 दिवस!",
            smartHint: "'किंवा' (Or) आणि 'आणि' (And) च्या गणितात: दिलेले दिवस ÷ [(विचारलेले पुरुष / दिलेले पुरुष) + (विचारलेल्या स्त्रिया / दिलेल्या स्त्रिया)] = थेट उत्तर!",
            weakSpotAlert: "सोडून गेलेल्या कामगारांच्या प्रश्नात 'उरलेले काम किती दिवसांत संपेल?' विचारले की 'एकूण काम किती दिवसांत संपले?' हे नीट वाचा!",
            stepByStepExamples: [
              {
                word: "A एक काम 20 दिवसांत व B 30 दिवसांत करतो. दोघांनी मिळून 6 दिवस काम केले व नंतर A निघून गेला, तर उरलेले काम B किती दिवसांत करेल?",
                reason: "पायरी १: (20, 30) LCM = 60 युनिट; क्षमता: A=3, B=2 (एकत्र = 5) -> पायरी २: 6 दिवसांत झालेले काम = 6 × 5 = 30 युनिट -> पायरी ३: उरलेले काम = 60 - 30 = 30 युनिट -> पायरी ४: B ला लागणारे दिवस = 30 / 2 -> अंतिम उत्तर: १५ दिवस."
              },
              {
                word: "4 पुरुष किंवा 6 स्त्रिया एक काम 12 दिवसांत करतात, तर 4 पुरुष आणि 6 स्त्रिया मिळून ते काम किती दिवसांत करतील?",
                reason: "ट्रिक: दिवस / [(4/4) + (6/6)] -> पायरी १: 12 / (1 + 1) = 12 / 2 -> अंतिम उत्तर: ६ दिवस."
              },
              {
                word: "2 पुरुष किंवा 3 स्त्रिया एक काम 15 दिवसांत करतात, तर 4 पुरुष आणि 9 स्त्रिया ते काम किती दिवसांत करतील?",
                reason: "ट्रिक: 15 / [(4/2) + (9/3)] -> पायरी १: 15 / (2 + 3) = 15 / 5 -> अंतिम उत्तर: ३ दिवस."
              }
            ],
            traps: ["'आणि / किंवा' शॉर्टकट फक्त पहिल्या वाक्यात 'किंवा' व दुसऱ्यात 'आणि' असतानाच वापरा"]
          }
        ]
      },
      {
        id: "nal_taki",
        title: "४. नळ व टाकी (Pipes & Cisterns)",
        color: "#DC2626",
        icon: "न",
        svgIcon: "shield",
        nodes: [
          {
            title: "भरणारा नळ (+) व रिकामा करणारा नळ (-) LCM पद्धत",
            badge: "१००% PYQ",
            summary: "नळ व टाकी हे अगदी काळ-काम सारखेच आहे — फक्त पाणी भरणारा नळ धन (+) क्षमता आणि पाणी बाहेर काढणारा (गळती) नळ ऋण (-) क्षमता घेतो.",
            trick: "भरणारा नळ A तासांत भरतो व रिकामा करणारा B तासांत रिकामा करतो -> दोन्ही एकत्र सुरू केल्यास टाकी भरायला लागणारा वेळ = (A × B) / (B - A)!",
            smartHint: "३ नळ असल्यास थेट LCM पद्धत वापरा: भरणारे (+) मिळवा आणि रिकामा करणारा (-) वजा करा!",
            weakSpotAlert: "गळतीमुळे टाकी भरायला जास्त वेळ लागतो! उदा. नळाने टाकी 6 तासांत भरते पण गळतीमुळे 8 तास लागतात -> फक्त गळतीने पूर्ण टाकी रिकामी होण्यास = (6 × 8) / (8 - 6) = 48 / 2 = 24 तास!",
            stepByStepExamples: [
              {
                word: "नळ A एक टाकी 10 तासांत भरतो आणि नळ B ती टाकी 15 तासांत रिकामी करतो. दोन्ही नळ एकत्र सुरू केल्यास टाकी किती तासांत भरेल?",
                reason: "सूत्र: (A × B) / (B - A) -> पायरी १: (10 × 15) / (15 - 10) = 150 / 5 -> अंतिम उत्तर: ३० तास."
              },
              {
                word: "नळ A व B एक टाकी अनुक्रमे 12 व 15 तासांत भरतात आणि नळ C ती 20 तासांत रिकामा करतो. तिन्ही नळ एकत्र सुरू केल्यास टाकी किती तासांत भरेल?",
                reason: "LCM पद्धत -> पायरी १: (12, 15, 20) LCM = 60 लिटर -> पायरी २: क्षमता: A = +5, B = +4, C = -3 -> निव्वळ क्षमता = 5 + 4 - 3 = +6 लिटर/तास -> पायरी ३: वेळ = 60 / 6 -> अंतिम उत्तर: १० तास."
              },
              {
                word: "एका नळाने टाकी 8 तासांत भरते, पण तळाला छिद्र असल्यामुळे टाकी भरायला 12 तास लागतात, तर फक्त छिद्राने पूर्ण भरलेली टाकी किती तासांत रिकामी होईल?",
                reason: "सूत्र: (8 × 12) / (12 - 8) -> पायरी १: 96 / 4 -> अंतिम उत्तर: २४ तास."
              }
            ],
            traps: ["रिकामा करणारा नळ नेहमी वजा (-) चिन्हाने घ्या"]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "दोन्ही भरणारे नळ vs एक भरणारा आणि एक रिकामा करणारा नळ",
        leftTitle: "दोन्ही भरणारे (+ आणि +)",
        rightTitle: "एक भरणारा (+), एक रिकामा (-)",
        rows: [
          ["सूत्र", "(A × B) / (A + B)", "(A × B) / (B - A)"],
          ["उदा. (A=12, B=24)", "(12×24) / 36 = 8 तास", "(12×24) / 12 = 24 तास"]
        ],
        takeaway: "दोन्ही एकत्र भरत असतील तर छेदात बेरीज (+); एक भरतो व एक रिकामा करतो तर छेदात वजाबाकी (-)!"
      }
    ],
    quickCheck: [
      {
        q: "A एक काम 15 दिवसांत व B तेच काम 30 दिवसांत करतो, तर दोघे मिळून ते काम किती दिवसांत करतील?",
        o: ["८ दिवस", "१० दिवस", "१२ दिवस", "१५ दिवस"],
        a: 1,
        hint: "दोघे एकत्र सूत्र: (A × B) / (A + B) = (15 × 30) / 45.",
        e: "(15 × 30) / (15 + 30) = 450 / 45 = १० दिवस.",
        explanation: "LCM = 30 -> क्षमता A=2, B=1 -> एकत्र = 3 -> 30 / 3 = १० दिवस."
      },
      {
        q: "12 मजूर एक काम 15 दिवसांत पूर्ण करतात, तर तेच काम 18 मजूर किती दिवसांत पूर्ण करतील?",
        o: ["८ दिवस", "१० दिवस", "१२ दिवस", "२० दिवस"],
        a: 1,
        hint: "M1 × D1 = M2 × D2 सूत्र लावा.",
        e: "12 × 15 = 18 × D2 -> D2 = 180 / 18 = १० दिवस.",
        explanation: "व्यस्त प्रमाण: D2 = (12 × 15) / 18 = 180 / 18 = १० दिवस."
      },
      {
        q: "नळ A एक टाकी 12 तासांत भरतो व नळ B ती 24 तासांत रिकामी करतो. दोन्ही नळ एकत्र सुरू केल्यास टाकी किती तासांत भरेल?",
        o: ["८ तास", "१६ तास", "२४ तास", "३६ तास"],
        a: 2,
        hint: "एक भरणारा व एक रिकामा करणारा: (12 × 24) / (24 - 12).",
        e: "(12 × 24) / 12 = २४ तास.",
        explanation: "LCM = 24 -> A = +2, B = -1 -> निव्वळ = +1 -> 24 / 1 = २४ तास."
      },
      {
        q: "7 मांजरी 7 मिनिटांत 7 उंदीर पकडतात, तर 1 मांजर 1 उंदीर किती मिनिटांत पकडेल?",
        o: ["१ मिनिट", "७ मिनिटे", "१४ मिनिटे", "४९ मिनिटे"],
        a: 1,
        hint: "MDH सूत्र वापरा: (M1 × T1) / W1 = (M2 × T2) / W2.",
        e: "(7 × 7) / 7 = (1 × T2) / 1 -> T2 = ७ मिनिटे.",
        explanation: "प्रत्येक मांजर स्वतंत्रपणे 1 उंदीर पकडायला 7 मिनिटे घेते -> उत्तर ७ मिनिटे."
      },
      {
        q: "एका किल्ल्यावर 200 सैनिकांना 50 दिवस पुरेल इतके धान्य आहे. 10 दिवसांनंतर 50 सैनिक वाढले, तर उरलेले धान्य किती दिवस पुरेल?",
        o: ["३० दिवस", "३२ दिवस", "३५ दिवस", "४० दिवस"],
        a: 1,
        hint: "उरलेले दिवस = 50 - 10 = 40; नवीन सैनिक = 200 + 50 = 250. आता 200 × 40 = 250 × D2!",
        e: "D2 = (200 × 40) / 250 = 8000 / 250 = ३२ दिवस.",
        explanation: "10 दिवसांनी उरलेले दिवस = 40, सैनिक = 250 -> D2 = (200 × 40) / 250 = ३२ दिवस."
      },
      {
        q: "3 पुरुष किंवा 5 स्त्रिया एक काम 12 दिवसांत करतात, तर 6 पुरुष आणि 5 स्त्रिया मिळून ते काम किती दिवसांत करतील?",
        o: ["३ दिवस", "४ दिवस", "५ दिवस", "६ दिवस"],
        a: 1,
        hint: "आणि/किंवा ट्रिक: 12 / [(6/3) + (5/5)].",
        e: "12 / (2 + 1) = 12 / 3 = ४ दिवस.",
        explanation: "सूत्र: 12 / [(6/3) + (5/5)] = 12 / (2 + 1) = ४ दिवस."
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
