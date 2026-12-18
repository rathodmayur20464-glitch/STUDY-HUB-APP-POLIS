/* ============================================================
   01_bhautikshastra.js — पोलीस भरती | सामान्य विज्ञान | प्रकरण १
   भौतिकशास्त्र (Physics Basics) — Animated Multi-SVG Mind-Map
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

  /* HERO ANIMATED SVG: LIGHT REFLECTION vs REFRACTION & SI UNITS */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 220" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<style>.ph-ray{stroke-dasharray:8 5;animation:phRay 2.2s linear infinite}@keyframes phRay{to{stroke-dashoffset:-26}}</style>'
    + '<defs><marker id="arPhB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#2563EB"/></marker><marker id="arPhR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#DC2626"/></marker></defs>'
    + '<rect x="1" y="1" width="698" height="218" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="23" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">भौतिकशास्त्र — प्रकाशाचे परावर्तन (Reflection) vs अपवर्तन (Refraction)</text>'
    + '<rect x="18" y="38" width="322" height="166" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.5"/>'
    + '<text x="179" y="56" text-anchor="middle" fill="#1D4ED8" font-size="12" font-weight="700">परावर्तन (आरसा: आपाती कोन i = परावर्तन कोन r)</text>'
    + '<line x1="179" y1="70" x2="179" y2="162" stroke="#64748B" stroke-width="1.4" stroke-dasharray="4 3"/>'
    + '<line x1="60" y1="162" x2="298" y2="162" stroke="#2563EB" stroke-width="3"/>'
    + '<line x1="88" y1="84" x2="177" y2="160" stroke="#DC2626" stroke-width="2.4" class="ph-ray" marker-end="url(#arPhR)"/>'
    + '<line x1="179" y1="162" x2="268" y2="84" stroke="#2563EB" stroke-width="2.4" class="ph-ray" marker-end="url(#arPhB)"/>'
    + '<text x="115" y="102" fill="#B91C1C" font-size="10.5" font-weight="700">आपाती किरण (i)</text>'
    + '<text x="206" y="102" fill="#1D4ED8" font-size="10.5" font-weight="700">परावर्तित (r)</text>'
    + '<text x="179" y="186" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="700">उदा. सपाट, अंतर्गोल (दाढी/हेडलाईट) व बहिर्गोल आरसा (साईड मिरर)</text>'
    + '<rect x="360" y="38" width="322" height="166" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5"/>'
    + '<text x="521" y="56" text-anchor="middle" fill="#0F766E" font-size="12" font-weight="700">अपवर्तन (हवा -> काच/पाणी: किरण दिशा बदलतो)</text>'
    + '<rect x="392" y="114" width="258" height="58" rx="6" fill="#CCFBF1" stroke="#0D9488"/>'
    + '<line x1="521" y1="68" x2="521" y2="176" stroke="#64748B" stroke-width="1.4" stroke-dasharray="4 3"/>'
    + '<line x1="440" y1="74" x2="519" y2="114" stroke="#DC2626" stroke-width="2.4" class="ph-ray" marker-end="url(#arPhR)"/>'
    + '<line x1="521" y1="114" x2="562" y2="168" stroke="#2563EB" stroke-width="2.4" class="ph-ray" marker-end="url(#arPhB)"/>'
    + '<text x="415" y="96" fill="#0F172A" font-size="10.5" font-weight="700">हवा (विरळ)</text>'
    + '<text x="424" y="148" fill="#0F766E" font-size="10.5" font-weight="700">पाणी/काच (घन)</text>'
    + '<text x="521" y="192" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="700">उदा. तारे लुकलुकणे, पाण्यात पेन्सिल वाकडी दिसणे</text>'
    + '</svg>';

  /* BRANCH 1 SVG: NEWTON'S 3 LAWS FLOW */
  const SVG_NEWTON = '<svg viewBox="0 0 680 112" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="1" y="1" width="678" height="110" rx="12" fill="#FFFFFF" stroke="#CBD5E1"/>'
    + '<rect x="14" y="16" width="206" height="78" rx="9" fill="#EFF6FF" stroke="#2563EB"/><text x="117" y="38" text-anchor="middle" fill="#1D4ED8" font-size="11.5" font-weight="700">पहिला नियम (जडत्व)</text><text x="117" y="58" text-anchor="middle" fill="#0F172A" font-size="10.5">अचानक बस थांबल्यास पुढे झुकणे</text><text x="117" y="76" text-anchor="middle" fill="#475569" font-size="10">Law of Inertia</text>'
    + '<rect x="236" y="16" width="206" height="78" rx="9" fill="#FFFBEB" stroke="#D97706"/><text x="339" y="38" text-anchor="middle" fill="#B45309" font-size="11.5" font-weight="700">दुसरा नियम (F = m × a)</text><text x="339" y="58" text-anchor="middle" fill="#0F172A" font-size="10.5">बल = वस्तुमान × त्वरण</text><text x="339" y="76" text-anchor="middle" fill="#475569" font-size="10">चेंडू झेलताना हात मागे घेणे</text>'
    + '<rect x="458" y="16" width="208" height="78" rx="9" fill="#FEF2F2" stroke="#DC2626"/><text x="562" y="38" text-anchor="middle" fill="#B91C1C" font-size="11.5" font-weight="700">तिसरा नियम (क्रिया-प्रतिक्रिया)</text><text x="562" y="58" text-anchor="middle" fill="#0F172A" font-size="10.5">रॉकेट प्रक्षेपण, बंदुकीचा धक्का</text><text x="562" y="76" text-anchor="middle" fill="#475569" font-size="10">Action = −Reaction</text>'
    + '</svg>';

  /* BRANCH 2 SVG: ELECTRICITY OHM'S LAW & SOUND WAVE */
  const SVG_ELEC = '<svg viewBox="0 0 680 112" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<style>.el-f{stroke-dasharray:6 4;animation:elF 2s linear infinite}@keyframes elF{to{stroke-dashoffset:-20}}</style>'
    + '<defs><marker id="arEl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#7C3AED"/></marker></defs>'
    + '<rect x="1" y="1" width="678" height="110" rx="12" fill="#FFFFFF" stroke="#CBD5E1"/>'
    + '<rect x="16" y="16" width="296" height="78" rx="9" fill="#F5F3FF" stroke="#7C3AED"/><text x="164" y="38" text-anchor="middle" fill="#6D28D9" font-size="12" font-weight="700">ओहमचा नियम: V = I × R</text><text x="164" y="58" text-anchor="middle" fill="#0F172A" font-size="10.5">विद्युतधारा (I) = अ‍ॅम्पियर | रोध (R) = ओहम (Ω)</text><text x="164" y="76" text-anchor="middle" fill="#475569" font-size="10">बल्ब फिलामेंट: टंगस्टन | हीटर: नायक्रोम</text>'
    + '<line x1="316" y1="55" x2="360" y2="55" stroke="#7C3AED" stroke-width="2" class="el-f" marker-end="url(#arEl)"/>'
    + '<rect x="364" y="16" width="300" height="78" rx="9" fill="#F0FDFA" stroke="#0D9488"/><text x="514" y="38" text-anchor="middle" fill="#0F766E" font-size="12" font-weight="700">ध्वनी (Sound) — निर्वातातून प्रवास नाही!</text><text x="514" y="58" text-anchor="middle" fill="#0F172A" font-size="10.5">वेग क्रम: स्थायू (सर्वाधिक) > द्रव > वायू</text><text x="514" y="76" text-anchor="middle" fill="#475569" font-size="10">मानवी श्रवणमर्यादा: 20 Hz ते 20,000 Hz</text>'
    + '</svg>';

  const DATA = {
    id: "vidnyan_01_bhautikshastra",
    subject: "सामान्य विज्ञान",
    root: {
      title: "भौतिकशास्त्र (Physics Basics)",
      weight: "2–3 प्रश्न हमखास (पोलीस भरती)",
      svgIcon: "compass",
      diagramSvg: DIAGRAM_SVG,
      core: "SI एकके, न्यूटनचे नियम, प्रकाश (आरसे-भिंगे), ध्वनी व विद्युत — पोलीस भरती भौतिकशास्त्रातील ९०% प्रश्न याच ४ शाखांवर येतात!"
    },
    branches: [
      {
        title: "१. SI एकके, गती, बल व न्यूटनचे नियम",
        color: "#2563EB",
        svgIcon: "layers",
        branchSvg: SVG_NEWTON,
        nodes: [
          {
            title: "महत्त्वाची SI एकके, राशी व गुरुत्वाकर्षण",
            badge: "१००% हमखास",
            summary: "अदिश राशीला (Scalar) फक्त परिमाण असते (वस्तुमान, वेळ, चाल), तर सदिश राशीला (Vector) परिमाण व दिशा दोन्ही असतात (वेग, बल, विस्थापन).",
            smartHint: "चंद्रावर वजन (Weight) पृथ्वीच्या 1/6 होते, पण वस्तुमान (Mass) कधीच बदलत नाही! 1 हॉर्सपॉवर (HP) = 746 वॅट (Watt).",
            weakSpotAlert: "'प्रकाशवर्ष' (Light Year) हे वेळेचे नाही तर 'अंतराचे' (खगोलीय अंतर) एकक आहे — इथे विद्यार्थी नेहमी फसतात!",
            rows: [
              ["बल (Force) / कार्य-ऊर्जा", "न्यूटन (N) | ज्युल (J)"],
              ["शक्ती (Power) / दाब (Pressure)", "वॅट (W) | पास्कल (Pa)"],
              ["वारंवारिता / ध्वनी तीव्रता", "हर्ट्झ (Hz) | डेसिबल (dB)"],
              ["वेग (Velocity) व त्वरण", "वेग = विस्थापन / वेळ (m/s) | त्वरण (a) = m/s²"],
              ["बॅरोमीटर / हायग्रोमीटर / लॅक्टोमीटर", "वातावरण दाब | आर्द्रता | दुधाची शुद्धता"]
            ],
            stepByStepExamples: [
              { word: "बंदुकीतून गोळी सुटल्यावर खांद्याला मागे धक्का बसणे", reason: "पायरी १: गोळी पुढे (क्रिया) -> बंदूक मागे (प्रतिक्रिया) -> उत्तर: न्यूटनचा तिसरा नियम." },
              { word: "पृथ्वीवर ६० किग्रॅ वजनाच्या व्यक्तीचे चंद्रावर वजन किती?", reason: "चंद्रावर गुरुत्वाकर्षण 1/6 असल्याने वजन 60 ÷ 6 = 10 किग्रॅ होईल (पण वस्तुमान 60 च राहील)." },
              { word: "प्रकाशवर्ष (Light Year) कशाचे एकक आहे?", reason: "प्रकाशाने १ वर्षात कापलेले अंतर -> म्हणून हे 'अंतराचे' एकक आहे." }
            ]
          }
        ]
      },
      {
        title: "२. प्रकाशशास्त्र — आरसे, भिंगे व डोळ्यांचे दोष",
        color: "#0D9488",
        svgIcon: "target",
        nodes: [
          {
            title: "आरशांचे उपयोग, इंद्रधनुष्य व चष्म्याची भिंगे",
            badge: "हमखास १ प्रश्न",
            summary: "प्रकाशाचा निर्वातातील वेग 3 × 10⁸ m/s असतो. सूर्याचा प्रकाश पृथ्वीवर येण्यास सुमारे 8 मिनिटे 20 सेकंद लागतात.",
            smartHint: "दोष व भिंग ट्रिक: लघुदृष्टी (जवळचे दिसते, दूरचे नाही -> Myopia) = अंतर्गोल भिंग (Concave). दूरदृष्टी (Hypermetropia) = बहिर्गोल भिंग (Convex).",
            weakSpotAlert: "गाडीचा 'साईड मिरर' बहिर्गोल आरसा (Convex Mirror) असतो, तर 'हेडलाईट' व 'दंतवैद्याचा आरसा' अंतर्गोल आरसा (Concave Mirror) असतो!",
            rows: [
              ["अंतर्गोल आरसा (Concave)", "गाडीचे हेडलाईट, दाढीचा आरसा, दंतवैद्य, सौरचूल"],
              ["बहिर्गोल आरसा (Convex)", "वाहनांचे साईड मिरर (Rear-view) व रस्त्यावरील दिवे"],
              ["आकाशाचा निळा रंग / तांबडा सूर्य", "प्रकाशाचे विकिरण (Scattering) — निळा रंग सर्वाधिक विखुरतो"],
              ["मृगजळ व हिऱ्याची चमक", "प्रकाशाचे पूर्ण आंतरिक परावर्तन (Total Internal Reflection)"],
              ["भिंगाच्या शक्तीचे एकक", "डायऑप्टर (Dioptre, D = 1/f)"]
            ],
            stepByStepExamples: [
              { word: "वाहनांच्या साईड मिररमध्ये कोणता आरसा वापरतात?", reason: "लहान व सुलट प्रतिमा आणि मोठे दृश्यक्षेत्र मिळण्यासाठी -> उत्तर: बहिर्गोल आरसा (Convex Mirror)." },
              { word: "रात्री तारे लुकलुकताना का दिसतात?", reason: "वातावरणाच्या थरांमधून प्रकाशकिरण वाकतात -> उत्तर: प्रकाशाचे अपवर्तन (Refraction)." },
              { word: "जवळचे स्पष्ट पण दूरचे धूसर दिसणे (Myopia) -> कोणते भिंग?", reason: "किरण दृष्टीपटलाच्या आधी एकत्र येतात, त्यांना पसरवण्यासाठी -> उत्तर: अंतर्गोल भिंग (Concave Lens)." }
            ]
          }
        ]
      },
      {
        title: "३. ध्वनी, विद्युतधारा व चुंबकत्व",
        color: "#7C3AED",
        svgIcon: "branch",
        branchSvg: SVG_ELEC,
        nodes: [
          {
            title: "ध्वनीचा वेग, SONAR, फ्यूज तार व वीज उपकरणे",
            badge: "सुपर हिट PYQ",
            summary: "ध्वनीच्या प्रवासासाठी माध्यमाची गरज असते (चंद्रावर हवा नसल्याने आवाज ऐकू येत नाही). प्रतिध्वनी (Echo) ऐकण्यासाठी किमान अंतर 17.2 मीटर लागते.",
            smartHint: "SONAR (समुद्राची खोली) व वटवाघूळ = श्राव्यातीत ध्वनी (Ultrasonic > 20,000 Hz). फ्यूज तार = कमी द्रवणांक व उच्च रोध (शिसे + कथील).",
            weakSpotAlert: "घरातील सर्व विद्युत उपकरणे नेहमी 'समांतर जोडणीत' (Parallel) जोडतात, तर विद्युत फ्यूज नेहमी 'एकसर जोडणीत' (Series) जोडतात!",
            rows: [
              ["ध्वनीचा हवेतील वेग", "सुमारे 332 ते 343 m/s (स्थायूत सर्वाधिक ~5100 m/s लोखंडात)"],
              ["डायनॅमो (जनरेटर) / विद्युत मोटर", "यांत्रिक -> विद्युत ऊर्जा | विद्युत -> यांत्रिक ऊर्जा"],
              ["बल्बमध्ये भरलेला वायू", "आर्गॉन किंवा नायट्रोजन (निष्क्रिय वायू)"],
              ["विद्युत विभवांतर / धारा मोजणे", "व्होल्टमीटर (समांतर) | अ‍ॅमीटर (एकसर जोडणी)"]
            ],
            stepByStepExamples: [
              { word: "बल्बमधील तंतू (Filament) कोणत्या धातूचा असतो?", reason: "उच्च द्रवणांक (सुमारे 3400°C) असल्याने -> उत्तर: टंगस्टन (W)." },
              { word: "समुद्राची खोली मोजण्यासाठी कोणते तंत्र वापरतात?", reason: "श्राव्यातीत लहरी पाठवून प्रतिध्वनी मोजतात -> उत्तर: SONAR (सोनार)." },
              { word: "वीज बिलातील १ युनिट म्हणजे काय?", reason: "1 kWh (किलोवॅट तास) = 3.6 × 10⁶ ज्युल." }
            ]
          }
        ]
      },
      {
        title: "४. उष्णता, तापमान व आधुनिक भौतिकशास्त्र",
        color: "#D97706",
        svgIcon: "shield",
        nodes: [
          {
            title: "सेल्सिअस-फॅरेनहाईट रूपांतर व अणुऊर्जा",
            badge: "झटपट पाठांतर",
            summary: "मानवी शरीराचे सामान्य तापमान 37°C किंवा 98.6°F (310 K) असते. −40° तापमानाला सेल्सिअस व फॅरेनहाईट दोन्ही सारखे असतात!",
            smartHint: "पाण्याची घनता 4°C ला सर्वाधिक असते! सूर्याची ऊर्जा = केंद्रकीय संमीलन (Nuclear Fusion — हायड्रोजन -> हेलियम). अणुभट्टी = केंद्रकीय विखंडन (Fission).",
            weakSpotAlert: "सूर्याची ऊर्जा 'संमीलन' (Fusion) मुळे आहे, तर अणुबॉम्ब व वीजनिर्मिती अणुभट्टी 'विखंडन' (Fission — युरेनियम-235) वर चालते!",
            rows: [
              ["उष्णता वहन / अभिसरण / प्रारण", "स्थायू: वहन | द्रव-वायू: अभिसरण | सूर्यप्रकाश: प्रारण"],
              ["थर्मामीटरमधील धातू", "पारा (Mercury — कक्षा तापमानाला द्रव धातू)"],
              ["अणुभट्टीतील मंदक (Moderator)", "जड पाणी (D₂O) व ग्रॅफाईट"],
              ["पाण्याचा गोठणबिंदू / उत्कलनबिंदू", "0°C (32°F) | 100°C (212°F)"]
            ],
            stepByStepExamples: [
              { word: "कोणत्या तापमानाला °C आणि °F सारखेच असतात?", reason: "सूत्र C/5 = (F-32)/9 मध्ये −40 टाकल्यास दोन्ही समान येतात -> उत्तर: −40°." },
              { word: "थंड प्रदेशात तलावाच्या तळाशी मासे कसे जिवंत राहतात?", reason: "पाण्याचे असंगत आचरण — वर बर्फ (0°C) पण तळाशी पाण्याची घनता सर्वाधिक (4°C) असते." }
            ]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "अंतर्गोल आरसा (Concave) vs बहिर्गोल आरसा (Convex)",
        leftTitle: "अंतर्गोल आरसा (Concave)",
        rightTitle: "बहिर्गोल आरसा (Convex)",
        rows: [
          ["प्रतिमा स्वरूप", "मोठी व जवळून सुलट प्रतिमा देतो", "नेहमी लहान, आभासी व सुलट प्रतिमा"],
          ["मुख्य उपयोग", "हेडलाईट, दाढीचा आरसा, दंतवैद्य, सौरचूल", "गाडीचे साईड मिरर (Rear-view), रस्त्याचे दिवे"]
        ],
        takeaway: "जवळचे मोठे पहायचे (दाढी/दात) = अंतर्गोल | मागचा मोठा रस्ता लहान करून पहायचा (साईड मिरर) = बहिर्गोल!"
      }
    ],
    quickCheck: [
      {
        q: "'प्रकाशवर्ष' (Light Year) हे खालीलपैकी कशाचे एकक आहे? (पोलीस भरती PYQ)",
        o: ["वेळ", "अंतर", "प्रकाशाचा वेग", "उष्णता"],
        a: 1,
        hint: "प्रकाशाने एका वर्षात कापलेले खगोलीय अंतर.",
        e: "प्रकाशवर्ष हे अंतराचे एकक आहे.",
        explanation: "प्रकाशवर्ष हे ताऱ्यांमधील प्रचंड खगोलीय अंतर मोजण्याचे एकक आहे."
      },
      {
        q: "वाहनांच्या मागील वाहतूक पाहण्यासाठी (Side Mirror) कोणता आरसा वापरतात?",
        o: ["सपाट आरसा", "अंतर्गोल आरसा", "बहिर्गोल आरसा", "अंतर्गोल भिंग"],
        a: 2,
        hint: "जो आरसा नेहमी सुलट व लहान प्रतिमा देऊन जास्त क्षेत्र दाखवतो.",
        e: "बहिर्गोल आरसा (Convex Mirror) साईड मिररसाठी वापरतात.",
        explanation: "बहिर्गोल आरशात प्रतिमा लहान व सुलट दिसते आणि मोठे क्षेत्र कव्हर होते."
      },
      {
        q: "ध्वनीचा वेग खालीलपैकी कोणत्या माध्यमात सर्वाधिक असतो?",
        o: ["हवा", "पाणी", "लोखंड (स्थायू)", "निर्वात पोकळी"],
        a: 2,
        hint: "ज्या माध्यमात कण एकमेकांच्या सर्वात जवळ असतात.",
        e: "स्थायू (लोखंड) मध्ये ध्वनीचा वेग सर्वाधिक असतो; निर्वातात 0 असतो.",
        explanation: "ध्वनीच्या वेगाचा क्रम: स्थायू > द्रव > वायू (निर्वातात ध्वनी प्रवास करू शकत नाही)."
      },
      {
        q: "रॉकेटचे प्रक्षेपण न्यूटनच्या कोणत्या नियमावर आधारित आहे?",
        o: ["पहिला नियम", "दुसरा नियम", "तिसरा नियम", "गुरुत्वाकर्षण नियम"],
        a: 2,
        hint: "प्रत्येक क्रियेला समान व विरुद्ध प्रतिक्रिया असते.",
        e: "न्यूटनचा तिसरा नियम (क्रिया-प्रतिक्रिया).",
        explanation: "धूर वेगाने खाली ढकलला जातो (क्रिया) आणि रॉकेट वर उडते (प्रतिक्रिया) — तिसरा नियम."
      },
      {
        q: "निरोगी मानवी शरीराचे सामान्य तापमान फॅरेनहाईट (°F) मध्ये किती असते?",
        o: ["37°F", "96.4°F", "98.6°F", "100°F"],
        a: 2,
        hint: "सेल्सिअसमध्ये 37°C म्हणजे फॅरेनहाईटमध्ये किती?",
        e: "मानवी शरीराचे सामान्य तापमान 98.6°F (37°C) असते.",
        explanation: "37°C चे फॅरेनहाईट रूपांतर (37 × 9/5) + 32 = 98.6°F होते."
      },
      {
        q: "दुधाची शुद्धता मोजण्यासाठी कोणते उपकरण वापरतात?",
        o: ["बॅरोमीटर", "हायग्रोमीटर", "लॅक्टोमीटर", "अ‍ॅमीटर"],
        a: 2,
        hint: "दुधात लॅक्टिक आम्ल व लॅक्टोज असते!",
        e: "लॅक्टोमीटरने दुधाची शुद्धता/घनता मोजली जाते.",
        explanation: "लॅक्टोमीटर हे दुधातील पाण्याचे प्रमाण व शुद्धता मोजण्याचे उपकरण आहे."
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
