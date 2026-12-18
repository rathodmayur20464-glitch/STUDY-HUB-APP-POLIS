/* ============================================================
   15_shabdasamuha.js — Study Hub | TOPPER'S BLUEPRINT VAULT
   मराठी व्याकरण | शब्दसमूहाबद्दल एक शब्द
   Pure Fast-Track Shortcut Sheet (theme: 'shortcut-vault')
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

  const DATA = {
  "id": "sc_mr_15",
  "theme": "shortcut-vault",
  "subject": "मराठी व्याकरण",
  "fastPrepPriority": "आस्तिक-नास्तिक, कृतज्ञ-कृतघ्न, अजातशत्रू, साप्ताहिक-पाक्षिक-मासिक जोड्या आधी पक्क्या करा.",
  "root": {
    "title": "शब्दसमूहाबद्दल एक शब्द",
    "weight": "1–2 प्रश्न",
    "svgIcon": "target",
    "diagramSvg": "<svg viewBox=\"0 0 700 190\" width=\"100%\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><style>.sv-f{stroke-dasharray:7 4;animation:svF 2.4s linear infinite}@keyframes svF{to{stroke-dashoffset:-22}}.sv-p{transform-box:fill-box;transform-origin:center;animation:svP 2.6s ease-in-out infinite}@keyframes svP{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}</style><defs><marker id=\"svI\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 1 L9 5 L0 9 z\" fill=\"#3730A3\"/></marker><marker id=\"svE\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 1 L9 5 L0 9 z\" fill=\"#047857\"/></marker><marker id=\"svA\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0 1 L9 5 L0 9 z\" fill=\"#B45309\"/></marker></defs><rect x=\"1\" y=\"1\" width=\"698\" height=\"188\" rx=\"14\" fill=\"#FFFDF5\" stroke=\"#E5DEC9\" stroke-width=\"1.5\"/><text x=\"350\" y=\"25\" text-anchor=\"middle\" fill=\"#3730A3\" font-size=\"13.5\" font-weight=\"700\">एक-शब्द मॅप (इच्छा, काळ व समाज)</text><rect x=\"18\" y=\"42\" width=\"205\" height=\"96\" rx=\"10\" fill=\"#EEF2FF\" stroke=\"#3730A3\" stroke-width=\"1.7\"/><text x=\"120.5\" y=\"64\" text-anchor=\"middle\" fill=\"#3730A3\" font-size=\"11.5\" font-weight=\"700\">काळानुसार</text><text x=\"120.5\" y=\"86\" text-anchor=\"middle\" fill=\"#0F172A\" font-size=\"11\" font-weight=\"700\">दररोज = दैनिक</text><text x=\"120.5\" y=\"106\" text-anchor=\"middle\" fill=\"#475569\" font-size=\"10\">15 दिवसांनी = पाक्षिक</text><text x=\"120.5\" y=\"124\" text-anchor=\"middle\" fill=\"#3730A3\" font-size=\"9.5\" font-weight=\"700\">वर्षांतून एकदा = वार्षिक</text><line x1=\"225\" y1=\"90\" x2=\"243\" y2=\"90\" stroke=\"#3730A3\" stroke-width=\"2.2\" class=\"sv-f\" marker-end=\"url(#svI)\"/><rect x=\"247\" y=\"42\" width=\"205\" height=\"96\" rx=\"10\" fill=\"#FFFBEB\" stroke=\"#B45309\" stroke-width=\"1.7\"/><text x=\"349.5\" y=\"64\" text-anchor=\"middle\" fill=\"#B45309\" font-size=\"11.5\" font-weight=\"700\">विरोधी जोड्या</text><text x=\"349.5\" y=\"86\" text-anchor=\"middle\" fill=\"#0F172A\" font-size=\"11\" font-weight=\"700\">कृतज्ञ × कृतघ्न</text><text x=\"349.5\" y=\"106\" text-anchor=\"middle\" fill=\"#475569\" font-size=\"10\">आस्तिक × नास्तिक</text><text x=\"349.5\" y=\"124\" text-anchor=\"middle\" fill=\"#B45309\" font-size=\"9.5\" font-weight=\"700\">मितभाषी × वाचाळ</text><line x1=\"454\" y1=\"90\" x2=\"472\" y2=\"90\" stroke=\"#3730A3\" stroke-width=\"2.2\" class=\"sv-f\" marker-end=\"url(#svI)\"/><rect x=\"476\" y=\"42\" width=\"205\" height=\"96\" rx=\"10\" fill=\"#ECFDF5\" stroke=\"#047857\" stroke-width=\"1.7\"/><text x=\"578.5\" y=\"64\" text-anchor=\"middle\" fill=\"#047857\" font-size=\"11.5\" font-weight=\"700\">खास शब्द</text><text x=\"578.5\" y=\"86\" text-anchor=\"middle\" fill=\"#0F172A\" font-size=\"11\" font-weight=\"700\">अजातशत्रू = शत्रू नसलेला</text><text x=\"578.5\" y=\"106\" text-anchor=\"middle\" fill=\"#475569\" font-size=\"10\">विदुषी = विद्वान स्त्री</text><text x=\"578.5\" y=\"124\" text-anchor=\"middle\" fill=\"#047857\" font-size=\"9.5\" font-weight=\"700\">दत्तक = गोद घेतलेला</text><rect x=\"18\" y=\"148\" width=\"664\" height=\"30\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#C7D2FE\" stroke-dasharray=\"5 3\"/><text x=\"350\" y=\"167\" text-anchor=\"middle\" fill=\"#0F172A\" font-size=\"11\" font-weight=\"700\">न ऐकता येणारा = बधिर | मोजके खर्च करणारा = मितव्ययी | जिंकता न येणारा = अजिंक्य</text></svg>",
    "core": "पोलीस भरतीत वारंवार विचारले जाणारे टॉप एक-शब्द पर्याय — झटपट रिव्हिजन तक्ता!"
  },
  "branches": [
    {
      "title": "१. टॉप शब्दसमूहाबद्दल एक शब्द तक्ता",
      "color": "#047857",
      "svgIcon": "book",
      "branchSvg": null,
      "nodes": [
        {
          "title": "पोलीस भरती हाय-रिटर्न यादी",
          "badge": "Rapid Recall",
          "summary": "संपूर्ण वाक्यांशासाठी अचूक एकच शब्द वापरणे म्हणजे भाषा संक्षिप्त व प्रभावी करणे.",
          "smartHint": "गटांनी पाठ करा: जाणण्याची इच्छा = जिज्ञासा | जगण्याची इच्छा = जिजीविषा | मोक्षाची इच्छा = मुमुक्षा | पाण्यात राहणारा = जलचर | जमिनीवर व पाण्यात = उभयचर.",
          "weakSpotAlert": "\"विद्वान\" चे स्त्रीलिंग \"विदुषी\" आणि \"कवी\" चे स्त्रीलिंग \"कवयित्री\" असते.",
          "rows": [
            [
              "केलेले उपकार जाणणारा / न जाणणारा",
              "कृतज्ञ | कृतघ्न"
            ],
            [
              "ज्याला मरण नाही / ज्याला शत्रू नाही",
              "अमर | अजातशत्रू"
            ],
            [
              "समोरासमोर घडलेले / न घडलेले",
              "प्रत्यक्ष | परोक्ष"
            ],
            [
              "जंगल / समुद्र / पोटातील आग",
              "वणवा (दावानल) | बडवानल | जठराग्नी"
            ]
          ],
          "stepByStepExamples": [
            {
              "word": "कधीही न भंगणारे -> अभंग",
              "reason": "अ + भंग"
            },
            {
              "word": "लिहिता-वाचता येणारा -> साक्षर",
              "reason": "न येणारा = निरक्षर"
            }
          ]
        }
      ]
    }
  ],
  "confusionBuster": [
    {
      "title": "पाक्षिक vs त्रैमासिक vs षण्मासिक",
      "leftTitle": "कालावधी",
      "rightTitle": "एक शब्द",
      "rows": [
        [
          "15 दिवस / 3 महिने / 6 महिने",
          "पाक्षिक | त्रैमासिक | षण्मासिक"
        ]
      ],
      "takeaway": "पंधरवडा (15 दिवस) = पाक्षिक — सर्वाधिक विचारला जाणारा शब्द!"
    }
  ]
};

  const CSS = `
  .pbm-sv{font-family:system-ui,"Noto Sans Devanagari",sans-serif;color:#1e293b;background-color:#fffdf5;background-image:radial-gradient(#e2dac5 1px,transparent 1px);background-size:18px 18px;padding:14px;max-width:780px;margin:auto;border-radius:16px;border:1.5px solid #e5dec9}
  .pbm-sv *{box-sizing:border-box}
  .pbm-ico{display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;flex-shrink:0}
  .pbm-ico svg{width:100%;height:100%}
  .pbm-sv-hero{background:#ffffff;border:1.5px solid #e5dec9;border-radius:14px;padding:16px;text-align:center;box-shadow:0 4px 14px rgba(120,53,15,.06);margin-bottom:10px}
  .pbm-sv-tag{display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:99px;background:#eef2ff;border:1px solid #c7d2fe;color:#3730a3;font-size:10.5px;font-weight:800;letter-spacing:.08em;margin-bottom:8px}
  .pbm-sv-hero h1{margin:0 0 6px;font-size:20px;color:#3730a3}
  .pbm-sv-hero p{margin:6px 0 0;font-size:14px;color:#1e293b;line-height:1.55}
  .pbm-sv-prio{display:flex;align-items:flex-start;gap:8px;margin:10px 0 4px;padding:8px 11px;border-radius:10px;background:#ecfdf5;border:1px solid #a7f3d0;border-left:4px solid #047857;color:#065f46;font-size:13px;text-align:left}
  .pbm-sv-svg{margin:10px 0 6px;padding:8px;border-radius:12px;background:#fffdf5;border:1.5px dashed #c7d2fe;overflow-x:auto}
  .pbm-sv-br{margin:12px 0 16px 12px;padding-left:14px;border-left:3px solid var(--c)}
  .pbm-sv-bh{display:flex;align-items:center;gap:8px;font-weight:800;font-size:16px;color:#3730a3;margin:0 0 8px -28px}
  .pbm-sv-bh i{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:#ffffff;border:2px solid var(--c);color:var(--c)}
  .pbm-sv-bh i svg{width:15px;height:15px}
  .pbm-sv-card{background:#ffffff;border:1.5px solid #e5dec9;border-radius:12px;margin:8px 0;padding:12px;box-shadow:0 4px 14px rgba(120,53,15,.06)}
  .pbm-sv-card h3{margin:0 0 6px;font-size:15px;color:#3730a3;display:flex;justify-content:space-between;align-items:center;gap:8px}
  .pbm-sv-pill{font-size:11px;font-weight:700;padding:2px 8px;border-radius:99px;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe}
  .pbm-sv-hint{display:flex;gap:8px;background:#fffbeb;border:1px solid #fde68a;border-left:4px solid #b45309;color:#78350f;border-radius:9px;padding:8px 10px;font-size:13.5px;margin:7px 0}
  .pbm-sv-alert{display:flex;gap:8px;background:#fef2f2;border:1px solid #fecaca;border-left:4px solid #b91c1c;color:#7f1d1d;border-radius:9px;padding:8px 10px;font-size:13.5px;margin:7px 0}
  .pbm-sv-tbl{width:100%;border-collapse:collapse;font-size:13px;margin:8px 0}
  .pbm-sv-tbl td{border-bottom:1px solid #e5dec9;padding:6px 5px;vertical-align:top;color:#1e293b}
  .pbm-sv-tbl td:first-child{font-weight:700;color:#3730a3;white-space:nowrap;padding-right:10px}
  .pbm-sv-demo{margin:8px 0;padding:8px 10px;border-radius:9px;background:#fffdf5;border:1px dashed #c7d2fe;font-size:13px}
  .pbm-sv-cb{margin-top:14px;padding:12px;border-radius:12px;background:#ffffff;border:1.5px solid #e5dec9}
  .pbm-sv-cb h2{margin:0 0 8px;font-size:15.5px;color:#3730a3;display:flex;align-items:center;gap:7px}
  .pbm-sv-cb table{width:100%;border-collapse:collapse;font-size:13px}
  .pbm-sv-cb th{text-align:left;padding:6px;background:#eef2ff;color:#3730a3;border-bottom:1px solid #c7d2fe}
  .pbm-sv-cb td{padding:6px;border-bottom:1px solid #e5dec9;color:#1e293b}
  .pbm-sv-key{margin-top:8px;padding:7px 10px;border-radius:8px;background:#ecfdf5;border-left:4px solid #047857;color:#065f46;font-size:13px;font-weight:600}
  `;

  function h(tag, cls, text) {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text != null) el.textContent = text;
    return el;
  }
  function ico(name) {
    const sp = h("span", "pbm-ico");
    sp.innerHTML = ICONS[name] || ICONS.layers;
    return sp;
  }
  function render(container, data) {
    data = data || DATA;
    if (typeof container === "string") container = document.querySelector(container);
    if (!container) return;
    if (!document.getElementById("pbm-style-vault")) {
      const s = document.createElement("style");
      s.id = "pbm-style-vault";
      s.textContent = CSS;
      document.head.appendChild(s);
    }
    container.textContent = "";
    const wrap = h("div", "pbm-sv");
    const hero = h("div", "pbm-sv-hero");
    const tag = h("div", "pbm-sv-tag");
    tag.append(ico("target"), document.createTextNode("FAST-TRACK SHORTCUT VAULT"));
    hero.append(tag, h("h1", "", data.root.title), h("p", "", data.root.core));
    if (data.fastPrepPriority) {
      const pr = h("div", "pbm-sv-prio");
      pr.append(ico("hint"), h("span", "", "प्रथम प्राधान्य (Fast-Prep): " + data.fastPrepPriority));
      hero.append(pr);
    }
    if (data.root.diagramSvg) {
      const dg = h("div", "pbm-sv-svg");
      dg.innerHTML = data.root.diagramSvg;
      hero.append(dg);
    }
    wrap.append(hero);
    data.branches.forEach(function (b) {
      const br = h("section", "pbm-sv-br");
      br.style.setProperty("--c", b.color || "#3730A3");
      const bh = h("div", "pbm-sv-bh");
      const ic = h("i");
      ic.innerHTML = ICONS[b.svgIcon] || ICONS.layers;
      bh.append(ic, document.createTextNode(b.title));
      br.append(bh);
      if (b.branchSvg) {
        const bs = h("div", "pbm-sv-svg");
        bs.innerHTML = b.branchSvg;
        br.append(bs);
      }
      b.nodes.forEach(function (n) {
        const c = h("div", "pbm-sv-card");
        const ch = h("h3");
        ch.append(document.createTextNode(n.title), h("span", "pbm-sv-pill", n.badge || "Shortcut"));
        c.append(ch);
        if (n.summary) c.append(h("p", "", n.summary));
        if (n.smartHint) {
          const hb = h("div", "pbm-sv-hint");
          hb.append(ico("hint"), h("span", "", "मेमरी हुक / शॉर्टकट ट्रिक: " + n.smartHint));
          c.append(hb);
        }
        if (n.weakSpotAlert) {
          const ab = h("div", "pbm-sv-alert");
          ab.append(ico("alert"), h("span", "", "परीक्षा सापळा (इथे चुकू नका): " + n.weakSpotAlert));
          c.append(ab);
        }
        if (n.rows && n.rows.length) {
          const t = h("table", "pbm-sv-tbl");
          n.rows.forEach(function (r) {
            const tr = h("tr");
            tr.append(h("td", "", r[0]), h("td", "", r[1]));
            t.append(tr);
          });
          c.append(t);
        }
        if (n.stepByStepExamples && n.stepByStepExamples.length) {
          const dm = h("div", "pbm-sv-demo");
          dm.append(h("strong", "", "१-ओळीची झटपट ओळख (Recall Demo): "));
          dm.append(document.createTextNode(n.stepByStepExamples.map(function (x) { return x.word + " (" + x.reason + ")"; }).join(" | ")));
          c.append(dm);
        }
        br.append(c);
      });
      wrap.append(br);
    });
    if (data.confusionBuster && data.confusionBuster.length) {
      const cb = h("section", "pbm-sv-cb");
      const ch = h("h2");
      ch.append(ico("compare"), document.createTextNode("फरक ओळखा — Confusion Buster"));
      cb.append(ch);
      data.confusionBuster.forEach(function (x) {
        const t = h("table");
        const hr = h("tr");
        hr.append(h("th", "", x.title), h("th", "", x.leftTitle), h("th", "", x.rightTitle));
        t.append(hr);
        x.rows.forEach(function (r) {
          const tr = h("tr");
          tr.append(h("td", "", r[0]), h("td", "", r[1]), h("td", "", r[2]));
          t.append(tr);
        });
        cb.append(t);
        if (x.takeaway) cb.append(h("div", "pbm-sv-key", "परीक्षा गुरुकिल्ली: " + x.takeaway));
      });
      wrap.append(cb);
    }
    container.append(wrap);
  }

  const api = { id: DATA.id, theme: "shortcut-vault", data: DATA, render: render };
  if (typeof window !== "undefined") {
    window.PB_CHAPTERS = window.PB_CHAPTERS || {};
    window.PB_CHAPTERS[DATA.id] = api;
    window.PBMindMap = api;
    if (document.readyState !== "loading") {
      const el = document.getElementById("pb-mindmap");
      if (el) render(el, DATA);
    } else {
      document.addEventListener("DOMContentLoaded", function () {
        const el = document.getElementById("pb-mindmap");
        if (el) render(el, DATA);
      });
    }
  }
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
