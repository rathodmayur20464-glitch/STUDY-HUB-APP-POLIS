/* ============================================================
   04_manavi_sharir_sanstha.js — पोलीस भरती | सामान्य विज्ञान | प्रकरण ४
   मानवी शरीर व संस्था — Animated Blood Flow & Digestive SVG Mind-Map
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

  /* HERO ANIMATED BLOOD CIRCULATION & DIGESTIVE PATHWAY SVG */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 220" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<style>.bd-r{stroke-dasharray:8 5;animation:bdR 2.2s linear infinite}.bd-b{stroke-dasharray:8 5;animation:bdB 2.2s linear infinite}@keyframes bdR{to{stroke-dashoffset:-26}}@keyframes bdB{to{stroke-dashoffset:26}}</style>'
    + '<defs><marker id="arBdR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#DC2626"/></marker><marker id="arBdB" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M9 1 L0 5 L9 9 z" fill="#2563EB"/></marker></defs>'
    + '<rect x="1" y="1" width="698" height="218" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="23" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">मानवी शरीर — रक्ताभिसरण चक्र (4 कप्पी हृदय) व पचन मार्ग</text>'
    + '<rect x="18" y="38" width="664" height="104" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.5"/>'
    + '<rect x="34" y="60" width="136" height="58" rx="9" fill="#FFFFFF" stroke="#2563EB" stroke-width="1.6"/><text x="102" y="84" text-anchor="middle" fill="#1D4ED8" font-size="12" font-weight="700">फुफ्फुसे (Lungs)</text><text x="102" y="102" text-anchor="middle" fill="#475569" font-size="10">रक्त शुद्धीकरण (O₂)</text>'
    + '<rect x="276" y="54" width="148" height="70" rx="10" fill="#FEE2E2" stroke="#DC2626" stroke-width="2"/><text x="350" y="78" text-anchor="middle" fill="#B91C1C" font-size="12.5" font-weight="700">मानवी हृदय (72/मि.)</text><text x="350" y="96" text-anchor="middle" fill="#0F172A" font-size="10.5">4 कप्पे | BP: 120/80</text><text x="350" y="112" text-anchor="middle" fill="#475569" font-size="9.5">शोध: विल्यम हार्वे</text>'
    + '<rect x="530" y="60" width="136" height="58" rx="9" fill="#FFFFFF" stroke="#0D9488" stroke-width="1.6"/><text x="598" y="84" text-anchor="middle" fill="#0F766E" font-size="12" font-weight="700">संपूर्ण शरीर</text><text x="598" y="102" text-anchor="middle" fill="#475569" font-size="10">सर्व अवयव व पेशी</text>'
    + '<line x1="172" y1="74" x2="272" y2="74" stroke="#DC2626" stroke-width="2.4" class="bd-r" marker-end="url(#arBdR)"/>'
    + '<text x="222" y="66" text-anchor="middle" fill="#B91C1C" font-size="9.5" font-weight="700">शुद्ध रक्त (फु. शिरा)</text>'
    + '<line x1="426" y1="74" x2="526" y2="74" stroke="#DC2626" stroke-width="2.4" class="bd-r" marker-end="url(#arBdR)"/>'
    + '<text x="476" y="66" text-anchor="middle" fill="#B91C1C" font-size="9.5" font-weight="700">शुद्ध (रोहिणी/धमनी)</text>'
    + '<line x1="426" y1="106" x2="526" y2="106" stroke="#2563EB" stroke-width="2.4" class="bd-b" marker-start="url(#arBdB)"/>'
    + '<text x="476" y="122" text-anchor="middle" fill="#1D4ED8" font-size="9.5" font-weight="700">अशुद्ध (नीला/शिरा)</text>'
    + '<line x1="172" y1="106" x2="272" y2="106" stroke="#2563EB" stroke-width="2.4" class="bd-b" marker-start="url(#arBdB)"/>'
    + '<text x="222" y="122" text-anchor="middle" fill="#1D4ED8" font-size="9.5" font-weight="700">अशुद्ध (फु. धमनी)</text>'
    + '<rect x="18" y="152" width="664" height="54" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5"/>'
    + '<text x="350" y="172" text-anchor="middle" fill="#0F766E" font-size="11.5" font-weight="700">पचन मार्ग: तोंड (टायलिन) -> अन्ननलिका -> जठर (HCl, पेप्सिन) -> लहान आतडे (पूर्ण पचन व शोषण!) -> मोठे आतडे</text>'
    + '<text x="350" y="193" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="700">हाडे: 206 | स्नायू: 639 | दात: 32 | सर्वात मोठी ग्रंथी: यकृत (Liver) | गाळणी: वृक्क (Kidney/नेफ्रॉन)</text>'
    + '</svg>';

  /* BRANCH SVG: BLOOD GROUPS MATRIX */
  const SVG_BLOOD = '<svg viewBox="0 0 680 110" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="1" y="1" width="678" height="108" rx="12" fill="#FFFFFF" stroke="#CBD5E1"/>'
    + '<rect x="16" y="16" width="154" height="76" rx="9" fill="#FEF2F2" stroke="#DC2626"/><text x="93" y="38" text-anchor="middle" fill="#B91C1C" font-size="12" font-weight="700">RBC (लाल पेशी)</text><text x="93" y="58" text-anchor="middle" fill="#0F172A" font-size="10.5">आयुष्य: 120 दिवस</text><text x="93" y="76" text-anchor="middle" fill="#475569" font-size="10">ऑक्सिजन वहन (हिमोग्लोबिन)</text>'
    + '<rect x="182" y="16" width="154" height="76" rx="9" fill="#EFF6FF" stroke="#2563EB"/><text x="259" y="38" text-anchor="middle" fill="#1D4ED8" font-size="12" font-weight="700">WBC (पांढऱ्या पेशी)</text><text x="259" y="58" text-anchor="middle" fill="#0F172A" font-size="10.5">शरीराचे सैनिक!</text><text x="259" y="76" text-anchor="middle" fill="#475569" font-size="10">रोगप्रतिकारक शक्ती</text>'
    + '<rect x="348" y="16" width="154" height="76" rx="9" fill="#FFFBEB" stroke="#D97706"/><text x="425" y="38" text-anchor="middle" fill="#B45309" font-size="12" font-weight="700">रक्तबिंबिका (Platelets)</text><text x="425" y="58" text-anchor="middle" fill="#0F172A" font-size="10.5">रक्त गोठवणे (Clotting)</text><text x="425" y="76" text-anchor="middle" fill="#475569" font-size="10">डेंग्यूमध्ये कमी होतात</text>'
    + '<rect x="514" y="16" width="150" height="76" rx="9" fill="#F0FDF4" stroke="#16A34A"/><text x="589" y="38" text-anchor="middle" fill="#15803D" font-size="12" font-weight="700">रक्तगट (लँडस्टीनर)</text><text x="589" y="58" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="700">O− : सर्वयोग्य दाता</text><text x="589" y="76" text-anchor="middle" fill="#15803D" font-size="10.5" font-weight="700">AB+ : सर्वयोग्य ग्राही</text>'
    + '</svg>';

  const DATA = {
    id: "vidnyan_04_manavi_sharir_sanstha",
    subject: "सामान्य विज्ञान",
    root: {
      title: "मानवी शरीर व संस्था",
      weight: "2–3 प्रश्न हमखास (पोलीस भरती)",
      svgIcon: "shield",
      diagramSvg: DIAGRAM_SVG,
      core: "रक्ताभिसरण व रक्तगट, पचनसंस्था, अस्थिसंस्था (206 हाडे), चेतासंस्था (मेंदू) आणि अंतःस्रावी ग्रंथी — सर्व महत्त्वाचे अवयव एका नजरेत!"
    },
    branches: [
      {
        title: "१. रक्त व रक्ताभिसरण संस्था (Blood & Heart)",
        color: "#DC2626",
        svgIcon: "target",
        branchSvg: SVG_BLOOD,
        nodes: [
          {
            title: "रक्तगट, रक्तदाब (120/80) व धमनी-शिरा अपवाद",
            badge: "१००% हमखास",
            summary: "प्रौढ मानवात 5 ते 6 लिटर रक्त असते (pH = 7.4). रक्तगटाचा शोध कार्ल लँडस्टीनर यांनी 1900 मध्ये लावला.",
            smartHint: "दाता-ग्राही ट्रिक: 'O' म्हणजे 'ओपन डोनेशन' (सर्वयोग्य दाता — O−) | 'AB' म्हणजे 'ऑल बाय' (सर्वयोग्य ग्राही — AB+).",
            weakSpotAlert: "सर्व धमण्या (Arteries) शुद्ध रक्त वाहतात — अपवाद 'फुफ्फुस धमनी' (अशुद्ध रक्त)! सर्व शिरा (Veins) अशुद्ध रक्त वाहतात — अपवाद 'फुफ्फुस शिरा' (शुद्ध रक्त)!",
            rows: [
              ["रक्तदाब मोजण्याचे यंत्र", "स्फिग्मोमॅनोमीटर (सामान्य BP: 120/80 mmHg)"],
              ["RBC ची स्मशानभूमी (Graveyard)", "प्लीहा (Spleen) | RBC निर्मिती: अस्थिमज्जा (Bone Marrow)"],
              ["रक्त गोठण्यास मदत", "जीवनसत्त्व K + कॅल्शियम + फायब्रिनोजेन प्रथिन"],
              ["हिमोग्लोबिनमधील धातू", "लोह (Iron — Fe) — कमतरतेने अ‍ॅनिमिया होतो"]
            ],
            stepByStepExamples: [
              { word: "कोणता रक्तगट सर्वयोग्य दाता (Universal Donor) आहे?", reason: "यात कोणतेही अँटीजेन नसते -> उत्तर: O (विशेषतः O निगेटिव्ह)." },
              { word: "रक्ताचा लाल रंग कशामुळे येतो?", reason: "RBC मधील लोहयुक्त प्रथिन -> उत्तर: हिमोग्लोबिन." }
            ]
          }
        ]
      },
      {
        title: "२. पचनसंस्था व उत्सर्जन संस्था (Digestive & Excretory)",
        color: "#0D9488",
        svgIcon: "layers",
        nodes: [
          {
            title: "पचनाची सुरुवात, यकृत (Liver) व वृक्क (Kidney)",
            badge: "हमखास १ प्रश्न",
            summary: "अन्नाच्या पचनाची सुरुवात तोंडातून होते (लाळेतील 'टायलिन/अमायलेज' स्टार्चचे पचन करते), तर पूर्ण पचन व शोषण 'लहान आतड्यात' होते.",
            smartHint: "यकृत (Liver) = सर्वात मोठी ग्रंथी, पित्त रस (Bile) तयार करते (साठा पित्ताशयात!). वृक्काचे (Kidney) मूलभूत एकक = 'नेफ्रॉन' (Nephron).",
            weakSpotAlert: "पित्त रस (Bile) पित्ताशयात 'साठवला' जातो, पण तो 'तयार' यकृतात (Liver) होतो! आणि लहान आतडे लांबीला मोठे (~6 मी.) असते.",
            rows: [
              ["जठरातील आम्ल व विकर", "HCl (जंतू मारणे) | पेप्सिन (प्रथिने पचन)"],
              ["स्वादुपिंड (Pancreas — मिश्र ग्रंथी)", "इन्सुलिन स्रवते — कमतरतेने 'मधुमेह' (Diabetes) होतो"],
              ["मूत्राचा पिवळा रंग", "युरोक्रोम (Urochrome) रंगद्रव्यामुळे"],
              ["रक्त शुद्धीकरण (डायलिसिस)", "वृक्क (Kidney) निकामी झाल्यावर कृत्रिम रक्तशुद्धी"]
            ],
            stepByStepExamples: [
              { word: "मानवी शरीरातील सर्वात मोठी ग्रंथी कोणती?", reason: "पित्त निर्मिती व विषारी द्रव्ये नष्ट करते -> उत्तर: यकृत (Liver)." },
              { word: "इन्सुलिन हे संप्रेरक कोणत्या ग्रंथीतून स्रवते?", reason: "रक्तातील साखर नियंत्रित करते -> उत्तर: स्वादुपिंड (Pancreas — बीटा पेशी)." }
            ]
          }
        ]
      },
      {
        title: "३. अस्थिसंस्था (206 हाडे) व चेतासंस्था (मेंदू)",
        color: "#2563EB",
        svgIcon: "branch",
        nodes: [
          {
            title: "सर्वात मोठे/लहान हाड, मेंदूचे भाग व मणके",
            badge: "पक्के गुण",
            summary: "प्रौढ मानवात 206 हाडे (लहान बाळात ~300) असतात. सर्वात मोठे व मजबूत हाड 'फिमर' (मांडीचे), तर सर्वात लहान हाड 'स्टेप्स' (कानातील) आहे.",
            smartHint: "मेंदूचे ३ भाग: मोठा मेंदू (बुद्धिमत्ता, स्मरणशक्ती) | लहान मेंदू (शरीराचा तोल सांभाळणे) | मस्तिष्कपुच्छ / Medulla (हृदय, श्वसन यांसारख्या अनैच्छिक क्रिया).",
            weakSpotAlert: "शरीरातील सर्वात कठीण भाग हाड नसून दातावरील 'इनॅमल' (Enamel) आहे! तसेच हाडाला हाड जोडणारे 'अस्थिबंध' (Ligament), तर स्नायूला हाड जोडणारे 'स्नायुबंध' (Tendon).",
            rows: [
              ["सर्वात मोठे / सर्वात लहान हाड", "फिमर (मांडी) | स्टेप्स (कान)"],
              ["पाठीच्या कण्यात मणके", "33 मणके | बरगड्या: 12 जोड्या (24)"],
              ["चेतासंस्थेचे मूलभूत एकक", "चेतापेशी (Neuron — शरीरातील सर्वात लांब पेशी)"],
              ["डोळ्यातील नेत्रदान भाग", "फक्त 'पारपटल' (Cornea) दान केले जाते!"]
            ],
            stepByStepExamples: [
              { word: "नेत्रदानात डोळ्याचा कोणता भाग दान केला जातो?", reason: "संपूर्ण डोळा नाही तर फक्त पुढील पारदर्शक भाग -> उत्तर: पारपटल (Cornea)." },
              { word: "दारू प्यायल्यावर व्यक्तीचा तोल का जातो?", reason: "लहान मेंदूवर (Cerebellum) परिणाम होतो कारण तो शरीराचा समतोल सांभाळतो." }
            ]
          }
        ]
      },
      {
        title: "४. अंतःस्रावी ग्रंथी व संप्रेरके (Endocrine System)",
        color: "#7C3AED",
        svgIcon: "shield",
        nodes: [
          {
            title: "मास्टर ग्रंथी, थायरॉईड व लढा-किंवा-पळा संप्रेरक",
            badge: "सुपर हिट PYQ",
            summary: "अंतःस्रावी ग्रंथींना नलिका नसतात; त्या संप्रेरके (Hormones) थेट रक्तात सोडतात. पीयूषिका (Pituitary) ग्रंथी इतर सर्व ग्रंथींवर नियंत्रण ठेवते.",
            smartHint: "मास्टर ग्रंथी = पीयूषिका (Pituitary, मेंदूत). गळ्यातील थायरॉईड = थायरॉक्सिन (आयोडीन कमतरता -> गलगंड/Goitre). आणीबाणी संप्रेरक = अ‍ॅड्रेनालिन (लढा किंवा पळा!).",
            weakSpotAlert: "शरीराचे तापमान नियंत्रित करणारा मेंदूचा भाग 'हायपोथॅलॅमस' (Hypothalamus) आहे — भूक, तहान व तापमान!",
            rows: [
              ["पीयूषिका ग्रंथी (Pituitary)", "मास्टर ग्रंथी (वाढीचे संप्रेरक — मेंदूच्या तळाशी)"],
              ["अवटू ग्रंथी (Thyroid — गळ्यात)", "थायरॉक्सिन स्रवते | आयोडीन कमतरतेने गलगंड (Goitre)"],
              ["अधिवृक्क ग्रंथी (Adrenal)", "अ‍ॅड्रेनालिन (भीती/रागाच्या वेळी — Fight or Flight)"],
              ["स्वादुपिंड (Pancreas)", "इन्सुलिन (रक्तातील ग्लुकोज कमी करते)"]
            ],
            stepByStepExamples: [
              { word: "'मास्टर ग्रंथी' कोणत्या ग्रंथीला म्हणतात?", reason: "इतर सर्व अंतःस्रावी ग्रंथींचे नियंत्रण करते -> उत्तर: पीयूषिका ग्रंथी (Pituitary Gland)." }
            ]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "धमनी / रोहिणी (Artery) vs शिरा / नीला (Vein)",
        leftTitle: "धमनी (Artery)",
        rightTitle: "शिरा (Vein)",
        rows: [
          ["रक्ताची दिशा", "हृदयाकडून शरीराकडे", "शरीराकडून हृदयाकडे"],
          ["रक्ताचा प्रकार", "शुद्ध (O₂ युक्त) — अपवाद: फुफ्फुस धमनी", "अशुद्ध (CO₂ युक्त) — अपवाद: फुफ्फुस शिरा"],
          ["झडपा (Valves)", "नसतात (दाब जास्त असतो)", "असतात (रक्त उलटे जाऊ नये म्हणून)"]
        ],
        takeaway: "धमनी = हृदयापासून दूर (शुद्ध) | शिरा = हृदयाकडे परत (अशुद्ध)!"
      }
    ],
    quickCheck: [
      {
        q: "खालीलपैकी कोणता रक्तगट 'सर्वयोग्य दाता' (Universal Donor) म्हणून ओळखला जातो? (पोलीस भरती PYQ)",
        o: ["A", "B", "AB", "O"],
        a: 3,
        hint: "या रक्तगटात कोणतेही अँटीजेन नसते.",
        e: "O (विशेषतः O−) हा सर्वयोग्य दाता आहे, तर AB+ सर्वयोग्य ग्राही आहे.",
        explanation: "O रक्तगटात अँटीजेन नसल्याने तो कोणत्याही रक्तगटाला रक्त देऊ शकतो."
      },
      {
        q: "मानवी शरीरातील सर्वात लहान हाड 'स्टेप्स' (Stapes) कोठे असते?",
        o: ["नाक", "कान", "बोट", "मनगट"],
        a: 1,
        hint: "मध्य कानात ३ लहान हाडे असतात (मॅलियस, इनकस, स्टेप्स).",
        e: "स्टेप्स हे सर्वात लहान हाड कानात असते.",
        explanation: "कानातील स्टेप्स हे सर्वात लहान, तर मांडीतील फिमर हे सर्वात मोठे हाड आहे."
      },
      {
        q: "रक्तातील साखर नियंत्रित करणारे 'इन्सुलिन' कोणत्या ग्रंथीतून स्रवते?",
        o: ["यकृत", "स्वादुपिंड (Pancreas)", "पीयूषिका", "थायरॉईड"],
        a: 1,
        hint: "याच्या कमतरतेने मधुमेह (Diabetes) होतो.",
        e: "स्वादुपिंड (Pancreas) मधून इन्सुलिन स्रवते.",
        explanation: "स्वादुपिंडातील आयलेट्स ऑफ लँगरहॅन्सच्या बीटा पेशी इन्सुलिन स्रवतात."
      },
      {
        q: "नेत्रदानामध्ये डोळ्याचा कोणता भाग दान केला जातो?",
        o: ["संपूर्ण डोळा", "दृष्टीपटल (Retina)", "पारपटल (Cornea)", "भिंग (Lens)"],
        a: 2,
        hint: "डोळ्याच्या पुढील पारदर्शक पडदा.",
        e: "नेत्रदानात फक्त पारपटल (Cornea) दान केले जाते.",
        explanation: "मृत्यूनंतर ६ तासांच्या आत पारपटल (Cornea) काढून गरजू व्यक्तीला लावले जाते."
      },
      {
        q: "मानवी शरीरातील सर्वात मोठी ग्रंथी कोणती?",
        o: ["थायरॉईड", "यकृत (Liver)", "पीयूषिका", "स्वादुपिंड"],
        a: 1,
        hint: "जी पित्त रस (Bile) तयार करते.",
        e: "यकृत (Liver) ही शरीरातील सर्वात मोठी ग्रंथी आहे.",
        explanation: "यकृत (वजन ~1.5 किग्रॅ) ही मानवी शरीरातील सर्वात मोठी ग्रंथी आहे."
      },
      {
        q: "शरीराचा समतोल (Balance) सांभाळण्याचे काम मेंदूचा कोणता भाग करतो?",
        o: ["मोठा मेंदू", "लहान मेंदू (Cerebellum)", "मस्तिष्कपुच्छ", "मेरुदंड"],
        a: 1,
        hint: "चालणे, पळणे व तोल सांभाळणे.",
        e: "लहान मेंदू (अनुमस्तिष्क / Cerebellum) शरीराचा तोल सांभाळतो.",
        explanation: "लहान मेंदू ऐच्छिक हालचालींवर नियंत्रण ठेवून शरीराचा समतोल साधतो."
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
