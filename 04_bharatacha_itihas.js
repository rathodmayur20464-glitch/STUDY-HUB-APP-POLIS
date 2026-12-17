/* ============================================================
   04_bharatacha_itihas.js — पोलीस भरती | सामान्य ज्ञान (GK) | प्रकरण ४
   भारताचा इतिहास (Animated 3-Era Timeline & Freedom Struggle SVG)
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

  /* HERO ANIMATED 3-ERA TIMELINE SVG */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 195" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<style>.hi-f{stroke-dasharray:8 5;animation:hiF 2.4s linear infinite}@keyframes hiF{to{stroke-dashoffset:-26}}</style>'
    + '<defs><marker id="arHi" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#2563EB"/></marker></defs>'
    + '<rect x="1" y="1" width="698" height="193" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="23" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">भारताचा इतिहास — ३ कालखंडांचा अ‍ॅनिमेटेड प्रवाह</text>'
    + '<rect x="18" y="42" width="198" height="128" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.6"/>'
    + '<text x="117" y="62" text-anchor="middle" fill="#B45309" font-size="12.5" font-weight="700">१. प्राचीन भारत</text>'
    + '<text x="117" y="84" text-anchor="middle" fill="#0F172A" font-size="11">सिंधू संस्कृती (हडप्पा-लोथल)</text>'
    + '<text x="117" y="104" text-anchor="middle" fill="#475569" font-size="10.5">गौतम बुद्ध | महावीर</text>'
    + '<text x="117" y="124" text-anchor="middle" fill="#475569" font-size="10.5">मौर्य (अशोक) | गुप्त (सुवर्णयुग)</text>'
    + '<text x="117" y="148" text-anchor="middle" fill="#B45309" font-size="10" font-weight="700">वेद, चाणक्य अर्थशास्त्र</text>'
    + '<line x1="218" y1="106" x2="246" y2="106" stroke="#2563EB" stroke-width="2.4" class="hi-f" marker-end="url(#arHi)"/>'
    + '<rect x="250" y="42" width="198" height="128" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.6"/>'
    + '<text x="349" y="62" text-anchor="middle" fill="#0F766E" font-size="12.5" font-weight="700">२. मध्ययुगीन भारत</text>'
    + '<text x="349" y="84" text-anchor="middle" fill="#0F172A" font-size="11">दिल्ली सल्तनत (1206–1526)</text>'
    + '<text x="349" y="104" text-anchor="middle" fill="#475569" font-size="10.5">पानिपत युद्धे: 1526, 1556, 1761</text>'
    + '<text x="349" y="124" text-anchor="middle" fill="#475569" font-size="10.5">मुघल (बाबर-अकबर-शाहजहान)</text>'
    + '<text x="349" y="148" text-anchor="middle" fill="#0F766E" font-size="10" font-weight="700">भक्ती चळवळ | मराठा साम्राज्य</text>'
    + '<line x1="450" y1="106" x2="478" y2="106" stroke="#2563EB" stroke-width="2.4" class="hi-f" marker-end="url(#arHi)"/>'
    + '<rect x="482" y="42" width="200" height="128" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.8"/>'
    + '<text x="582" y="62" text-anchor="middle" fill="#1D4ED8" font-size="12.5" font-weight="700">३. आधुनिक व स्वातंत्र्यलढा</text>'
    + '<text x="582" y="84" text-anchor="middle" fill="#DC2626" font-size="11" font-weight="700">1857 उठाव -> 1885 काँग्रेस</text>'
    + '<text x="582" y="104" text-anchor="middle" fill="#0F172A" font-size="10.5">1920 असहकार | 1930 दांडी</text>'
    + '<text x="582" y="124" text-anchor="middle" fill="#0F172A" font-size="10.5">1942 छोडो भारत | आझाद हिंद</text>'
    + '<text x="582" y="148" text-anchor="middle" fill="#1D4ED8" font-size="10.5" font-weight="700">१५ ऑगस्ट १९४७ — स्वातंत्र्य!</text>'
    + '</svg>';

  /* BRANCH SVG: GANDHI ERA & MOVEMENTS FLOW */
  const SVG_FREEDOM = '<svg viewBox="0 0 680 125" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<style>.fr-f{stroke-dasharray:7 4;animation:frF 2s linear infinite}@keyframes frF{to{stroke-dashoffset:-22}}</style>'
    + '<defs><marker id="arFr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#DC2626"/></marker></defs>'
    + '<rect x="1" y="1" width="678" height="123" rx="12" fill="#FFFFFF" stroke="#CBD5E1"/>'
    + '<text x="340" y="21" text-anchor="middle" fill="#B91C1C" font-size="12.5" font-weight="700">राष्ट्रीय स्वातंत्र्यलढा (१९१७ ते १९४७ — कालानुक्रम अ‍ॅरो)</text>'
    + '<line x1="24" y1="68" x2="654" y2="68" stroke="#DC2626" stroke-width="2.2" class="fr-f" marker-end="url(#arFr)"/>'
    + '<rect x="16" y="42" width="114" height="52" rx="8" fill="#FFFBEB" stroke="#D97706"/><text x="73" y="62" text-anchor="middle" fill="#B45309" font-size="11" font-weight="700">1917 चंपारण्य</text><text x="73" y="80" text-anchor="middle" fill="#0F172A" font-size="10">पहिला सत्याग्रह</text>'
    + '<rect x="148" y="42" width="118" height="52" rx="8" fill="#FEF2F2" stroke="#DC2626"/><text x="207" y="62" text-anchor="middle" fill="#B91C1C" font-size="11" font-weight="700">1919 जालियनवाला</text><text x="207" y="80" text-anchor="middle" fill="#0F172A" font-size="10">13 एप्रिल (अमृतसर)</text>'
    + '<rect x="284" y="42" width="114" height="52" rx="8" fill="#EFF6FF" stroke="#2563EB"/><text x="341" y="62" text-anchor="middle" fill="#1D4ED8" font-size="11" font-weight="700">1920 असहकार</text><text x="341" y="80" text-anchor="middle" fill="#0F172A" font-size="10">चौरीचौरा (1922)</text>'
    + '<rect x="416" y="42" width="114" height="52" rx="8" fill="#F0FDFA" stroke="#0D9488"/><text x="473" y="62" text-anchor="middle" fill="#0F766E" font-size="11" font-weight="700">1930 दांडी यात्रा</text><text x="473" y="80" text-anchor="middle" fill="#0F172A" font-size="10">सविनय कायदेभंग</text>'
    + '<rect x="548" y="42" width="116" height="52" rx="8" fill="#F5F3FF" stroke="#7C3AED"/><text x="606" y="62" text-anchor="middle" fill="#6D28D9" font-size="11" font-weight="700">1942 छोडो भारत</text><text x="606" y="80" text-anchor="middle" fill="#0F172A" font-size="10">मुंबई (करा किंवा मरा)</text>'
    + '</svg>';

  const DATA = {
    id: "gk_04_bharatacha_itihas",
    subject: "सामान्य ज्ञान (GK)",
    root: {
      title: "भारताचा इतिहास (History of India)",
      weight: "2–3 प्रश्न हमखास (पोलीस भरती)",
      svgIcon: "book",
      diagramSvg: DIAGRAM_SVG,
      core: "प्राचीन भारत (सिंधू-बुद्ध-मौर्य), मध्ययुगीन (पानिपत-मुघल), आणि आधुनिक स्वातंत्र्यलढा (१८५७ ते १९४७) — सर्वाधिक ७०% प्रश्न आधुनिक इतिहासातून येतात!"
    },
    branches: [
      {
        title: "१. राष्ट्रीय स्वातंत्र्यलढा व गांधी युग (१८८५–१९४७)",
        color: "#DC2626",
        svgIcon: "target",
        branchSvg: SVG_FREEDOM,
        nodes: [
          {
            title: "काँग्रेस स्थापना, बंगाल फाळणी ते भारत छोडो",
            badge: "७०% प्रश्न इथून",
            summary: "२८ डिसेंबर १८८५ रोजी मुंबईत (गोकुळदास तेजपाल कॉलेज) ए. ओ. ह्यूम यांच्या पुढाकाराने राष्ट्रीय काँग्रेसची स्थापना झाली (पहिले अध्यक्ष: व्योमेशचंद्र बॅनर्जी).",
            smartHint: "गांधीजींचे सत्याग्रह क्रम ट्रिक: 'च खे अ अ दा छो' -> चंपारण्य (1917) -> खेडा (1918) -> अहमदाबाद (1918) -> असहकार (1920) -> दांडी (1930) -> छोडो भारत (1942).",
            weakSpotAlert: "भारतीय राष्ट्रीय काँग्रेसच्या पहिल्या 'महिला' अध्यक्ष अ‍ॅनी बेझंट (1917) होत्या, तर पहिल्या 'भारतीय महिला' अध्यक्ष सरोजिनी नायडू (1925) होत्या!",
            rows: [
              ["बंगालची फाळणी (1905)", "लॉर्ड कर्झन (रद्द केली: 1911 मध्ये लॉर्ड हार्डिंग)"],
              ["स्वराज्य माझा जन्मसिद्ध हक्क", "लोकमान्य टिळक (होमरूल लीग 1916 — पुणे)"],
              ["दांडी यात्रा (मीठ सत्याग्रह)", "१२ मार्च ते ६ एप्रिल १९३० (साबरमती ते दांडी, 78 अनुयायी)"],
              ["चले जाव / भारत छोडो", "८ ऑगस्ट १९४२ — गवालिया टँक मैदान, मुंबई (करा किंवा मरा)"],
              ["आझाद हिंद सेना / फॉरवर्ड ब्लॉक", "नेताजी सुभाषचंद्र बोस (तुम मुझे खून दो...)"]
            ],
            stepByStepExamples: [
              { word: "१३ एप्रिल १९१९ -> जालियनवाला बाग -> जनरल डायर", reason: "परीक्षेत प्रश्न: जालियनवाला बाग हत्याकांड कधी व कुठे झाले? -> उत्तर: 13 एप्रिल 1919, अमृतसर." },
              { word: "१९२९ लाहोर अधिवेशन -> पं. नेहरू -> पूर्ण स्वराज्य", reason: "परीक्षेत प्रश्न: 'पूर्ण स्वराज्य' ठराव कोणत्या अधिवेशनात मंजूर झाला? -> उत्तर: लाहोर अधिवेशन (1929)." }
            ]
          }
        ]
      },
      {
        title: "२. १८५७ चा उठाव व राष्ट्रीय प्रबोधन संस्था",
        color: "#2563EB",
        svgIcon: "shield",
        nodes: [
          {
            title: "१८५७ चे नेते, ब्रिटिश गव्हर्नर व समाजसुधारणा संस्था",
            badge: "हमखास १ प्रश्न",
            summary: "१० मे १८५७ रोजी मेरठ येथून उठावाची सुरुवात झाली (मंगल पांडे — बराकपूर छावणी). यानंतर ईस्ट इंडिया कंपनीची सत्ता संपून राणी व्हिक्टोरियाची सत्ता आली.",
            smartHint: "प्रमुख संस्था: ब्राह्म समाज = राजा राममोहन रॉय (1828), आर्य समाज = स्वामी दयानंद सरस्वती (1875, मुंबई), रामकृष्ण मिशन = स्वामी विवेकानंद (1897).",
            weakSpotAlert: "सतीची प्रथा बंद केली लॉर्ड विल्यम बेंटिंक (1829) यांनी (राजा राममोहन रॉय यांच्या प्रयत्नांनी), तर रेल्वे (1853, मुंबई-ठाणे) सुरू केली लॉर्ड डलहौसी यांनी!",
            rows: [
              ["१८५७ नेते", "झाशी: राणी लक्ष्मीबाई | कानपूर: नानासाहेब पेशवे | बिहार: कुंवरसिंह"],
              ["दत्तक वारसा नामंजूर (खालसा)", "लॉर्ड डलहौसी (पहिले संस्थान: सातारा 1848)"],
              ["पहिली रेल्वे भारतात", "१६ एप्रिल १८५३ — मुंबई ते ठाणे (34 km)"],
              ["भारताचे पहिले व शेवटचे गव्हर्नर जनरल", "पहिले स्वतंत्र: लॉर्ड माउंटबॅटन | पहिले भारतीय: सी. राजगोपालाचारी"]
            ],
            stepByStepExamples: [
              { word: "आर्य समाज -> 1875 -> वेदांकडे परत चला", reason: "परीक्षेत प्रश्न: 'वेदांकडे परत चला' ही घोषणा कोणी दिली? -> उत्तर: स्वामी दयानंद सरस्वती." }
            ]
          }
        ]
      },
      {
        title: "३. प्राचीन भारत (सिंधू, बौद्ध, जैन, मौर्य व गुप्त)",
        color: "#D97706",
        svgIcon: "layers",
        nodes: [
          {
            title: "सिंधू संस्कृती ते गुप्त सुवर्णयुग (सुपर शॉर्टकट)",
            badge: "झटपट रिव्हिजन",
            summary: "सिंधू संस्कृती ही नगररचनेसाठी प्रसिद्ध होती (हडप्पा, मोहेंजोदडो, लोथल बंदर). मौर्य सम्राट अशोकाने कलिंग युद्धानंतर (261 BC) बौद्ध धर्म स्वीकारला.",
            smartHint: "गौतम बुद्ध: जन्म = लुंबिनी, ज्ञान = बोधगया, पहिले प्रवचन = सारनाथ, महापरिनिर्वाण = कुशीनगर. गुप्त काळ = भारताचे सुवर्णयुग (समुद्रगुप्त = भारताचा नेपोलियन).",
            weakSpotAlert: "अर्थशास्त्र हा ग्रंथ 'कौटिल्य (चाणक्य)' यांनी लिहिला असून तो पैशाचा नाही तर 'राज्यशास्त्राचा' (राजनीती) ग्रंथ आहे!",
            rows: [
              ["लोथल (गुजरात) / दायमाबाद (MH)", "सिंधू संस्कृतीचे प्रमुख बंदर | महाराष्ट्रातील दक्षिणेकडील स्थळ"],
              ["चार वेद", "ऋग्वेद (सर्वात प्राचीन), यजुर्वेद, सामवेद (संगीत), अथर्ववेद"],
              ["वर्धमान महावीर (२४ वे तीर्थंकर)", "जैन धर्म — अहिंसा व त्रिरत्ने"],
              ["सारनाथचा अशोकस्तंभ", "भारताची राष्ट्रीय राजमुद्रा (४ सिंह, सत्यमेव जयते)"]
            ],
            stepByStepExamples: [
              { word: "सत्यमेव जयते -> मुंडकोपनिषद -> राष्ट्रीय ब्रीदवाक्य", reason: "परीक्षेत प्रश्न: 'सत्यमेव जयते' हे वाक्य कोणत्या उपनिषदातून घेतले आहे? -> उत्तर: मुंडकोपनिषद." }
            ]
          }
        ]
      },
      {
        title: "४. मध्ययुगीन भारत (पानिपत युद्धे व मुघल)",
        color: "#0D9488",
        svgIcon: "branch",
        nodes: [
          {
            title: "पानिपतची ३ युद्धे व प्रमुख वास्तू",
            badge: "पक्के गुण",
            summary: "१५२६ च्या पहिल्या पानिपत युद्धात बाबराने इब्राहिम लोदीचा पराभव करून मुघल साम्राज्याची पायाभरणी केली.",
            smartHint: "पानिपत ३ युद्धे: १ले (1526: बाबर vs लोदी), २रे (1556: अकबर vs हेमू), ३रे (14 जाने. 1761: मराठे [सदाशिवराव भाऊ] vs अहमदशाह अब्दाली).",
            weakSpotAlert: "कुतुबमिनारचे बांधकाम कुतुबुद्दीन ऐबकने सुरू केले, पण पूर्ण इल्तुतमिशने केले! दीन-ए-इलाही धर्म अकबराने सुरू केला.",
            rows: [
              ["पानिपत १ / २ / ३", "1526 | 1556 | 1761 (मराठ्यांचा ऐतिहासिक संग्राम)"],
              ["ताजमहाल व लाल किल्ला (दिल्ली)", "शाहजहान (आग्रा व दिल्ली)"],
              ["बीबी का मकबरा", "छत्रपती संभाजीनगर (औरंगजेब/आझमशाह — दख्खनचा ताज)"]
            ],
            stepByStepExamples: [
              { word: "१४ जानेवारी १७६१ -> पानिपत ३रे युद्ध -> मराठे vs अब्दाली", reason: "परीक्षेत प्रश्न: पानिपतचे तिसरे युद्ध कधी झाले? -> उत्तर: 1761." }
            ]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "राष्ट्रीय काँग्रेसच्या पहिल्या महिला अध्यक्ष",
        leftTitle: "अ‍ॅनी बेझंट (1917)",
        rightTitle: "सरोजिनी नायडू (1925)",
        rows: [
          ["ओळख", "पहिल्या महिला अध्यक्ष (मूळच्या आयरिश)", "पहिल्या 'भारतीय' महिला अध्यक्ष"],
          ["अधिवेशन", "कलकत्ता अधिवेशन (1917)", "कानपूर अधिवेशन (1925)"]
        ],
        takeaway: "'भारतीय' शब्द प्रश्नात असेल तर सरोजिनी नायडू; नसेल तर अ‍ॅनी बेझंट!"
      }
    ],
    quickCheck: [
      {
        q: "भारतीय राष्ट्रीय काँग्रेसची स्थापना २८ डिसेंबर १८८५ रोजी कोठे झाली? (पोलीस भरती PYQ)",
        o: ["पुणे", "मुंबई", "कलकत्ता", "दिल्ली"],
        a: 1,
        hint: "गोकुळदास तेजपाल संस्कृत कॉलेज कुठे आहे?",
        e: "मुंबई येथे २८ डिसेंबर १८८५ रोजी काँग्रेसची स्थापना झाली.",
        explanation: "मुंबईतील गोकुळदास तेजपाल संस्कृत कॉलेजमध्ये काँग्रेसची स्थापना झाली (अध्यक्ष: व्योमेशचंद्र बॅनर्जी)."
      },
      {
        q: "भारतातील पहिली रेल्वे १६ एप्रिल १८५३ रोजी कोणत्या दोन स्थानकांदरम्यान धावली?",
        o: ["मुंबई ते पुणे", "मुंबई ते ठाणे", "पुणे ते नाशिक", "कलकत्ता ते राणीगंज"],
        a: 1,
        hint: "३४ किमी अंतर, लॉर्ड डलहौसी यांच्या काळात.",
        e: "मुंबई (बोरीबंदर) ते ठाणे दरम्यान भारतातील पहिली रेल्वे धावली.",
        explanation: "१६ एप्रिल १८५३ रोजी मुंबई ते ठाणे (34 km) दरम्यान भारतातील पहिली प्रवासी रेल्वे धावली."
      },
      {
        q: "महात्मा गांधींनी 'भारत छोडो' (चले जाव) आंदोलन कधी व कोठून सुरू केले?",
        o: ["१२ मार्च १९३०, साबरमती", "८ ऑगस्ट १९४२, मुंबई", "१३ एप्रिल १९१९, अमृतसर", "२६ जानेवारी १९३०, लाहोर"],
        a: 1,
        hint: "ऑगस्ट क्रांती मैदान (गवालिया टँक) मुंबई!",
        e: "८ ऑगस्ट १९४२ रोजी मुंबईतून 'भारत छोडो' आंदोलन सुरू झाले.",
        explanation: "८ ऑगस्ट १९४२ रोजी मुंबईच्या गवालिया टँक मैदानावरून गांधीजींनी 'करा किंवा मरा' हा नारा दिला."
      },
      {
        q: "'सत्यमेव जयते' हे भारताचे राष्ट्रीय ब्रीदवाक्य कोणत्या ग्रंथातून घेतले आहे?",
        o: ["ऋग्वेद", "भगवद्गीता", "मुंडकोपनिषद", "अर्थशास्त्र"],
        a: 2,
        hint: "प्रसिद्ध उपनिषद ओळखा.",
        e: "'सत्यमेव जयते' हे मुंडकोपनिषदातून घेतले आहे.",
        explanation: "भारताच्या राजमुद्रेखालील 'सत्यमेव जयते' हे वाक्य मुंडकोपनिषदातून घेतले आहे."
      },
      {
        q: "बंगालची फाळणी (१९०५) कोणत्या ब्रिटिश व्हॉइसरॉयने केली?",
        o: ["लॉर्ड डलहौसी", "लॉर्ड कर्झन", "लॉर्ड कॅनिंग", "लॉर्ड बेंटिंक"],
        a: 1,
        hint: "'फोडा आणि राज्य करा' नीतीसाठी कुप्रसिद्ध व्हॉइसरॉय.",
        e: "लॉर्ड कर्झन याने १६ ऑक्टोबर १९०५ रोजी बंगालची फाळणी केली.",
        explanation: "लॉर्ड कर्झन याने १९०५ मध्ये बंगालची फाळणी केली (जी १९११ मध्ये रद्द करण्यात आली)."
      },
      {
        q: "आर्य समाजाची स्थापना १८७५ मध्ये कोणी केली?",
        o: ["राजा राममोहन रॉय", "स्वामी दयानंद सरस्वती", "स्वामी विवेकानंद", "महात्मा फुले"],
        a: 1,
        hint: "'वेदांकडे परत चला' ही घोषणा देणारे समाजसुधारक.",
        e: "स्वामी दयानंद सरस्वती यांनी १८७५ मध्ये मुंबईत आर्य समाजाची स्थापना केली.",
        explanation: "स्वामी दयानंद सरस्वती यांनी १८७५ मध्ये मुंबई येथे आर्य समाजाची स्थापना केली."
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
