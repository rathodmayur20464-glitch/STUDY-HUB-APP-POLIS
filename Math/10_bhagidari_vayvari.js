/* ============================================================
   10_bhagidari_vayvari.js — पोलीस भरती | गणित | प्रकरण १०
   भागीदारी व वयोवारी (Partnership & Ages — SVG Mind-Map)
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

  /* WHITE-THEME HIGH-CONTRAST PARTNERSHIP & AGES SVG DIAGRAM */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 180" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="1" y="1" width="698" height="178" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="24" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">भागीदारी (Partnership) व वयोवारी (Ages) — मास्टर लॉजिक</text>'
    + '<rect x="20" y="40" width="320" height="122" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.6"/>'
    + '<text x="180" y="62" text-anchor="middle" fill="#2563EB" font-size="13" font-weight="700">भागीदारीचे एकमेव महा-सूत्र</text>'
    + '<rect x="44" y="74" width="272" height="32" rx="7" fill="#FFFFFF" stroke="#2563EB" stroke-width="1.4"/>'
    + '<text x="180" y="95" text-anchor="middle" fill="#0F172A" font-size="12.5" font-weight="700">नफा गुणोत्तर = भांडवल × मुदत (महिने)</text>'
    + '<text x="180" y="126" text-anchor="middle" fill="#1E293B" font-size="11.5">मुदत समान -> नफा = भांडवल गुणोत्तर</text>'
    + '<text x="180" y="146" text-anchor="middle" fill="#475569" font-size="11">सक्रिय भागीदाराचा पगार आधी नफ्यातून वजा करा!</text>'
    + '<rect x="360" y="40" width="320" height="122" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.6"/>'
    + '<text x="520" y="62" text-anchor="middle" fill="#0D9488" font-size="13" font-weight="700">वयोवारीचा अढळ नियम</text>'
    + '<rect x="384" y="74" width="272" height="32" rx="7" fill="#FFFFFF" stroke="#0D9488" stroke-width="1.4"/>'
    + '<text x="520" y="95" text-anchor="middle" fill="#0F172A" font-size="12.5" font-weight="700">दोघांच्या वयांतील फरक कधीही बदलत नाही!</text>'
    + '<text x="520" y="126" text-anchor="middle" fill="#1E293B" font-size="11.5">पूर्वीचे वय (-) | आजचे वय | नंतरचे वय (+)</text>'
    + '<text x="520" y="146" text-anchor="middle" fill="#0F766E" font-size="11" font-weight="700">गुणोत्तर फरक समान करा -> ५ सेकंदांत उत्तर!</text>'
    + '</svg>';

  const DATA = {
    id: "10_bhagidari_vayvari",
    root: {
      title: "भागीदारी व वयोवारी (Partnership & Ages)",
      weight: "२–३ गुण फिक्स",
      core: "भागीदारीसाठी फक्त 'भांडवल × मुदत = नफा' आणि वयोवारीसाठी 'दोन व्यक्तींच्या वयांतील फरक कधीच बदलत नाही' हे दोन मंत्र पक्के करा — दोन्ही प्रकरणे x न मानता सुटतात!",
      svgIcon: "book",
      diagramSvg: DIAGRAM_SVG
    },
    branches: [
      {
        id: "bhagidari_basic",
        title: "१. भागीदारी: भांडवल × मुदत = नफा गुणोत्तर",
        color: "#2563EB",
        icon: "भा",
        svgIcon: "layers",
        nodes: [
          {
            title: "साधी भागीदारी व मिश्र भागीदारी (वेगवेगळी मुदत)",
            badge: "१००% IMP",
            summary: "दोन किंवा अधिक व्यक्ती मिळून व्यवसाय करतात तेव्हा नफ्याचे वाटप नेहमी (भांडवल × मुदत) या गुणोत्तरात होते.",
            trick: "नफ्याचे गुणोत्तर = (A चे भांडवल × A ची मुदत) : (B चे भांडवल × B ची मुदत). भांडवलातील सारखी शून्ये आधीच उडवून टाका!",
            smartHint: "जर B हा 4 महिन्यांनंतर व्यवसायात आला आणि वर्षाअखेरीस नफा वाटला, तर B ची मुदत 4 महिने नाही तर (12 - 4) = 8 महिने घ्या!",
            weakSpotAlert: "'4 महिन्यांनंतर आला' म्हणजे मुदत = 12 - 4 = 8 महिने! आणि '4 महिन्यांनी सोडून गेला' म्हणजे मुदत = 4 महिने! या एका ओळीतच विद्यार्थी हमखास चुकतात.",
            stepByStepExamples: [
              {
                word: "A ने 40,000 रु. व B ने 60,000 रु. गुंतवून व्यवसाय सुरू केला. वर्षाअखेरीस 25,000 रु. नफा झाल्यास B चा वाटा किती?",
                reason: "मुदत समान (12 महिने) -> पायरी १: भांडवल गुणोत्तर = 40000 : 60000 = 2 : 3 -> पायरी २: एकूण 5 भाग = 25,000 -> 1 भाग = 5000 -> पायरी ३: B चा वाटा (3 भाग) = 3 × 5000 -> अंतिम उत्तर: १५,००० रुपये."
              },
              {
                word: "अमितने 20,000 रु. गुंतवून धंदा सुरू केला. 4 महिन्यांनंतर सुमित 30,000 रु. घेऊन सामील झाला. वर्षभरात 16,000 रु. नफा झाला, तर अमितचा वाटा किती?",
                reason: "दिलेली माहिती: अमित = 20000 × 12 महिने; सुमित = 30000 × (12-4 = 8 महिने) -> पायरी १: गुणोत्तर = (2×12) : (3×8) = 24 : 24 = 1 : 1 -> पायरी २: नफा समान वाटला जाईल = 16000 / 2 -> अंतिम उत्तर: ८,००० रुपये."
              },
              {
                word: "A व B च्या भांडवलाचे गुणोत्तर 3 : 4 असून त्यांच्या नफ्याचे गुणोत्तर 6 : 12 आहे. जर A ने 6 महिन्यांसाठी पैसे गुंतवले असतील, तर B ने किती महिन्यांसाठी गुंतवले?",
                reason: "सूत्र: मुदत गुणोत्तर = नफा / भांडवल -> पायरी १: A ची मुदत : B ची मुदत = (6/3) : (12/4) = 2 : 3 -> पायरी २: 2 भाग = 6 महिने (1 भाग = 3) -> म्हणून B ची मुदत = 3 × 3 -> अंतिम उत्तर: ९ महिने."
              }
            ],
            traps: ["मुदत नेहमी 'पैसे व्यवसायात किती महिने राहिले' तीच घ्या!"]
          }
        ]
      },
      {
        id: "sakriya_bhagidar",
        title: "२. सक्रिय व निष्क्रिय भागीदार (पगार/कमिशन)",
        color: "#0D9488",
        icon: "स",
        svgIcon: "branch",
        nodes: [
          {
            title: "सक्रिय भागीदाराचा पगार काढून उरलेला नफा वाटणे",
            badge: "अ‍ॅडव्हान्स PYQ",
            summary: "जो भागीदार व्यवसायात प्रत्यक्ष काम करतो त्याला सक्रिय भागीदार (Working Partner) म्हणतात. त्याला आधी एकूण नफ्यातून काही % पगार/कमिशन दिले जाते व उरलेला नफा भांडवलाच्या प्रमाणात वाटला जातो.",
            trick: "पायरी १: एकूण नफ्यातून सक्रिय भागीदाराचा पगार (%) वजा करा. पायरी २: उरलेला नफा भांडवलाच्या गुणोत्तरात वाटा. पायरी ३: सक्रिय भागीदाराचा एकूण वाटा = पगार + नफ्यातील हिस्सा!",
            smartHint: "सक्रिय भागीदाराचा एकूण वाटा विचारल्यास शेवटी त्याचा पगार मिळवायला विसरू नका!",
            weakSpotAlert: "विद्यार्थी फक्त उरलेल्या नफ्यातील हिस्सा काढून थांबतात आणि सक्रिय भागीदाराचा पगार त्यात मिळवायला विसरतात!",
            stepByStepExamples: [
              {
                word: "A व B ने 3 : 2 या प्रमाणात भांडवल गुंतवले. एकूण 20,000 रु. नफ्यातून A ला काम केल्याबद्दल 20% रक्कम वेगळी दिली व उरलेला नफा भांडवलाच्या प्रमाणात वाटला, तर A ला एकूण किती रुपये मिळाले?",
                reason: "पायरी १: A चा पगार = 20,000 चे 20% = 4000 रु. -> पायरी २: उरलेला नफा = 20000 - 4000 = 16,000 रु. -> पायरी ३: 16,000 चे 3:2 मध्ये वाटप (5 भाग = 16000 -> 1 भाग = 3200) -> A चा हिस्सा = 3 × 3200 = 9600 रु. -> पायरी ४: A चा एकूण वाटा = 4000 + 9600 -> अंतिम उत्तर: १३,६०० रुपये."
              },
              {
                word: "X व Y ने अनुक्रमे 50,000 व 30,000 रु. गुंतवले. 10,000 रु. नफ्यातून 20% धर्मादाय देऊन उरलेला नफा वाटल्यास Y ला किती मिळतील?",
                reason: "पायरी १: धर्मादाय = 2000 रु. -> उरलेला नफा = 8000 रु. -> पायरी २: गुणोत्तर 5 : 3 (8 भाग = 8000 -> 1 भाग = 1000) -> पायरी ३: Y चा वाटा (3 भाग) = 3 × 1000 -> अंतिम उत्तर: ३,००० रुपये."
              }
            ],
            traps: ["सक्रिय भागीदाराचा एकूण वाटा = पगार + उरलेल्या नफ्यातील वाटा"]
          }
        ]
      },
      {
        id: "vayvari_basic",
        title: "३. वयोवारी: आजचे, पूर्वीचे व नंतरचे वय (फरक समान ट्रिक)",
        color: "#D97706",
        icon: "व",
        svgIcon: "compass",
        nodes: [
          {
            title: "गुणोत्तर फरक समान करण्याची क्रॉस-ट्रिक (x न मानता)",
            badge: "१००% PYQ",
            summary: "दोन व्यक्तींच्या वयांतील फरक भूतकाळात, आज आणि भविष्यकाळात नेहमी सारखाच राहतो! या एका नियमावरून ९०% वयोवारीची गणिते ५ सेकंदांत सुटतात.",
            trick: "१) दोन्ही गुणोत्तरांतील उभा फरक समान असेल (उदा. 3:4 -> 4:5, प्रत्येकात +1 वाढ), तर थेट 1 भाग = दिलेली वर्षे! २) फरक समान नसेल तर वरच्या गुणोत्तरातील आडव्या फरकाने खालच्याला व खालच्या आडव्या फरकाने वरच्याला गुणा!",
            smartHint: "'5 वर्षांपूर्वीचे गुणोत्तर' आणि '5 वर्षांनंतरचे गुणोत्तर' दिले असेल, तर एकूण वर्षांचा फरक = 5 + 5 = 10 वर्षे घ्या (5 घेऊ नका!)!",
            weakSpotAlert: "5 वर्षांपूर्वी ते 5 वर्षांनंतर म्हणजे एकूण अंतर 10 वर्षांचे असते! तसेच 'वडिलांचे आजचे वय' विचारले आहे की '5 वर्षांनंतरचे' हे शेवटच्या ओळीत नीट तपासा.",
            stepByStepExamples: [
              {
                word: "राम व शाम यांच्या आजच्या वयांचे गुणोत्तर 3 : 4 आहे. 5 वर्षांनंतर ते 4 : 5 होईल, तर रामचे आजचे वय किती?",
                reason: "पायरी १: आज = 3 : 4; 5 वर्षांनी = 4 : 5 -> उभा फरक दोन्हीकडे +1 भाग (समान आहे!) -> पायरी २: 1 भाग = 5 वर्षे -> पायरी ३: रामचे आजचे वय (3 भाग) = 3 × 5 -> अंतिम उत्तर: १५ वर्षे."
              },
              {
                word: "वडील व मुलगा यांच्या आजच्या वयांचे गुणोत्तर 5 : 2 आहे. 6 वर्षांनंतर ते 2 : 1 होईल, तर वडिलांचे आजचे वय किती?",
                reason: "पायरी १: आज = 5:2 (फरक 3), 6 वर्षांनी = 2:1 (फरक 1) -> ट्रिक: आडवा फरक समान करण्यासाठी खालच्याला 3 ने गुणा = 6:3 -> पायरी २: आता उभा फरक दोन्हीकडे +1 भाग = 6 वर्षे -> पायरी ३: वडिलांचे आजचे वय (5 भाग) = 5 × 6 -> अंतिम उत्तर: ३० वर्षे (मुलगा १२ वर्षे)."
              },
              {
                word: "आजपासून 4 वर्षांपूर्वी A व B च्या वयांचे गुणोत्तर 3 : 4 होते व 4 वर्षांनंतर ते 5 : 6 होईल, तर A चे आजचे वय किती?",
                reason: "पायरी १: 3:4 -> 5:6 (दोन्हीकडे उभा फरक +2 भाग समान!) -> पायरी २: एकूण वर्षांचा फरक = 4 (पूर्वी) + 4 (नंतर) = 8 वर्षे -> पायरी ३: 2 भाग = 8 वर्षे -> 1 भाग = 4 वर्षे -> पायरी ४: A चे 4 वर्षांपूर्वीचे वय = 3 × 4 = 12 -> आजचे वय = 12 + 4 -> अंतिम उत्तर: १६ वर्षे."
              }
            ],
            traps: ["'पूर्वी' आणि 'नंतर' दोन्ही दिले असल्यास वर्षे नेहमी मिळवा (पूर्वी + नंतर)"]
          }
        ]
      },
      {
        id: "vayvari_berij_sarasari",
        title: "४. वयांची बेरीज, सरासरी व पट गणिते",
        color: "#DC2626",
        icon: "बे",
        svgIcon: "shield",
        nodes: [
          {
            title: "३ व्यक्तींच्या वयांची बेरीज (पूर्वी/नंतर) व वडील-मुलगा पट",
            badge: "सुपर ट्रिक",
            summary: "३ व्यक्तींच्या आजच्या वयांची बेरीज दिली असताना 5 वर्षांनंतर त्यांच्या वयांची बेरीज काढताना प्रत्येकाचे 5 असे एकूण (3 × 5 = 15) मिळवावे लागते!",
            trick: "n व्यक्तींची t वर्षांनंतरची बेरीज = आजची बेरीज + (n × t). t वर्षांपूर्वीची बेरीज = आजची बेरीज - (n × t)!",
            smartHint: "वडील-मुलगा पट गणितात नेहमी 'पर्याय पद्धत (Option Elimination)' वापरल्यास ३ सेकंदांत १००% अचूक उत्तर मिळते!",
            weakSpotAlert: "दोन व्यक्तींच्या वयांची बेरीज 40 वर्षे आहे -> 5 वर्षांनंतर बेरीज किती? विद्यार्थी 40 + 5 = 45 लिहितात — महाचूक! दोघांचे वय प्रत्येकी 5 ने वाढेल, म्हणून 40 + 10 = 50 वर्षे!",
            stepByStepExamples: [
              {
                word: "A, B व C यांच्या आजच्या वयांची बेरीज 75 वर्षे आहे. 5 वर्षांपूर्वी त्यांच्या वयांचे गुणोत्तर 1 : 2 : 3 होते, तर B चे आजचे वय किती?",
                reason: "पायरी १: 5 वर्षांपूर्वीची बेरीज = 75 - (3 × 5) = 60 वर्षे -> पायरी २: 5 वर्षांपूर्वीचे भाग = 1 + 2 + 3 = 6 भाग = 60 -> 1 भाग = 10 -> पायरी ३: B चे 5 वर्षांपूर्वीचे वय = 2 × 10 = 20 -> पायरी ४: आजचे वय = 20 + 5 -> अंतिम उत्तर: २५ वर्षे."
              },
              {
                word: "वडिलांचे आजचे वय मुलाच्या वयाच्या तिप्पट आहे. 10 वर्षांनंतर ते दुप्पट होईल, तर मुलाचे आजचे वय किती?",
                reason: "पायरी १: आज = 3 : 1 (फरक 2); 10 वर्षांनी = 2 : 1 (फरक 1) -> पायरी २: खालच्याला 2 ने गुणा = 4 : 2 -> पायरी ३: उभा फरक +1 भाग = 10 वर्षे -> पायरी ४: मुलाचे आजचे वय (1 भाग) -> अंतिम उत्तर: १० वर्षे (वडील ३० वर्षे)."
              },
              {
                word: "पत्नी, पती व मुलाचे सरासरी वय 28 वर्षे आहे. जर मुलाचे वय 6 वर्षे असेल, तर पती-पत्नीचे सरासरी वय किती?",
                reason: "पायरी १: तिघांची एकूण बेरीज = 28 × 3 = 84 वर्षे -> पायरी २: पती-पत्नीची बेरीज = 84 - 6 = 78 वर्षे -> पायरी ३: दोघांची सरासरी = 78 / 2 -> अंतिम उत्तर: ३९ वर्षे."
              }
            ],
            traps: ["गुणोत्तर ज्या काळाचे असेल, बेरीजही नेहमी त्याच काळाची करून घ्या!"]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "भागीदारीतील 'नंतर आला' vs 'सोडून गेला'",
        leftTitle: "4 महिन्यांनंतर सामील झाला",
        rightTitle: "4 महिन्यांनी सोडून गेला",
        rows: [
          ["वर्षासाठी (12 महिने) मुदत", "12 - 4 = 8 महिने", "फक्त 4 महिने"],
          ["2 वर्षांसाठी (24 महिने) मुदत", "24 - 4 = 20 महिने", "फक्त 4 महिने"]
        ],
        takeaway: "पैसे व्यवसायात प्रत्यक्षात किती महिने होते तेच नेहमी गुणाकारात घ्या!"
      }
    ],
    quickCheck: [
      {
        q: "A ने 30,000 रु. व B ने 45,000 रु. गुंतवून व्यवसाय सुरू केला. वर्षाअखेरीस 15,000 रु. नफा झाला, तर A चा वाटा किती?",
        o: ["५००० रुपये", "६००० रुपये", "७५०० रुपये", "९००० रुपये"],
        a: 1,
        hint: "मुदत समान म्हणून भांडवल गुणोत्तर काढा: 30000 : 45000 = 2 : 3.",
        e: "एकूण 5 भाग = 15,000 -> 1 भाग = 3000 -> A चा वाटा (2 भाग) = ६००० रुपये.",
        explanation: "गुणोत्तर = 2 : 3 (एकूण 5 भाग = 15000 -> 1 भाग = 3000). A चा वाटा = 2 × 3000 = ६००० रुपये."
      },
      {
        q: "राम व लक्ष्मण यांच्या आजच्या वयांचे गुणोत्तर 4 : 5 आहे. 6 वर्षांनंतर ते 5 : 6 होईल, तर रामचे आजचे वय किती?",
        o: ["१८ वर्षे", "२४ वर्षे", "३० वर्षे", "३६ वर्षे"],
        a: 1,
        hint: "4:5 -> 5:6 मध्ये दोन्हीकडे +1 भाग वाढ = 6 वर्षे!",
        e: "1 भाग = 6 वर्षे -> रामचे आजचे वय (4 भाग) = 4 × 6 = २४ वर्षे.",
        explanation: "दोन्हीकडे उभा फरक +1 भाग = 6 वर्षे. म्हणून रामचे आजचे वय = 4 × 6 = २४ वर्षे."
      },
      {
        q: "वडील व मुलगा यांच्या आजच्या वयांची बेरीज 50 वर्षे आहे. 5 वर्षांनंतर त्यांच्या वयांची बेरीज किती असेल?",
        o: ["५५ वर्षे", "६० वर्षे", "६५ वर्षे", "७० वर्षे"],
        a: 1,
        hint: "दोन व्यक्ती आहेत — दोघांचे वय प्रत्येकी 5 वर्षांनी वाढेल!",
        e: "50 + (2 × 5) = 50 + 10 = ६० वर्षे.",
        explanation: "दोघांचे वय प्रत्येकी 5 वर्षांनी वाढेल -> 50 + 5 + 5 = ६० वर्षे."
      },
      {
        q: "वडिलांचे आजचे वय मुलाच्या वयाच्या चौपट आहे. 5 वर्षांनंतर ते तिप्पट होईल, तर मुलाचे आजचे वय किती?",
        o: ["८ वर्षे", "१० वर्षे", "१२ वर्षे", "१५ वर्षे"],
        a: 1,
        hint: "आज 4:1 (फरक 3), 5 वर्षांनी 3:1 (फरक 2) -> फरक समान करा: 8:2 आणि 9:3!",
        e: "8:2 -> 9:3 (+1 भाग = 5 वर्षे) -> मुलाचे आजचे वय (2 भाग) = 2 × 5 = १० वर्षे.",
        explanation: "फरक समान केल्यास आज 8:2 व 5 वर्षांनी 9:3 -> 1 भाग = 5 वर्षे -> मुलगा = 2×5 = १० वर्षे (वडील ४० वर्षे)."
      },
      {
        q: "अजयने 10,000 रु. गुंतवून धंदा सुरू केला. 6 महिन्यांनंतर विजय 20,000 रु. घेऊन सामील झाला. वर्षाअखेरीस नफ्याचे गुणोत्तर काय असेल?",
        o: ["१ : २", "२ : १", "१ : १", "३ : २"],
        a: 2,
        hint: "अजय = 10000 × 12; विजय = 20000 × (12 - 6 = 6 महिने).",
        e: "(10000 × 12) : (20000 × 6) = 120000 : 120000 = १ : १.",
        explanation: "अजय = 1 × 12 = 12; विजय = 2 × 6 = 12 -> गुणोत्तर = १ : १."
      },
      {
        q: "A व B यांच्या आजच्या वयांचे गुणोत्तर 5 : 3 असून त्यांच्या वयांतील फरक 12 वर्षे आहे, तर B चे आजचे वय किती?",
        o: ["१५ वर्षे", "१८ वर्षे", "२४ वर्षे", "३० वर्षे"],
        a: 1,
        hint: "गुणोत्तरातील फरक (5 - 3 = 2 भाग) = 12 वर्षे.",
        e: "2 भाग = 12 -> 1 भाग = 6 -> B चे वय (3 भाग) = 3 × 6 = १८ वर्षे.",
        explanation: "5 - 3 = 2 भाग = 12 वर्षे -> 1 भाग = 6 वर्षे -> B चे वय = 3 × 6 = १८ वर्षे."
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
