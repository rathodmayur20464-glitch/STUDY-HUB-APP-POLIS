/* ============================================================
   03_sanketik_bhasha.js — पोलीस भरती | बुद्धिमत्ता | प्रकरण ३
   सांकेतिक भाषा व लिपी (Coding & Decoding — Arrow SVG Mind-Map)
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

  /* WHITE-THEME VERTICAL & CROSS MAPPING ARROW SVG DIAGRAM */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 198" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<defs>'
    + '<marker id="arrB3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#2563EB"/></marker>'
    + '<marker id="arrT3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#0D9488"/></marker>'
    + '<marker id="arrR3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#DC2626"/></marker>'
    + '</defs>'
    + '<rect x="1" y="1" width="698" height="196" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="23" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">सांकेतिक भाषा (Coding-Decoding) — ३ प्रमुख अ‍ॅरो पॅटर्न</text>'
    + '<rect x="18" y="36" width="212" height="146" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.5"/>'
    + '<text x="124" y="55" text-anchor="middle" fill="#2563EB" font-size="12" font-weight="700">१. सरळ शिफ्ट (+2)</text>'
    + '<rect x="44" y="66" width="32" height="26" rx="5" fill="#FFFFFF" stroke="#2563EB"/><text x="60" y="83" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="700">C</text>'
    + '<rect x="108" y="66" width="32" height="26" rx="5" fill="#FFFFFF" stroke="#2563EB"/><text x="124" y="83" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="700">A</text>'
    + '<rect x="172" y="66" width="32" height="26" rx="5" fill="#FFFFFF" stroke="#2563EB"/><text x="188" y="83" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="700">T</text>'
    + '<line x1="60" y1="92" x2="60" y2="124" stroke="#2563EB" stroke-width="1.8" marker-end="url(#arrB3)"/>'
    + '<line x1="124" y1="92" x2="124" y2="124" stroke="#2563EB" stroke-width="1.8" marker-end="url(#arrB3)"/>'
    + '<line x1="188" y1="92" x2="188" y2="124" stroke="#2563EB" stroke-width="1.8" marker-end="url(#arrB3)"/>'
    + '<rect x="44" y="130" width="32" height="26" rx="5" fill="#DBEAFE" stroke="#2563EB"/><text x="60" y="147" text-anchor="middle" fill="#1E3A8A" font-size="12" font-weight="700">E</text>'
    + '<rect x="108" y="130" width="32" height="26" rx="5" fill="#DBEAFE" stroke="#2563EB"/><text x="124" y="147" text-anchor="middle" fill="#1E3A8A" font-size="12" font-weight="700">C</text>'
    + '<rect x="172" y="130" width="32" height="26" rx="5" fill="#DBEAFE" stroke="#2563EB"/><text x="188" y="147" text-anchor="middle" fill="#1E3A8A" font-size="12" font-weight="700">V</text>'
    + '<text x="124" y="173" text-anchor="middle" fill="#475569" font-size="10.5">प्रत्येक अक्षराखाली कोडिंग लिहा</text>'
    + '<rect x="244" y="36" width="212" height="146" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5"/>'
    + '<text x="350" y="55" text-anchor="middle" fill="#0D9488" font-size="12" font-weight="700">२. क्रॉस / उलटा पॅटर्न</text>'
    + '<rect x="272" y="66" width="32" height="26" rx="5" fill="#FFFFFF" stroke="#0D9488"/><text x="288" y="83" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="700">R</text>'
    + '<rect x="334" y="66" width="32" height="26" rx="5" fill="#FFFFFF" stroke="#0D9488"/><text x="350" y="83" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="700">A</text>'
    + '<rect x="396" y="66" width="32" height="26" rx="5" fill="#FFFFFF" stroke="#0D9488"/><text x="412" y="83" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="700">M</text>'
    + '<line x1="292" y1="92" x2="404" y2="126" stroke="#0D9488" stroke-width="1.7" marker-end="url(#arrT3)"/>'
    + '<line x1="350" y1="92" x2="350" y2="124" stroke="#0D9488" stroke-width="1.7" marker-end="url(#arrT3)"/>'
    + '<line x1="408" y1="92" x2="296" y2="126" stroke="#DC2626" stroke-width="1.7" marker-end="url(#arrR3)"/>'
    + '<rect x="272" y="130" width="32" height="26" rx="5" fill="#CCFBF1" stroke="#0D9488"/><text x="288" y="147" text-anchor="middle" fill="#0F766E" font-size="12" font-weight="700">N</text>'
    + '<rect x="334" y="130" width="32" height="26" rx="5" fill="#CCFBF1" stroke="#0D9488"/><text x="350" y="147" text-anchor="middle" fill="#0F766E" font-size="12" font-weight="700">B</text>'
    + '<rect x="396" y="130" width="32" height="26" rx="5" fill="#CCFBF1" stroke="#0D9488"/><text x="412" y="147" text-anchor="middle" fill="#0F766E" font-size="12" font-weight="700">S</text>'
    + '<text x="350" y="173" text-anchor="middle" fill="#475569" font-size="10.5">उलट क्रम + 1 (M->N, A->B, R->S)</text>'
    + '<rect x="470" y="36" width="212" height="146" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.5"/>'
    + '<text x="576" y="55" text-anchor="middle" fill="#D97706" font-size="12" font-weight="700">३. संख्या व शब्द कोडिंग</text>'
    + '<text x="576" y="84" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="700">CAT = 3 + 1 + 20 = 24</text>'
    + '<text x="576" y="108" text-anchor="middle" fill="#1E293B" font-size="11.5">आकाशाला निळे म्हटले -></text>'
    + '<text x="576" y="128" text-anchor="middle" fill="#DC2626" font-size="11.5" font-weight="700">खरे उत्तर शोधा व त्याचा</text>'
    + '<text x="576" y="146" text-anchor="middle" fill="#DC2626" font-size="11.5" font-weight="700">फक्त पुढचा सांकेतिक शब्द घ्या!</text>'
    + '<text x="576" y="173" text-anchor="middle" fill="#475569" font-size="10.5">समान शब्द कट करून कोड काढा</text>'
    + '</svg>';

  const DATA = {
    id: "03_sanketik_bhasha",
    root: {
      title: "सांकेतिक भाषा व लिपी (Coding & Decoding)",
      weight: "२–३ गुण फिक्स",
      core: "दिलेल्या शब्दाच्या बरोबर खाली त्याचा कोड लिहिला की ९०% पॅटर्न (सरळ, उलटा, क्रॉस किंवा विरुद्ध जोडी) ५ सेकंदांत डोळ्यांसमोर दिसतो!",
      svgIcon: "book",
      diagramSvg: DIAGRAM_SVG
    },
    branches: [
      {
        id: "akshar_coding",
        title: "१. अक्षर कोडिंग (सरळ, उलटा व क्रॉस पॅटर्न)",
        color: "#2563EB",
        icon: "A->C",
        svgIcon: "layers",
        nodes: [
          {
            title: "शिफ्ट कोडिंग (+1, +2, -1) आणि क्रॉस/विरुद्ध जोडी कोडिंग",
            badge: "१००% IMP",
            summary: "मूळ शब्दातील अक्षरे ठरावीक क्रमांकाने पुढे किंवा मागे सरकवलेली असतात किंवा २-२ अक्षरांच्या क्रॉस जोड्या केलेल्या असतात.",
            trick: "कोड शोधताना पहिले अक्षर आणि शेवटचे अक्षर आधी तपासा — बहुतेक वेळा फक्त पहिल्या व शेवटच्या अक्षरावरूनच योग्य पर्याय मिळतो!",
            smartHint: "जर कोडमध्ये तीच अक्षरे असतील फक्त जागा बदलल्या असतील (उदा. POLICE -> ECILOP किंवा OPLIEC), तर तो 'स्थान अदलाबदल (Position Swap)' प्रकार आहे!",
            weakSpotAlert: "कोडवरून मूळ शब्द विचारला आहे ('Decode') की मूळ शब्दावरून कोड विचारला आहे ('Code') हे नीट वाचा! Decode करताना +2 चे उलट -2 करावे लागते!",
            stepByStepExamples: [
              {
                word: "एका सांकेतिक भाषेत POLICE ला QPMJDF लिहिले, तर GUARD ला कसे लिहाल?",
                reason: "पायरी १: P->Q (+1), O->P (+1), L->M (+1), I->J (+1), C->D (+1), E->F (+1) -> लॉजिक: प्रत्येक अक्षरात +1 -> पायरी २: G+1=H, U+1=V, A+1=B, R+1=S, D+1=E -> अंतिम उत्तर: HVBSE."
              },
              {
                word: "जर KING = PRMT असेल, तर ROAD = किती?",
                reason: "पायरी १: K(11)+P(16)=27, I(9)+R(18)=27, N(14)+M(13)=27, G(7)+T(20)=27 -> लॉजिक: प्रत्येक अक्षराची विरुद्ध जोडी (27 - क्रमांक) -> पायरी २: R->I, O->L, A->Z, D->W -> अंतिम उत्तर: ILZW."
              },
              {
                word: "जर MOTHER = OMHTRE असेल, तर FATHER = किती?",
                reason: "पायरी १: तीच अक्षरे २-२ च्या गटात अदलाबदल -> MO->OM, TH->HT, ER->RE -> पायरी २: FA->AF, TH->HT, ER->RE -> अंतिम उत्तर: AFHTRE."
              }
            ],
            traps: ["Code देताना +2 असेल तर Decode करताना -2 करा"]
          }
        ]
      },
      {
        id: "sankhya_coding",
        title: "२. संख्या कोडिंग (Number Coding)",
        color: "#0D9488",
        icon: "123",
        svgIcon: "branch",
        nodes: [
          {
            title: "अक्षर क्रमांकाची बेरीज, दुप्पट व उलट क्रमांक बेरीज",
            badge: "१००% PYQ",
            summary: "शब्दासाठी एकच संख्या दिली असेल तर ती बहुधा अक्षरांच्या क्रमांकाची बेरीज, बेरजेची दुप्पट किंवा उलट क्रमांकाची बेरीज असते.",
            trick: "१) थेट बेरीज (CAT = 3+1+20 = 24). २) बेरीज × 2 (CAT = 48). ३) उलट क्रमांक बेरीज (27 - क्रमांक). ४) डायरेक्ट कॉपी कोडिंग (दोन शब्दांचे अंक देऊन तिसऱ्या शब्दाचे अंक विचारणे)!",
            smartHint: "जेव्हा विचारलेल्या शब्दातील सर्व अक्षरे आधी दिलेल्या दोन शब्दांतच असतात (उदा. GIVE व BAT वरून GATE), तेव्हा फक्त त्या अक्षरांचे अंक थेट कॉपी करा!",
            weakSpotAlert: "CAT = 24 आणि DOG = 26 दिले असेल तर लगेच बेरीज तपासा (D4+O15+G7 = 26)! पण जर CAT = 72 दिले तर 24 × 3 (अक्षरांच्या संख्येने गुणले) हे लॉजिक तपासा!",
            stepByStepExamples: [
              {
                word: "जर A = 1, CAT = 24 असेल, तर POLICE = किती?",
                reason: "पायरी १: C(3)+A(1)+T(20) = 24 (सरळ बेरीज) -> पायरी २: P(16)+O(15)+L(12)+I(9)+C(3)+E(5) = 60 -> अंतिम उत्तर: ६०."
              },
              {
                word: "जर PEN = 35 आणि BOOK = 43 असेल, तर EXAM = किती?",
                reason: "पायरी १: P(16)+E(5)+N(14) = 35; B(2)+O(15)+O(15)+K(11) = 43 -> पायरी २: E(5)+X(24)+A(1)+M(13) = 43 -> अंतिम उत्तर: ४३."
              },
              {
                word: "जर CHAIR = 53269 आणि EAR = 729 असेल, तर HEAR = किती?",
                reason: "ट्रिक: डायरेक्ट कॉपी कोडिंग (HEAR मधील सर्व अक्षरे CHAIR व EAR मध्ये आहेत) -> पायरी १: H=3, E=7, A=2, R=9 -> अंतिम उत्तर: ३७२९."
              }
            ],
            traps: ["डायरेक्ट कॉपी कोडिंगमध्ये बेरीज करत बसू नका — थेट अंक उचला!"]
          }
        ]
      },
      {
        id: "shabda_badal",
        title: "३. शब्द-बदल कोडिंग (Substitution Coding)",
        color: "#D97706",
        icon: "श",
        svgIcon: "compass",
        nodes: [
          {
            title: "'पाण्याला हवा, हवेला आग म्हटले तर...' ट्रिक",
            badge: "३ सेकंद ट्रिक",
            summary: "या प्रश्नात संपूर्ण परिच्छेद वाचत बसू नका! थेट शेवटचा प्रश्न वाचा, त्याचे खरे वास्तव उत्तर शोधा आणि त्या शब्दासाठी काय म्हटले आहे ते उत्तर घ्या.",
            trick: "'म्हटले' (is called) असेल तर नेहमी एक पाऊल पुढे जा! उदा. 'निळ्याला हिरवा म्हटले' -> आकाशाचा रंग निळा -> निळ्याला काय म्हटले = हिरवा!",
            smartHint: "'म्हणजे' (means) शब्द असेल तर एक पाऊल मागे या! पोलीस भरतीत ९९% वेळा 'म्हटले' च असते, म्हणून फक्त १ पाऊल पुढे जा!",
            weakSpotAlert: "विद्यार्थी दोन पावले पुढे जातात (निळ्याला हिरवा, हिरव्याला पिवळा म्हटले -> पिवळा टिक करतात) — चूक! फक्त एकच पाऊल पुढे (निळा -> हिरवा) थांबा!",
            stepByStepExamples: [
              {
                word: "जर काळ्याला पांढरा, पांढऱ्याला लाल, लालला पिवळा व पिवळ्याला हिरवा म्हटले, तर रक्ताचा रंग कोणता?",
                reason: "पायरी १: शेवटचा प्रश्न = रक्ताचा रंग -> खरे उत्तर = 'लाल' -> पायरी २: 'लाल' ला काय म्हटले आहे? 'पिवळा' -> अंतिम उत्तर: पिवळा."
              },
              {
                word: "जर पेनाला वही, वहीला दप्तर, दप्तराला शाळा म्हटले, तर आपण कशाने लिहितो?",
                reason: "पायरी १: खरे उत्तर = 'पेन' -> पायरी २: पेनाला काय म्हटले आहे? 'वही' -> अंतिम उत्तर: वही."
              }
            ],
            traps: ["फक्त एकच पाऊल पुढे जा — साखळीच्या शेवटपर्यंत जाऊ नका!"]
          }
        ]
      },
      {
        id: "chinese_coding",
        title: "४. वाक्य कोडिंग (Common Word Elimination)",
        color: "#7C3AED",
        icon: "वा",
        svgIcon: "shield",
        nodes: [
          {
            title: "दोन वाक्यांतील सामाईक शब्द व सामाईक कोड कापणे",
            badge: "१००% PYQ",
            summary: "उदा. '256 = You are good' आणि '637 = We are bad' अशी वाक्ये दिलेली असतात. यात क्रम सारखा नसतो — फक्त सामाईक (Common) शब्द व अंक शोधायचे असतात!",
            trick: "ज्या शब्दाचा कोड विचारला आहे, तो शब्द कोणत्या दोन वाक्यांत सामाईक आहे पहा -> त्या दोन्ही वाक्यांत जो एकच अंक/कोड सामाईक असेल तेच उत्तर!",
            smartHint: "पहिल्या शब्दाचा कोड पहिलाच अंक असतो असे कधीही समजू नका! नेहमी कॉमन काढूनच खात्री करा.",
            weakSpotAlert: "अनेक विद्यार्थी '256 = You are good' मध्ये 'good = 6' असे स्थानावरून ठरवतात — महाचूक! कोडचा क्रम उलटसुलट असतो!",
            stepByStepExamples: [
              {
                word: "'481 = Sky is blue', '246 = Sea is deep', '698 = Sea looks blue' तर 'blue' चा कोड कोणता?",
                reason: "पायरी १: 'blue' हा शब्द वाक्य १ (481) व वाक्य ३ (698) मध्ये सामाईक आहे -> पायरी २: 481 आणि 698 मध्ये सामाईक अंक = 8 -> अंतिम उत्तर: ८."
              },
              {
                word: "'pit na som = bring me water', 'na jo tod = water is life' तर 'water' चा कोड कोणता?",
                reason: "पायरी १: दोन्ही वाक्यांत सामाईक शब्द = 'water' -> पायरी २: दोन्ही कोडमध्ये सामाईक शब्द = 'na' -> अंतिम उत्तर: na."
              }
            ],
            traps: ["वाक्य कोडिंगमध्ये स्थानावरून कोड ठरवू नका — नेहमी कॉमन काढा"]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "डायरेक्ट कॉपी कोडिंग vs वाक्य (चायनीज) कोडिंग",
        leftTitle: "डायरेक्ट कॉपी (CHAIR = 53269)",
        rightTitle: "वाक्य कोडिंग (481 = Sky is blue)",
        rows: [
          ["क्रम लागू होतो का?", "होय! C=5, H=3, A=2 क्रमानेच", "नाही! क्रम उलटसुलट असतो"],
          ["कसे सोडवायचे?", "अक्षराखालील अंक थेट कॉपी करा", "दोन वाक्यांत सामाईक (Common) काढा"]
        ],
        takeaway: "एका शब्दाचे अक्षर-अंक असतील तर थेट कॉपी; पूर्ण वाक्यांचे कोड असतील तर नेहमी कॉमन काढा!"
      }
    ],
    quickCheck: [
      {
        q: "एका सांकेतिक भाषेत BOOK ला CPPL लिहिले, तर PEN ला कसे लिहाल?",
        o: ["QFO", "QDO", "RFO", "QFM"],
        a: 0,
        hint: "B->C, O->P, K->L म्हणजे प्रत्येक अक्षरात +1 केले आहे.",
        e: "P+1=Q, E+1=F, N+1=O -> QFO.",
        explanation: "प्रत्येक अक्षर +1 पुढे सरकवले आहे -> P->Q, E->F, N->O = QFO."
      },
      {
        q: "जर D = 4 आणि BAD = 7 असेल, तर ANT = किती?",
        o: ["३२", "३५", "३६", "३८"],
        a: 1,
        hint: "अक्षरांच्या क्रमांकाची बेरीज करा: B(2)+A(1)+D(4) = 7.",
        e: "A(1) + N(14) + T(20) = ३५.",
        explanation: "सरळ क्रमांक बेरीज: A=1, N=14, T=20 -> 1 + 14 + 20 = ३५."
      },
      {
        q: "जर निळ्याला हिरवा, हिरव्याला पांढरा, पांढऱ्याला काळा व काळ्याला पिवळा म्हटले, तर दुधाचा रंग कोणता?",
        o: ["पांढरा", "काळा", "पिवळा", "हिरवा"],
        a: 1,
        hint: "दुधाचा खरा रंग = पांढरा -> आता पांढऱ्याला काय म्हटले आहे ते पहा (फक्त १ पाऊल पुढे!).",
        e: "दुधाचा खरा रंग 'पांढरा' असून पांढऱ्याला 'काळा' म्हटले आहे -> काळा.",
        explanation: "खरे उत्तर = पांढरा; पांढऱ्याला 'काळा' म्हटले असल्याने उत्तर काळा."
      },
      {
        q: "जर '123 = hot filtered coffee' आणि '356 = very hot day' असेल, तर 'hot' साठी कोणता अंक आहे?",
        o: ["१", "२", "३", "५"],
        a: 2,
        hint: "दोन्ही वाक्यांत सामाईक शब्द 'hot' आणि सामाईक अंक कोणता ते पहा.",
        e: "123 आणि 356 मध्ये सामाईक अंक 3 आहे, म्हणून hot = ३.",
        explanation: "दोन्ही वाक्यांत 'hot' शब्द व '3' अंक सामाईक आहे -> उत्तर ३."
      },
      {
        q: "एका सांकेतिक भाषेत HAND = SZMW लिहिले, तर MILK = किती?",
        o: ["NROP", "MROP", "NROQ", "NSOP"],
        a: 0,
        hint: "H(8)+S(19)=27, A(1)+Z(26)=27 -> प्रत्येक अक्षराची विरुद्ध जोडी घेतली आहे!",
        e: "M->N, I->R, L->O, K->P -> NROP.",
        explanation: "विरुद्ध जोड्या (बेरीज 27): M=N, I=R, L=O, K=P -> NROP."
      },
      {
        q: "जर APPLE = 12234 आणि TEA = 541 असेल, तर PLATE = किती?",
        o: ["२३१५४", "२३५१४", "३२१५४", "२१३५४"],
        a: 0,
        hint: "डायरेक्ट कॉपी कोडिंग: P=2, L=3, A=1, T=5, E=4.",
        e: "P(2) L(3) A(1) T(5) E(4) -> २३१५४.",
        explanation: "दिलेल्या शब्दांतून थेट अंक घेतल्यास P=2, L=3, A=1, T=5, E=4 = २३१५४."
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
