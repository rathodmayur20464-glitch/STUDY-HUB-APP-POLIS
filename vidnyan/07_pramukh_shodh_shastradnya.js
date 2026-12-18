/* ============================================================
   07_pramukh_shodh_shastradnya.js — पोलीस भरती | सामान्य विज्ञान | प्रकरण ७
   प्रमुख शोध व शास्त्रज्ञ — Animated Discovery Hub & ISRO SVG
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

  /* HERO ANIMATED SVG: DISCOVERY HUB & INDIAN SPACE MILESTONES */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 215" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<style>.sc-f{stroke-dasharray:7 4;animation:scF 2.3s linear infinite}@keyframes scF{to{stroke-dashoffset:-22}}</style>'
    + '<defs><marker id="arSc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#2563EB"/></marker></defs>'
    + '<rect x="1" y="1" width="698" height="213" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="23" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">प्रमुख शोध व शास्त्रज्ञ — भारतीय अंतराळ (ISRO) व जागतिक शोध</text>'
    + '<rect x="18" y="38" width="206" height="114" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.6"/>'
    + '<text x="121" y="58" text-anchor="middle" fill="#1D4ED8" font-size="12" font-weight="700">जागतिक भौतिक शोध</text>'
    + '<text x="121" y="80" text-anchor="middle" fill="#0F172A" font-size="10.5">बल्ब: थॉमस एडिसन</text>'
    + '<text x="121" y="98" text-anchor="middle" fill="#0F172A" font-size="10.5">क्ष-किरण (X-ray): रोंटजेन</text>'
    + '<text x="121" y="116" text-anchor="middle" fill="#0F172A" font-size="10.5">टेलीफोन: ग्रॅहम बेल</text>'
    + '<text x="121" y="134" text-anchor="middle" fill="#0F172A" font-size="10.5">रेडिओ: मार्कोनी | डायनॅमो: फॅरेडे</text>'
    + '<line x1="226" y1="95" x2="246" y2="95" stroke="#2563EB" stroke-width="2" class="sc-f" marker-end="url(#arSc)"/>'
    + '<rect x="250" y="38" width="200" height="114" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.6"/>'
    + '<text x="350" y="58" text-anchor="middle" fill="#0F766E" font-size="12" font-weight="700">वैद्यकीय महान शोध</text>'
    + '<text x="350" y="80" text-anchor="middle" fill="#0F172A" font-size="10.5">पेनिसिलिन: अलेक्झांडर फ्लेमिंग</text>'
    + '<text x="350" y="98" text-anchor="middle" fill="#0F172A" font-size="10.5">देवी लस: एडवर्ड जेन्नर</text>'
    + '<text x="350" y="116" text-anchor="middle" fill="#0F172A" font-size="10.5">रक्तगट: कार्ल लँडस्टीनर</text>'
    + '<text x="350" y="134" text-anchor="middle" fill="#0F172A" font-size="10.5">रेबीज लस: लुई पाश्चर</text>'
    + '<line x1="452" y1="95" x2="472" y2="95" stroke="#2563EB" stroke-width="2" class="sc-f" marker-end="url(#arSc)"/>'
    + '<rect x="476" y="38" width="206" height="114" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.6"/>'
    + '<text x="579" y="58" text-anchor="middle" fill="#B45309" font-size="12" font-weight="700">थोर भारतीय शास्त्रज्ञ</text>'
    + '<text x="579" y="80" text-anchor="middle" fill="#0F172A" font-size="10.5">सी. व्ही. रमण: रमण परिणाम</text>'
    + '<text x="579" y="98" text-anchor="middle" fill="#0F172A" font-size="10.5">विक्रम साराभाई: ISRO जनक</text>'
    + '<text x="579" y="116" text-anchor="middle" fill="#0F172A" font-size="10.5">होमी भाभा: अणुऊर्जा जनक</text>'
    + '<text x="579" y="134" text-anchor="middle" fill="#0F172A" font-size="10.5">डॉ. कलाम: मिसाईल मॅन</text>'
    + '<rect x="18" y="164" width="664" height="36" rx="9" fill="#F5F3FF" stroke="#7C3AED"/>'
    + '<text x="350" y="186" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="700">ISRO (१५ ऑगस्ट १९६९, बंगळुरू) -> आर्यभट्ट (1975) -> चांद्रयान-३ (२३ ऑगस्ट २०२३: राष्ट्रीय अंतराळ दिन!)</text>'
    + '</svg>';

  /* BRANCH SVG: ISRO TIMELINE */
  const SVG_ISRO = '<svg viewBox="0 0 680 110" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<style>.is-f{stroke-dasharray:6 4;animation:isF 2.2s linear infinite}@keyframes isF{to{stroke-dashoffset:-20}}</style>'
    + '<defs><marker id="arIs" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#7C3AED"/></marker></defs>'
    + '<rect x="1" y="1" width="678" height="108" rx="12" fill="#FFFFFF" stroke="#CBD5E1"/>'
    + '<line x1="28" y1="54" x2="650" y2="54" stroke="#7C3AED" stroke-width="2" class="is-f" marker-end="url(#arIs)"/>'
    + '<rect x="16" y="24" width="144" height="60" rx="8" fill="#EFF6FF" stroke="#2563EB"/><text x="88" y="46" text-anchor="middle" fill="#1D4ED8" font-size="11" font-weight="700">1975: आर्यभट्ट</text><text x="88" y="66" text-anchor="middle" fill="#0F172A" font-size="10">भारताचा पहिला उपग्रह</text>'
    + '<rect x="182" y="24" width="144" height="60" rx="8" fill="#F0FDFA" stroke="#0D9488"/><text x="254" y="46" text-anchor="middle" fill="#0F766E" font-size="11" font-weight="700">2013: मंगळयान</text><text x="254" y="66" text-anchor="middle" fill="#0F172A" font-size="10">पहिल्याच प्रयत्नात यश</text>'
    + '<rect x="348" y="24" width="148" height="60" rx="8" fill="#FFFBEB" stroke="#D97706"/><text x="422" y="46" text-anchor="middle" fill="#B45309" font-size="11" font-weight="700">2023: चांद्रयान-३</text><text x="422" y="66" text-anchor="middle" fill="#0F172A" font-size="10">दक्षिण ध्रुव (शिवशक्ती)</text>'
    + '<rect x="518" y="24" width="146" height="60" rx="8" fill="#FEF2F2" stroke="#DC2626"/><text x="591" y="46" text-anchor="middle" fill="#B91C1C" font-size="11" font-weight="700">2023: आदित्य-L1</text><text x="591" y="66" text-anchor="middle" fill="#0F172A" font-size="10">सूर्य अभ्यास मोहीम</text>'
    + '</svg>';

  const DATA = {
    id: "vidnyan_07_pramukh_shodh_shastradnya",
    subject: "सामान्य विज्ञान",
    root: {
      title: "प्रमुख शोध व शास्त्रज्ञ",
      weight: "1–2 प्रश्न हमखास (पोलीस भरती)",
      svgIcon: "compass",
      diagramSvg: DIAGRAM_SVG,
      core: "जागतिक वैज्ञानिक शोध, वैद्यकीय शोध, भारताचे थोर शास्त्रज्ञ (रमण, भाभा, साराभाई, कलाम) आणि ISRO च्या ऐतिहासिक अंतराळ मोहिमा!"
    },
    branches: [
      {
        title: "१. भौतिकशास्त्र व अभियांत्रिकीमधील प्रमुख शोध",
        color: "#2563EB",
        svgIcon: "compass",
        nodes: [
          {
            title: "हमखास विचारल्या जाणाऱ्या शोध-शास्त्रज्ञ जोड्या",
            badge: "१००% हमखास",
            summary: "विजेचा बल्ब (एडिसन), वाफेचे इंजिन (जेम्स वॅट), विमान (राईट बंधू) आणि संगणक (चार्ल्स बॅबेज) हे पोलीस भरतीतील सदाबहार प्रश्न आहेत.",
            smartHint: "जोड्या: डायनामाईट = अल्फ्रेड नोबेल (यांच्याच नावाने नोबेल पुरस्कार!) | रेडियम = मेरी क्युरी (दोन क्षेत्रांत नोबेल) | सापेक्षतावाद (E=mc²) = अल्बर्ट आईन्स्टाईन.",
            weakSpotAlert: "रेडिओचा शोध मार्कोनीने लावला, तर टेलिव्हिजनचा शोध जॉन लोगी बेअर्ड (J. L. Baird) यांनी लावला — दोन्हीत गोंधळ करू नका!",
            rows: [
              ["विजेचा बल्ब / ग्रामोफोन", "थॉमस अल्वा एडिसन"],
              ["क्ष-किरणे (X-Rays)", "विल्हेम रोंटजेन (पहिले भौतिकशास्त्र नोबेल 1901)"],
              ["टेलीफोन / टेलिव्हिजन", "अलेक्झांडर ग्रॅहम बेल | जॉन लोगी बेअर्ड"],
              ["संगणकाचे जनक / WWW", "चार्ल्स बॅबेज | टिम बर्नर्स-ली"],
              ["डायनॅमो (विद्युत चुंबकीय प्रवर्तन)", "मायकेल फॅरेडे"]
            ],
            stepByStepExamples: [
              { word: "डायनामाईटचा शोध कोणी लावला?", reason: "ज्यांच्या मृत्युपत्रातून नोबेल पुरस्कार सुरू झाले -> उत्तर: अल्फ्रेड नोबेल." },
              { word: "क्ष-किरणांचा (X-rays) शोध कोणी लावला?", reason: "वैद्यकीय निदानातील क्रांती -> उत्तर: विल्हेम रोंटजेन." }
            ]
          }
        ]
      },
      {
        title: "२. वैद्यकशास्त्र व जीवशास्त्रातील क्रांतिकारी शोध",
        color: "#0D9488",
        svgIcon: "shield",
        nodes: [
          {
            title: "लसी, प्रतिजैविके व मानवी शरीराचे शोधक",
            badge: "पक्के गुण",
            summary: "१९२८ मध्ये अलेक्झांडर फ्लेमिंग यांनी 'पेनिसिलिन' हे जगातील पहिले प्रतिजैविक (Antibiotic) बुरशीपासून शोधून कोट्यवधी जीव वाचवले.",
            smartHint: "जोड्या: रक्ताभिसरण = विल्यम हार्वे | रक्तगट = कार्ल लँडस्टीनर | सूक्ष्मजीवशास्त्र = अँटोनी व्हॅन ल्युवेनहॉक | क्षयरोग जिवाणू = रॉबर्ट कॉक.",
            weakSpotAlert: "इन्सुलिनचा शोध बेंटिंग व बेस्ट यांनी लावला, तर मलेरिया डासामुळे होतो हे रोनाल्ड रॉस यांनी सिद्ध केले!",
            rows: [
              ["पेनिसिलिन (पहिले प्रतिजैविक)", "अलेक्झांडर फ्लेमिंग (1928)"],
              ["देवीची लस / रेबीज लस", "एडवर्ड जेन्नर | लुई पाश्चर"],
              ["पोलिओ लस (इंजेक्शन / थेंब)", "जोनास साल्क | अल्बर्ट सेबीन"],
              ["स्टेथोस्कोप (हृदयाचे ठोके)", "रेने लेनेक (Rene Laennec)"]
            ],
            stepByStepExamples: [
              { word: "जगातील पहिले प्रतिजैविक 'पेनिसिलिन' कोणी शोधले?", reason: "पेनिसिलियम बुरशीपासून -> उत्तर: अलेक्झांडर फ्लेमिंग." }
            ]
          }
        ]
      },
      {
        title: "३. थोर भारतीय शास्त्रज्ञ व त्यांचे योगदान",
        color: "#D97706",
        svgIcon: "target",
        nodes: [
          {
            title: "रमण, भाभा, साराभाई, जगदीशचंद्र बोस व डॉ. कलाम",
            badge: "१००% विचारले जाते",
            summary: "डॉ. सी. व्ही. रमण हे विज्ञानात नोबेल पुरस्कार (१९३० — रमण परिणाम) मिळवणारे पहिले भारतीय व पहिले आशियाई शास्त्रज्ञ होते.",
            smartHint: "जनक ट्रिक: अणुऊर्जा जनक = डॉ. होमी भाभा (BARC — ट्रॉम्बे, मुंबई) | अंतराळ जनक = डॉ. विक्रम साराभाई | मिसाईल मॅन = डॉ. कलाम | सुपर कॉम्प्युटर (परम) = डॉ. विजय भटकर (महाराष्ट्र!).",
            weakSpotAlert: "वनस्पतींना संवेदना असतात हे 'क्रेस्कोग्राफ' यंत्राद्वारे सर जगदीशचंद्र बोस यांनी सिद्ध केले!",
            rows: [
              ["डॉ. सी. व्ही. रमण", "रमण परिणाम (२८ फेब्रुवारी = राष्ट्रीय विज्ञान दिन) | नोबेल 1930"],
              ["डॉ. विजय भटकर (अकोला, MH)", "भारताचा पहिला महासंगणक 'परम-8000' (C-DAC, पुणे)"],
              ["डॉ. रघुनाथ माशेलकर / डॉ. जयंत नारळीकर", "रासायनिक अभियांत्रिकी (CSIR) | खगोलभौतिकशास्त्र (IUCAA, पुणे)"],
              ["सलीम अली (बर्डमॅन ऑफ इंडिया)", "भारताचे थोर पक्षीतज्ज्ञ"]
            ],
            stepByStepExamples: [
              { word: "भारताच्या पहिल्या 'परम' महासंगणकाचे जनक कोण?", reason: "C-DAC पुणे येथे निर्मिती -> उत्तर: डॉ. विजय भटकर." }
            ]
          }
        ]
      },
      {
        title: "४. ISRO, DRDO व भारताच्या अंतराळ मोहिमा",
        color: "#7C3AED",
        svgIcon: "layers",
        branchSvg: SVG_ISRO,
        nodes: [
          {
            title: "चांद्रयान-३, आदित्य-L1, गगनयान व भारतीय क्षेपणास्त्रे",
            badge: "चालू घडामोडी + विज्ञान",
            summary: "१५ ऑगस्ट १९६९ रोजी ISRO ची स्थापना झाली (मुख्यालय: बंगळुरू; प्रक्षेपण केंद्र: सतीश धवन, श्रीहरिकोटा). २३ ऑगस्ट २०२३ रोजी चांद्रयान-३ चंद्राच्या दक्षिण ध्रुवावर उतरले!",
            smartHint: "चांद्रयान-३ लँडिंग पॉइंट = 'शिवशक्ती पॉइंट' (२३ ऑगस्ट = राष्ट्रीय अंतराळ दिन!). DRDO स्थापना = 1958 (नवी दिल्ली).",
            weakSpotAlert: "चांद्रयान-३ च्या लँडरचे नाव 'विक्रम' आणि रोव्हरचे नाव 'प्रज्ञान' होते, तर रॉकेट LVM3-M4 होते!",
            rows: [
              ["चांद्रयान-३ (२३ ऑगस्ट २०२३)", "दक्षिण ध्रुवावर उतरणारा भारत जगातील पहिला देश!"],
              ["आदित्य-L1 (सप्टेंबर २०२३)", "भारताची पहिली सूर्य अभ्यास मोहीम"],
              ["गगनयान मोहीम", "भारताची पहिली मानवयुक्त अंतराळ मोहीम"],
              ["बॅलिस्टिक क्षेपणास्त्रे (PATNA)", "पृथ्वी, अग्नी, त्रिशूल, नाग (रणगाडाविरोधी), आकाश"]
            ],
            stepByStepExamples: [
              { word: "दरवर्षी 'राष्ट्रीय अंतराळ दिन' (National Space Day) कधी साजरा केला जातो?", reason: "चांद्रयान-३ च्या यशस्वी लँडिंगच्या स्मरणार्थ -> उत्तर: २३ ऑगस्ट." }
            ]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "डॉ. होमी भाभा vs डॉ. विक्रम साराभाई",
        leftTitle: "डॉ. होमी जहांगीर भाभा",
        rightTitle: "डॉ. विक्रम साराभाई",
        rows: [
          ["प्रमुख ओळख", "भारतीय अणुऊर्जा कार्यक्रमाचे जनक", "भारतीय अंतराळ कार्यक्रमाचे जनक"],
          ["प्रमुख संस्था", "BARC (भाभा अणुसंशोधन केंद्र, मुंबई)", "ISRO (बंगळुरू — १९६९)"]
        ],
        takeaway: "भाभा = अणुऊर्जा (BARC) | साराभाई = अंतराळ (ISRO)!"
      }
    ],
    quickCheck: [
      {
        q: "चांद्रयान-३ चंद्रावर उतरल्याच्या स्मरणार्थ 'राष्ट्रीय अंतराळ दिन' कधी साजरा केला जातो? (पोलीस भरती PYQ)",
        o: ["१५ ऑगस्ट", "२३ ऑगस्ट", "२८ फेब्रुवारी", "२ ऑक्टोबर"],
        a: 1,
        hint: "ऑगस्ट २०२३ मध्ये चंद्राच्या दक्षिण ध्रुवावर 'विक्रम' लँडर उतरले.",
        e: "२३ ऑगस्ट हा राष्ट्रीय अंतराळ दिन म्हणून साजरा होतो.",
        explanation: "२३ ऑगस्ट २०२३ रोजी चांद्रयान-३ यशस्वीरीत्या चंद्राच्या दक्षिण ध्रुवावर (शिवशक्ती पॉइंट) उतरले."
      },
      {
        q: "पेनिसिलिन या जगातील पहिल्या प्रतिजैविकाचा (Antibiotic) शोध कोणी लावला?",
        o: ["एडवर्ड जेन्नर", "लुई पाश्चर", "अलेक्झांडर फ्लेमिंग", "विल्यम हार्वे"],
        a: 2,
        hint: "१९२८ मध्ये पेनिसिलियम बुरशीपासून शोध लावला.",
        e: "अलेक्झांडर फ्लेमिंग यांनी पेनिसिलिनचा शोध लावला.",
        explanation: "सर अलेक्झांडर फ्लेमिंग यांनी १९२८ मध्ये पेनिसिलिन हे पहिले प्रतिजैविक शोधले."
      },
      {
        q: "भारताच्या पहिल्या 'परम' (PARAM) महासंगणकाचे जनक कोण आहेत?",
        o: ["डॉ. होमी भाभा", "डॉ. विजय भटकर", "डॉ. ए. पी. जे. अब्दुल कलाम", "डॉ. विक्रम साराभाई"],
        a: 1,
        hint: "महाराष्ट्राचे सुपुत्र — C-DAC पुणे येथील शास्त्रज्ञ.",
        e: "डॉ. विजय भटकर हे भारताच्या सुपर कॉम्प्युटरचे जनक आहेत.",
        explanation: "डॉ. विजय भटकर यांच्या नेतृत्वाखाली १९९१ मध्ये पुण्यात 'परम-8000' महासंगणक तयार झाला."
      },
      {
        q: "भारतीय अंतराळ संशोधन संस्थेचे (ISRO) मुख्यालय कोठे आहे?",
        o: ["मुंबई", "नवी दिल्ली", "बंगळुरू", "हैदराबाद"],
        a: 2,
        hint: "कर्नाटकची राजधानी (भारताची सिलिकॉन व्हॅली).",
        e: "ISRO चे मुख्यालय बंगळुरू येथे आहे (स्थापना: १५ ऑगस्ट १९६९).",
        explanation: "ISRO चे मुख्यालय बंगळुरू येथे असून प्रक्षेपण केंद्र श्रीहरिकोटा (आंध्र प्रदेश) येथे आहे."
      },
      {
        q: "वनस्पतींनाही संवेदना असतात हे सिद्ध करणारे 'क्रेस्कोग्राफ' यंत्र कोणी शोधले?",
        o: ["सी. व्ही. रमण", "जगदीशचंद्र बोस", "हरगोविंद खुराणा", "सत्येंद्रनाथ बोस"],
        a: 1,
        hint: "थोर भारतीय वनस्पती व भौतिकशास्त्रज्ञ.",
        e: "सर जगदीशचंद्र बोस यांनी क्रेस्कोग्राफचा शोध लावला.",
        explanation: "जगदीशचंद्र बोस यांनी क्रेस्कोग्राफ यंत्राद्वारे वनस्पतींची वाढ व संवेदना मोजल्या."
      },
      {
        q: "भारतीय अणुऊर्जा कार्यक्रमाचे जनक म्हणून कोणाला ओळखले जाते?",
        o: ["डॉ. विक्रम साराभाई", "डॉ. होमी जहांगीर भाभा", "डॉ. सी. व्ही. रमण", "डॉ. सतीश धवन"],
        a: 1,
        hint: "मुंबईतील ट्रॉम्बे येथील BARC त्यांच्याच नावाने आहे.",
        e: "डॉ. होमी जहांगीर भाभा यांना भारतीय अणुऊर्जेचे जनक म्हणतात.",
        explanation: "डॉ. होमी भाभा यांनी भारताच्या अणुऊर्जा कार्यक्रमाचा पाया रचला."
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
