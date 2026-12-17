/* ============================================================
   07_nafa_tota.js — पोलीस भरती | गणित | प्रकरण ७
   नफा व तोटा (Profit & Loss — SVG Mind-Map Master Reference)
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

  /* WHITE-THEME HIGH-CONTRAST SVG DIAGRAM */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 185" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="1" y="1" width="698" height="183" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="24" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">खरेदी किंमत (CP) -> विक्री किंमत (SP) <- छापील किंमत (MP)</text>'
    + '<rect x="24" y="42" width="180" height="64" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.8"/>'
    + '<text x="114" y="64" text-anchor="middle" fill="#2563EB" font-size="13" font-weight="700">खरेदी किंमत (CP)</text>'
    + '<text x="114" y="83" text-anchor="middle" fill="#0F172A" font-size="11.5">नेहमी 100% माना</text>'
    + '<text x="114" y="98" text-anchor="middle" fill="#475569" font-size="10.5">नफा/तोटा CP वर मोजतात</text>'
    + '<path d="M206 74 L254 74" stroke="#0D9488" stroke-width="2.2"/><polygon points="250,69 260,74 250,79" fill="#0D9488"/>'
    + '<text x="232" y="64" text-anchor="middle" fill="#0D9488" font-size="10.5" font-weight="700">+नफा / -तोटा</text>'
    + '<rect x="262" y="42" width="176" height="64" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.8"/>'
    + '<text x="350" y="64" text-anchor="middle" fill="#0D9488" font-size="13" font-weight="700">विक्री किंमत (SP)</text>'
    + '<text x="350" y="83" text-anchor="middle" fill="#0F172A" font-size="11.5">CP × (100±%)/100</text>'
    + '<text x="350" y="98" text-anchor="middle" fill="#475569" font-size="10.5">MP × (100-सूट%)/100</text>'
    + '<path d="M494 74 L446 74" stroke="#DC2626" stroke-width="2.2"/><polygon points="450,69 440,74 450,79" fill="#DC2626"/>'
    + '<text x="470" y="64" text-anchor="middle" fill="#DC2626" font-size="10.5" font-weight="700">- सूट (Discount)</text>'
    + '<rect x="496" y="42" width="180" height="64" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.8"/>'
    + '<text x="586" y="64" text-anchor="middle" fill="#D97706" font-size="13" font-weight="700">छापील किंमत (MP)</text>'
    + '<text x="586" y="83" text-anchor="middle" fill="#0F172A" font-size="11.5">सूट नेहमी MP वर!</text>'
    + '<text x="586" y="98" text-anchor="middle" fill="#475569" font-size="10.5">CP/MP = (100-D)/(100+P)</text>'
    + '<rect x="24" y="120" width="652" height="50" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.6"/>'
    + '<text x="350" y="140" text-anchor="middle" fill="#DC2626" font-size="12.5" font-weight="700">गोल्डन शॉर्टकट्स: समान विक्री किंमत व समान x% नफा-तोटा = नेहमी (x² / 100)% तोटा!</text>'
    + '<text x="350" y="159" text-anchor="middle" fill="#0F172A" font-size="11.5">चुकीचे वजन नफा % = [वजनातील तूट / दिलेले चुकीचे वजन] × 100</text>'
    + '</svg>';

  const DATA = {
    id: "07_nafa_tota",
    root: {
      title: "नफा व तोटा (Profit & Loss)",
      weight: "२–३ गुण फिक्स",
      core: "खरेदी किंमत नेहमी १००% माना! नफा-तोटा नेहमी खरेदी किमतीवर आणि सूट (Discount) नेहमी छापील किमतीवर मोजतात — हा एक नियम पक्का केला की सर्व गणिते सोपी होतात.",
      svgIcon: "book",
      diagramSvg: DIAGRAM_SVG
    },
    branches: [
      {
        id: "basic_cp_sp",
        title: "१. खरेदी-विक्री किंमत व शेकडा नफा-तोटा",
        color: "#2563EB",
        icon: "ख",
        svgIcon: "layers",
        nodes: [
          {
            title: "खरेदी किंमत (CP) व विक्री किंमत (SP) झटपट सूत्रे",
            badge: "१००% IMP",
            summary: "वस्तू ज्या किमतीला घेतली + वाहतूक/दुरुस्ती खर्च = एकूण खरेदी किंमत (CP). विक्री > खरेदी = नफा; खरेदी > विक्री = तोटा.",
            trick: "नफा/तोटा % = (नफा किंवा तोटा / खरेदी किंमत) × 100. खरेदी किंमत काढण्यासाठी: CP = SP × [100 / (100 ± %)]!",
            smartHint: "20% नफा म्हणजे विक्री किंमत = 120%; 15% तोटा म्हणजे विक्री किंमत = 85% — सरळ तिरकस गुणाकार करा!",
            weakSpotAlert: "दुरुस्ती किंवा वाहतूक खर्च नेहमी मूळ खरेदी किमतीत मिळवून 'एकूण खरेदी किंमत' काढावी लागते! उदा. 4500 ला स्कूटर घेतली व 500 दुरुस्ती केली -> एकूण CP = 5000 (4500 नव्हे!).",
            rows: [
              ["शेकडा नफा", "(नफा / खरेदी किंमत) × 100"],
              ["शेकडा तोटा", "(तोटा / खरेदी किंमत) × 100"],
              ["विक्री किंमत (SP)", "CP × (100 + नफा%) / 100  किंवा  CP × (100 - तोटा%) / 100"],
              ["खरेदी किंमत (CP)", "SP × 100 / (100 ± नफा/तोटा%)"]
            ],
            stepByStepExamples: [
              {
                word: "एक सायकल 2400 रुपयांना विकल्याने 20% नफा झाला, तर तिची खरेदी किंमत किती?",
                reason: "दिलेली माहिती: SP = 2400, नफा = 20% -> म्हणजेच 120% = 2400 -> पायरी १: 1% = 2400 / 120 = 20 -> पायरी २: 100% (CP) = 20 × 100 -> अंतिम उत्तर: २००० रुपये."
              },
              {
                word: "एक घड्याळ 680 रुपयांना विकल्याने 15% तोटा होतो. 20% नफा होण्यासाठी ते किती रुपयांना विकावे?",
                reason: "दिलेली माहिती: 85% = 680, आपल्याला 120% काढायचे आहे -> पायरी १: 1% = 680 / 85 = 8 -> पायरी २: 120% = 8 × 120 -> अंतिम उत्तर: ९६० रुपये."
              },
              {
                word: "15 पेनांची खरेदी किंमत 12 पेनांच्या विक्री किमतीएवढी आहे, तर शेकडा नफा किती?",
                reason: "ट्रिक: [(खरेदी वस्तू - विक्री वस्तू) / विक्री वस्तू] × 100 -> पायरी १: [(15 - 12) / 12] × 100 -> पायरी २: (3 / 12) × 100 = (1/4) × 100 -> अंतिम उत्तर: २५% नफा."
              }
            ],
            traps: ["वस्तूंच्या गणितात (15 CP = 12 SP) छेदात नेहमी 'विकलेल्या वस्तूंची संख्या' घ्या!"]
          }
        ]
      },
      {
        id: "chhapil_sut",
        title: "२. छापील किंमत व सूट (Marked Price & Discount)",
        color: "#0D9488",
        icon: "सू",
        svgIcon: "branch",
        nodes: [
          {
            title: "सूट (Discount), सलग सूट व CP:MP गुणोत्तर ट्रिक",
            badge: "सुपर PYQ",
            summary: "दुकानात वस्तूवर छापलेली किंमत म्हणजे छापील किंमत (MP). सूट नेहमी छापील किमतीवर दिली जाते. सलग दोन सूट (a% व b%) दिल्यास समतुल्य एकच सूट काढावी लागते.",
            trick: "१) सलग दोन सूट (a% व b%) समतुल्य सूट = a + b - (ab / 100)%. २) सूट देऊनही नफा होत असेल तर जादुई सूत्र: CP / MP = (100 - सूट%) / (100 + नफा%)!",
            smartHint: "20% व 10% सलग सूट म्हणजे 30% नाही -> 20 + 10 - (20×10)/100 = 30 - 2 = 28% एकूण सूट!",
            weakSpotAlert: "दुकानदार सूट दिल्यावरही नफा कमावतो तेव्हा विद्यार्थी दोनदा १०० मानून गोंधळतात. थेट CP/MP = (100 - D) / (100 + P) लावले की ५ सेकंदांत उत्तर येते!",
            stepByStepExamples: [
              {
                word: "एका वस्तूवर 20% व 10% अशा सलग दोन सूट दिल्यास एकूण समतुल्य सूट किती % होईल?",
                reason: "सूत्र: a + b - (ab/100) -> पायरी १: 20 + 10 - (20 × 10)/100 -> पायरी २: 30 - 2 -> अंतिम उत्तर: २८% सूट."
              },
              {
                word: "एका वस्तूची छापील किंमत 1000 रुपये असून त्यावर 10% सूट देऊनही दुकानदाराला 20% नफा होतो, तर खरेदी किंमत किती?",
                reason: "सूत्र: CP / MP = (100 - D) / (100 + P) -> पायरी १: CP / 1000 = (100 - 10) / (100 + 20) = 90 / 120 = 3 / 4 -> पायरी २: CP = 1000 × (3/4) -> अंतिम उत्तर: ७५० रुपये."
              },
              {
                word: "एका कपड्याची छापील किंमत 800 रुपये असून तो 680 रुपयांना विकला, तर शेकडा सूट किती?",
                reason: "पायरी १: सूट = 800 - 680 = 120 रुपये -> पायरी २: सूट % = (120 / 800) × 100 -> अंतिम उत्तर: १५% सूट."
              }
            ],
            traps: ["सूट नेहमी छापील किमतीवर (MP) मोजतात, खरेदी किमतीवर नव्हे!"]
          }
        ]
      },
      {
        id: "chukiche_vajan",
        title: "३. चुकीचे वजन (Dishonest Shopkeeper)",
        color: "#D97706",
        icon: "व",
        svgIcon: "compass",
        nodes: [
          {
            title: "१ किलोऐवजी कमी वजन देणाऱ्या दुकानदाराचा शेकडा नफा",
            badge: "१००% ट्रिक",
            summary: "अप्रामाणिक दुकानदार खरेदी किमतीलाच माल विकण्याचा दावा करतो, पण १ किलो (1000 ग्रॅम) ऐवजी कमी वजन वापरून नफा कमावतो.",
            trick: "नफा % = [वजनातील तूट / प्रत्यक्ष दिलेले चुकीचे वजन] × 100!",
            smartHint: "नेहमी छेदात (खाली) 'दुकानदाराच्या दुकानातून बाहेर गेलेले (चुकीचे) वजन' ठेवा — कधीही 1000 ग्रॅम ठेवू नका!",
            weakSpotAlert: "1 किलोऐवजी 800 ग्रॅम वजन वापरल्यास विद्यार्थी (200/1000)×100 = 20% टिक करतात — चूक! त्याच्याकडून फक्त 800 ग्रॅम माल गेला आहे, म्हणून (200/800)×100 = 25% नफा!",
            stepByStepExamples: [
              {
                word: "एक दुकानदार 1 किलोऐवजी 800 ग्रॅम वजन वापरून खरेदी किमतीत माल विकतो, तर त्याचा शेकडा नफा किती?",
                reason: "दिलेली माहिती: तूट = 1000 - 800 = 200 ग्रॅम, दिलेले वजन = 800 ग्रॅम -> सूत्र: (200 / 800) × 100 -> पायरी १: (1/4) × 100 -> अंतिम उत्तर: २५% नफा."
              },
              {
                word: "एक व्यापारी 1 किलोऐवजी 900 ग्रॅम वजन वापरतो, तर त्याला शेकडा नफा किती होतो?",
                reason: "दिलेली माहिती: तूट = 100 ग्रॅम, दिलेले वजन = 900 ग्रॅम -> पायरी १: (100 / 900) × 100 = 100/9 -> अंतिम उत्तर: ११ १/९% (११.११%) नफा."
              },
              {
                word: "1 किलोऐवजी 960 ग्रॅम वजन वापरल्यास शेकडा नफा किती?",
                reason: "पायरी १: तूट = 40 ग्रॅम, दिलेले वजन = 960 ग्रॅम -> पायरी २: (40 / 960) × 100 = (1/24) × 100 = 25/6 -> अंतिम उत्तर: ४ १/६% नफा."
              }
            ],
            traps: ["छेदात नेहमी दिलेले चुकीचे वजन (800, 900 इ.) घ्या, 1000 घेऊ नका!"]
          }
        ]
      },
      {
        id: "saman_vikri_tota",
        title: "४. दोन वस्तू समान किमतीला विकल्यास कायमचा तोटा (x²/100)",
        color: "#DC2626",
        icon: "स",
        svgIcon: "shield",
        nodes: [
          {
            title: "समान विक्री किंमत (SP) आणि समान x% नफा व x% तोटा",
            badge: "१००% PYQ",
            summary: "जेव्हा दोन वस्तू समान विक्री किमतीला विकल्या जातात आणि एकावर x% नफा व दुसऱ्यावर x% तोटा होतो, तेव्हा संपूर्ण व्यवहारात नेहमीच तोटा होतो!",
            trick: "कायमचा शेकडा तोटा = (x² / 100)%. विक्री किंमत काहीही (9900 असो वा 15000) असो, उत्तरावर काहीच फरक पडत नाही!",
            smartHint: "पण जर दोन वस्तूंची 'खरेदी किंमत (CP)' समान असेल आणि एकावर x% नफा व दुसऱ्यावर x% तोटा झाला, तर 'नफाही नाही व तोटाही नाही (0%)'!",
            weakSpotAlert: "प्रश्नात 'खरेदी किंमत समान' आहे की 'विक्री किंमत समान' हे नीट वाचा! CP समान = 0% (नो प्रॉफिट नो लॉस); SP समान = नेहमी (x²/100)% तोटा!",
            stepByStepExamples: [
              {
                word: "एका व्यापाऱ्याने दोन मोबाईल प्रत्येकी 9900 रुपयांना विकले. एकावर 10% नफा व दुसऱ्यावर 10% तोटा झाला, तर संपूर्ण व्यवहारात शेकडा नफा किंवा तोटा किती?",
                reason: "दिलेली माहिती: विक्री किंमत समान, x = 10% -> सूत्र: कायमचा तोटा = x² / 100 -> पायरी १: (10 × 10) / 100 = 100 / 100 -> अंतिम उत्तर: १% तोटा."
              },
              {
                word: "दोन घोडे प्रत्येकी 12,000 रुपयांना विकले. एकावर 20% नफा व दुसऱ्यावर 20% तोटा झाला, तर शेकडा तोटा किती?",
                reason: "दिलेली माहिती: SP समान, x = 20% -> सूत्र: 20² / 100 -> पायरी १: 400 / 100 -> अंतिम उत्तर: ४% तोटा."
              },
              {
                word: "दोन सायकली प्रत्येकी 5000 रुपयांना खरेदी केल्या. एकीवर 15% नफा व दुसरीवर 15% तोटा झाला, तर एकूण नफा/तोटा किती?",
                reason: "दिलेली माहिती: खरेदी किंमत (CP) समान आहे! -> ट्रिक: CP समान व नफा% = तोटा% असल्यास -> अंतिम उत्तर: ०% (नफाही नाही व तोटाही नाही)."
              }
            ],
            traps: ["SP समान = (x²/100)% तोटा | CP समान = 0% (काहीच नाही)"]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "खरेदी किंमत समान (CP) vs विक्री किंमत समान (SP)",
        leftTitle: "दोन वस्तूंची CP समान असल्यास",
        rightTitle: "दोन वस्तूंची SP समान असल्यास",
        rows: [
          ["अट", "एकावर x% नफा, दुसऱ्यावर x% तोटा", "एकावर x% नफा, दुसऱ्यावर x% तोटा"],
          ["अंतिम परिणाम", "नफाही नाही व तोटाही नाही (0%)", "नेहमी (x² / 100)% तोटाच होतो!"],
          ["उदा. (x = 20%)", "0% बदल", "(20² / 100) = 4% तोटा"]
        ],
        takeaway: "'खरेदी केल्या' की 'विकल्या' हा एक शब्द संपूर्ण उत्तर बदलतो!"
      }
    ],
    quickCheck: [
      {
        q: "एक वस्तू 960 रुपयांना विकल्याने 20% नफा होतो, तर त्या वस्तूची खरेदी किंमत किती?",
        o: ["७५० रुपये", "८०० रुपये", "८२० रुपये", "८५० रुपये"],
        a: 1,
        hint: "20% नफा म्हणजे विक्री किंमत = 120% = 960. आता 100% काढा.",
        e: "(960 / 120) × 100 = 8 × 100 = ८०० रुपये.",
        explanation: "120% = 960 -> 1% = 8 -> 100% (खरेदी किंमत) = ८०० रुपये."
      },
      {
        q: "एका व्यापाऱ्याने दोन टीव्ही प्रत्येकी 15,000 रुपयांना विकले. एकावर 20% नफा व दुसऱ्यावर 20% तोटा झाला, तर एकूण व्यवहारात काय झाले?",
        o: ["काहीच नाही", "४% नफा", "४% तोटा", "२% तोटा"],
        a: 2,
        hint: "विक्री किंमत समान आहे, म्हणून x² / 100 तोटा सूत्र वापरा.",
        e: "कायमचा तोटा = 20² / 100 = 400 / 100 = ४% तोटा.",
        explanation: "दोन वस्तू समान विक्री किमतीला विकल्यास कायमचा तोटा = (20×20)/100 = ४% तोटा."
      },
      {
        q: "20% व 25% अशा सलग दोन सूट दिल्यास समतुल्य एकच सूट किती % होईल?",
        o: ["४५%", "४०%", "३५%", "४२%"],
        a: 1,
        hint: "सूत्र: a + b - (ab / 100).",
        e: "20 + 25 - (20 × 25)/100 = 45 - 5 = ४०%.",
        explanation: "20 + 25 - (500/100) = 45 - 5 = ४०% समतुल्य सूट."
      },
      {
        q: "एक दुकानदार 1 किलोऐवजी 800 ग्रॅम वजन वापरतो, तर त्याला शेकडा नफा किती होतो?",
        o: ["२०%", "२५%", "१६.६६%", "३०%"],
        a: 1,
        hint: "नफा % = (तूट / दिलेले चुकीचे वजन) × 100 = (200 / 800) × 100.",
        e: "(200 / 800) × 100 = २५% नफा.",
        explanation: "वजनातील तूट = 200 ग्रॅम, दिलेले वजन = 800 ग्रॅम -> (200/800)×100 = २५% नफा."
      },
      {
        q: "20 वस्तूंची खरेदी किंमत 16 वस्तूंच्या विक्री किमतीएवढी आहे, तर शेकडा नफा किती?",
        o: ["२०%", "२५%", "१६%", "३०%"],
        a: 1,
        hint: "[(20 - 16) / 16] × 100 सोडवा (छेदात विकलेल्या वस्तूंची संख्या घ्या).",
        e: "(4 / 16) × 100 = (1/4) × 100 = २५% नफा.",
        explanation: "नफा % = [(20 - 16) / 16] × 100 = (4/16) × 100 = २५%."
      },
      {
        q: "एक वस्तू 450 रुपयांना विकल्याने 10% तोटा होतो. 20% नफा होण्यासाठी ती किती रुपयांना विकावी?",
        o: ["५५० रुपये", "५८० रुपये", "६०० रुपये", "६२० रुपये"],
        a: 2,
        hint: "10% तोटा म्हणजे 90% = 450. आता 120% काढा.",
        e: "90% = 450 -> 1% = 5 -> 120% = 5 × 120 = ६०० रुपये.",
        explanation: "90% = 450 म्हणून 1% = 5 रुपये. 20% नफ्यासाठी 120% = 120 × 5 = ६०० रुपये."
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
  .pbm-diagram{margin:12px 0 6px;padding:8px;border-radius:14px;background:#ffffff;border:1px solid #cbd5e1;overflow-x:auto}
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
  .pbm-ex{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
  .pbm-ex em{font-style:normal;font-size:12.5px;background:#f1f5f9;border:1px solid #cbd5e1;padding:4px 9px;border-radius:8px;color:#0f172a}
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
      txt.append(h("strong", "", "५ सेकंदांत उत्तर काढण्याची जादुई ट्रिक: "), document.createTextNode(n.smartHint || n.trick));
      box.append(svgEl("hint"), txt);
      body.append(box);
    }
    if (n.weakSpotAlert) {
      const wb = h("div", "pbm-weak-box");
      const txt = h("div");
      txt.append(h("strong", "", "इथे विद्यार्थी नक्की चुकतात: "), document.createTextNode(n.weakSpotAlert));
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
      sh.append(svgEl("steps"), document.createTextNode("सखोल सोडवलेली उदाहरणे"));
      st.append(sh);
      n.stepByStepExamples.forEach(function (ex) {
        const item = h("div", "pbm-step-item");
        item.append(h("span", "pbm-step-w", ex.word), h("span", "pbm-step-r", ex.reason));
        st.append(item);
      });
      body.append(st);
    } else if (n.examples && n.examples.length) {
      const ex = h("div", "pbm-ex");
      n.examples.forEach(function (e) { ex.append(h("em", "", e)); });
      body.append(ex);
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
    if (!document.getElementById("pbm-style-math")) {
      const s = document.createElement("style");
      s.id = "pbm-style-math";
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
