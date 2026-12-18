/* ============================================================
   05_arogya_rog_lasikaran.js — पोलीस भरती | सामान्य विज्ञान | प्रकरण ५
   आरोग्य, रोग व लसीकरण — Animated Pathogen & Vaccine SVG Mind-Map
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

  /* HERO ANIMATED SVG: 4 PATHOGEN CATEGORIES & VACCINES */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 215" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<style>.dg-f{stroke-dasharray:7 4;animation:dgF 2.4s linear infinite}@keyframes dgF{to{stroke-dashoffset:-22}}</style>'
    + '<defs><marker id="arDg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#DC2626"/></marker></defs>'
    + '<rect x="1" y="1" width="698" height="213" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="23" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">आरोग्य, रोग व लसीकरण — रोगकारक सूक्ष्मजीवांचे ४ मुख्य गट</text>'
    + '<rect x="18" y="40" width="156" height="114" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.6"/>'
    + '<text x="96" y="60" text-anchor="middle" fill="#B91C1C" font-size="12" font-weight="700">१. जिवाणू (Bacteria)</text>'
    + '<text x="96" y="80" text-anchor="middle" fill="#0F172A" font-size="10.5">क्षयरोग (TB) — BCG</text>'
    + '<text x="96" y="98" text-anchor="middle" fill="#0F172A" font-size="10.5">टायफॉईड | कॉलरा</text>'
    + '<text x="96" y="116" text-anchor="middle" fill="#0F172A" font-size="10.5">धनुर्वात | कुष्ठरोग</text>'
    + '<text x="96" y="138" text-anchor="middle" fill="#B91C1C" font-size="10" font-weight="700">उपचार: प्रतिजैविके</text>'
    + '<rect x="188" y="40" width="156" height="114" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.6"/>'
    + '<text x="266" y="60" text-anchor="middle" fill="#1D4ED8" font-size="12" font-weight="700">२. विषाणू (Virus)</text>'
    + '<text x="266" y="80" text-anchor="middle" fill="#0F172A" font-size="10.5">एड्स (HIV) — ELISA</text>'
    + '<text x="266" y="98" text-anchor="middle" fill="#0F172A" font-size="10.5">पोलिओ | रेबीज | गोवर</text>'
    + '<text x="266" y="116" text-anchor="middle" fill="#0F172A" font-size="10.5">डेंग्यू | कावीळ | कोरोना</text>'
    + '<text x="266" y="138" text-anchor="middle" fill="#1D4ED8" font-size="10" font-weight="700">अँटिबायोटिक चालत नाही</text>'
    + '<rect x="358" y="40" width="156" height="114" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.6"/>'
    + '<text x="436" y="60" text-anchor="middle" fill="#B45309" font-size="12" font-weight="700">३. आदिजीव (Protozoa)</text>'
    + '<text x="436" y="80" text-anchor="middle" fill="#0F172A" font-size="10.5">हिवताप (Malaria)</text>'
    + '<text x="436" y="98" text-anchor="middle" fill="#0F172A" font-size="10.5">प्लाझमोडियम + अ‍ॅनोफिलिस</text>'
    + '<text x="436" y="116" text-anchor="middle" fill="#0F172A" font-size="10.5">काला-अझार | निद्रारोग</text>'
    + '<text x="436" y="138" text-anchor="middle" fill="#B45309" font-size="10" font-weight="700">औषध: क्विनाईन</text>'
    + '<rect x="528" y="40" width="154" height="114" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.6"/>'
    + '<text x="605" y="60" text-anchor="middle" fill="#0F766E" font-size="12" font-weight="700">४. कवक व कृमी</text>'
    + '<text x="605" y="80" text-anchor="middle" fill="#0F172A" font-size="10.5">गजकर्ण (Ringworm)</text>'
    + '<text x="605" y="98" text-anchor="middle" fill="#0F172A" font-size="10.5">हत्तीरोग (Filaria)</text>'
    + '<text x="605" y="116" text-anchor="middle" fill="#0F172A" font-size="10.5">क्युलेक्स डासामुळे</text>'
    + '<text x="605" y="138" text-anchor="middle" fill="#0F766E" font-size="10" font-weight="700">अ‍ॅथलीट फूट (कवक)</text>'
    + '<line x1="34" y1="168" x2="666" y2="168" stroke="#DC2626" stroke-width="2" class="dg-f" marker-end="url(#arDg)"/>'
    + '<text x="350" y="192" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="700">डास ट्रिक: अ‍ॅनोफिलिस -> मलेरिया | एडीस इजिप्ती -> डेंग्यू व चिकुनगुनिया | क्युलेक्स -> हत्तीरोग!</text>'
    + '</svg>';

  /* BRANCH SVG: VACCINES & TESTS */
  const SVG_VACCINE = '<svg viewBox="0 0 680 110" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="1" y="1" width="678" height="108" rx="12" fill="#FFFFFF" stroke="#CBD5E1"/>'
    + '<rect x="14" y="16" width="154" height="76" rx="9" fill="#EFF6FF" stroke="#2563EB"/><text x="91" y="38" text-anchor="middle" fill="#1D4ED8" font-size="12" font-weight="700">BCG लस</text><text x="91" y="58" text-anchor="middle" fill="#0F172A" font-size="10.5">क्षयरोग (TB)</text><text x="91" y="76" text-anchor="middle" fill="#475569" font-size="10">जन्मतः दिली जाते</text>'
    + '<rect x="180" y="16" width="154" height="76" rx="9" fill="#F0FDFA" stroke="#0D9488"/><text x="257" y="38" text-anchor="middle" fill="#0F766E" font-size="12" font-weight="700">DPT (त्रिगुणी लस)</text><text x="257" y="58" text-anchor="middle" fill="#0F172A" font-size="10.5">घटसर्प + डांग्या खोकला</text><text x="257" y="76" text-anchor="middle" fill="#475569" font-size="10">+ धनुर्वात (Tetanus)</text>'
    + '<rect x="346" y="16" width="154" height="76" rx="9" fill="#FFFBEB" stroke="#D97706"/><text x="423" y="38" text-anchor="middle" fill="#B45309" font-size="12" font-weight="700">ELISA / Western</text><text x="423" y="58" text-anchor="middle" fill="#0F172A" font-size="10.5">एड्स (HIV) चाचणी</text><text x="423" y="76" text-anchor="middle" fill="#475569" font-size="10">१ डिसेंबर: एड्स दिन</text>'
    + '<rect x="512" y="16" width="154" height="76" rx="9" fill="#FEF2F2" stroke="#DC2626"/><text x="589" y="38" text-anchor="middle" fill="#B91C1C" font-size="12" font-weight="700">Widal / DOTS</text><text x="589" y="58" text-anchor="middle" fill="#0F172A" font-size="10.5">विडाल चाचणी: टायफॉईड</text><text x="589" y="76" text-anchor="middle" fill="#475569" font-size="10">DOTS उपचार: क्षयरोग</text>'
    + '</svg>';

  const DATA = {
    id: "vidnyan_05_arogya_rog_lasikaran",
    subject: "सामान्य विज्ञान",
    root: {
      title: "आरोग्य, रोग व लसीकरण",
      weight: "2–3 प्रश्न हमखास (पोलीस भरती)",
      svgIcon: "shield",
      diagramSvg: DIAGRAM_SVG,
      core: "जिवाणूजन्य, विषाणूजन्य व आदिजीवजन्य रोग, डास-रोग जोड्या, प्रमुख निदान चाचण्या (ELISA, Widal) आणि लसीकरण (BCG, DPT, Polio)!"
    },
    branches: [
      {
        title: "१. जिवाणूजन्य रोग (Bacterial Diseases)",
        color: "#DC2626",
        svgIcon: "alert",
        nodes: [
          {
            title: "TB, टायफॉईड, कॉलरा, कुष्ठरोग व प्लेग",
            badge: "१००% हमखास",
            summary: "जिवाणूजन्य रोगांवर प्रतिजैविके (Antibiotics — उदा. पेनिसिलिन) प्रभावी ठरतात. क्षयरोग (TB) हा मायकोबॅक्टेरियम ट्यूबरक्युलॉसिस जिवाणूमुळे होतो.",
            smartHint: "जिवाणू रोग ट्रिक: 'क्ष-टा-कॉ-ध-कु-प्ले' -> क्षयरोग (TB), टायफॉईड, कॉलरा, धनुर्वात, कुष्ठरोग, प्लेग.",
            weakSpotAlert: "क्षयरोगाचा उपचार 'DOTS' आहे आणि लस 'BCG' आहे! तर टायफॉईडची चाचणी 'विडाल (Widal Test)' आहे (साल्मोनेला टायफी जिवाणू).",
            rows: [
              ["क्षयरोग (TB — फुफ्फुसे)", "मायकोबॅक्टेरियम ट्यूबरक्युलॉसिस | लस: BCG | उपचार: DOTS"],
              ["टायफॉईड (विषमज्वर)", "साल्मोनेला टायफी (दूषित पाणी) | चाचणी: Widal Test"],
              ["कॉलरा (पटकी)", "व्हिब्रिओ कॉलरी (दूषित पाणी/अन्न)"],
              ["कुष्ठरोग (Leprosy)", "मायकोबॅक्टेरियम लेप्री | उपचार: MDT (Multi-Drug Therapy)"],
              ["धनुर्वात (Tetanus)", "क्लॉस्ट्रिडियम टिटॅनी (गंजलेले लोखंड/जखम)"]
            ],
            stepByStepExamples: [
              { word: "विडाल चाचणी (Widal Test) कोणत्या रोगाच्या निदानासाठी करतात?", reason: "साल्मोनेला टायफी शोधण्यासाठी -> उत्तर: टायफॉईड (विषमज्वर)." },
              { word: "DOTS ही उपचार पद्धती कोणत्या रोगासाठी वापरली जाते?", reason: "Directly Observed Treatment Short-course -> उत्तर: क्षयरोग (TB)." }
            ]
          }
        ]
      },
      {
        title: "२. विषाणूजन्य रोग (Viral Diseases)",
        color: "#2563EB",
        svgIcon: "branch",
        nodes: [
          {
            title: "एड्स (HIV), पोलिओ, रेबीज, डेंग्यू व कावीळ",
            badge: "हमखास १ प्रश्न",
            summary: "विषाणू हा सजीव व निर्जीव यांमधील दुवा आहे. एड्स (AIDS) मध्ये HIV विषाणू पांढऱ्या रक्तपेशींवर (T-Lymphocytes) हल्ला करून प्रतिकारशक्ती संपवतो.",
            smartHint: "रेबीज (जलसंत्रास / Hydrophobia) = पिसाळलेला कुत्रा चावल्याने (शोध: लुई पाश्चर). कावीळ (Hepatitis) = यकृताचा (Liver) रोग!",
            weakSpotAlert: "डेंग्यू हा जिवाणू नाही तर 'विषाणूजन्य' रोग आहे आणि तो 'एडीस इजिप्ती' (मादी डास — स्वच्छ पाण्यात वाढतो) मुळे होतो, ज्यात प्लेटलेट्स (रक्तबिंबिका) वेगाने कमी होतात!",
            rows: [
              ["एड्स (AIDS — HIV)", "चाचणी: ELISA व Western Blot | जागतिक एड्स दिन: १ डिसेंबर"],
              ["पोलिओ (चेतासंस्था)", "लस: जोनास साल्क (इंजेक्शन) व अल्बर्ट सेबीन (तोंडावाटे थेंब)"],
              ["डेंग्यू (हाडमोड्या ताप)", "एडीस इजिप्ती डास — रक्तातील प्लेटलेट्स कमी होतात"],
              ["देवी (Smallpox)", "जगातून पूर्णपणे निर्मूलन झालेला रोग (लस: एडवर्ड जेन्नर)"]
            ],
            stepByStepExamples: [
              { word: "एड्सच्या निदानासाठी कोणती प्राथमिक चाचणी करतात?", reason: "HIV प्रतिपिंडे तपासणारी चाचणी -> उत्तर: ELISA टेस्ट." },
              { word: "कावीळ (Jaundice / Hepatitis) मध्ये शरीराचा कोणता अवयव बाधित होतो?", reason: "बिलिरुबिनचे प्रमाण वाढते -> उत्तर: यकृत (Liver)." }
            ]
          }
        ]
      },
      {
        title: "३. आदिजीवजन्य (मलेरिया) व असंसर्गजन्य रोग",
        color: "#D97706",
        svgIcon: "target",
        nodes: [
          {
            title: "मलेरिया, मधुमेह, कर्करोग व आनुवंशिक रोग",
            badge: "सुपर हिट PYQ",
            summary: "हिवताप (Malaria) हा प्लाझमोडियम आदिजीवामुळे होतो आणि त्याचा प्रसार अ‍ॅनोफिलिस मादी डासामुळे होतो (शोध: रोनाल्ड रॉस).",
            smartHint: "मलेरिया औषध = क्विनाईन (सिंकोना झाडाच्या सालीपासून). हिमोफिलिया (रक्त न गोठणे) व रंगांधळेपणा (लाल-हिरवा फरक न कळणे) हे आनुवंशिक रोग आहेत.",
            weakSpotAlert: "हिवताप (Malaria) हा विषाणू किंवा जिवाणू नाही तर 'आदिजीव' (Protozoa — प्लाझमोडियम) मुळे होतो!",
            rows: [
              ["हिवताप (Malaria)", "प्लाझमोडियम आदिजीव | वाहक: अ‍ॅनोफिलिस मादी डास | औषध: क्विनाईन"],
              ["हत्तीरोग (Filaria)", "वुचेरेरिया कृमी | वाहक: क्युलेक्स मादी डास"],
              ["कर्करोग (Cancer)", "पेशींची अनियंत्रित वाढ | अभ्यास: ऑन्कॉलॉजी | उपचार: कोबाल्ट-60"],
              ["रंगांधळेपणा (Color Blindness)", "आनुवंशिक रोग — लाल व हिरव्या रंगात फरक कळत नाही"]
            ],
            stepByStepExamples: [
              { word: "मलेरियावरील 'क्विनाईन' हे औषध कोणत्या झाडापासून मिळते?", reason: "नैसर्गिक वनस्पती स्रोत -> उत्तर: सिंकोना झाडाची साल." },
              { word: "कर्करोगाच्या (Cancer) उपचारात कोणते समस्थानिक वापरतात?", reason: "गॅमा किरणोत्सारासाठी -> उत्तर: कोबाल्ट-60." }
            ]
          }
        ]
      },
      {
        title: "४. लसीकरण व राष्ट्रीय आरोग्य कार्यक्रम",
        color: "#0D9488",
        svgIcon: "shield",
        branchSvg: SVG_VACCINE,
        nodes: [
          {
            title: "BCG, DPT, MMR, पल्स पोलिओ व मिशन इंद्रधनुष्य",
            badge: "हमखास प्रश्न",
            summary: "लसीकरणाचे जनक एडवर्ड जेन्नर (देवीची लस, 1796) आहेत. भारतात १९९५ पासून 'पल्स पोलिओ' मोहीम सुरू झाली व २०१४ मध्ये भारत पोलिओमुक्त घोषित झाला!",
            smartHint: "DPT (त्रिगुणी लस) = Diphtheria (घटसर्प) + Pertussis (डांग्या खोकला) + Tetanus (धनुर्वात). MMR = गोवर, गालगुंड, रुबेला.",
            weakSpotAlert: "'मिशन इंद्रधनुष्य' हे हवामानाशी नाही तर 'लहान मुलांच्या संपूर्ण लसीकरणाशी' (२५ डिसेंबर २०१४) संबंधित आहे!",
            rows: [
              ["भारताची पोलिओमुक्ती", "मार्च 2014 (WHO कडून प्रमाणपत्र)"],
              ["मिशन इंद्रधनुष्य", "बालकांचे संपूर्ण लसीकरण (भारत सरकार योजना)"],
              ["पहिली प्रतिजैविक (Antibiotic)", "पेनिसिलिन — अलेक्झांडर फ्लेमिंग (1928)"]
            ],
            stepByStepExamples: [
              { word: "त्रिगुणी लस (DPT) कोणत्या तीन रोगांपासून संरक्षण देते?", reason: "D=घटसर्प, P=डांग्या खोकला, T=धनुर्वात." }
            ]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "डास आणि त्यांच्यामुळे होणारे रोग (१००% गोंधळ संपवा)",
        leftTitle: "डासाचा प्रकार (मादी)",
        rightTitle: "होणारा रोग",
        rows: [
          ["अ‍ॅनोफिलिस (Anopheles)", "हिवताप (Malaria — प्लाझमोडियम आदिजीव)"],
          ["एडीस इजिप्ती (Aedes Aegypti)", "डेंग्यू, चिकुनगुनिया, झिका (विषाणू)"],
          ["क्युलेक्स (Culex)", "हत्तीरोग (Filariasis — कृमी)"]
        ],
        takeaway: "अ‍ॅनोफिलिस = मलेरिया | एडीस = डेंग्यू | क्युलेक्स = हत्तीरोग!"
      }
    ],
    quickCheck: [
      {
        q: "क्षयरोगाच्या (TB) प्रतिबंधासाठी कोणती लस दिली जाते? (पोलीस भरती PYQ)",
        o: ["DPT", "BCG", "MMR", "OPV"],
        a: 1,
        hint: "बाळाच्या जन्मानंतर लगेच दिली जाणारी लस.",
        e: "BCG ही लस क्षयरोगासाठी (TB) दिली जाते.",
        explanation: "BCG (Bacillus Calmette-Guerin) लस क्षयरोग प्रतिबंधासाठी दिली जाते."
      },
      {
        q: "डेंग्यू या रोगाचा प्रसार कोणत्या डासामुळे होतो?",
        o: ["अ‍ॅनोफिलिस", "एडीस इजिप्ती", "क्युलेक्स", "घरमाशी"],
        a: 1,
        hint: "हा डास स्वच्छ साठलेल्या पाण्यात वाढतो आणि दिवसा चावतो.",
        e: "एडीस इजिप्ती मादी डासामुळे डेंग्यू व चिकुनगुनिया होतो.",
        explanation: "एडीस इजिप्ती डासामुळे डेंग्यू (विषाणूजन्य) होतो व रक्तातील प्लेटलेट्स कमी होतात."
      },
      {
        q: "'ELISA' ही निदान चाचणी कोणत्या रोगासाठी केली जाते?",
        o: ["टायफॉईड", "क्षयरोग", "एड्स (HIV)", "मलेरिया"],
        a: 2,
        hint: "HIV विषाणूचा संसर्ग तपासण्याची चाचणी.",
        e: "ELISA चाचणी एड्स (HIV) निदानासाठी करतात.",
        explanation: "एड्ससाठी ELISA टेस्ट, तर टायफॉईडसाठी Widal टेस्ट केली जाते."
      },
      {
        q: "हिवताप (Malaria) हा रोग खालीलपैकी कोणत्या सूक्ष्मजीवामुळे होतो?",
        o: ["जिवाणू", "विषाणू", "आदिजीव (Protozoa)", "कवक"],
        a: 2,
        hint: "प्लाझमोडियम नावाचा एकपेशीय सूक्ष्मजीव.",
        e: "हिवताप प्लाझमोडियम या आदिजीवामुळे (Protozoa) होतो.",
        explanation: "प्लाझमोडियम आदिजीवाचा प्रसार अ‍ॅनोफिलिस मादी डासामार्फत होतो."
      },
      {
        q: "जगातील पहिली लस (देवीची लस) कोणी शोधून काढली?",
        o: ["लुई पाश्चर", "एडवर्ड जेन्नर", "अलेक्झांडर फ्लेमिंग", "रोनाल्ड रॉस"],
        a: 1,
        hint: "यांना 'लसीकरणाचे जनक' (Father of Vaccination) म्हणतात.",
        e: "एडवर्ड जेन्नर यांनी १७९६ मध्ये देवीची लस शोधली.",
        explanation: "एडवर्ड जेन्नर यांनी जगातील पहिली देवीची लस (Smallpox Vaccine) शोधली."
      },
      {
        q: "'मिशन इंद्रधनुष्य' हा भारत सरकारचा कार्यक्रम कशाशी संबंधित आहे?",
        o: ["हवामान अंदाज", "लहान मुलांचे लसीकरण", "नदी जोड प्रकल्प", "सौर ऊर्जा"],
        a: 1,
        hint: "७ प्रमुख आजारांपासून बालकांचे संरक्षण.",
        e: "मिशन इंद्रधनुष्य हे बालकांच्या संपूर्ण लसीकरणाशी संबंधित आहे.",
        explanation: "२५ डिसेंबर २०१४ रोजी लहान मुले व गर्भवती मातांच्या संपूर्ण लसीकरणासाठी मिशन इंद्रधनुष्य सुरू झाले."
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
