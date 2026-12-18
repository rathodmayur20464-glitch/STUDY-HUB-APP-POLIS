/* ============================================================
   06_vakya_shuddhi_anek_shabd.js — हिंदी व्याकरण | अध्याय ६
   वाक्य शुद्धि व अनेक शब्दों के लिए एक शब्द — Animated Error-Fix SVG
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

  /* HERO ANIMATED VAKYA SHUDDHI 5-CHECK RADAR SVG */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 205" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<style>.vs-f{stroke-dasharray:7 4;animation:vsF 2.3s linear infinite}@keyframes vsF{to{stroke-dashoffset:-22}}</style>'
    + '<defs><marker id="arVs" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#16A34A"/></marker></defs>'
    + '<rect x="1" y="1" width="698" height="203" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="23" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">वाक्य शुद्धि (अशुद्ध -> शुद्ध प्रवाह) व अनेक शब्दों के लिए एक शब्द</text>'
    + '<rect x="18" y="38" width="294" height="84" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.5"/>'
    + '<text x="165" y="56" text-anchor="middle" fill="#B91C1C" font-size="12" font-weight="700">अशुद्ध वाक्य (आम गलतियाँ)</text>'
    + '<text x="165" y="78" text-anchor="middle" fill="#0F172A" font-size="11">1. मेरा प्राण निकल गया।</text>'
    + '<text x="165" y="96" text-anchor="middle" fill="#0F172A" font-size="11">2. वहाँ अनेकों लोग थे।</text>'
    + '<text x="165" y="114" text-anchor="middle" fill="#0F172A" font-size="11">3. वह वापस लौट आया।</text>'
    + '<line x1="316" y1="80" x2="378" y2="80" stroke="#16A34A" stroke-width="2.6" class="vs-f" marker-end="url(#arVs)"/>'
    + '<text x="347" y="71" text-anchor="middle" fill="#15803D" font-size="10.5" font-weight="700">शुद्ध रूप</text>'
    + '<rect x="384" y="38" width="298" height="84" rx="10" fill="#F0FDF4" stroke="#16A34A" stroke-width="1.6"/>'
    + '<text x="533" y="56" text-anchor="middle" fill="#15803D" font-size="12" font-weight="700">शुद्ध वाक्य (100% सही)</text>'
    + '<text x="533" y="78" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="700">1. मेरे प्राण निकल गए। (प्राण = बहुवचन)</text>'
    + '<text x="533" y="96" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="700">2. वहाँ अनेक लोग थे। (' + "'अनेकों' गलत" + ')</text>'
    + '<text x="533" y="114" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="700">3. वह लौट आया। (पुनरुक्ति दोष हटाएँ)</text>'
    + '<rect x="18" y="136" width="664" height="54" rx="10" fill="#EFF6FF" stroke="#2563EB"/>'
    + '<text x="350" y="156" text-anchor="middle" fill="#1D4ED8" font-size="12" font-weight="700">सदा बहुवचन शब्द (हमेशा ' + "'हैं / गए'" + ' लगाएँ): प्राण, आँसू, दर्शन, हस्ताक्षर, होश, बाल!</text>'
    + '<text x="350" y="176" text-anchor="middle" fill="#0F172A" font-size="11">सदा एकवचन शब्द: जनता, वर्षा, पानी, सोना, सत्य, क्रोध (उदा. ' + "'जनता आ गई है'" + ')</text>'
    + '</svg>';

  /* BRANCH SVG: ONE WORD SUBSTITUTION QUICK CARDS */
  const SVG_ANEK = '<svg viewBox="0 0 680 105" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="1" y="1" width="678" height="103" rx="12" fill="#FFFFFF" stroke="#CBD5E1"/>'
    + '<rect x="14" y="16" width="154" height="72" rx="9" fill="#EFF6FF" stroke="#2563EB"/><text x="91" y="38" text-anchor="middle" fill="#1D4ED8" font-size="11.5" font-weight="700">अजातशत्रु</text><text x="91" y="58" text-anchor="middle" fill="#0F172A" font-size="10">जिसका कोई शत्रु</text><text x="91" y="74" text-anchor="middle" fill="#0F172A" font-size="10">पैदा न हुआ हो</text>'
    + '<rect x="180" y="16" width="154" height="72" rx="9" fill="#F0FDFA" stroke="#0D9488"/><text x="257" y="38" text-anchor="middle" fill="#0F766E" font-size="11.5" font-weight="700">अनिर्वचनीय</text><text x="257" y="58" text-anchor="middle" fill="#0F172A" font-size="10">जो वाणी से व्यक्त</text><text x="257" y="74" text-anchor="middle" fill="#0F172A" font-size="10">न किया जा सके</text>'
    + '<rect x="346" y="16" width="154" height="72" rx="9" fill="#FFFBEB" stroke="#D97706"/><text x="423" y="38" text-anchor="middle" fill="#B45309" font-size="11.5" font-weight="700">जिजीविषा</text><text x="423" y="58" text-anchor="middle" fill="#0F172A" font-size="10">जीने की प्रबल इच्छा</text><text x="423" y="74" text-anchor="middle" fill="#475569" font-size="10">मोक्ष इच्छा = मुमुक्षा</text>'
    + '<rect x="512" y="16" width="154" height="72" rx="9" fill="#FEF2F2" stroke="#DC2626"/><text x="589" y="38" text-anchor="middle" fill="#B91C1C" font-size="11.5" font-weight="700">कृतज्ञ / कृतघ्न</text><text x="589" y="58" text-anchor="middle" fill="#0F172A" font-size="10">उपकार मानने वाला</text><text x="589" y="74" text-anchor="middle" fill="#0F172A" font-size="10">उपकार न मानने वाला</text>'
    + '</svg>';

  const DATA = {
    id: "hindi_06_vakya_shuddhi_anek_shabd",
    subject: "हिंदी व्याकरण",
    root: {
      title: "वाक्य शुद्धि व अनेक शब्दों के लिए एक शब्द",
      weight: "2–3 प्रश्न (प्रतियोगी परीक्षा)",
      svgIcon: "check",
      diagramSvg: DIAGRAM_SVG,
      core: "वाक्य शुद्धि के 5 अचूक नियम (वचन, लिंग, पुनरुक्ति, पदक्रम, कारक) तथा परीक्षा में बार-बार आने वाले Top 40 वाक्यांशों के लिए एक शब्द!"
    },
    branches: [
      {
        title: "१. वाक्य शुद्धि के 5 गोल्डन नियम (Error Detection)",
        color: "#16A34A",
        svgIcon: "check",
        nodes: [
          {
            title: "वचन, पुनरुक्ति, पदक्रम व कारक संबंधी अशुद्धियाँ",
            badge: "१००% हमखास",
            summary: "वाक्य शुद्धि के 90% प्रश्न इन्हीं 4 गलतियों पर होते हैं: 'अनेकों' का गलत प्रयोग, दो समानार्थी शब्दों का एक साथ आना (पुनरुक्ति), और प्राण/दर्शन/आँसू को एकवचन लिखना।",
            smartHint: "इन अशुद्ध शब्दों को देखते ही विकल्प काटें: 'अनेकों' (सही: अनेक), 'वापस लौट' (कोई एक), 'केवल मात्र' (कोई एक), 'सज्जन पुरुष' (केवल सज्जन), 'रविवार के दिन' (केवल रविवार को)!",
            weakSpotAlert: "'मैं तेरे को बताऊँगा' अशुद्ध है — शुद्ध रूप 'मैं तुझे बताऊँगा' या 'मैं तुम्हें बताऊँगा' होता है। साथ ही 'एक फूलों की माला' गलत है -> शुद्ध: 'फूलों की एक माला'!",
            rows: [
              ["पुनरुक्ति दोष", "केवल मात्र, सज्जन पुरुष, गुनगुना गरम पानी, वापस लौट आया (दोनों साथ न आएँ)"],
              ["वचन दोष", "मेरे प्राण निकल गए (सही) | आपके दर्शन हो गए (सही) | मैंने हस्ताक्षर कर दिए (सही)"],
              ["पदक्रम दोष", "एक गाय का दूध (गलत) -> गाय का एक गिलास दूध (सही)"],
              ["संज्ञा/क्रिया दोष", "उसे भारी प्यास लगी (गलत) -> उसे बहुत प्यास लगी (सही)"]
            ],
            stepByStepExamples: [
              { word: "अशुद्ध: 'मुझे एक पानी का गिलास दीजिए।' -> शुद्ध क्या होगा?", reason: "पदक्रम दोष: एक पानी नहीं, एक गिलास होता है -> शुद्ध: 'मुझे पानी का एक गिलास दीजिए।'" },
              { word: "अशुद्ध: 'कृष्ण के अनेकों नाम हैं।' -> शुद्ध क्या होगा?", reason: "'अनेक' स्वयं बहुवचन है -> शुद्ध: 'कृष्ण के अनेक नाम हैं।'" }
            ]
          }
        ]
      },
      {
        title: "२. अनेक शब्दों के लिए एक शब्द — इच्छा व ज्ञान से जुड़े",
        color: "#2563EB",
        svgIcon: "target",
        branchSvg: SVG_ANEK,
        nodes: [
          {
            title: "जिज्ञासा, जिजीविषा, मुमुक्षा, सर्वज्ञ व अल्पज्ञ",
            badge: "सुपर हिट PYQ",
            summary: "कम शब्दों में सटीक अभिव्यक्ति के लिए वाक्यांश के स्थान पर एक शब्द का प्रयोग किया जाता है।",
            smartHint: "इच्छा वाले शब्द: जानने की इच्छा = जिज्ञासा | जीने की इच्छा = जिजीविषा | मोक्ष की इच्छा = मुमुक्षा | तैरने की इच्छा = तितीर्षा | युद्ध की इच्छा = युयुत्सा!",
            weakSpotAlert: "'जिज्ञासा' (इच्छा) और 'जिज्ञासु' (इच्छा रखने वाला व्यक्ति) — प्रश्न में 'इच्छा' पूछा है या 'इच्छा रखने वाला', यह ध्यान से पढ़ें!",
            rows: [
              ["जो सब कुछ जानता हो / कम जानता हो", "सर्वज्ञ | अल्पज्ञ"],
              ["जिसकी कोई उपमा न हो", "अनुपम (या अद्वितीय)"],
              ["जिसके समान कोई दूसरा न हो", "अद्वितीय"],
              ["जो पहले कभी न हुआ हो", "अभूतपूर्व"],
              ["जो आँखों के सामने हो / न हो", "प्रत्यक्ष | परोक्ष (अप्रत्यक्ष)"]
            ],
            stepByStepExamples: [
              { word: "'मोक्ष की इच्छा रखने वाला' के लिए एक शब्द?", reason: "इच्छा = मुमुक्षा, लेकिन 'रखने वाला' (व्यक्ति) पूछा है -> उत्तर: मुमुक्षु।" }
            ]
          }
        ]
      },
      {
        title: "३. अनेक शब्दों के लिए एक शब्द — अग्नि, समय व स्थान",
        color: "#D97706",
        svgIcon: "layers",
        nodes: [
          {
            title: "तीन प्रकार की अग्नि (दावानल, बड़वानल, जठराग्नि) व अन्य",
            badge: "१००% हमखास",
            summary: "जंगल, समुद्र और पेट में लगने वाली आग के तीन अलग-अलग शब्द हर प्रतियोगी परीक्षा में बार-बार पूछे जाते हैं।",
            smartHint: "3 अग्नि ट्रिक: जंगल की आग = दावानल | समुद्र की आग = बड़वानल | पेट की आग (भूख) = जठराग्नि!",
            weakSpotAlert: "'जिसे जीता न जा सके' = अजेय, और 'जिसका पार न पाया जा सके' = अपार! 'गोद लिया हुआ पुत्र' = दत्तक!",
            rows: [
              ["जंगल / समुद्र / पेट की आग", "दावानल | बड़वानल | जठराग्नि"],
              ["जिसके आने की तिथि निश्चित न हो", "अतिथि"],
              ["दोपहर से पहले / दोपहर के बाद का समय", "पूर्वाह्न | अपराह्न (संध्या व रात के बीच: गोधूलि)"],
              ["जो कठिनाई से प्राप्त हो / आसानी से", "दुर्लभ | सुलभ"],
              ["जो बहुत बोलता हो / कम बोलता हो", "वाचाल | मितभाषी"]
            ],
            stepByStepExamples: [
              { word: "'समुद्र में लगने वाली आग' के लिए एक शब्द क्या है?", reason: "जंगल=दावानल, पेट=जठराग्नि, समुद्र=बड़वानल -> उत्तर: बड़वानल।" }
            ]
          }
        ]
      },
      {
        title: "४. वाक्यांश के लिए एक शब्द — स्वभाव व समाज से जुड़े",
        color: "#7C3AED",
        svgIcon: "shield",
        nodes: [
          {
            title: "आस्तिक-नास्तिक, मितव्ययी, कृतज्ञ-कृतघ्न व उपत्यका-अधित्यका",
            badge: "पक्के अंक",
            summary: "व्यक्ति के स्वभाव, व्यय (खर्च) और भौगोलिक शब्दों से जुड़े वाक्यांश परीक्षाओं में सीधा 1 अंक दिलाते हैं।",
            smartHint: "कम खर्च करने वाला = मितव्ययी | फिजूल खर्च करने वाला = अपव्ययी | पर्वत के नीचे की भूमि = उपत्यका | पर्वत के ऊपर की समतल भूमि = अधित्यका!",
            weakSpotAlert: "'मितव्ययी' (समझदारी से कम खर्च) और 'कृपण' (कंजूस) में अंतर होता है — परीक्षा में 'कम खर्च करने वाला' के लिए 'मितव्ययी' चुनें!",
            rows: [
              ["ईश्वर में विश्वास रखने वाला / न रखने वाला", "आस्तिक | नास्तिक"],
              ["किए गए उपकार को मानने वाला / न मानने वाला", "कृतज्ञ | कृतघ्न"],
              ["जो जन्म से अंधा हो", "जन्मांध"],
              ["जिस स्त्री का पति मर गया हो / जीवित हो", "विधवा | सधवा"]
            ],
            stepByStepExamples: [
              { word: "'किए गए उपकार को न मानने वाला' के लिए एक शब्द?", reason: "मानने वाला = कृतज्ञ, न मानने वाला = कृतघ्न।" }
            ]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "तीन प्रकार की अग्नियाँ (सुपर-हिट परीक्षा प्रश्न)",
        leftTitle: "वाक्यांश",
        rightTitle: "एक शब्द",
        rows: [
          ["जंगल में लगने वाली आग", "दावानल (या दावाग्नि)"],
          ["समुद्र (जल) में लगने वाली आग", "बड़वानल (या बड़वाग्नि)"],
          ["पेट में लगने वाली आग (भूख)", "जठराग्नि (या जठरानल)"]
        ],
        takeaway: "जंगल = दावानल | समुद्र = बड़वानल | पेट = जठराग्नि!"
      }
    ],
    quickCheck: [
      {
        q: "निम्नलिखित में से शुद्ध वाक्य चुनिए:",
        o: ["वहाँ अनेकों लोग उपस्थित थे।", "वहाँ अनेक लोग उपस्थित थे।", "वहाँ अनेको लोग उपस्थित था।", "वहाँ अनेक लोग उपस्थित था।"],
        a: 1,
        hint: "'अनेक' स्वयं बहुवचन शब्द है, इसलिए 'अनेकों' अशुद्ध होता है।",
        e: "'वहाँ अनेक लोग उपस्थित थे।' शुद्ध वाक्य है।",
        explanation: "'अनेक' शब्द अपने आप में बहुवचन है, अतः 'अनेकों' का प्रयोग अशुद्ध है।"
      },
      {
        q: "'जंगल में लगने वाली आग' के लिए एक शब्द क्या है?",
        o: ["जठराग्नि", "बड़वानल", "दावानल", "कामाग्नि"],
        a: 2,
        hint: "जंगल = दावानल, समुद्र = बड़वानल, पेट = जठराग्नि।",
        e: "जंगल में लगने वाली आग को 'दावानल' कहते हैं।",
        explanation: "दावानल (जंगल), बड़वानल (समुद्र), जठराग्नि (पेट) — तीनों याद रखें।"
      },
      {
        q: "'जिसका कोई शत्रु पैदा ही न हुआ हो' के लिए एक शब्द है:",
        o: ["अजेय", "अजातशत्रु", "शत्रुघ्न", "अमर"],
        a: 1,
        hint: "अजात (न जन्मा हुआ) + शत्रु।",
        e: "'अजातशत्रु' सही एक शब्द है।",
        explanation: "अजातशत्रु = जिसका कोई शत्रु उत्पन्न न हुआ हो।"
      },
      {
        q: "निम्न में से कौन-सा वाक्य व्याकरण की दृष्टि से शुद्ध है?",
        o: ["मेरा प्राण निकल गया।", "मेरे प्राण निकल गए।", "मेरा प्राण निकल गए।", "मेरे प्राण निकल गया।"],
        a: 1,
        hint: "'प्राण' शब्द हिंदी में सदा बहुवचन होता है!",
        e: "'मेरे प्राण निकल गए।' शुद्ध वाक्य है।",
        explanation: "प्राण, दर्शन, आँसू और हस्ताक्षर सदा बहुवचन में प्रयुक्त होते हैं।"
      },
      {
        q: "'किए गए उपकार को न मानने वाला' के लिए एक शब्द चुनिए:",
        o: ["कृतज्ञ", "कृतघ्न", "अकृतज्ञ", "अल्पज्ञ"],
        a: 1,
        hint: "मानने वाला = कृतज्ञ; न मानने वाला क्या होगा?",
        e: "उपकार न मानने वाले को 'कृतघ्न' कहते हैं।",
        explanation: "कृतज्ञ (उपकार मानने वाला) <-> कृतघ्न (उपकार न मानने वाला)।"
      },
      {
        q: "'जीने की प्रबल इच्छा' के लिए एक शब्द क्या है?",
        o: ["जिज्ञासा", "जिजीविषा", "मुमुक्षा", "तितीर्षा"],
        a: 1,
        hint: "जीवन से बना शब्द — 'जिजीविषा'।",
        e: "जीने की इच्छा को 'जिजीविषा' कहते हैं।",
        explanation: "जिज्ञासा (जानने की इच्छा), जिजीविषा (जीने की इच्छा), मुमुक्षा (मोक्ष की इच्छा)।"
      }
    ]
  };

  const CSS = `
  .pbm{--bg:#f8fafc;--card:#ffffff;--tx:#0f172a;--mut:#475569;font-family:system-ui,"Noto Sans Devanagari",sans-serif;color:var(--tx);background:var(--bg);padding:14px;max-width:780px;margin:auto;border-radius:16px;border:1px solid #e2e8f0}
  .pbm *{box-sizing:border-box}
  .pbm-ico{display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;flex-shrink:0}
  .pbm-ico svg{width:100%;height:100%}
  .pbm-root{text-align:center;padding:18px 14px;border-radius:16px;background:linear-gradient(135deg,#9d174d,#db2777);color:#ffffff;margin-bottom:8px}
  .pbm-root-h{display:inline-flex;align-items:center;justify-content:center;gap:10px;margin:0 0 8px}
  .pbm-root-h .pbm-ico{width:24px;height:24px;color:#fde047}
  .pbm-root h1{margin:0;font-size:21px;color:#ffffff}
  .pbm-root .w{display:inline-flex;align-items:center;gap:6px;background:#fde047;color:#0f172a;font-weight:700;font-size:12px;padding:3px 11px;border-radius:99px}
  .pbm-root .w .pbm-ico{width:14px;height:14px;color:#0f172a}
  .pbm-root p{margin:8px 0 0;font-size:14px;color:#fce7f3;line-height:1.55}
  .pbm-diagram,.pbm-branch-svg{margin:10px 0 8px;padding:8px;border-radius:14px;background:#ffffff;border:1px solid #cbd5e1;overflow-x:auto}
  .pbm-trunk{width:3px;height:18px;margin:0 auto;background:linear-gradient(#db2777,#cbd5e1)}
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
      txt.append(h("strong", "", "सावधान (परीक्षा जाल): "), document.createTextNode(n.weakSpotAlert));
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
      sh.append(svgEl("steps"), document.createTextNode("हल किए गए उदाहरण"));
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
    hdr.append(svgEl("compare"), document.createTextNode("अंतर समझें — Confusion Buster"));
    sec.append(hdr);
    list.forEach(function (c) {
      const card = h("div", "pbm-cb-card");
      card.append(h("h3", "", c.title));
      const tbl = h("table", "pbm-cb-tbl");
      const trh = h("tr");
      trh.append(h("th", "", "बिंदु"), h("th", "", c.leftTitle), h("th", "", c.rightTitle));
      tbl.append(trh);
      c.rows.forEach(function (r) {
        const tr = h("tr");
        tr.append(h("td", "", r[0]), h("td", "", r[1]), h("td", "", r[2]));
        tbl.append(tr);
      });
      card.append(tbl);
      if (c.takeaway) card.append(h("div", "pbm-cb-key", "परीक्षा मंत्र: " + c.takeaway));
      sec.append(card);
    });
    return sec;
  }
  function buildQuickCheck(list) {
    const box = h("section", "pbm-qc");
    const hdr = h("h2", "pbm-qc-h");
    hdr.append(svgEl("check"), document.createTextNode("Quick Check — परीक्षा अभ्यास (" + list.length + " प्रश्न)"));
    box.append(hdr);
    list.forEach(function (item, i) {
      const q = h("div", "pbm-q");
      q.append(h("p", "", (i + 1) + ". " + item.q));
      if (item.hint) {
        const hb = h("button", "pbm-hint-btn");
        hb.type = "button";
        hb.append(svgEl("hint"), document.createTextNode("हिंट देखें"));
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
    if (!container) return console.warn("PBMindMap: container not found");
    if (!document.getElementById("pbm-style-hindi")) {
      const s = document.createElement("style");
      s.id = "pbm-style-hindi";
      s.textContent = CSS;
      document.head.appendChild(s);
    }
    container.textContent = "";
    const wrap = h("div", "pbm");
    const root = h("div", "pbm-root");
    const rh = h("div", "pbm-root-h");
    rh.append(svgEl(data.root.svgIcon || "book"), h("h1", "", data.root.title));
    const w = h("span", "w");
    w.append(svgEl("target"), document.createTextNode("परीक्षा भार: " + data.root.weight));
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
