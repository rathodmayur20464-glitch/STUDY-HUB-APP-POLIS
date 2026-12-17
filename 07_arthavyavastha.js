/* ============================================================
   07_arthavyavastha.js — पोलीस भरती | सामान्य ज्ञान (GK) | प्रकरण ७
   अर्थव्यवस्था (भारत व महाराष्ट्र — Animated 3-Sector & RBI/GST SVG)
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

  /* HERO ANIMATED 3-SECTOR ECONOMY FLOW SVG */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 205" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<style>.ec-f{stroke-dasharray:8 5;animation:ecF 2.4s linear infinite}@keyframes ecF{to{stroke-dashoffset:-26}}</style>'
    + '<defs><marker id="arEc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#2563EB"/></marker></defs>'
    + '<rect x="1" y="1" width="698" height="203" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="23" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">भारतीय अर्थव्यवस्था (मिश्र अर्थव्यवस्था) — ३ क्षेत्रांचा प्रवाह</text>'
    + '<rect x="18" y="40" width="196" height="110" rx="10" fill="#F0FDF4" stroke="#16A34A" stroke-width="1.6"/>'
    + '<text x="116" y="60" text-anchor="middle" fill="#15803D" font-size="12.5" font-weight="700">१. प्राथमिक क्षेत्र (Primary)</text>'
    + '<text x="116" y="82" text-anchor="middle" fill="#0F172A" font-size="11">शेती, पशुपालन, मत्स्य, खाणकाम</text>'
    + '<text x="116" y="104" text-anchor="middle" fill="#475569" font-size="10.5">सर्वाधिक रोजगार देणारे क्षेत्र</text>'
    + '<text x="116" y="128" text-anchor="middle" fill="#15803D" font-size="10.5" font-weight="700">GDP वाटा: ~18%</text>'
    + '<line x1="216" y1="95" x2="246" y2="95" stroke="#2563EB" stroke-width="2.4" class="ec-f" marker-end="url(#arEc)"/>'
    + '<rect x="250" y="40" width="196" height="110" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.6"/>'
    + '<text x="348" y="60" text-anchor="middle" fill="#B45309" font-size="12.5" font-weight="700">२. द्वितीयक क्षेत्र (Industry)</text>'
    + '<text x="348" y="82" text-anchor="middle" fill="#0F172A" font-size="11">कारखाने, बांधकाम, वीजनिर्मिती</text>'
    + '<text x="348" y="104" text-anchor="middle" fill="#475569" font-size="10.5">कच्च्या मालाचे पक्क्या मालात रूपांतर</text>'
    + '<text x="348" y="128" text-anchor="middle" fill="#B45309" font-size="10.5" font-weight="700">GDP वाटा: ~28%</text>'
    + '<line x1="448" y1="95" x2="478" y2="95" stroke="#2563EB" stroke-width="2.4" class="ec-f" marker-end="url(#arEc)"/>'
    + '<rect x="482" y="40" width="200" height="110" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.8"/>'
    + '<text x="582" y="60" text-anchor="middle" fill="#1D4ED8" font-size="12.5" font-weight="700">३. तृतीयक क्षेत्र (Service)</text>'
    + '<text x="582" y="82" text-anchor="middle" fill="#0F172A" font-size="11">बँकिंग, IT, वाहतूक, शिक्षण, पोलीस</text>'
    + '<text x="582" y="104" text-anchor="middle" fill="#DC2626" font-size="10.5" font-weight="700">GDP मध्ये सर्वाधिक वाटा!</text>'
    + '<text x="582" y="128" text-anchor="middle" fill="#1D4ED8" font-size="10.5" font-weight="700">GDP वाटा: ~54%+</text>'
    + '<rect x="18" y="160" width="664" height="32" rx="8" fill="#F5F3FF" stroke="#7C3AED"/>'
    + '<text x="350" y="180" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="700">आर्थिक वर्ष: १ एप्रिल ते ३१ मार्च | राष्ट्रीय उत्पन्नात महाराष्ट्र देशात प्रथम (सुमारे 14% वाटा)</text>'
    + '</svg>';

  /* BRANCH SVG: RBI & GST FLOWCHART */
  const SVG_RBI_GST = '<svg viewBox="0 0 680 125" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<style>.rb-f{stroke-dasharray:7 4;animation:rbF 2.2s linear infinite}@keyframes rbF{to{stroke-dashoffset:-22}}</style>'
    + '<defs><marker id="arRb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#0D9488"/></marker></defs>'
    + '<rect x="1" y="1" width="678" height="123" rx="12" fill="#FFFFFF" stroke="#CBD5E1"/>'
    + '<rect x="16" y="16" width="204" height="92" rx="9" fill="#EFF6FF" stroke="#2563EB"/><text x="118" y="38" text-anchor="middle" fill="#1D4ED8" font-size="12" font-weight="700">RBI (मध्यवर्ती बँक)</text><text x="118" y="58" text-anchor="middle" fill="#0F172A" font-size="10.5">स्थापना: १ एप्रिल १९३५</text><text x="118" y="76" text-anchor="middle" fill="#475569" font-size="10">राष्ट्रीयीकरण: १ जाने. १९४९</text><text x="118" y="94" text-anchor="middle" fill="#475569" font-size="10">मुख्यालय: मुंबई | रेपो दर</text>'
    + '<line x1="222" y1="62" x2="246" y2="62" stroke="#0D9488" stroke-width="2" class="rb-f" marker-end="url(#arRb)"/>'
    + '<rect x="250" y="16" width="194" height="92" rx="9" fill="#F0FDFA" stroke="#0D9488"/><text x="347" y="38" text-anchor="middle" fill="#0F766E" font-size="12" font-weight="700">GST (१ जुलै २०१७)</text><text x="347" y="58" text-anchor="middle" fill="#0F172A" font-size="10.5">१०१ वी घटनादुरुस्ती</text><text x="347" y="76" text-anchor="middle" fill="#475569" font-size="10">अप्रत्यक्ष कर (एक देश एक कर)</text><text x="347" y="94" text-anchor="middle" fill="#475569" font-size="10">दर: 0%, 5%, 12%, 18%, 28%</text>'
    + '<line x1="446" y1="62" x2="470" y2="62" stroke="#0D9488" stroke-width="2" class="rb-f" marker-end="url(#arRb)"/>'
    + '<rect x="474" y="16" width="190" height="92" rx="9" fill="#FFFBEB" stroke="#D97706"/><text x="569" y="38" text-anchor="middle" fill="#B45309" font-size="12" font-weight="700">नीती आयोग (NITI)</text><text x="569" y="58" text-anchor="middle" fill="#0F172A" font-size="10.5">स्थापना: १ जानेवारी २०१५</text><text x="569" y="76" text-anchor="middle" fill="#475569" font-size="10">अध्यक्ष: पंतप्रधान (पदसिद्ध)</text><text x="569" y="94" text-anchor="middle" fill="#475569" font-size="10">नियोजन आयोगाच्या जागी</text>'
    + '</svg>';

  const DATA = {
    id: "gk_07_arthavyavastha",
    subject: "सामान्य ज्ञान (GK)",
    root: {
      title: "अर्थव्यवस्था (भारत व महाराष्ट्र)",
      weight: "1–2 प्रश्न हमखास (पोलीस भरती)",
      svgIcon: "layers",
      diagramSvg: DIAGRAM_SVG,
      core: "मिश्र अर्थव्यवस्था, RBI व बँकिंग, GST, नीती आयोग, पंचवार्षिक योजना आणि अर्थसंकल्प — सर्व महत्त्वाचे आकडे व तारखा एका पानावर!"
    },
    branches: [
      {
        title: "१. RBI, बँकिंग प्रणाली व GST-कर व्यवस्था",
        color: "#2563EB",
        svgIcon: "shield",
        branchSvg: SVG_RBI_GST,
        nodes: [
          {
            title: "RBI, नाबार्ड, SBI आणि प्रत्यक्ष vs अप्रत्यक्ष कर",
            badge: "१००% हमखास",
            summary: "हिल्टन यंग आयोगाच्या शिफारशीने १ एप्रिल १९३५ रोजी RBI ची स्थापना झाली. ₹1 ची नोट व नाणी भारत सरकार (वित्त सचिव सही) काढते, बाकी सर्व नोटा RBI गव्हर्नरच्या सहीने निघतात!",
            smartHint: "प्रत्यक्ष कर (व्यक्तीवर थेट): आयकर (Income Tax), कंपनी कर. अप्रत्यक्ष कर (वस्तू/सेवेवर): GST, सीमाशुल्क (Customs).",
            weakSpotAlert: "१ रुपयाच्या नोटेवर RBI गव्हर्नरची नाही तर 'भारताच्या वित्त सचिवांची' सही असते! तसेच नाबार्ड (NABARD — कृषी बँक) स्थापना १२ जुलै १९८२ (शिवरामन समिती) झाली.",
            rows: [
              ["RBI पहिले भारतीय गव्हर्नर", "सी. डी. देशमुख (महाराष्ट्राचे सुपुत्र!)"],
              ["SBI (स्टेट बँक ऑफ इंडिया)", "स्थापना: १ जुलै १९५५ (पूर्वीची इम्पीरियल बँक)"],
              ["१४ बँकांचे राष्ट्रीयीकरण", "१९ जुलै १९६९ (इंदिरा गांधी पंतप्रधान असताना)"],
              ["नाबार्ड (NABARD — मुंबई)", "१२ जुलै १९८२ — ग्रामीण व शेती पतपुरवठा सर्वोच्च बँक"],
              ["SEBI (मुंबई)", "शेअर बाजार नियंत्रक संस्था (1988, वैधानिक 1992)"]
            ],
            stepByStepExamples: [
              { word: "१ जुलै २०१७ -> GST दिन -> १०१ वी घटनादुरुस्ती", reason: "परीक्षेत प्रश्न: भारतात GST कधी लागू झाला? -> उत्तर: १ जुलै २०१७." },
              { word: "₹1 नोट -> वित्त सचिव सही | ₹2 ते ₹500 -> RBI गव्हर्नर", reason: "परीक्षेत प्रश्न: एक रुपयाच्या नोटेवर कोणाची स्वाक्षरी असते? -> उत्तर: वित्त सचिव, भारत सरकार." }
            ]
          }
        ]
      },
      {
        title: "२. पंचवार्षिक योजना, नीती आयोग व १९९१ सुधारणा",
        color: "#0D9488",
        svgIcon: "branch",
        nodes: [
          {
            title: "नियोजन आयोग ते नीती आयोग व LPG धोरण",
            badge: "पक्के गुण",
            summary: "१५ मार्च १९५० रोजी नियोजन आयोग स्थापन झाला (१२ पंचवार्षिक योजना झाल्या). १ जानेवारी २०१५ पासून त्याजागी 'नीती आयोग' (थिक टँक) कार्यरत आहे.",
            smartHint: "१ली योजना (1951–56) = शेतीवर भर (हॅरोड-डोमर) | २री योजना (1956–61) = अवजड उद्योग (महालनोबिस) | ५वी योजना = गरिबी हटाओ (इंदिरा गांधी).",
            weakSpotAlert: "१९९१ चे नवीन आर्थिक धोरण (LPG — उदारीकरण, खाजगीकरण, जागतिकीकरण) पी. व्ही. नरसिंह राव (पंतप्रधान) व डॉ. मनमोहन सिंग (अर्थमंत्री) यांनी आणले!",
            rows: [
              ["भारतीय नियोजनाचे जनक", "सर एम. विश्वेश्वरय्या ('Planned Economy for India')"],
              ["नीती आयोग पूर्ण रूप", "National Institution for Transforming India"],
              ["LPG धोरण (1991)", "Liberalisation, Privatisation, Globalisation (डॉ. मनमोहन सिंग)"]
            ],
            stepByStepExamples: [
              { word: "नीती आयोग -> १ जानेवारी २०१५ -> पदसिद्ध अध्यक्ष: पंतप्रधान", reason: "परीक्षेत प्रश्न: नीती आयोगाचे पदसिद्ध अध्यक्ष कोण असतात? -> उत्तर: पंतप्रधान." }
            ]
          }
        ]
      },
      {
        title: "३. अर्थसंकल्प (Budget), चलनवाढ व राष्ट्रीय उत्पन्न",
        color: "#D97706",
        svgIcon: "target",
        nodes: [
          {
            title: "कलम 112 (वार्षिक वित्तीय विवरण) व GDP-GNP फरक",
            badge: "झटपट रिव्हिजन",
            summary: "राज्यघटनेत 'बजेट' हा शब्द नाही; कलम 112 मध्ये त्याला 'वार्षिक वित्तीय विवरणपत्र' म्हटले आहे. दरवर्षी १ फेब्रुवारीला केंद्रीय अर्थमंत्री बजेट सादर करतात.",
            smartHint: "GDP = देशाच्या भौगोलिक सीमेत उत्पादित सर्व वस्तू-सेवांचे मूल्य. दरडोई उत्पन्न = राष्ट्रीय उत्पन्न ÷ एकूण लोकसंख्या.",
            weakSpotAlert: "भारतात राष्ट्रीय उत्पन्नाचा पहिला अंदाज दादाभाई नौरोजी (1867–68, 'पॉव्हर्टी अँड अन-ब्रिटिश रूल इन इंडिया') यांनी काढला होता!",
            rows: [
              ["केंद्रीय / राज्य अर्थसंकल्प कलम", "केंद्र: कलम 112 | राज्य: कलम 202"],
              ["रेपो दर (Repo Rate)", "RBI ज्या दराने बँकांना अल्पमुदतीचे कर्ज देते"],
              ["महागाई (चलनवाढ / Inflation)", "पैशाची खरेदी शक्ती कमी होणे व वस्तूंचे भाव वाढणे"]
            ],
            stepByStepExamples: [
              { word: "दादाभाई नौरोजी -> भारताचे पितामह -> पहिले राष्ट्रीय उत्पन्न", reason: "परीक्षेत प्रश्न: भारतात राष्ट्रीय उत्पन्नाचा पहिला अंदाज कोणी काढला? -> उत्तर: दादाभाई नौरोजी." }
            ]
          }
        ]
      },
      {
        title: "४. महाराष्ट्राची अर्थव्यवस्था व सहकार चळवळ",
        color: "#7C3AED",
        svgIcon: "layers",
        nodes: [
          {
            title: "सहकारी साखर कारखाने, MIDC व प्रमुख कृषी पिके",
            badge: "महाराष्ट्र स्पेशल",
            summary: "आशियातील पहिला सहकारी साखर कारखाना १९५० मध्ये प्रवरानगर (अहिल्यानगर) येथे पद्मश्री डॉ. विठ्ठलराव विखे पाटील यांनी स्थापन केला.",
            smartHint: "MIDC स्थापना = १ ऑगस्ट १९६२. कापूस एकाधिकार योजना = महाराष्ट्र (1972). सर्वाधिक साखर कारखाने = अहिल्यानगर/कोल्हापूर/पुणे पट्टा.",
            weakSpotAlert: "भारताची आर्थिक राजधानी मुंबई असून देशाच्या एकूण GST व आयकरात महाराष्ट्राचा वाटा सर्वाधिक आहे.",
            rows: [
              ["पहिला सहकारी साखर कारखाना", "प्रवरानगर (लोणी, अहिल्यानगर — 1950, विखे पाटील)"],
              ["MIDC स्थापना", "१ ऑगस्ट १९६२ (महाराष्ट्र औद्योगिक विकास महामंडळ)"],
              ["रब्बी vs खरीप हंगाम", "खरीप (पावसाळी): भात, कापूस, सोयाबीन | रब्बी (हिवाळी): गहू, हरभरा"]
            ],
            stepByStepExamples: [
              { word: "प्रवरानगर -> १९५० -> डॉ. विठ्ठलराव विखे पाटील", reason: "परीक्षेत प्रश्न: आशियातील पहिला सहकारी साखर कारखाना कोठे सुरू झाला? -> उत्तर: प्रवरानगर (अहिल्यानगर)." }
            ]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "प्रत्यक्ष कर (Direct Tax) vs अप्रत्यक्ष कर (Indirect Tax)",
        leftTitle: "प्रत्यक्ष कर (Direct)",
        rightTitle: "अप्रत्यक्ष कर (Indirect)",
        rows: [
          ["कर कोणावर?", "ज्या व्यक्तीवर लागतो त्यानेच भरावा लागतो", "भार ग्राहकावर ढकलता येतो"],
          ["प्रमुख उदाहरणे", "आयकर (Income Tax), महामंडळ कर", "GST, सीमाशुल्क (Customs), उत्पादन शुल्क"]
        ],
        takeaway: "GST हा अप्रत्यक्ष कर आहे, तर Income Tax हा प्रत्यक्ष कर आहे!"
      }
    ],
    quickCheck: [
      {
        q: "रिझर्व्ह बँक ऑफ इंडिया (RBI) ची स्थापना कधी झाली? (पोलीस भरती PYQ)",
        o: ["१ एप्रिल १९३५", "१ जानेवारी १९४९", "१ जुलै १९५५", "१५ ऑगस्ट १९४७"],
        a: 0,
        hint: "हिल्टन यंग आयोगाच्या शिफारशीने १९३५ मध्ये स्थापना व १९४९ ला राष्ट्रीयीकरण.",
        e: "RBI ची स्थापना १ एप्रिल १९३५ रोजी झाली.",
        explanation: "१ एप्रिल १९३५ रोजी RBI ची स्थापना झाली आणि १ जानेवारी १९४९ रोजी तिचे राष्ट्रीयीकरण झाले."
      },
      {
        q: "एक रुपयाच्या (₹1) नोटेवर कोणाची स्वाक्षरी असते?",
        o: ["RBI गव्हर्नर", "पंतप्रधान", "वित्त सचिव (भारत सरकार)", "राष्ट्रपती"],
        a: 2,
        hint: "₹1 ची नोट RBI नाही तर भारत सरकारचे वित्त मंत्रालय काढते.",
        e: "₹1 च्या नोटेवर भारत सरकारच्या वित्त सचिवांची स्वाक्षरी असते.",
        explanation: "₹1 ची नोट भारत सरकार काढते, म्हणून त्यावर वित्त सचिवांची सही असते (बाकी नोटांवर RBI गव्हर्नर)."
      },
      {
        q: "भारतात वस्तू व सेवा कर (GST) कधीपासून लागू करण्यात आला?",
        o: ["१ एप्रिल २०१७", "१ जुलै २०१७", "१ जानेवारी २०१८", "८ नोव्हेंबर २०१६"],
        a: 1,
        hint: "१ जुलै हा 'GST दिन' म्हणून साजरा होतो.",
        e: "१ जुलै २०१७ पासून भारतात GST लागू झाला (१०१ वी घटनादुरुस्ती).",
        explanation: "१०१ व्या घटनादुरुस्तीद्वारे १ जुलै २०१७ रोजी देशभरात GST लागू झाला."
      },
      {
        q: "नीती आयोगाचे (NITI Aayog) पदसिद्ध अध्यक्ष कोण असतात?",
        o: ["राष्ट्रपती", "अर्थमंत्री", "पंतप्रधान", "RBI गव्हर्नर"],
        a: 2,
        hint: "१ जानेवारी २०१५ पासून नियोजन आयोगाच्या जागी स्थापन.",
        e: "भारताचे पंतप्रधान हे नीती आयोगाचे पदसिद्ध अध्यक्ष असतात.",
        explanation: "नीती आयोगाचे पदसिद्ध अध्यक्ष नेहमी भारताचे पंतप्रधान असतात."
      },
      {
        q: "भारतीय अर्थव्यवस्थेच्या GDP मध्ये कोणत्या क्षेत्राचा वाटा सर्वाधिक आहे?",
        o: ["प्राथमिक (शेती)", "द्वितीयक (उद्योग)", "तृतीयक (सेवा क्षेत्र)", "खाणकाम"],
        a: 2,
        hint: "बँकिंग, IT, वाहतूक व शिक्षण या सेवांचा वाटा ५०% पेक्षा जास्त आहे.",
        e: "तृतीयक (सेवा) क्षेत्राचा GDP मध्ये सर्वाधिक (सुमारे 54%) वाटा आहे.",
        explanation: "रोजगार सर्वाधिक शेतीत आहे, पण GDP मध्ये सर्वाधिक वाटा तृतीयक (सेवा) क्षेत्राचा आहे."
      },
      {
        q: "नाबार्ड (NABARD) या कृषी विकास बँकेचे मुख्यालय कोठे आहे?",
        o: ["नवी दिल्ली", "मुंबई", "पुणे", "हैदराबाद"],
        a: 1,
        hint: "RBI, SBI, SEBI आणि NABARD चारहीचे मुख्यालय एकाच शहरात आहे!",
        e: "नाबार्डचे मुख्यालय मुंबई येथे आहे (स्थापना: १२ जुलै १९८२).",
        explanation: "नाबार्डची स्थापना १२ जुलै १९८२ रोजी झाली असून तिचे मुख्यालय मुंबई येथे आहे."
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
