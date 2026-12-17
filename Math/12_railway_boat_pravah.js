/* ============================================================
   12_railway_boat_pravah.js — पोलीस भरती | गणित | प्रकरण १२
   रेल्वे व बोट प्रवाह (Train & Boat Stream — SVG Mind-Map)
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

  /* WHITE-THEME HIGH-CONTRAST TRAIN & BOAT VECTOR SVG DIAGRAM */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 220" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="1" y="1" width="698" height="218" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="22" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">रेल्वे (खांब vs पूल, दिशा) आणि बोट व प्रवाह — व्हिज्युअल वेक्टर आकृती</text>'
    + '<rect x="18" y="34" width="325" height="90" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.6"/>'
    + '<text x="180" y="52" text-anchor="middle" fill="#2563EB" font-size="12.5" font-weight="700">रेल्वे: खांब vs पूल / प्लॅटफॉर्म</text>'
    + '<rect x="36" y="64" width="74" height="20" rx="4" fill="#2563EB"/>'
    + '<text x="73" y="78" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="700">रेल्वे (L1)</text>'
    + '<line x1="126" y1="60" x2="126" y2="88" stroke="#DC2626" stroke-width="3"/>'
    + '<text x="126" y="102" text-anchor="middle" fill="#DC2626" font-size="10" font-weight="700">खांब: अंतर = L1</text>'
    + '<rect x="182" y="64" width="60" height="20" rx="4" fill="#2563EB"/>'
    + '<text x="212" y="78" text-anchor="middle" fill="#FFFFFF" font-size="9.5" font-weight="700">L1</text>'
    + '<rect x="248" y="64" width="78" height="20" rx="4" fill="#D97706"/>'
    + '<text x="287" y="78" text-anchor="middle" fill="#FFFFFF" font-size="9.5" font-weight="700">पूल (L2)</text>'
    + '<text x="255" y="102" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="700">पूल: अंतर = L1 + L2</text>'
    + '<text x="180" y="118" text-anchor="middle" fill="#1E3A8A" font-size="10.5">विरुद्ध दिशा -> वेग (S1 + S2) | समान दिशा -> वेग (S1 - S2)</text>'
    + '<rect x="357" y="34" width="325" height="90" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.6"/>'
    + '<text x="519" y="52" text-anchor="middle" fill="#0D9488" font-size="12.5" font-weight="700">बोट व प्रवाह (Boat & Stream Vectors)</text>'
    + '<path d="M380 74 L465 74" stroke="#0D9488" stroke-width="2.4"/><polygon points="462,69 472,74 462,79" fill="#0D9488"/>'
    + '<text x="425" y="68" text-anchor="middle" fill="#0F766E" font-size="10.5" font-weight="700">प्रवाहाच्या दिशेने (D)</text>'
    + '<text x="425" y="90" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="700">वेग = u + v (बेरीज)</text>'
    + '<path d="M655 74 L570 74" stroke="#DC2626" stroke-width="2.4"/><polygon points="573,69 563,74 573,79" fill="#DC2626"/>'
    + '<text x="612" y="68" text-anchor="middle" fill="#DC2626" font-size="10.5" font-weight="700">विरुद्ध दिशेने (U)</text>'
    + '<text x="612" y="90" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="700">वेग = u - v (वजाबाकी)</text>'
    + '<text x="519" y="114" text-anchor="middle" fill="#1E293B" font-size="11" font-weight="700">बोट (u) = (D+U)/2   |   प्रवाह (v) = (D-U)/2</text>'
    + '<rect x="18" y="136" width="664" height="70" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.6"/>'
    + '<text x="350" y="156" text-anchor="middle" fill="#B45309" font-size="13" font-weight="700">वेग रूपांतरण सुवर्ण नियम (5/18 vs 18/5)</text>'
    + '<text x="350" y="176" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="700">km/hr -> m/s (लहान एकक) = × 5/18    |    m/s -> km/hr (मोठे एकक) = × 18/5</text>'
    + '<text x="350" y="196" text-anchor="middle" fill="#475569" font-size="11.5">१८ चा पाढा = ५ चा पाढा: 18 km/hr = 5 m/s | 36 = 10 | 54 = 15 | 72 = 20 | 90 = 25 | 108 = 30 m/s</text>'
    + '</svg>';

  const DATA = {
    id: "12_railway_boat_pravah",
    root: {
      title: "रेल्वे व बोट प्रवाह (Train & Boat-Stream)",
      weight: "२–३ गुण फिक्स",
      core: "महाराष्ट्र पोलीस भरती (विशेषतः रेल्वे पोलीस व जिल्हा पोलीस) मध्ये रेल्वे व बोट-प्रवाहावर हमखास २–३ प्रश्न येतात! १८-५ चा पाढा, दिशा नियम व u±v ट्रिक पक्की करा.",
      svgIcon: "book",
      diagramSvg: DIAGRAM_SVG
    },
    branches: [
      {
        id: "veg_rupantar",
        title: "१. वेग रूपांतर (km/hr <-> m/s) व १८-५ पाढा ट्रिक",
        color: "#2563EB",
        icon: "वे",
        svgIcon: "layers",
        nodes: [
          {
            title: "5/18 आणि 18/5 कधी गुणायचे? (कधीच विसरणार नाही)",
            badge: "१००% IMP",
            summary: "रेल्वेची लांबी मीटरमध्ये व वेळ सेकंदात असतो, पण वेग km/hr मध्ये देतात! म्हणून सर्व एकके समान करणे ही पहिली व सर्वात महत्त्वाची पायरी आहे.",
            trick: "लहान एककात (m/s) जायचे -> लहान संख्या वर (5/18) ने गुणा! मोठ्या एककात (km/hr) जायचे -> मोठी संख्या वर (18/5) ने गुणा!",
            smartHint: "१८ च्या पाढ्यात ५ चा पाढा जोडलेला आहे: 18=5, 36=10, 54=15, 72=20, 90=25, 108=30 m/s! हे ६ आकडे पाठ असल्यास ५/१८ गुणाकाराचीही गरज नाही!",
            weakSpotAlert: "अंतर मीटरमध्ये, वेळ सेकंदात आणि वेग km/hr मध्ये असल्यास वेगाला 5/18 ने न गुणता थेट भागाकार केला तर उत्तर १००% चुकते!",
            rows: [
              ["18 km/hr = 5 m/s", "36 km/hr = 10 m/s"],
              ["54 km/hr = 15 m/s", "72 km/hr = 20 m/s"],
              ["90 km/hr = 25 m/s", "108 km/hr = 30 m/s"],
              ["मूलभूत सूत्र", "अंतर = वेग × वेळ  |  वेळ = अंतर / वेग  |  वेग = अंतर / वेळ"]
            ],
            stepByStepExamples: [
              {
                word: "ताशी 72 किमी वेगाने जाणारी गाडी एका सेकंदात किती मीटर अंतर कापेल?",
                reason: "ट्रिक: km/hr -> m/s म्हणून × 5/18 -> पायरी १: 72 × (5/18) = 4 × 5 -> अंतिम उत्तर: २० मीटर/सेकंद."
              },
              {
                word: "एका गाडीचा वेग 25 मीटर/सेकंद आहे, तर तिचा ताशी वेग (km/hr) किती?",
                reason: "ट्रिक: m/s -> km/hr म्हणून × 18/5 -> पायरी १: 25 × (18/5) = 5 × 18 -> अंतिम उत्तर: ९० km/hr."
              }
            ],
            traps: ["लहान एकक (m/s) = 5/18 | मोठे एकक (km/hr) = 18/5"]
          }
        ]
      },
      {
        id: "railway_khamb_pool",
        title: "२. रेल्वेने खांब/माणूस vs पूल/प्लॅटफॉर्म ओलांडणे",
        color: "#0D9488",
        icon: "रे",
        svgIcon: "branch",
        nodes: [
          {
            title: "खांब, झाड, उभा माणूस vs पूल, बोगदा, प्लॅटफॉर्म",
            badge: "१००% PYQ",
            summary: "खांब किंवा उभ्या माणसाला लांबी नसते, म्हणून रेल्वेला फक्त स्वतःची लांबी (L1) कापावी लागते. पण पूल/प्लॅटफॉर्म ओलांडताना (रेल्वेची लांबी + पुलाची लांबी = L1 + L2) अंतर कापावे लागते!",
            trick: "१) खांब/माणूस ओलांडायला वेळ = रेल्वेची लांबी / वेग (m/s). २) पूल/प्लॅटफॉर्म ओलांडायला वेळ = (रेल्वे + पूल लांबी) / वेग (m/s)!",
            smartHint: "जर रेल्वे खांबाला t1 सेकंदांत आणि L2 लांबीच्या पुलाला t2 सेकंदांत ओलांडते, तर रेल्वेचा वेग = L2 / (t2 - t1) m/s!",
            weakSpotAlert: "पुलाची लांबी विचारल्यास एकूण कापलेल्या अंतरातून रेल्वेची लांबी वजा करायला विसरू नका! (पुलाची लांबी = एकूण अंतर - रेल्वेची लांबी).",
            stepByStepExamples: [
              {
                word: "200 मीटर लांबीची रेल्वे ताशी 72 किमी वेगाने धावत असल्यास, ती एका विजेच्या खांबाला किती सेकंदांत ओलांडेल?",
                reason: "दिलेली माहिती: अंतर = 200 मी (फक्त रेल्वे), वेग = 72 km/hr = 20 m/s -> सूत्र: वेळ = अंतर / वेग -> पायरी १: 200 / 20 -> अंतिम उत्तर: १० सेकंद."
              },
              {
                word: "300 मीटर लांबीची रेल्वे ताशी 54 किमी वेगाने 450 मीटर लांबीचा पूल किती सेकंदांत ओलांडेल?",
                reason: "दिलेली माहिती: एकूण अंतर = 300 + 450 = 750 मी; वेग = 54 km/hr = 15 m/s -> पायरी १: वेळ = 750 / 15 -> अंतिम उत्तर: ५० सेकंद."
              },
              {
                word: "एक रेल्वे एका खांबाला 10 सेकंदांत आणि 200 मीटर लांबीच्या प्लॅटफॉर्मला 20 सेकंदांत ओलांडते, तर रेल्वेचा वेग व लांबी किती?",
                reason: "ट्रिक: वेग = 200 / (20 - 10) = 200 / 10 = 20 m/s (= 72 km/hr) -> पायरी २: रेल्वेची लांबी = वेग × खांब वेळ = 20 × 10 -> अंतिम उत्तर: वेग = ७२ km/hr, लांबी = २०० मीटर."
              }
            ],
            traps: ["खांब/झाड/सिग्नल = फक्त रेल्वेची लांबी | पूल/बोगदा/प्लॅटफॉर्म = दोन्ही लांबींची बेरीज"]
          }
        ]
      },
      {
        id: "railway_disha",
        title: "३. दोन रेल्वे: समान दिशा vs विरुद्ध दिशा (Relative Speed)",
        color: "#D97706",
        icon: "दि",
        svgIcon: "compass",
        nodes: [
          {
            title: "समान दिशेने वेगाची वजाबाकी, विरुद्ध दिशेने वेगाची बेरीज",
            badge: "WEAK SPOT",
            summary: "दोन रेल्वे एकमेकींना ओलांडताना अंतर नेहमीच दोन्ही रेल्वेच्या लांबीची बेरीज (L1 + L2) असते — दिशा कोणतीही असो! फक्त वेगात बदल होतो.",
            trick: "विरुद्ध दिशा (समोरून येणे) = वेगांची बेरीज (S1 + S2) | समान दिशा (एकाच दिशेने जाणे) = वेगांची वजाबाकी (S1 - S2)! अंतर नेहमी = L1 + L2!",
            smartHint: "रेल्वेच्या विरुद्ध दिशेने धावणारा माणूस -> वेग बेरीज; समान दिशेने धावणारा माणूस -> वेग वजाबाकी (अंतर फक्त रेल्वेची लांबी)!",
            weakSpotAlert: "समान दिशेत विद्यार्थी वेगासोबतच रेल्वेच्या लांबीचीही वजाबाकी (L1 - L2) करतात — महाचूक! दोन्ही रेल्वेची लांबी कोणत्याही दिशेत नेहमी बेरीज (L1 + L2) च होते!",
            stepByStepExamples: [
              {
                word: "150 मी व 250 मी लांबीच्या दोन रेल्वे अनुक्रमे 40 km/hr व 32 km/hr वेगाने विरुद्ध दिशेने येत आहेत, तर त्या एकमेकींना किती सेकंदांत ओलांडतील?",
                reason: "पायरी १: एकूण अंतर = 150 + 250 = 400 मी -> पायरी २: विरुद्ध दिशा -> वेग = 40 + 32 = 72 km/hr = 20 m/s -> पायरी ३: वेळ = 400 / 20 -> अंतिम उत्तर: २० सेकंद."
              },
              {
                word: "200 मी व 160 मी लांबीच्या दोन रेल्वे एकाच दिशेने अनुक्रमे 70 km/hr व 34 km/hr वेगाने जात आहेत, तर जलद गाडी धीम्या गाडीला किती सेकंदांत ओलांडेल?",
                reason: "पायरी १: एकूण अंतर = 200 + 160 = 360 मी -> पायरी २: समान दिशा -> वेग = 70 - 34 = 36 km/hr = 10 m/s -> पायरी ३: वेळ = 360 / 10 -> अंतिम उत्तर: ३६ सेकंद."
              },
              {
                word: "180 मी लांबीची रेल्वे 60 km/hr वेगाने जात आहे. त्याच दिशेने 6 km/hr वेगाने धावणाऱ्या माणसाला ती किती सेकंदांत ओलांडेल?",
                reason: "पायरी १: अंतर = 180 मी (माणसाला लांबी नाही) -> पायरी २: समान दिशा -> सापेक्ष वेग = 60 - 6 = 54 km/hr = 15 m/s -> पायरी ३: वेळ = 180 / 15 -> अंतिम उत्तर: १२ सेकंद."
              }
            ],
            traps: ["अंतर नेहमी (L1 + L2) बेरीजच करा — कधीही वजाबाकी करू नका!"]
          }
        ]
      },
      {
        id: "boat_pravah",
        title: "४. बोट व प्रवाह (Boat & Stream — u+v आणि u-v)",
        color: "#DC2626",
        icon: "बो",
        svgIcon: "shield",
        nodes: [
          {
            title: "प्रवाहाच्या दिशेने (D), विरुद्ध दिशेने (U), बोट वेग (u) व प्रवाह वेग (v)",
            badge: "१००% PYQ",
            summary: "स्थिर पाण्यातील बोटीचा वेग = u आणि पाण्याच्या प्रवाहाचा वेग = v मानल्यास, प्रवाहाच्या दिशेने पाणी बोटीला ढकलते म्हणून वेग वाढतो (u + v) आणि विरुद्ध दिशेने पाणी अडवते म्हणून वेग कमी होतो (u - v)!",
            trick: "१) प्रवाहाच्या दिशेने वेग (D) = u + v. २) प्रवाहाच्या विरुद्ध वेग (U) = u - v. ३) स्थिर पाण्यात बोट वेग (u) = (D + U) / 2. ४) प्रवाहाचा वेग (v) = (D - U) / 2!",
            smartHint: "रेल्वे व बोट यांत अगदी उलट आहे! रेल्वेत विरुद्ध दिशा = बेरीज, पण बोट-प्रवाहात 'प्रवाहाच्या दिशेने (समान दिशा)' = बेरीज (u+v) आणि 'विरुद्ध दिशेने' = वजाबाकी (u-v)!",
            weakSpotAlert: "हेच सर्वात मोठे Weak-Spot आहे: रेल्वेत समान दिशेला वजाबाकी असते, पण बोटीत प्रवाहाच्या दिशेने (समान दिशा) बेरीज (u + v) असते! कधीही गोंधळू नका!",
            rows: [
              ["प्रवाहाच्या दिशेने (Downstream, D)", "u + v (बोट + प्रवाह)"],
              ["प्रवाहाच्या विरुद्ध (Upstream, U)", "u - v (बोट - प्रवाह)"],
              ["स्थिर पाण्यातील बोट वेग (u)", "(D + U) / 2"],
              ["पाण्याच्या प्रवाहाचा वेग (v)", "(D - U) / 2"]
            ],
            stepByStepExamples: [
              {
                word: "एका बोटीचा स्थिर पाण्यातील वेग 12 km/hr व प्रवाहाचा वेग 3 km/hr आहे. तर तिला प्रवाहाच्या दिशेने 45 किमी जाण्यास किती तास लागतील?",
                reason: "पायरी १: प्रवाहाच्या दिशेने वेग (D) = u + v = 12 + 3 = 15 km/hr -> पायरी २: वेळ = अंतर / वेग = 45 / 15 -> अंतिम उत्तर: ३ तास."
              },
              {
                word: "एक बोट प्रवाहाच्या दिशेने 2 तासांत 24 किमी जाते व प्रवाहाच्या विरुद्ध 3 तासांत 18 किमी जाते, तर बोटीचा स्थिर पाण्यातील वेग व प्रवाहाचा वेग काढा.",
                reason: "पायरी १: D = 24 / 2 = 12 km/hr; U = 18 / 3 = 6 km/hr -> पायरी २: बोट वेग (u) = (12 + 6)/2 = 9 km/hr -> पायरी ३: प्रवाह वेग (v) = (12 - 6)/2 = 3 km/hr -> अंतिम उत्तर: बोट = ९ km/hr, प्रवाह = ३ km/hr."
              },
              {
                word: "एका नावाड्याचा प्रवाहाच्या दिशेने वेग 15 km/hr व प्रवाहाचा वेग 2.5 km/hr आहे, तर त्याचा प्रवाहाच्या विरुद्ध दिशेने वेग किती?",
                reason: "पायरी १: u + 2.5 = 15 -> बोट वेग (u) = 12.5 km/hr -> पायरी २: विरुद्ध वेग (U) = u - v = 12.5 - 2.5 -> अंतिम उत्तर: १० km/hr. (ट्रिक: D - 2v = 15 - 5 = 10!)."
              }
            ],
            traps: ["बोट: समान दिशा = बेरीज (u+v) | रेल्वे: समान दिशा = वजाबाकी (S1-S2)"]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "रेल्वे (दोन गाड्या) vs बोट व प्रवाह (दिशा नियम फरक)",
        leftTitle: "दोन रेल्वे / गाड्या",
        rightTitle: "बोट व पाण्याचा प्रवाह",
        rows: [
          ["समान दिशा", "वेगाची वजाबाकी (S1 - S2)", "वेगाची बेरीज (u + v)"],
          ["विरुद्ध दिशा", "वेगाची बेरीज (S1 + S2)", "वेगाची वजाबाकी (u - v)"]
        ],
        takeaway: "पाणी बोटीला सोबत नेते म्हणून बोटीत समान दिशेला (+), तर रेल्वेत एकमेकांना मागे टाकायचे असते म्हणून समान दिशेला (-)!"
      }
    ],
    quickCheck: [
      {
        q: "ताशी 90 किमी वेगाने जाणारी 250 मीटर लांबीची रेल्वे एका खांबाला किती सेकंदांत ओलांडेल?",
        o: ["८ सेकंद", "१० सेकंद", "१२ सेकंद", "१५ सेकंद"],
        a: 1,
        hint: "90 km/hr = 25 m/s. वेळ = अंतर / वेग = 250 / 25.",
        e: "वेग = 90 × (5/18) = 25 m/s. वेळ = 250 / 25 = १० सेकंद.",
        explanation: "90 km/hr म्हणजे 25 m/s. खांब ओलांडायला वेळ = 250 / 25 = १० सेकंद."
      },
      {
        q: "200 मी लांबीची रेल्वे 36 km/hr वेगाने 300 मी लांबीचा पूल किती सेकंदांत ओलांडेल?",
        o: ["३० सेकंद", "४० सेकंद", "५० सेकंद", "६० सेकंद"],
        a: 2,
        hint: "एकूण अंतर = 200 + 300 = 500 मी; 36 km/hr = 10 m/s.",
        e: "वेळ = (200 + 300) / 10 = 500 / 10 = ५० सेकंद.",
        explanation: "एकूण अंतर = 500 मी, वेग = 36 × 5/18 = 10 m/s -> वेळ = 500/10 = ५० सेकंद."
      },
      {
        q: "120 मी व 180 मी लांबीच्या दोन रेल्वे अनुक्रमे 30 km/hr व 24 km/hr वेगाने विरुद्ध दिशेने येत आहेत, तर त्या एकमेकींना किती सेकंदांत ओलांडतील?",
        o: ["१५ सेकंद", "२० सेकंद", "२५ सेकंद", "३० सेकंद"],
        a: 1,
        hint: "अंतर = 120 + 180 = 300 मी; विरुद्ध दिशा -> वेग = 30 + 24 = 54 km/hr = 15 m/s.",
        e: "वेळ = 300 / 15 = २० सेकंद.",
        explanation: "एकूण अंतर = 300 मी; सापेक्ष वेग = 54 km/hr = 15 m/s -> वेळ = 300/15 = २० सेकंद."
      },
      {
        q: "एक बोट प्रवाहाच्या दिशेने 16 km/hr व विरुद्ध दिशेने 10 km/hr वेगाने जाते, तर स्थिर पाण्यातील बोटीचा वेग किती?",
        o: ["३ km/hr", "१२ km/hr", "१३ km/hr", "१४ km/hr"],
        a: 2,
        hint: "स्थिर पाण्यातील बोट वेग (u) = (D + U) / 2.",
        e: "(16 + 10) / 2 = 26 / 2 = १३ km/hr.",
        explanation: "सूत्र: बोट वेग u = (D + U) / 2 = (16 + 10) / 2 = १३ km/hr."
      },
      {
        q: "वरीलच उदाहरणात (D = 16 km/hr, U = 10 km/hr) पाण्याच्या प्रवाहाचा वेग किती?",
        o: ["२ km/hr", "३ km/hr", "४ km/hr", "६ km/hr"],
        a: 1,
        hint: "प्रवाहाचा वेग (v) = (D - U) / 2.",
        e: "(16 - 10) / 2 = 6 / 2 = ३ km/hr.",
        explanation: "सूत्र: प्रवाहाचा वेग v = (D - U) / 2 = (16 - 10) / 2 = ३ km/hr."
      },
      {
        q: "15 m/s या वेगाचे ताशी किलोमीटर (km/hr) मध्ये रूपांतर किती होईल?",
        o: ["३६ km/hr", "४५ km/hr", "५४ km/hr", "७२ km/hr"],
        a: 2,
        hint: "m/s चे km/hr करण्यासाठी 18/5 ने गुणा.",
        e: "15 × (18 / 5) = 3 × 18 = ५४ km/hr.",
        explanation: "15 × (18/5) = 3 × 18 = ५४ km/hr."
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
