/* ============================================================================
   Study Hub — AI Learning World 4 (Trilingual EN | HI | MR · schemaVersion 2.0)
   100% Compatible with ai-lab.js · Zero Supabase · Zero Emojis · jsDelivr Ready
   ============================================================================ */
(function () {
  'use strict';
  const WORLD_4_V2 = {
  "schemaVersion": "2.0",
  "world": {
    "id": 4,
    "title": {
      "en": "AI for Coding, Design & Productivity",
      "hi": "कोडिंग, डिज़ाइन और उत्पादकता के लिए AI",
      "mr": "कोडिंग, डिझाइन आणि उत्पादकतेसाठी AI"
    },
    "outcome": {
      "en": "Ship a tested web page, debug with evidence and build an exam mastery system.",
      "hi": "परीक्षित वेब पेज बनाएं, प्रमाण के साथ डीबग करें और परीक्षा मास्टरी सिस्टम बनाएं।",
      "mr": "तपासलेले वेब पेज बनवा, पुराव्यासह डीबग करा आणि परीक्षा प्रणाली उभारा."
    }
  },
  "lessons": [
    {
      "id": "w4-l1",
      "world": 4,
      "order": 1,
      "lastVerified": "2026-12-17",
      "estimatedMinutes": 8,
      "title": {
        "en": "Vibe-Coding Safely",
        "hi": "सुरक्षित वाइब-कोडिंग",
        "mr": "सुरक्षित व्हायब-कोडिंग"
      },
      "hook": {
        "en": "Asking AI to build an entire app in one prompt creates tangled, broken files. How do senior engineers ship cleanly with AI?",
        "hi": "एक ही प्रॉम्प्ट में पूरा ऐप बनवाने से उलझा और टूटा कोड मिलता है। सीनियर इंजीनियर AI से सुरक्षित कोड कैसे बनवाते हैं?",
        "mr": "एकाच प्रॉम्प्टमध्ये संपूर्ण ॲप बनवून घेतल्यास गोंधळलेला व तुटलेला कोड मिळतो. वरिष्ठ अभियंते AI सह सुरक्षित कोड कसे लिहितात?"
      },
      "concept": {
        "en": "Ship in tiny verified vertical slices.\n\n- Build 1 small component at a time\n- Keep files modular with clear inputs/outputs\n- Test each slice before moving to the next",
        "hi": "छोटे सत्यापित टुकड़ों में कोड बनाएं।\n\n- एक बार में 1 छोटा कंपोनेंट बनाएं\n- फाइलें मॉड्यूलर और स्पष्ट रखें\n- अगले चरण से पहले हर टुकड़े का परीक्षण करें",
        "mr": "लहान तपासलेल्या टप्प्यांत कोड बनवा.\n\n- एका वेळी 1 लहान घटक तयार करा\n- फाइल्स मॉड्यूलर व स्पष्ट ठेवा\n- पुढच्या टप्प्याआधी प्रत्येक भाग तपासा"
      },
      "comparison": {
        "bad": {
          "en": "Build me a complete e-commerce site with login and payments in 1 file.",
          "hi": "1 फाइल में लॉगिन और पेमेंट के साथ पूरा ई-कॉमर्स साइट बनाओ।",
          "mr": "1 फाइलमध्ये लॉगिन व पेमेंटसह संपूर्ण ई-कॉमर्स साइट बनवा."
        },
        "pro": {
          "en": "Step 1 only: Build a clean vanilla HTML/CSS/JS product card grid for 4 items with a local cart counter. Zero external frameworks. Include a 3-point manual test checklist.",
          "hi": "केवल चरण 1: 4 वस्तुओं के लिए साफ़ HTML/CSS/JS प्रोडक्ट कार्ड ग्रिड और लोकल कार्ट काउंटर बनाएं। कोई बाहरी फ्रेमवर्क नहीं। 3-बिंदु टेस्ट चेकलिस्ट दें।",
          "mr": "फक्त टप्पा 1: 4 वस्तूंसाठी स्वच्छ HTML/CSS/JS प्रॉडक्ट कार्ड ग्रिड आणि लोकल कार्ट काउंटर बनवा. बाह्य फ्रेमवर्क नको. 3-मुद्द्यांची चाचणी यादी द्या."
        },
        "reasons": [
          {
            "technique": "vertical-slice-coding",
            "why": {
              "en": "Small verified slices keep diffs readable and prevent compounding bugs.",
              "hi": "छोटे सत्यापित चरण कोड को साफ़ रखते हैं और बग जमा होने से रोकते हैं।",
              "mr": "लहान तपासलेले टप्पे कोड स्वच्छ ठेवतात आणि चुका साचण्यापासून रोखतात."
            }
          }
        ]
      },
      "quiz": [
        {
          "id": "q1",
          "scenario": {
            "en": "Why build feature-by-feature instead of one massive prompt?",
            "hi": "एक बड़े प्रॉम्प्ट की बजाय फ़ीचर-दर-फ़ीचर क्यों बनाएं?",
            "mr": "एका मोठ्या प्रॉम्प्टऐवजी फीचर-बाय-फीचर का बनवावे?"
          },
          "options": [
            {
              "id": "a",
              "label": {
                "en": "Each slice is easy to inspect, test, and revert if something breaks",
                "hi": "हर हिस्सा जांचना, टेस्ट करना और सुधारना आसान होता है",
                "mr": "प्रत्येक भाग तपासणे, टेस्ट करणे आणि दुरुस्त करणे सोपे जाते"
              },
              "feedback": {
                "en": "Right: incremental verification is the foundation of reliable engineering.",
                "hi": "सही: क्रमिक सत्यापन विश्वसनीय इंजीनियरिंग की नींव है।",
                "mr": "बरोबर: टप्प्याटप्प्याने पडताळणी ही विश्वसनीय अभियांत्रिकीचा पाया आहे."
              }
            },
            {
              "id": "b",
              "label": {
                "en": "Because AI cannot write more than 10 lines",
                "hi": "क्योंकि AI 10 पंक्तियों से अधिक नहीं लिख सकता",
                "mr": "कारण AI 10 ओळींपेक्षा जास्त लिहू शकत नाही"
              },
              "feedback": {
                "en": "Wrong: the risk is unverified complexity, not line count.",
                "hi": "गलत: असली जोखिम बिना जांच की जटिलता है, पंक्तियों की संख्या नहीं।",
                "mr": "चूक: खरी जोखीम न तपासलेल्या गुंतागुंतीची आहे, ओळींच्या संख्येची नाही."
              }
            }
          ],
          "correctOptionId": "a"
        }
      ],
      "template": {
        "body": {
          "en": "Step 1 only: Build a clean vanilla HTML/CSS/JS product card grid for 4 items with a local cart counter. Zero external frameworks. Include a 3-point manual test checklist.",
          "hi": "केवल चरण 1: 4 वस्तुओं के लिए साफ़ HTML/CSS/JS प्रोडक्ट कार्ड ग्रिड और लोकल कार्ट काउंटर बनाएं। कोई बाहरी फ्रेमवर्क नहीं। 3-बिंदु टेस्ट चेकलिस्ट दें।",
          "mr": "फक्त टप्पा 1: 4 वस्तूंसाठी स्वच्छ HTML/CSS/JS प्रॉडक्ट कार्ड ग्रिड आणि लोकल कार्ट काउंटर बनवा. बाह्य फ्रेमवर्क नको. 3-मुद्द्यांची चाचणी यादी द्या."
        },
        "variables": [
          "input",
          "constraints",
          "format"
        ]
      },
      "mission": {
        "instructions": {
          "en": "Apply 'Vibe-Coding Safely' on a real task today and compare the output against your old prompt.",
          "hi": "आज किसी वास्तविक कार्य पर 'सुरक्षित वाइब-कोडिंग' लागू करें और पुराने प्रॉम्प्ट से परिणाम की तुलना करें।",
          "mr": "आज एका खऱ्या कामावर 'सुरक्षित व्हायब-कोडिंग' वापरा आणि जुन्या प्रॉम्प्टशी निकालाची तुलना करा."
        },
        "timeLimitSeconds": 120,
        "selfCheck": [
          {
            "en": "Did you specify clear constraints?",
            "hi": "क्या आपने स्पष्ट शर्तें दीं?",
            "mr": "तुम्ही स्पष्ट अटी दिल्या का?"
          },
          {
            "en": "Did you verify the final output?",
            "hi": "क्या आपने अंतिम आउटपुट जांचा?",
            "mr": "तुम्ही अंतिम आउटपुट तपासले का?"
          }
        ],
        "artifactType": "text"
      },
      "challenges": [
        {
          "id": "w4-l1-a",
          "type": "assemble_blocks",
          "title": {
            "en": "Assemble: Vibe-Coding Safely",
            "hi": "क्रमबद्ध करें: सुरक्षित वाइब-कोडिंग",
            "mr": "योग्य क्रम लावा: सुरक्षित व्हायब-कोडिंग"
          },
          "instructions": {
            "en": "Tap the blocks in logical order. Leave the trap block out.",
            "hi": "ब्लॉक्स को सही क्रम में टैप करें। गलत (ट्रैप) ब्लॉक छोड़ दें।",
            "mr": "ब्लॉक्स योग्य क्रमाने टॅप करा. चुकीचा (ट्रॅप) ब्लॉक सोडून द्या."
          },
          "blocks": [
            {
              "id": "b1",
              "label": {
                "en": "Scope to 1 small feature slice",
                "hi": "1 छोटे फ़ीचर तक सीमित रखें",
                "mr": "1 लहान फीचरपुरते मर्यादित ठेवा"
              }
            },
            {
              "id": "b2",
              "label": {
                "en": "Define tech stack & constraints",
                "hi": "टेक स्टैक और शर्तें तय करें",
                "mr": "टेक स्टॅक आणि अटी ठरवा"
              }
            },
            {
              "id": "b3",
              "label": {
                "en": "Test slice before next step",
                "hi": "अगले कदम से पहले टेस्ट करें",
                "mr": "पुढच्या टप्प्याआधी तपासा"
              }
            },
            {
              "id": "trap",
              "label": {
                "en": "Generate 20 interconnected files blindly",
                "hi": "बिना जांचे 20 फाइलें एक साथ बनाएं",
                "mr": "न तपासता 20 फाइल्स एकत्र तयार करा"
              },
              "trapFeedback": {
                "en": "Trap: this weakens accuracy or introduces uncontrolled guessing.",
                "hi": "ट्रैप: यह सटीकता कम करता है या बिना नियंत्रण का अनुमान जोड़ता है।",
                "mr": "ट्रॅप: यामुळे अचूकता कमी होते किंवा चुकीचा अंदाज येतो."
              }
            }
          ],
          "acceptedOrders": [
            [
              "b1",
              "b2",
              "b3"
            ]
          ],
          "successFeedback": {
            "en": "Clean structure: clear scope, concrete instruction, and verifiable output.",
            "hi": "बेहतरीन संरचना: स्पष्ट दायरा, ठोस निर्देश और सत्यापन योग्य आउटपुट।",
            "mr": "उत्तम रचना: स्पष्ट मर्यादा, अचूक सूचना आणि पडताळता येणारे आउटपुट."
          },
          "retryFeedback": {
            "en": "Recheck the sequence: context/rule first, task next, output constraint & verification last. Exclude traps.",
            "hi": "क्रम फिर से जांचें: पहले संदर्भ/नियम, फिर कार्य, अंत में आउटपुट शर्त और जांच। ट्रैप छोड़ दें।",
            "mr": "क्रम पुन्हा तपासा: आधी संदर्भ/नियम, मग काम, शेवटी आउटपुट अट आणि पडताळणी. ट्रॅप सोडा."
          }
        },
        {
          "id": "w4-l1-f",
          "type": "spot_the_flaw",
          "title": {
            "en": "Spot the hidden flaw",
            "hi": "छिपी त्रुटि पहचानें",
            "mr": "लपलेला दोष ओळखा"
          },
          "instructions": {
            "en": "Tap the one risky line that breaks reliability or safety.",
            "hi": "उस एक जोखिम भरी पंक्ति पर टैप करें जो सटीकता या सुरक्षा तोड़ती है।",
            "mr": "अचूकता किंवा सुरक्षितता मोडणारी एक धोकादायक ओळ टॅप करा."
          },
          "lines": [
            {
              "id": "l1",
              "text": {
                "en": "Scope to 1 small feature slice",
                "hi": "1 छोटे फ़ीचर तक सीमित रखें",
                "mr": "1 लहान फीचरपुरते मर्यादित ठेवा"
              },
              "isFlaw": false,
              "feedback": {
                "en": "Solid context line.",
                "hi": "यह सही संदर्भ पंक्ति है।",
                "mr": "ही योग्य संदर्भ ओळ आहे."
              }
            },
            {
              "id": "l2",
              "text": {
                "en": "Skip testing until all 15 features are generated.",
                "hi": "सभी 15 फ़ीचर बनने तक कोई टेस्ट न करें।",
                "mr": "सर्व 15 फीचर्स तयार होईपर्यंत कोणतीही चाचणी करू नका."
              },
              "isFlaw": true,
              "feedback": {
                "en": "Wrong: the risk is unverified complexity, not line count.",
                "hi": "गलत: असली जोखिम बिना जांच की जटिलता है, पंक्तियों की संख्या नहीं।",
                "mr": "चूक: खरी जोखीम न तपासलेल्या गुंतागुंतीची आहे, ओळींच्या संख्येची नाही."
              }
            },
            {
              "id": "l3",
              "text": {
                "en": "Test slice before next step",
                "hi": "अगले कदम से पहले टेस्ट करें",
                "mr": "पुढच्या टप्प्याआधी तपासा"
              },
              "isFlaw": false,
              "feedback": {
                "en": "Good output guardrail.",
                "hi": "अच्छा आउटपुट नियम।",
                "mr": "योग्य आउटपुट नियम."
              }
            }
          ],
          "successFeedback": {
            "en": "Right: incremental verification is the foundation of reliable engineering.",
            "hi": "सही: क्रमिक सत्यापन विश्वसनीय इंजीनियरिंग की नींव है।",
            "mr": "बरोबर: टप्प्याटप्प्याने पडताळणी ही विश्वसनीय अभियांत्रिकीचा पाया आहे."
          }
        },
        {
          "id": "w4-l1-s",
          "type": "branching_sim",
          "title": {
            "en": "Landing Page Slice",
            "hi": "लैंडिंग पेज स्लाइस",
            "mr": "लँडिंग पेज टप्पा"
          },
          "instructions": {
            "en": "Choose your next action and observe the simulated outcome.",
            "hi": "अपना अगला कदम चुनें और सिम्युलेटेड परिणाम देखें।",
            "mr": "पुढची कृती निवडा आणि सिम्युलेटेड परिणाम पहा."
          },
          "startNodeId": "n1",
          "nodes": [
            {
              "id": "n1",
              "situation": {
                "en": "You need a study timer web app with start, pause, and reset.",
                "hi": "आपको स्टार्ट, पॉज़ और रीसेट वाला स्टडी टाइमर ऐप बनाना है।",
                "mr": "तुम्हाला स्टार्ट, पॉझ आणि रीसेट असलेले स्टडी टायमर ॲप बनवायचे आहे."
              },
              "choices": [
                {
                  "id": "c1",
                  "label": {
                    "en": "Build & test the core timer state first, then add styling & sound",
                    "hi": "पहले कोर टाइमर लॉजिक बनाएं व टेस्ट करें, फिर स्टाइल व साउंड जोड़ें",
                    "mr": "आधी मुख्य टायमर लॉजिक बनवून तपासा, मग स्टाइल व आवाज जोडा"
                  },
                  "next": "e_ok",
                  "tokens": 0
                },
                {
                  "id": "c2",
                  "label": {
                    "en": "Ask for timer + user accounts + analytics + payments in 1 prompt",
                    "hi": "1 ही प्रॉम्प्ट में टाइमर + लॉगिन + पेमेंट सब मांगें",
                    "mr": "एकाच प्रॉम्प्टमध्ये टायमर + लॉगिन + पेमेंट सगळे मागा"
                  },
                  "next": "e_fail",
                  "tokens": 0
                }
              ]
            }
          ],
          "endings": [
            {
              "id": "e_ok",
              "outcome": "success",
              "message": {
                "en": "Right: incremental verification is the foundation of reliable engineering.",
                "hi": "सही: क्रमिक सत्यापन विश्वसनीय इंजीनियरिंग की नींव है।",
                "mr": "बरोबर: टप्प्याटप्प्याने पडताळणी ही विश्वसनीय अभियांत्रिकीचा पाया आहे."
              },
              "takeaway": {
                "en": "Small verified slices keep diffs readable and prevent compounding bugs.",
                "hi": "छोटे सत्यापित चरण कोड को साफ़ रखते हैं और बग जमा होने से रोकते हैं।",
                "mr": "लहान तपासलेले टप्पे कोड स्वच्छ ठेवतात आणि चुका साचण्यापासून रोखतात."
              }
            },
            {
              "id": "e_fail",
              "outcome": "wrong_answer",
              "message": {
                "en": "Wrong: the risk is unverified complexity, not line count.",
                "hi": "गलत: असली जोखिम बिना जांच की जटिलता है, पंक्तियों की संख्या नहीं।",
                "mr": "चूक: खरी जोखीम न तपासलेल्या गुंतागुंतीची आहे, ओळींच्या संख्येची नाही."
              },
              "takeaway": {
                "en": "Small verified slices keep diffs readable and prevent compounding bugs.",
                "hi": "छोटे सत्यापित चरण कोड को साफ़ रखते हैं और बग जमा होने से रोकते हैं।",
                "mr": "लहान तपासलेले टप्पे कोड स्वच्छ ठेवतात आणि चुका साचण्यापासून रोखतात."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "w4-l2",
      "world": 4,
      "order": 2,
      "lastVerified": "2026-12-17",
      "estimatedMinutes": 8,
      "title": {
        "en": "Reading AI Code",
        "hi": "AI कोड पढ़ना सीखें",
        "mr": "AI कोड वाचायला शिका"
      },
      "hook": {
        "en": "Pasting AI code you don't understand can silently wipe localStorage or open security holes. How do you audit code in 60 seconds?",
        "hi": "बिना समझे AI कोड पेस्ट करने से डेटा या सुरक्षा खतरे में पड़ सकती है। 60 सेकंड में कोड कैसे जांचें?",
        "mr": "न समजता AI कोड पेस्ट केल्यास डेटा किंवा सुरक्षितता धोक्यात येऊ शकते. 60 सेकंदांत कोड कसा तपासावा?"
      },
      "concept": {
        "en": "Always read 4 things before pasting AI code:\n\n- Inputs & DOM/innerHTML sinks (XSS risk)\n- External network URLs & secrets\n- Event listeners (duplicate listener leaks)\n- Error handling (`try/catch`)",
        "hi": "AI कोड पेस्ट करने से पहले 4 चीज़ें जांचें:\n\n- इनपुट और innerHTML (XSS जोखिम)\n- बाहरी URL और सीक्रेट की\n- इवेंट लिसनर्स (डुप्लिकेट लीक)\n- त्रुटि प्रबंधन (`try/catch`)",
        "mr": "AI कोड पेस्ट करण्यापूर्वी 4 गोष्टी तपासा:\n\n- इनपुट आणि innerHTML (XSS धोका)\n- बाह्य URL आणि सीक्रेट की\n- इव्हेंट लिसनर्स (डुप्लिकेट लीक)\n- त्रुटी हाताळणी (`try/catch`)"
      },
      "comparison": {
        "bad": {
          "en": "Copy-paste the entire AI reply directly into production.",
          "hi": "AI का पूरा उत्तर बिना पढ़े सीधे प्रोडक्शन में पेस्ट कर दें।",
          "mr": "AI चे संपूर्ण उत्तर न वाचता थेट प्रोडक्शनमध्ये पेस्ट करा."
        },
        "pro": {
          "en": "Explain every function in this 40-line snippet in plain language, list any security/XSS risks, and flag any unhandled edge cases.",
          "hi": "इस 40-पंक्ति कोड के हर फ़ंक्शन को सरल भाषा में समझाएं, XSS/सुरक्षा जोखिम बताएं और छूटे एज केस चिह्नित करें।",
          "mr": "या 40-ओळींच्या कोडातील प्रत्येक फंक्शन सोप्या भाषेत सांगा, XSS/सुरक्षा धोके दाखवा आणि राहिलेल्या एज केसेस सांगा."
        },
        "reasons": [
          {
            "technique": "code-audit-checklist",
            "why": {
              "en": "Asking AI to explain and security-review its own snippet catches hidden flaws fast.",
              "hi": "कोड की व्याख्या और सुरक्षा समीक्षा करवाने से छिपे दोष तुरंत दिखते हैं।",
              "mr": "कोडचे स्पष्टीकरण आणि सुरक्षा तपासणी करून घेतल्याने लपलेले दोष लगेच सापडतात."
            }
          }
        ]
      },
      "quiz": [
        {
          "id": "q1",
          "scenario": {
            "en": "Which line inside AI-generated frontend JS is a classic XSS hazard?",
            "hi": "AI द्वारा बनाए फ्रंटएंड JS में कौन सी पंक्ति XSS जोखिम पैदा करती है?",
            "mr": "AI ने बनवलेल्या फ्रंटएंड JS मध्ये कोणती ओळ XSS धोका निर्माण करते?"
          },
          "options": [
            {
              "id": "a",
              "label": {
                "en": "element.innerHTML = userInput without escaping HTML characters",
                "hi": "बिना एस्केप किए element.innerHTML = userInput लिखना",
                "mr": "HTML एस्केप न करता element.innerHTML = userInput लिहिणे"
              },
              "feedback": {
                "en": "Right: raw innerHTML executes injected script tags; textContent or escapeHtml is safe.",
                "hi": "सही: कच्चा innerHTML स्क्रिप्ट चला सकता है; textContent सुरक्षित है।",
                "mr": "बरोबर: थेट innerHTML मुळे स्क्रिप्ट चालू शकते; textContent सुरक्षित असते."
              }
            },
            {
              "id": "b",
              "label": {
                "en": "element.textContent = userInput",
                "hi": "element.textContent = userInput लिखना",
                "mr": "element.textContent = userInput लिहिणे"
              },
              "feedback": {
                "en": "Wrong: textContent automatically treats input as plain text.",
                "hi": "गलत: textContent इनपुट को सादे टेक्स्ट की तरह सुरक्षित रखता है।",
                "mr": "चूक: textContent इनपुटला साध्या मजकुराप्रमाणे सुरक्षित ठेवते."
              }
            }
          ],
          "correctOptionId": "a"
        }
      ],
      "template": {
        "body": {
          "en": "Explain every function in this 40-line snippet in plain language, list any security/XSS risks, and flag any unhandled edge cases.",
          "hi": "इस 40-पंक्ति कोड के हर फ़ंक्शन को सरल भाषा में समझाएं, XSS/सुरक्षा जोखिम बताएं और छूटे एज केस चिह्नित करें।",
          "mr": "या 40-ओळींच्या कोडातील प्रत्येक फंक्शन सोप्या भाषेत सांगा, XSS/सुरक्षा धोके दाखवा आणि राहिलेल्या एज केसेस सांगा."
        },
        "variables": [
          "input",
          "constraints",
          "format"
        ]
      },
      "mission": {
        "instructions": {
          "en": "Apply 'Reading AI Code' on a real task today and compare the output against your old prompt.",
          "hi": "आज किसी वास्तविक कार्य पर 'AI कोड पढ़ना सीखें' लागू करें और पुराने प्रॉम्प्ट से परिणाम की तुलना करें।",
          "mr": "आज एका खऱ्या कामावर 'AI कोड वाचायला शिका' वापरा आणि जुन्या प्रॉम्प्टशी निकालाची तुलना करा."
        },
        "timeLimitSeconds": 120,
        "selfCheck": [
          {
            "en": "Did you specify clear constraints?",
            "hi": "क्या आपने स्पष्ट शर्तें दीं?",
            "mr": "तुम्ही स्पष्ट अटी दिल्या का?"
          },
          {
            "en": "Did you verify the final output?",
            "hi": "क्या आपने अंतिम आउटपुट जांचा?",
            "mr": "तुम्ही अंतिम आउटपुट तपासले का?"
          }
        ],
        "artifactType": "text"
      },
      "challenges": [
        {
          "id": "w4-l2-a",
          "type": "assemble_blocks",
          "title": {
            "en": "Assemble: Reading AI Code",
            "hi": "क्रमबद्ध करें: AI कोड पढ़ना सीखें",
            "mr": "योग्य क्रम लावा: AI कोड वाचायला शिका"
          },
          "instructions": {
            "en": "Tap the blocks in logical order. Leave the trap block out.",
            "hi": "ब्लॉक्स को सही क्रम में टैप करें। गलत (ट्रैप) ब्लॉक छोड़ दें।",
            "mr": "ब्लॉक्स योग्य क्रमाने टॅप करा. चुकीचा (ट्रॅप) ब्लॉक सोडून द्या."
          },
          "blocks": [
            {
              "id": "b1",
              "label": {
                "en": "Check inputs & innerHTML escaping",
                "hi": "इनपुट और innerHTML एस्केपिंग जांचें",
                "mr": "इनपुट आणि innerHTML एस्केपिंग तपासा"
              }
            },
            {
              "id": "b2",
              "label": {
                "en": "Verify zero hardcoded secrets",
                "hi": "जांचें कोई सीक्रेट की न हो",
                "mr": "कोणतीही सीक्रेट की नसल्याची खात्री करा"
              }
            },
            {
              "id": "b3",
              "label": {
                "en": "Check try/catch & listener cleanup",
                "hi": "try/catch और लिसनर क्लीनअप जांचें",
                "mr": "try/catch आणि लिसनर क्लीनअप तपासा"
              }
            },
            {
              "id": "trap",
              "label": {
                "en": "Skip reading because it ran once",
                "hi": "एक बार चल गया तो पढ़ना छोड़ दें",
                "mr": "एकदा चालले म्हणून वाचणे सोडून द्या"
              },
              "trapFeedback": {
                "en": "Trap: this weakens accuracy or introduces uncontrolled guessing.",
                "hi": "ट्रैप: यह सटीकता कम करता है या बिना नियंत्रण का अनुमान जोड़ता है।",
                "mr": "ट्रॅप: यामुळे अचूकता कमी होते किंवा चुकीचा अंदाज येतो."
              }
            }
          ],
          "acceptedOrders": [
            [
              "b1",
              "b2",
              "b3"
            ]
          ],
          "successFeedback": {
            "en": "Clean structure: clear scope, concrete instruction, and verifiable output.",
            "hi": "बेहतरीन संरचना: स्पष्ट दायरा, ठोस निर्देश और सत्यापन योग्य आउटपुट।",
            "mr": "उत्तम रचना: स्पष्ट मर्यादा, अचूक सूचना आणि पडताळता येणारे आउटपुट."
          },
          "retryFeedback": {
            "en": "Recheck the sequence: context/rule first, task next, output constraint & verification last. Exclude traps.",
            "hi": "क्रम फिर से जांचें: पहले संदर्भ/नियम, फिर कार्य, अंत में आउटपुट शर्त और जांच। ट्रैप छोड़ दें।",
            "mr": "क्रम पुन्हा तपासा: आधी संदर्भ/नियम, मग काम, शेवटी आउटपुट अट आणि पडताळणी. ट्रॅप सोडा."
          }
        },
        {
          "id": "w4-l2-f",
          "type": "spot_the_flaw",
          "title": {
            "en": "Spot the hidden flaw",
            "hi": "छिपी त्रुटि पहचानें",
            "mr": "लपलेला दोष ओळखा"
          },
          "instructions": {
            "en": "Tap the one risky line that breaks reliability or safety.",
            "hi": "उस एक जोखिम भरी पंक्ति पर टैप करें जो सटीकता या सुरक्षा तोड़ती है।",
            "mr": "अचूकता किंवा सुरक्षितता मोडणारी एक धोकादायक ओळ टॅप करा."
          },
          "lines": [
            {
              "id": "l1",
              "text": {
                "en": "Check inputs & innerHTML escaping",
                "hi": "इनपुट और innerHTML एस्केपिंग जांचें",
                "mr": "इनपुट आणि innerHTML एस्केपिंग तपासा"
              },
              "isFlaw": false,
              "feedback": {
                "en": "Solid context line.",
                "hi": "यह सही संदर्भ पंक्ति है।",
                "mr": "ही योग्य संदर्भ ओळ आहे."
              }
            },
            {
              "id": "l2",
              "text": {
                "en": "Hardcode your private API key inside app.js so fetch works faster.",
                "hi": "fetch तेज़ करने के लिए प्राइवेट API की सीधे app.js में लिख दें।",
                "mr": "fetch वेगाने चालण्यासाठी खाजगी API की थेट app.js मध्ये लिहा."
              },
              "isFlaw": true,
              "feedback": {
                "en": "Wrong: textContent automatically treats input as plain text.",
                "hi": "गलत: textContent इनपुट को सादे टेक्स्ट की तरह सुरक्षित रखता है।",
                "mr": "चूक: textContent इनपुटला साध्या मजकुराप्रमाणे सुरक्षित ठेवते."
              }
            },
            {
              "id": "l3",
              "text": {
                "en": "Check try/catch & listener cleanup",
                "hi": "try/catch और लिसनर क्लीनअप जांचें",
                "mr": "try/catch आणि लिसनर क्लीनअप तपासा"
              },
              "isFlaw": false,
              "feedback": {
                "en": "Good output guardrail.",
                "hi": "अच्छा आउटपुट नियम।",
                "mr": "योग्य आउटपुट नियम."
              }
            }
          ],
          "successFeedback": {
            "en": "Right: raw innerHTML executes injected script tags; textContent or escapeHtml is safe.",
            "hi": "सही: कच्चा innerHTML स्क्रिप्ट चला सकता है; textContent सुरक्षित है।",
            "mr": "बरोबर: थेट innerHTML मुळे स्क्रिप्ट चालू शकते; textContent सुरक्षित असते."
          }
        },
        {
          "id": "w4-l2-s",
          "type": "branching_sim",
          "title": {
            "en": "Code Safety Check",
            "hi": "कोड सुरक्षा जांच",
            "mr": "कोड सुरक्षा तपासणी"
          },
          "instructions": {
            "en": "Choose your next action and observe the simulated outcome.",
            "hi": "अपना अगला कदम चुनें और सिम्युलेटेड परिणाम देखें।",
            "mr": "पुढची कृती निवडा आणि सिम्युलेटेड परिणाम पहा."
          },
          "startNodeId": "n1",
          "nodes": [
            {
              "id": "n1",
              "situation": {
                "en": "AI generated a comment box using `div.innerHTML = commentText`.",
                "hi": "AI ने `div.innerHTML = commentText` से कमेंट बॉक्स बनाया है।",
                "mr": "AI ने `div.innerHTML = commentText` वापरून कमेंट बॉक्स बनवला आहे."
              },
              "choices": [
                {
                  "id": "c1",
                  "label": {
                    "en": "Replace with `div.textContent = commentText` or `escapeHtml()`",
                    "hi": "इसे `div.textContent` या `escapeHtml()` से बदलें",
                    "mr": "ते `div.textContent` किंवा `escapeHtml()` ने बदला"
                  },
                  "next": "e_ok",
                  "tokens": 0
                },
                {
                  "id": "c2",
                  "label": {
                    "en": "Keep `innerHTML` as-is because users are friendly",
                    "hi": "`innerHTML` वैसा ही रहने दें",
                    "mr": "`innerHTML` तसेच राहू द्या"
                  },
                  "next": "e_fail",
                  "tokens": 0
                }
              ]
            }
          ],
          "endings": [
            {
              "id": "e_ok",
              "outcome": "success",
              "message": {
                "en": "Right: raw innerHTML executes injected script tags; textContent or escapeHtml is safe.",
                "hi": "सही: कच्चा innerHTML स्क्रिप्ट चला सकता है; textContent सुरक्षित है।",
                "mr": "बरोबर: थेट innerHTML मुळे स्क्रिप्ट चालू शकते; textContent सुरक्षित असते."
              },
              "takeaway": {
                "en": "Asking AI to explain and security-review its own snippet catches hidden flaws fast.",
                "hi": "कोड की व्याख्या और सुरक्षा समीक्षा करवाने से छिपे दोष तुरंत दिखते हैं।",
                "mr": "कोडचे स्पष्टीकरण आणि सुरक्षा तपासणी करून घेतल्याने लपलेले दोष लगेच सापडतात."
              }
            },
            {
              "id": "e_fail",
              "outcome": "wrong_answer",
              "message": {
                "en": "Wrong: textContent automatically treats input as plain text.",
                "hi": "गलत: textContent इनपुट को सादे टेक्स्ट की तरह सुरक्षित रखता है।",
                "mr": "चूक: textContent इनपुटला साध्या मजकुराप्रमाणे सुरक्षित ठेवते."
              },
              "takeaway": {
                "en": "Asking AI to explain and security-review its own snippet catches hidden flaws fast.",
                "hi": "कोड की व्याख्या और सुरक्षा समीक्षा करवाने से छिपे दोष तुरंत दिखते हैं।",
                "mr": "कोडचे स्पष्टीकरण आणि सुरक्षा तपासणी करून घेतल्याने लपलेले दोष लगेच सापडतात."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "w4-l3",
      "world": 4,
      "order": 3,
      "lastVerified": "2026-12-17",
      "estimatedMinutes": 8,
      "title": {
        "en": "Debugging with Evidence",
        "hi": "प्रमाण के साथ डीबगिंग",
        "mr": "पुराव्यासह डीबगिंग"
      },
      "hook": {
        "en": "Saying 'it is broken' forces AI to guess blindly. What 3 pieces of evidence solve bugs in one turn?",
        "hi": "'यह काम नहीं कर रहा' कहने पर AI केवल अंदाज़ा लगाता है। वे 3 प्रमाण कौन से हैं जो बग 1 बार में ठीक करते हैं?",
        "mr": "'हे चालत नाहीये' म्हणाल्यास AI फक्त अंदाज बांधते. कोणते 3 पुरावे एकाच वेळी बग सोडवतात?"
      },
      "concept": {
        "en": "Give AI a complete bug packet:\n\n- Exact error message + stack trace line\n- Minimal code around that line\n- Expected vs Actual result",
        "hi": "AI को पूरा बग पैकेट दें:\n\n- सटीक त्रुटि संदेश + लाइन नंबर\n- उस पंक्ति के आसपास का छोटा कोड\n- अपेक्षित बनाम वास्तविक परिणाम",
        "mr": "AI ला पूर्ण बग पॅकेट द्या:\n\n- नेमका त्रुटी संदेश + ओळ क्रमांक\n- त्या ओळीभोवतीचा लहान कोड\n- अपेक्षित विरुद्ध प्रत्यक्ष परिणाम"
      },
      "comparison": {
        "bad": {
          "en": "My button doesn't work, fix my JS file.",
          "hi": "मेरा बटन काम नहीं कर रहा, JS फाइल ठीक करो।",
          "mr": "माझे बटण चालत नाहीये, JS फाइल दुरुस्त करा."
        },
        "pro": {
          "en": "Error: TypeError: Cannot read properties of null at app.js:142. Code: [10 lines]. Expected: opens modal. Actual: crashes on click. Identify the root cause and minimal fix.",
          "hi": "त्रुटि: TypeError: Cannot read properties of null at app.js:142। कोड: [10 पंक्तियाँ]। अपेक्षित: मोडल खुले। वास्तविक: क्लिक पर क्रैश। मूल कारण और न्यूनतम सुधार दें।",
          "mr": "त्रुटी: TypeError: Cannot read properties of null at app.js:142. कोड: [10 ओळी]. अपेक्षित: मॉडेल उघडेल. प्रत्यक्ष: क्लिकवर क्रॅश. मूळ कारण आणि किमान दुरुस्ती द्या."
        },
        "reasons": [
          {
            "technique": "evidence-based-debugging",
            "why": {
              "en": "Exact stack traces eliminate guesswork and prevent unrelated code rewrites.",
              "hi": "सटीक स्टैक ट्रेस से अंदाज़ा खत्म होता है और केवल मूल कारण ठीक होता है।",
              "mr": "नेमक्या स्टॅक ट्रेसमुळे अंदाज टळतो आणि फक्त मूळ कारण दुरुस्त होते."
            }
          }
        ]
      },
      "quiz": [
        {
          "id": "q1",
          "scenario": {
            "en": "Which bug report leads to the fastest, safest fix?",
            "hi": "कौन सी बग रिपोर्ट सबसे तेज़ और सुरक्षित सुधार देती है?",
            "mr": "कोणता बग रिपोर्ट सर्वात जलद व सुरक्षित दुरुस्ती देतो?"
          },
          "options": [
            {
              "id": "a",
              "label": {
                "en": "Exact error + line number + 15 lines of surrounding code + repro steps",
                "hi": "सटीक त्रुटि + लाइन नंबर + 15 पंक्ति कोड + दोहराने के चरण",
                "mr": "नेमकी त्रुटी + ओळ क्रमांक + 15 ओळींचा कोड + पुनरुत्पादन पायऱ्या"
              },
              "feedback": {
                "en": "Right: concrete evidence points directly to the faulty line.",
                "hi": "सही: ठोस प्रमाण सीधे खराब पंक्ति तक पहुँचाता है।",
                "mr": "बरोबर: ठोस पुरावा थेट दोषपूर्ण ओळीकडे नेतो."
              }
            },
            {
              "id": "b",
              "label": {
                "en": "Pasting 'Please fix bug' with no logs",
                "hi": "बिना लॉग के 'कृपया बग ठीक करें' लिखना",
                "mr": "लॉगशिवाय 'कृपया बग दुरुस्त करा' असे लिहिणे"
              },
              "feedback": {
                "en": "Wrong: without logs, AI invents speculative edits.",
                "hi": "गलत: बिना लॉग के AI केवल काल्पनिक बदलाव करता है।",
                "mr": "चूक: लॉगशिवाय AI फक्त काल्पनिक बदल सुचवते."
              }
            }
          ],
          "correctOptionId": "a"
        }
      ],
      "template": {
        "body": {
          "en": "Error: TypeError: Cannot read properties of null at app.js:142. Code: [10 lines]. Expected: opens modal. Actual: crashes on click. Identify the root cause and minimal fix.",
          "hi": "त्रुटि: TypeError: Cannot read properties of null at app.js:142। कोड: [10 पंक्तियाँ]। अपेक्षित: मोडल खुले। वास्तविक: क्लिक पर क्रैश। मूल कारण और न्यूनतम सुधार दें।",
          "mr": "त्रुटी: TypeError: Cannot read properties of null at app.js:142. कोड: [10 ओळी]. अपेक्षित: मॉडेल उघडेल. प्रत्यक्ष: क्लिकवर क्रॅश. मूळ कारण आणि किमान दुरुस्ती द्या."
        },
        "variables": [
          "input",
          "constraints",
          "format"
        ]
      },
      "mission": {
        "instructions": {
          "en": "Apply 'Debugging with Evidence' on a real task today and compare the output against your old prompt.",
          "hi": "आज किसी वास्तविक कार्य पर 'प्रमाण के साथ डीबगिंग' लागू करें और पुराने प्रॉम्प्ट से परिणाम की तुलना करें।",
          "mr": "आज एका खऱ्या कामावर 'पुराव्यासह डीबगिंग' वापरा आणि जुन्या प्रॉम्प्टशी निकालाची तुलना करा."
        },
        "timeLimitSeconds": 120,
        "selfCheck": [
          {
            "en": "Did you specify clear constraints?",
            "hi": "क्या आपने स्पष्ट शर्तें दीं?",
            "mr": "तुम्ही स्पष्ट अटी दिल्या का?"
          },
          {
            "en": "Did you verify the final output?",
            "hi": "क्या आपने अंतिम आउटपुट जांचा?",
            "mr": "तुम्ही अंतिम आउटपुट तपासले का?"
          }
        ],
        "artifactType": "text"
      },
      "challenges": [
        {
          "id": "w4-l3-a",
          "type": "assemble_blocks",
          "title": {
            "en": "Assemble: Debugging with Evidence",
            "hi": "क्रमबद्ध करें: प्रमाण के साथ डीबगिंग",
            "mr": "योग्य क्रम लावा: पुराव्यासह डीबगिंग"
          },
          "instructions": {
            "en": "Tap the blocks in logical order. Leave the trap block out.",
            "hi": "ब्लॉक्स को सही क्रम में टैप करें। गलत (ट्रैप) ब्लॉक छोड़ दें।",
            "mr": "ब्लॉक्स योग्य क्रमाने टॅप करा. चुकीचा (ट्रॅप) ब्लॉक सोडून द्या."
          },
          "blocks": [
            {
              "id": "b1",
              "label": {
                "en": "Paste exact error & line number",
                "hi": "सटीक त्रुटि और लाइन नंबर पेस्ट करें",
                "mr": "नेमकी त्रुटी आणि ओळ क्रमांक पेस्ट करा"
              }
            },
            {
              "id": "b2",
              "label": {
                "en": "Include 10–20 lines around the error",
                "hi": "त्रुटि के आसपास 10–20 पंक्तियाँ दें",
                "mr": "त्रुटीभोवतीच्या 10–20 ओळी द्या"
              }
            },
            {
              "id": "b3",
              "label": {
                "en": "State Expected vs Actual",
                "hi": "अपेक्षित बनाम वास्तविक लिखें",
                "mr": "अपेक्षित विरुद्ध प्रत्यक्ष लिहा"
              }
            },
            {
              "id": "trap",
              "label": {
                "en": "Ask AI to rewrite all 2,000 lines",
                "hi": "सभी 2,000 पंक्तियाँ दोबारा लिखवाएं",
                "mr": "सर्व 2,000 ओळी पुन्हा लिहायला सांगा"
              },
              "trapFeedback": {
                "en": "Trap: this weakens accuracy or introduces uncontrolled guessing.",
                "hi": "ट्रैप: यह सटीकता कम करता है या बिना नियंत्रण का अनुमान जोड़ता है।",
                "mr": "ट्रॅप: यामुळे अचूकता कमी होते किंवा चुकीचा अंदाज येतो."
              }
            }
          ],
          "acceptedOrders": [
            [
              "b1",
              "b2",
              "b3"
            ]
          ],
          "successFeedback": {
            "en": "Clean structure: clear scope, concrete instruction, and verifiable output.",
            "hi": "बेहतरीन संरचना: स्पष्ट दायरा, ठोस निर्देश और सत्यापन योग्य आउटपुट।",
            "mr": "उत्तम रचना: स्पष्ट मर्यादा, अचूक सूचना आणि पडताळता येणारे आउटपुट."
          },
          "retryFeedback": {
            "en": "Recheck the sequence: context/rule first, task next, output constraint & verification last. Exclude traps.",
            "hi": "क्रम फिर से जांचें: पहले संदर्भ/नियम, फिर कार्य, अंत में आउटपुट शर्त और जांच। ट्रैप छोड़ दें।",
            "mr": "क्रम पुन्हा तपासा: आधी संदर्भ/नियम, मग काम, शेवटी आउटपुट अट आणि पडताळणी. ट्रॅप सोडा."
          }
        },
        {
          "id": "w4-l3-f",
          "type": "spot_the_flaw",
          "title": {
            "en": "Spot the hidden flaw",
            "hi": "छिपी त्रुटि पहचानें",
            "mr": "लपलेला दोष ओळखा"
          },
          "instructions": {
            "en": "Tap the one risky line that breaks reliability or safety.",
            "hi": "उस एक जोखिम भरी पंक्ति पर टैप करें जो सटीकता या सुरक्षा तोड़ती है।",
            "mr": "अचूकता किंवा सुरक्षितता मोडणारी एक धोकादायक ओळ टॅप करा."
          },
          "lines": [
            {
              "id": "l1",
              "text": {
                "en": "Paste exact error & line number",
                "hi": "सटीक त्रुटि और लाइन नंबर पेस्ट करें",
                "mr": "नेमकी त्रुटी आणि ओळ क्रमांक पेस्ट करा"
              },
              "isFlaw": false,
              "feedback": {
                "en": "Solid context line.",
                "hi": "यह सही संदर्भ पंक्ति है।",
                "mr": "ही योग्य संदर्भ ओळ आहे."
              }
            },
            {
              "id": "l2",
              "text": {
                "en": "Hide the console error so AI has to figure it out itself.",
                "hi": "कंसोल त्रुटि छुपा लें ताकि AI खुद पता लगाए।",
                "mr": "कन्सोल त्रुटी लपवा जेणेकरून AI स्वतः शोधेल."
              },
              "isFlaw": true,
              "feedback": {
                "en": "Wrong: without logs, AI invents speculative edits.",
                "hi": "गलत: बिना लॉग के AI केवल काल्पनिक बदलाव करता है।",
                "mr": "चूक: लॉगशिवाय AI फक्त काल्पनिक बदल सुचवते."
              }
            },
            {
              "id": "l3",
              "text": {
                "en": "State Expected vs Actual",
                "hi": "अपेक्षित बनाम वास्तविक लिखें",
                "mr": "अपेक्षित विरुद्ध प्रत्यक्ष लिहा"
              },
              "isFlaw": false,
              "feedback": {
                "en": "Good output guardrail.",
                "hi": "अच्छा आउटपुट नियम।",
                "mr": "योग्य आउटपुट नियम."
              }
            }
          ],
          "successFeedback": {
            "en": "Right: concrete evidence points directly to the faulty line.",
            "hi": "सही: ठोस प्रमाण सीधे खराब पंक्ति तक पहुँचाता है।",
            "mr": "बरोबर: ठोस पुरावा थेट दोषपूर्ण ओळीकडे नेतो."
          }
        },
        {
          "id": "w4-l3-s",
          "type": "branching_sim",
          "title": {
            "en": "404 Route Debug",
            "hi": "404 रूट डीबग",
            "mr": "404 रूट डीबग"
          },
          "instructions": {
            "en": "Choose your next action and observe the simulated outcome.",
            "hi": "अपना अगला कदम चुनें और सिम्युलेटेड परिणाम देखें।",
            "mr": "पुढची कृती निवडा आणि सिम्युलेटेड परिणाम पहा."
          },
          "startNodeId": "n1",
          "nodes": [
            {
              "id": "n1",
              "situation": {
                "en": "GET /health returns 404 on your FastAPI backend.",
                "hi": "आपके FastAPI बैकएंड पर GET /health 404 दे रहा है।",
                "mr": "तुमच्या FastAPI बॅकएंडवर GET /health ला 404 येत आहे."
              },
              "choices": [
                {
                  "id": "c1",
                  "label": {
                    "en": "Check uvicorn log + grep for duplicate `app = FastAPI()` declarations",
                    "hi": "uvicorn लॉग देखें और डुप्लिकेट `app = FastAPI()` जांचें",
                    "mr": "uvicorn लॉग पहा आणि डुप्लिकेट `app = FastAPI()` तपासा"
                  },
                  "next": "e_ok",
                  "tokens": 0
                },
                {
                  "id": "c2",
                  "label": {
                    "en": "Reinstall Python from scratch",
                    "hi": "Python नए सिरे से इंस्टॉल करें",
                    "mr": "Python पुन्हा नवीन इन्स्टॉल करा"
                  },
                  "next": "e_fail",
                  "tokens": 0
                }
              ]
            }
          ],
          "endings": [
            {
              "id": "e_ok",
              "outcome": "success",
              "message": {
                "en": "Right: concrete evidence points directly to the faulty line.",
                "hi": "सही: ठोस प्रमाण सीधे खराब पंक्ति तक पहुँचाता है।",
                "mr": "बरोबर: ठोस पुरावा थेट दोषपूर्ण ओळीकडे नेतो."
              },
              "takeaway": {
                "en": "Exact stack traces eliminate guesswork and prevent unrelated code rewrites.",
                "hi": "सटीक स्टैक ट्रेस से अंदाज़ा खत्म होता है और केवल मूल कारण ठीक होता है।",
                "mr": "नेमक्या स्टॅक ट्रेसमुळे अंदाज टळतो आणि फक्त मूळ कारण दुरुस्त होते."
              }
            },
            {
              "id": "e_fail",
              "outcome": "wrong_answer",
              "message": {
                "en": "Wrong: without logs, AI invents speculative edits.",
                "hi": "गलत: बिना लॉग के AI केवल काल्पनिक बदलाव करता है।",
                "mr": "चूक: लॉगशिवाय AI फक्त काल्पनिक बदल सुचवते."
              },
              "takeaway": {
                "en": "Exact stack traces eliminate guesswork and prevent unrelated code rewrites.",
                "hi": "सटीक स्टैक ट्रेस से अंदाज़ा खत्म होता है और केवल मूल कारण ठीक होता है।",
                "mr": "नेमक्या स्टॅक ट्रेसमुळे अंदाज टळतो आणि फक्त मूळ कारण दुरुस्त होते."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "w4-l4",
      "world": 4,
      "order": 4,
      "lastVerified": "2026-12-17",
      "estimatedMinutes": 8,
      "title": {
        "en": "UI/UX Wireframing with AI",
        "hi": "AI के साथ UI/UX वायरफ्रेमिंग",
        "mr": "AI सह UI/UX वायरफ्रेमिंग"
      },
      "hook": {
        "en": "Jumping straight into colors without layout hierarchy makes mobile screens feel cramped. How do you wireframe mobile-first?",
        "hi": "लेआउट योजना के बिना सीधे रंग भरने से मोबाइल स्क्रीन तंग हो जाती है। मोबाइल-फर्स्ट वायरफ्रेम कैसे बनाएं?",
        "mr": "लेआउट आराखड्याशिवाय थेट रंग भरल्यास मोबाइल स्क्रीन गजबजते. मोबाइल-फर्स्ट वायरफ्रेम कसा बनवावा?"
      },
      "concept": {
        "en": "Wireframe information hierarchy for 360px width before styling.\n\n- Prioritize 1 primary action per screen\n- Use 2-column grids max on 360px phones\n- Keep tap targets >= 44px height",
        "hi": "स्टाइलिंग से पहले 360px चौड़ाई के लिए लेआउट क्रम तय करें।\n\n- हर स्क्रीन पर 1 मुख्य क्रिया रखें\n- 360px फ़ोन पर अधिकतम 2 कॉलम ग्रिड रखें\n- बटन की ऊँचाई >= 44px रखें",
        "mr": "स्टायलिंगआधी 360px रुंदीसाठी मांडणी ठरवा.\n\n- प्रत्येक स्क्रीनवर 1 मुख्य कृती ठेवा\n- 360px फोनवर कमाल 2 कॉलम ग्रिड वापरा\n- बटणाची उंची >= 44px ठेवा"
      },
      "comparison": {
        "bad": {
          "en": "Design a dashboard with 12 charts and 6 sidebars for mobile.",
          "hi": "मोबाइल के लिए 12 चार्ट और 6 साइडबार वाला डैशबोर्ड बनाओ।",
          "mr": "मोबाइलसाठी 12 चार्ट्स आणि 6 साइडबार्सचा डॅशबोर्ड बनवा."
        },
        "pro": {
          "en": "Wireframe a 360px mobile study dashboard: Top compact progress strip, 2x2 stat grid (min 12px padding), 1-line Quick Resume bar, and 4-tab bottom nav. Output as a clean ASCII layout + spacing spec.",
          "hi": "360px मोबाइल स्टडी डैशबोर्ड का वायरफ्रेम बनाएं: ऊपर कॉम्पैक्ट प्रोग्रेस स्ट्रिप, 2x2 स्टैट ग्रिड, 1-लाइन क्विक रेज़्यूमे बार और 4-टैब बॉटम नैव।",
          "mr": "360px मोबाइल स्टडी डॅशबोर्डचा वायरफ्रेम करा: वर कॉम्पॅक्ट प्रोग्रेस पट्टी, 2x2 स्टॅट ग्रिड, 1-ओळीचा क्विक रेझ्युमे बार आणि 4-टॅब बॉटम नॅव्ह."
        },
        "reasons": [
          {
            "technique": "mobile-first-wireframe",
            "why": {
              "en": "Constraining to 360px forces clean hierarchy and prevents text truncation.",
              "hi": "360px की सीमा रखने से लेआउट साफ़ रहता है और टेक्स्ट नहीं कटता।",
              "mr": "360px मर्यादा ठेवल्याने मांडणी स्वच्छ राहते आणि मजकूर कापला जात नाही."
            }
          }
        ]
      },
      "quiz": [
        {
          "id": "q1",
          "scenario": {
            "en": "Why avoid 4-column metric grids on a 360px mobile screen?",
            "hi": "360px मोबाइल स्क्रीन पर 4-कॉलम ग्रिड से क्यों बचना चाहिए?",
            "mr": "360px मोबाइल स्क्रीनवर 4-कॉलम ग्रिड का टाळावे?"
          },
          "options": [
            {
              "id": "a",
              "label": {
                "en": "Each column gets <75px width, causing cramped numbers and clipped labels",
                "hi": "हर कॉलम 75px से कम हो जाता है जिससे लेबल कटने लगते हैं",
                "mr": "प्रत्येक कॉलम 75px पेक्षा कमी होतो आणि अक्षरे कापली जातात"
              },
              "feedback": {
                "en": "Right: 2x2 grids preserve generous breathing room on narrow phones.",
                "hi": "सही: 2x2 ग्रिड छोटे फ़ोन पर भी स्पष्ट और आरामदायक दिखता है।",
                "mr": "बरोबर: 2x2 ग्रिड लहान फोनवरही सुटसुटीत दिसते."
              }
            },
            {
              "id": "b",
              "label": {
                "en": "Because CSS Grid only supports 2 columns",
                "hi": "क्योंकि CSS ग्रिड केवल 2 कॉलम सपोर्ट करता है",
                "mr": "कारण CSS ग्रिड फक्त 2 कॉलम सपोर्ट करते"
              },
              "feedback": {
                "en": "Wrong: CSS Grid supports any columns, but human readability breaks on 360px.",
                "hi": "गलत: CSS ग्रिड कितने भी कॉलम दे सकता है, पर 360px पर पठनीयता टूट जाती है।",
                "mr": "चूक: CSS ग्रिड कितीही कॉलम देते, पण 360px वर वाचनीयता बिघडते."
              }
            }
          ],
          "correctOptionId": "a"
        }
      ],
      "template": {
        "body": {
          "en": "Wireframe a 360px mobile study dashboard: Top compact progress strip, 2x2 stat grid (min 12px padding), 1-line Quick Resume bar, and 4-tab bottom nav. Output as a clean ASCII layout + spacing spec.",
          "hi": "360px मोबाइल स्टडी डैशबोर्ड का वायरफ्रेम बनाएं: ऊपर कॉम्पैक्ट प्रोग्रेस स्ट्रिप, 2x2 स्टैट ग्रिड, 1-लाइन क्विक रेज़्यूमे बार और 4-टैब बॉटम नैव।",
          "mr": "360px मोबाइल स्टडी डॅशबोर्डचा वायरफ्रेम करा: वर कॉम्पॅक्ट प्रोग्रेस पट्टी, 2x2 स्टॅट ग्रिड, 1-ओळीचा क्विक रेझ्युमे बार आणि 4-टॅब बॉटम नॅव्ह."
        },
        "variables": [
          "input",
          "constraints",
          "format"
        ]
      },
      "mission": {
        "instructions": {
          "en": "Apply 'UI/UX Wireframing with AI' on a real task today and compare the output against your old prompt.",
          "hi": "आज किसी वास्तविक कार्य पर 'AI के साथ UI/UX वायरफ्रेमिंग' लागू करें और पुराने प्रॉम्प्ट से परिणाम की तुलना करें।",
          "mr": "आज एका खऱ्या कामावर 'AI सह UI/UX वायरफ्रेमिंग' वापरा आणि जुन्या प्रॉम्प्टशी निकालाची तुलना करा."
        },
        "timeLimitSeconds": 120,
        "selfCheck": [
          {
            "en": "Did you specify clear constraints?",
            "hi": "क्या आपने स्पष्ट शर्तें दीं?",
            "mr": "तुम्ही स्पष्ट अटी दिल्या का?"
          },
          {
            "en": "Did you verify the final output?",
            "hi": "क्या आपने अंतिम आउटपुट जांचा?",
            "mr": "तुम्ही अंतिम आउटपुट तपासले का?"
          }
        ],
        "artifactType": "text"
      },
      "challenges": [
        {
          "id": "w4-l4-a",
          "type": "assemble_blocks",
          "title": {
            "en": "Assemble: UI/UX Wireframing with AI",
            "hi": "क्रमबद्ध करें: AI के साथ UI/UX वायरफ्रेमिंग",
            "mr": "योग्य क्रम लावा: AI सह UI/UX वायरफ्रेमिंग"
          },
          "instructions": {
            "en": "Tap the blocks in logical order. Leave the trap block out.",
            "hi": "ब्लॉक्स को सही क्रम में टैप करें। गलत (ट्रैप) ब्लॉक छोड़ दें।",
            "mr": "ब्लॉक्स योग्य क्रमाने टॅप करा. चुकीचा (ट्रॅप) ब्लॉक सोडून द्या."
          },
          "blocks": [
            {
              "id": "b1",
              "label": {
                "en": "Design for 360px width first",
                "hi": "पहले 360px चौड़ाई के लिए डिज़ाइन करें",
                "mr": "आधी 360px रुंदीसाठी डिझाइन करा"
              }
            },
            {
              "id": "b2",
              "label": {
                "en": "Use spacious 2x2 grid for cards",
                "hi": "कार्ड्स के लिए 2x2 ग्रिड रखें",
                "mr": "कार्ड्ससाठी 2x2 ग्रिड वापरा"
              }
            },
            {
              "id": "b3",
              "label": {
                "en": "Ensure >=44px tap targets",
                "hi": ">=44px टैप टारगेट रखें",
                "mr": ">=44px टॅप टार्गेट ठेवा"
              }
            },
            {
              "id": "trap",
              "label": {
                "en": "Squeeze 5 columns into 360px",
                "hi": "360px में 5 कॉलम ठूंस दें",
                "mr": "360px मध्ये 5 कॉलम कोंबा"
              },
              "trapFeedback": {
                "en": "Trap: this weakens accuracy or introduces uncontrolled guessing.",
                "hi": "ट्रैप: यह सटीकता कम करता है या बिना नियंत्रण का अनुमान जोड़ता है।",
                "mr": "ट्रॅप: यामुळे अचूकता कमी होते किंवा चुकीचा अंदाज येतो."
              }
            }
          ],
          "acceptedOrders": [
            [
              "b1",
              "b2",
              "b3"
            ]
          ],
          "successFeedback": {
            "en": "Clean structure: clear scope, concrete instruction, and verifiable output.",
            "hi": "बेहतरीन संरचना: स्पष्ट दायरा, ठोस निर्देश और सत्यापन योग्य आउटपुट।",
            "mr": "उत्तम रचना: स्पष्ट मर्यादा, अचूक सूचना आणि पडताळता येणारे आउटपुट."
          },
          "retryFeedback": {
            "en": "Recheck the sequence: context/rule first, task next, output constraint & verification last. Exclude traps.",
            "hi": "क्रम फिर से जांचें: पहले संदर्भ/नियम, फिर कार्य, अंत में आउटपुट शर्त और जांच। ट्रैप छोड़ दें।",
            "mr": "क्रम पुन्हा तपासा: आधी संदर्भ/नियम, मग काम, शेवटी आउटपुट अट आणि पडताळणी. ट्रॅप सोडा."
          }
        },
        {
          "id": "w4-l4-f",
          "type": "spot_the_flaw",
          "title": {
            "en": "Spot the hidden flaw",
            "hi": "छिपी त्रुटि पहचानें",
            "mr": "लपलेला दोष ओळखा"
          },
          "instructions": {
            "en": "Tap the one risky line that breaks reliability or safety.",
            "hi": "उस एक जोखिम भरी पंक्ति पर टैप करें जो सटीकता या सुरक्षा तोड़ती है।",
            "mr": "अचूकता किंवा सुरक्षितता मोडणारी एक धोकादायक ओळ टॅप करा."
          },
          "lines": [
            {
              "id": "l1",
              "text": {
                "en": "Design for 360px width first",
                "hi": "पहले 360px चौड़ाई के लिए डिज़ाइन करें",
                "mr": "आधी 360px रुंदीसाठी डिझाइन करा"
              },
              "isFlaw": false,
              "feedback": {
                "en": "Solid context line.",
                "hi": "यह सही संदर्भ पंक्ति है।",
                "mr": "ही योग्य संदर्भ ओळ आहे."
              }
            },
            {
              "id": "l2",
              "text": {
                "en": "Make all buttons 18px tall so more items fit on screen.",
                "hi": "अधिक आइटम फिट करने के लिए सभी बटन 18px ऊँचे रखें।",
                "mr": "जास्त गोष्टी बसवण्यासाठी सर्व बटणे 18px उंच ठेवा."
              },
              "isFlaw": true,
              "feedback": {
                "en": "Wrong: CSS Grid supports any columns, but human readability breaks on 360px.",
                "hi": "गलत: CSS ग्रिड कितने भी कॉलम दे सकता है, पर 360px पर पठनीयता टूट जाती है।",
                "mr": "चूक: CSS ग्रिड कितीही कॉलम देते, पण 360px वर वाचनीयता बिघडते."
              }
            },
            {
              "id": "l3",
              "text": {
                "en": "Ensure >=44px tap targets",
                "hi": ">=44px टैप टारगेट रखें",
                "mr": ">=44px टॅप टार्गेट ठेवा"
              },
              "isFlaw": false,
              "feedback": {
                "en": "Good output guardrail.",
                "hi": "अच्छा आउटपुट नियम।",
                "mr": "योग्य आउटपुट नियम."
              }
            }
          ],
          "successFeedback": {
            "en": "Right: 2x2 grids preserve generous breathing room on narrow phones.",
            "hi": "सही: 2x2 ग्रिड छोटे फ़ोन पर भी स्पष्ट और आरामदायक दिखता है।",
            "mr": "बरोबर: 2x2 ग्रिड लहान फोनवरही सुटसुटीत दिसते."
          }
        },
        {
          "id": "w4-l4-s",
          "type": "branching_sim",
          "title": {
            "en": "Mobile Dashboard Redesign",
            "hi": "मोबाइल डैशबोर्ड रीडिज़ाइन",
            "mr": "मोबाइल डॅशबोर्ड रीडिझाइन"
          },
          "instructions": {
            "en": "Choose your next action and observe the simulated outcome.",
            "hi": "अपना अगला कदम चुनें और सिम्युलेटेड परिणाम देखें।",
            "mr": "पुढची कृती निवडा आणि सिम्युलेटेड परिणाम पहा."
          },
          "startNodeId": "n1",
          "nodes": [
            {
              "id": "n1",
              "situation": {
                "en": "Users report text clipping on 360px phones in your 4-column stats bar.",
                "hi": "360px फ़ोन पर 4-कॉलम स्टैट्स बार में टेक्स्ट कट रहा है।",
                "mr": "360px फोनवर 4-कॉलम स्टॅट्स बारमध्ये मजकूर कापला जात आहे."
              },
              "choices": [
                {
                  "id": "c1",
                  "label": {
                    "en": "Switch to a 2x2 grid with clamp() font sizes and 12px padding",
                    "hi": "clamp() फॉन्ट और 12px पैडिंग के साथ 2x2 ग्रिड अपनाएं",
                    "mr": "clamp() फॉन्ट आणि 12px पॅडिंगसह 2x2 ग्रिड वापरा"
                  },
                  "next": "e_ok",
                  "tokens": 0
                },
                {
                  "id": "c2",
                  "label": {
                    "en": "Shrink font size to 6px",
                    "hi": "फॉन्ट साइज घटाकर 6px कर दें",
                    "mr": "फॉन्ट साइज कमी करून 6px करा"
                  },
                  "next": "e_fail",
                  "tokens": 0
                }
              ]
            }
          ],
          "endings": [
            {
              "id": "e_ok",
              "outcome": "success",
              "message": {
                "en": "Right: 2x2 grids preserve generous breathing room on narrow phones.",
                "hi": "सही: 2x2 ग्रिड छोटे फ़ोन पर भी स्पष्ट और आरामदायक दिखता है।",
                "mr": "बरोबर: 2x2 ग्रिड लहान फोनवरही सुटसुटीत दिसते."
              },
              "takeaway": {
                "en": "Constraining to 360px forces clean hierarchy and prevents text truncation.",
                "hi": "360px की सीमा रखने से लेआउट साफ़ रहता है और टेक्स्ट नहीं कटता।",
                "mr": "360px मर्यादा ठेवल्याने मांडणी स्वच्छ राहते आणि मजकूर कापला जात नाही."
              }
            },
            {
              "id": "e_fail",
              "outcome": "wrong_answer",
              "message": {
                "en": "Wrong: CSS Grid supports any columns, but human readability breaks on 360px.",
                "hi": "गलत: CSS ग्रिड कितने भी कॉलम दे सकता है, पर 360px पर पठनीयता टूट जाती है।",
                "mr": "चूक: CSS ग्रिड कितीही कॉलम देते, पण 360px वर वाचनीयता बिघडते."
              },
              "takeaway": {
                "en": "Constraining to 360px forces clean hierarchy and prevents text truncation.",
                "hi": "360px की सीमा रखने से लेआउट साफ़ रहता है और टेक्स्ट नहीं कटता।",
                "mr": "360px मर्यादा ठेवल्याने मांडणी स्वच्छ राहते आणि मजकूर कापला जात नाही."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "w4-l5",
      "world": 4,
      "order": 5,
      "lastVerified": "2026-12-17",
      "estimatedMinutes": 8,
      "title": {
        "en": "Exam Mastery System",
        "hi": "परीक्षा मास्टरी सिस्टम",
        "mr": "परीक्षा प्राविण्य प्रणाली"
      },
      "hook": {
        "en": "Passive re-reading makes students feel prepared while forgetting 70% in exams. How do you turn AI into an active recall coach?",
        "hi": "केवल दोबारा पढ़ने से छात्र परीक्षा में 70% भूल जाते हैं। AI को एक्टिव रिकॉल कोच कैसे बनाएं?",
        "mr": "फक्त पुन्हा वाचल्याने परीक्षेत 70% विसर पडतो. AI ला अ‍ॅक्टिव्ह रिकॉल कोच कसे बनवाल?"
      },
      "concept": {
        "en": "Build a 3-step Exam Loop: Extract Core Rules -> Generate Timed MCQs -> Log Mistakes for Spaced Revision.\n\n- Ground questions strictly in your textbook/syllabus\n- Request trap-analysis for every wrong option\n- Re-test missed topics after 2 days",
        "hi": "3-चरणीय परीक्षा लूप बनाएं: मुख्य नियम निकालें -> टाइम्ड MCQ बनाएं -> गलतियों की रिवीजन लॉग रखें।\n\n- प्रश्न केवल अपने सिलेबस पर आधारित रखें\n- हर गलत विकल्प का कारण समझें\n- चूके हुए विषय 2 दिन बाद फिर जांचें",
        "mr": "3-टप्प्यांचा परीक्षा लूप बनवा: मुख्य नियम काढा -> वेळेचे MCQ बनवा -> चुकांची रिव्हिजन नोंद ठेवा.\n\n- प्रश्न फक्त तुमच्या अभ्यासक्रमावर आधारित ठेवा\n- प्रत्येक चुकीच्या पर्यायाचे कारण समजून घ्या\n- चुकलेले विषय 2 दिवसांनी पुन्हा तपासा"
      },
      "comparison": {
        "bad": {
          "en": "Teach me everything about Marathi Grammar.",
          "hi": "मुझे मराठी व्याकरण के बारे में सब कुछ पढ़ाओ।",
          "mr": "मला मराठी व्याकरणाबद्दल सगळे शिकवा."
        },
        "pro": {
          "en": "Using only my pasted chapter notes on Samas, generate 5 Police Bharti style MCQs with 1 tricky distractor each. Hide answers until I reply, then explain any mistake I make.",
          "hi": "केवल मेरे पेस्ट किए समास नोट्स से 5 पुलिस भर्ती स्तर के MCQ बनाएं। मेरे उत्तर देने तक सही उत्तर छुपाएं, फिर मेरी गलती समझाएं।",
          "mr": "फक्त माझ्या समास नोट्सवरून 5 पोलीस भरती दर्जाचे MCQ बनवा. मी उत्तर देईपर्यंत उत्तरे लपवा आणि माझ्या चुका समजावून सांगा."
        },
        "reasons": [
          {
            "technique": "active-recall-coaching",
            "why": {
              "en": "Hiding answers until the student responds turns passive reading into durable memory.",
              "hi": "उत्तर देने तक समाधान छुपाने से निष्क्रिय पढ़ाई सक्रिय स्मृति में बदलती है।",
              "mr": "विद्यार्थ्याने उत्तर देईपर्यंत अचूक उत्तर लपवल्याने कायमस्वरूपी स्मरणशक्ती वाढते."
            }
          }
        ]
      },
      "quiz": [
        {
          "id": "q1",
          "scenario": {
            "en": "Why instruct AI to wait for your answer before revealing MCQ solutions?",
            "hi": "MCQ समाधान दिखाने से पहले AI को आपके उत्तर की प्रतीक्षा क्यों करनी चाहिए?",
            "mr": "MCQ ची उत्तरे दाखवण्याआधी AI ने तुमच्या उत्तराची वाट का पहावी?"
          },
          "options": [
            {
              "id": "a",
              "label": {
                "en": "Forces genuine active recall instead of passive recognition",
                "hi": "निष्क्रिय पढ़ने की बजाय वास्तविक सक्रिय स्मरण (Active Recall) कराता है",
                "mr": "फक्त वाचण्याऐवजी खऱ्या अ‍ॅक्टिव्ह रिकॉलचा सराव होतो"
              },
              "feedback": {
                "en": "Right: retrieval practice builds exam-day speed and retention.",
                "hi": "सही: सक्रिय अभ्यास से परीक्षा में गति और स्मृति दोनों बढ़ती हैं।",
                "mr": "बरोबर: सक्रिय सरावामुळे परीक्षेत वेग व स्मरणशक्ती दोन्ही वाढतात."
              }
            },
            {
              "id": "b",
              "label": {
                "en": "Saves internet bandwidth",
                "hi": "इंटरनेट डेटा बचाता है",
                "mr": "इंटरनेट डेटा वाचतो"
              },
              "feedback": {
                "en": "Wrong: the goal is cognitive retention, not bandwidth.",
                "hi": "गलत: इसका उद्देश्य मस्तिष्क की स्मृति बढ़ाना है, डेटा बचाना नहीं।",
                "mr": "चूक: याचा उद्देश स्मरणशक्ती वाढवणे आहे, डेटा वाचवणे नाही."
              }
            }
          ],
          "correctOptionId": "a"
        }
      ],
      "template": {
        "body": {
          "en": "Using only my pasted chapter notes on Samas, generate 5 Police Bharti style MCQs with 1 tricky distractor each. Hide answers until I reply, then explain any mistake I make.",
          "hi": "केवल मेरे पेस्ट किए समास नोट्स से 5 पुलिस भर्ती स्तर के MCQ बनाएं। मेरे उत्तर देने तक सही उत्तर छुपाएं, फिर मेरी गलती समझाएं।",
          "mr": "फक्त माझ्या समास नोट्सवरून 5 पोलीस भरती दर्जाचे MCQ बनवा. मी उत्तर देईपर्यंत उत्तरे लपवा आणि माझ्या चुका समजावून सांगा."
        },
        "variables": [
          "input",
          "constraints",
          "format"
        ]
      },
      "mission": {
        "instructions": {
          "en": "Apply 'Exam Mastery System' on a real task today and compare the output against your old prompt.",
          "hi": "आज किसी वास्तविक कार्य पर 'परीक्षा मास्टरी सिस्टम' लागू करें और पुराने प्रॉम्प्ट से परिणाम की तुलना करें।",
          "mr": "आज एका खऱ्या कामावर 'परीक्षा प्राविण्य प्रणाली' वापरा आणि जुन्या प्रॉम्प्टशी निकालाची तुलना करा."
        },
        "timeLimitSeconds": 120,
        "selfCheck": [
          {
            "en": "Did you specify clear constraints?",
            "hi": "क्या आपने स्पष्ट शर्तें दीं?",
            "mr": "तुम्ही स्पष्ट अटी दिल्या का?"
          },
          {
            "en": "Did you verify the final output?",
            "hi": "क्या आपने अंतिम आउटपुट जांचा?",
            "mr": "तुम्ही अंतिम आउटपुट तपासले का?"
          }
        ],
        "artifactType": "text"
      },
      "challenges": [
        {
          "id": "w4-l5-a",
          "type": "assemble_blocks",
          "title": {
            "en": "Assemble: Exam Mastery System",
            "hi": "क्रमबद्ध करें: परीक्षा मास्टरी सिस्टम",
            "mr": "योग्य क्रम लावा: परीक्षा प्राविण्य प्रणाली"
          },
          "instructions": {
            "en": "Tap the blocks in logical order. Leave the trap block out.",
            "hi": "ब्लॉक्स को सही क्रम में टैप करें। गलत (ट्रैप) ब्लॉक छोड़ दें।",
            "mr": "ब्लॉक्स योग्य क्रमाने टॅप करा. चुकीचा (ट्रॅप) ब्लॉक सोडून द्या."
          },
          "blocks": [
            {
              "id": "b1",
              "label": {
                "en": "Paste verified chapter notes",
                "hi": "सत्यापित अध्याय नोट्स पेस्ट करें",
                "mr": "तपासलेल्या धड्याच्या नोट्स पेस्ट करा"
              }
            },
            {
              "id": "b2",
              "label": {
                "en": "Ask for 5 exam-style MCQs",
                "hi": "5 परीक्षा-स्तरीय MCQ मांगें",
                "mr": "5 परीक्षा दर्जाचे MCQ मागा"
              }
            },
            {
              "id": "b3",
              "label": {
                "en": "Hide answers until user replies",
                "hi": "उत्तर देने तक समाधान छुपाएं",
                "mr": "उत्तर देईपर्यंत उत्तरे लपवा"
              }
            },
            {
              "id": "trap",
              "label": {
                "en": "Ask AI to dump answers right next to questions",
                "hi": "प्रश्नों के ठीक बगल में उत्तर लिखवाएं",
                "mr": "प्रश्नांच्या शेजारीच लगेच उत्तरे लिहून घ्या"
              },
              "trapFeedback": {
                "en": "Trap: this weakens accuracy or introduces uncontrolled guessing.",
                "hi": "ट्रैप: यह सटीकता कम करता है या बिना नियंत्रण का अनुमान जोड़ता है।",
                "mr": "ट्रॅप: यामुळे अचूकता कमी होते किंवा चुकीचा अंदाज येतो."
              }
            }
          ],
          "acceptedOrders": [
            [
              "b1",
              "b2",
              "b3"
            ]
          ],
          "successFeedback": {
            "en": "Clean structure: clear scope, concrete instruction, and verifiable output.",
            "hi": "बेहतरीन संरचना: स्पष्ट दायरा, ठोस निर्देश और सत्यापन योग्य आउटपुट।",
            "mr": "उत्तम रचना: स्पष्ट मर्यादा, अचूक सूचना आणि पडताळता येणारे आउटपुट."
          },
          "retryFeedback": {
            "en": "Recheck the sequence: context/rule first, task next, output constraint & verification last. Exclude traps.",
            "hi": "क्रम फिर से जांचें: पहले संदर्भ/नियम, फिर कार्य, अंत में आउटपुट शर्त और जांच। ट्रैप छोड़ दें।",
            "mr": "क्रम पुन्हा तपासा: आधी संदर्भ/नियम, मग काम, शेवटी आउटपुट अट आणि पडताळणी. ट्रॅप सोडा."
          }
        },
        {
          "id": "w4-l5-f",
          "type": "spot_the_flaw",
          "title": {
            "en": "Spot the hidden flaw",
            "hi": "छिपी त्रुटि पहचानें",
            "mr": "लपलेला दोष ओळखा"
          },
          "instructions": {
            "en": "Tap the one risky line that breaks reliability or safety.",
            "hi": "उस एक जोखिम भरी पंक्ति पर टैप करें जो सटीकता या सुरक्षा तोड़ती है।",
            "mr": "अचूकता किंवा सुरक्षितता मोडणारी एक धोकादायक ओळ टॅप करा."
          },
          "lines": [
            {
              "id": "l1",
              "text": {
                "en": "Paste verified chapter notes",
                "hi": "सत्यापित अध्याय नोट्स पेस्ट करें",
                "mr": "तपासलेल्या धड्याच्या नोट्स पेस्ट करा"
              },
              "isFlaw": false,
              "feedback": {
                "en": "Solid context line.",
                "hi": "यह सही संदर्भ पंक्ति है।",
                "mr": "ही योग्य संदर्भ ओळ आहे."
              }
            },
            {
              "id": "l2",
              "text": {
                "en": "Show the correct answer in bold immediately below each question.",
                "hi": "हर प्रश्न के ठीक नीचे सही उत्तर बोल्ड में दिखा दें।",
                "mr": "प्रत्येक प्रश्नाखाली लगेच बरोबर उत्तर बोल्डमध्ये दाखवा."
              },
              "isFlaw": true,
              "feedback": {
                "en": "Wrong: the goal is cognitive retention, not bandwidth.",
                "hi": "गलत: इसका उद्देश्य मस्तिष्क की स्मृति बढ़ाना है, डेटा बचाना नहीं।",
                "mr": "चूक: याचा उद्देश स्मरणशक्ती वाढवणे आहे, डेटा वाचवणे नाही."
              }
            },
            {
              "id": "l3",
              "text": {
                "en": "Hide answers until user replies",
                "hi": "उत्तर देने तक समाधान छुपाएं",
                "mr": "उत्तर देईपर्यंत उत्तरे लपवा"
              },
              "isFlaw": false,
              "feedback": {
                "en": "Good output guardrail.",
                "hi": "अच्छा आउटपुट नियम।",
                "mr": "योग्य आउटपुट नियम."
              }
            }
          ],
          "successFeedback": {
            "en": "Right: retrieval practice builds exam-day speed and retention.",
            "hi": "सही: सक्रिय अभ्यास से परीक्षा में गति और स्मृति दोनों बढ़ती हैं।",
            "mr": "बरोबर: सक्रिय सरावामुळे परीक्षेत वेग व स्मरणशक्ती दोन्ही वाढतात."
          }
        },
        {
          "id": "w4-l5-s",
          "type": "branching_sim",
          "title": {
            "en": "Mistake Log Loop",
            "hi": "गलती रिवीजन लूप",
            "mr": "चूक रिव्हिजन लूप"
          },
          "instructions": {
            "en": "Choose your next action and observe the simulated outcome.",
            "hi": "अपना अगला कदम चुनें और सिम्युलेटेड परिणाम देखें।",
            "mr": "पुढची कृती निवडा आणि सिम्युलेटेड परिणाम पहा."
          },
          "startNodeId": "n1",
          "nodes": [
            {
              "id": "n1",
              "situation": {
                "en": "You got 3 out of 10 questions wrong in a mock test.",
                "hi": "मॉक टेस्ट में आपके 10 में से 3 प्रश्न गलत हुए।",
                "mr": "मॉक टेस्टमध्ये तुमचे 10 पैकी 3 प्रश्न चुकले."
              },
              "choices": [
                {
                  "id": "c1",
                  "label": {
                    "en": "Feed those 3 mistakes to AI and generate 3 fresh practice variants",
                    "hi": "वे 3 गलतियाँ AI को देकर 3 नए अभ्यास प्रश्न बनाएं",
                    "mr": "त्या 3 चुका AI ला देऊन 3 नवीन सराव प्रश्न तयार करा"
                  },
                  "next": "e_ok",
                  "tokens": 0
                },
                {
                  "id": "c2",
                  "label": {
                    "en": "Ignore the mistakes and move on",
                    "hi": "गलतियाँ नज़रअंदाज़ करके आगे बढ़ें",
                    "mr": "चुकांकडे दुर्लक्ष करून पुढे जा"
                  },
                  "next": "e_fail",
                  "tokens": 0
                }
              ]
            }
          ],
          "endings": [
            {
              "id": "e_ok",
              "outcome": "success",
              "message": {
                "en": "Right: retrieval practice builds exam-day speed and retention.",
                "hi": "सही: सक्रिय अभ्यास से परीक्षा में गति और स्मृति दोनों बढ़ती हैं।",
                "mr": "बरोबर: सक्रिय सरावामुळे परीक्षेत वेग व स्मरणशक्ती दोन्ही वाढतात."
              },
              "takeaway": {
                "en": "Hiding answers until the student responds turns passive reading into durable memory.",
                "hi": "उत्तर देने तक समाधान छुपाने से निष्क्रिय पढ़ाई सक्रिय स्मृति में बदलती है।",
                "mr": "विद्यार्थ्याने उत्तर देईपर्यंत अचूक उत्तर लपवल्याने कायमस्वरूपी स्मरणशक्ती वाढते."
              }
            },
            {
              "id": "e_fail",
              "outcome": "wrong_answer",
              "message": {
                "en": "Wrong: the goal is cognitive retention, not bandwidth.",
                "hi": "गलत: इसका उद्देश्य मस्तिष्क की स्मृति बढ़ाना है, डेटा बचाना नहीं।",
                "mr": "चूक: याचा उद्देश स्मरणशक्ती वाढवणे आहे, डेटा वाचवणे नाही."
              },
              "takeaway": {
                "en": "Hiding answers until the student responds turns passive reading into durable memory.",
                "hi": "उत्तर देने तक समाधान छुपाने से निष्क्रिय पढ़ाई सक्रिय स्मृति में बदलती है।",
                "mr": "विद्यार्थ्याने उत्तर देईपर्यंत अचूक उत्तर लपवल्याने कायमस्वरूपी स्मरणशक्ती वाढते."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "w4-l6",
      "world": 4,
      "order": 6,
      "lastVerified": "2026-12-17",
      "estimatedMinutes": 8,
      "title": {
        "en": "Freelance & Business Assets (Boss: The Broken Build)",
        "hi": "फ्रीलांस और बिज़नेस एसेट्स (बॉस: टूटा हुआ बिल्ड)",
        "mr": "फ्रीलान्स आणि व्यवसाय साधने (बॉस: तुटलेला बिल्ड)"
      },
      "hook": {
        "en": "Boss Challenge: A client site breaks 1 hour before launch after an AI edit. How do you recover cleanly and deliver reliable assets?",
        "hi": "बॉस चुनौती: लॉन्च से 1 घंटे पहले AI बदलाव के बाद क्लाइंट साइट टूट गई। सुरक्षित रिकवरी कैसे करें?",
        "mr": "बॉस आव्हान: लाँचच्या 1 तास आधी AI बदलामुळे क्लायंटची साइट बंद पडली. सुरक्षितपणे कसे सावराल?"
      },
      "concept": {
        "en": "Production shipping requires discipline:\n\n- Keep clean versioned backups / git commits\n- Run syntax checks (`node --check`, `py_compile`) before every deploy\n- Verify live endpoints (`200 OK`) before handing off to clients",
        "hi": "प्रोडक्शन डिलीवरी के लिए अनुशासन ज़रूरी है:\n\n- साफ़ गिट कमिट्स / बैकअप रखें\n- हर डिप्लॉय से पहले सिंटैक्स जांच (`node --check`) चलाएं\n- क्लाइंट को सौंपने से पहले लाइव एंडपॉइंट (`200 OK`) जांचें",
        "mr": "प्रोडक्शन डिलिव्हरीसाठी शिस्त आवश्यक आहे:\n\n- स्वच्छ गिट कमिट्स / बॅकअप ठेवा\n- प्रत्येक डिप्लॉयआधी सिंटॅक्स तपासणी (`node --check`) चालवा\n- क्लायंटला देण्याआधी लाइव्ह एंडपॉइंट (`200 OK`) तपासा"
      },
      "comparison": {
        "bad": {
          "en": "Edit live files rapidly without testing until the client complains.",
          "hi": "बिना जांच के लाइव फाइलें बदलते रहें जब तक क्लाइंट शिकायत न करे।",
          "mr": "क्लायंट तक्रार करेपर्यंत न तपासता लाइव्ह फाइल्स बदलत रहा."
        },
        "pro": {
          "en": "Run `node --check` & `py_compile`, inspect the exact failing line from logs, apply the minimal targeted fix, and verify `200 OK` on `/` and `/health`.",
          "hi": "`node --check` और `py_compile` चलाएं, लॉग से सटीक खराब पंक्ति देखें, न्यूनतम सुधार लागू करें और `/` व `/health` पर `200 OK` सत्यापित करें।",
          "mr": "`node --check` आणि `py_compile` चालवा, लॉगमधून नेमकी चूक पहा, किमान दुरुस्ती करा आणि `/` व `/health` वर `200 OK` तपासा."
        },
        "reasons": [
          {
            "technique": "pre-ship-verification",
            "why": {
              "en": "Automated syntax and endpoint checks catch catastrophic typos before users ever see them.",
              "hi": "ऑटोमेटेड सिंटैक्स और एंडपॉइंट जांच गंभीर गलतियों को लॉन्च से पहले पकड़ लेती हैं।",
              "mr": "स्वयंचलित सिंटॅक्स आणि एंडपॉइंट तपासणी गंभीर चुका लाँचआधीच पकडते."
            }
          }
        ]
      },
      "quiz": [
        {
          "id": "q1",
          "scenario": {
            "en": "What is the first step when an AI edit breaks a live build?",
            "hi": "AI बदलाव से बिल्ड टूटने पर पहला कदम क्या होना चाहिए?",
            "mr": "AI बदलामुळे बिल्ड तुटल्यास पहिली पायरी कोणती?"
          },
          "options": [
            {
              "id": "a",
              "label": {
                "en": "Read the exact compiler/console error and inspect the recent diff",
                "hi": "सटीक कंपाइलर/कंसोल त्रुटि पढ़ें और हालिया बदलाव (diff) जांचें",
                "mr": "नेमकी कंपायलर/कन्सोल त्रुटी वाचा आणि अलीकडील बदल (diff) तपासा"
              },
              "feedback": {
                "en": "Right: diff + exact error isolates the breakage in seconds.",
                "hi": "सही: diff और सटीक त्रुटि से मूल कारण सेकंडों में मिल जाता है।",
                "mr": "बरोबर: diff आणि नेमक्या त्रुटीमुळे मूळ कारण काही सेकंदांत सापडते."
              }
            },
            {
              "id": "b",
              "label": {
                "en": "Ask AI to randomly rewrite 5 unrelated files",
                "hi": "AI से 5 अन्य फाइलें रैंडमली बदलवाएं",
                "mr": "AI कडून इतर 5 फाइल्स अंदाजे बदलून घ्या"
              },
              "feedback": {
                "en": "Wrong: random rewrites multiply the blast radius.",
                "hi": "गलत: रैंडम बदलाव से नई समस्याएं बढ़ जाती हैं।",
                "mr": "चूक: अंदाजे बदलांमुळे नवीन समस्या वाढतात."
              }
            }
          ],
          "correctOptionId": "a"
        }
      ],
      "template": {
        "body": {
          "en": "Run `node --check` & `py_compile`, inspect the exact failing line from logs, apply the minimal targeted fix, and verify `200 OK` on `/` and `/health`.",
          "hi": "`node --check` और `py_compile` चलाएं, लॉग से सटीक खराब पंक्ति देखें, न्यूनतम सुधार लागू करें और `/` व `/health` पर `200 OK` सत्यापित करें।",
          "mr": "`node --check` आणि `py_compile` चालवा, लॉगमधून नेमकी चूक पहा, किमान दुरुस्ती करा आणि `/` व `/health` वर `200 OK` तपासा."
        },
        "variables": [
          "input",
          "constraints",
          "format"
        ]
      },
      "mission": {
        "instructions": {
          "en": "Apply 'Freelance & Business Assets (Boss: The Broken Build)' on a real task today and compare the output against your old prompt.",
          "hi": "आज किसी वास्तविक कार्य पर 'फ्रीलांस और बिज़नेस एसेट्स (बॉस: टूटा हुआ बिल्ड)' लागू करें और पुराने प्रॉम्प्ट से परिणाम की तुलना करें।",
          "mr": "आज एका खऱ्या कामावर 'फ्रीलान्स आणि व्यवसाय साधने (बॉस: तुटलेला बिल्ड)' वापरा आणि जुन्या प्रॉम्प्टशी निकालाची तुलना करा."
        },
        "timeLimitSeconds": 120,
        "selfCheck": [
          {
            "en": "Did you specify clear constraints?",
            "hi": "क्या आपने स्पष्ट शर्तें दीं?",
            "mr": "तुम्ही स्पष्ट अटी दिल्या का?"
          },
          {
            "en": "Did you verify the final output?",
            "hi": "क्या आपने अंतिम आउटपुट जांचा?",
            "mr": "तुम्ही अंतिम आउटपुट तपासले का?"
          }
        ],
        "artifactType": "text"
      },
      "challenges": [
        {
          "id": "w4-l6-a",
          "type": "assemble_blocks",
          "title": {
            "en": "Assemble: Freelance & Business Assets (Boss: The Broken Build)",
            "hi": "क्रमबद्ध करें: फ्रीलांस और बिज़नेस एसेट्स (बॉस: टूटा हुआ बिल्ड)",
            "mr": "योग्य क्रम लावा: फ्रीलान्स आणि व्यवसाय साधने (बॉस: तुटलेला बिल्ड)"
          },
          "instructions": {
            "en": "Tap the blocks in logical order. Leave the trap block out.",
            "hi": "ब्लॉक्स को सही क्रम में टैप करें। गलत (ट्रैप) ब्लॉक छोड़ दें।",
            "mr": "ब्लॉक्स योग्य क्रमाने टॅप करा. चुकीचा (ट्रॅप) ब्लॉक सोडून द्या."
          },
          "blocks": [
            {
              "id": "b1",
              "label": {
                "en": "Run syntax check & read exact error",
                "hi": "सिंटैक्स जांच चलाएं और सटीक त्रुटि पढ़ें",
                "mr": "सिंटॅक्स तपासणी करून नेमकी त्रुटी वाचा"
              }
            },
            {
              "id": "b2",
              "label": {
                "en": "Inspect recent git diff",
                "hi": "हालिया गिट diff जांचें",
                "mr": "अलीकडील गिट diff तपासा"
              }
            },
            {
              "id": "b3",
              "label": {
                "en": "Apply minimal fix & verify 200 OK",
                "hi": "न्यूनतम सुधार करें और 200 OK सत्यापित करें",
                "mr": "किमान दुरुस्ती करा आणि 200 OK तपासा"
              }
            },
            {
              "id": "trap",
              "label": {
                "en": "Deploy broken code hoping it self-heals",
                "hi": "टूटा कोड डिप्लॉय कर दें",
                "mr": "तुटलेला कोड तसाच डिप्लॉय करा"
              },
              "trapFeedback": {
                "en": "Trap: this weakens accuracy or introduces uncontrolled guessing.",
                "hi": "ट्रैप: यह सटीकता कम करता है या बिना नियंत्रण का अनुमान जोड़ता है।",
                "mr": "ट्रॅप: यामुळे अचूकता कमी होते किंवा चुकीचा अंदाज येतो."
              }
            }
          ],
          "acceptedOrders": [
            [
              "b1",
              "b2",
              "b3"
            ]
          ],
          "successFeedback": {
            "en": "Clean structure: clear scope, concrete instruction, and verifiable output.",
            "hi": "बेहतरीन संरचना: स्पष्ट दायरा, ठोस निर्देश और सत्यापन योग्य आउटपुट।",
            "mr": "उत्तम रचना: स्पष्ट मर्यादा, अचूक सूचना आणि पडताळता येणारे आउटपुट."
          },
          "retryFeedback": {
            "en": "Recheck the sequence: context/rule first, task next, output constraint & verification last. Exclude traps.",
            "hi": "क्रम फिर से जांचें: पहले संदर्भ/नियम, फिर कार्य, अंत में आउटपुट शर्त और जांच। ट्रैप छोड़ दें।",
            "mr": "क्रम पुन्हा तपासा: आधी संदर्भ/नियम, मग काम, शेवटी आउटपुट अट आणि पडताळणी. ट्रॅप सोडा."
          }
        },
        {
          "id": "w4-l6-f",
          "type": "spot_the_flaw",
          "title": {
            "en": "Spot the hidden flaw",
            "hi": "छिपी त्रुटि पहचानें",
            "mr": "लपलेला दोष ओळखा"
          },
          "instructions": {
            "en": "Tap the one risky line that breaks reliability or safety.",
            "hi": "उस एक जोखिम भरी पंक्ति पर टैप करें जो सटीकता या सुरक्षा तोड़ती है।",
            "mr": "अचूकता किंवा सुरक्षितता मोडणारी एक धोकादायक ओळ टॅप करा."
          },
          "lines": [
            {
              "id": "l1",
              "text": {
                "en": "Run syntax check & read exact error",
                "hi": "सिंटैक्स जांच चलाएं और सटीक त्रुटि पढ़ें",
                "mr": "सिंटॅक्स तपासणी करून नेमकी त्रुटी वाचा"
              },
              "isFlaw": false,
              "feedback": {
                "en": "Solid context line.",
                "hi": "यह सही संदर्भ पंक्ति है।",
                "mr": "ही योग्य संदर्भ ओळ आहे."
              }
            },
            {
              "id": "l2",
              "text": {
                "en": "Skip `node --check` because the AI said 'everything is fixed'.",
                "hi": "चूँकि AI ने 'सब ठीक है' कहा, इसलिए `node --check` छोड़ दें।",
                "mr": "AI ने 'सगळे ठीक आहे' म्हटले म्हणून `node --check` सोडून द्या."
              },
              "isFlaw": true,
              "feedback": {
                "en": "Wrong: random rewrites multiply the blast radius.",
                "hi": "गलत: रैंडम बदलाव से नई समस्याएं बढ़ जाती हैं।",
                "mr": "चूक: अंदाजे बदलांमुळे नवीन समस्या वाढतात."
              }
            },
            {
              "id": "l3",
              "text": {
                "en": "Apply minimal fix & verify 200 OK",
                "hi": "न्यूनतम सुधार करें और 200 OK सत्यापित करें",
                "mr": "किमान दुरुस्ती करा आणि 200 OK तपासा"
              },
              "isFlaw": false,
              "feedback": {
                "en": "Good output guardrail.",
                "hi": "अच्छा आउटपुट नियम।",
                "mr": "योग्य आउटपुट नियम."
              }
            }
          ],
          "successFeedback": {
            "en": "Right: diff + exact error isolates the breakage in seconds.",
            "hi": "सही: diff और सटीक त्रुटि से मूल कारण सेकंडों में मिल जाता है।",
            "mr": "बरोबर: diff आणि नेमक्या त्रुटीमुळे मूळ कारण काही सेकंदांत सापडते."
          }
        },
        {
          "id": "w4-l6-s",
          "type": "branching_sim",
          "title": {
            "en": "Boss: The Broken Build",
            "hi": "बॉस: टूटा हुआ बिल्ड",
            "mr": "बॉस: तुटलेला बिल्ड"
          },
          "instructions": {
            "en": "Choose your next action and observe the simulated outcome.",
            "hi": "अपना अगला कदम चुनें और सिम्युलेटेड परिणाम देखें।",
            "mr": "पुढची कृती निवडा आणि सिम्युलेटेड परिणाम पहा."
          },
          "startNodeId": "n1",
          "nodes": [
            {
              "id": "n1",
              "situation": {
                "en": "Your backend returns 404 on `/` right before a client demo.",
                "hi": "क्लाइंट डेमो से ठीक पहले आपके बैकएंड पर `/` 404 दे रहा है।",
                "mr": "क्लायंट डेमोआधीच तुमच्या बॅकएंडवर `/` ला 404 येत आहे."
              },
              "choices": [
                {
                  "id": "c1",
                  "label": {
                    "en": "Check for duplicate `app = FastAPI()` or shadowed route, fix cleanly, verify `GET / -> 200`",
                    "hi": "डुप्लिकेट `app = FastAPI()` जांचें, ठीक करें और `GET / -> 200` सत्यापित करें",
                    "mr": "डुप्लिकेट `app = FastAPI()` तपासा, दुरुस्त करा आणि `GET / -> 200` तपासा"
                  },
                  "next": "e_ok",
                  "tokens": 0
                },
                {
                  "id": "c2",
                  "label": {
                    "en": "Tell the client to refresh 10 times",
                    "hi": "क्लाइंट से 10 बार रिफ्रेश करने को कहें",
                    "mr": "क्लायंटला 10 वेळा रिफ्रेश करायला सांगा"
                  },
                  "next": "e_fail",
                  "tokens": 0
                }
              ]
            }
          ],
          "endings": [
            {
              "id": "e_ok",
              "outcome": "success",
              "message": {
                "en": "Right: diff + exact error isolates the breakage in seconds.",
                "hi": "सही: diff और सटीक त्रुटि से मूल कारण सेकंडों में मिल जाता है।",
                "mr": "बरोबर: diff आणि नेमक्या त्रुटीमुळे मूळ कारण काही सेकंदांत सापडते."
              },
              "takeaway": {
                "en": "Automated syntax and endpoint checks catch catastrophic typos before users ever see them.",
                "hi": "ऑटोमेटेड सिंटैक्स और एंडपॉइंट जांच गंभीर गलतियों को लॉन्च से पहले पकड़ लेती हैं।",
                "mr": "स्वयंचलित सिंटॅक्स आणि एंडपॉइंट तपासणी गंभीर चुका लाँचआधीच पकडते."
              }
            },
            {
              "id": "e_fail",
              "outcome": "wrong_answer",
              "message": {
                "en": "Wrong: random rewrites multiply the blast radius.",
                "hi": "गलत: रैंडम बदलाव से नई समस्याएं बढ़ जाती हैं।",
                "mr": "चूक: अंदाजे बदलांमुळे नवीन समस्या वाढतात."
              },
              "takeaway": {
                "en": "Automated syntax and endpoint checks catch catastrophic typos before users ever see them.",
                "hi": "ऑटोमेटेड सिंटैक्स और एंडपॉइंट जांच गंभीर गलतियों को लॉन्च से पहले पकड़ लेती हैं।",
                "mr": "स्वयंचलित सिंटॅक्स आणि एंडपॉइंट तपासणी गंभीर चुका लाँचआधीच पकडते."
              }
            }
          ]
        }
      ]
    }
  ]
};

  if (typeof window !== 'undefined') {
    window.AI_LAB_WORLDS = window.AI_LAB_WORLDS || {};
    window.AI_LAB_WORLDS[4] = WORLD_4_V2;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = WORLD_4_V2;
  }
})();
