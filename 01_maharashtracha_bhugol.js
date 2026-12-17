/* ============================================================
   01_maharashtracha_bhugol.js — पोलीस भरती | सामान्य ज्ञान (GK) | प्रकरण १
   महाराष्ट्राचा भूगोल (Animated Multi-SVG Visual Mind-Map)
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

  /* HERO ANIMATED SVG: MAHARASHTRA 6 DIVISIONS SCHEMATIC MAP */
  const DIAGRAM_SVG = '<svg viewBox="0 0 700 230" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<style>.mh-flow{stroke-dasharray:8 5;animation:mhDash 2.6s linear infinite}@keyframes mhDash{to{stroke-dashoffset:-26}}.mh-pin{transform-box:fill-box;transform-origin:center;animation:mhPulse 2.4s ease-in-out infinite}@keyframes mhPulse{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.45);opacity:.45}}</style>'
    + '<defs><marker id="arrMh1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#2563EB"/></marker></defs>'
    + '<rect x="1" y="1" width="698" height="228" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>'
    + '<text x="350" y="23" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="700">महाराष्ट्र भूगोल — ६ प्रशासकीय विभाग (३६ जिल्हे) व प्रमुख तथ्ये</text>'
    + '<rect x="20" y="40" width="96" height="142" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.8"/>'
    + '<text x="68" y="64" text-anchor="middle" fill="#1D4ED8" font-size="12" font-weight="700">कोकण</text>'
    + '<text x="68" y="82" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="700">7 जिल्हे</text>'
    + '<text x="68" y="100" text-anchor="middle" fill="#475569" font-size="10">720 km किनारा</text>'
    + '<circle cx="68" cy="130" r="6" fill="#DBEAFE" stroke="#2563EB" stroke-width="2" class="mh-pin"/>'
    + '<text x="68" y="152" text-anchor="middle" fill="#1E293B" font-size="10" font-weight="700">मुंबई (राजधानी)</text>'
    + '<rect x="130" y="40" width="128" height="66" rx="10" fill="#F0FDF4" stroke="#16A34A" stroke-width="1.6"/>'
    + '<text x="194" y="62" text-anchor="middle" fill="#15803D" font-size="12" font-weight="700">नाशिक विभाग</text>'
    + '<text x="194" y="80" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="700">5 जिल्हे (खान्देश)</text>'
    + '<text x="194" y="96" text-anchor="middle" fill="#475569" font-size="10">कळसुबाई शिखर</text>'
    + '<rect x="130" y="116" width="128" height="66" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.6"/>'
    + '<text x="194" y="138" text-anchor="middle" fill="#B45309" font-size="12" font-weight="700">पुणे विभाग</text>'
    + '<text x="194" y="156" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="700">5 जिल्हे (पश्चिम MH)</text>'
    + '<text x="194" y="172" text-anchor="middle" fill="#475569" font-size="10">साखर पट्टा</text>'
    + '<rect x="272" y="40" width="154" height="142" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.8"/>'
    + '<text x="349" y="66" text-anchor="middle" fill="#B91C1C" font-size="12.5" font-weight="700">छ. संभाजीनगर</text>'
    + '<text x="349" y="84" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="700">8 जिल्हे (सर्वाधिक!)</text>'
    + '<text x="349" y="102" text-anchor="middle" fill="#475569" font-size="10.5">मराठवाडा — क्षेत्रफळ नं. १</text>'
    + '<circle cx="349" cy="132" r="6" fill="#FEE2E2" stroke="#DC2626" stroke-width="2" class="mh-pin"/>'
    + '<text x="349" y="156" text-anchor="middle" fill="#1E293B" font-size="10">जायकवाडी धरण</text>'
    + '<rect x="440" y="40" width="114" height="142" rx="10" fill="#F5F3FF" stroke="#7C3AED" stroke-width="1.6"/>'
    + '<text x="497" y="68" text-anchor="middle" fill="#6D28D9" font-size="12" font-weight="700">अमरावती</text>'
    + '<text x="497" y="88" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="700">5 जिल्हे</text>'
    + '<text x="497" y="108" text-anchor="middle" fill="#475569" font-size="10">पश्चिम विदर्भ</text>'
    + '<text x="497" y="128" text-anchor="middle" fill="#475569" font-size="10">मेळघाट व्याघ्र</text>'
    + '<rect x="568" y="40" width="112" height="142" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.8"/>'
    + '<text x="624" y="68" text-anchor="middle" fill="#0F766E" font-size="12" font-weight="700">नागपूर</text>'
    + '<text x="624" y="88" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="700">6 जिल्हे</text>'
    + '<text x="624" y="108" text-anchor="middle" fill="#475569" font-size="10">पूर्व विदर्भ</text>'
    + '<circle cx="624" cy="134" r="6" fill="#CCFBF1" stroke="#0D9488" stroke-width="2" class="mh-pin"/>'
    + '<text x="624" y="156" text-anchor="middle" fill="#1E293B" font-size="10" font-weight="700">उपराजधानी</text>'
    + '<line x1="116" y1="196" x2="584" y2="196" stroke="#2563EB" stroke-width="2" class="mh-flow" marker-end="url(#arrMh1)"/>'
    + '<text x="350" y="216" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="700">पूर्व-पश्चिम लांबी: 800 km | उत्तर-दक्षिण: 700 km | क्षेत्रफळ: 3,07,713 चौ.किमी (देशात ३रा)</text>'
    + '</svg>';

  /* BRANCH 1 SVG: ANIMATED EAST vs WEST FLOWING RIVERS */
  const SVG_RIVERS = '<svg viewBox="0 0 680 155" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<style>.rv-e{stroke-dasharray:8 5;animation:rvE 2.2s linear infinite}.rv-w{stroke-dasharray:8 5;animation:rvW 2.2s linear infinite}@keyframes rvE{to{stroke-dashoffset:-26}}@keyframes rvW{to{stroke-dashoffset:26}}</style>'
    + '<defs><marker id="arRE" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#2563EB"/></marker><marker id="arRW" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M9 1 L0 5 L9 9 z" fill="#0D9488"/></marker></defs>'
    + '<rect x="1" y="1" width="678" height="153" rx="12" fill="#FFFFFF" stroke="#CBD5E1"/>'
    + '<rect x="16" y="24" width="108" height="106" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5"/>'
    + '<text x="70" y="68" text-anchor="middle" fill="#0F766E" font-size="12" font-weight="700">अरबी समुद्र</text>'
    + '<text x="70" y="88" text-anchor="middle" fill="#475569" font-size="10.5">(पश्चिमवाहिनी)</text>'
    + '<rect x="266" y="18" width="124" height="118" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.8"/>'
    + '<text x="328" y="48" text-anchor="middle" fill="#B45309" font-size="12.5" font-weight="700">सह्याद्री पर्वत</text>'
    + '<text x="328" y="68" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="700">प्रमुख जलविभाजक</text>'
    + '<text x="328" y="92" text-anchor="middle" fill="#475569" font-size="10">त्र्यंबकेश्वर / भीमाशंकर</text>'
    + '<text x="328" y="110" text-anchor="middle" fill="#475569" font-size="10">महाबळेश्वर</text>'
    + '<rect x="546" y="24" width="118" height="106" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.5"/>'
    + '<text x="605" y="68" text-anchor="middle" fill="#1D4ED8" font-size="12" font-weight="700">बंगालचा उपसागर</text>'
    + '<text x="605" y="88" text-anchor="middle" fill="#475569" font-size="10.5">(पूर्ववाहिनी)</text>'
    + '<line x1="128" y1="54" x2="262" y2="54" stroke="#0D9488" stroke-width="2.5" class="rv-w" marker-start="url(#arRW)"/>'
    + '<text x="195" y="46" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="700">तापी, नर्मदा (खचदरी)</text>'
    + '<line x1="128" y1="102" x2="262" y2="102" stroke="#0D9488" stroke-width="2.5" class="rv-w" marker-start="url(#arRW)"/>'
    + '<text x="195" y="94" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="700">उल्हास, वैतरणा, सावित्री</text>'
    + '<line x1="394" y1="48" x2="542" y2="48" stroke="#2563EB" stroke-width="2.6" class="rv-e" marker-end="url(#arRE)"/>'
    + '<text x="468" y="40" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="700">गोदावरी (668 km MH)</text>'
    + '<line x1="394" y1="84" x2="542" y2="84" stroke="#2563EB" stroke-width="2.4" class="rv-e" marker-end="url(#arRE)"/>'
    + '<text x="468" y="76" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="700">भीमा (451 km MH)</text>'
    + '<line x1="394" y1="118" x2="542" y2="118" stroke="#2563EB" stroke-width="2.4" class="rv-e" marker-end="url(#arRE)"/>'
    + '<text x="468" y="110" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="700">कृष्णा (282 km MH)</text>'
    + '</svg>';

  /* BRANCH 2 SVG: PEAK ELEVATION BAR CHART */
  const SVG_PEAKS = '<svg viewBox="0 0 680 150" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="1" y="1" width="678" height="148" rx="12" fill="#FFFFFF" stroke="#CBD5E1"/>'
    + '<text x="340" y="21" text-anchor="middle" fill="#0F172A" font-size="12.5" font-weight="700">महाराष्ट्रातील सर्वोच्च शिखरे (ट्रिक: क सा म ह स तो — उंची उतरता क्रम)</text>'
    + '<polygon points="40,124 85,34 130,124" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.8"/><text x="85" y="30" text-anchor="middle" fill="#DC2626" font-size="11" font-weight="700">1646 m</text><text x="85" y="139" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="700">कळसुबाई (अ.नगर)</text>'
    + '<polygon points="150,124 195,42 240,124" fill="#CCFBF1" stroke="#0D9488" stroke-width="1.6"/><text x="195" y="38" text-anchor="middle" fill="#0F766E" font-size="11" font-weight="700">1567 m</text><text x="195" y="139" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="700">साल्हेर (नाशिक)</text>'
    + '<polygon points="260,124 305,52 350,124" fill="#FEF3C7" stroke="#D97706" stroke-width="1.6"/><text x="305" y="48" text-anchor="middle" fill="#B45309" font-size="11" font-weight="700">1438 m</text><text x="305" y="139" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="700">महाबळेश्वर</text>'
    + '<polygon points="370,124 415,56 460,124" fill="#EDE9FE" stroke="#7C3AED" stroke-width="1.6"/><text x="415" y="52" text-anchor="middle" fill="#6D28D9" font-size="11" font-weight="700">1424 m</text><text x="415" y="139" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="700">हरिश्चंद्रगड</text>'
    + '<polygon points="480,124 525,60 570,124" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.6"/><text x="525" y="56" text-anchor="middle" fill="#B91C1C" font-size="11" font-weight="700">1416 m</text><text x="525" y="139" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="700">सप्तशृंगी</text>'
    + '<polygon points="582,124 622,64 662,124" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.6"/><text x="622" y="60" text-anchor="middle" fill="#15803D" font-size="11" font-weight="700">1404 m</text><text x="622" y="139" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="700">तोरणा (पुणे)</text>'
    + '</svg>';

  /* BRANCH 3 SVG: SOIL & RAINFALL ZONES */
  const SVG_SOIL = '<svg viewBox="0 0 680 120" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="1" y="1" width="678" height="118" rx="12" fill="#FFFFFF" stroke="#CBD5E1"/>'
    + '<rect x="16" y="16" width="204" height="88" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.5"/>'
    + '<text x="118" y="38" text-anchor="middle" fill="#B91C1C" font-size="12" font-weight="700">जांभी मृदा (कोकण + घाट)</text>'
    + '<text x="118" y="58" text-anchor="middle" fill="#0F172A" font-size="11">पाऊस: 250–300+ सेमी</text>'
    + '<text x="118" y="78" text-anchor="middle" fill="#475569" font-size="10.5">पिके: आंबा, काजू, भात</text>'
    + '<rect x="238" y="16" width="204" height="88" rx="10" fill="#F8FAFC" stroke="#475569" stroke-width="1.5"/>'
    + '<text x="340" y="38" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="700">काळी रेगूर मृदा (पठार)</text>'
    + '<text x="340" y="58" text-anchor="middle" fill="#0F172A" font-size="11">बेसॉल्ट खडकापासून (७५% भाग)</text>'
    + '<text x="340" y="78" text-anchor="middle" fill="#475569" font-size="10.5">पिके: कापूस, ऊस, ज्वारी</text>'
    + '<rect x="460" y="16" width="204" height="88" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.5"/>'
    + '<text x="562" y="38" text-anchor="middle" fill="#B45309" font-size="12" font-weight="700">तांबडी-पिवळसर (पूर्व विदर्भ)</text>'
    + '<text x="562" y="58" text-anchor="middle" fill="#0F172A" font-size="11">आर्कियन खडक (गोंदिया-गडचिरोली)</text>'
    + '<text x="562" y="78" text-anchor="middle" fill="#475569" font-size="10.5">पिके: तांदूळ (भात)</text>'
    + '</svg>';

  const DATA = {
    id: "gk_01_maharashtracha_bhugol",
    subject: "सामान्य ज्ञान (GK)",
    root: {
      title: "महाराष्ट्राचा भूगोल (Maharashtra Geography)",
      weight: "3–4 प्रश्न हमखास (पोलीस भरती)",
      svgIcon: "compass",
      diagramSvg: DIAGRAM_SVG,
      core: "महाराष्ट्र: ३६ जिल्हे, ६ प्रशासकीय विभाग, ७२० किमी किनारा व सह्याद्री जलविभाजक — वरील आकृतीवरून ५०% भूगोल ५ सेकंदांत पक्का होतो!"
    },
    branches: [
      {
        title: "१. नदीप्रणाली — पूर्ववाहिनी vs पश्चिमवाहिनी",
        color: "#2563EB",
        svgIcon: "branch",
        branchSvg: SVG_RIVERS,
        nodes: [
          {
            title: "प्रमुख नद्या, उगम, लांबी व उपनद्या",
            badge: "हमखास १–२ प्रश्न",
            summary: "सह्याद्रीच्या पूर्वेकडील नद्या बंगालच्या उपसागराला (गोदावरी, भीमा, कृष्णा), तर पश्चिमेकडील नद्या अरबी समुद्राला (तापी, नर्मदा, कोकण नद्या) मिळतात.",
            smartHint: "लांबी क्रम ट्रिक: 'गो भी कृ ता न' -> गोदावरी (668) > भीमा (451) > कृष्णा (282) > तापी (208) > नर्मदा (54 km MH).",
            weakSpotAlert: "गोदावरीची एकूण लांबी 1465 km आहे, पण महाराष्ट्रातील लांबी 668 km आहे — पर्याय नीट पाहा! तसेच तापी नदी पूर्व-पश्चिम खचदरीतून वाहते (मध्य प्रदेशात मुलताई येथे उगम).",
            rows: [
              ["गोदावरी (दक्षिण गंगा)", "उगम: त्र्यंबकेश्वर (नाशिक) | MH: 668 km (एकूण 1465 km) | उपनद्या: प्रवरा, मांजरा, प्राणहिता"],
              ["भीमा (चंद्रभागा)", "उगम: भीमाशंकर (पुणे) | MH: 451 km | उपनद्या: मुळा-मुठा, नीरा, सीना"],
              ["कृष्णा", "उगम: महाबळेश्वर (सातारा) | MH: 282 km | उपनद्या: कोयना, पंचगंगा, वारणा"],
              ["तापी (खचदरी नदी)", "उगम: मुलताई (MP) | MH: 208 km | उपनदी: पूर्णा, गिरणा, पांझरा"],
              ["कोकणातील लांब नद्या", "उल्हास (सर्वांत लांब 130 km), वैतरणा, सावित्री, वशिष्ठी"]
            ],
            stepByStepExamples: [
              { word: "गोदावरी -> त्र्यंबकेश्वर -> जायकवाडी धरण (नाथसागर)", reason: "परीक्षेत प्रश्न: जायकवाडी धरण कोणत्या नदीवर व कोणत्या जिल्ह्यात? -> उत्तर: गोदावरी, छ. संभाजीनगर (पैठण)." },
              { word: "कोयना -> महाराष्ट्राची भाग्यलक्ष्मी -> शिवाजीसागर", reason: "परीक्षेत प्रश्न: कोयना धरणाला काय म्हणतात? -> उत्तर: शिवाजीसागर (सातारा जिल्हा)." },
              { word: "तापी-पूर्णा -> पश्चिमवाहिनी -> खचदरी", reason: "परीक्षेत प्रश्न: खालीलपैकी कोणती नदी अरबी समुद्राला मिळते? -> उत्तर: तापी / नर्मदा / उल्हास." }
            ]
          }
        ]
      },
      {
        title: "२. सह्याद्री पर्वतरांगा, शिखरे व घाट",
        color: "#0D9488",
        svgIcon: "layers",
        branchSvg: SVG_PEAKS,
        nodes: [
          {
            title: "प्रमुख डोंगररांगा व वाहतूक घाट",
            badge: "१००% विचारले जाते",
            summary: "सह्याद्रीच्या पूर्वेस ३ मुख्य उपरांगा आहेत — सातमाळा-अजिंठा (गोदावरी-तापी मध्ये), हरिश्चंद्र-बालाघाट (गोदावरी-भीमा मध्ये) आणि शंभू-महादेव (भीमा-कृष्णा मध्ये).",
            smartHint: "शिखरे ट्रिक: 'क सा म ह स तो' (कळसुबाई-1646, साल्हेर-1567, महाबळेश्वर-1438, हरिश्चंद्रगड-1424, सप्तशृंगी-1416, तोरणा-1404).",
            weakSpotAlert: "थळघाट (कसारा) मुंबई-नाशिक जोडतो, तर बोरघाट (खंडाळा) मुंबई-पुणे जोडतो — दोन्हीत अजिबात गोंधळ करू नका!",
            rows: [
              ["थळघाट (कसारा)", "मुंबई <-> नाशिक"],
              ["बोरघाट (खंडाळा)", "मुंबई <-> पुणे"],
              ["माळशेज घाट", "ठाणे <-> अहिल्यानगर"],
              ["फोंडा घाट", "कोल्हापूर <-> पणजी (सिंधुदुर्ग)"],
              ["आंबा घाट / आंबोली घाट", "कोल्हापूर <-> रत्नागिरी | कोल्हापूर <-> सावंतवाडी"]
            ],
            stepByStepExamples: [
              { word: "कळसुबाई -> 1646 मीटर -> अहिल्यानगर (अकोले)", reason: "परीक्षेत प्रश्न: महाराष्ट्राचे एव्हरेस्ट कोणते? -> उत्तर: कळसुबाई (अहिल्यानगर-नाशिक सीमेवर)." },
              { word: "सातपुडा पर्वत -> अस्तंभा शिखर (नंदुरबार) -> चिखलदरा (अमरावती)", reason: "परीक्षेत प्रश्न: विदर्भातील थंड हवेचे ठिकाण व गाविलगड टेकड्या कुठे? -> उत्तर: चिखलदरा (अमरावती)." }
            ]
          }
        ]
      },
      {
        title: "३. मृदा, हवामान, पाऊस व वने (राष्ट्रीय उद्याने)",
        color: "#D97706",
        svgIcon: "target",
        branchSvg: SVG_SOIL,
        nodes: [
          {
            title: "पावसाची ठिकाणे व ६ राष्ट्रीय उद्याने",
            badge: "सुपर फास्ट रिविजन",
            summary: "महाराष्ट्रात नैऋत्य मान्सूनपासून ८५% पाऊस पडतो. सर्वाधिक पाऊस आंबोली (सिंधुदुर्ग) येथे तर सर्वात कमी (पर्जन्यछायेचा प्रदेश) म्हसवड-दहिवडी (सातारा/सोलापूर) भागात पडतो.",
            smartHint: "६ राष्ट्रीय उद्याने ट्रिक: 'ता पे न गु सं चा' -> ताडोबा (चंद्रपूर), पेंच (नागपूर), नवेगाव (गोंदिया), गुगामल (अमरावती), संजय गांधी (मुंबई), चांदोली (सांगली).",
            weakSpotAlert: "लोणार हे जगातील प्रसिद्ध उल्कापात सरोवर बुलढाणा जिल्ह्यात (अमरावती विभाग) आहे, तर राज्यातील पहिले राष्ट्रीय उद्यान ताडोबा (१९५५, चंद्रपूर) आहे!",
            rows: [
              ["सर्वाधिक पाऊस", "आंबोली (सिंधुदुर्ग — महाराष्ट्राचे चेरापुंजी)"],
              ["काळी रेगूर मृदा", "लावा/बेसॉल्टपासून निर्मित; पाणी धरून ठेवण्याची क्षमता सर्वाधिक"],
              ["सर्वाधिक वने जिल्हा", "गडचिरोली (सर्वात कमी: लातूर)"],
              ["महाराष्ट्राचे ६ व्याघ्र प्रकल्प", "मेळघाट, ताडोबा-अंधारी, पेंच, सह्याद्री, नवेगाव-नागझिरा, बोर (सर्वात लहान)"]
            ],
            stepByStepExamples: [
              { word: "बोर व्याघ्र प्रकल्प -> वर्धा जिल्हा -> भारतातील सर्वात लहान", reason: "परीक्षेत प्रश्न: महाराष्ट्रातील सर्वात लहान व्याघ्र प्रकल्प कोणता? -> उत्तर: बोर (वर्धा)." },
              { word: "आंबोली -> सिंधुदुर्ग -> सर्वाधिक पाऊस", reason: "परीक्षेत प्रश्न: महाराष्ट्रातील सर्वाधिक पावसाचे ठिकाण कोणते? -> उत्तर: आंबोली." }
            ]
          }
        ]
      },
      {
        title: "४. राजकीय भूगोल, सीमा व कोकण किनारपट्टी",
        color: "#7C3AED",
        svgIcon: "shield",
        nodes: [
          {
            title: "शेजारी राज्ये, सर्वाधिक/किमान जिल्हे व 720 km किनारा",
            badge: "थेट १ गुण",
            summary: "महाराष्ट्राला ६ राज्ये (गुजरात, MP, छत्तीसगड, तेलंगणा, कर्नाटक, गोवा) व १ केंद्रशासित प्रदेश (दादरा-नगर हवेली) यांच्या सीमा लागल्या आहेत.",
            smartHint: "सर्वाधिक सीमा = मध्य प्रदेश (८ जिल्हे). सर्वात कमी सीमा = गोवा (फक्त सिंधुदुर्ग). कोकणातील ७ किनारी जिल्हे: पालघर, ठाणे, मुंबई शहर, मुंबई उपनगर, रायगड, रत्नागिरी (सर्वाधिक किनारा 237 km), सिंधुदुर्ग.",
            weakSpotAlert: "क्षेत्रफळाने सर्वात मोठा जिल्हा अहिल्यानगर (अहमदनगर) आहे, पण प्रशासकीय विभाग छ. संभाजीनगर (८ जिल्हे) सर्वात मोठा आहे — 'जिल्हा' की 'विभाग' ते नीट वाचा!",
            rows: [
              ["क्षेत्रफळ सर्वात मोठा / लहान जिल्हा", "अहिल्यानगर (मोठा) | मुंबई शहर (लहान)"],
              ["लोकसंख्या सर्वाधिक / सर्वात कमी", "ठाणे (आता पुणे विभाग सर्वाधिक) | सिंधुदुर्ग (सर्वात कमी)"],
              ["सर्वाधिक तालुके असलेले जिल्हे", "यवतमाळ आणि नांदेड (प्रत्येकी 16 तालुके)"],
              ["शेवटचा ३६वा जिल्हा", "पालघर (१ ऑगस्ट २०१४ — ठाण्यातून वेगळा)"]
            ],
            stepByStepExamples: [
              { word: "रत्नागिरी -> 237 km -> सर्वाधिक समुद्रकिनारा", reason: "परीक्षेत प्रश्न: महाराष्ट्रातील कोणत्या जिल्ह्याला सर्वाधिक लांबीचा समुद्रकिनारा लाभला आहे? -> उत्तर: रत्नागिरी." },
              { word: "गडचिरोली -> छत्तीसगड व तेलंगणा सीमेवर", reason: "परीक्षेत प्रश्न: महाराष्ट्राला पूर्वेस कोणत्या राज्याची सीमा आहे? -> उत्तर: छत्तीसगड." }
            ]
          }
        ]
      }
    ],
    confusionBuster: [
      {
        title: "पूर्ववाहिनी नद्या vs पश्चिमवाहिनी नद्या",
        leftTitle: "पूर्ववाहिनी (गोदावरी, भीमा, कृष्णा)",
        rightTitle: "पश्चिमवाहिनी (तापी, नर्मदा, कोकण)",
        rows: [
          ["संगम (कुठे मिळतात)", "बंगालचा उपसागर", "अरबी समुद्र"],
          ["लांबी व वेग", "लांबी जास्त, वेग संथ", "लांबी कमी, वेग खूप जास्त"],
          ["मुखप्रदेश", "त्रिभुज प्रदेश (Delta)", "खाडी (Estuary) तयार करतात"]
        ],
        takeaway: "कोकण नद्या खाडी तयार करतात; गोदावरी-कृष्णा त्रिभुज प्रदेश तयार करतात!"
      }
    ],
    quickCheck: [
      {
        q: "महाराष्ट्रातील सर्वाधिक लांबीचा समुद्रकिनारा कोणत्या जिल्ह्याला लाभला आहे? (पोलीस भरती PYQ)",
        o: ["रायगड", "रत्नागिरी", "सिंधुदुर्ग", "ठाणे"],
        a: 1,
        hint: "एकूण 720 km पैकी 237 km किनारा एकाच जिल्ह्यात आहे.",
        e: "रत्नागिरी जिल्ह्याला सर्वाधिक 237 km समुद्रकिनारा लाभला आहे.",
        explanation: "कोकणातील ७ जिल्ह्यांपैकी रत्नागिरीला सर्वाधिक (237 km) समुद्रकिनारा लाभला आहे."
      },
      {
        q: "खालीलपैकी कोणता प्रशासकीय विभाग क्षेत्रफळाने व जिल्ह्यांच्या संख्येने सर्वात मोठा आहे?",
        o: ["पुणे", "नागपूर", "छत्रपती संभाजीनगर", "नाशिक"],
        a: 2,
        hint: "मराठवाड्यात एकूण ८ जिल्हे आहेत.",
        e: "छत्रपती संभाजीनगर विभागात सर्वाधिक ८ जिल्हे आहेत.",
        explanation: "छ. संभाजीनगर (मराठवाडा) विभागात सर्वाधिक ८ जिल्हे असून तो क्षेत्रफळानेही सर्वात मोठा विभाग आहे."
      },
      {
        q: "मुंबई ते नाशिक हा मार्ग कोणत्या घाटातून जातो? (पोलीस भरती PYQ)",
        o: ["बोरघाट", "थळघाट (कसारा)", "फोंडा घाट", "माळशेज घाट"],
        a: 1,
        hint: "बोरघाट मुंबई-पुणे आहे; मुंबई-नाशिक कोणता?",
        e: "थळघाट (कसारा घाट) मुंबई व नाशिकला जोडतो.",
        explanation: "थळघाट (कसारा) हा मुंबई-नाशिक महामार्गावर आहे, तर बोरघाट मुंबई-पुणे मार्गावर आहे."
      },
      {
        q: "महाराष्ट्रातील सर्वोच्च शिखर 'कळसुबाई' (1646 मी.) कोणत्या जिल्ह्यात आहे?",
        o: ["पुणे", "सातारा", "अहिल्यानगर (अहमदनगर)", "नाशिक"],
        a: 2,
        hint: "अकोले तालुका कोणत्या जिल्ह्यात आहे?",
        e: "कळसुबाई शिखर अहिल्यानगर जिल्ह्यातील अकोले तालुक्यात आहे.",
        explanation: "कळसुबाई (1646 मी.) हे महाराष्ट्रातील सर्वोच्च शिखर अहिल्यानगर (अकोले) येथे आहे."
      },
      {
        q: "खालीलपैकी कोणती नदी पश्चिमवाहिनी असून अरबी समुद्राला मिळते?",
        o: ["गोदावरी", "कृष्णा", "भीमा", "तापी"],
        a: 3,
        hint: "सातपुडा व सातमाळा यांच्यामधील खचदरीतून वाहणारी नदी ओळखा.",
        e: "तापी ही पश्चिमवाहिनी नदी असून ती अरबी समुद्राला मिळते.",
        explanation: "तापी नदी पूर्व-पश्चिम खचदरीतून वाहत जाऊन गुजरातमधील सुरतजवळ अरबी समुद्राला मिळते."
      },
      {
        q: "जगप्रसिद्ध उल्कापात 'लोणार सरोवर' महाराष्ट्रातील कोणत्या जिल्ह्यात आहे?",
        o: ["अमरावती", "बुलढाणा", "जळगाव", "जालना"],
        a: 1,
        hint: "अमरावती प्रशासकीय विभागातील पश्चिमेकडचा जिल्हा.",
        e: "लोणार हे खाऱ्या पाण्याचे उल्कापात सरोवर बुलढाणा जिल्ह्यात आहे.",
        explanation: "लोणार सरोवर बुलढाणा जिल्ह्यात असून ते बेसॉल्ट खडकातील जगातील एकमेव उल्कापात सरोवर आहे."
      },
      {
        q: "महाराष्ट्राचा ३६ वा नवीन जिल्हा 'पालघर' कधी अस्तित्वात आला?",
        o: ["१ मे २०१४", "१ ऑगस्ट २०१४", "१५ ऑगस्ट २०१४", "२६ जानेवारी २०१५"],
        a: 1,
        hint: "ठाणे जिल्ह्याचे विभाजन ऑगस्ट २०१४ मध्ये झाले.",
        e: "१ ऑगस्ट २०१४ रोजी ठाण्यातून पालघर हा ३६ वा जिल्हा निर्माण झाला.",
        explanation: "१ ऑगस्ट २०१४ रोजी ठाणे जिल्ह्याचे विभाजन होऊन पालघर हा महाराष्ट्राचा ३६ वा जिल्हा बनला."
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
