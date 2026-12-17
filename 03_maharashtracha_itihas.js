/* ============================================================
   03_maharashtracha_itihas.js — पोलीस भरती | सामान्य ज्ञान (GK) | प्रकरण ३
   महाराष्ट्राचा इतिहास (Animated Timeline & Reformer Hub SVG)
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

  /* HERO ANIMATED TIMELINE SVG */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 200" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<style>.mh-tl{stroke-dasharray:8 5;animation:mhTl 2.4s linear infinite}@keyframes mhTl{to{stroke-dashoffset:-26}}.mh-nd{transform-box:fill-box;transform-origin:center;animation:mhNd 2.6s ease-in-out infinite}@keyframes mhNd{0%,100%{transform:scale(1)}50%{transform:scale(1.3)}}</style>'
    + '<defs><marker id="arMt1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#D97706"/></marker></defs>'
    + '<rect x="1" y="1" width="698" height="198" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="23" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">महाराष्ट्राचा इतिहास — अ‍ॅनिमेटेड कालरेषा (१६३० ते १ मे १९६०)</text>'
    + '<line x1="36" y1="96" x2="664" y2="96" stroke="#D97706" stroke-width="2.5" class="mh-tl" marker-end="url(#arMt1)"/>'
    + '<circle cx="88" cy="96" r="8" fill="#FEF3C7" stroke="#D97706" stroke-width="2.5" class="mh-nd"/>'
    + '<rect x="20" y="38" width="136" height="44" rx="8" fill="#FFFBEB" stroke="#D97706"/><text x="88" y="56" text-anchor="middle" fill="#B45309" font-size="11.5" font-weight="700">१६७४ — शिवराज्याभिषेक</text><text x="88" y="73" text-anchor="middle" fill="#0F172A" font-size="10">६ जून १६७४ (रायगड)</text>'
    + '<circle cx="256" cy="96" r="8" fill="#DBEAFE" stroke="#2563EB" stroke-width="2.5" class="mh-nd"/>'
    + '<rect x="184" y="114" width="146" height="48" rx="8" fill="#EFF6FF" stroke="#2563EB"/><text x="257" y="132" text-anchor="middle" fill="#1D4ED8" font-size="11.5" font-weight="700">१८४८ — पहिली मुलींची शाळा</text><text x="257" y="150" text-anchor="middle" fill="#0F172A" font-size="10">महात्मा फुले (भिडे वाडा, पुणे)</text>'
    + '<circle cx="430" cy="96" r="8" fill="#CCFBF1" stroke="#0D9488" stroke-width="2.5" class="mh-nd"/>'
    + '<rect x="352" y="38" width="158" height="44" rx="8" fill="#F0FDFA" stroke="#0D9488"/><text x="431" y="56" text-anchor="middle" fill="#0F766E" font-size="11.5" font-weight="700">१८७३–१९२७ प्रबोधन पर्व</text><text x="431" y="73" text-anchor="middle" fill="#0F172A" font-size="10">सत्यशोधक | आरक्षण | महाड</text>'
    + '<circle cx="604" cy="96" r="8" fill="#FEE2E2" stroke="#DC2626" stroke-width="2.5" class="mh-nd"/>'
    + '<rect x="524" y="114" width="156" height="48" rx="8" fill="#FEF2F2" stroke="#DC2626"/><text x="602" y="132" text-anchor="middle" fill="#B91C1C" font-size="11.5" font-weight="700">१ मे १९६० — महाराष्ट्र दिन</text><text x="602" y="150" text-anchor="middle" fill="#0F172A" font-size="10">१०६ हुतात्मे | यशवंतराव चव्हाण</text>'
    + '<text x="350" y="185" text-anchor="middle" fill="#475569" font-size="11" font-weight="700">पोलीस भरती फोकस: समाजसुधारकांच्या संस्था + वृत्तपत्रे + संयुक्त महाराष्ट्र (६०% प्रश्न इथून!)</text>'
    + '</svg>';

  /* BRANCH 1 SVG: SOCIAL REFORMERS VISUAL HUB */
  const SVG_REFORMERS = '<svg viewBox="0 0 680 140" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="1" y="1" width="678" height="138" rx="12" fill="#FFFFFF" stroke="#CBD5E1"/>'
    + '<rect x="14" y="16" width="154" height="106" rx="9" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.5"/>'
    + '<text x="91" y="36" text-anchor="middle" fill="#1D4ED8" font-size="12" font-weight="700">महात्मा फुले</text>'
    + '<text x="91" y="56" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="700">सत्यशोधक समाज (1873)</text>'
    + '<text x="91" y="76" text-anchor="middle" fill="#475569" font-size="10">गुलामगिरी, शेतकऱ्याचा असूड</text>'
    + '<text x="91" y="96" text-anchor="middle" fill="#475569" font-size="10">पहिली मुलींची शाळा (1848)</text>'
    + '<rect x="180" y="16" width="154" height="106" rx="9" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5"/>'
    + '<text x="257" y="36" text-anchor="middle" fill="#0F766E" font-size="12" font-weight="700">राजर्षी शाहू महाराज</text>'
    + '<text x="257" y="56" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="700">50% आरक्षण (1902)</text>'
    + '<text x="257" y="76" text-anchor="middle" fill="#475569" font-size="10">कोल्हापूर संस्थान</text>'
    + '<text x="257" y="96" text-anchor="middle" fill="#475569" font-size="10">मोफत व सक्तीचे शिक्षण</text>'
    + '<rect x="346" y="16" width="154" height="106" rx="9" fill="#F5F3FF" stroke="#7C3AED" stroke-width="1.5"/>'
    + '<text x="423" y="36" text-anchor="middle" fill="#6D28D9" font-size="12" font-weight="700">डॉ. बाबासाहेब आंबेडकर</text>'
    + '<text x="423" y="56" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="700">बहिष्कृत हितकारिणी (1924)</text>'
    + '<text x="423" y="76" text-anchor="middle" fill="#475569" font-size="10">मूकनायक (1920), महाड (1927)</text>'
    + '<text x="423" y="96" text-anchor="middle" fill="#475569" font-size="10">धम्मदीक्षा: 14 ऑक्टो. 1956</text>'
    + '<rect x="512" y="16" width="154" height="106" rx="9" fill="#FFFBEB" stroke="#D97706" stroke-width="1.5"/>'
    + '<text x="589" y="36" text-anchor="middle" fill="#B45309" font-size="12" font-weight="700">महर्षी धोंडो के. कर्वे</text>'
    + '<text x="589" y="56" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="700">SNDT विद्यापीठ (1916)</text>'
    + '<text x="589" y="76" text-anchor="middle" fill="#475569" font-size="10">विधवा विवाहोत्तेजक मंडळी</text>'
    + '<text x="589" y="96" text-anchor="middle" fill="#475569" font-size="10">भारतरत्न (1958 — पहिले MH)</text>'
    + '</svg>';

  const DATA = {
    id: "gk_03_maharashtracha_itihas",
    subject: "सामान्य ज्ञान (GK)",
    root: {
      title: "महाराष्ट्राचा इतिहास (History of Maharashtra)",
      weight: "2–3 प्रश्न हमखास (पोलीस भरती)",
      svgIcon: "book",
      diagramSvg: DIAGRAM_SVG,
      core: "शिवकालीन स्वराज्य, महाराष्ट्राचे समाजसुधारक (संस्था व वृत्तपत्रे), आणि संयुक्त महाराष्ट्र चळवळ (१ मे १९६०) — हे तीन स्तंभ म्हणजे हमखास गुण!"
    },
    branches: [
      {
        title: "१. महाराष्ट्राचे थोर समाजसुधारक व संस्था",
        color: "#2563EB",
        svgIcon: "layers",
        branchSvg: SVG_REFORMERS,
        nodes: [
          {
            title: "प्रमुख संस्था, ग्रंथ व उपाध्या (एका नजरेत)",
            badge: "१००% हमखास",
            summary: "महाराष्ट्र ही समाजसुधारकांची भूमी आहे; पोलीस भरतीत दरवर्षी किमान १–२ प्रश्न संस्था व संस्थापक जोडीवर विचारले जातात.",
            smartHint: "जोड्या पक्क्या ठेवा: फुले = सत्यशोधक (1873), रानडे/आत्माराम पांडुरंग = प्रार्थना समाज (1867), कर्वे = SNDT महिला विद्यापीठ (1916), भाऊराव पाटील = रयत शिक्षण संस्था (1919).",
            weakSpotAlert: "प्रार्थना समाजाची स्थापना १८६७ मध्ये मुंबईत 'डॉ. आत्माराम पांडुरंग' यांनी केली (न्या. रानडे नंतर सामील झाले). तसेच 'भारतरत्न' मिळवणारे पहिले महाराष्ट्रीयन महर्षी कर्वे (1958) आहेत!",
            rows: [
              ["बाळशास्त्री जांभेकर", "दर्पण (1832 — पहिले मराठी वृत्तपत्र) | मराठी वृत्तपत्रांचे जनक"],
              ["लोकहितवादी (गो. ह. देशमुख)", "शतपत्रे (प्रभाकर वृत्तपत्रातून प्रसिद्ध)"],
              ["गोपाळ गणेश आगरकर", "सुधारक (1888) | आधी सामाजिक सुधारणा की राजकीय? -> सामाजिक!"],
              ["विठ्ठल रामजी शिंदे", "डिप्रेस्ड क्लासेस मिशन (1906, मुंबई)"],
              ["कर्मवीर भाऊराव पाटील", "रयत शिक्षण संस्था (1919, काळे — सातारा) | कमवा व शिका"]
            ],
            stepByStepExamples: [
              { word: "सत्यशोधक समाज -> २४ सप्टेंबर १८७३ -> पुणे", reason: "परीक्षेत प्रश्न: सत्यशोधक समाजाची स्थापना कोणी व कधी केली? -> उत्तर: महात्मा जोतीराव फुले, 1873." },
              { word: "मूकनायक (1920) + बहिष्कृत भारत (1927) -> डॉ. आंबेडकर", reason: "परीक्षेत प्रश्न: मूकनायक वृत्तपत्र कोणी सुरू केले? -> उत्तर: डॉ. बाबासाहेब आंबेडकर (शाहू महाराजांची मदत)." }
            ]
          }
        ]
      },
      {
        title: "२. छत्रपती शिवाजी महाराज व स्वराज्य (मराठा कालखंड)",
        color: "#D97706",
        svgIcon: "shield",
        nodes: [
          {
            title: "शिवकाळातील प्रमुख घटना, किल्ले व अष्टप्रधान मंडळ",
            badge: "पक्के गुण",
            summary: "छत्रपती शिवाजी महाराजांचा जन्म १९ फेब्रुवारी १६३० रोजी शिवनेरी (पुणे) येथे झाला. ६ जून १६७४ रोजी रायगडावर राज्याभिषेक होऊन हिंदवी स्वराज्याची औपचारिक स्थापना झाली.",
            smartHint: "प्रमुख तारखा: 1646 तोरणा (पहिले तोरण), 1659 प्रतापगड (अफझलखान वध), 1665 पुरंदरचा तह (मिर्झाराजे जयसिंग), 1674 राज्याभिषेक (गागाभट्ट).",
            weakSpotAlert: "पहिले जिंकलेले स्वराज्याचे तोरण = तोरणा किल्ला (प्रचंडगड), पण राज्याभिषेकाची राजधानी = रायगड (पूर्वाश्रमीचा रायरी)!",
            rows: [
              ["अष्टप्रधान: पेशवा / अमात्य", "पंतप्रधान (मोरोपंत पिंगळे) | अर्थमंत्री (रामचंद्रपंत)"],
              ["सेनापती / सुमंत", "सरनौबत (हंबीरराव मोहिते) | परराष्ट्र मंत्री (रामचंद्र त्र्यंबक)"],
              ["नौदलाचे जनक", "छत्रपती शिवाजी महाराज (सिंधुदुर्ग व विजयदुर्ग जलदुर्ग)"],
              ["छत्रपती संभाजी महाराज", "बुधभूषण ग्रंथ | जन्म: पुरंदर किल्ला (१४ मे १६५७)"]
            ],
            stepByStepExamples: [
              { word: "६ जून १६७४ -> रायगड -> शिवराज्याभिषेक", reason: "परीक्षेत प्रश्न: शिवाजी महाराजांचा राज्याभिषेक कोणत्या किल्ल्यावर झाला? -> उत्तर: रायगड." }
            ]
          }
        ]
      },
      {
        title: "३. महाराष्ट्रातील वृत्तपत्रे व क्रांतिकारी चळवळ",
        color: "#0D9488",
        svgIcon: "branch",
        nodes: [
          {
            title: "वृत्तपत्रे-संपादक व स्वातंत्र्यलढ्यातील महाराष्ट्र",
            badge: "हमखास १ प्रश्न",
            summary: "लोकमान्य टिळकांनी केसरी (मराठी) व मराठा (इंग्रजी) सुरू केले. स्वा. सावरकरांनी मित्रमेळा (1899) व अभिनव भारत (1904) ही क्रांतिकारी संघटना स्थापली.",
            smartHint: "केसरी = मराठी (पहिले संपादक: आगरकर!), मराठा = इंग्रजी (पहिले संपादक: टिळक!). वासुदेव बळवंत फडके = आद्य क्रांतिकारक.",
            weakSpotAlert: "केसरीचे पहिले संपादक टिळक नसून 'गोपाळ गणेश आगरकर' होते! हा पोलीस भरतीचा आवडता फसवण्याचा प्रश्न आहे.",
            rows: [
              ["दर्पण (1832) / दिग्दर्शन", "बाळशास्त्री जांभेकर (६ जानेवारी = पत्रकार दिन)"],
              ["केसरी (मराठी) / मराठा (इंग्रजी)", "१८८१ — लोकमान्य टिळक (केसरी पहिले संपादक: आगरकर)"],
              ["दीनबंधू (1877)", "कृष्णराव भालेकर (सत्यशोधक चळवळीचे मुखपत्र)"],
              ["अभिनव भारत (1904)", "स्वातंत्र्यवीर वि. दा. सावरकर (नाशिक)"],
              ["प्रतिसरकार (पत्री सरकार, 1943)", "क्रांतीसिंह नाना पाटील (सातारा)"]
            ],
            stepByStepExamples: [
              { word: "६ जानेवारी -> दर्पण -> मराठी पत्रकार दिन", reason: "परीक्षेत प्रश्न: मराठी पत्रकार दिन कोणाच्या स्मरणार्थ साजरा केला जातो? -> उत्तर: बाळशास्त्री जांभेकर." },
              { word: "सातारा -> १९४३ -> क्रांतीसिंह नाना पाटील", reason: "परीक्षेत प्रश्न: १९४२ च्या आंदोलनात साताऱ्यात प्रतिसरकार कोणी स्थापन केले? -> उत्तर: क्रांतीसिंह नाना पाटील." }
            ]
          }
        ]
      },
      {
        title: "४. संयुक्त महाराष्ट्र चळवळ (१ मे १९६०)",
        color: "#7C3AED",
        svgIcon: "target",
        nodes: [
          {
            title: "महाराष्ट्र राज्याची निर्मिती व प्रमुख नेते",
            badge: "वेरी इम्पॉर्टंट",
            summary: "मुंबईसह संयुक्त महाराष्ट्र मिळवण्यासाठी १०६ हुतात्म्यांनी बलिदान दिले. १ मे १९६० रोजी पंडित नेहरूंच्या हस्ते महाराष्ट्र राज्याची स्थापना झाली.",
            smartHint: "संयुक्त महाराष्ट्र समिती (1956, पुणे): अध्यक्ष = श्रीपाद अमृत डांगे, सरचिटणीस = एस. एम. जोशी. पहिले मुख्यमंत्री = यशवंतराव चव्हाण. पहिले राज्यपाल = श्रीप्रकाश.",
            weakSpotAlert: "१ मे १९६० ला महाराष्ट्रात फक्त २६ जिल्हे व ४ प्रशासकीय विभाग होते (सध्या ३६ जिल्हे व ६ विभाग आहेत)!",
            rows: [
              ["स्थापना दिन", "१ मे १९६० (स्थापनेवेळी २६ जिल्हे, ४ विभाग)"],
              ["पहिले मुख्यमंत्री / राज्यपाल", "यशवंतराव चव्हाण | श्रीप्रकाश"],
              ["हुतात्मा चौक (फ्लोरा फाउंटन)", "मुंबई — १०६ हुतात्म्यांचे स्मारक"],
              ["नागपूर करार (1953)", "विदर्भ महाराष्ट्रात सामील होण्यासाठी ऐतिहासिक करार"]
            ],
            stepByStepExamples: [
              { word: "१ मे १९६० -> २६ जिल्हे -> यशवंतराव चव्हाण", reason: "परीक्षेत प्रश्न: महाराष्ट्र राज्याचे पहिले मुख्यमंत्री कोण होते? -> उत्तर: यशवंतराव चव्हाण." }
            ]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "केसरी vs मराठा (लोकमान्य टिळक — १८८१)",
        leftTitle: "केसरी (Kesari)",
        rightTitle: "मराठा (Mahratta)",
        rows: [
          ["भाषा", "मराठी भाषेतून प्रसिद्ध", "इंग्रजी भाषेतून प्रसिद्ध"],
          ["पहिले संपादक", "गोपाळ गणेश आगरकर", "लोकमान्य बाळ गंगाधर टिळक"]
        ],
        takeaway: "मराठीत केसरी (आगरकर) आणि इंग्रजीत मराठा (टिळक) — उलट लक्षात ठेवा!"
      }
    ],
    quickCheck: [
      {
        q: "सत्यशोधक समाजाची स्थापना महात्मा जोतीराव फुले यांनी कधी केली? (पोलीस भरती PYQ)",
        o: ["1848", "1867", "1873", "1885"],
        a: 2,
        hint: "२४ सप्टेंबर १८७३ रोजी पुण्यात स्थापना झाली.",
        e: "२४ सप्टेंबर १८७३ रोजी पुण्यात सत्यशोधक समाजाची स्थापना झाली.",
        explanation: "महात्मा फुले यांनी २४ सप्टेंबर १८७३ रोजी पुण्यात सत्यशोधक समाजाची स्थापना केली."
      },
      {
        q: "भारतरत्न पुरस्कार मिळवणारे पहिले महाराष्ट्रीयन व्यक्ती कोण?",
        o: ["डॉ. बाबासाहेब आंबेडकर", "महर्षी धोंडो केशव कर्वे", "विनोबा भावे", "लता मंगेशकर"],
        a: 1,
        hint: "१९५८ मध्ये त्यांच्या १०० व्या वाढदिवशी हा सन्मान मिळाला.",
        e: "महर्षी धोंडो केशव कर्वे यांना १९५८ मध्ये भारतरत्न मिळाले.",
        explanation: "महर्षी धोंडो केशव कर्वे (१९५८) हे भारतरत्न पुरस्कार मिळवणारे पहिले महाराष्ट्रीयन आहेत."
      },
      {
        q: "मराठीतील पहिले वृत्तपत्र 'दर्पण' (१८३२) कोणी सुरू केले?",
        o: ["लोकमान्य टिळक", "बाळशास्त्री जांभेकर", "गोपाळ गणेश आगरकर", "महात्मा फुले"],
        a: 1,
        hint: "त्यांना 'मराठी वृत्तपत्रांचे जनक' म्हणतात.",
        e: "बाळशास्त्री जांभेकर यांनी ६ जानेवारी १८३२ रोजी 'दर्पण' सुरू केले.",
        explanation: "बाळशास्त्री जांभेकर यांनी ६ जानेवारी १८३२ रोजी मराठीतील पहिले वृत्तपत्र 'दर्पण' सुरू केले."
      },
      {
        q: "१ मे १९६० रोजी महाराष्ट्र राज्याच्या स्थापनेवेळी एकूण किती जिल्हे होते?",
        o: ["24", "26", "28", "36"],
        a: 1,
        hint: "सध्या ३६ आहेत; स्थापनेवेळी १० ने कमी होते.",
        e: "स्थापनेवेळी महाराष्ट्रात २६ जिल्हे व ४ प्रशासकीय विभाग होते.",
        explanation: "१ मे १९६० रोजी महाराष्ट्राची स्थापना झाली तेव्हा २६ जिल्हे व ४ प्रशासकीय विभाग होते."
      },
      {
        q: "'रयत शिक्षण संस्थेची' स्थापना कोणी केली? (पोलीस भरती PYQ)",
        o: ["महर्षी कर्वे", "कर्मवीर भाऊराव पाटील", "डॉ. पंजाबराव देशमुख", "महात्मा फुले"],
        a: 1,
        hint: "'कमवा व शिका' या योजनेचे जनक.",
        e: "कर्मवीर भाऊराव पाटील यांनी १९१९ मध्ये रयत शिक्षण संस्था स्थापन केली.",
        explanation: "कर्मवीर भाऊराव पाटील यांनी १९१९ मध्ये सातारा जिल्ह्यातील काळे येथे रयत शिक्षण संस्थेची स्थापना केली."
      },
      {
        q: "कोल्हापूर संस्थानात मागासवर्गीयांसाठी ५०% आरक्षण देणारे क्रांतिकारी राजे कोण?",
        o: ["सयाजीराव गायकवाड", "राजर्षी छत्रपती शाहू महाराज", "प्रतापसिंह महाराज", "तुकोजीराव होळकर"],
        a: 1,
        hint: "२६ जुलै १९०२ रोजी ऐतिहासिक आरक्षण जाहीरनामा काढला.",
        e: "राजर्षी छत्रपती शाहू महाराज यांनी २६ जुलै १९०२ रोजी ५०% आरक्षण जाहीर केले.",
        explanation: "राजर्षी शाहू महाराजांनी २६ जुलै १९०२ रोजी कोल्हापूर संस्थानात ५०% आरक्षण लागू केले."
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
