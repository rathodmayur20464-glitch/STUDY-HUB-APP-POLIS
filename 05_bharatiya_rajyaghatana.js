/* ============================================================
   05_bharatiya_rajyaghatana.js — पोलीस भरती | सामान्य ज्ञान (GK) | प्रकरण ५
   भारतीय राज्यघटना (Animated 3-Pillar & Fundamental Rights Hub SVG)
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

  /* HERO ANIMATED 3-PILLAR CONSTITUTION ARCHITECTURE SVG */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 220" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<style>.cn-f{stroke-dasharray:7 4;animation:cnF 2.4s linear infinite}@keyframes cnF{to{stroke-dashoffset:-22}}</style>'
    + '<defs><marker id="arCn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#2563EB"/></marker></defs>'
    + '<rect x="1" y="1" width="698" height="218" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<rect x="180" y="14" width="340" height="38" rx="9" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.8"/>'
    + '<text x="350" y="38" text-anchor="middle" fill="#1D4ED8" font-size="13.5" font-weight="700">भारतीय राज्यघटना (२६ नोव्हें. १९४९ -> २६ जाने. १९५०)</text>'
    + '<line x1="250" y1="52" x2="120" y2="82" stroke="#2563EB" stroke-width="2" class="cn-f" marker-end="url(#arCn)"/>'
    + '<line x1="350" y1="52" x2="350" y2="82" stroke="#2563EB" stroke-width="2" class="cn-f" marker-end="url(#arCn)"/>'
    + '<line x1="450" y1="52" x2="580" y2="82" stroke="#2563EB" stroke-width="2" class="cn-f" marker-end="url(#arCn)"/>'
    + '<rect x="18" y="86" width="204" height="118" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.6"/>'
    + '<text x="120" y="108" text-anchor="middle" fill="#0F766E" font-size="12.5" font-weight="700">१. कायदेमंडळ (संसद — क. 79)</text>'
    + '<text x="120" y="128" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="700">राष्ट्रपती + राज्यसभा + लोकसभा</text>'
    + '<text x="120" y="148" text-anchor="middle" fill="#475569" font-size="10.5">राज्यसभा (क. 80 — स्थायी)</text>'
    + '<text x="120" y="166" text-anchor="middle" fill="#475569" font-size="10.5">लोकसभा (क. 81 — 5 वर्षे)</text>'
    + '<text x="120" y="188" text-anchor="middle" fill="#0F766E" font-size="10.5" font-weight="700">कार्य: कायदे तयार करणे</text>'
    + '<rect x="248" y="86" width="204" height="118" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.6"/>'
    + '<text x="350" y="108" text-anchor="middle" fill="#B45309" font-size="12.5" font-weight="700">२. कार्यकारी मंडळ</text>'
    + '<text x="350" y="128" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="700">राष्ट्रपती (क. 52) व पंतप्रधान</text>'
    + '<text x="350" y="148" text-anchor="middle" fill="#475569" font-size="10.5">राज्यात: राज्यपाल व मुख्यमंत्री</text>'
    + '<text x="350" y="166" text-anchor="middle" fill="#475569" font-size="10.5">मंत्रिमंडळ लोकसभेला जबाबदार</text>'
    + '<text x="350" y="188" text-anchor="middle" fill="#B45309" font-size="10.5" font-weight="700">कार्य: कायद्याची अंमलबजावणी</text>'
    + '<rect x="478" y="86" width="204" height="118" rx="10" fill="#F5F3FF" stroke="#7C3AED" stroke-width="1.6"/>'
    + '<text x="580" y="108" text-anchor="middle" fill="#6D28D9" font-size="12.5" font-weight="700">३. न्यायमंडळ (स्वतंत्र)</text>'
    + '<text x="580" y="128" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="700">सर्वोच्च न्यायालय (क. 124)</text>'
    + '<text x="580" y="148" text-anchor="middle" fill="#475569" font-size="10.5">उच्च न्यायालय (क. 214)</text>'
    + '<text x="580" y="166" text-anchor="middle" fill="#475569" font-size="10.5">क. 32: घटनेचा आत्मा (रिट्स)</text>'
    + '<text x="580" y="188" text-anchor="middle" fill="#6D28D9" font-size="10.5" font-weight="700">कार्य: घटनेचे व हक्कांचे रक्षण</text>'
    + '</svg>';

  /* BRANCH 1 SVG: 6 FUNDAMENTAL RIGHTS HUB */
  const SVG_RIGHTS = '<svg viewBox="0 0 680 140" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<style>.fr-p{transform-box:fill-box;transform-origin:center;animation:frP 2.4s ease-in-out infinite}@keyframes frP{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}</style>'
    + '<rect x="1" y="1" width="678" height="138" rx="12" fill="#FFFFFF" stroke="#CBD5E1"/>'
    + '<text x="340" y="21" text-anchor="middle" fill="#1D4ED8" font-size="12.5" font-weight="700">भाग ३ — ६ मूलभूत हक्क (कलम १२ ते ३५ | अमेरिका घटनेवरून)</text>'
    + '<rect x="16" y="34" width="206" height="42" rx="8" fill="#EFF6FF" stroke="#2563EB"/><text x="119" y="52" text-anchor="middle" fill="#1D4ED8" font-size="11" font-weight="700">१. समतेचा हक्क (क. 14–18)</text><text x="119" y="68" text-anchor="middle" fill="#0F172A" font-size="10">क. 17 अस्पृश्यता नष्ट</text>'
    + '<rect x="237" y="34" width="206" height="42" rx="8" fill="#F0FDFA" stroke="#0D9488"/><text x="340" y="52" text-anchor="middle" fill="#0F766E" font-size="11" font-weight="700">२. स्वातंत्र्याचा हक्क (क. 19–22)</text><text x="340" y="68" text-anchor="middle" fill="#0F172A" font-size="10">क. 21 जीविताचा, 21A शिक्षण</text>'
    + '<rect x="458" y="34" width="206" height="42" rx="8" fill="#FFFBEB" stroke="#D97706"/><text x="561" y="52" text-anchor="middle" fill="#B45309" font-size="11" font-weight="700">३. शोषणाविरुद्ध (क. 23–24)</text><text x="561" y="68" text-anchor="middle" fill="#0F172A" font-size="10">क. 24 बालमजुरी बंदी</text>'
    + '<rect x="16" y="86" width="206" height="42" rx="8" fill="#F5F3FF" stroke="#7C3AED"/><text x="119" y="104" text-anchor="middle" fill="#6D28D9" font-size="11" font-weight="700">४. धर्मस्वातंत्र्य (क. 25–28)</text><text x="119" y="120" text-anchor="middle" fill="#0F172A" font-size="10">कोणताही धर्म पाळण्याचे स्वातंत्र्य</text>'
    + '<rect x="237" y="86" width="206" height="42" rx="8" fill="#F0FDF4" stroke="#16A34A"/><text x="340" y="104" text-anchor="middle" fill="#15803D" font-size="11" font-weight="700">५. सांस्कृतिक-शैक्षणिक (क. 29–30)</text><text x="340" y="120" text-anchor="middle" fill="#0F172A" font-size="10">अल्पसंख्याकांचे संरक्षण</text>'
    + '<rect x="458" y="86" width="206" height="42" rx="8" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.8" class="fr-p"/><text x="561" y="104" text-anchor="middle" fill="#B91C1C" font-size="11" font-weight="700">६. घटनात्मक उपाय (क. 32)</text><text x="561" y="120" text-anchor="middle" fill="#0F172A" font-size="10">डॉ. आंबेडकर: घटनेचा आत्मा!</text>'
    + '</svg>';

  const DATA = {
    id: "gk_05_bharatiya_rajyaghatana",
    subject: "सामान्य ज्ञान (GK)",
    root: {
      title: "भारतीय राज्यघटना (Indian Constitution)",
      weight: "3–4 प्रश्न हमखास (पोलीस भरती)",
      svgIcon: "shield",
      diagramSvg: DIAGRAM_SVG,
      core: "घटना समिती (डॉ. राजेंद्र प्रसाद & मसुदा समिती डॉ. आंबेडकर), ६ मूलभूत हक्क (क. 12–35), संसद व महत्त्वाची कलमे — सर्व काही व्हिज्युअल फॉर्ममध्ये!"
    },
    branches: [
      {
        title: "१. मूलभूत हक्क, मार्गदर्शक तत्त्वे व कर्तव्ये",
        color: "#2563EB",
        svgIcon: "shield",
        branchSvg: SVG_RIGHTS,
        nodes: [
          {
            title: "भाग ३ (हक्क), भाग ४ (DPSP) व भाग ४अ (कर्तव्ये)",
            badge: "१००% हमखास",
            summary: "मूळ घटनेत ७ मूलभूत हक्क होते; ४४ व्या घटनादुरुस्तीने (1978) मालमत्तेचा हक्क (क. 31) काढून कलम 300A मध्ये कायदेशीर हक्क केला — आता ६ मूलभूत हक्क आहेत.",
            smartHint: "स्रोत ट्रिक: मूलभूत हक्क = अमेरिका | मार्गदर्शक तत्त्वे (DPSP, क. 36–51) = आयर्लंड | मूलभूत कर्तव्ये (क. 51A) = रशिया (सध्या ११ कर्तव्ये) | संसदीय पद्धत = ब्रिटन.",
            weakSpotAlert: "मूळ राज्यघटनेत 'मूलभूत कर्तव्ये' नव्हती! ती ४२ व्या घटनादुरुस्तीने (1976, स्वर्णसिंग समिती) जोडली (१० कर्तव्ये), आणि ११ वे कर्तव्य ८६ व्या दुरुस्तीने (2002) जोडले.",
            rows: [
              ["कलम 17 / कलम 18", "अस्पृश्यता निर्मूलन | पदव्या नष्ट करणे"],
              ["कलम 21A (86 वी दुरुस्ती)", "6 ते 14 वयोगटास मोफत व सक्तीचे प्राथमिक शिक्षण"],
              ["कलम 32 (डॉ. आंबेडकर)", "संवैधानिक उपायांचा हक्क — भारतीय घटनेचा आत्मा व हृदय"],
              ["कलम 40 / कलम 44 (DPSP)", "ग्रामपंचायतींची स्थापना | समान नागरी कायदा (UCC)"]
            ],
            stepByStepExamples: [
              { word: "कलम 17 -> अस्पृश्यता बंदी -> समतेचा हक्क", reason: "परीक्षेत प्रश्न: अस्पृश्यता नष्ट करण्याचे कलम कोणते? -> उत्तर: कलम 17." },
              { word: "कलम 51A -> रशिया -> 42 वी दुरुस्ती (1976)", reason: "परीक्षेत प्रश्न: मूलभूत कर्तव्ये कोणत्या कलमात आहेत? -> उत्तर: कलम 51A." }
            ]
          }
        ]
      },
      {
        title: "२. घटना समिती, सरनामा व घटनादुरुस्त्या",
        color: "#0D9488",
        svgIcon: "book",
        nodes: [
          {
            title: "२ वर्षे ११ महिने १८ दिवस व सर्वात महत्त्वाच्या दुरुस्त्या",
            badge: "हमखास १ प्रश्न",
            summary: "घटना समितीची पहिली बैठक ९ डिसेंबर १९४६ रोजी झाली. २६ नोव्हेंबर १९४९ रोजी घटना स्वीकारली (संविधान दिन) आणि २६ जानेवारी १९५० रोजी लागू झाली.",
            smartHint: "समिती अध्यक्ष: घटना समिती = डॉ. राजेंद्र प्रसाद (तात्पुरते: सच्चिदानंद सिन्हा), मसुदा समिती (7 सदस्य) = डॉ. बाबासाहेब आंबेडकर, घटनात्मक सल्लागार = बी. एन. राव.",
            weakSpotAlert: "४२ वी घटनादुरुस्ती (1976) ला 'मिनी कॉन्स्टिट्यूशन' म्हणतात — यात सरनाम्यात 'समाजवादी, धर्मनिरपेक्ष, एकात्मता' हे ३ शब्द जोडले. सरनामा आतापर्यंत फक्त एकदाच दुरुस्त झाला!",
            rows: [
              ["४२ वी दुरुस्ती (1976)", "मिनी कॉन्स्टिट्यूशन — ३ नवीन शब्द + मूलभूत कर्तव्ये"],
              ["६१ वी दुरुस्ती (1989)", "मतदानाचे वय २१ वरून १८ वर्षे केले!"],
              ["७३ वी / ७४ वी दुरुस्ती (1992)", "पंचायत राज (ग्रामीण) | नगरपालिका (शहरी)"],
              ["१०१ वी दुरुस्ती (2016)", "वस्तू व सेवा कर (GST) लागू"],
              ["कलम 368 (दक्षिण आफ्रिका)", "घटनादुरुस्तीची पद्धत"]
            ],
            stepByStepExamples: [
              { word: "६१ वी घटनादुरुस्ती -> 1989 -> मतदानाचे वय 21 वरून 18", reason: "परीक्षेत प्रश्न: मतदानाचे वय १८ वर्षे कोणत्या घटनादुरुस्तीने केले? -> उत्तर: ६१ वी दुरुस्ती." }
            ]
          }
        ]
      },
      {
        title: "३. राष्ट्रपती, पंतप्रधान, संसद व आणीबाणी",
        color: "#D97706",
        svgIcon: "layers",
        nodes: [
          {
            title: "वयोमर्यादा, कार्यकाळ व ३ आणीबाणी कलमे",
            badge: "सोपे व पक्के गुण",
            summary: "राष्ट्रपती हे देशाचे प्रथम नागरिक व तिन्ही सेनादलांचे सरसेनापती असतात. धनविधेयक (कलम 110) फक्त लोकसभेतच मांडता येते.",
            smartHint: "आणीबाणी ट्रिक (+4 जोडा): कलम 352 (राष्ट्रीय आणीबाणी) -> कलम 356 (राष्ट्रपती राजवट) -> कलम 360 (आर्थिक आणीबाणी — भारतात कधीच लागली नाही!).",
            weakSpotAlert: "लोकसभेसाठी किमान वय 25 वर्षे, राज्यसभेसाठी 30 वर्षे, आणि राष्ट्रपती/उपराष्ट्रपती/राज्यपालांसाठी 35 वर्षे आहे — वयात गोंधळ करू नका!",
            rows: [
              ["संसदेचे संयुक्त अधिवेशन (क. 108)", "राष्ट्रपती बोलावतात; अध्यक्षस्थान लोकसभा अध्यक्ष भूषवतात!"],
              ["राष्ट्रपतींचा दयेचा अधिकार / महाभियोग", "कलम 72 (क्षमादान) | कलम 61 (महाभियोग)"],
              ["निवडणूक आयोग / वित्त आयोग", "कलम 324 (निवडणूक आयोग) | कलम 280 (वित्त आयोग)"],
              ["किमान वय चार्ट", "मतदान: 18 | ग्रा.पं.: 21 | लोकसभा/विधानसभा: 25 | राज्यसभा: 30 | राष्ट्रपती: 35"]
            ],
            stepByStepExamples: [
              { word: "कलम 356 -> राज्यातील घटनात्मक यंत्रणा कोलमडणे -> राष्ट्रपती राजवट", reason: "परीक्षेत प्रश्न: राज्यात राष्ट्रपती राजवट कोणत्या कलमान्वये लावली जाते? -> उत्तर: कलम 356." }
            ]
          }
        ]
      },
      {
        title: "४. राज्य शासन (राज्यपाल, मुख्यमंत्री व महाधिवक्ता)",
        color: "#7C3AED",
        svgIcon: "target",
        nodes: [
          {
            title: "महाराष्ट्र विधिमंडळ (विधानसभा 288 व विधानपरिषद 78)",
            badge: "महाराष्ट्र स्पेशल",
            summary: "महाराष्ट्रात द्विसदनी विधिमंडळ आहे — विधानसभा (कनिष्ठ सभागृह, 288 सदस्य) आणि विधानपरिषद (वरिष्ठ स्थायी सभागृह, 78 सदस्य).",
            smartHint: "महाराष्ट्र जागा पाठ करा: लोकसभा = 48, राज्यसभा = 19, विधानसभा = 288, विधानपरिषद = 78. राज्याचा सर्वोच्च कायदा अधिकारी = महाधिवक्ता (क. 165).",
            weakSpotAlert: "राज्यपालांची नेमणूक राष्ट्रपती करतात (निवडणूक नाही!) आणि त्यांना शपथ उच्च न्यायालयाचे मुख्य न्यायाधीश देतात.",
            rows: [
              ["महाराष्ट्र लोकसभा / राज्यसभा", "48 (देशात २रा क्रमांक) | 19"],
              ["महाराष्ट्र विधानसभा / विधानपरिषद", "288 | 78 (स्थायी सभागृह — कार्यकाळ 6 वर्षे)"],
              ["महान्यायवादी (केंद्र) / महाधिवक्ता (राज्य)", "कलम 76 (Attorney General) | कलम 165 (Advocate General)"]
            ],
            stepByStepExamples: [
              { word: "महाराष्ट्र विधानसभा -> 288 | विधानपरिषद -> 78", reason: "परीक्षेत प्रश्न: महाराष्ट्र विधानसभेची सदस्य संख्या किती? -> उत्तर: 288." }
            ]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "लोकसभा vs राज्यसभा (संसदेची २ सभागृहे)",
        leftTitle: "लोकसभा (क. 81)",
        rightTitle: "राज्यसभा (क. 80)",
        rows: [
          ["सभागृह प्रकार", "कनिष्ठ व अस्थायी (5 वर्षे)", "वरिष्ठ व स्थायी (कधीच विसर्जित नाही)"],
          ["किमान वय", "25 वर्षे", "30 वर्षे"],
          ["अध्यक्ष", "लोकसभा अध्यक्ष (Speaker)", "उपराष्ट्रपती (पदसिद्ध सभापती)"],
          ["महाराष्ट्राच्या जागा", "48 जागा", "19 जागा"]
        ],
        takeaway: "धनविधेयकावर पूर्ण अधिकार लोकसभेचा असतो; राज्यसभा ते फक्त १४ दिवस रोखू शकते!"
      }
    ],
    quickCheck: [
      {
        q: "डॉ. बाबासाहेब आंबेडकरांनी कोणत्या कलमाला 'भारतीय राज्यघटनेचा आत्मा' म्हटले आहे? (पोलीस भरती PYQ)",
        o: ["कलम 14", "कलम 17", "कलम 21", "कलम 32"],
        a: 3,
        hint: "संवैधानिक उपायांचा हक्क (सर्वोच्च न्यायालयात दाद मागण्याचा हक्क).",
        e: "कलम 32 ला डॉ. आंबेडकरांनी घटनेचा आत्मा व हृदय म्हटले आहे.",
        explanation: "कलम 32 (घटनात्मक उपायांचा हक्क) मुळे मूलभूत हक्कांचे रक्षण होते, म्हणून त्याला घटनेचा आत्मा म्हणतात."
      },
      {
        q: "कोणत्या घटनादुरुस्तीने मतदानाचे किमान वय २१ वरून १८ वर्षे करण्यात आले?",
        o: ["४२ वी", "४४ वी", "६१ वी", "७३ वी"],
        a: 2,
        hint: "राजीव गांधी पंतप्रधान असताना १९८९ मध्ये ही दुरुस्ती झाली.",
        e: "६१ व्या घटनादुरुस्तीने (1989) मतदानाचे वय १८ वर्षे झाले.",
        explanation: "६१ व्या घटनादुरुस्तीने (1989) कलम 326 मध्ये बदल करून मतदानाचे वय २१ वरून १८ वर्षे केले."
      },
      {
        q: "महाराष्ट्रातून लोकसभेवर एकूण किती खासदार निवडून जातात?",
        o: ["19", "42", "48", "54"],
        a: 2,
        hint: "उत्तर प्रदेश (80) नंतर देशात दुसरा क्रमांक!",
        e: "महाराष्ट्रातून लोकसभेवर 48 आणि राज्यसभेवर 19 सदस्य निवडून जातात.",
        explanation: "महाराष्ट्राच्या लोकसभेच्या 48 जागा आणि राज्यसभेच्या 19 जागा आहेत."
      },
      {
        q: "भारतीय राज्यघटनेचे कलम 17 कशाशी संबंधित आहे?",
        o: ["शिक्षणाचा हक्क", "अस्पृश्यता निर्मूलन", "समान नागरी कायदा", "ग्रामपंचायत"],
        a: 1,
        hint: "समतेच्या हक्कातील सर्वात महत्त्वाचे कलम.",
        e: "कलम 17 अन्वये अस्पृश्यता कायद्याने नष्ट केली आहे.",
        explanation: "कलम 17 हे अस्पृश्यता निर्मूलन (Abolition of Untouchability) शी संबंधित आहे."
      },
      {
        q: "भारताच्या राज्यघटनेत 'मूलभूत कर्तव्ये' कोणत्या देशाच्या घटनेवरून घेतली आहेत?",
        o: ["अमेरिका", "ब्रिटन", "रशिया (USSR)", "आयर्लंड"],
        a: 2,
        hint: "४२ व्या घटनादुरुस्तीने (1976) कलम 51A मध्ये जोडली.",
        e: "मूलभूत कर्तव्ये रशिया (पूर्वीचा सोव्हिएत संघ) कडून घेतली आहेत.",
        explanation: "मूलभूत हक्क अमेरिकेकडून, DPSP आयर्लंडकडून आणि मूलभूत कर्तव्ये रशियाकडून घेतली आहेत."
      },
      {
        q: "संसदेच्या दोन्ही सभागृहांचे संयुक्त अधिवेशन (कलम 108) कोण बोलावतात?",
        o: ["पंतप्रधान", "लोकसभा अध्यक्ष", "राष्ट्रपती", "उपराष्ट्रपती"],
        a: 2,
        hint: "बोलावतात राष्ट्रपती, पण अध्यक्षस्थान लोकसभा अध्यक्ष भूषवतात!",
        e: "संयुक्त अधिवेशन राष्ट्रपती बोलावतात.",
        explanation: "कलम 108 नुसार संयुक्त अधिवेशन राष्ट्रपती बोलावतात व त्याचे अध्यक्षस्थान लोकसभा अध्यक्ष भूषवतात."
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
