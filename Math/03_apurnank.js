/* ============================================================
   03_apurnank.js — पोलीस भरती | गणित | प्रकरण ३
   अपूर्णांक व BODMAS (SVG Mind-Map Master Reference)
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
    + '<text x="350" y="24" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">अपूर्णांक तुलना व BODMAS (कंचेभागुबेव) क्रम</text>'
    + '<rect x="20" y="38" width="210" height="66" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.6"/>'
    + '<text x="125" y="58" text-anchor="middle" fill="#2563EB" font-size="12.5" font-weight="700">तिरकस गुणाकार तुलना</text>'
    + '<text x="125" y="77" text-anchor="middle" fill="#1E293B" font-size="11.5">3/5 vs 4/7 -> 3×7=21, 4×5=20</text>'
    + '<text x="125" y="94" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="700">21 > 20, म्हणून 3/5 मोठा!</text>'
    + '<rect x="245" y="38" width="210" height="66" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.6"/>'
    + '<text x="350" y="58" text-anchor="middle" fill="#0D9488" font-size="12.5" font-weight="700">आवर्ती दशांश (Bar Trick)</text>'
    + '<text x="350" y="77" text-anchor="middle" fill="#1E293B" font-size="11.5">0.333... = 3/9 | 0.2727... = 27/99</text>'
    + '<text x="350" y="94" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="700">जितक्या अंकांवर बार, तितके 9 छेदात!</text>'
    + '<rect x="470" y="38" width="210" height="66" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.6"/>'
    + '<text x="575" y="58" text-anchor="middle" fill="#D97706" font-size="12.5" font-weight="700">व्यस्त अपूर्णांक (भागाकार)</text>'
    + '<text x="575" y="77" text-anchor="middle" fill="#1E293B" font-size="11.5">(a/b) ÷ (c/d) = (a/b) × (d/c)</text>'
    + '<text x="575" y="94" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="700">भागाकाराचा गुणाकार व उलट!</text>'
    + '<rect x="20" y="118" width="660" height="56" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.6"/>'
    + '<text x="350" y="138" text-anchor="middle" fill="#DC2626" font-size="12.5" font-weight="700">कंचेभागुबेव (BODMAS) अचूक क्रम: डावीकडून उजवीकडे</text>'
    + '<text x="350" y="159" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="700">१. कंस ( ) -> २. चे (Of / ×) -> ३. भागाकार (÷) -> ४. गुणाकार (×) -> ५. बेरीज (+) -> ६. वजाबाकी (-)</text>'
    + '</svg>';

  const DATA = {
    id: "03_apurnank",
    root: {
      title: "अपूर्णांक व BODMAS नियम",
      weight: "२–३ गुण फिक्स",
      core: "व्यवहार अपूर्णांक, दशांश अपूर्णांक, आवर्ती दशांश, लहान-मोठेपणा ओळखण्याची ५ सेकंदांची ट्रिक आणि कंचेभागुबेव (BODMAS) पदावली यावर पोलीस भरतीत हमखास प्रश्न येतात.",
      svgIcon: "book",
      diagramSvg: DIAGRAM_SVG
    },
    branches: [
      {
        id: "vyavahar_apurnank",
        title: "१. व्यवहार अपूर्णांक व लहान-मोठेपणा ट्रिक",
        color: "#2563EB",
        icon: "व्य",
        svgIcon: "layers",
        nodes: [
          {
            title: "छेदाधिक, अंशाधिक, पूर्णांकयुक्त व तुलना ट्रिक",
            badge: "१००% IMP",
            summary: "अंश लहान व छेद मोठा = छेदाधिक अपूर्णांक (उदा. 3/5, किंमत < 1). अंश मोठा व छेद लहान = अंशाधिक अपूर्णांक (उदा. 7/4, किंमत > 1).",
            trick: "१) छेद समान: ज्याचा अंश मोठा तो मोठा. २) अंश समान: ज्याचा छेद लहान तो मोठा! ३) अंश व छेद यातील फरक समान (उदा. 3/4, 5/6, 7/8): ज्याचा अंश मोठा तोच सर्वात मोठा!",
            smartHint: "फरक वेगळा असल्यास फक्त 'तिरकस गुणाकार' (Cross Multiplication) करा — ज्या बाजूचा गुणाकार मोठा तो अपूर्णांक मोठा!",
            weakSpotAlert: "अंश समान असताना (उदा. 5/7 आणि 5/9) विद्यार्थी 5/9 मोठा टिक करतात — चूक! ५ रुपयांचे ७ तुकडे हे ९ तुकड्यांपेक्षा मोठे असतात, म्हणून लहान छेद असलेला 5/7 मोठा!",
            rows: [
              ["छेदाधिक (Proper)", "अंश < छेद (किंमत नेहमी १ पेक्षा कमी). उदा. 2/5, 7/9."],
              ["अंशाधिक (Improper)", "अंश > छेद (किंमत १ पेक्षा जास्त). उदा. 9/4, 11/5."],
              ["पूर्णांकयुक्त (Mixed)", "2(3/5) = (5×2 + 3)/5 = 13/5."],
              ["समान फरक ट्रिक", "5/6, 7/8, 9/10 (प्रत्येकात फरक 1) -> सर्वात मोठा 9/10, सर्वात लहान 5/6."]
            ],
            stepByStepExamples: [
              {
                word: "3/5, 5/7, 7/9 आणि 9/11 यांपैकी सर्वात मोठा अपूर्णांक कोणता?",
                reason: "दिलेली माहिती: प्रत्येकात अंश व छेदाचा फरक = 2 (समान) आणि सर्व छेदाधिक आहेत -> ट्रिक: समान फरक असल्यास मोठा अंश = मोठा अपूर्णांक -> अंतिम उत्तर: ९/११."
              },
              {
                word: "4/7 आणि 5/9 यांपैकी कोणता अपूर्णांक मोठा आहे?",
                reason: "ट्रिक: तिरकस गुणाकार -> पायरी १: 4 × 9 = 36 आणि 5 × 7 = 35 -> पायरी २: 36 > 35 -> अंतिम उत्तर: ४/७ मोठा आहे."
              },
              {
                word: "2/3 + 3/4 - 1/6 ची किंमत काढा.",
                reason: "पायरी १: छेद 3, 4, 6 चा लसावि = 12 -> पायरी २: (8 + 9 - 2) / 12 = 15 / 12 -> पायरी ३: ३ ने भाग द्या = 5/4 -> अंतिम उत्तर: ५/४ (किंवा १.२५)."
              }
            ],
            traps: ["अंश समान असेल तर लहान छेद असलेला अपूर्णांक सर्वात मोठा असतो"]
          }
        ]
      },
      {
        id: "dashansh_apurnank",
        title: "२. दशांश अपूर्णांक (बेरीज, गुणाकार व भागाकार)",
        color: "#0D9488",
        icon: "द",
        svgIcon: "branch",
        nodes: [
          {
            title: "दशांश स्थळांचा अचूक हिशेब (शून्य न चुकता)",
            badge: "फास्ट ट्रिक",
            summary: "बेरीज-वजाबाकी करताना दशांश चिन्हाखाली बरोबर दशांश चिन्ह घ्या. गुणाकारात एकूण दशांश स्थळांची बेरीज करा आणि भागाकारात वजाबाकी करा.",
            trick: "गुणाकार: (0.2 × 0.03) -> आधी 2×3=6 करा; एकूण स्थळे = 1+2 = 3 -> म्हणून 0.006! भागाकार: (0.048 ÷ 0.12) -> अंशात 3 स्थळे, छेदात 2 स्थळे -> फरक 3-2 = 1 -> 48÷12=4 -> 0.4!",
            smartHint: "दशांश भागाकारात अंश व छेदातील दशांश स्थळांची संख्या समान असेल तर दशांश चिन्हे थेट उडवून टाका! (उदा. 0.25 / 0.05 = 25 / 5 = 5).",
            weakSpotAlert: "0.02 × 0.03 = 0.06 असे अनेक विद्यार्थी लिहितात — चूक! एकूण दशांश स्थळे 2 + 2 = 4 होतात, म्हणून उत्तर 0.0006 येते!",
            stepByStepExamples: [
              {
                word: "0.4 × 0.05 × 0.002 = किती?",
                reason: "पायरी १: फक्त अंकांचा गुणाकार -> 4 × 5 × 2 = 40 -> पायरी २: एकूण दशांश स्थळे = 1 + 2 + 3 = 6 -> पायरी ३: 40 च्या डावीकडे 6 स्थळे मोजा = 0.000040 -> अंतिम उत्तर: ०.००००४."
              },
              {
                word: "(0.064 ÷ 0.08) ची किंमत काढा.",
                reason: "पायरी १: अंकांचा भागाकार -> 64 ÷ 8 = 8 -> पायरी २: दशांश स्थळ फरक = 3 - 2 = 1 -> पायरी ३: एक स्थळ डावीकडे दशांश द्या -> अंतिम उत्तर: ०.८."
              },
              {
                word: "4.5 + 0.45 + 0.045 = किती?",
                reason: "पायरी १: दशांश चिन्हाखाली दशांश चिन्ह मांडा -> 4.500 + 0.450 + 0.045 -> पायरी २: सरळ बेरीज -> अंतिम उत्तर: ४.९९५."
              }
            ],
            traps: ["गुणाकारात दशांश स्थळे मिळवा; भागाकारात अंशातून छेदाची स्थळे वजा करा"]
          }
        ]
      },
      {
        id: "avarti_dashansh",
        title: "३. आवर्ती दशांश अपूर्णांक (Recurring Decimals)",
        color: "#D97706",
        icon: "आ",
        svgIcon: "compass",
        nodes: [
          {
            title: "बार (Bar) असलेले अपूर्णांक ५ सेकंदांत सोडवा",
            badge: "सुपर ट्रिक",
            summary: "जेव्हा दशांश चिन्हानंतर एखादा अंक किंवा अंकांचा गट पुन्हा पुन्हा येतो (उदा. 0.333... = 0.3̄) तेव्हा त्याला आवर्ती दशांश म्हणतात.",
            trick: "१) शुद्ध आवर्ती: जितक्या अंकांवर बार तितके 9 छेदात (0.45̄ = 45/99 = 5/11). २) मिश्र आवर्ती (उदा. 0.27̄ फक्त 7 वर बार): (पूर्ण संख्या - बिनबार अंक) / (बारसाठी 9, बिनबारसाठी 0) = (27 - 2) / 90 = 25/90 = 5/18!",
            smartHint: "फक्त 9 आणि 0 चा नियम लक्षात ठेवा: बार असलेल्या प्रत्येक अंकासाठी '9' आणि दशांशानंतरच्या बिनबार प्रत्येक अंकासाठी '0' छेदात घ्या!",
            weakSpotAlert: "0.23̄ (फक्त 3 वर बार) चे रूपांतर विद्यार्थी 23/99 करतात — चूक! येथे फक्त 3 वर बार आहे, म्हणून (23 - 2) / 90 = 21/90 = 7/30!",
            stepByStepExamples: [
              {
                word: "0.666... चे व्यवहार अपूर्णांकात रूपांतर करा.",
                reason: "दिलेली माहिती: फक्त 6 वर बार (0.6̄) -> ट्रिक: एका अंकावर बार म्हणून छेदात एक 9 -> पायरी १: 6/9 -> पायरी २: ३ ने भाग द्या -> अंतिम उत्तर: २/३."
              },
              {
                word: "0.363636... चे संक्षिप्त रूप काढा.",
                reason: "दिलेली माहिती: 36 या २ अंकांवर बार -> पायरी १: 36 / 99 -> पायरी २: ९ ने भाग द्या -> अंतिम उत्तर: ४/११."
              },
              {
                word: "0.2444... (फक्त 4 वर बार) चे व्यवहार अपूर्णांकात रूपांतर करा.",
                reason: "सूत्र: (पूर्ण संख्या - बिनबार अंक) / (बारसाठी 9, बिनबारसाठी 0) -> पायरी १: (24 - 2) / 90 = 22 / 90 -> पायरी २: २ ने भाग द्या -> अंतिम उत्तर: ११/४५."
              }
            ],
            traps: ["बिनबार अंक अंशातून वजा करायला आणि छेदात 0 लावायला विसरू नका"]
          }
        ]
      },
      {
        id: "bodmas_kanche",
        title: "४. पदावली व BODMAS (कंचेभागुबेव) नियम",
        color: "#DC2626",
        icon: "प",
        svgIcon: "shield",
        nodes: [
          {
            title: "कंचेभागुबेव (VBODMAS) अचूक क्रम व रेघी कंस",
            badge: "१००% PYQ",
            summary: "एकाच गणितात कंस, चे, भागाकार, गुणाकार, बेरीज व वजाबाकी एकत्र आल्यास त्या एका ठरावीक क्रमानेच सोडवाव्या लागतात — त्याला कंचेभागुबेव (VBODMAS) म्हणतात.",
            trick: "आधी रेघी कंस (Vinculum) -> मग साधा कंस ( ) -> महिरपी { } -> चौकोनी [ ] -> चे (Of) -> भागाकार (÷) -> गुणाकार (×) -> बेरीज (+) -> वजाबाकी (-).",
            smartHint: "'चे' (Of) चा अर्थ गुणाकार असतो, पण तो नेहमी भागाकाराच्या (÷) आधी सोडवला जातो!",
            weakSpotAlert: "16 ÷ 4 × 2 चे उत्तर विद्यार्थी 16 ÷ 8 = 2 काढतात — चुकीचे! भागाकार आधी करा: (16 ÷ 4) × 2 = 4 × 2 = 8! पण 16 ÷ 4 चे 2 असेल तर आधी 'चे' करा: 16 ÷ 8 = 2!",
            stepByStepExamples: [
              {
                word: "24 ÷ 6 × 2 + 8 - 4 = किती?",
                reason: "पायरी १ (भागाकार): 24 ÷ 6 = 4 -> पायरी २ (गुणाकार): 4 × 2 = 8 -> पायरी ३ (बेरीज-वजाबाकी): 8 + 8 - 4 = 12 -> अंतिम उत्तर: १२."
              },
              {
                word: "36 ÷ 3 चे 4 + 5 × 2 = किती?",
                reason: "पायरी १ ('चे' आधी): 3 चे 4 = 12 -> पायरी २ (भागाकार): 36 ÷ 12 = 3 -> पायरी ३ (गुणाकार): 5 × 2 = 10 -> पायरी ४ (बेरीज): 3 + 10 -> अंतिम उत्तर: १३."
              },
              {
                word: "15 + [12 - {6 + (8 - 5)}] = किती?",
                reason: "पायरी १ (साधा कंस): 8 - 5 = 3 -> पायरी २ (महिरपी कंस): 6 + 3 = 9 -> पायरी ३ (चौकोनी कंस): 12 - 9 = 3 -> पायरी ४: 15 + 3 -> अंतिम उत्तर: १८."
              }
            ],
            traps: ["भागाकार व गुणाकार एकत्र असल्यास डावीकडून उजवीकडे आधी भागाकार करा"]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "भागाकार (÷) आणि 'चे' (Of) यांचा क्रम फरक",
        leftTitle: "गुणाकार चिन्ह (×) असल्यास",
        rightTitle: "'चे' (Of) शब्द असल्यास",
        rows: [
          ["उदाहरण", "20 ÷ 5 × 2", "20 ÷ 5 चे 2"],
          ["आधी काय?", "आधी भागाकार: (20 ÷ 5) = 4", "आधी 'चे': (5 × 2) = 10"],
          ["अंतिम उत्तर", "4 × 2 = 8", "20 ÷ 10 = 2"]
        ],
        takeaway: "'चे' (Of) ची ताकद भागाकारापेक्षा (÷) जास्त असते, म्हणून 'चे' नेहमी भागाकाराआधी सोडवा!"
      }
    ],
    quickCheck: [
      {
        q: "3/4, 5/6, 7/8 आणि 9/10 यांपैकी सर्वात लहान अपूर्णांक कोणता?",
        o: ["३/४", "५/६", "७/८", "९/१०"],
        a: 0,
        hint: "प्रत्येक अपूर्णांकात अंश व छेदातील फरक १ (समान) आहे.",
        e: "समान फरक असलेल्या छेदाधिक अपूर्णांकांत सर्वात लहान अंश असलेला 3/4 सर्वात लहान असतो.",
        explanation: "सर्व अपूर्णांकांत फरक 1 आहे, म्हणून लहान अंश असलेला 3/4 सर्वात लहान आणि 9/10 सर्वात मोठा."
      },
      {
        q: "0.04 × 0.005 ची अचूक किंमत किती?",
        o: ["०.२", "०.०२", "०.००२", "०.०००२"],
        a: 3,
        hint: "4 × 5 = 20 करा आणि एकूण दशांश स्थळे (2 + 3 = 5) मोजा.",
        e: "4 × 5 = 20; एकूण 5 दशांश स्थळे -> 0.00020 = ०.०००२.",
        explanation: "4 × 5 = 20. एकूण दशांश स्थळे = 2 + 3 = 5. म्हणून 0.00020 म्हणजेच ०.०००२."
      },
      {
        q: "0.454545... या आवर्ती दशांशाचे व्यवहार अपूर्णांकातील संक्षिप्त रूप कोणते?",
        o: ["४५/१००", "५/११", "९/२०", "४/९"],
        a: 1,
        hint: "दोन अंकांवर (45) बार आहे, म्हणून छेदात 99 घ्या.",
        e: "45 / 99 ला ९ ने भागल्यास ५/११ मिळते.",
        explanation: "0.45̄ = 45/99. अंश व छेदाला ९ ने भाग द्या -> ५/११."
      },
      {
        q: "30 ÷ 5 × 2 + 4 - 2 ची किंमत किती?",
        o: ["५", "१४", "१६", "१०"],
        a: 1,
        hint: "BODMAS प्रमाणे आधी भागाकार (30 ÷ 5), मग गुणाकार, मग बेरीज-वजाबाकी करा.",
        e: "(30 ÷ 5) × 2 + 4 - 2 = 6 × 2 + 4 - 2 = 12 + 4 - 2 = १४.",
        explanation: "पायरी १: 30÷5=6; पायरी २: 6×2=12; पायरी ३: 12+4-2 = १४."
      },
      {
        q: "0.1666... (फक्त 6 वर बार) चे व्यवहार अपूर्णांकात रूपांतर कोणते?",
        o: ["१६/९९", "१/६", "१६/९०", "२/१५"],
        a: 1,
        hint: "मिश्र आवर्ती सूत्र: (16 - 1) / 90.",
        e: "(16 - 1) / 90 = 15 / 90 = १/६.",
        explanation: "पायरी १: (16 - 1) / 90 = 15/90. पायरी २: १५ ने भाग द्या = १/६."
      },
      {
        q: "5/11, 5/7, 5/13, 5/9 यांपैकी सर्वात मोठा अपूर्णांक कोणता?",
        o: ["५/१३", "५/११", "५/९", "५/७"],
        a: 3,
        hint: "सर्वांचे अंश समान (5) आहेत — ज्याचा छेद सर्वात लहान तो मोठा!",
        e: "अंश समान असताना सर्वात लहान छेद असलेला ५/७ हा सर्वात मोठा अपूर्णांक असतो.",
        explanation: "अंश समान (5) असल्याने सर्वात लहान छेद असलेला ५/७ सर्वात मोठा आहे."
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
