/* ============================================================
   08_static_gk.js — पोलीस भरती | सामान्य ज्ञान (GK) | प्रकरण ८
   Static GK (पुरस्कार, खेळ, राष्ट्रीय प्रतीके, दिनविशेष — Animated SVG)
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

  /* HERO ANIMATED AWARD HIERARCHY & NATIONAL/STATE SYMBOLS SVG */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 225" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<style>.st-f{stroke-dasharray:7 4;animation:stF 2.4s linear infinite}@keyframes stF{to{stroke-dashoffset:-22}}.st-g{animation:stG 2.8s ease-in-out infinite}@keyframes stG{0%,100%{stroke-opacity:1}50%{stroke-opacity:.45}}</style>'
    + '<defs><marker id="arSt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#D97706"/></marker></defs>'
    + '<rect x="1" y="1" width="698" height="223" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="23" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">Static GK — भारताचे सर्वोच्च पुरस्कार व राष्ट्रीय-राज्य प्रतीके</text>'
    + '<rect x="18" y="38" width="322" height="172" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.5"/>'
    + '<text x="179" y="56" text-anchor="middle" fill="#B45309" font-size="12" font-weight="700">नागरी पुरस्कार उतरता क्रम (1954 पासून)</text>'
    + '<rect x="74" y="66" width="210" height="28" rx="7" fill="#FFFFFF" stroke="#DC2626" stroke-width="1.8" class="st-g"/><text x="179" y="84" text-anchor="middle" fill="#B91C1C" font-size="11.5" font-weight="700">१. भारतरत्न (सर्वोच्च नागरी)</text>'
    + '<line x1="179" y1="94" x2="179" y2="104" stroke="#D97706" stroke-width="2" class="st-f" marker-end="url(#arSt)"/>'
    + '<rect x="64" y="106" width="230" height="26" rx="7" fill="#FFFFFF" stroke="#D97706"/><text x="179" y="123" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="700">२. पद्मविभूषण (दुसरा सर्वोच्च)</text>'
    + '<line x1="179" y1="132" x2="179" y2="142" stroke="#D97706" stroke-width="2" class="st-f" marker-end="url(#arSt)"/>'
    + '<rect x="54" y="144" width="250" height="26" rx="7" fill="#FFFFFF" stroke="#2563EB"/><text x="179" y="161" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="700">३. पद्मभूषण  ->  ४. पद्मश्री</text>'
    + '<text x="179" y="194" text-anchor="middle" fill="#475569" font-size="10.5" font-weight="700">लष्करी सर्वोच्च: परमवीर चक्र (युद्ध) | अशोक चक्र (शांतता)</text>'
    + '<rect x="356" y="38" width="326" height="172" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.5"/>'
    + '<text x="519" y="56" text-anchor="middle" fill="#1D4ED8" font-size="12" font-weight="700">भारत vs महाराष्ट्र राज्य प्रतीके (एका नजरेत)</text>'
    + '<rect x="372" y="66" width="142" height="130" rx="8" fill="#FFFFFF" stroke="#2563EB"/>'
    + '<text x="443" y="84" text-anchor="middle" fill="#1D4ED8" font-size="11.5" font-weight="700">भारत (राष्ट्रीय)</text>'
    + '<text x="443" y="104" text-anchor="middle" fill="#0F172A" font-size="10.5">प्राणी: वाघ | पक्षी: मोर</text>'
    + '<text x="443" y="124" text-anchor="middle" fill="#0F172A" font-size="10.5">फूल: कमळ | वृक्ष: वड</text>'
    + '<text x="443" y="144" text-anchor="middle" fill="#0F172A" font-size="10.5">नदी: गंगा | जलचर: डॉल्फिन</text>'
    + '<text x="443" y="164" text-anchor="middle" fill="#475569" font-size="10">राष्ट्रगीत: 52 सेकंद</text>'
    + '<rect x="526" y="66" width="142" height="130" rx="8" fill="#F0FDFA" stroke="#0D9488"/>'
    + '<text x="597" y="84" text-anchor="middle" fill="#0F766E" font-size="11.5" font-weight="700">महाराष्ट्र (राज्य)</text>'
    + '<text x="597" y="104" text-anchor="middle" fill="#0F172A" font-size="10.5">प्राणी: शेकरू (भीमाशंकर)</text>'
    + '<text x="597" y="124" text-anchor="middle" fill="#0F172A" font-size="10.5">पक्षी: हरियाल (कबुतर)</text>'
    + '<text x="597" y="144" text-anchor="middle" fill="#0F172A" font-size="10.5">फूल: ताम्हण (जारूळ)</text>'
    + '<text x="597" y="164" text-anchor="middle" fill="#0F172A" font-size="10.5">वृक्ष: आंबा | फुलपाखरू: ब्लू मॉर्मन</text>'
    + '<text x="597" y="184" text-anchor="middle" fill="#0F766E" font-size="10" font-weight="700">राज्यगीत: जय जय महाराष्ट्र माझा</text>'
    + '</svg>';

  /* BRANCH SVG: IMPORTANT DAYS & SPORTS HUB */
  const SVG_DAYS = '<svg viewBox="0 0 680 112" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="1" y="1" width="678" height="110" rx="12" fill="#FFFFFF" stroke="#CBD5E1"/>'
    + '<rect x="14" y="16" width="154" height="78" rx="9" fill="#EFF6FF" stroke="#2563EB"/><text x="91" y="38" text-anchor="middle" fill="#1D4ED8" font-size="11.5" font-weight="700">२८ फेब्रु. / २७ फेब्रु.</text><text x="91" y="58" text-anchor="middle" fill="#0F172A" font-size="10.5">28 फेब्रु: राष्ट्रीय विज्ञान दिन</text><text x="91" y="76" text-anchor="middle" fill="#475569" font-size="10">27 फेब्रु: मराठी भाषा गौरव</text>'
    + '<rect x="180" y="16" width="154" height="78" rx="9" fill="#F0FDFA" stroke="#0D9488"/><text x="257" y="38" text-anchor="middle" fill="#0F766E" font-size="11.5" font-weight="700">५ जून / २१ जून</text><text x="257" y="58" text-anchor="middle" fill="#0F172A" font-size="10.5">5 जून: जागतिक पर्यावरण</text><text x="257" y="76" text-anchor="middle" fill="#475569" font-size="10">21 जून: आंतरराष्ट्रीय योग</text>'
    + '<rect x="346" y="16" width="154" height="78" rx="9" fill="#FFFBEB" stroke="#D97706"/><text x="423" y="38" text-anchor="middle" fill="#B45309" font-size="11.5" font-weight="700">२९ ऑगस्ट / ५ सप्टें.</text><text x="423" y="58" text-anchor="middle" fill="#0F172A" font-size="10.5">29 ऑगस्ट: राष्ट्रीय क्रीडा</text><text x="423" y="76" text-anchor="middle" fill="#475569" font-size="10">5 सप्टें: राष्ट्रीय शिक्षक दिन</text>'
    + '<rect x="512" y="16" width="154" height="78" rx="9" fill="#FEF2F2" stroke="#DC2626"/><text x="589" y="38" text-anchor="middle" fill="#B91C1C" font-size="11.5" font-weight="700">२६ नोव्हें. / १० डिसें.</text><text x="589" y="58" text-anchor="middle" fill="#0F172A" font-size="10.5">26 नोव्हें: संविधान दिन</text><text x="589" y="76" text-anchor="middle" fill="#475569" font-size="10">10 डिसें: मानवाधिकार दिन</text>'
    + '</svg>';

  const DATA = {
    id: "gk_08_static_gk",
    subject: "सामान्य ज्ञान (GK)",
    root: {
      title: "Static GK (पुरस्कार, खेळ, राष्ट्रीय प्रतीके, दिनविशेष)",
      weight: "2–3 प्रश्न हमखास (पोलीस भरती)",
      svgIcon: "target",
      diagramSvg: DIAGRAM_SVG,
      core: "राष्ट्रीय व महाराष्ट्र प्रतीके, सर्वोच्च पुरस्कार (भारतरत्न ते ज्ञानपीठ), महत्त्वाचे दिनविशेष, खेळ व आंतरराष्ट्रीय संघटना — थेट पाठांतराचे पक्के गुण!"
    },
    branches: [
      {
        title: "१. प्रमुख राष्ट्रीय व आंतरराष्ट्रीय पुरस्कार",
        color: "#D97706",
        svgIcon: "target",
        nodes: [
          {
            title: "भारतरत्न, महाराष्ट्र भूषण, ज्ञानपीठ, नोबेल व क्रीडा पुरस्कार",
            badge: "१००% हमखास",
            summary: "भारतरत्न (1954) प्रथम सी. राजगोपालाचारी, डॉ. सर्वपल्ली राधाकृष्णन व डॉ. सी. व्ही. रमण यांना मिळाला. क्रीडा क्षेत्रातील सर्वोच्च पुरस्कार 'मेजर ध्यानचंद खेलरत्न' आहे.",
            smartHint: "चार मराठी ज्ञानपीठ विजेते ट्रिक: 'वि कु वि भा' -> वि. स. खांडेकर (1974), कुसुमाग्रज (1987), विंदा करंदीकर (2003), भालचंद्र नेमाडे (2014)!",
            weakSpotAlert: "अर्जुन पुरस्कार 'खेळाडूंना' दिला जातो, तर द्रोणाचार्य पुरस्कार 'क्रीडा प्रशिक्षकांना (Coaches)' दिला जातो — यात चुकू नका!",
            rows: [
              ["महाराष्ट्र भूषण पुरस्कार", "महाराष्ट्र राज्याचा सर्वोच्च नागरी पुरस्कार (1996, पहिले: पु. ल. देशपांडे)"],
              ["दादासाहेब फाळके पुरस्कार", "भारतीय चित्रपट क्षेत्रातील सर्वोच्च पुरस्कार (1969, पहिले: देविका राणी)"],
              ["नोबेल पुरस्कार (१९०१)", "अल्फ्रेड नोबेल — ६ क्षेत्रे (पहिले भारतीय: रवींद्रनाथ टागोर, 1913)"],
              ["रॅमन मॅगसेसे पुरस्कार", "आशियाचा नोबेल (पहिले भारतीय: आचार्य विनोबा भावे, 1958)"]
            ],
            stepByStepExamples: [
              { word: "२७ फेब्रुवारी -> कुसुमाग्रज जयंती -> मराठी भाषा गौरव दिन", reason: "परीक्षेत प्रश्न: मराठी भाषा गौरव दिन कोणाच्या जन्मदिनी साजरा होतो? -> उत्तर: वि. वा. शिरवाडकर (कुसुमाग्रज)." }
            ]
          }
        ]
      },
      {
        title: "२. महत्त्वाचे दिनविशेष (राष्ट्रीय व जागतिक)",
        color: "#2563EB",
        svgIcon: "compass",
        branchSvg: SVG_DAYS,
        nodes: [
          {
            title: "पोलीस भरतीतील सर्वाधिक रिपीट होणारे दिनविशेष",
            badge: "हमखास १ प्रश्न",
            summary: "प्रमुख दिनविशेषांच्या तारखा थेट १-ओळीच्या प्रश्नात विचारल्या जातात — विशेषतः जानेवारी ते डिसेंबरमधील विज्ञान, क्रीडा, मतदार व संविधान दिन.",
            smartHint: "जोड्या: 12 जाने. = राष्ट्रीय युवा दिन (स्वामी विवेकानंद), 25 जाने. = राष्ट्रीय मतदार दिन, 8 मार्च = आंतरराष्ट्रीय महिला दिन, 15 ऑक्टो. = वाचन प्रेरणा दिन (डॉ. कलाम).",
            weakSpotAlert: "राष्ट्रीय युवा दिन १२ जानेवारीला असतो, तर आंतरराष्ट्रीय युवा दिन १२ ऑगस्टला असतो! तसेच मराठी राजभाषा/गौरव दिन २७ फेब्रुवारीला असतो.",
            rows: [
              ["६ जानेवारी / १५ जानेवारी", "मराठी पत्रकार दिन | भारतीय लष्कर (Army) दिन"],
              ["२५ जानेवारी / ८ मार्च", "राष्ट्रीय मतदार दिन | आंतरराष्ट्रीय महिला दिन"],
              ["७ एप्रिल / १ मे", "जागतिक आरोग्य दिन | महाराष्ट्र व कामगार दिन"],
              ["१ डिसेंबर / ४ डिसेंबर", "जागतिक एड्स दिन | भारतीय नौदल (Navy) दिन"]
            ],
            stepByStepExamples: [
              { word: "२९ ऑगस्ट -> मेजर ध्यानचंद -> राष्ट्रीय क्रीडा दिन", reason: "परीक्षेत प्रश्न: राष्ट्रीय क्रीडा दिन कोणाच्या स्मरणार्थ साजरा होतो? -> उत्तर: मेजर ध्यानचंद (हॉकीचे जादूगार)." }
            ]
          }
        ]
      },
      {
        title: "३. खेळ, ट्रॉफी व ऑलिम्पिक (Sports GK)",
        color: "#0D9488",
        svgIcon: "shield",
        nodes: [
          {
            title: "प्रमुख खेळांचे चषक, खेळाडू संख्या व ऑलिम्पिक फॅक्ट्स",
            badge: "सोपे गुण",
            summary: "भारतासाठी वैयक्तिक ऑलिम्पिक पदक जिंकणारे पहिले खेळाडू खाशाबा जाधव (१९५२, कुस्ती — सातारा, महाराष्ट्र) होते, तर पहिले सुवर्ण अभिनव बिंद्रा (२००८) व अ‍ॅथलेटिक्समध्ये नीरज चोप्रा (२०२१) यांनी जिंकले.",
            smartHint: "चषक ट्रिक: रणजी/देवधर/दिलीप = क्रिकेट | संतोष/ड्युरंड/सुब्रतो = फुटबॉल | आगाखान/ध्यानचंद = हॉकी | थॉमस/उबेर = बॅडमिंटन | डेव्हिस = टेनिस.",
            weakSpotAlert: "ऑलिम्पिक ध्वजातील ५ वर्तुळे ५ खंडांचे प्रतीक आहेत (निळा, पिवळा, काळा, हिरवा, लाल). राष्ट्रध्वज तिरंग्याचे लांबी:रुंदी प्रमाण 3:2 आहे!",
            rows: [
              ["खेळाडू संख्या (एका संघात)", "क्रिकेट/फुटबॉल/हॉकी: 11 | खो-खो: 9 | कबड्डी: 7 | व्हॉलीबॉल: 6 | बास्केटबॉल: 5"],
              ["खाशाबा जाधव (महाराष्ट्र)", "१९५२ हेलसिंकी ऑलिम्पिक — कुस्ती कांस्य (पहिले वैयक्तिक पदक)"],
              ["महाराष्ट्राचा राज्य खेळ", "कबड्डी | महाराष्ट्र केसरी: कुस्ती स्पर्धा"]
            ],
            stepByStepExamples: [
              { word: "संतोष ट्रॉफी / ड्युरंड कप -> फुटबॉल", reason: "परीक्षेत प्रश्न: संतोष ट्रॉफी कोणत्या खेळाशी संबंधित आहे? -> उत्तर: फुटबॉल." }
            ]
          }
        ]
      },
      {
        title: "४. आंतरराष्ट्रीय संघटना, मुख्यालये व प्रसिद्ध पुस्तके",
        color: "#7C3AED",
        svgIcon: "book",
        nodes: [
          {
            title: "UNO, WHO, UNESCO व मराठी-भारतीय क्लासिक पुस्तके",
            badge: "पक्के गुण",
            summary: "संयुक्त राष्ट्र संघाची (UNO) स्थापना २४ ऑक्टोबर १९४५ रोजी झाली असून मुख्यालय न्यूयॉर्क येथे आहे. WHO व WTO चे मुख्यालय जिनिव्हा (स्वित्झर्लंड) येथे आहे.",
            smartHint: "मुख्यालय ट्रिक: UN/UNICEF = न्यूयॉर्क | WHO/WTO/ILO = जिनिव्हा | UNESCO = पॅरिस | आंतरराष्ट्रीय न्यायालय (ICJ) = द हेग (नेदरलँड्स) | ISRO = बंगळुरू.",
            weakSpotAlert: "सामान्यतः सर्व जागतिक आरोग्य/व्यापार संस्था जिनिव्हामध्ये आहेत, पण UNESCO पॅरिसमध्ये आणि IMF/World Bank वॉशिंग्टन डी.सी. मध्ये आहेत!",
            rows: [
              ["ययाती / मृत्युंजय / छावा", "वि. स. खांडेकर | शिवाजी सावंत (मृत्युंजय व छावा दोन्ही!)"],
              ["श्यामची आई / अग्निपंख", "साने गुरुजी | डॉ. ए. पी. जे. अब्दुल कलाम"],
              ["डिस्कव्हरी ऑफ इंडिया / गीतांजली", "पं. जवाहरलाल नेहरू | रवींद्रनाथ टागोर"]
            ],
            stepByStepExamples: [
              { word: "मृत्युंजय & छावा -> शिवाजी सावंत | श्रीमान योगी -> रणजित देसाई", reason: "परीक्षेत प्रश्न: 'छावा' या ऐतिहासिक कादंबरीचे लेखक कोण? -> उत्तर: शिवाजी सावंत." }
            ]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "राष्ट्रगीत vs राष्ट्रगान (गोंधळ टाळा)",
        leftTitle: "राष्ट्रगीत (जन गण मन)",
        rightTitle: "राष्ट्रगान / राष्ट्रीय गीत (वंदे मातरम)",
        rows: [
          ["लेखक", "रवींद्रनाथ टागोर", "बंकिमचंद्र चटर्जी (आनंदमठ कादंबरी)"],
          ["गायन कालावधी", "52 सेकंद (संक्षिप्त 20 सेकंद)", "65 सेकंद"],
          ["मान्यता", "२४ जानेवारी १९५०", "२४ जानेवारी १९५०"]
        ],
        takeaway: "जन गण मन = रवींद्रनाथ टागोर (52 से.) | वंदे मातरम = बंकिमचंद्र चटर्जी (आनंदमठ)!"
      }
    ],
    quickCheck: [
      {
        q: "महाराष्ट्राचा राज्यप्राणी 'शेकरू' (उडती खार) कोणत्या अभयारण्यात आढळते? (पोलीस भरती PYQ)",
        o: ["ताडोबा", "भीमाशंकर", "राधानगरी", "मेळघाट"],
        a: 1,
        hint: "पुणे जिल्ह्यातील सह्याद्रीतील प्रसिद्ध ज्योतिर्लिंग व अभयारण्य.",
        e: "शेकरू हे भीमाशंकर अभयारण्यात (पुणे) आढळते.",
        explanation: "महाराष्ट्राचा राज्यप्राणी शेकरू (मोठी खार) मुख्यतः भीमाशंकर अभयारण्यात (पुणे) आढळतो."
      },
      {
        q: "भारतासाठी वैयक्तिक ऑलिम्पिक पदक जिंकणारे पहिले भारतीय खेळाडू कोण?",
        o: ["मिल्खा सिंग", "खाशाबा जाधव", "अभिनव बिंद्रा", "मेजर ध्यानचंद"],
        a: 1,
        hint: "१९५२ हेलसिंकी ऑलिम्पिक, कुस्ती — सातारा जिल्हा!",
        e: "खाशाबा जाधव यांनी १९५२ मध्ये कुस्तीत कांस्यपदक जिंकले.",
        explanation: "खाशाबा दादासाहेब जाधव (सातारा) यांनी १९५२ च्या हेलसिंकी ऑलिम्पिकमध्ये कुस्तीत भारताचे पहिले वैयक्तिक पदक जिंकले."
      },
      {
        q: "मराठी साहित्यासाठी पहिला 'ज्ञानपीठ पुरस्कार' (१९७४) कोणाला मिळाला?",
        o: ["कुसुमाग्रज", "वि. स. खांडेकर", "विंदा करंदीकर", "भालचंद्र नेमाडे"],
        a: 1,
        hint: "'ययाती' कादंबरीचे प्रसिद्ध लेखक.",
        e: "वि. स. खांडेकर यांना 'ययाती'साठी १९७४ मध्ये पहिला मराठी ज्ञानपीठ मिळाला.",
        explanation: "वि. स. खांडेकर (1974) हे ज्ञानपीठ पुरस्कार मिळवणारे पहिले मराठी साहित्यिक आहेत."
      },
      {
        q: "जागतिक आरोग्य संघटना (WHO) चे मुख्यालय कोठे आहे?",
        o: ["न्यूयॉर्क", "पॅरिस", "जिनिव्हा", "वॉशिंग्टन"],
        a: 2,
        hint: "स्वित्झर्लंडमधील प्रसिद्ध शहर.",
        e: "WHO चे मुख्यालय जिनिव्हा (स्वित्झर्लंड) येथे आहे.",
        explanation: "WHO, WTO व ILO या संघटनांची मुख्यालये जिनिव्हा (स्वित्झर्लंड) येथे आहेत."
      },
      {
        q: "दरवर्षी 'राष्ट्रीय विज्ञान दिन' कधी साजरा केला जातो?",
        o: ["२७ फेब्रुवारी", "२८ फेब्रुवारी", "५ जून", "२९ ऑगस्ट"],
        a: 1,
        hint: "डॉ. सी. व्ही. रमण यांच्या 'रमण परिणाम' शोधाच्या स्मरणार्थ.",
        e: "२८ फेब्रुवारी हा राष्ट्रीय विज्ञान दिन म्हणून साजरा केला जातो.",
        explanation: "२८ फेब्रुवारी १९२८ रोजी डॉ. सी. व्ही. रमण यांनी रमण परिणाम शोधला, म्हणून २८ फेब्रुवारी विज्ञान दिन असतो."
      },
      {
        q: "'संतोष ट्रॉफी' ही स्पर्धा कोणत्या खेळाशी संबंधित आहे?",
        o: ["क्रिकेट", "हॉकी", "फुटबॉल", "बॅडमिंटन"],
        a: 2,
        hint: "भारतातील प्रमुख राष्ट्रीय फुटबॉल स्पर्धा.",
        e: "संतोष ट्रॉफी फुटबॉल खेळाशी संबंधित आहे.",
        explanation: "संतोष ट्रॉफी व ड्युरंड कप या दोन्ही स्पर्धा फुटबॉल खेळाशी संबंधित आहेत."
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
      sh.append(svgEl("steps"), document.createTextNode("परीक्षा कनेक्शन (फॅक्ट -> प्रश्न -> उत्तर)"));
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
    if (!document.getElementById("pbm-style-gk")) {
      const s = document.createElement("style");
      s.id = "pbm-style-gk";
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
