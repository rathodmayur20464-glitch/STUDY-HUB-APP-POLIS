/* ============================================================
   06_jivansatve_poshan.js — पोलीस भरती | सामान्य विज्ञान | प्रकरण ६
   जीवनसत्त्वे व पोषण — Animated Vitamin Matrix & Nutrition SVG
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

  /* HERO ANIMATED VITAMIN SOLUBILITY & DEFICIENCY MATRIX SVG */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 220" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<style>.vt-f{stroke-dasharray:7 4;animation:vtF 2.2s linear infinite}@keyframes vtF{to{stroke-dashoffset:-22}}</style>'
    + '<defs><marker id="arVt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#0D9488"/></marker></defs>'
    + '<rect x="1" y="1" width="698" height="218" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="23" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">जीवनसत्त्वे (शोध: कॅसिमीर फंक) — स्निग्ध विद्राव्य (ADEK) vs जल विद्राव्य (B, C)</text>'
    + '<rect x="18" y="38" width="424" height="168" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.5"/>'
    + '<text x="230" y="56" text-anchor="middle" fill="#B45309" font-size="12" font-weight="700">स्निग्ध पदार्थात विद्राव्य — ट्रिक: "KEDA" (A, D, E, K)</text>'
    + '<rect x="30" y="68" width="194" height="58" rx="8" fill="#FFFFFF" stroke="#D97706"/><text x="127" y="88" text-anchor="middle" fill="#B45309" font-size="11.5" font-weight="700">A (रेटिनॉल)</text><text x="127" y="106" text-anchor="middle" fill="#0F172A" font-size="10.5">कमतरता: रातआंधळेपणा</text><text x="127" y="120" text-anchor="middle" fill="#475569" font-size="9.5">स्रोत: गाजर, पपई</text>'
    + '<rect x="236" y="68" width="194" height="58" rx="8" fill="#FFFFFF" stroke="#D97706"/><text x="333" y="88" text-anchor="middle" fill="#B45309" font-size="11.5" font-weight="700">D (कॅल्सिफेरॉल)</text><text x="333" y="106" text-anchor="middle" fill="#0F172A" font-size="10.5">कमतरता: मुडदूस (Rickets)</text><text x="333" y="120" text-anchor="middle" fill="#475569" font-size="9.5">स्रोत: कोवळे सूर्यप्रकाश</text>'
    + '<rect x="30" y="136" width="194" height="58" rx="8" fill="#FFFFFF" stroke="#D97706"/><text x="127" y="156" text-anchor="middle" fill="#B45309" font-size="11.5" font-weight="700">E (टोकोफेरॉल)</text><text x="127" y="174" text-anchor="middle" fill="#0F172A" font-size="10.5">कमतरता: वंध्यत्व</text><text x="127" y="188" text-anchor="middle" fill="#475569" font-size="9.5">सौंदर्य जीवनसत्त्व</text>'
    + '<rect x="236" y="136" width="194" height="58" rx="8" fill="#FFFFFF" stroke="#D97706"/><text x="333" y="156" text-anchor="middle" fill="#B45309" font-size="11.5" font-weight="700">K (फायलोक्विनोन)</text><text x="333" y="174" text-anchor="middle" fill="#0F172A" font-size="10.5">कमतरता: रक्त न गोठणे!</text><text x="333" y="188" text-anchor="middle" fill="#475569" font-size="9.5">स्रोत: पालेभाज्या</text>'
    + '<line x1="444" y1="122" x2="466" y2="122" stroke="#0D9488" stroke-width="2" class="vt-f" marker-end="url(#arVt)"/>'
    + '<rect x="470" y="38" width="212" height="168" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5"/>'
    + '<text x="576" y="56" text-anchor="middle" fill="#0F766E" font-size="12" font-weight="700">पाण्यात विद्राव्य (B, C)</text>'
    + '<rect x="484" y="68" width="184" height="58" rx="8" fill="#FFFFFF" stroke="#0D9488"/><text x="576" y="88" text-anchor="middle" fill="#0F766E" font-size="11.5" font-weight="700">B₁ (थायमिन) | B₁₂</text><text x="576" y="106" text-anchor="middle" fill="#0F172A" font-size="10.5">B₁: बेरी-बेरी | B₁₂: कोबाल्ट</text><text x="576" y="120" text-anchor="middle" fill="#475569" font-size="9.5">B₁₂: अ‍ॅनिमिया प्रतिबंध</text>'
    + '<rect x="484" y="136" width="184" height="58" rx="8" fill="#FFFFFF" stroke="#0D9488"/><text x="576" y="156" text-anchor="middle" fill="#0F766E" font-size="11.5" font-weight="700">C (अ‍ॅस्कॉर्बिक आम्ल)</text><text x="576" y="174" text-anchor="middle" fill="#0F172A" font-size="10.5">कमतरता: स्कर्व्ही (हिरड्या)</text><text x="576" y="188" text-anchor="middle" fill="#475569" font-size="9.5">स्रोत: आवळा, लिंबू</text>'
    + '</svg>';

  /* BRANCH SVG: MACRONUTRIENTS ENERGY CHART */
  const SVG_NUTR = '<svg viewBox="0 0 680 108" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="1" y="1" width="678" height="106" rx="12" fill="#FFFFFF" stroke="#CBD5E1"/>'
    + '<rect x="14" y="16" width="206" height="74" rx="9" fill="#EFF6FF" stroke="#2563EB"/><text x="117" y="38" text-anchor="middle" fill="#1D4ED8" font-size="12" font-weight="700">कर्बोदके (Carbs)</text><text x="117" y="58" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="700">1g = 4 kcal (झटपट ऊर्जा)</text><text x="117" y="76" text-anchor="middle" fill="#475569" font-size="10">भात, गहू, साखर, बटाटा</text>'
    + '<rect x="236" y="16" width="206" height="74" rx="9" fill="#F0FDF4" stroke="#16A34A"/><text x="339" y="38" text-anchor="middle" fill="#15803D" font-size="12" font-weight="700">प्रथिने (Proteins)</text><text x="339" y="58" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="700">1g = 4 kcal (शरीर बांधणी)</text><text x="339" y="76" text-anchor="middle" fill="#475569" font-size="10">सोयाबीन (सर्वाधिक), डाळी, अंडी</text>'
    + '<rect x="458" y="16" width="208" height="74" rx="9" fill="#FFFBEB" stroke="#D97706"/><text x="562" y="38" text-anchor="middle" fill="#B45309" font-size="12" font-weight="700">स्निग्ध पदार्थ (Fats)</text><text x="562" y="58" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="700">1g = 9 kcal (सर्वाधिक ऊर्जा!)</text><text x="562" y="76" text-anchor="middle" fill="#475569" font-size="10">तूप, तेल, लोणी, शेंगदाणे</text>'
    + '</svg>';

  const DATA = {
    id: "vidnyan_06_jivansatve_poshan",
    subject: "सामान्य विज्ञान",
    root: {
      title: "जीवनसत्त्वे व पोषण",
      weight: "1–2 प्रश्न हमखास (पोलीस भरती)",
      svgIcon: "target",
      diagramSvg: DIAGRAM_SVG,
      core: "जीवनसत्त्वे (A, B, C, D, E, K — रासायनिक नावे व अभावजन्य रोग), कर्बोदके-प्रथिने-स्निग्ध कॅलरी चार्ट व प्रमुख खनिजे (लोह, आयोडीन, कॅल्शियम)!"
    },
    branches: [
      {
        title: "१. जीवनसत्त्वे — रासायनिक नावे व अभावजन्य रोग",
        color: "#D97706",
        svgIcon: "target",
        nodes: [
          {
            title: "संपूर्ण जीवनसत्त्व तक्ता (१००% पोलीस भरती फिक्स प्रश्न)",
            badge: "१००% हमखास",
            summary: "'व्हिटॅमिन' हा शब्द कॅसिमीर फंक यांनी दिला. जीवनसत्त्वांपासून कॅलरी (ऊर्जा) मिळत नाही, पण ती शरीराचे रोगांपासून रक्षण करतात.",
            smartHint: "रासायनिक नाव ट्रिक: 'रथ एक टॉफी' -> A: रेटिनॉल | B: थायमिन | C: अ‍ॅस्कॉर्बिक | D: कॅल्सिफेरॉल | E: टोकोफेरॉल | K: फायलोक्विनोन!",
            weakSpotAlert: "जीवनसत्त्व C उष्णतेने (शिजवल्यास) नष्ट होते आणि ते दुधात नसते! कोबाल्ट (Co) हा धातू फक्त जीवनसत्त्व B₁₂ (सायनोकोबालामीन) मध्ये आढळतो.",
            rows: [
              ["विटॅमिन A (रेटिनॉल)", "रातआंधळेपणा (Night Blindness) | स्रोत: गाजर, पपई"],
              ["विटॅमिन B₁ (थायमिन)", "बेरी-बेरी | स्रोत: अनपॉलिश्ड तांदूळ, धान्य"],
              ["विटॅमिन B₃ (नियासिन)", "पेलाग्रा (Pellagra — त्वचारोग)"],
              ["विटॅमिन B₁₂ (सायनोकोबालामीन)", "पर्निशियस अ‍ॅनिमिया | यात 'कोबाल्ट' धातू असतो!"],
              ["विटॅमिन C (अ‍ॅस्कॉर्बिक आम्ल)", "स्कर्व्ही (हिरड्यांतून रक्त) | सर्वाधिक स्रोत: आवळा"],
              ["विटॅमिन D / K", "D: मुडदूस (सूर्यप्रकाश) | K: रक्त न गोठणे"]
            ],
            stepByStepExamples: [
              { word: "कोणत्या जीवनसत्त्वात 'कोबाल्ट' हा धातू असतो?", reason: "सायनो-कोबाला-मीन -> उत्तर: जीवनसत्त्व B₁₂." },
              { word: "आवळा आणि लिंबामध्ये कोणते जीवनसत्त्व सर्वाधिक असते?", reason: "आंबट फळे -> उत्तर: जीवनसत्त्व C (अ‍ॅस्कॉर्बिक आम्ल)." },
              { word: "सकाळच्या कोवळ्या उन्हात त्वचेखाली कोणते जीवनसत्त्व तयार होते?", reason: "सूर्यप्रकाश जीवनसत्त्व -> उत्तर: जीवनसत्त्व D (कॅल्सिफेरॉल)." }
            ]
          }
        ]
      },
      {
        title: "२. कर्बोदके, प्रथिने व स्निग्ध पदार्थ (संतुलित आहार)",
        color: "#2563EB",
        svgIcon: "layers",
        branchSvg: SVG_NUTR,
        nodes: [
          {
            title: "ऊर्जा मूल्य, अ‍ॅमिनो आम्ले व कुपोषण रोग",
            badge: "हमखास प्रश्न",
            summary: "कर्बोदके तात्काळ ऊर्जा देतात (ग्लुकोज), प्रथिने पेशींची वाढ व झीज भरून काढतात (अ‍ॅमिनो आम्लांपासून बनतात), तर स्निग्ध पदार्थांतून सर्वाधिक (9 kcal/g) ऊर्जा मिळते.",
            smartHint: "प्रथिने कमतरता रोग (लहान मुले): 'क्वाशिओरकोर' (फक्त प्रथिने कमी — पोट सुटते) आणि 'मॅरॅस्मस' (प्रथिने + कॅलरी दोन्ही कमी — शरीर सुकते)!",
            weakSpotAlert: "वनस्पती प्रथिनांचा सर्वात मोठा स्रोत 'सोयाबीन' (~40% प्रथिने) आहे, आणि दुधातील प्रथिन 'केसीन' व साखर 'लॅक्टोज' असते!",
            rows: [
              ["झटपट ऊर्जेसाठी खेळाडूंना काय देतात?", "ग्लुकोज (मोनोसॅकराइड कर्बोदक)"],
              ["प्रथिनांचे मूलभूत एकक", "अ‍ॅमिनो आम्ले (20 प्रकार — शरीराची बांधणी)"],
              ["दुधातील प्रथिन / साखर", "केसीन (पांढरा रंग) | लॅक्टोज (दुधाची साखर)"]
            ],
            stepByStepExamples: [
              { word: "प्रथिनांच्या कमतरतेमुळे लहान मुलांना कोणता रोग होतो?", reason: "हाथ-पाय बारीक व पोट सुटणे -> उत्तर: क्वाशिओरकोर (Kwashiorkor)." }
            ]
          }
        ]
      },
      {
        title: "३. खनिजे (Minerals) व त्यांचे शरीरातील कार्य",
        color: "#0D9488",
        svgIcon: "shield",
        nodes: [
          {
            title: "लोह, आयोडीन, कॅल्शियम, फॉस्फरस व फ्लोरीन",
            badge: "थेट १ गुण",
            summary: "खनिजे थोड्या प्रमाणात लागतात पण हाडे, दात, रक्त व संप्रेरकांच्या निर्मितीसाठी अत्यंत आवश्यक असतात.",
            smartHint: "जोड्या: लोह (Fe) कमी = अ‍ॅनिमिया (रक्तक्षय) | आयोडीन (I) कमी = गलगंड (Goitre) | कॅल्शियम + फॉस्फरस = हाडे व दात मजबूत | फ्लोरीन जास्त = फ्लोरोसिस (दात पिवळे).",
            weakSpotAlert: "हिरव्या पालेभाज्या (विशेषतः पालक) आणि गुळामध्ये लोह (Iron) भरपूर असते, ज्यामुळे हिमोग्लोबिन वाढते!",
            rows: [
              ["लोह (Iron — Fe)", "हिमोग्लोबिन निर्मिती | कमतरता: अ‍ॅनिमिया (पंडुरोग)"],
              ["आयोडीन (Iodine)", "थायरॉक्सिन निर्मिती | कमतरता: गलगंड (Goitre)"],
              ["कॅल्शियम व फॉस्फरस", "हाडे व दातांची मजबुती (विटॅमिन D शोषणास मदत करते)"],
              ["सोडियम व पोटॅशियम", "रक्तदाब नियंत्रण व चेतासंस्था कार्य"]
            ],
            stepByStepExamples: [
              { word: "आयोडीनच्या कमतरतेमुळे कोणता आजार होतो?", reason: "गळ्यातील थायरॉईड ग्रंथीला सूज येते -> उत्तर: गलगंड (Goitre)." }
            ]
          }
        ]
      },
      {
        title: "४. पाणी, तंतुमय पदार्थ व अन्न भेसळ तपासणी",
        color: "#7C3AED",
        svgIcon: "branch",
        nodes: [
          {
            title: "पाण्याचे प्रमाण, फायबर व पाश्चरायझेशन",
            badge: "सोपे गुण",
            summary: "मानवी शरीराच्या वजनाच्या सुमारे 65–70% भाग पाणी असते. तंतुमय पदार्थ (Fibres) पचनक्रिया सुलभ करतात व बद्धकोष्ठता टाळतात.",
            smartHint: "पाश्चरायझेशन (लुई पाश्चर): दूध 70°C ला 15 सेकंद तापवून लगेच थंड करणे — जंतू मरतात व दूध जास्त काळ टिकते!",
            weakSpotAlert: "स्टार्चची (पिष्टमय पदार्थ) चाचणी करण्यासाठी 'आयोडीन द्रावण' वापरतात — स्टार्च असल्यास निळा-काळा रंग येतो!",
            rows: [
              ["स्टार्च तपासणी चाचणी", "आयोडीन टाकल्यास गडद निळा-काळा रंग येतो"],
              ["पाश्चरायझेशन (दूध टिकवणे)", "शोध: लुई पाश्चर (दूध जंतूविरहित करणे)"],
              ["ORS द्रावण", "जुलाब/निर्जलीकरण (Dehydration) झाल्यावर पाणी-क्षार भरपाई"]
            ],
            stepByStepExamples: [
              { word: "अन्नातील स्टार्च ओळखण्यासाठी कोणते रसायन वापरतात?", reason: "बटाट्यावर थेंब टाकताच निळा रंग येतो -> उत्तर: आयोडीन." }
            ]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "स्निग्ध विद्राव्य (ADEK) vs पाण्यात विद्राव्य (B, C)",
        leftTitle: "स्निग्ध विद्राव्य (A, D, E, K)",
        rightTitle: "पाण्यात विद्राव्य (B-Complex, C)",
        rows: [
          ["शरीरात साठा", "यकृतात (Liver) साठवून ठेवले जातात", "साठवले जात नाहीत (मूत्रावाटे बाहेर जातात)"],
          ["दैनिक गरज", "दररोज घेणे बंधनकारक नाही", "दररोज आहारातून घ्यावे लागतात"],
          ["लक्षात ठेवण्याची ट्रिक", "'KEDA' (कीडा)", "'WBC' (Water -> B, C)"]
        ],
        takeaway: "पाण्यात विद्राव्य = WBC (Water: B & C) | उरलेले KEDA स्निग्ध विद्राव्य!"
      }
    ],
    quickCheck: [
      {
        q: "जीवनसत्त्व 'C' च्या कमतरतेमुळे कोणता रोग होतो? (पोलीस भरती PYQ)",
        o: ["रातआंधळेपणा", "बेरी-बेरी", "स्कर्व्ही", "मुडदूस"],
        a: 2,
        hint: "हिरड्या सुजणे व रक्त येणे.",
        e: "जीवनसत्त्व C च्या कमतरतेमुळे स्कर्व्ही (Scurvy) होतो.",
        explanation: "विटॅमिन C (अ‍ॅस्कॉर्बिक आम्ल) कमतरतेने स्कर्व्ही होतो; याचा सर्वोत्तम स्रोत आवळा आहे."
      },
      {
        q: "खालीलपैकी कोणते जीवनसत्त्व रक्त गोठण्यासाठी (Blood Clotting) आवश्यक असते?",
        o: ["जीवनसत्त्व A", "जीवनसत्त्व C", "जीवनसत्त्व D", "जीवनसत्त्व K"],
        a: 3,
        hint: "रासायनिक नाव: फायलोक्विनोन.",
        e: "जीवनसत्त्व K रक्त गोठण्यास मदत करते.",
        explanation: "विटॅमिन K च्या कमतरतेमुळे जखमेतून वाहणारे रक्त लवकर गोठत नाही."
      },
      {
        q: "खालीलपैकी कोणती जीवनसत्त्वे पाण्यात विद्राव्य (Water Soluble) आहेत?",
        o: ["A आणि D", "E आणि K", "B आणि C", "A आणि K"],
        a: 2,
        hint: "'WBC' (Water -> B, C) ट्रिक आठवा!",
        e: "जीवनसत्त्व B आणि C ही पाण्यात विद्राव्य आहेत.",
        explanation: "B आणि C पाण्यात विद्राव्य, तर A, D, E, K (KEDA) स्निग्ध पदार्थात विद्राव्य आहेत."
      },
      {
        q: "१ ग्रॅम स्निग्ध पदार्थातून (Fats) शरीराला किती किलो कॅलरी ऊर्जा मिळते?",
        o: ["4 kcal", "7 kcal", "9 kcal", "12 kcal"],
        a: 2,
        hint: "कर्बोदके व प्रथिनांपेक्षा (4 kcal) दुप्पटपेक्षा जास्त!",
        e: "१ ग्रॅम स्निग्ध पदार्थातून 9 kcal ऊर्जा मिळते.",
        explanation: "कर्बोदके = 4 kcal/g, प्रथिने = 4 kcal/g, आणि स्निग्ध पदार्थ = 9 kcal/g."
      },
      {
        q: "आयोडीनच्या कमतरतेमुळे कोणता आजार होतो?",
        o: ["अ‍ॅनिमिया", "गलगंड (Goitre)", "मुडदूस", "बेरी-बेरी"],
        a: 1,
        hint: "गळ्यातील थायरॉईड ग्रंथीला सूज येणे.",
        e: "आयोडीनच्या कमतरतेने गलगंड (Goitre) होतो.",
        explanation: "थायरॉक्सिन संप्रेरकासाठी आयोडीन लागते; कमतरतेने गलगंड (Goitre) होतो."
      },
      {
        q: "कोणत्या जीवनसत्त्वामध्ये 'कोबाल्ट' हा धातू आढळतो?",
        o: ["B₁", "B₆", "B₁₂", "C"],
        a: 2,
        hint: "याचे रासायनिक नाव सायनोकोबालामीन आहे.",
        e: "जीवनसत्त्व B₁₂ मध्ये कोबाल्ट हा धातू असतो.",
        explanation: "विटॅमिन B₁₂ (सायनोकोबालामीन) मध्ये कोबाल्ट असून ते RBC निर्मितीसाठी आवश्यक आहे."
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
  .pbm-diagram,.pbm-branch-svg{margin:10px 0 8px;padding:8px;border-radius:14px;background:#ffffff;border:1px solid #cbd5e1;overflow-x:auto}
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
      txt.append(h("strong", "", "स्मार्ट ट्रिक: "), document.createTextNode(n.smartHint || n.trick));
      box.append(svgEl("hint"), txt);
      body.append(box);
    }
    if (n.weakSpotAlert) {
      const wb = h("div", "pbm-weak-box");
      const txt = h("div");
      txt.append(h("strong", "", "इथे विद्यार्थी नक्की फसतात: "), document.createTextNode(n.weakSpotAlert));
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
      sh.append(svgEl("steps"), document.createTextNode("सखोल उदाहरणे व परीक्षा तर्क"));
      st.append(sh);
      n.stepByStepExamples.forEach(function (ex) {
        const item = h("div", "pbm-step-item");
        item.append(h("span", "pbm-step-w", ex.word), h("span", "pbm-step-r", ex.reason));
        st.append(item);
      });
      body.append(st);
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
    if (!document.getElementById("pbm-style-vidnyan")) {
      const s = document.createElement("style");
      s.id = "pbm-style-vidnyan";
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
      if (b.branchSvg || b.visualSvg) {
        const bsvg = h("div", "pbm-branch-svg");
        bsvg.innerHTML = b.branchSvg || b.visualSvg;
        br.append(bsvg);
      }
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
