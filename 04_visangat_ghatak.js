/* ============================================================
   04_visangat_ghatak.js — पोलीस भरती | बुद्धिमत्ता | प्रकरण ४
   विसंगत घटक ओळखणे व समसंबंध (Odd Man Out & Analogy)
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

  /* WHITE-THEME PRIORITY FLOW ARROW SVG DIAGRAM */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 185" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<defs>'
    + '<marker id="arrB4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#2563EB"/></marker>'
    + '</defs>'
    + '<rect x="1" y="1" width="698" height="183" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="23" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">संख्या विसंगत घटक व समसंबंध — प्राधान्यक्रम अ‍ॅरो साखळी (Priority Order)</text>'
    + '<rect x="18" y="44" width="114" height="52" rx="9" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.6"/>'
    + '<text x="75" y="65" text-anchor="middle" fill="#DC2626" font-size="12" font-weight="700">१. मूळ संख्या</text>'
    + '<text x="75" y="83" text-anchor="middle" fill="#1E293B" font-size="10.5">(Prime First!)</text>'
    + '<line x1="132" y1="70" x2="152" y2="70" stroke="#2563EB" stroke-width="2" marker-end="url(#arrB4)"/>'
    + '<rect x="156" y="44" width="114" height="52" rx="9" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.6"/>'
    + '<text x="213" y="65" text-anchor="middle" fill="#2563EB" font-size="12" font-weight="700">२. वर्ग / घन</text>'
    + '<text x="213" y="83" text-anchor="middle" fill="#1E293B" font-size="10.5">(n², n³, n²±1)</text>'
    + '<line x1="270" y1="70" x2="290" y2="70" stroke="#2563EB" stroke-width="2" marker-end="url(#arrB4)"/>'
    + '<rect x="294" y="44" width="114" height="52" rx="9" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.6"/>'
    + '<text x="351" y="65" text-anchor="middle" fill="#0D9488" font-size="12" font-weight="700">३. विभाज्यता</text>'
    + '<text x="351" y="83" text-anchor="middle" fill="#1E293B" font-size="10.5">(पाढा / पट)</text>'
    + '<line x1="408" y1="70" x2="428" y2="70" stroke="#2563EB" stroke-width="2" marker-end="url(#arrB4)"/>'
    + '<rect x="432" y="44" width="114" height="52" rx="9" fill="#FFFBEB" stroke="#D97706" stroke-width="1.6"/>'
    + '<text x="489" y="65" text-anchor="middle" fill="#D97706" font-size="12" font-weight="700">४. अंक बेरीज</text>'
    + '<text x="489" y="83" text-anchor="middle" fill="#1E293B" font-size="10.5">(Digit Sum)</text>'
    + '<line x1="546" y1="70" x2="566" y2="70" stroke="#2563EB" stroke-width="2" marker-end="url(#arrB4)"/>'
    + '<rect x="570" y="44" width="112" height="52" rx="9" fill="#F5F3FF" stroke="#7C3AED" stroke-width="1.6"/>'
    + '<text x="626" y="65" text-anchor="middle" fill="#7C3AED" font-size="12" font-weight="700">५. सम / विषम</text>'
    + '<text x="626" y="83" text-anchor="middle" fill="#1E293B" font-size="10.5">(शेवटचा पर्याय!)</text>'
    + '<rect x="20" y="114" width="660" height="54" rx="10" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.5"/>'
    + '<text x="350" y="135" text-anchor="middle" fill="#0F172A" font-size="12.5" font-weight="700">समसंबंध (Analogy):  A : B :: C : ?  (पहिल्या जोडीत जे नाते, तेच दुसऱ्या जोडीत!)</text>'
    + '<text x="350" y="155" text-anchor="middle" fill="#475569" font-size="11.5">देश-राजधानी | राज्य-नृत्य | रोग-जीवनसत्त्व | प्राणी-निवास | यंत्र-मोजमाप | कवी-ग्रंथ</text>'
    + '</svg>';

  const DATA = {
    id: "04_visangat_ghatak",
    root: {
      title: "विसंगत घटक व समसंबंध (Odd Man Out & Analogy)",
      weight: "२–३ गुण फिक्स",
      core: "चार पर्यायांपैकी ३ पर्यायांचा एक ठोस गट बनतो आणि १ वेगळा पडतो — तोच विसंगत घटक! संख्यांसाठी 'मूळ -> वर्ग/घन -> विभाज्यता -> अंक बेरीज -> सम/विषम' हा प्राधान्यक्रम वापरा.",
      svgIcon: "book",
      diagramSvg: DIAGRAM_SVG
    },
    branches: [
      {
        id: "sankhya_visangat",
        title: "१. संख्या विसंगत घटक (५ कसोट्यांचा प्राधान्यक्रम)",
        color: "#DC2626",
        icon: "१२३",
        svgIcon: "layers",
        nodes: [
          {
            title: "प्राधान्यक्रम: मूळ -> वर्ग/घन -> पट -> अंक बेरीज -> सम/विषम",
            badge: "१००% IMP",
            summary: "संख्येचे वर्गीकरण करताना एकापेक्षा जास्त नियम लागू होऊ शकतात, पण परीक्षेत नेहमी मूळ संख्या व वर्ग/घन यांना सम-विषमपेक्षा जास्त प्राधान्य असते!",
            trick: "आधी मूळ संख्या बघा -> मग वर्ग/घन बघा -> मग एखाद्या पाढ्यातील संख्या (7, 9, 11 ची पट) बघा -> मग अंकांची बेरीज -> आणि काहीच नसेल तरच सम-विषम बघा!",
            smartHint: "64 ही अशी एकमेव लहान संख्या आहे जी वर्ग (8²) आणि घन (4³) दोन्ही आहे — यावर हमखास प्रश्न येतो!",
            weakSpotAlert: "पर्याय: 27, 64, 125, 144 -> विद्यार्थी 64 ला सम संख्या म्हणून वेगळे काढतात — चूक! 27(3³), 64(4³), 125(5³) हे घन आहेत, तर 144(12²) हा वर्ग आहे, म्हणून 144 वेगळे!",
            stepByStepExamples: [
              {
                word: "वेगळा घटक ओळखा: 29, 37, 43, 51",
                reason: "पायरी १ (मूळ संख्या कसोटी): 29, 37, 43 या मूळ संख्या आहेत; पण 51 = 17 × 3 (संयुक्त संख्या) -> अंतिम उत्तर: ५१."
              },
              {
                word: "वेगळा घटक ओळखा: 27, 64, 125, 144",
                reason: "पायरी १ (वर्ग/घन कसोटी): 27=3³, 64=4³, 125=5³ (तिन्ही पूर्ण घन), पण 144=12² (वर्ग आहे, घन नाही) -> अंतिम उत्तर: १४४."
              },
              {
                word: "वेगळा घटक ओळखा: 234, 345, 456, 568",
                reason: "पायरी १: अंकांचा क्रम पहा -> 2-3-4, 3-4-5, 4-5-6 हे क्रमवार आहेत; 5-6-8 क्रमवार नाही -> अंतिम उत्तर: ५६८."
              }
            ],
            traps: ["सम-विषम ही नेहमी शेवटची कसोटी ठेवा — आधी मूळ व वर्ग/घन तपासा!"]
          }
        ]
      },
      {
        id: "akshar_visangat",
        title: "२. अक्षर गट विसंगत घटक (स्वर, फरक व विरुद्ध जोडी)",
        color: "#2563EB",
        icon: "ABC",
        svgIcon: "branch",
        nodes: [
          {
            title: "अक्षर गटातील वेगळा पर्याय ओळखण्याची झटपट पद्धत",
            badge: "१००% PYQ",
            summary: "अक्षर गटात प्रामुख्याने (१) अक्षरांतील फरक (+2, +3), (२) स्वर-व्यंजन (A, E, I, O, U), किंवा (३) विरुद्ध जोडी (AZ, BY) या ३ नियमांवर प्रश्न येतात.",
            trick: "तीन अक्षरी गट (उदा. BDF, HJL, NPR, TVY) दिल्यास फक्त क्रमांक लिहा -> फरक (+2,+2) तपासा -> जिथे फरक बिघडला (+2,+3) तेच उत्तर!",
            smartHint: "चारपैकी ३ गटांत एकही स्वर (A, E, I, O, U) नसेल आणि एका गटात स्वर असेल, तर तोच वेगळा घटक!",
            weakSpotAlert: "अक्षर गटांत दोन्ही टोकांची अक्षरे विरुद्ध जोडी आहेत का (उदा. AZ, BY, CX, DV -> येथे D ची विरुद्ध W हवी, V चुकीची!) हे आधी तपासा.",
            stepByStepExamples: [
              {
                word: "वेगळा गट ओळखा: ACE, GIK, MOQ, SUV",
                reason: "पायरी १: फरक तपासा -> A(+2)C(+2)E, G(+2)I(+2)K, M(+2)O(+2)Q; पण S(+2)U(+1)V -> अंतिम उत्तर: SUV."
              },
              {
                word: "वेगळा घटक ओळखा: AZ, BY, CX, DW, EU",
                reason: "पायरी १: विरुद्ध जोड्या (बेरीज 27) -> A+Z=27, B+Y=27, C+X=27, D+W=27; पण E(5)+U(21)=26 (E चे विरुद्ध V हवे) -> अंतिम उत्तर: EU."
              }
            ],
            traps: ["स्वर (A, E, I, O, U) आणि विरुद्ध जोड्या (बेरीज 27) आवर्जून तपासा"]
          }
        ]
      },
      {
        id: "shabda_visangat",
        title: "३. शब्द विसंगत घटक (सामान्य ज्ञान आधारित)",
        color: "#0D9488",
        icon: "श",
        svgIcon: "compass",
        nodes: [
          {
            title: "महाराष्ट्र भूगोल, विज्ञान व सामान्य ज्ञानावर आधारित वर्गीकरण",
            badge: "GK + बुद्धिमत्ता",
            summary: "पोलीस भरतीत शब्द विसंगत घटकाचे प्रश्न महाराष्ट्रातील जिल्हे, नद्या, फळे, भाज्या, ग्रह, रोग व वाद्ये यांवर आधारित असतात.",
            trick: "कोणत्याही ३ शब्दांचा एक समान गुणधर्म (उदा. ३ मूळ भाज्या जमिनीखाली येतात आणि १ जमिनीवर येते) शोधा!",
            smartHint: "जमिनीखालील भाज्या (बटाटा, गाजर, मुळा, कांदा) vs जमिनीवरील (टोमॅटो, वांगे); तंतुवाद्ये (सतार, व्हायोलिन) vs चर्मवाद्ये (तबला, ढोलकी)!",
            weakSpotAlert: "जिल्ह्यांच्या प्रश्नात (उदा. पुणे, सातारा, सांगली, नाशिक) कोकण/पश्चिम महाराष्ट्र/मराठवाडा/विदर्भ असा प्रशासकीय विभाग तपासा!",
            stepByStepExamples: [
              {
                word: "वेगळा शब्द ओळखा: गाजर, मुळा, बटाटा, टोमॅटो",
                reason: "पायरी १: गाजर, मुळा, बटाटा हे तिन्ही जमिनीखाली वाढतात -> पायरी २: टोमॅटो जमिनीवर वेलीला/झाडाला येतो -> अंतिम उत्तर: टोमॅटो."
              },
              {
                word: "वेगळा शब्द ओळखा: गोदावरी, कृष्णा, भीमा, नर्मदा",
                reason: "पायरी १: गोदावरी, कृष्णा, भीमा या पूर्ववाहिनी (बंगालच्या उपसागराला मिळणाऱ्या) नद्या आहेत -> पायरी २: नर्मदा पश्चिमवाहिनी (अरबी समुद्र) आहे -> अंतिम उत्तर: नर्मदा."
              }
            ],
            traps: ["गट ठरवताना नेहमी ३ शब्दांचा मजबूत समान गुणधर्म शोधा"]
          }
        ]
      },
      {
        id: "samsambandh_analogy",
        title: "४. समसंबंध (Analogy — संख्या, अक्षर व शब्द)",
        color: "#D97706",
        icon: "::",
        svgIcon: "shield",
        nodes: [
          {
            title: "A : B :: C : ? (पहिल्या जोडीचे नाते दुसऱ्या जोडीला लावा)",
            badge: "१००% PYQ",
            summary: "पहिल्या दोन पदांमध्ये (A व B) जो नेमका संबंध आहे, अगदी तोच संबंध तिसऱ्या पदावरून चौथे पद (?) काढण्यासाठी लावायचा असतो.",
            trick: "संख्या समसंबंधात (उदा. 6 : 42 :: 8 : ?) आधी n² ± n (6²+6=42 -> 8²+8=72) किंवा n³ ± n तपासा!",
            smartHint: "शब्द समसंबंधात नात्याची दिशा (डावीकडून उजवीकडे) नीट पहा: 'डॉक्टर : रुग्णालय' (व्यक्ती : कार्यस्थळ) -> तर पुढेही 'शिक्षक : शाळा' असाच क्रम हवा!",
            weakSpotAlert: "5 : 30 :: 7 : ? मध्ये 5×6 = 30 म्हणून 7×6 = 42 पर्यायात नसेल, तर 5×(5+1)=30 -> 7×(7+1)=56 हे n(n+1) लॉजिक तपासा!",
            rows: [
              ["यंत्र : मोजमाप", "थर्मामीटर : तापमान | बॅरोमीटर : हवादाब | सिस्मोग्राफ : भूकंप"],
              ["रोग : जीवनसत्त्व", "रातांधळेपणा : अ | बेरीबेरी : ब | स्कर्वी : क | मुडदूस : ड"],
              ["अभ्यासशास्त्र", "पक्षी : ऑर्निथॉलॉजी | कीटक : एंटॉमॉलॉजी | भूकंप : सिस्मॉलॉजी"],
              ["राज्य : लोकनृत्य", "महाराष्ट्र : लावणी | गुजरात : गरबा | पंजाब : भांगडा | केरळ : कथकली"]
            ],
            stepByStepExamples: [
              {
                word: "7 : 56 :: 9 : ?",
                reason: "लॉजिक: n × (n + 1) -> 7 × 8 = 56 -> पायरी १: 9 × (9 + 1) = 9 × 10 -> अंतिम उत्तर: ९०."
              },
              {
                word: "थर्मामीटर : तापमान :: बॅरोमीटर : ?",
                reason: "लॉजिक: उपकरण आणि ते मोजत असलेली राशी -> बॅरोमीटरने हवेचा दाब मोजतात -> अंतिम उत्तर: हवेचा दाब (वायुदाब)."
              },
              {
                word: "4 : 64 :: 5 : ?",
                reason: "लॉजिक: पहिल्या संख्येचा घन (4³ = 64) -> पायरी १: 5³ = 125 -> अंतिम उत्तर: १२५."
              }
            ],
            traps: ["दोन्ही जोड्यांत संबंधाचा क्रम (डावीकडून उजवीकडे) सारखाच ठेवा"]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "संख्या समसंबंधातील २ सामान्य पॅटर्न",
        leftTitle: "स्थिर गुणाकार (× k)",
        rightTitle: "स्वतःवर अवलंबून (n² + n)",
        rows: [
          ["उदाहरण: 6 : 42 :: 8 : ?", "6 × 7 = 42 -> 8 × 7 = 56", "6 × (6+1) = 42 -> 8 × (8+1) = 72"]
        ],
        takeaway: "दोन्ही उत्तरे बरोबर असू शकतात — पर्यायांत जे उपलब्ध असेल ते निवडा; दोन्ही असल्यास n(n+1) ला प्राधान्य द्या!"
      }
    ],
    quickCheck: [
      {
        q: "विसंगत संख्या ओळखा: 16, 36, 49, 64, 81, 90",
        o: ["४९", "६४", "८१", "९०"],
        a: 3,
        hint: "बाकी सर्व संख्या पूर्ण वर्ग आहेत का ते तपासा.",
        e: "16(4²), 36(6²), 49(7²), 64(8²), 81(9²) या वर्ग संख्या आहेत; ९० ही वर्ग संख्या नाही.",
        explanation: "९० वगळता इतर सर्व पूर्ण वर्ग संख्या आहेत, म्हणून ९० विसंगत आहे."
      },
      {
        q: "वेगळा घटक ओळखा: 23, 37, 53, 63",
        o: ["२३", "३७", "५३", "६३"],
        a: 3,
        hint: "मूळ संख्या (Prime Numbers) तपासा.",
        e: "23, 37, 53 या मूळ संख्या आहेत; ६३ = ९ × ७ ही संयुक्त संख्या आहे.",
        explanation: "६३ ला ३, ७, ९ ने भाग जातो, बाकी तिन्ही मूळ संख्या आहेत."
      },
      {
        q: "समसंबंध पूर्ण करा: 8 : 64 :: 11 : ?",
        o: ["११०", "१२१", "१३२", "१४४"],
        a: 1,
        hint: "8 चा वर्ग = 64; आता 11 चा वर्ग करा.",
        e: "11² = १२१.",
        explanation: "8² = 64, त्याचप्रमाणे 11² = १२१."
      },
      {
        q: "समसंबंध ओळखा: महाराष्ट्र : लावणी :: गुजरात : ?",
        o: ["भांगडा", "कथकली", "गरबा", "बिहू"],
        a: 2,
        hint: "राज्य आणि त्याचे प्रसिद्ध लोकनृत्य हा संबंध आहे.",
        e: "गुजरातचे प्रसिद्ध लोकनृत्य 'गरबा' आहे.",
        explanation: "महाराष्ट्र - लावणी, त्याचप्रमाणे गुजरात - गरबा."
      },
      {
        q: "वेगळा अक्षरगट ओळखा: BDF, HJL, NPR, TVW",
        o: ["BDF", "HJL", "NPR", "TVW"],
        a: 3,
        hint: "प्रत्येक गटातील अक्षरांमधील फरक (+2, +2) तपासा.",
        e: "BDF(+2,+2), HJL(+2,+2), NPR(+2,+2); पण T(+2)V(+1)W -> TVW वेगळा आहे.",
        explanation: "TVW मध्ये V नंतर +1 ने W आले आहे (+2 ने X हवे होते)."
      },
      {
        q: "समसंबंध पूर्ण करा: स्कर्वी : क जीवनसत्त्व :: रातांधळेपणा : ?",
        o: ["अ जीवनसत्त्व", "ब जीवनसत्त्व", "ड जीवनसत्त्व", "ई जीवनसत्त्व"],
        a: 0,
        hint: "कोणत्या जीवनसत्त्वाच्या अभावामुळे रातांधळेपणा होतो?",
        e: "रातांधळेपणा हा 'अ' (Vitamin A) जीवनसत्त्वाच्या अभावामुळे होतो.",
        explanation: "क अभावी स्कर्वी, तर अ (Vitamin A) जीवनसत्त्वाच्या अभावी रातांधळेपणा होतो."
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
