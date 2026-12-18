/* ============================================================
   02_rasayanshastra.js — पोलीस भरती | सामान्य विज्ञान | प्रकरण २
   रसायनशास्त्र (Chemistry Basics) — Animated pH & Atom SVG Mind-Map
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

  /* HERO ANIMATED pH SCALE & ATOM ORBIT SVG */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 215" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<style>.ch-orb{transform-box:fill-box;transform-origin:center;animation:chSpin 6s linear infinite}@keyframes chSpin{to{transform:rotate(360deg)}}.ch-p{transform-box:fill-box;transform-origin:center;animation:chP 2.2s ease-in-out infinite}@keyframes chP{0%,100%{transform:scale(1)}50%{transform:scale(1.3)}}</style>'
    + '<rect x="1" y="1" width="698" height="213" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="23" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">रसायनशास्त्र — pH मापनपट्टी (0 ते 14) व अणूची रचना</text>'
    + '<rect x="18" y="38" width="440" height="160" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>'
    + '<text x="238" y="56" text-anchor="middle" fill="#1D4ED8" font-size="12" font-weight="700">pH Scale (सोरेन्सन) — अम्ल | उदासीन | आम्लारी</text>'
    + '<rect x="34" y="72" width="176" height="34" rx="6" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.5"/><text x="122" y="93" text-anchor="middle" fill="#B91C1C" font-size="11.5" font-weight="700">0 ते 6.9 : अम्ल (Acid)</text>'
    + '<rect x="214" y="72" width="48" height="34" rx="6" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.8"/><text x="238" y="93" text-anchor="middle" fill="#15803D" font-size="12" font-weight="700">7.0</text>'
    + '<rect x="266" y="72" width="176" height="34" rx="6" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.5"/><text x="354" y="93" text-anchor="middle" fill="#1D4ED8" font-size="11.5" font-weight="700">7.1 ते 14 : आम्लारी (Base)</text>'
    + '<circle cx="238" cy="124" r="5" fill="#DCFCE7" stroke="#16A34A" stroke-width="2" class="ch-p"/>'
    + '<text x="112" y="142" text-anchor="middle" fill="#0F172A" font-size="10.5">लिंबू (2.2) | दूध (6.5)</text>'
    + '<text x="238" y="144" text-anchor="middle" fill="#15803D" font-size="10.5" font-weight="700">शुद्ध पाणी = 7</text>'
    + '<text x="364" y="142" text-anchor="middle" fill="#0F172A" font-size="10.5">रक्त (7.4) | सोडा (9)</text>'
    + '<text x="238" y="176" text-anchor="middle" fill="#475569" font-size="11" font-weight="700">लिटमस ट्रिक: अम्ल -> निळा ते लाल (अ-नि-ला) | आम्लारी -> लाल ते निळा!</text>'
    + '<rect x="472" y="38" width="210" height="160" rx="10" fill="#F5F3FF" stroke="#7C3AED" stroke-width="1.5"/>'
    + '<text x="577" y="56" text-anchor="middle" fill="#6D28D9" font-size="12" font-weight="700">अणू (Atom Structure)</text>'
    + '<circle cx="577" cy="118" r="42" stroke="#7C3AED" stroke-width="1.5" stroke-dasharray="5 3" class="ch-orb"/>'
    + '<circle cx="577" cy="118" r="18" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>'
    + '<text x="577" y="122" text-anchor="middle" fill="#B45309" font-size="10.5" font-weight="700">p+ , n0</text>'
    + '<circle cx="619" cy="118" r="6" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.8"/>'
    + '<text x="619" y="106" text-anchor="middle" fill="#1D4ED8" font-size="10" font-weight="700">e−</text>'
    + '<text x="577" y="182" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="700">केंद्रक: प्रोटॉन (+) व न्यूट्रॉन (0)</text>'
    + '</svg>';

  /* BRANCH SVG: DAILY LIFE CHEMICAL FORMULAS */
  const SVG_FORMULAS = '<svg viewBox="0 0 680 112" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="1" y="1" width="678" height="110" rx="12" fill="#FFFFFF" stroke="#CBD5E1"/>'
    + '<rect x="14" y="16" width="154" height="78" rx="9" fill="#EFF6FF" stroke="#2563EB"/><text x="91" y="38" text-anchor="middle" fill="#1D4ED8" font-size="12" font-weight="700">NaHCO₃</text><text x="91" y="58" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="700">खाण्याचा सोडा</text><text x="91" y="76" text-anchor="middle" fill="#475569" font-size="9.5">सोडियम बायकार्बोनेट</text>'
    + '<rect x="180" y="16" width="154" height="78" rx="9" fill="#F0FDFA" stroke="#0D9488"/><text x="257" y="38" text-anchor="middle" fill="#0F766E" font-size="12" font-weight="700">Na₂CO₃</text><text x="257" y="58" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="700">धुण्याचा सोडा</text><text x="257" y="76" text-anchor="middle" fill="#475569" font-size="9.5">सोडियम कार्बोनेट</text>'
    + '<rect x="346" y="16" width="154" height="78" rx="9" fill="#FFFBEB" stroke="#D97706"/><text x="423" y="38" text-anchor="middle" fill="#B45309" font-size="12" font-weight="700">CaOCl₂</text><text x="423" y="58" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="700">ब्लिचिंग पावडर</text><text x="423" y="76" text-anchor="middle" fill="#475569" font-size="9.5">पाणी निर्जंतुकीकरण</text>'
    + '<rect x="512" y="16" width="154" height="78" rx="9" fill="#FEF2F2" stroke="#DC2626"/><text x="589" y="38" text-anchor="middle" fill="#B91C1C" font-size="12" font-weight="700">CO₂ (स्थायू)</text><text x="589" y="58" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="700">कोरडा बर्फ (Dry Ice)</text><text x="589" y="76" text-anchor="middle" fill="#475569" font-size="9.5">संपूर्ण संप्लवन</text>'
    + '</svg>';

  const DATA = {
    id: "vidnyan_02_rasayanshastra",
    subject: "सामान्य विज्ञान",
    root: {
      title: "रसायनशास्त्र (Chemistry Basics)",
      weight: "2–3 प्रश्न हमखास (पोलीस भरती)",
      svgIcon: "layers",
      diagramSvg: DIAGRAM_SVG,
      core: "रासायनिक सूत्रे व सामान्य नावे, अम्ल-आम्लारी (pH Scale), धातू-अधातू-संमिश्रे आणि वायू — पोलीस भरतीतील ९५% रसायनशास्त्र प्रश्न इथूनच येतात!"
    },
    branches: [
      {
        title: "१. दैनंदिन जीवनातील रासायनिक सूत्रे व सामान्य नावे",
        color: "#2563EB",
        svgIcon: "layers",
        branchSvg: SVG_FORMULAS,
        nodes: [
          {
            title: "हमखास विचारली जाणारी रासायनिक नावे व सूत्रे",
            badge: "१००% हमखास",
            summary: "परीक्षेत सामान्य नाव देऊन रासायनिक नाव किंवा सूत्र विचारले जाते (उदा. खाण्याचा सोडा, तुरटी, लाफिंग गॅस, मार्श गॅस).",
            smartHint: "सोडा ट्रिक: 'बाय'को स्वयंपाक करते म्हणून 'खाण्याचा' सोडा = सोडियम बायकार्बोनेट (NaHCO₃)! आणि 'धुण्याचा' सोडा = सोडियम कार्बोनेट (Na₂CO₃).",
            weakSpotAlert: "हसवणारा वायू (Laughing Gas) म्हणजे 'नायट्रस ऑक्साईड (N₂O)' — त्याला नायट्रिक ऑक्साईड (NO) समजू नका!",
            rows: [
              ["मीठ (Table Salt)", "सोडियम क्लोराईड (NaCl)"],
              ["चुनखडी / संगमरवर", "कॅल्शियम कार्बोनेट (CaCO₃)"],
              ["हसवणारा वायू (Laughing Gas)", "नायट्रस ऑक्साईड (N₂O)"],
              ["गोबर गॅस / मार्श गॅस", "मिथेन (CH₄)"],
              ["मोरचूद (Blue Vitriol)", "कॉपर सल्फेट (CuSO₄·5H₂O)"],
              ["प्लास्टर ऑफ पॅरिस (POP)", "कॅल्शियम सल्फेट हेमीहायड्रेट (CaSO₄·½H₂O)"]
            ],
            stepByStepExamples: [
              { word: "खाण्याचा सोडा (Baking Soda) चे रासायनिक नाव काय?", reason: "स्वयंपाकात 'बाय' ट्रिक -> सोडियम बायकार्बोनेट (NaHCO₃)." },
              { word: "कोरडा बर्फ (Dry Ice) म्हणजे काय?", reason: "स्थायू रूपातील कार्बन डायऑक्साईड (Solid CO₂) — जो द्रव न होता थेट वायूत बदलतो." },
              { word: "LPG सिलेंडरमध्ये कोणते प्रमुख वायू असतात?", reason: "ब्युटेन व प्रोपेन (आणि वास येण्यासाठी इथिल मर्कॅप्टन मिसळतात)." }
            ]
          }
        ]
      },
      {
        title: "२. अम्ल (Acid), आम्लारी (Base) व नैसर्गिक स्रोत",
        color: "#DC2626",
        svgIcon: "target",
        nodes: [
          {
            title: "फळे-पदार्थ यांमधील अम्ले व लिटमस कसोटी",
            badge: "हमखास १ प्रश्न",
            summary: "अम्ल चवीला आंबट असतात (H⁺ आयन देतात), तर आम्लारी चवीला तुरट/कडू व स्पर्शाला बुळबुळीत असतात (OH⁻ आयन देतात).",
            smartHint: "लिटमस ट्रिक: 'अ-नि-ला' = अम्ल निळ्या लिटमसला लाल करते! 'आ-ला-नि' = आम्लारी लाल लिटमसला निळे करते.",
            weakSpotAlert: "अम्लराज (Aqua Regia) मध्ये सोने विरघळते — ते 3 भाग HCl + 1 भाग HNO₃ (नायट्रिक आम्ल) यांचे मिश्रण असते!",
            rows: [
              ["लिंबू / संत्री", "सायट्रिक आम्ल (Citric Acid)"],
              ["चिंच / द्राक्षे", "टार्टारिक आम्ल (Tartaric Acid)"],
              ["दही / आंबट दूध", "लॅक्टिक आम्ल (Lactic Acid)"],
              ["व्हिनेगर (सिरका)", "अ‍ॅसेटिक आम्ल (Acetic Acid)"],
              ["मुंगीचा डंख / मधमाशी", "फॉर्मिक आम्ल (Formic / Methanoic Acid)"],
              ["जठर (पोटातील आम्ल)", "हायड्रोक्लोरिक आम्ल (HCl)"]
            ],
            stepByStepExamples: [
              { word: "मुंगी चावल्यावर जळजळ का होते?", reason: "मुंगीच्या डंखात 'फॉर्मिक आम्ल' असते; त्यावर खाण्याचा सोडा (आम्लारी) लावल्यास आराम मिळतो." },
              { word: "मानवी रक्ताचा pH किती असतो?", reason: "रक्त किंचित आम्लारीधर्मी असते -> pH = 7.4." }
            ]
          }
        ]
      },
      {
        title: "३. धातू, अधातू, संमिश्रे (Alloys) व कार्बन रूपे",
        color: "#0D9488",
        svgIcon: "shield",
        nodes: [
          {
            title: "सर्वोच्च धातू, संमिश्रे व हिरा-ग्रॅफाईट फरक",
            badge: "सुपर हिट PYQ",
            summary: "एकूण 118 मूलद्रव्यांपैकी सर्वाधिक धातू आहेत. सोने (Au) व चांदी (Ag) हे उत्कृष्ट विद्युतवाहक आहेत.",
            smartHint: "संमिश्र ट्रिक: 'पिताजी' -> पितळ (Brass) = तांबे + जस्त (Cu + Zn)! 'कांसा/ब्रॉन्झ' = तांबे + कथील (Cu + Sn)! स्टेनलेस स्टील = लोखंड + क्रोमियम + निकेल.",
            weakSpotAlert: "कक्षा तापमानाला द्रव असणारा 'धातू' = पारा (Mercury), तर द्रव असणारा 'अधातू' = ब्रोमीन (Bromine) — दोन्हीत फसवणूक होते!",
            rows: [
              ["सर्वात कठीण नैसर्गिक पदार्थ", "हिरा (कार्बनचे रूप — विद्युत दुर्वाहक)"],
              ["विद्युत सुवाहक अधातू", "ग्रॅफाईट (पेन्सिलची शिसे — कार्बनचे रूप)"],
              ["सर्वात हलका धातू / सर्वात जड धातू", "लिथियम (Li) | ऑस्मियम (Os)"],
              ["केरोसीनमध्ये ठेवला जाणारा धातू", "सोडियम (Na) व पोटॅशियम (K — हवेत पेट घेतात)"],
              ["गॅल्व्हनायझेशन (गंज रोखणे)", "लोखंडावर जस्ताचा (Zinc) थर देणे"]
            ],
            stepByStepExamples: [
              { word: "पितळ (Brass) हे कोणत्या दोन धातूंचे संमिश्र आहे?", reason: "ट्रिक 'पिताजी': पि(पितळ) = ता(तांबे) + जि(जस्त/Zinc)." },
              { word: "सोडियम धातू केरोसीनमध्ये का ठेवतात?", reason: "सोडियम अतिशय अभिक्रियाशील असल्याने हवा व पाण्याच्या संपर्कात लगेच पेट घेतो." }
            ]
          }
        ]
      },
      {
        title: "४. अणू रचना, समस्थानिके व वातावरणातील वायू",
        color: "#7C3AED",
        svgIcon: "branch",
        nodes: [
          {
            title: "अणू कणांचे शोधक व हवेतील वायूंचे प्रमाण",
            badge: "झटपट पाठांतर",
            summary: "हवेत नायट्रोजन 78%, ऑक्सिजन 21%, आर्गॉन 0.93% आणि कार्बन डायऑक्साईड 0.03% असतो.",
            smartHint: "शोधक ट्रिक: 'ईंट पर नाच' -> ई(इलेक्ट्रॉन)-ट(थॉमसन) | प(प्रोटॉन)-र(रुदरफोर्ड/गोल्डस्टीन) | ना(न्यूट्रॉन)-च(चॅडविक)!",
            weakSpotAlert: "अणुअंक (Atomic Number) म्हणजे 'प्रोटॉनची संख्या', तर अणुवस्तुमानांक (Mass Number) म्हणजे 'प्रोटॉन + न्यूट्रॉनची बेरीज'!",
            rows: [
              ["समस्थानिके (Isotopes)", "अणुअंक समान, पण वस्तुमानांक भिन्न (उदा. कार्बन-14 वय ठरवण्यास)"],
              ["फळे कृत्रिमरीत्या पिकवण्याचा वायू", "इथिलीन (Ethylene) व अ‍ॅसिटिलीन"],
              ["ओझोन थर (O₃)", "सूर्याच्या अतिनील (UV) किरणांपासून संरक्षण; CFC मुळे क्षय"],
              ["अग्निशामक यंत्रातील वायू", "कार्बन डायऑक्साईड (CO₂)"]
            ],
            stepByStepExamples: [
              { word: "जीवाश्मांचे वय काढण्यासाठी कोणते समस्थानिक वापरतात?", reason: "कार्बन डेटिंग पद्धत -> उत्तर: कार्बन-14 (C-14)." },
              { word: "कच्ची फळे पिकवण्यासाठी कोणता वायू वापरतात?", reason: "नैसर्गिक वनस्पती संप्रेरक व वायू -> उत्तर: इथिलीन." }
            ]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "पितळ (Brass) vs कांस्य (Bronze)",
        leftTitle: "पितळ (Brass)",
        rightTitle: "कांस्य (Bronze)",
        rows: [
          ["घटक धातू", "तांबे (Cu) + जस्त (Zn)", "तांबे (Cu) + कथील/टिन (Sn)"],
          ["लक्षात ठेवण्याची ट्रिक", "'पिताजी' (पितळ = तांबे + जस्त)", "'कांताक' (कांस्य = तांबे + कथील)"]
        ],
        takeaway: "दोन्हीत तांबे (Cu) आहेच; पितळात जस्त (Zn) आणि कांस्यात कथील (Sn)!"
      }
    ],
    quickCheck: [
      {
        q: "खाण्याचा सोडा (Baking Soda) चे रासायनिक नाव काय आहे? (पोलीस भरती PYQ)",
        o: ["सोडियम कार्बोनेट", "सोडियम बायकार्बोनेट", "सोडियम क्लोराईड", "कॅल्शियम कार्बोनेट"],
        a: 1,
        hint: "स्वयंपाकाची 'बाय' ट्रिक आठवा -> NaHCO₃.",
        e: "खाण्याचा सोडा म्हणजे सोडियम बायकार्बोनेट (NaHCO₃).",
        explanation: "खाण्याचा सोडा = सोडियम बायकार्बोनेट (NaHCO₃), तर धुण्याचा सोडा = सोडियम कार्बोनेट (Na₂CO₃)."
      },
      {
        q: "कक्षा तापमानाला द्रव अवस्थेत असणारा एकमेव धातू कोणता?",
        o: ["ब्रोमीन", "पारा (Mercury)", "सोडियम", "लिथियम"],
        a: 1,
        hint: "थर्मामीटरमध्ये वापरला जाणारा चमकदार धातू.",
        e: "पारा (Hg) हा द्रव धातू आहे (ब्रोमीन हा द्रव अधातू आहे).",
        explanation: "पारा (Mercury) हा कक्षा तापमानाला द्रवरूप धातू आहे, तर ब्रोमीन द्रवरूप अधातू आहे."
      },
      {
        q: "लिंबू आणि संत्री या आंबट फळांमध्ये कोणते आम्ल असते?",
        o: ["लॅक्टिक आम्ल", "टार्टारिक आम्ल", "सायट्रिक आम्ल", "फॉर्मिक आम्ल"],
        a: 2,
        hint: "सिट्रस फळांमधील आम्ल.",
        e: "लिंबू व संत्र्यामध्ये सायट्रिक आम्ल असते.",
        explanation: "लिंबू/संत्री = सायट्रिक आम्ल; चिंच = टार्टारिक आम्ल; दही = लॅक्टिक आम्ल."
      },
      {
        q: "'लाफिंग गॅस' (हसवणारा वायू) म्हणून कोणता वायू ओळखला जातो?",
        o: ["नायट्रोजन", "नायट्रस ऑक्साईड (N₂O)", "मिथेन", "कार्बन मोनॉक्साईड"],
        a: 1,
        hint: "याचे रासायनिक सूत्र N₂O आहे.",
        e: "नायट्रस ऑक्साईड (N₂O) ला लाफिंग गॅस म्हणतात.",
        explanation: "नायट्रस ऑक्साईड (N₂O) चा वापर दंतचिकित्सेत व हसवणारा वायू म्हणून होतो."
      },
      {
        q: "लोखंडाला गंज लागू नये म्हणून त्यावर कोणत्या धातूचा थर देतात (गॅल्व्हनायझेशन)?",
        o: ["तांबे", "जस्त (Zinc)", "अ‍ॅल्युमिनियम", "सोने"],
        a: 1,
        hint: "जस्ताचा (Zn) थर देण्याची प्रक्रिया.",
        e: "लोखंडावर जस्ताचा (Zinc) थर देण्याला गॅल्व्हनायझेशन म्हणतात.",
        explanation: "गॅल्व्हनायझेशन प्रक्रियेत लोखंडावर जस्ताचा (Zinc) पातळ थर दिला जातो."
      },
      {
        q: "शुद्ध पाण्याचा pH किती असतो?",
        o: ["0", "5.5", "7", "14"],
        a: 2,
        hint: "शुद्ध पाणी उदासीन (Neutral) असते.",
        e: "शुद्ध पाण्याचा pH बरोबर 7 असतो.",
        explanation: "7 पेक्षा कमी pH अम्लीय, 7 उदासीन (शुद्ध पाणी), आणि 7 पेक्षा जास्त आम्लारीधर्मी असतो."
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
