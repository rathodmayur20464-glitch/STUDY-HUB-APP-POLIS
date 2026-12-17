/* ============================================================
   02_akshar_malika.js — पोलीस भरती | बुद्धिमत्ता | प्रकरण २
   अक्षर मालिका व लयबद्ध मांडणी (Alphabet & Letter Series)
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

  /* WHITE-THEME EJOTY RULER & OPPOSITE PAIRS SVG DIAGRAM */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 205" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<defs>'
    + '<marker id="arrB2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#2563EB"/></marker>'
    + '<marker id="arrV2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#7C3AED"/></marker>'
    + '</defs>'
    + '<rect x="1" y="1" width="698" height="203" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="22" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">EJOTY व्हिज्युअल रुलर (5-10-15-20-25) आणि विरुद्ध जोड्या (बेरीज = 27)</text>'
    + '<line x1="50" y1="62" x2="650" y2="62" stroke="#2563EB" stroke-width="2.5" marker-end="url(#arrB2)"/>'
    + '<rect x="65" y="42" width="84" height="40" rx="8" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.6"/>'
    + '<text x="107" y="60" text-anchor="middle" fill="#2563EB" font-size="14" font-weight="700">E = 5</text>'
    + '<text x="107" y="75" text-anchor="middle" fill="#475569" font-size="10">A1..D4</text>'
    + '<rect x="190" y="42" width="84" height="40" rx="8" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.6"/>'
    + '<text x="232" y="60" text-anchor="middle" fill="#0D9488" font-size="14" font-weight="700">J = 10</text>'
    + '<text x="232" y="75" text-anchor="middle" fill="#475569" font-size="10">F6..I9</text>'
    + '<rect x="315" y="42" width="84" height="40" rx="8" fill="#FFFBEB" stroke="#D97706" stroke-width="1.6"/>'
    + '<text x="357" y="60" text-anchor="middle" fill="#D97706" font-size="14" font-weight="700">O = 15</text>'
    + '<text x="357" y="75" text-anchor="middle" fill="#475569" font-size="10">K11..N14</text>'
    + '<rect x="440" y="42" width="84" height="40" rx="8" fill="#F5F3FF" stroke="#7C3AED" stroke-width="1.6"/>'
    + '<text x="482" y="60" text-anchor="middle" fill="#7C3AED" font-size="14" font-weight="700">T = 20</text>'
    + '<text x="482" y="75" text-anchor="middle" fill="#475569" font-size="10">P16..S19</text>'
    + '<rect x="565" y="42" width="84" height="40" rx="8" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.6"/>'
    + '<text x="607" y="60" text-anchor="middle" fill="#DC2626" font-size="14" font-weight="700">Y = 25</text>'
    + '<text x="607" y="75" text-anchor="middle" fill="#475569" font-size="10">U21..Z26</text>'
    + '<rect x="20" y="96" width="322" height="94" rx="10" fill="#F5F3FF" stroke="#7C3AED" stroke-width="1.5"/>'
    + '<text x="181" y="114" text-anchor="middle" fill="#7C3AED" font-size="12" font-weight="700">विरुद्ध अक्षर जोड्या (Opposite = 27 - क्रमांक)</text>'
    + '<text x="181" y="135" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="700">A-Z | B-Y | C-X | D-W | E-V | F-U | G-T</text>'
    + '<text x="181" y="155" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="700">H-S | I-R | J-Q | K-P | L-O | M-N</text>'
    + '<text x="181" y="177" text-anchor="middle" fill="#475569" font-size="10.5">कोणत्याही विरुद्ध जोडीच्या क्रमांकाची बेरीज = 27!</text>'
    + '<rect x="358" y="96" width="322" height="94" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5"/>'
    + '<text x="519" y="114" text-anchor="middle" fill="#0D9488" font-size="12" font-weight="700">लयबद्ध मांडणी (Rhythmic Grouping) ट्रिक</text>'
    + '<text x="519" y="136" text-anchor="middle" fill="#0F172A" font-size="11.5">१) एकूण अक्षरे + रिकाम्या जागा मोजा (12, 15, 16, 18)</text>'
    + '<text x="519" y="156" text-anchor="middle" fill="#1E293B" font-size="11.5">२) समान गट पाडा: 12 = 3×4 | 15 = 3×5 | 16 = 4×4</text>'
    + '<text x="519" y="177" text-anchor="middle" fill="#0F766E" font-size="11" font-weight="700">उदा. ab_a / ab_a / ab_a -> गट पूर्ण करा!</text>'
    + '</svg>';

  const DATA = {
    id: "02_akshar_malika",
    root: {
      title: "अक्षर मालिका व लयबद्ध मांडणी",
      weight: "२–३ गुण फिक्स",
      core: "A=1 ते Z=26 क्रमांक (EJOTY ट्रिक), १३ विरुद्ध अक्षर जोड्या (बेरीज = 27) आणि लयबद्ध अक्षर गट पाडणे शिकल्यास प्रत्येक प्रश्न ५ सेकंदांत सुटतो!",
      svgIcon: "book",
      diagramSvg: DIAGRAM_SVG
    },
    branches: [
      {
        id: "ejoty_positions",
        title: "१. A ते Z क्रमांक (EJOTY व ५-५ गट ट्रिक)",
        color: "#2563EB",
        icon: "A-Z",
        svgIcon: "layers",
        nodes: [
          {
            title: "इंग्रजी वर्णमाला ५-५ गट व उलटा क्रमांक सूत्र",
            badge: "१००% IMP",
            summary: "परीक्षेत कच्च्या कागदावर ५-५ अक्षरांचे ५ गट (A-E, F-J, K-O, P-T, U-Y आणि शेवटी Z) लिहून ठेवल्यास ५ प्रकरणे झटपट सुटतात.",
            trick: "EJOTY = 5, 10, 15, 20, 25! उजवीकडून (Z कडून) क्रमांक = 27 - डावीकडील क्रमांक!",
            smartHint: "एकूण २६ अक्षरे आहेत: डावीकडून 13 वे = M, उजवीकडून 13 वे = N (दोन्ही अगदी मध्यभागी आहेत!).",
            weakSpotAlert: "विद्यार्थी उजवीकडून क्रमांक काढताना 26 मधून वजा करतात — चूक! नेहमी 27 मधून वजा करा! (उदा. उजवीकडून 5 वे अक्षर = 27 - 5 = 22 = V).",
            rows: [
              ["गट १ (1–5)", "A(1), B(2), C(3), D(4), E(5)"],
              ["गट २ (6–10)", "F(6), G(7), H(8), I(9), J(10)"],
              ["गट ३ (11–15)", "K(11), L(12), M(13), N(14), O(15)"],
              ["गट ४ (16–20)", "P(16), Q(17), R(18), S(19), T(20)"],
              ["गट ५ (21–26)", "U(21), V(22), W(23), X(24), Y(25), Z(26)"]
            ],
            stepByStepExamples: [
              {
                word: "इंग्रजी वर्णमालेत डावीकडून 10 व्या अक्षराच्या उजवीकडे 6 वे अक्षर कोणते?",
                reason: "ट्रिक: डावी + उजवी (वेगळ्या दिशा = बेरीज) -> पायरी १: 10 + 6 = 16 -> पायरी २: डावीकडून 16 वे अक्षर (O=15 च्या पुढचे) = P -> अंतिम उत्तर: P."
              },
              {
                word: "उजवीकडून 8 व्या अक्षराच्या डावीकडे 4 थे अक्षर कोणते?",
                reason: "पायरी १: उजवी + डावी (वेगळ्या दिशा = बेरीज) = 8 + 4 = उजवीकडून 12 वे -> पायरी २: डावीकडील क्रमांक = 27 - 12 = 15 -> 15 वे अक्षर = O -> अंतिम उत्तर: O."
              },
              {
                word: "डावीकडून 18 व्या अक्षराच्या डावीकडे 5 वे अक्षर कोणते?",
                reason: "ट्रिक: डावी + डावी (समान दिशा = वजाबाकी) -> पायरी १: 18 - 5 = 13 -> पायरी २: डावीकडून 13 वे अक्षर = M -> अंतिम उत्तर: M."
              }
            ],
            traps: ["समान दिशा (डावी-डावी / उजवी-उजवी) = वजाबाकी | विरुद्ध दिशा (डावी-उजवी) = बेरीज"]
          }
        ]
      },
      {
        id: "viruddha_jodya",
        title: "२. १३ विरुद्ध अक्षर जोड्या व अक्षर मालिका",
        color: "#0D9488",
        icon: "A-Z",
        svgIcon: "branch",
        nodes: [
          {
            title: "१३ विरुद्ध जोड्या पाठ करण्याचे मराठी कीवर्ड्स",
            badge: "मेमरी ट्रिक",
            summary: "A ते M वर आणि N ते Z उलट्या क्रमाने खाली लिहिल्यास १३ विरुद्ध अक्षर जोड्या तयार होतात.",
            trick: "AZ (आझाद), BY (बाय), CX (सिक्स), DW (दूधवाला), EV (इव्हिनिंग), FU (फुल), GT (जीटी रोड), HS (हायस्कूल), IR (इंडियन रेल्वे), JQ (जंगल क्वीन), KP (काळापाणी), LO (लव्ह), MN (मन)!",
            smartHint: "३-३ अक्षरांच्या गट मालिकेत (उदा. ACE, BDF, CEG, ?) फक्त पहिले अक्षर पहा (A->B->C->D) — निम्मे पर्याय १ सेकंदात कट होतात!",
            weakSpotAlert: "Z नंतर पुन्हा A पासून सायकल सुरू होते (Z + 2 = B)! तसेच A च्या मागे Z येतो (A - 2 = Y)!",
            stepByStepExamples: [
              {
                word: "AZ, BY, CX, DW, ?",
                reason: "पायरी १: पहिल्या अक्षरात +1 (A->B->C->D->E) आणि दुसरे अक्षर त्याचे विरुद्ध (27 - 5 = 22 = V) -> अंतिम उत्तर: EV."
              },
              {
                word: "BDF, CFI, DHL, ?",
                reason: "पायरी १: पहिले अक्षर (+1): B->C->D->E -> पायरी २: दुसरे अक्षर (+2): D(4)->F(6)->H(8)->J(10) -> पायरी ३: तिसरे अक्षर (+3): F(6)->I(9)->L(12)->O(15) -> अंतिम उत्तर: EJO."
              },
              {
                word: "Z, X, U, Q, L, ?",
                reason: "पायरी १: क्रमांक लिहा: 26, 24, 21, 17, 12 -> पायरी २: फरक काढा: -2, -3, -4, -5 -> पुढचा फरक = -6 -> पायरी ३: 12 - 6 = 6 (F) -> अंतिम उत्तर: F."
              }
            ],
            traps: ["Z नंतर पुन्हा A(27), B(28), C(29) असे चक्र सुरू राहते"]
          }
        ]
      },
      {
        id: "layabaddha_mandani",
        title: "३. लयबद्ध अक्षर मांडणी (Continuous Pattern Series)",
        color: "#D97706",
        icon: "गट",
        svgIcon: "compass",
        nodes: [
          {
            title: "रिकाम्या जागा भरण्याची ३-पायरी गट पद्धत",
            badge: "१००% PYQ",
            summary: "उदा. a_ba_b_ab_ab अशी सलग अक्षर मालिका दिलेली असते. यात एक ठरावीक अक्षरगट पुन्हा-पुन्हा येत असतो.",
            trick: "पायरी १: अक्षरे + रिकाम्या जागा एकूण मोजा. पायरी २: समान गट पाडा (12 -> 3×4 किंवा 4×3; 15 -> 3×5; 16 -> 4×4; 18 -> 3×6). पायरी ३: प्रत्येक गटातील सारखी स्थाने पाहून रिकाम्या जागा भरा!",
            smartHint: "जर एकूण संख्या 13, 17, 19 अशी मूळ संख्या असेल, तर शेवटचे १ अक्षर बाजूला ठेवून 12, 16, 18 चे समान गट पाडा!",
            weakSpotAlert: "रिकाम्या जागा भरल्यावर फक्त शेवटचा गट पाहू नका — संपूर्ण मालिका वाचून पहा की लय (उदा. abc/abc/abc किंवा aab/abb/aab) बरोबर जुळते का!",
            stepByStepExamples: [
              {
                word: "ab_a_ba_ab_a (एकूण 12 जागा)",
                reason: "पायरी १: 12 चे 4-4 चे 3 गट पाडा -> ab_a | _ba_ | ab_a -> पायरी २: गट १ व ३ 'abba' होतात -> पायरी ३: जर मालिका 'abca | abca | abca' असेल तर नाही, 'abba | abba | abba' साठी मधल्या गटात पहिला 'a' व शेवटी 'a' हवा -> म्हणून अचूक मालिका 'ab_b | ab_b | ab_b' किंवा 'a_ba | a_ba | a_ba' सारख्या गटाने तपासा -> अंतिम उत्तर: समान गट तुलना पद्धत."
              },
              {
                word: "a_bc_a_bca_bc (12 जागा: a_bc | a_bc | a_bc)",
                reason: "पायरी १: 12 चे 4-4 चे 3 गट -> a_bc | a_bc | a_bc -> पायरी २: प्रत्येक गटात 'aabc' पॅटर्न -> पायरी ३: तिन्ही रिकाम्या जागांत 'a' भरा -> अंतिम उत्तर: a, a, a."
              },
              {
                word: "p_rq_prq_pr_ (एकूण 12 जागा)",
                reason: "पायरी १: 12 चे 4-4 चे 3 गट -> p_rq | _prq | _pr_ -> पायरी २: दुसऱ्या गटात शेवटी 'prq' आहे, म्हणजे गट = 'pprq' -> पायरी ३: गट १: p(p)rq, गट २: (p)prq, गट ३: (p)pr(q) -> अंतिम उत्तर: p, p, p, q."
              }
            ],
            traps: ["गट पाडताना एकूण अक्षरे + रिकाम्या जागा दोन्ही मिळून मोजा"]
          }
        ]
      },
      {
        id: "mishra_akshar_sankhya",
        title: "४. अक्षर-संख्या मिश्र मालिका (Alphanumeric Series)",
        color: "#7C3AED",
        icon: "A1",
        svgIcon: "shield",
        nodes: [
          {
            title: "अक्षर व संख्या एकत्र असलेली मालिका",
            badge: "सोपे गुण",
            summary: "अक्षरासोबत त्याचा स्वतःचा क्रमांक, त्याचा वर्ग किंवा दोन अक्षरांच्या क्रमांकाची बेरीज दिलेली असते.",
            trick: "अक्षरांची मालिका वेगळी सोडवा आणि संख्यांची मालिका वेगळी सोडवा! कधीकधी मधली संख्या ही आजूबाजूच्या अक्षरांच्या क्रमांकाची बेरीज असते (उदा. B5C -> 2+3=5).",
            smartHint: "ऑप्शनमध्ये संख्या वेगवेगळ्या असतील तर आधी फक्त संख्या मालिका सोडवा — २ सेकंदांत उत्तर मिळते!",
            weakSpotAlert: "अक्षराचा क्रमांक सरळ (A=1) घेतला आहे की उलटा (Z=1) हे पहिल्या दोन पदांवरून लगेच तपासा!",
            stepByStepExamples: [
              {
                word: "A2, C6, E12, G20, ?",
                reason: "पायरी १: अक्षरे (+2): A->C->E->G->I -> पायरी २: संख्या (+4, +6, +8, +10): 2, 6, 12, 20 -> 20 + 10 = 30 -> अंतिम उत्तर: I30."
              },
              {
                word: "C4X, F9U, I16R, ?",
                reason: "पायरी १: पहिले अक्षर (+3): C->F->I->L -> पायरी २: संख्या (वर्ग): 2², 3², 4² -> 5² = 25 -> पायरी ३: शेवटचे अक्षर पहिल्याचे विरुद्ध: L चे विरुद्ध O -> अंतिम उत्तर: L25O."
              }
            ],
            traps: ["अक्षर आणि संख्या दोन्ही स्वतंत्रपणे तपासा"]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "डावी/उजवी दिशा नियम (वर्णमाला स्थान)",
        leftTitle: "समान दिशा (डावी-डावी / उजवी-उजवी)",
        rightTitle: "विरुद्ध दिशा (डावी-उजवी / उजवी-डावी)",
        rows: [
          ["क्रिया", "वजाबाकी (-)", "बेरीज (+)"],
          ["उदाहरण", "डावीकडून 15 व्याच्या डावीकडे 4 थे = 15-4 = 11 (K)", "डावीकडून 10 व्याच्या उजवीकडे 5 वे = 10+5 = 15 (O)"]
        ],
        takeaway: "समान दिशा = वजाबाकी; विरुद्ध दिशा = बेरीज (आणि उत्तर नेहमी पहिल्या दिशेकडून मोजा)!"
      }
    ],
    quickCheck: [
      {
        q: "इंग्रजी वर्णमालेत डावीकडून 12 व्या अक्षराच्या उजवीकडे 7 वे अक्षर कोणते?",
        o: ["R", "S", "T", "U"],
        a: 1,
        hint: "डावी + उजवी (विरुद्ध दिशा) = बेरीज करा: 12 + 7 = 19.",
        e: "12 + 7 = 19 वे अक्षर = S (T=20 च्या आधीचे).",
        explanation: "विरुद्ध दिशा असल्याने बेरीज: 12 + 7 = 19. डावीकडून 19 वे अक्षर S आहे."
      },
      {
        q: "पुढील पद ओळखा: AZ, CX, EV, GT, ?",
        o: ["IR", "HS", "JQ", "IS"],
        a: 0,
        hint: "पहिले अक्षर +2 ने वाढते (A, C, E, G, ?) आणि दुसरे अक्षर त्याचे विरुद्ध आहे.",
        e: "G + 2 = I, आणि I चे विरुद्ध अक्षर R (9 + 18 = 27) -> IR.",
        explanation: "पहिले अक्षर +2 (A, C, E, G, I) आणि I चे विरुद्ध अक्षर R (इंडियन रेल्वे) -> IR."
      },
      {
        q: "प्रश्नचिन्हाच्या जागी काय येईल? B2D, E5G, H8J, ?",
        o: ["K11M", "K10M", "L11N", "J11L"],
        a: 0,
        hint: "प्रत्येक अक्षर व संख्या +3 ने वाढत आहे.",
        e: "H+3 = K, 8+3 = 11, J+3 = M -> K11M.",
        explanation: "पहिले अक्षर (+3): B->E->H->K; संख्या (+3): 2->5->8->11; शेवटचे (+3): D->G->J->M -> K11M."
      },
      {
        q: "उजवीकडून (Z कडून) 9 वे अक्षर कोणते?",
        o: ["Q", "R", "S", "I"],
        a: 1,
        hint: "डावीकडील क्रमांक = 27 - उजवीकडील क्रमांक.",
        e: "27 - 9 = 18 -> 18 वे अक्षर = R.",
        explanation: "27 - 9 = 18. डावीकडून 18 वे अक्षर R आहे."
      },
      {
        q: "लयबद्ध मांडणी पूर्ण करा: ab_d / a_cd / _bcd (एकूण 12 जागा)",
        o: ["c, b, a", "b, c, a", "a, b, c", "c, a, b"],
        a: 0,
        hint: "4-4 चे 3 समान गट 'abcd | abcd | abcd' तयार करा!",
        e: "प्रत्येक गट 'abcd' केल्यास रिकाम्या जागांत अनुक्रमे c, b, a येते.",
        explanation: "गट १: ab(c)d | गट २: a(b)cd | गट ३: (a)bcd -> म्हणून अचूक उत्तर c, b, a."
      },
      {
        q: "पुढील अक्षर ओळखा: Z, W, S, N, H, ?",
        o: ["A", "B", "C", "D"],
        a: 0,
        hint: "क्रमांक पहा: 26, 23, 19, 14, 8 -> फरक -3, -4, -5, -6, पुढचा -7!",
        e: "8 - 7 = 1 -> 1 क्रमांकाचे अक्षर = A.",
        explanation: "Z(26)-3=W(23)-4=S(19)-5=N(14)-6=H(8)-7=A(1)."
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
