/* ============================================================
   09_maharashtra_vishesh_yojana.js — पोलीस भरती | सामान्य ज्ञान (GK) | प्रकरण ९
   महाराष्ट्र विशेष, सांस्कृतिक वारसा व प्रमुख योजना (Animated SVG)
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

  /* HERO ANIMATED MAHARASHTRA HERITAGE & SPECIALTIES HUB SVG */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 215" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<style>.mv-f{stroke-dasharray:7 4;animation:mvF 2.4s linear infinite}@keyframes mvF{to{stroke-dashoffset:-22}}.mv-p{transform-box:fill-box;transform-origin:center;animation:mvP 2.5s ease-in-out infinite}@keyframes mvP{0%,100%{transform:scale(1)}50%{transform:scale(1.3)}}</style>'
    + '<defs><marker id="arMv" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#7C3AED"/></marker></defs>'
    + '<rect x="1" y="1" width="698" height="213" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="23" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">महाराष्ट्र विशेष — युनेस्को वारसा, ५ ज्योतिर्लिंगे, किल्ले व जिल्हा विशेष</text>'
    + '<rect x="260" y="38" width="180" height="44" rx="10" fill="#F5F3FF" stroke="#7C3AED" stroke-width="1.8"/>'
    + '<text x="350" y="57" text-anchor="middle" fill="#6D28D9" font-size="12.5" font-weight="700">महाराष्ट्र सांस्कृतिक वारसा</text>'
    + '<text x="350" y="73" text-anchor="middle" fill="#0F172A" font-size="10.5">अभिजात मराठी भाषा (2024)</text>'
    + '<line x1="260" y1="68" x2="106" y2="102" stroke="#7C3AED" stroke-width="2" class="mv-f" marker-end="url(#arMv)"/>'
    + '<line x1="315" y1="82" x2="268" y2="102" stroke="#7C3AED" stroke-width="2" class="mv-f" marker-end="url(#arMv)"/>'
    + '<line x1="385" y1="82" x2="432" y2="102" stroke="#7C3AED" stroke-width="2" class="mv-f" marker-end="url(#arMv)"/>'
    + '<line x1="440" y1="68" x2="594" y2="102" stroke="#7C3AED" stroke-width="2" class="mv-f" marker-end="url(#arMv)"/>'
    + '<rect x="18" y="106" width="154" height="92" rx="9" fill="#EFF6FF" stroke="#2563EB"/><text x="95" y="126" text-anchor="middle" fill="#1D4ED8" font-size="11.5" font-weight="700">युनेस्को वारसा (5)</text><text x="95" y="146" text-anchor="middle" fill="#0F172A" font-size="10">अजिंठा, वेरूळ, घारापुरी</text><text x="95" y="164" text-anchor="middle" fill="#0F172A" font-size="10">CSMT मुंबई, पश्चिम घाट</text><text x="95" y="182" text-anchor="middle" fill="#475569" font-size="9.5">व्हिक्टोरियन गॉथिक</text>'
    + '<rect x="186" y="106" width="154" height="92" rx="9" fill="#FFFBEB" stroke="#D97706"/><text x="263" y="126" text-anchor="middle" fill="#B45309" font-size="11.5" font-weight="700">५ ज्योतिर्लिंगे (MH)</text><text x="263" y="146" text-anchor="middle" fill="#0F172A" font-size="10">भीमाशंकर | त्र्यंबकेश्वर</text><text x="263" y="164" text-anchor="middle" fill="#0F172A" font-size="10">घृष्णेश्वर | औंढा नागनाथ</text><text x="263" y="182" text-anchor="middle" fill="#0F172A" font-size="10">परळी वैजनाथ (बीड)</text>'
    + '<rect x="354" y="106" width="154" height="92" rx="9" fill="#F0FDFA" stroke="#0D9488"/><text x="431" y="126" text-anchor="middle" fill="#0F766E" font-size="11.5" font-weight="700">थंड हवेची ठिकाणे</text><text x="431" y="146" text-anchor="middle" fill="#0F172A" font-size="10">महाबळेश्वर (सातारा)</text><text x="431" y="164" text-anchor="middle" fill="#0F172A" font-size="10">माथेरान (रायगड — नो कार)</text><text x="431" y="182" text-anchor="middle" fill="#0F172A" font-size="10">चिखलदरा | तोरणमाळ</text>'
    + '<rect x="522" y="106" width="160" height="92" rx="9" fill="#FEF2F2" stroke="#DC2626"/><text x="602" y="126" text-anchor="middle" fill="#B91C1C" font-size="11.5" font-weight="700">लोककला व GI टॅग</text><text x="602" y="146" text-anchor="middle" fill="#0F172A" font-size="10">लावणी, पोवाडा, तमाशा</text><text x="602" y="164" text-anchor="middle" fill="#0F172A" font-size="10">वारली चित्रकला (पालघर)</text><text x="602" y="182" text-anchor="middle" fill="#0F172A" font-size="10">पैठणी, कोल्हापुरी, हापूस</text>'
    + '</svg>';

  /* BRANCH SVG: MAJOR SCHEMES & EXPRESSWAYS */
  const SVG_SCHEMES = '<svg viewBox="0 0 680 112" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="1" y="1" width="678" height="110" rx="12" fill="#FFFFFF" stroke="#CBD5E1"/>'
    + '<rect x="14" y="16" width="206" height="78" rx="9" fill="#EFF6FF" stroke="#2563EB"/><text x="117" y="38" text-anchor="middle" fill="#1D4ED8" font-size="11.5" font-weight="700">समृद्धी महामार्ग (701 km)</text><text x="117" y="58" text-anchor="middle" fill="#0F172A" font-size="10.5">मुंबई ते नागपूर (10 जिल्हे)</text><text x="117" y="76" text-anchor="middle" fill="#475569" font-size="10">हिंदुहृदयसम्राट बाळासाहेब ठाकरे</text>'
    + '<rect x="236" y="16" width="206" height="78" rx="9" fill="#F0FDFA" stroke="#0D9488"/><text x="339" y="38" text-anchor="middle" fill="#0F766E" font-size="11.5" font-weight="700">अटल सेतू (MTHL — 21.8 km)</text><text x="339" y="58" text-anchor="middle" fill="#0F172A" font-size="10.5">भारतातील सर्वात लांब सागरी पूल</text><text x="339" y="76" text-anchor="middle" fill="#475569" font-size="10">शिवडी (मुंबई) ते न्हावा शेवा</text>'
    + '<rect x="458" y="16" width="208" height="78" rx="9" fill="#FFFBEB" stroke="#D97706"/><text x="562" y="38" text-anchor="middle" fill="#B45309" font-size="11.5" font-weight="700">प्रमुख शासकीय योजना</text><text x="562" y="58" text-anchor="middle" fill="#0F172A" font-size="10.5">लाडकी बहीण | महात्मा फुले आरोग्य</text><text x="562" y="76" text-anchor="middle" fill="#475569" font-size="10">पीएम किसान | जलयुक्त शिवार</text>'
    + '</svg>';

  const DATA = {
    id: "gk_09_maharashtra_vishesh_yojana",
    subject: "सामान्य ज्ञान (GK)",
    root: {
      title: "महाराष्ट्र विशेष, सांस्कृतिक वारसा व प्रमुख योजना",
      weight: "2–3 प्रश्न हमखास (पोलीस भरती)",
      svgIcon: "book",
      diagramSvg: DIAGRAM_SVG,
      core: "युनेस्को स्थळे, ५ ज्योतिर्लिंगे, अष्टविनायक, जिल्ह्यांची टोपणनावे, समृद्धी महामार्ग-अटल सेतू आणि चालू घडामोडी फोकस — जिल्हा पोलीस भरतीची हमखास चावी!"
    },
    branches: [
      {
        title: "१. जिल्ह्यांची टोपणनावे व खास ओळख (जिल्हा विशेष GK)",
        color: "#2563EB",
        svgIcon: "compass",
        nodes: [
          {
            title: "पोलीस भरतीतील सर्वाधिक विचारली जाणारी टोपणनावे",
            badge: "१००% हमखास",
            summary: "जिल्हा पोलीस भरतीच्या पेपरमध्ये तुम्ही ज्या जिल्ह्याचा फॉर्म भरला आहे, त्या जिल्ह्यातील किल्ले, नद्या व टोपणनावांवर २–३ प्रश्न नक्की असतात!",
            smartHint: "जोड्या: नागपूर = संत्र्याचे शहर, नाशिक = द्राक्षाचे शहर, जळगाव = केळीचे आगार, कोल्हापूर = कुस्तीगीरांचे शहर, सोलापूर = ज्वारीचे कोठार, सातारा = शूरवीरांचा जिल्हा.",
            weakSpotAlert: "इचलकरंजी (कोल्हापूर) ला 'महाराष्ट्राचे मँचेस्टर' म्हणतात, तर मालेगाव (नाशिक) व भिवंडी (ठाणे) यंत्रमागासाठी प्रसिद्ध आहेत!",
            rows: [
              ["पुणे / मुंबई", "विद्येचे माहेरघर (सांस्कृतिक राजधानी) | भारताची आर्थिक राजधानी"],
              ["छत्रपती संभाजीनगर", "५२ दरवाजांचे शहर व महाराष्ट्राची पर्यटन राजधानी"],
              ["नागपूर / भंडारा-गोंदिया", "संत्र्याचे शहर (झिरो माईल) | तलावांचा जिल्हा"],
              ["अकोला / यवतमाळ", "कापसाचे कोठार (पांढरे सोने पिकवणारे जिल्हे)"],
              ["नंदुरबार / गडचिरोली", "आदिवासी जिल्हा | जंगलांचा जिल्हा"]
            ],
            stepByStepExamples: [
              { word: "भंडारा-गोंदिया -> तलावांचा जिल्हा -> विदर्भ", reason: "परीक्षेत प्रश्न: महाराष्ट्रात 'तलावांचा जिल्हा' म्हणून कोणता जिल्हा ओळखला जातो? -> उत्तर: भंडारा / गोंदिया." },
              { word: "इचलकरंजी -> कोल्हापूर -> महाराष्ट्राचे मँचेस्टर", reason: "परीक्षेत प्रश्न: महाराष्ट्राचे मँचेस्टर कोणत्या शहराला म्हणतात? -> उत्तर: इचलकरंजी." }
            ]
          }
        ]
      },
      {
        title: "२. युनेस्को स्थळे, लेणी, ज्योतिर्लिंगे व अष्टविनायक",
        color: "#7C3AED",
        svgIcon: "layers",
        nodes: [
          {
            title: "ऐतिहासिक लेणी, ५ ज्योतिर्लिंगे व ८ अष्टविनायक",
            badge: "पक्के गुण",
            summary: "भारतातील १२ ज्योतिर्लिंगांपैकी ५ महाराष्ट्रात आहेत. अजिंठा (बौद्ध) व वेरूळ (बौद्ध, हिंदू, जैन — कैलास लेणे) ही दोन्ही जागतिक वारसा स्थळे छ. संभाजीनगर जिल्ह्यात आहेत.",
            smartHint: "अष्टविनायक जिल्ह्यानुसार ट्रिक: पुणे (5 — मोरगाव, थेऊर, रांजणगाव, ओझर, लेण्याद्री), रायगड (2 — पाली, महड), अहिल्यानगर (1 — सिद्धटेक).",
            weakSpotAlert: "घारापुरी लेणी (एलिफंटा) मुंबईत नाही तर 'रायगड' जिल्ह्यात (उरण तालुका) येतात! तसेच अजिंठा लेणी पूर्णपणे 'बौद्ध' धर्मीय आहेत.",
            rows: [
              ["वेरूळ (कैलास मंदिर — क्र. 16)", "राष्ट्रकूट राजा कृष्ण प्रथमने एकाच खडकात कोरले"],
              ["घारापुरी (एलिफंटा लेणी)", "रायगड जिल्हा — प्रसिद्ध त्रिमूर्ती शिल्प"],
              ["साडेतीन शक्तिपीठे", "कोल्हापूर (महालक्ष्मी), तुळजापूर, माहूर (नांदेड), वणी (अर्धे — नाशिक)"],
              ["पंढरपूर / देहू-आळंदी", "विठ्ठल (भीमा/चंद्रभागा, सोलापूर) | तुकाराम-ज्ञानेश्वर (इंद्रायणी, पुणे)"]
            ],
            stepByStepExamples: [
              { word: "घारापुरी लेणी -> रायगड जिल्हा -> युनेस्को वारसा (1987)", reason: "परीक्षेत प्रश्न: एलिफंटा (घारापुरी) लेणी कोणत्या जिल्ह्यात आहेत? -> उत्तर: रायगड." }
            ]
          }
        ]
      },
      {
        title: "३. महामार्ग, प्रकल्प व प्रमुख शासकीय योजना",
        color: "#0D9488",
        svgIcon: "shield",
        branchSvg: SVG_SCHEMES,
        nodes: [
          {
            title: "समृद्धी महामार्ग, अटल सेतू व कल्याणकारी योजना",
            badge: "चालू घडामोडी + GK",
            summary: "समृद्धी महामार्ग (701 km) नागपूर ते मुंबई थेट जोडतो (१० जिल्ह्यांतून जातो). अटल सेतू (21.8 km) हा भारतातील सर्वात लांब सागरी सेतू आहे.",
            smartHint: "३ ऑक्टोबर २०२४ रोजी केंद्र सरकारने 'मराठी' भाषेला 'अभिजात भाषा' (Classical Language) दर्जा दिला — हा प्रश्न २०२५–२६ च्या सर्व भरतींसाठी अतिशय महत्त्वाचा आहे!",
            weakSpotAlert: "मुंबई-पुणे द्रुतगती मार्ग (यशवंतराव चव्हाण एक्सप्रेसवे, 94.5 km) हा भारतातील पहिला ६-पदरी काँक्रीट एक्सप्रेसवे (2002) आहे!",
            rows: [
              ["मराठीला अभिजात भाषा दर्जा", "३ ऑक्टोबर २०२४ (भारत सरकार मान्यता)"],
              ["समृद्धी महामार्ग लांबी", "701 किमी (नागपूर ते ठाणे/मुंबई — 10 जिल्हे)"],
              ["अटल सेतू (MTHL)", "21.8 किमी — शिवडी ते न्हावा शेवा (देशातील सर्वात लांब सागरी पूल)"],
              ["महात्मा जोतीराव फुले जन आरोग्य", "महाराष्ट्र शासनाची मोफत आरोग्य विमा योजना (₹5 लाख)"]
            ],
            stepByStepExamples: [
              { word: "३ ऑक्टोबर २०२४ -> मराठी -> अभिजात भाषा (Classical Language)", reason: "परीक्षेत प्रश्न: मराठी भाषेला अभिजात भाषेचा दर्जा कधी मिळाला? -> उत्तर: ऑक्टोबर २०२४." }
            ]
          }
        ]
      },
      {
        title: "४. नामबदल शहरे व चालू घडामोडी चेकलिस्ट",
        color: "#D97706",
        svgIcon: "target",
        nodes: [
          {
            title: "महाराष्ट्रातील नवीन नावे व परीक्षेपूर्वीचे ५ फिक्स प्रश्न",
            badge: "मस्ट रिवाइज",
            summary: "महाराष्ट्रातील अनेक जिल्ह्यांची व शहरांची नावे बदलली आहेत. परीक्षेपूर्वी सध्याचे राज्यपाल, मुख्यमंत्री, गृहमंत्री, पोलीस महासंचालक (DGP) आणि मुख्य न्यायाधीश तपासून जा!",
            smartHint: "नवीन नावे पक्की ठेवा: औरंगाबाद -> छत्रपती संभाजीनगर | उस्मानाबाद -> धाराशिव | अहमदनगर -> अहिल्यानगर.",
            weakSpotAlert: "जिल्हा बदललेल्या नावांमध्ये 'धाराशिव' (उस्मानाबाद) आणि 'अहिल्यानगर' (अहमदनगर) ही दोन्ही अधिकृत नावे आता प्रश्नपत्रिकेत वापरली जातात.",
            rows: [
              ["औरंगाबाद -> नवीन नाव", "छत्रपती संभाजीनगर"],
              ["उस्मानाबाद -> नवीन नाव", "धाराशिव"],
              ["अहमदनगर -> नवीन नाव", "अहिल्यानगर (पुण्यश्लोक अहिल्यादेवी होळकर)"],
              ["चालू घडामोडी चेकलिस्ट", "विद्यमान मुख्यमंत्री, राज्यपाल, DGP, मुख्य न्यायाधीश, अलीकडील ऑलिम्पिक/क्रिकेट विजेते"]
            ],
            stepByStepExamples: [
              { word: "अहमदनगर -> अहिल्यानगर | उस्मानाबाद -> धाराशिव", reason: "परीक्षेत प्रश्न: उस्मानाबाद जिल्ह्याचे नवीन अधिकृत नाव काय? -> उत्तर: धाराशिव." }
            ]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "अजिंठा लेणी vs वेरूळ लेणी (छ. संभाजीनगर)",
        leftTitle: "अजिंठा लेणी (Ajanta)",
        rightTitle: "वेरूळ लेणी (Ellora)",
        rows: [
          ["धर्म संबंध", "फक्त बौद्ध धर्माशी संबंधित (29/30 लेणी)", "हिंदू, बौद्ध व जैन तिन्ही धर्मांशी (34 लेणी)"],
          ["प्रमुख वैशिष्ट्य", "जगप्रसिद्ध भित्तिचित्रे (Paintings)", "एकाच खडकातील कैलास मंदिर (लेणे क्र. 16)"],
          ["नदीकाठ", "वाघूर नदीच्या काठावर", "वेरूळ (खुलताबाद तालुका)"]
        ],
        takeaway: "अजिंठा = फक्त बौद्ध + चित्रे | वेरूळ = तिन्ही धर्म + कैलास मंदिर!"
      }
    ],
    quickCheck: [
      {
        q: "जगप्रसिद्ध 'घारापुरी (एलिफंटा) लेणी' महाराष्ट्रातील कोणत्या जिल्ह्यात आहेत? (पोलीस भरती PYQ)",
        o: ["मुंबई शहर", "ठाणे", "रायगड", "रत्नागिरी"],
        a: 2,
        hint: "मुंबईपासून बोटीने जातात पण प्रशासकीयदृष्ट्या उरण तालुक्यात येते!",
        e: "घारापुरी लेणी रायगड जिल्ह्यात (उरण तालुका) येतात.",
        explanation: "घारापुरी (एलिफंटा) बेट व लेणी रायगड जिल्ह्यातील उरण तालुक्यात आहेत."
      },
      {
        q: "भारतातील सर्वात लांब सागरी पूल 'अटल सेतू' (MTHL) ची एकूण लांबी किती आहे?",
        o: ["12.5 km", "18.2 km", "21.8 km", "28.4 km"],
        a: 2,
        hint: "शिवडी ते न्हावा शेवा जोडणारा २१.८ किमीचा सागरी सेतू.",
        e: "अटल सेतूची लांबी 21.8 किमी आहे.",
        explanation: "मुंबई ट्रान्स हार्बर लिंक (अटल सेतू) ची लांबी 21.8 किमी असून तो भारतातील सर्वात लांब सागरी पूल आहे."
      },
      {
        q: "अहमदनगर जिल्ह्याचे नवीन अधिकृत नाव काय करण्यात आले आहे?",
        o: ["धाराशिव", "अहिल्यानगर", "छत्रपती संभाजीनगर", "जिजाऊनगर"],
        a: 1,
        hint: "पुण्यश्लोक अहिल्यादेवी होळकर यांच्या नावावरून.",
        e: "अहमदनगर जिल्ह्याचे नवीन नाव 'अहिल्यानगर' करण्यात आले आहे.",
        explanation: "अहमदनगर -> अहिल्यानगर, औरंगाबाद -> छत्रपती संभाजीनगर, आणि उस्मानाबाद -> धाराशिव."
      },
      {
        q: "खालीलपैकी कोणते ज्योतिर्लिंग महाराष्ट्रात नाही?",
        o: ["भीमाशंकर", "त्र्यंबकेश्वर", "घृष्णेश्वर", "महाकालेश्वर"],
        a: 3,
        hint: "उज्जैन (मध्य प्रदेश) मधील ज्योतिर्लिंग ओळखा.",
        e: "महाकालेश्वर हे उज्जैन (मध्य प्रदेश) येथे आहे.",
        explanation: "महाराष्ट्रात ५ ज्योतिर्लिंगे आहेत: भीमाशंकर, त्र्यंबकेश्वर, घृष्णेश्वर, औंढा नागनाथ व परळी वैजनाथ."
      },
      {
        q: "हिंदुहृदयसम्राट बाळासाहेब ठाकरे महाराष्ट्र समृद्धी महामार्ग कोणत्या दोन प्रमुख शहरांना जोडतो?",
        o: ["मुंबई ते पुणे", "मुंबई ते नागपूर", "पुणे ते नाशिक", "नागपूर ते कोल्हापूर"],
        a: 1,
        hint: "एकूण 701 किमी लांबीचा १० जिल्ह्यांतून जाणारा महामार्ग.",
        e: "समृद्धी महामार्ग मुंबई (ठाणे) ते नागपूर यांना जोडतो.",
        explanation: "701 किमी लांबीचा समृद्धी महामार्ग मुंबई व नागपूर या दोन प्रमुख शहरांना जोडतो."
      },
      {
        q: "'महाराष्ट्राचे मँचेस्टर' म्हणून कोणते शहर ओळखले जाते? (पोलीस भरती PYQ)",
        o: ["पुणे", "इचलकरंजी", "सोलापूर", "नागपूर"],
        a: 1,
        hint: "कोल्हापूर जिल्ह्यातील प्रसिद्ध वस्त्रोद्योग शहर.",
        e: "इचलकरंजी (कोल्हापूर) ला महाराष्ट्राचे मँचेस्टर म्हणतात.",
        explanation: "कापड व यंत्रमाग उद्योगामुळे इचलकरंजी (कोल्हापूर) ला महाराष्ट्राचे मँचेस्टर म्हणतात."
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
