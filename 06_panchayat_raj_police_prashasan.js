/* ============================================================
   06_panchayat_raj_police_prashasan.js — पोलीस भरती | सामान्य ज्ञान (GK) | प्रकरण ६
   पंचायत राज व पोलीस प्रशासन (Animated 3-Tier Pyramid & Police Rank Ladder SVG)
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

  /* HERO ANIMATED 3-TIER PANCHAYAT RAJ PYRAMID + POLICE LADDER SVG */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 235" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<style>.pr-f{stroke-dasharray:7 4;animation:prF 2.3s linear infinite}@keyframes prF{to{stroke-dashoffset:-22}}.pr-b{animation:prGlow 3s ease-in-out infinite}@keyframes prGlow{0%,100%{stroke-opacity:1}50%{stroke-opacity:.45}}</style>'
    + '<defs><marker id="arPr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#2563EB"/></marker></defs>'
    + '<rect x="1" y="1" width="698" height="233" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="23" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">३-स्तरीय पंचायत राज पिरॅमिड व महाराष्ट्र पोलीस पदश्रेणी</text>'
    + '<rect x="18" y="36" width="322" height="184" rx="10" fill="#F8FAFC" stroke="#0D9488" stroke-width="1.5"/>'
    + '<text x="179" y="54" text-anchor="middle" fill="#0F766E" font-size="12" font-weight="700">पंचायत राज पिरॅमिड (१ मे १९६२, वसंतराव नाईक)</text>'
    + '<rect x="94" y="66" width="170" height="38" rx="8" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.8" class="pr-b"/>'
    + '<text x="179" y="83" text-anchor="middle" fill="#1D4ED8" font-size="11.5" font-weight="700">१. जिल्हा परिषद (जिल्हा स्तर)</text>'
    + '<text x="179" y="98" text-anchor="middle" fill="#0F172A" font-size="10">अध्यक्ष | सचिव: CEO (IAS)</text>'
    + '<rect x="64" y="114" width="230" height="38" rx="8" fill="#CCFBF1" stroke="#0D9488" stroke-width="1.8" class="pr-b"/>'
    + '<text x="179" y="131" text-anchor="middle" fill="#0F766E" font-size="11.5" font-weight="700">२. पंचायत समिती (तालुका स्तर)</text>'
    + '<text x="179" y="146" text-anchor="middle" fill="#0F172A" font-size="10">सभापती | सचिव: BDO (गटविकास अधिकारी)</text>'
    + '<rect x="34" y="162" width="290" height="44" rx="8" fill="#FEF3C7" stroke="#D97706" stroke-width="1.8" class="pr-b"/>'
    + '<text x="179" y="180" text-anchor="middle" fill="#B45309" font-size="11.5" font-weight="700">३. ग्रामपंचायत (गाव स्तर — 7 ते 17 सदस्य)</text>'
    + '<text x="179" y="196" text-anchor="middle" fill="#0F172A" font-size="10">सरपंच | सचिव: ग्रामसेवक (पोलीस पाटील: महसूल खाते)</text>'
    + '<rect x="356" y="36" width="326" height="184" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.5"/>'
    + '<text x="519" y="54" text-anchor="middle" fill="#1D4ED8" font-size="12" font-weight="700">महाराष्ट्र पोलीस पदश्रेणी (वरपासून खालपर्यंत)</text>'
    + '<rect x="378" y="64" width="282" height="24" rx="6" fill="#FFFFFF" stroke="#DC2626" stroke-width="1.5"/><text x="519" y="80" text-anchor="middle" fill="#B91C1C" font-size="11" font-weight="700">DGP (पोलीस महासंचालक — राज्य प्रमुख)</text>'
    + '<line x1="519" y1="88" x2="519" y2="98" stroke="#2563EB" stroke-width="2" class="pr-f" marker-end="url(#arPr)"/>'
    + '<rect x="378" y="100" width="282" height="24" rx="6" fill="#FFFFFF" stroke="#7C3AED"/><text x="519" y="116" text-anchor="middle" fill="#6D28D9" font-size="11" font-weight="700">IGP / DIGP / SP (जिल्हा प्रमुख) / CP (आयुक्त)</text>'
    + '<line x1="519" y1="124" x2="519" y2="134" stroke="#2563EB" stroke-width="2" class="pr-f" marker-end="url(#arPr)"/>'
    + '<rect x="378" y="136" width="282" height="24" rx="6" fill="#FFFFFF" stroke="#2563EB"/><text x="519" y="152" text-anchor="middle" fill="#1D4ED8" font-size="11" font-weight="700">DySP / ACP -> PI -> API -> PSI</text>'
    + '<line x1="519" y1="160" x2="519" y2="170" stroke="#2563EB" stroke-width="2" class="pr-f" marker-end="url(#arPr)"/>'
    + '<rect x="378" y="172" width="282" height="36" rx="6" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.6"/><text x="519" y="188" text-anchor="middle" fill="#15803D" font-size="11" font-weight="700">ASI -> हवालदार (HC) -> पोलीस नाईक -> शिपाई (PC)</text><text x="519" y="202" text-anchor="middle" fill="#0F172A" font-size="9.5">ब्रीदवाक्य: सद्रक्षणाय खलनिग्रहणाय (गृह मंत्रालय)</text>'
    + '</svg>';

  /* BRANCH SVG: POLICE TRAINING & UNITS */
  const SVG_POLICE = '<svg viewBox="0 0 680 115" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="1" y="1" width="678" height="113" rx="12" fill="#FFFFFF" stroke="#CBD5E1"/>'
    + '<rect x="14" y="16" width="154" height="82" rx="9" fill="#EFF6FF" stroke="#2563EB"/><text x="91" y="38" text-anchor="middle" fill="#1D4ED8" font-size="11.5" font-weight="700">MPA (नाशिक)</text><text x="91" y="58" text-anchor="middle" fill="#0F172A" font-size="10.5">महाराष्ट्र पोलीस अकादमी</text><text x="91" y="78" text-anchor="middle" fill="#475569" font-size="10">PSI / DySP प्रशिक्षण</text>'
    + '<rect x="180" y="16" width="154" height="82" rx="9" fill="#FEF2F2" stroke="#DC2626"/><text x="257" y="38" text-anchor="middle" fill="#B91C1C" font-size="11.5" font-weight="700">SRPF (१९४८)</text><text x="257" y="58" text-anchor="middle" fill="#0F172A" font-size="10.5">राज्य राखीव पोलीस बल</text><text x="257" y="78" text-anchor="middle" fill="#475569" font-size="10">मुख्यालय: पुणे (गट १)</text>'
    + '<rect x="346" y="16" width="154" height="82" rx="9" fill="#F0FDFA" stroke="#0D9488"/><text x="423" y="38" text-anchor="middle" fill="#0F766E" font-size="11.5" font-weight="700">Force One / C-60</text><text x="423" y="58" text-anchor="middle" fill="#0F172A" font-size="10.5">फोर्स वन: दहशतवाद विरोधी</text><text x="423" y="78" text-anchor="middle" fill="#475569" font-size="10">C-60: गडचिरोली नक्षल</text>'
    + '<rect x="512" y="16" width="154" height="82" rx="9" fill="#FFFBEB" stroke="#D97706"/><text x="589" y="38" text-anchor="middle" fill="#B45309" font-size="11.5" font-weight="700">पोलीस कायदा 1951</text><text x="589" y="58" text-anchor="middle" fill="#0F172A" font-size="10.5">महाराष्ट्र पोलीस अधिनियम</text><text x="589" y="78" text-anchor="middle" fill="#475569" font-size="10">स्थापना दिन: २ जानेवारी</text>'
    + '</svg>';

  const DATA = {
    id: "gk_06_panchayat_raj_police_prashasan",
    subject: "सामान्य ज्ञान (GK)",
    root: {
      title: "पंचायत राज व पोलीस प्रशासन (Panchayat Raj & Police Admin)",
      weight: "3–4 प्रश्न हमखास (पोलीस भरती)",
      svgIcon: "shield",
      diagramSvg: DIAGRAM_SVG,
      core: "महाराष्ट्र पोलीस भरतीसाठी सर्वात स्कोअरिंग टॉपिक — ३-स्तरीय पंचायत राज (वसंतराव नाईक समिती) आणि महाराष्ट्र पोलीस प्रशासन व पदश्रेणी!"
    },
    branches: [
      {
        title: "१. पंचायत राज व्यवस्था (७३ वी घटनादुरुस्ती व महाराष्ट्र)",
        color: "#0D9488",
        svgIcon: "layers",
        nodes: [
          {
            title: "ग्रामपंचायत, पंचायत समिती व जिल्हा परिषद (संपूर्ण तुलना)",
            badge: "१००% हमखास",
            summary: "भारतात पंचायत राजची सुरुवात २ ऑक्टोबर १९५९ रोजी नागौर (राजस्थान) येथे झाली. महाराष्ट्रात वसंतराव नाईक समितीच्या शिफारशीने १ मे १९६२ रोजी सुरू झाले (देशात ९ वे राज्य).",
            smartHint: "समित्या क्रम: बळवंतराय मेहता (1957 — ३ स्तर) -> अशोक मेहता (1977 — २ स्तर) -> पी. बी. पाटील (1984 — महाराष्ट्र) -> ७३ वी दुरुस्ती (24 एप्रिल 1993 = पंचायत राज दिन!).",
            weakSpotAlert: "महाराष्ट्रात ३६ जिल्हे असले तरी जिल्हा परिषदा फक्त ३४ आहेत (मुंबई शहर व मुंबई उपनगरमध्ये झेडपी नाही!). तसेच महिलांना महाराष्ट्रात ५०% आरक्षण आहे.",
            rows: [
              ["ग्रामपंचायत सदस्य व गणपूर्ती", "सदस्य: 7 ते 17 | ग्रामसभा गणपूर्ती: 15% किंवा 100 (जे कमी असेल)"],
              ["ग्रामसभेच्या किमान बैठका", "वर्षाला किमान 4 बैठका (काही ठिकाणी 6) — अध्यक्ष: सरपंच"],
              ["सरपंच राजीनामा कोणाकडे?", "पंचायत समितीच्या सभापतीकडे!"],
              ["जिल्हा परिषद सदस्य संख्या", "किमान 50 ते कमाल 75 | अध्यक्ष राजीनामा: विभागीय आयुक्ताकडे"],
              ["पंचायत राज दिन", "२४ एप्रिल (७३ वी घटनादुरुस्ती २४ एप्रिल १९९३ रोजी लागू)"]
            ],
            stepByStepExamples: [
              { word: "१ मे १९६२ -> वसंतराव नाईक समिती -> महाराष्ट्र पंचायत राज", reason: "परीक्षेत प्रश्न: महाराष्ट्रात पंचायत राज कोणत्या समितीच्या शिफारशीने सुरू झाले? -> उत्तर: वसंतराव नाईक समिती." },
              { word: "३४ जिल्हा परिषदा -> मुंबई शहर व उपनगर वगळून", reason: "परीक्षेत प्रश्न: महाराष्ट्रात एकूण किती जिल्हा परिषदा आहेत? -> उत्तर: 34." }
            ]
          }
        ]
      },
      {
        title: "२. शहरी स्थानिक स्वराज्य संस्था (७४ वी घटनादुरुस्ती)",
        color: "#7C3AED",
        svgIcon: "branch",
        nodes: [
          {
            title: "महानगरपालिका, नगरपरिषद व नगरपंचायत",
            badge: "थेट १ गुण",
            summary: "महाराष्ट्रात सध्या २९ महानगरपालिका आहेत (२८ वी इचलकरंजी, २९ वी जालना). मुंबई महानगरपालिका (BMC) ही देशातील सर्वात मोठी व जुनी महापालिका आहे.",
            smartHint: "महापौर (प्रथम नागरिक) + महापालिका आयुक्त (IAS — प्रशासकीय प्रमुख). नगरपरिषद = नगराध्यक्ष + मुख्याधिकारी (CO). कटक मंडळे (Cantonment) महाराष्ट्रात 7 आहेत.",
            weakSpotAlert: "महानगरपालिकेचा कार्यकाळ ५ वर्षे असतो, पण महापौरांचा कार्यकाळ महाराष्ट्रात २.५ (अडीच) वर्षे असतो!",
            rows: [
              ["महाराष्ट्रातील महानगरपालिका", "एकूण 29 (सर्वात नवीन: जालना — २९ वी)"],
              ["महानगरपालिका प्रशासकीय प्रमुख", "महानगरपालिका आयुक्त (IAS — नेमणूक राज्य सरकार)"],
              ["नगरपंचायत लोकसंख्या निकष", "10,000 ते 25,000 (ग्रामीण ते शहरी संक्रमण)"]
            ],
            stepByStepExamples: [
              { word: "जालना -> २९ वी महानगरपालिका -> महाराष्ट्र", reason: "परीक्षेत प्रश्न: महाराष्ट्रातील सर्वात नवीन २९ वी महानगरपालिका कोणती? -> उत्तर: जालना." }
            ]
          }
        ]
      },
      {
        title: "३. महाराष्ट्र पोलीस प्रशासन, दले व पदचिन्हे",
        color: "#2563EB",
        svgIcon: "shield",
        branchSvg: SVG_POLICE,
        nodes: [
          {
            title: "पोलीस आयुक्तालय, परिक्षेत्रे व विशेष दले (खास पोलीस भरती)",
            badge: "स्पेशल पोलीस GK",
            summary: "महाराष्ट्र पोलीस दलाचे मुख्यालय मुंबई (कुलाबा) येथे आहे. राज्याचा सर्वोच्च पोलीस अधिकारी पोलीस महासंचालक (DGP) असतो. पोलीस हा विषय राज्यसूचीत येतो.",
            smartHint: "ब्रीदवाक्य = 'सद्रक्षणाय खलनिग्रहणाय' (सज्जनांचे रक्षण व दुर्जनांचा नाश). महाराष्ट्र पोलीस ध्वज दिन (रेझिंग डे) = २ जानेवारी (१९६१ ला पं. नेहरूंनी ध्वज दिला).",
            weakSpotAlert: "पोलीस पाटील हा पोलीस खात्याचा नाही तर 'महसूल खात्याचा' (तहसीलदार/उपविभागीय अधिकारी) अधिकारी असतो! त्याची नेमणूक उपविभागीय अधिकारी (SDO/प्रांताधिकारी) करतात.",
            rows: [
              ["महाराष्ट्र पोलीस स्थापना दिन", "२ जानेवारी (पोलीस ध्वज दिन)"],
              ["पोलीस प्रशिक्षण अकादमी (MPA)", "नाशिक (स्थापना 1906 — पुणे, 1909 नाशिकला स्थलांतर)"],
              ["राज्य गुन्हे अन्वेषण विभाग (CID)", "मुख्यालय: पुणे | ATS मुख्यालय: मुंबई"],
              ["दहशतवाद विरोधी पथक / फोर्स वन", "26/11 (2008) मुंबई हल्ल्यानंतर Force One स्थापना"],
              ["C-60 पथक", "गडचिरोली जिल्ह्यातील नक्षलविरोधी विशेष कमांडो पथक"]
            ],
            stepByStepExamples: [
              { word: "पोलीस पाटील -> महसूल खाते -> नेमणूक: उपविभागीय अधिकारी (SDO)", reason: "परीक्षेत प्रश्न: पोलीस पाटलाची नेमणूक कोण करतात? -> उत्तर: उपविभागीय अधिकारी (प्रांताधिकारी)." },
              { word: "२ जानेवारी -> महाराष्ट्र पोलीस ध्वज दिन (Raising Day)", reason: "परीक्षेत प्रश्न: महाराष्ट्र पोलीस स्थापना दिन कधी साजरा केला जातो? -> उत्तर: २ जानेवारी." }
            ]
          }
        ]
      },
      {
        title: "४. जिल्हा प्रशासन व महसूल व्यवस्था",
        color: "#D97706",
        svgIcon: "target",
        nodes: [
          {
            title: "जिल्हाधिकारी (Collector) ते तलाठी साखळी",
            badge: "हमखास प्रश्न",
            summary: "जिल्ह्याचा मुख्य प्रशासकीय व महसूल प्रमुख जिल्हाधिकारी (IAS) असतो, तसेच तो जिल्ह्याचा 'जिल्हा दंडाधिकारी' (District Magistrate) सुद्धा असतो.",
            smartHint: "महसूल साखळी: विभागीय आयुक्त -> जिल्हाधिकारी -> उपविभागीय अधिकारी (SDO) -> तहसीलदार -> मंडळ अधिकारी -> तलाठी (सजा प्रमुख).",
            weakSpotAlert: "७/१२ (सातबारा) उतारा ठेवणे व अद्ययावत करणे हे काम ग्रामसेवकाचे नाही तर 'तलाठ्याचे' (महसूल खाते) असते!",
            rows: [
              ["जिल्हाधिकारी पद निर्मिती", "१७७२ मध्ये वॉरन हेस्टिंग्ज यांनी केली"],
              ["तहसीलदार", "तालुका दंडाधिकारी व तालुका महसूल प्रमुख"],
              ["तलाठी (गाव कामगार)", "७/१२ उतारा, पीक पाहणी व जमीन महसूल वसुली"],
              ["कोतवाल", "गाव पातळीवर तलाठ्याचा मदतनीस (चतुर्थ श्रेणी)"]
            ],
            stepByStepExamples: [
              { word: "जिल्हाधिकारी -> १७७२ -> वॉरन हेस्टिंग्ज", reason: "परीक्षेत प्रश्न: भारतात जिल्हाधिकारी हे पद कोणी निर्माण केले? -> उत्तर: वॉरन हेस्टिंग्ज." }
            ]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "ग्रामसेवक vs तलाठी vs पोलीस पाटील",
        leftTitle: "ग्रामसेवक (पंचायत राज)",
        rightTitle: "तलाठी व पोलीस पाटील (महसूल)",
        rows: [
          ["खाते", "ग्रामविकास खाते (जिल्हा परिषद)", "महसूल खाते (जिल्हाधिकारी)"],
          ["मुख्य काम", "ग्रामपंचायतीचा सचिव, जन्म-मृत्यू नोंद", "तलाठी: ७/१२ उतारा | पोलीस पाटील: गावातील शांतता"],
          ["नेमणूक", "मुख्य कार्यकारी अधिकारी (CEO)", "तलाठी: जिल्हाधिकारी | पो. पाटील: SDO"]
        ],
        takeaway: "ग्रामसेवक = ZP; तलाठी व पोलीस पाटील = महसूल खाते (कधीच मिक्स करू नका!)."
      }
    ],
    quickCheck: [
      {
        q: "महाराष्ट्र पोलीस दलाचे ब्रीदवाक्य कोणते आहे? (पोलीस भरती PYQ)",
        o: ["सत्यमेव जयते", "सद्रक्षणाय खलनिग्रहणाय", "सेवा परमो धर्मः", "यतो धर्मस्ततो जयः"],
        a: 1,
        hint: "सज्जनांचे रक्षण आणि दुर्जनांचा नाश.",
        e: "'सद्रक्षणाय खलनिग्रहणाय' हे महाराष्ट्र पोलिसांचे ब्रीदवाक्य आहे.",
        explanation: "महाराष्ट्र पोलीस दलाचे ब्रीदवाक्य 'सद्रक्षणाय खलनिग्रहणाय' हे आहे."
      },
      {
        q: "महाराष्ट्रात पंचायत राज व्यवस्था कधीपासून सुरू झाली?",
        o: ["२ ऑक्टोबर १९५९", "१ मे १९६०", "१ मे १९६२", "२४ एप्रिल १९९३"],
        a: 2,
        hint: "वसंतराव नाईक समितीच्या शिफारशीने महाराष्ट्र दिनी १९६२ मध्ये!",
        e: "१ मे १९६२ रोजी महाराष्ट्रात पंचायत राज सुरू झाले.",
        explanation: "वसंतराव नाईक समितीच्या शिफारशीनुसार १ मे १९६२ रोजी महाराष्ट्रात पंचायत राज व्यवस्था लागू झाली."
      },
      {
        q: "गाव पातळीवरील 'पोलीस पाटील' यांची नेमणूक कोण करतात? (पोलीस भरती PYQ)",
        o: ["जिल्हा पोलीस अधीक्षक (SP)", "उपविभागीय अधिकारी (SDO)", "तहसीलदार", "सरपंच"],
        a: 1,
        hint: "पोलीस पाटील हा महसूल खात्याचा अधिकारी असतो!",
        e: "पोलीस पाटलाची नेमणूक उपविभागीय अधिकारी (SDO/प्रांताधिकारी) करतात.",
        explanation: "पोलीस पाटील हे पद महसूल खात्यांतर्गत येते व त्यांची नेमणूक उपविभागीय अधिकारी (SDO) करतात."
      },
      {
        q: "महाराष्ट्रात एकूण किती जिल्हा परिषदा कार्यरत आहेत?",
        o: ["34", "35", "36", "29"],
        a: 0,
        hint: "एकूण ३६ जिल्ह्यांपैकी मुंबई शहर व मुंबई उपनगरमध्ये जिल्हा परिषद नाही.",
        e: "महाराष्ट्रात एकूण ३४ जिल्हा परिषदा आहेत.",
        explanation: "मुंबई शहर व मुंबई उपनगर हे पूर्ण शहरी जिल्हे असल्याने महाराष्ट्रात 36 − 2 = 34 जिल्हा परिषदा आहेत."
      },
      {
        q: "नक्षलवादविरोधी विशेष 'C-60' कमांडो पथक कोणत्या जिल्ह्याशी संबंधित आहे?",
        o: ["नागपूर", "चंद्रपूर", "गडचिरोली", "गोंदिया"],
        a: 2,
        hint: "महाराष्ट्राच्या अतिपूर्वेकडील जंगलव्याप्त जिल्हा.",
        e: "C-60 हे विशेष नक्षलविरोधी पथक गडचिरोली जिल्ह्यात कार्यरत आहे.",
        explanation: "१९९० मध्ये गडचिरोली जिल्ह्यात नक्षलवादाचा मुकाबला करण्यासाठी C-60 पथक स्थापन केले गेले."
      },
      {
        q: "महाराष्ट्र पोलीस अकादमी (MPA) कोठे स्थित आहे?",
        o: ["पुणे", "मुंबई", "नाशिक", "नागपूर"],
        a: 2,
        hint: "गोदावरीच्या तीरावरील ऐतिहासिक शहर (PSI प्रशिक्षण केंद्र).",
        e: "महाराष्ट्र पोलीस अकादमी (MPA) नाशिक येथे आहे.",
        explanation: "महाराष्ट्र पोलीस अकादमी (MPA) नाशिक येथे असून तेथे PSI व DySP चे प्रशिक्षण दिले जाते."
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
