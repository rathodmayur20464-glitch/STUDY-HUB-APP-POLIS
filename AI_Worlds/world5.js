/* ============================================================================
   Study Hub — AI Learning World 5 (Trilingual EN | HI | MR · schemaVersion 2.0)
   100% Compatible with ai-lab.js · Zero Supabase · Zero Emojis · jsDelivr Ready
   ============================================================================ */
(function () {
  'use strict';
  const WORLD_5_V2 = {
  "schemaVersion": "2.0",
  "world": {
    "id": 5,
    "title": {
      "en": "Workflows, APIs & No-Code Automation",
      "hi": "वर्कफ़्लो, API और नो-कोड ऑटोमेशन",
      "mr": "वर्कफ्लो, API आणि नो-कोड ऑटोमेशन"
    },
    "outcome": {
      "en": "Build structured automations with JSON schemas, webhooks, retries and human approval.",
      "hi": "JSON स्कीमा, वेबहुक, रीट्राई और मानव अनुमोदन के साथ ऑटोमेशन बनाएं।",
      "mr": "JSON स्कीमा, वेबहुक, रीट्राय आणि मानवी मंजुरीसह ऑटोमेशन तयार करा."
    }
  },
  "lessons": [
    {
      "id": "w5-l1",
      "world": 5,
      "order": 1,
      "lastVerified": "2026-12-17",
      "estimatedMinutes": 8,
      "title": {
        "en": "Tool-Chaining",
        "hi": "टूल-चेनिंग",
        "mr": "टूल-चेनिंग"
      },
      "hook": {
        "en": "Why does chaining 3 small single-purpose AI steps outperform 1 giant do-everything prompt?",
        "hi": "एक बड़े प्रॉम्प्ट की तुलना में 3 छोटे चरणों की चेन अधिक सटीक क्यों होती है?",
        "mr": "एका मोठ्या प्रॉम्प्टपेक्षा 3 लहान टप्प्यांची साखळी जास्त अचूक का असते?"
      },
      "concept": {
        "en": "Tool-chaining splits complex pipelines into focused stages: Extract -> Transform -> Validate.\n\n- Each stage has 1 clear contract\n- Failures are easy to inspect per step\n- Outputs pass cleanly to the next node",
        "hi": "टूल-चेनिंग जटिल कार्य को स्पष्ट चरणों में बांटती है: Extract -> Transform -> Validate।\n\n- हर चरण का 1 स्पष्ट कार्य होता है\n- त्रुटि किस चरण में है यह तुरंत दिखता है\n- आउटपुट अगले नोड में साफ़ जाता है",
        "mr": "टूल-चेनिंग गुंतागुंतीचे काम स्पष्ट टप्प्यांत विभागते: Extract -> Transform -> Validate.\n\n- प्रत्येक टप्प्याचे 1 स्पष्ट काम असते\n- चूक कोणत्या टप्प्यात झाली हे लगेच कळते\n- आउटपुट पुढच्या टप्प्यात स्वच्छ जाते"
      },
      "comparison": {
        "bad": {
          "en": "Read invoice, convert currency, check budget, and send email in 1 step.",
          "hi": "1 ही चरण में इनवॉइस पढ़ो, मुद्रा बदलो, बजट जांचो और ईमेल भेजो।",
          "mr": "एकाच टप्प्यात इनव्हॉइस वाचा, चलन बदला, बजेट तपासा आणि ईमेल पाठवा."
        },
        "pro": {
          "en": "Step 1: Extract invoice fields to JSON. Step 2: Validate totals in code. Step 3: Draft email only if total <= budget.",
          "hi": "चरण 1: इनवॉइस से JSON निकालें। चरण 2: कोड में योग सत्यापित करें। चरण 3: बजट के भीतर होने पर ही ईमेल ड्राफ्ट करें।",
          "mr": "टप्पा 1: इनव्हॉइसमधून JSON काढा. टप्पा 2: कोडमध्ये बेरीज तपासा. टप्पा 3: बजेटमध्ये असल्यासच ईमेल मसुदा बनवा."
        },
        "reasons": [
          {
            "technique": "stage-chaining",
            "why": {
              "en": "Focused stages prevent context overload and let deterministic code verify math.",
              "hi": "केंद्रित चरण संदर्भ का बोझ कम करते हैं और कोड से सटीक गणना सत्यापित करते हैं।",
              "mr": "स्वतंत्र टप्पे संदर्भाचा ताण कमी करतात आणि कोडद्वारे अचूक बेरीज तपासतात."
            }
          }
        ]
      },
      "quiz": [
        {
          "id": "q1",
          "scenario": {
            "en": "Why put a deterministic code check between two LLM steps?",
            "hi": "दो LLM चरणों के बीच कोड जांच क्यों रखनी चाहिए?",
            "mr": "दोन LLM टप्प्यांमध्ये कोड तपासणी का ठेवावी?"
          },
          "options": [
            {
              "id": "a",
              "label": {
                "en": "Code enforces exact math, schema keys, and budget caps with 100% reliability",
                "hi": "कोड सटीक गणित, स्कीमा और बजट सीमा 100% विश्वसनीयता से जांचता है",
                "mr": "कोड अचूक गणित, स्कीमा आणि बजेट मर्यादा 100% खात्रीने तपासतो"
              },
              "feedback": {
                "en": "Right: LLMs handle language; code handles exact math and schema rules.",
                "hi": "सही: LLM भाषा संभालता है और कोड सटीक गणित व नियम।",
                "mr": "बरोबर: LLM भाषा हाताळते आणि कोड अचूक गणित व नियम."
              }
            },
            {
              "id": "b",
              "label": {
                "en": "To slow down the pipeline",
                "hi": "पाइपलाइन धीमी करने के लिए",
                "mr": "पाइपलाइन हळू करण्यासाठी"
              },
              "feedback": {
                "en": "Wrong: deterministic checks make pipelines faster to debug and far safer.",
                "hi": "गलत: कोड जांच पाइपलाइन को कहीं अधिक सुरक्षित बनाती है।",
                "mr": "चूक: कोड तपासणीमुळे पाइपलाइन अधिक सुरक्षित होते."
              }
            }
          ],
          "correctOptionId": "a"
        }
      ],
      "template": {
        "body": {
          "en": "Step 1: Extract invoice fields to JSON. Step 2: Validate totals in code. Step 3: Draft email only if total <= budget.",
          "hi": "चरण 1: इनवॉइस से JSON निकालें। चरण 2: कोड में योग सत्यापित करें। चरण 3: बजट के भीतर होने पर ही ईमेल ड्राफ्ट करें।",
          "mr": "टप्पा 1: इनव्हॉइसमधून JSON काढा. टप्पा 2: कोडमध्ये बेरीज तपासा. टप्पा 3: बजेटमध्ये असल्यासच ईमेल मसुदा बनवा."
        },
        "variables": [
          "input",
          "constraints",
          "format"
        ]
      },
      "mission": {
        "instructions": {
          "en": "Apply 'Tool-Chaining' on a real task today and compare the output against your old prompt.",
          "hi": "आज किसी वास्तविक कार्य पर 'टूल-चेनिंग' लागू करें और पुराने प्रॉम्प्ट से परिणाम की तुलना करें।",
          "mr": "आज एका खऱ्या कामावर 'टूल-चेनिंग' वापरा आणि जुन्या प्रॉम्प्टशी निकालाची तुलना करा."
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
          "id": "w5-l1-a",
          "type": "assemble_blocks",
          "title": {
            "en": "Assemble: Tool-Chaining",
            "hi": "क्रमबद्ध करें: टूल-चेनिंग",
            "mr": "योग्य क्रम लावा: टूल-चेनिंग"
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
                "en": "Stage 1: Extract raw fields",
                "hi": "चरण 1: कच्चे तथ्य निकालें",
                "mr": "टप्पा 1: मूळ माहिती काढा"
              }
            },
            {
              "id": "b2",
              "label": {
                "en": "Stage 2: Validate numbers in code",
                "hi": "चरण 2: कोड में संख्याएं जांचें",
                "mr": "टप्पा 2: कोडमध्ये आकडे तपासा"
              }
            },
            {
              "id": "b3",
              "label": {
                "en": "Stage 3: Format final output",
                "hi": "चरण 3: अंतिम आउटपुट बनाएं",
                "mr": "टप्पा 3: अंतिम आउटपुट बनवा"
              }
            },
            {
              "id": "trap",
              "label": {
                "en": "Do extraction, math & email blindly in 1 step",
                "hi": "सब कुछ बिना जांचे 1 चरण में कर दें",
                "mr": "सगळे न तपासता 1 टप्प्यात करा"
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
          "id": "w5-l1-f",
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
                "en": "Stage 1: Extract raw fields",
                "hi": "चरण 1: कच्चे तथ्य निकालें",
                "mr": "टप्पा 1: मूळ माहिती काढा"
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
                "en": "Let the LLM send bank transfers without any validation step.",
                "hi": "बिना किसी सत्यापन के LLM को सीधे बैंक ट्रांसफर करने दें।",
                "mr": "कोणत्याही तपासणीशिवाय LLM ला थेट बँक ट्रान्सफर करू द्या."
              },
              "isFlaw": true,
              "feedback": {
                "en": "Wrong: deterministic checks make pipelines faster to debug and far safer.",
                "hi": "गलत: कोड जांच पाइपलाइन को कहीं अधिक सुरक्षित बनाती है।",
                "mr": "चूक: कोड तपासणीमुळे पाइपलाइन अधिक सुरक्षित होते."
              }
            },
            {
              "id": "l3",
              "text": {
                "en": "Stage 3: Format final output",
                "hi": "चरण 3: अंतिम आउटपुट बनाएं",
                "mr": "टप्पा 3: अंतिम आउटपुट बनवा"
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
            "en": "Right: LLMs handle language; code handles exact math and schema rules.",
            "hi": "सही: LLM भाषा संभालता है और कोड सटीक गणित व नियम।",
            "mr": "बरोबर: LLM भाषा हाताळते आणि कोड अचूक गणित व नियम."
          }
        },
        {
          "id": "w5-l1-s",
          "type": "branching_sim",
          "title": {
            "en": "Pipeline Design",
            "hi": "पाइपलाइन डिज़ाइन",
            "mr": "पाइपलाइन डिझाइन"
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
                "en": "You need to parse 100 student forms and flag missing roll numbers.",
                "hi": "आपको 100 छात्र फॉर्म पार्स करके छूटे रोल नंबर चिह्नित करने हैं।",
                "mr": "तुम्हाला 100 विद्यार्थी फॉर्म तपासून राहिलेले रोल नंबर ओळखायचे आहेत."
              },
              "choices": [
                {
                  "id": "c1",
                  "label": {
                    "en": "Chain: Extract JSON -> Validate required `roll_no` -> Flag missing",
                    "hi": "चेन बनाएं: JSON निकालें -> `roll_no` जांचें -> छूटे चिह्नित करें",
                    "mr": "साखळी करा: JSON काढा -> `roll_no` तपासा -> राहिलेले नोंदवा"
                  },
                  "next": "e_ok",
                  "tokens": 0
                },
                {
                  "id": "c2",
                  "label": {
                    "en": "Paste all 100 forms into one giant chat prompt",
                    "hi": "सभी 100 फॉर्म एक ही चैट प्रॉम्प्ट में पेस्ट कर दें",
                    "mr": "सर्व 100 फॉर्म एकाच चॅट प्रॉम्प्टमध्ये पेस्ट करा"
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
                "en": "Right: LLMs handle language; code handles exact math and schema rules.",
                "hi": "सही: LLM भाषा संभालता है और कोड सटीक गणित व नियम।",
                "mr": "बरोबर: LLM भाषा हाताळते आणि कोड अचूक गणित व नियम."
              },
              "takeaway": {
                "en": "Focused stages prevent context overload and let deterministic code verify math.",
                "hi": "केंद्रित चरण संदर्भ का बोझ कम करते हैं और कोड से सटीक गणना सत्यापित करते हैं।",
                "mr": "स्वतंत्र टप्पे संदर्भाचा ताण कमी करतात आणि कोडद्वारे अचूक बेरीज तपासतात."
              }
            },
            {
              "id": "e_fail",
              "outcome": "wrong_answer",
              "message": {
                "en": "Wrong: deterministic checks make pipelines faster to debug and far safer.",
                "hi": "गलत: कोड जांच पाइपलाइन को कहीं अधिक सुरक्षित बनाती है।",
                "mr": "चूक: कोड तपासणीमुळे पाइपलाइन अधिक सुरक्षित होते."
              },
              "takeaway": {
                "en": "Focused stages prevent context overload and let deterministic code verify math.",
                "hi": "केंद्रित चरण संदर्भ का बोझ कम करते हैं और कोड से सटीक गणना सत्यापित करते हैं।",
                "mr": "स्वतंत्र टप्पे संदर्भाचा ताण कमी करतात आणि कोडद्वारे अचूक बेरीज तपासतात."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "w5-l2",
      "world": 5,
      "order": 2,
      "lastVerified": "2026-12-17",
      "estimatedMinutes": 8,
      "title": {
        "en": "JSON & Structured Outputs",
        "hi": "JSON और संरचित आउटपुट",
        "mr": "JSON आणि संरचित आउटपुट"
      },
      "hook": {
        "en": "Downstream apps crash if AI replies 'Sure! Here is your JSON: ...'. How do you guarantee strict machine-readable JSON?",
        "hi": "यदि AI 'ज़रूर! यह रहा JSON:' लिख दे तो ऑटोमेशन क्रैश हो जाता है। सख्त JSON आउटपुट कैसे पाएं?",
        "mr": "AI ने 'नक्कीच! हा घ्या JSON:' असे लिहिल्यास ऑटोमेशन क्रॅश होते. अचूक JSON आउटपुट कसे मिळवाल?"
      },
      "concept": {
        "en": "Structured outputs enforce an exact JSON schema.\n\n- Define exact key names and types\n- Require valid JSON only (no markdown prose)\n- Parse inside `try/catch` with schema validation",
        "hi": "संरचित आउटपुट सटीक JSON स्कीमा लागू करता है।\n\n- सटीक कुंजी नाम और डेटा प्रकार तय करें\n- केवल वैध JSON मांगें (अतिरिक्त टेक्स्ट नहीं)\n- `try/catch` के अंदर पार्स व वैलिडेट करें",
        "mr": "संरचित आउटपुट अचूक JSON स्कीमा लागू करते.\n\n- नेमकी की नावे आणि डेटा प्रकार ठरवा\n- फक्त वैध JSON मागा (अतिरिक्त मजकूर नको)\n- `try/catch` मध्ये पार्स व व्हॅलिडेट करा"
      },
      "comparison": {
        "bad": {
          "en": "Give me the student details nicely.",
          "hi": "छात्र का विवरण अच्छे से दो।",
          "mr": "विद्यार्थ्याचा तपशील छान द्या."
        },
        "pro": {
          "en": "Return ONLY valid JSON matching: {\"name\": string, \"score\": number, \"passed\": boolean}. No markdown fences, no commentary.",
          "hi": "केवल वैध JSON लौटाएं: {\"name\": string, \"score\": number, \"passed\": boolean}। कोई अतिरिक्त टिप्पणी नहीं।",
          "mr": "फक्त वैध JSON द्या: {\"name\": string, \"score\": number, \"passed\": boolean}. कोणताही अतिरिक्त मजकूर नको."
        },
        "reasons": [
          {
            "technique": "strict-json-schema",
            "why": {
              "en": "Strict JSON contracts let code consume AI output reliably without fragile regex hacks.",
              "hi": "सख्त JSON से कोड बिना टूटे AI आउटपुट को सीधे उपयोग कर सकता है।",
              "mr": "काटेकोर JSON मुळे कोड न तुटता AI आउटपुट थेट वापरू शकतो."
            }
          }
        ]
      },
      "quiz": [
        {
          "id": "q1",
          "scenario": {
            "en": "What happens if your parser receives extra prose before `{`?",
            "hi": "`{` से पहले अतिरिक्त टेक्स्ट आने पर `JSON.parse()` का क्या होता है?",
            "mr": "`{` च्या आधी अतिरिक्त मजकूर आल्यास `JSON.parse()` चे काय होते?"
          },
          "options": [
            {
              "id": "a",
              "label": {
                "en": "JSON.parse throws a SyntaxError unless handled or prevented by schema mode",
                "hi": "JSON.parse SyntaxError देता है जब तक स्कीमा मोड या सफाई न हो",
                "mr": "स्कीमा मोड किंवा स्वच्छता नसल्यास JSON.parse SyntaxError देते"
              },
              "feedback": {
                "en": "Right: enforce JSON-only schema and always validate with try/catch.",
                "hi": "सही: केवल JSON स्कीमा और try/catch अनिवार्य हैं।",
                "mr": "बरोबर: फक्त JSON स्कीमा आणि try/catch आवश्यक आहेत."
              }
            },
            {
              "id": "b",
              "label": {
                "en": "It automatically fixes itself",
                "hi": "यह अपने आप ठीक हो जाता है",
                "mr": "ते आपोआप दुरुस्त होते"
              },
              "feedback": {
                "en": "Wrong: `JSON.parse` is strict and fails on conversational preambles.",
                "hi": "गलत: `JSON.parse` अतिरिक्त शब्दों पर तुरंत फेल हो जाता है।",
                "mr": "चूक: `JSON.parse` अतिरिक्त शब्दांवर लगेच फेल होते."
              }
            }
          ],
          "correctOptionId": "a"
        }
      ],
      "template": {
        "body": {
          "en": "Return ONLY valid JSON matching: {\"name\": string, \"score\": number, \"passed\": boolean}. No markdown fences, no commentary.",
          "hi": "केवल वैध JSON लौटाएं: {\"name\": string, \"score\": number, \"passed\": boolean}। कोई अतिरिक्त टिप्पणी नहीं।",
          "mr": "फक्त वैध JSON द्या: {\"name\": string, \"score\": number, \"passed\": boolean}. कोणताही अतिरिक्त मजकूर नको."
        },
        "variables": [
          "input",
          "constraints",
          "format"
        ]
      },
      "mission": {
        "instructions": {
          "en": "Apply 'JSON & Structured Outputs' on a real task today and compare the output against your old prompt.",
          "hi": "आज किसी वास्तविक कार्य पर 'JSON और संरचित आउटपुट' लागू करें और पुराने प्रॉम्प्ट से परिणाम की तुलना करें।",
          "mr": "आज एका खऱ्या कामावर 'JSON आणि संरचित आउटपुट' वापरा आणि जुन्या प्रॉम्प्टशी निकालाची तुलना करा."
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
          "id": "w5-l2-a",
          "type": "assemble_blocks",
          "title": {
            "en": "Assemble: JSON & Structured Outputs",
            "hi": "क्रमबद्ध करें: JSON और संरचित आउटपुट",
            "mr": "योग्य क्रम लावा: JSON आणि संरचित आउटपुट"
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
                "en": "Declare exact JSON keys & types",
                "hi": "सटीक JSON कुंजियाँ व प्रकार तय करें",
                "mr": "नेमक्या JSON की व प्रकार ठरवा"
              }
            },
            {
              "id": "b2",
              "label": {
                "en": "Forbid conversational preambles",
                "hi": "अतिरिक्त बातचीत मना करें",
                "mr": "अतिरिक्त मजकूर मनाई करा"
              }
            },
            {
              "id": "b3",
              "label": {
                "en": "Validate parsed keys in try/catch",
                "hi": "try/catch में कुंजियाँ वैलिडेट करें",
                "mr": "try/catch मध्ये की तपासा"
              }
            },
            {
              "id": "trap",
              "label": {
                "en": "Allow arbitrary key renaming per run",
                "hi": "हर बार अलग कुंजी नाम की अनुमति दें",
                "mr": "प्रत्येक वेळी वेगळ्या की नावांना परवानगी द्या"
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
          "id": "w5-l2-f",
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
                "en": "Declare exact JSON keys & types",
                "hi": "सटीक JSON कुंजियाँ व प्रकार तय करें",
                "mr": "नेमक्या JSON की व प्रकार ठरवा"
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
                "en": "Let the model invent new JSON key names whenever it wants.",
                "hi": "मॉडल को जब मन करे नए JSON की-नाम बनाने दें।",
                "mr": "मॉडेलला वाटेल तेव्हा नवीन JSON की-नावे बनवू द्या."
              },
              "isFlaw": true,
              "feedback": {
                "en": "Wrong: `JSON.parse` is strict and fails on conversational preambles.",
                "hi": "गलत: `JSON.parse` अतिरिक्त शब्दों पर तुरंत फेल हो जाता है।",
                "mr": "चूक: `JSON.parse` अतिरिक्त शब्दांवर लगेच फेल होते."
              }
            },
            {
              "id": "l3",
              "text": {
                "en": "Validate parsed keys in try/catch",
                "hi": "try/catch में कुंजियाँ वैलिडेट करें",
                "mr": "try/catch मध्ये की तपासा"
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
            "en": "Right: enforce JSON-only schema and always validate with try/catch.",
            "hi": "सही: केवल JSON स्कीमा और try/catch अनिवार्य हैं।",
            "mr": "बरोबर: फक्त JSON स्कीमा आणि try/catch आवश्यक आहेत."
          }
        },
        {
          "id": "w5-l2-s",
          "type": "branching_sim",
          "title": {
            "en": "Schema Validation",
            "hi": "स्कीमा वैलिडेशन",
            "mr": "स्कीमा तपासणी"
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
                "en": "Your automation expects `total_marks` as a number, not a string.",
                "hi": "आपका ऑटोमेशन `total_marks` को संख्या के रूप में चाहता है।",
                "mr": "तुमच्या ऑटोमेशनला `total_marks` ही संख्या हवी आहे."
              },
              "choices": [
                {
                  "id": "c1",
                  "label": {
                    "en": "Enforce schema type `number` + verify `typeof data.total_marks === 'number'`",
                    "hi": "स्कीमा में `number` तय करें + कोड में टाइप जांचें",
                    "mr": "स्कीमामध्ये `number` ठरवा + कोडमध्ये टाइप तपासा"
                  },
                  "next": "e_ok",
                  "tokens": 0
                },
                {
                  "id": "c2",
                  "label": {
                    "en": "Hope the model never writes 'forty-five'",
                    "hi": "उम्मीद करें कि मॉडल कभी शब्दों में न लिखे",
                    "mr": "मॉडेल कधीही शब्दांत लिहिणार नाही अशी आशा ठेवा"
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
                "en": "Right: enforce JSON-only schema and always validate with try/catch.",
                "hi": "सही: केवल JSON स्कीमा और try/catch अनिवार्य हैं।",
                "mr": "बरोबर: फक्त JSON स्कीमा आणि try/catch आवश्यक आहेत."
              },
              "takeaway": {
                "en": "Strict JSON contracts let code consume AI output reliably without fragile regex hacks.",
                "hi": "सख्त JSON से कोड बिना टूटे AI आउटपुट को सीधे उपयोग कर सकता है।",
                "mr": "काटेकोर JSON मुळे कोड न तुटता AI आउटपुट थेट वापरू शकतो."
              }
            },
            {
              "id": "e_fail",
              "outcome": "wrong_answer",
              "message": {
                "en": "Wrong: `JSON.parse` is strict and fails on conversational preambles.",
                "hi": "गलत: `JSON.parse` अतिरिक्त शब्दों पर तुरंत फेल हो जाता है।",
                "mr": "चूक: `JSON.parse` अतिरिक्त शब्दांवर लगेच फेल होते."
              },
              "takeaway": {
                "en": "Strict JSON contracts let code consume AI output reliably without fragile regex hacks.",
                "hi": "सख्त JSON से कोड बिना टूटे AI आउटपुट को सीधे उपयोग कर सकता है।",
                "mr": "काटेकोर JSON मुळे कोड न तुटता AI आउटपुट थेट वापरू शकतो."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "w5-l3",
      "world": 5,
      "order": 3,
      "lastVerified": "2026-12-17",
      "estimatedMinutes": 8,
      "title": {
        "en": "APIs in Plain Language",
        "hi": "सरल भाषा में API",
        "mr": "सोप्या भाषेत API"
      },
      "hook": {
        "en": "APIs sound intimidating until you see them as a restaurant menu: Request (URL + Method + Headers + Body) -> Response (Status + JSON).",
        "hi": "API कठिन लगता है, पर यह रेस्टोरेंट मेन्यू जैसा है: Request (URL + Method + Headers + Body) -> Response (Status + JSON)।",
        "mr": "API अवघड वाटते, पण ते हॉटेलच्या मेन्यूसारखे आहे: Request (URL + Method + Headers + Body) -> Response (Status + JSON)."
      },
      "concept": {
        "en": "Every REST API call has 4 parts:\n\n- Method: GET (read) vs POST (create/send)\n- Headers: Content-Type & Auth tokens (kept on backend)\n- Status codes: 200 OK, 401 Unauthorized, 429 Rate Limit, 500 Server Error\n- Timeouts & retries protect your app from hanging",
        "hi": "हर REST API कॉल के 4 हिस्से होते हैं:\n\n- Method: GET (पढ़ना) बनाम POST (भेजना)\n- Headers: Content-Type और Auth टोकन (बैकएंड पर सुरक्षित)\n- Status: 200 OK, 401 अनधिकृत, 429 रेट लिमिट, 500 त्रुटि\n- टाइमआउट और रीट्राई ऐप को हैंग होने से बचाते हैं",
        "mr": "प्रत्येक REST API कॉलचे 4 भाग असतात:\n\n- Method: GET (वाचणे) विरुद्ध POST (पाठवणे)\n- Headers: Content-Type आणि Auth टोकन (बॅकएंडवर सुरक्षित)\n- Status: 200 OK, 401 अनधिकृत, 429 रेट लिमिट, 500 त्रुटी\n- टाइमआउट आणि रीट्राय ॲपला हँग होण्यापासून वाचवतात"
      },
      "comparison": {
        "bad": {
          "en": "Put your secret API key directly in browser JavaScript.",
          "hi": "अपनी सीक्रेट API की सीधे ब्राउज़र JavaScript में रख दें।",
          "mr": "तुमची सीक्रेट API की थेट ब्राउझर JavaScript मध्ये ठेवा."
        },
        "pro": {
          "en": "Call external APIs from a secure server or use public read-only CDN URLs (like jsDelivr) for static content, always setting an 8s timeout and checking `res.ok`.",
          "hi": "सीक्रेट API कॉल सुरक्षित सर्वर से करें या स्टैटिक डेटा के लिए पब्लिक jsDelivr CDN उपयोग करें, हमेशा 8s टाइमआउट और `res.ok` जांचें।",
          "mr": "सीक्रेट API कॉल सुरक्षित सर्व्हरवरून करा किंवा स्टॅटिक डेटासाठी पब्लिक jsDelivr CDN वापरा, नेहमी 8s टाइमआउट आणि `res.ok` तपासा."
        },
        "reasons": [
          {
            "technique": "safe-api-calls",
            "why": {
              "en": "Checking `res.ok`, handling 429/500, and keeping secrets off the client prevents outages and leaks.",
              "hi": "`res.ok` जांचने और सीक्रेट की सुरक्षित रखने से ऐप क्रैश और डेटा लीक रुकते हैं।",
              "mr": "`res.ok` तपासल्याने आणि सीक्रेट की सुरक्षित ठेवल्याने क्रॅश व डेटा लीक टळतात."
            }
          }
        ]
      },
      "quiz": [
        {
          "id": "q1",
          "scenario": {
            "en": "What does HTTP status `429` mean?",
            "hi": "HTTP स्टेटस `429` का क्या अर्थ है?",
            "mr": "HTTP स्टेटस `429` चा अर्थ काय?"
          },
          "options": [
            {
              "id": "a",
              "label": {
                "en": "Too Many Requests — back off and retry cleanly after a delay",
                "hi": "बहुत अधिक अनुरोध — थोड़ी प्रतीक्षा के बाद रीट्राई करें",
                "mr": "खूप जास्त विनंत्या — थोड्या वेळाने पुन्हा प्रयत्न करा"
              },
              "feedback": {
                "en": "Right: 429 signals rate limiting; exponential backoff prevents bans.",
                "hi": "सही: 429 रेट लिमिट दर्शाता है; बैकऑफ से ब्लॉक होने से बचते हैं।",
                "mr": "बरोबर: 429 रेट लिमिट दर्शवते; थोड्या वेळाने रीट्राय करणे सुरक्षित असते."
              }
            },
            {
              "id": "b",
              "label": {
                "en": "Request succeeded completely",
                "hi": "अनुरोध पूरी तरह सफल रहा",
                "mr": "विनंती पूर्णपणे यशस्वी झाली"
              },
              "feedback": {
                "en": "Wrong: 200 is success; 429 means you exceeded rate limits.",
                "hi": "गलत: 200 सफलता है; 429 रेट लिमिट पार होने का संकेत है।",
                "mr": "चूक: 200 म्हणजे यश; 429 म्हणजे रेट लिमिट ओलांडली आहे."
              }
            }
          ],
          "correctOptionId": "a"
        }
      ],
      "template": {
        "body": {
          "en": "Call external APIs from a secure server or use public read-only CDN URLs (like jsDelivr) for static content, always setting an 8s timeout and checking `res.ok`.",
          "hi": "सीक्रेट API कॉल सुरक्षित सर्वर से करें या स्टैटिक डेटा के लिए पब्लिक jsDelivr CDN उपयोग करें, हमेशा 8s टाइमआउट और `res.ok` जांचें।",
          "mr": "सीक्रेट API कॉल सुरक्षित सर्व्हरवरून करा किंवा स्टॅटिक डेटासाठी पब्लिक jsDelivr CDN वापरा, नेहमी 8s टाइमआउट आणि `res.ok` तपासा."
        },
        "variables": [
          "input",
          "constraints",
          "format"
        ]
      },
      "mission": {
        "instructions": {
          "en": "Apply 'APIs in Plain Language' on a real task today and compare the output against your old prompt.",
          "hi": "आज किसी वास्तविक कार्य पर 'सरल भाषा में API' लागू करें और पुराने प्रॉम्प्ट से परिणाम की तुलना करें।",
          "mr": "आज एका खऱ्या कामावर 'सोप्या भाषेत API' वापरा आणि जुन्या प्रॉम्प्टशी निकालाची तुलना करा."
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
          "id": "w5-l3-a",
          "type": "assemble_blocks",
          "title": {
            "en": "Assemble: APIs in Plain Language",
            "hi": "क्रमबद्ध करें: सरल भाषा में API",
            "mr": "योग्य क्रम लावा: सोप्या भाषेत API"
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
                "en": "Check HTTP status (`res.ok`)",
                "hi": "HTTP स्टेटस (`res.ok`) जांचें",
                "mr": "HTTP स्टेटस (`res.ok`) तपासा"
              }
            },
            {
              "id": "b2",
              "label": {
                "en": "Add request timeout (e.g. 8s)",
                "hi": "टाइमआउट जोड़ें (जैसे 8s)",
                "mr": "टाइमआउट जोडा (उदा. 8s)"
              }
            },
            {
              "id": "b3",
              "label": {
                "en": "Keep secret keys off client JS",
                "hi": "सीक्रेट की क्लाइंट JS से बाहर रखें",
                "mr": "सीक्रेट की क्लायंट JS बाहेर ठेवा"
              }
            },
            {
              "id": "trap",
              "label": {
                "en": "Retry in an infinite tight loop on 429",
                "hi": "429 पर बिना रुके अनंत लूप में रीट्राई करें",
                "mr": "429 वर न थांबता अनंत लूपमध्ये रीट्राय करा"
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
          "id": "w5-l3-f",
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
                "en": "Check HTTP status (`res.ok`)",
                "hi": "HTTP स्टेटस (`res.ok`) जांचें",
                "mr": "HTTP स्टेटस (`res.ok`) तपासा"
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
                "en": "Ignore `res.ok` and blindly parse HTML 500 error pages as JSON.",
                "hi": "`res.ok` नज़रअंदाज़ करें और 500 HTML पेज को JSON मानकर पार्स करें।",
                "mr": "`res.ok` कडे दुर्लक्ष करून 500 HTML पेज JSON म्हणून पार्स करा."
              },
              "isFlaw": true,
              "feedback": {
                "en": "Wrong: 200 is success; 429 means you exceeded rate limits.",
                "hi": "गलत: 200 सफलता है; 429 रेट लिमिट पार होने का संकेत है।",
                "mr": "चूक: 200 म्हणजे यश; 429 म्हणजे रेट लिमिट ओलांडली आहे."
              }
            },
            {
              "id": "l3",
              "text": {
                "en": "Keep secret keys off client JS",
                "hi": "सीक्रेट की क्लाइंट JS से बाहर रखें",
                "mr": "सीक्रेट की क्लायंट JS बाहेर ठेवा"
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
            "en": "Right: 429 signals rate limiting; exponential backoff prevents bans.",
            "hi": "सही: 429 रेट लिमिट दर्शाता है; बैकऑफ से ब्लॉक होने से बचते हैं।",
            "mr": "बरोबर: 429 रेट लिमिट दर्शवते; थोड्या वेळाने रीट्राय करणे सुरक्षित असते."
          }
        },
        {
          "id": "w5-l3-s",
          "type": "branching_sim",
          "title": {
            "en": "API Resilience",
            "hi": "API विश्वसनीयता",
            "mr": "API स्थिरता"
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
                "en": "A CDN JSON fetch times out on a slow 3G connection.",
                "hi": "धीमे 3G नेटवर्क पर CDN JSON फेच टाइमआउट हो गया।",
                "mr": "धीम्या 3G नेटवर्कवर CDN JSON फेच टाइमआउट झाले."
              },
              "choices": [
                {
                  "id": "c1",
                  "label": {
                    "en": "Fallback to cached `localStorage` copy + show clean Retry button",
                    "hi": "`localStorage` कैश दिखाएं + साफ़ Retry बटन दें",
                    "mr": "`localStorage` कॅश दाखवा + स्वच्छ Retry बटण द्या"
                  },
                  "next": "e_ok",
                  "tokens": 0
                },
                {
                  "id": "c2",
                  "label": {
                    "en": "Show a blank white screen forever",
                    "hi": "हमेशा के लिए खाली सफ़ेद स्क्रीन दिखाएं",
                    "mr": "कायमची रिकामी पांढरी स्क्रीन दाखवा"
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
                "en": "Right: 429 signals rate limiting; exponential backoff prevents bans.",
                "hi": "सही: 429 रेट लिमिट दर्शाता है; बैकऑफ से ब्लॉक होने से बचते हैं।",
                "mr": "बरोबर: 429 रेट लिमिट दर्शवते; थोड्या वेळाने रीट्राय करणे सुरक्षित असते."
              },
              "takeaway": {
                "en": "Checking `res.ok`, handling 429/500, and keeping secrets off the client prevents outages and leaks.",
                "hi": "`res.ok` जांचने और सीक्रेट की सुरक्षित रखने से ऐप क्रैश और डेटा लीक रुकते हैं।",
                "mr": "`res.ok` तपासल्याने आणि सीक्रेट की सुरक्षित ठेवल्याने क्रॅश व डेटा लीक टळतात."
              }
            },
            {
              "id": "e_fail",
              "outcome": "wrong_answer",
              "message": {
                "en": "Wrong: 200 is success; 429 means you exceeded rate limits.",
                "hi": "गलत: 200 सफलता है; 429 रेट लिमिट पार होने का संकेत है।",
                "mr": "चूक: 200 म्हणजे यश; 429 म्हणजे रेट लिमिट ओलांडली आहे."
              },
              "takeaway": {
                "en": "Checking `res.ok`, handling 429/500, and keeping secrets off the client prevents outages and leaks.",
                "hi": "`res.ok` जांचने और सीक्रेट की सुरक्षित रखने से ऐप क्रैश और डेटा लीक रुकते हैं।",
                "mr": "`res.ok` तपासल्याने आणि सीक्रेट की सुरक्षित ठेवल्याने क्रॅश व डेटा लीक टळतात."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "w5-l4",
      "world": 5,
      "order": 4,
      "lastVerified": "2026-12-17",
      "estimatedMinutes": 8,
      "title": {
        "en": "Webhooks & Triggers",
        "hi": "वेबहुक्स और ट्रिगर्स",
        "mr": "वेबहुक्स आणि ट्रिगर्स"
      },
      "hook": {
        "en": "Polling an API every second wastes quota. Webhooks push events to you the instant something happens.",
        "hi": "हर सेकंड API चेक करने से कोटा बर्बाद होता है। वेबहुक घटना होते ही तुरंत सूचना भेजता है।",
        "mr": "दर सेकंदाला API तपासल्याने कोटा वाया जातो. वेबहुक घटना घडताच लगेच सूचना पाठवतो."
      },
      "concept": {
        "en": "A webhook is a reverse API call triggered by an event (form submit, payment, git push).\n\n- Verify webhook signatures so attackers cannot spoof events\n- Make handlers idempotent (safe if the same event arrives twice)\n- Return `200 OK` fast and process heavy work asynchronously",
        "hi": "वेबहुक किसी घटना (फॉर्म, पेमेंट, गिट पुश) पर स्वतः ट्रिगर होने वाला कॉल है।\n\n- स्पूफिंग रोकने के लिए सिग्नेचर जांचें\n- हैंडलर को इडेम्पोटेंट बनाएं (दो बार आने पर डुप्लिकेट न हो)\n- तुरंत `200 OK` लौटाएं",
        "mr": "वेबहुक हा एखाद्या घटनेवर (फॉर्म, पेमेंट, गिट पुश) आपोआप चालणारा कॉल आहे.\n\n- बनावट कॉल रोखण्यासाठी सिग्नेचर तपासा\n- हँडलर इडेम्पोटेंट ठेवा (दोनदा आल्यास डुप्लिकेट होऊ नये)\n- लगेच `200 OK` परत द्या"
      },
      "comparison": {
        "bad": {
          "en": "Trust every POST request to `/webhook` without verifying signature or event ID.",
          "hi": "बिना सिग्नेचर या इवेंट ID जांचे `/webhook` पर आने वाले हर POST पर भरोसा करें।",
          "mr": "सिग्नेचर किंवा इव्हेंट ID न तपासता `/webhook` वर येणाऱ्या प्रत्येक POST वर विश्वास ठेवा."
        },
        "pro": {
          "en": "Verify HMAC signature header -> Check `event_id` deduplication cache -> Process once -> Return `200 OK`.",
          "hi": "HMAC सिग्नेचर जांचें -> `event_id` डुप्लिकेट जांचें -> एक बार प्रोसेस करें -> `200 OK` लौटाएं।",
          "mr": "HMAC सिग्नेचर तपासा -> `event_id` डुप्लिकेट तपासा -> एकदाच प्रक्रिया करा -> `200 OK` द्या."
        },
        "reasons": [
          {
            "technique": "idempotent-webhooks",
            "why": {
              "en": "Signature verification + event deduplication prevents spoofed and duplicate actions.",
              "hi": "सिग्नेचर जांच और डुप्लिकेट रोकथाम से नकली और दोहरी कार्रवाई रुकती है।",
              "mr": "सिग्नेचर तपासणी आणि डुप्लिकेट रोखण्यामुळे बनावट व दुहेरी कृती टळते."
            }
          }
        ]
      },
      "quiz": [
        {
          "id": "q1",
          "scenario": {
            "en": "Why must webhook handlers be idempotent?",
            "hi": "वेबहुक हैंडलर का इडेम्पोटेंट होना क्यों ज़रूरी है?",
            "mr": "वेबहुक हँडलर इडेम्पोटेंट असणे का आवश्यक आहे?"
          },
          "options": [
            {
              "id": "a",
              "label": {
                "en": "Providers retry webhooks on network blips, so the same event can arrive twice",
                "hi": "नेटवर्क देरी पर प्रदाता वेबहुक दोबारा भेजते हैं, इसलिए वही इवेंट दो बार आ सकता है",
                "mr": "नेटवर्क अडचणीत प्रोव्हायडर वेबहुक पुन्हा पाठवतात, त्यामुळे तीच घटना दोनदा येऊ शकते"
              },
              "feedback": {
                "en": "Right: tracking processed `event_id` guarantees once-only execution.",
                "hi": "सही: `event_id` ट्रैक करने से काम ठीक एक बार होता है।",
                "mr": "बरोबर: `event_id` नोंद ठेवल्याने काम नेमके एकदाच होते."
              }
            },
            {
              "id": "b",
              "label": {
                "en": "Because webhooks only work once a month",
                "hi": "क्योंकि वेबहुक महीने में एक बार चलते हैं",
                "mr": "कारण वेबहुक महिन्यातून एकदाच चालतात"
              },
              "feedback": {
                "en": "Wrong: retries happen frequently in real networks.",
                "hi": "गलत: असली नेटवर्क में रीट्राई आम बात है।",
                "mr": "चूक: खऱ्या नेटवर्कमध्ये रीट्राय वारंवार होतात."
              }
            }
          ],
          "correctOptionId": "a"
        }
      ],
      "template": {
        "body": {
          "en": "Verify HMAC signature header -> Check `event_id` deduplication cache -> Process once -> Return `200 OK`.",
          "hi": "HMAC सिग्नेचर जांचें -> `event_id` डुप्लिकेट जांचें -> एक बार प्रोसेस करें -> `200 OK` लौटाएं।",
          "mr": "HMAC सिग्नेचर तपासा -> `event_id` डुप्लिकेट तपासा -> एकदाच प्रक्रिया करा -> `200 OK` द्या."
        },
        "variables": [
          "input",
          "constraints",
          "format"
        ]
      },
      "mission": {
        "instructions": {
          "en": "Apply 'Webhooks & Triggers' on a real task today and compare the output against your old prompt.",
          "hi": "आज किसी वास्तविक कार्य पर 'वेबहुक्स और ट्रिगर्स' लागू करें और पुराने प्रॉम्प्ट से परिणाम की तुलना करें।",
          "mr": "आज एका खऱ्या कामावर 'वेबहुक्स आणि ट्रिगर्स' वापरा आणि जुन्या प्रॉम्प्टशी निकालाची तुलना करा."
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
          "id": "w5-l4-a",
          "type": "assemble_blocks",
          "title": {
            "en": "Assemble: Webhooks & Triggers",
            "hi": "क्रमबद्ध करें: वेबहुक्स और ट्रिगर्स",
            "mr": "योग्य क्रम लावा: वेबहुक्स आणि ट्रिगर्स"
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
                "en": "Verify HMAC signature",
                "hi": "HMAC सिग्नेचर सत्यापित करें",
                "mr": "HMAC सिग्नेचर तपासा"
              }
            },
            {
              "id": "b2",
              "label": {
                "en": "Deduplicate by `event_id`",
                "hi": "`event_id` से डुप्लिकेट रोकें",
                "mr": "`event_id` ने डुप्लिकेट टाळा"
              }
            },
            {
              "id": "b3",
              "label": {
                "en": "Return 200 OK promptly",
                "hi": "तुरंत 200 OK लौटाएं",
                "mr": "लगेच 200 OK परत द्या"
              }
            },
            {
              "id": "trap",
              "label": {
                "en": "Skip signature check to save 2ms",
                "hi": "2ms बचाने के लिए सिग्नेचर जांच छोड़ दें",
                "mr": "2ms वाचवण्यासाठी सिग्नेचर तपासणी सोडा"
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
          "id": "w5-l4-f",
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
                "en": "Verify HMAC signature",
                "hi": "HMAC सिग्नेचर सत्यापित करें",
                "mr": "HMAC सिग्नेचर तपासा"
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
                "en": "Process every duplicate retry as a brand-new paid order.",
                "hi": "हर डुप्लिकेट रीट्राई को नया पेड ऑर्डर मानकर प्रोसेस करें।",
                "mr": "प्रत्येक डुप्लिकेट रीट्रायला नवीन पेड ऑर्डर म्हणून प्रक्रिया करा."
              },
              "isFlaw": true,
              "feedback": {
                "en": "Wrong: retries happen frequently in real networks.",
                "hi": "गलत: असली नेटवर्क में रीट्राई आम बात है।",
                "mr": "चूक: खऱ्या नेटवर्कमध्ये रीट्राय वारंवार होतात."
              }
            },
            {
              "id": "l3",
              "text": {
                "en": "Return 200 OK promptly",
                "hi": "तुरंत 200 OK लौटाएं",
                "mr": "लगेच 200 OK परत द्या"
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
            "en": "Right: tracking processed `event_id` guarantees once-only execution.",
            "hi": "सही: `event_id` ट्रैक करने से काम ठीक एक बार होता है।",
            "mr": "बरोबर: `event_id` नोंद ठेवल्याने काम नेमके एकदाच होते."
          }
        },
        {
          "id": "w5-l4-s",
          "type": "branching_sim",
          "title": {
            "en": "Duplicate Webhook Event",
            "hi": "डुप्लिकेट वेबहुक इवेंट",
            "mr": "डुप्लिकेट वेबहुक घटना"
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
                "en": "Payment webhook `evt_991` arrives twice due to a network timeout.",
                "hi": "नेटवर्क टाइमआउट के कारण पेमेंट वेबहुक `evt_991` दो बार आ गया।",
                "mr": "नेटवर्क टाइमआउटमुळे पेमेंट वेबहुक `evt_991` दोनदा आले."
              },
              "choices": [
                {
                  "id": "c1",
                  "label": {
                    "en": "Detect `evt_991` already processed, skip duplicate action, return 200 OK",
                    "hi": "`evt_991` पहले से प्रोसेस हुआ पहचानें, दोहरी क्रिया रोकें, 200 OK दें",
                    "mr": "`evt_991` आधीच प्रक्रिया झाल्याचे ओळखा, दुहेरी कृती टाळा, 200 OK द्या"
                  },
                  "next": "e_ok",
                  "tokens": 0
                },
                {
                  "id": "c2",
                  "label": {
                    "en": "Create a second receipt and ship two boxes",
                    "hi": "दूसरी रसीद बनाएं और दो पार्सल भेज दें",
                    "mr": "दुसरी पावती बनवून दोन पार्सल पाठवा"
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
                "en": "Right: tracking processed `event_id` guarantees once-only execution.",
                "hi": "सही: `event_id` ट्रैक करने से काम ठीक एक बार होता है।",
                "mr": "बरोबर: `event_id` नोंद ठेवल्याने काम नेमके एकदाच होते."
              },
              "takeaway": {
                "en": "Signature verification + event deduplication prevents spoofed and duplicate actions.",
                "hi": "सिग्नेचर जांच और डुप्लिकेट रोकथाम से नकली और दोहरी कार्रवाई रुकती है।",
                "mr": "सिग्नेचर तपासणी आणि डुप्लिकेट रोखण्यामुळे बनावट व दुहेरी कृती टळते."
              }
            },
            {
              "id": "e_fail",
              "outcome": "wrong_answer",
              "message": {
                "en": "Wrong: retries happen frequently in real networks.",
                "hi": "गलत: असली नेटवर्क में रीट्राई आम बात है।",
                "mr": "चूक: खऱ्या नेटवर्कमध्ये रीट्राय वारंवार होतात."
              },
              "takeaway": {
                "en": "Signature verification + event deduplication prevents spoofed and duplicate actions.",
                "hi": "सिग्नेचर जांच और डुप्लिकेट रोकथाम से नकली और दोहरी कार्रवाई रुकती है।",
                "mr": "सिग्नेचर तपासणी आणि डुप्लिकेट रोखण्यामुळे बनावट व दुहेरी कृती टळते."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "w5-l5",
      "world": 5,
      "order": 5,
      "lastVerified": "2026-12-17",
      "estimatedMinutes": 8,
      "title": {
        "en": "Pipelines in n8n / Make",
        "hi": "n8n / Make पाइपलाइन्स",
        "mr": "n8n / Make पाइपलाइन्स"
      },
      "hook": {
        "en": "No-code tools let you connect Forms, Sheets, AI, and Telegram in minutes—unless one unhandled error silently stalls the whole flow.",
        "hi": "नो-कोड टूल्स मिनटों में फॉर्म, शीट और AI जोड़ते हैं—पर एक अनचाही त्रुटि पूरा फ्लो रोक सकती है।",
        "mr": "नो-कोड टूल्स काही मिनिटांत फॉर्म, शीट आणि AI जोडतात—पण एक न हाताळलेली त्रुटी संपूर्ण फ्लो थांबवू शकते."
      },
      "concept": {
        "en": "Production no-code workflows need 3 safety nets:\n\n- Input filter node (drop spam/empty rows early)\n- Error branch (notify admin on failure)\n- Human-in-the-loop approval before high-impact actions",
        "hi": "प्रोडक्शन नो-कोड वर्कफ़्लो में 3 सुरक्षा परतें ज़रूरी हैं:\n\n- इनपुट फ़िल्टर नोड (खाली/स्पैम रोकें)\n- त्रुटि शाखा (विफलता पर अलर्ट)\n- बड़े कदम से पहले मानव अनुमोदन",
        "mr": "प्रोडक्शन नो-कोड वर्कफ्लोमध्ये 3 सुरक्षा स्तर आवश्यक आहेत:\n\n- इनपुट फिल्टर नोड (रिकामे/स्पॅम अडवा)\n- त्रुटी शाखा (अपयशावर अलर्ट)\n- मोठ्या कृतीआधी मानवी मंजुरी"
      },
      "comparison": {
        "bad": {
          "en": "Connect Form -> AI -> Auto-post publicly to 10,000 followers with zero review.",
          "hi": "फॉर्म -> AI -> बिना समीक्षा 10,000 फॉलोअर्स को ऑटो-पोस्ट।",
          "mr": "फॉर्म -> AI -> न तपासता 10,000 फॉलोअर्सना ऑटो-पोस्ट."
        },
        "pro": {
          "en": "Form -> Filter empty -> AI Draft JSON -> Save to 'Pending Review' sheet -> Human clicks Approve -> Publish.",
          "hi": "फॉर्म -> फ़िल्टर -> AI ड्राफ्ट JSON -> 'समीक्षा लंबित' शीट में सेव -> मानव स्वीकृति -> प्रकाशित करें।",
          "mr": "फॉर्म -> फिल्टर -> AI मसुदा JSON -> 'तपासणी प्रलंबित' शीटमध्ये जतन -> मानवी मंजुरी -> प्रकाशित करा."
        },
        "reasons": [
          {
            "technique": "human-in-the-loop",
            "why": {
              "en": "Approval gates prevent one bad AI output from broadcasting to thousands of users.",
              "hi": "अनुमोदन गेट एक खराब AI आउटपुट को हज़ारों लोगों तक जाने से रोकता है।",
              "mr": "मंजुरी गेट एका चुकीच्या AI आउटपुटला हजारो लोकांपर्यंत जाण्यापासून रोखतो."
            }
          }
        ]
      },
      "quiz": [
        {
          "id": "q1",
          "scenario": {
            "en": "Where should a Human Approval step sit in a public publishing workflow?",
            "hi": "पब्लिक पब्लिशिंग वर्कफ़्लो में मानव अनुमोदन कहाँ होना चाहिए?",
            "mr": "पब्लिक पब्लिशिंग वर्कफ्लोमध्ये मानवी मंजुरी कुठे असावी?"
          },
          "options": [
            {
              "id": "a",
              "label": {
                "en": "Right after AI draft generation and BEFORE public posting",
                "hi": "AI ड्राफ्ट बनने के बाद और पब्लिक पोस्ट से पहले",
                "mr": "AI मसुदा तयार झाल्यावर आणि पब्लिक पोस्ट करण्याआधी"
              },
              "feedback": {
                "en": "Right: catch errors before external side effects occur.",
                "hi": "सही: बाहरी प्रकाशन से पहले ही त्रुटि रोकें।",
                "mr": "बरोबर: बाहेर प्रकाशित होण्याआधीच त्रुटी थांबवा."
              }
            },
            {
              "id": "b",
              "label": {
                "en": "Only after the post is already live",
                "hi": "पोस्ट लाइव होने के बाद",
                "mr": "पोस्ट लाइव्ह झाल्यावर"
              },
              "feedback": {
                "en": "Wrong: post-hoc fixes cannot undo already-sent broadcasts.",
                "hi": "गलत: भेजे जा चुके संदेश को वापस नहीं लिया जा सकता।",
                "mr": "चूक: एकदा गेलेला संदेश परत घेता येत नाही."
              }
            }
          ],
          "correctOptionId": "a"
        }
      ],
      "template": {
        "body": {
          "en": "Form -> Filter empty -> AI Draft JSON -> Save to 'Pending Review' sheet -> Human clicks Approve -> Publish.",
          "hi": "फॉर्म -> फ़िल्टर -> AI ड्राफ्ट JSON -> 'समीक्षा लंबित' शीट में सेव -> मानव स्वीकृति -> प्रकाशित करें।",
          "mr": "फॉर्म -> फिल्टर -> AI मसुदा JSON -> 'तपासणी प्रलंबित' शीटमध्ये जतन -> मानवी मंजुरी -> प्रकाशित करा."
        },
        "variables": [
          "input",
          "constraints",
          "format"
        ]
      },
      "mission": {
        "instructions": {
          "en": "Apply 'Pipelines in n8n / Make' on a real task today and compare the output against your old prompt.",
          "hi": "आज किसी वास्तविक कार्य पर 'n8n / Make पाइपलाइन्स' लागू करें और पुराने प्रॉम्प्ट से परिणाम की तुलना करें।",
          "mr": "आज एका खऱ्या कामावर 'n8n / Make पाइपलाइन्स' वापरा आणि जुन्या प्रॉम्प्टशी निकालाची तुलना करा."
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
          "id": "w5-l5-a",
          "type": "assemble_blocks",
          "title": {
            "en": "Assemble: Pipelines in n8n / Make",
            "hi": "क्रमबद्ध करें: n8n / Make पाइपलाइन्स",
            "mr": "योग्य क्रम लावा: n8n / Make पाइपलाइन्स"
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
                "en": "Filter invalid triggers early",
                "hi": "अमान्य ट्रिगर पहले फ़िल्टर करें",
                "mr": "अवैध ट्रिगर्स आधीच फिल्टर करा"
              }
            },
            {
              "id": "b2",
              "label": {
                "en": "Add error notification branch",
                "hi": "त्रुटि अलर्ट शाखा जोड़ें",
                "mr": "त्रुटी अलर्ट शाखा जोडा"
              }
            },
            {
              "id": "b3",
              "label": {
                "en": "Require human approval for public sends",
                "hi": "पब्लिक पोस्ट से पहले मानव स्वीकृति लें",
                "mr": "पब्लिक पोस्टआधी मानवी मंजुरी घ्या"
              }
            },
            {
              "id": "trap",
              "label": {
                "en": "Auto-broadcast unreviewed AI text",
                "hi": "बिना जांचे AI टेक्स्ट ऑटो-ब्रॉडकास्ट करें",
                "mr": "न तपासलेला AI मजकूर थेट प्रसारित करा"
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
          "id": "w5-l5-f",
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
                "en": "Filter invalid triggers early",
                "hi": "अमान्य ट्रिगर पहले फ़िल्टर करें",
                "mr": "अवैध ट्रिगर्स आधीच फिल्टर करा"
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
                "en": "Turn off error notifications so the workflow looks 'always green'.",
                "hi": "वर्कफ़्लो हमेशा 'ग्रीन' दिखे इसलिए त्रुटि अलर्ट बंद कर दें।",
                "mr": "वर्कफ्लो नेहमी 'ग्रीन' दिसावा म्हणून त्रुटी अलर्ट बंद करा."
              },
              "isFlaw": true,
              "feedback": {
                "en": "Wrong: post-hoc fixes cannot undo already-sent broadcasts.",
                "hi": "गलत: भेजे जा चुके संदेश को वापस नहीं लिया जा सकता।",
                "mr": "चूक: एकदा गेलेला संदेश परत घेता येत नाही."
              }
            },
            {
              "id": "l3",
              "text": {
                "en": "Require human approval for public sends",
                "hi": "पब्लिक पोस्ट से पहले मानव स्वीकृति लें",
                "mr": "पब्लिक पोस्टआधी मानवी मंजुरी घ्या"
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
            "en": "Right: catch errors before external side effects occur.",
            "hi": "सही: बाहरी प्रकाशन से पहले ही त्रुटि रोकें।",
            "mr": "बरोबर: बाहेर प्रकाशित होण्याआधीच त्रुटी थांबवा."
          }
        },
        {
          "id": "w5-l5-s",
          "type": "branching_sim",
          "title": {
            "en": "Approval Gate",
            "hi": "अनुमोदन गेट",
            "mr": "मंजुरी गेट"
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
                "en": "Your workflow drafts daily exam tips for a 5,000-student channel.",
                "hi": "आपका वर्कफ़्लो 5,000 छात्रों के चैनल के लिए रोज़ाना टिप्स ड्राफ्ट करता है।",
                "mr": "तुमचा वर्कफ्लो 5,000 विद्यार्थ्यांच्या चॅनेलसाठी दररोज टिप्स तयार करतो."
              },
              "choices": [
                {
                  "id": "c1",
                  "label": {
                    "en": "Send draft to Admin for 1-tap Approve before channel broadcast",
                    "hi": "प्रसारण से पहले एडमिन को 1-टैप स्वीकृति के लिए भेजें",
                    "mr": "प्रसारणाआधी अ‍ॅडमिनला 1-टॅप मंजुरीसाठी पाठवा"
                  },
                  "next": "e_ok",
                  "tokens": 0
                },
                {
                  "id": "c2",
                  "label": {
                    "en": "Publish automatically at 6 AM with no review",
                    "hi": "बिना जांच के सुबह 6 बजे ऑटो-पब्लिश कर दें",
                    "mr": "न तपासता सकाळी 6 वाजता ऑटो-पब्लिश करा"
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
                "en": "Right: catch errors before external side effects occur.",
                "hi": "सही: बाहरी प्रकाशन से पहले ही त्रुटि रोकें।",
                "mr": "बरोबर: बाहेर प्रकाशित होण्याआधीच त्रुटी थांबवा."
              },
              "takeaway": {
                "en": "Approval gates prevent one bad AI output from broadcasting to thousands of users.",
                "hi": "अनुमोदन गेट एक खराब AI आउटपुट को हज़ारों लोगों तक जाने से रोकता है।",
                "mr": "मंजुरी गेट एका चुकीच्या AI आउटपुटला हजारो लोकांपर्यंत जाण्यापासून रोखतो."
              }
            },
            {
              "id": "e_fail",
              "outcome": "wrong_answer",
              "message": {
                "en": "Wrong: post-hoc fixes cannot undo already-sent broadcasts.",
                "hi": "गलत: भेजे जा चुके संदेश को वापस नहीं लिया जा सकता।",
                "mr": "चूक: एकदा गेलेला संदेश परत घेता येत नाही."
              },
              "takeaway": {
                "en": "Approval gates prevent one bad AI output from broadcasting to thousands of users.",
                "hi": "अनुमोदन गेट एक खराब AI आउटपुट को हज़ारों लोगों तक जाने से रोकता है।",
                "mr": "मंजुरी गेट एका चुकीच्या AI आउटपुटला हजारो लोकांपर्यंत जाण्यापासून रोखतो."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "w5-l6",
      "world": 5,
      "order": 6,
      "lastVerified": "2026-12-17",
      "estimatedMinutes": 8,
      "title": {
        "en": "Python Basics for Automators (Boss: The Double Order)",
        "hi": "ऑटोमेशन के लिए Python (बॉस: डबल ऑर्डर संकट)",
        "mr": "ऑटोमेशनसाठी Python (बॉस: डबल ऑर्डर संकट)"
      },
      "hook": {
        "en": "Boss Challenge: A retry script accidentally created 2 orders for the same customer. How do tiny Python scripts make automations rock-solid?",
        "hi": "बॉस चुनौती: रीट्राई स्क्रिप्ट ने एक ही ग्राहक के लिए 2 ऑर्डर बना दिए। छोटी Python स्क्रिप्ट ऑटोमेशन को अचूक कैसे बनाती हैं?",
        "mr": "बॉस आव्हान: रीट्राय स्क्रिप्टने एकाच ग्राहकासाठी 2 ऑर्डर तयार केल्या. लहान Python स्क्रिप्ट ऑटोमेशनला खात्रीशीर कसे बनवतात?"
      },
      "concept": {
        "en": "15 lines of Python outperform brittle no-code hacks for validation and deduplication.\n\n- Use `dict` / `set` for instant deduplication\n- Always pass `timeout=10` on HTTP requests\n- Use an `idempotency_key` before creating orders",
        "hi": "वैलिडेशन और डुप्लिकेट रोकने में 15 पंक्तियों की Python स्क्रिप्ट सबसे विश्वसनीय होती है।\n\n- डुप्लिकेट रोकने के लिए `set` / `dict` उपयोग करें\n- HTTP अनुरोध में `timeout=10` रखें\n- ऑर्डर बनाने से पहले `idempotency_key` जांचें",
        "mr": "पडताळणी व डुप्लिकेट रोखण्यासाठी 15 ओळींची Python स्क्रिप्ट सर्वात विश्वासार्ह ठरते.\n\n- डुप्लिकेट टाळण्यासाठी `set` / `dict` वापरा\n- HTTP कॉलमध्ये `timeout=10` द्या\n- ऑर्डरआधी `idempotency_key` तपासा"
      },
      "comparison": {
        "bad": {
          "en": "Call `requests.post(order_url)` in a retry loop with no idempotency key.",
          "hi": "बिना idempotency key के रीट्राई लूप में `requests.post(order_url)` चलाएं।",
          "mr": "idempotency key शिवाय रीट्राय लूपमध्ये `requests.post(order_url)` चालवा."
        },
        "pro": {
          "en": "Generate unique `idempotency_key` per checkout -> Pass in header -> Check local processed set before retrying -> Set `timeout=10`.",
          "hi": "हर चेकआउट हेतु अनूठी `idempotency_key` बनाएं -> हेडर में भेजें -> रीट्राई से पहले जांचें -> `timeout=10` रखें।",
          "mr": "प्रत्येक चेकआउटसाठी अद्वितीय `idempotency_key` तयार करा -> हेडरमध्ये पाठवा -> रीट्रायआधी तपासा -> `timeout=10` ठेवा."
        },
        "reasons": [
          {
            "technique": "idempotency-key",
            "why": {
              "en": "Idempotency keys ensure network retries never double-charge or double-order.",
              "hi": "इडेम्पोटेंसी की सुनिश्चित करती है कि रीट्राई से कभी डबल चार्ज या डबल ऑर्डर न हो।",
              "mr": "इडेम्पोटेंसी की खात्री देते की रीट्रायमुळे कधीही दुहेरी चार्ज किंवा डबल ऑर्डर होणार नाही."
            }
          }
        ]
      },
      "quiz": [
        {
          "id": "q1",
          "scenario": {
            "en": "How do you prevent a network retry from creating a duplicate order?",
            "hi": "नेटवर्क रीट्राई से डुप्लिकेट ऑर्डर बनने से कैसे रोकें?",
            "mr": "नेटवर्क रीट्रायमुळे डुप्लिकेट ऑर्डर तयार होणे कसे टाळावे?"
          },
          "options": [
            {
              "id": "a",
              "label": {
                "en": "Attach a stable `Idempotency-Key` per order and deduplicate on the receiver",
                "hi": "हर ऑर्डर पर स्थिर `Idempotency-Key` भेजें और रिसीवर पर जांचें",
                "mr": "प्रत्येक ऑर्डरला स्थिर `Idempotency-Key` जोडा आणि रिसीव्हरवर तपासा"
              },
              "feedback": {
                "en": "Right: idempotency keys are the gold standard for safe retries.",
                "hi": "सही: सुरक्षित रीट्राई के लिए इडेम्पोटेंसी की सर्वोत्तम मानक है।",
                "mr": "बरोबर: सुरक्षित रीट्रायसाठी इडेम्पोटेंसी की हा सर्वोत्तम मानक आहे."
              }
            },
            {
              "id": "b",
              "label": {
                "en": "Disable all timeouts",
                "hi": "सभी टाइमआउट बंद कर दें",
                "mr": "सर्व टाइमआउट बंद करा"
              },
              "feedback": {
                "en": "Wrong: removing timeouts causes hung workers.",
                "hi": "गलत: टाइमआउट हटाने से सिस्टम हैंग हो जाता है।",
                "mr": "चूक: टाइमआउट काढल्याने सिस्टम हँग होते."
              }
            }
          ],
          "correctOptionId": "a"
        }
      ],
      "template": {
        "body": {
          "en": "Generate unique `idempotency_key` per checkout -> Pass in header -> Check local processed set before retrying -> Set `timeout=10`.",
          "hi": "हर चेकआउट हेतु अनूठी `idempotency_key` बनाएं -> हेडर में भेजें -> रीट्राई से पहले जांचें -> `timeout=10` रखें।",
          "mr": "प्रत्येक चेकआउटसाठी अद्वितीय `idempotency_key` तयार करा -> हेडरमध्ये पाठवा -> रीट्रायआधी तपासा -> `timeout=10` ठेवा."
        },
        "variables": [
          "input",
          "constraints",
          "format"
        ]
      },
      "mission": {
        "instructions": {
          "en": "Apply 'Python Basics for Automators (Boss: The Double Order)' on a real task today and compare the output against your old prompt.",
          "hi": "आज किसी वास्तविक कार्य पर 'ऑटोमेशन के लिए Python (बॉस: डबल ऑर्डर संकट)' लागू करें और पुराने प्रॉम्प्ट से परिणाम की तुलना करें।",
          "mr": "आज एका खऱ्या कामावर 'ऑटोमेशनसाठी Python (बॉस: डबल ऑर्डर संकट)' वापरा आणि जुन्या प्रॉम्प्टशी निकालाची तुलना करा."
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
          "id": "w5-l6-a",
          "type": "assemble_blocks",
          "title": {
            "en": "Assemble: Python Basics for Automators (Boss: The Double Order)",
            "hi": "क्रमबद्ध करें: ऑटोमेशन के लिए Python (बॉस: डबल ऑर्डर संकट)",
            "mr": "योग्य क्रम लावा: ऑटोमेशनसाठी Python (बॉस: डबल ऑर्डर संकट)"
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
                "en": "Assign stable Idempotency-Key",
                "hi": "स्थिर Idempotency-Key दें",
                "mr": "स्थिर Idempotency-Key द्या"
              }
            },
            {
              "id": "b2",
              "label": {
                "en": "Set explicit timeout=10",
                "hi": "स्पष्ट timeout=10 रखें",
                "mr": "स्पष्ट timeout=10 ठेवा"
              }
            },
            {
              "id": "b3",
              "label": {
                "en": "Deduplicate processed IDs",
                "hi": "प्रोसेस हुई ID जांचें",
                "mr": "प्रक्रिया झालेल्या ID तपासा"
              }
            },
            {
              "id": "trap",
              "label": {
                "en": "Retry POST blindly 5 times",
                "hi": "बिना जांच 5 बार POST रीट्राई करें",
                "mr": "न तपासता 5 वेळा POST रीट्राय करा"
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
          "id": "w5-l6-f",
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
                "en": "Assign stable Idempotency-Key",
                "hi": "स्थिर Idempotency-Key दें",
                "mr": "स्थिर Idempotency-Key द्या"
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
                "en": "Generate a brand-new random order ID inside every retry attempt.",
                "hi": "हर रीट्राई प्रयास में एक नया रैंडम ऑर्डर ID बना दें।",
                "mr": "प्रत्येक रीट्राय प्रयत्नात नवीन रँडम ऑर्डर ID तयार करा."
              },
              "isFlaw": true,
              "feedback": {
                "en": "Wrong: removing timeouts causes hung workers.",
                "hi": "गलत: टाइमआउट हटाने से सिस्टम हैंग हो जाता है।",
                "mr": "चूक: टाइमआउट काढल्याने सिस्टम हँग होते."
              }
            },
            {
              "id": "l3",
              "text": {
                "en": "Deduplicate processed IDs",
                "hi": "प्रोसेस हुई ID जांचें",
                "mr": "प्रक्रिया झालेल्या ID तपासा"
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
            "en": "Right: idempotency keys are the gold standard for safe retries.",
            "hi": "सही: सुरक्षित रीट्राई के लिए इडेम्पोटेंसी की सर्वोत्तम मानक है।",
            "mr": "बरोबर: सुरक्षित रीट्रायसाठी इडेम्पोटेंसी की हा सर्वोत्तम मानक आहे."
          }
        },
        {
          "id": "w5-l6-s",
          "type": "branching_sim",
          "title": {
            "en": "Boss: The Double Order",
            "hi": "बॉस: डबल ऑर्डर संकट",
            "mr": "बॉस: डबल ऑर्डर संकट"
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
                "en": "A checkout request timed out after 5s, and the retry created a duplicate order.",
                "hi": "5 सेकंड बाद टाइमआउट होने पर रीट्राई ने डुप्लिकेट ऑर्डर बना दिया।",
                "mr": "5 सेकंदांनंतर टाइमआउट झाल्यावर रीट्रायने डुप्लिकेट ऑर्डर तयार केली."
              },
              "choices": [
                {
                  "id": "c1",
                  "label": {
                    "en": "Reuse the same `Idempotency-Key` across retries and deduplicate server-side",
                    "hi": "सभी रीट्राई में वही `Idempotency-Key` रखें और सर्वर पर जांचें",
                    "mr": "सर्व रीट्रायमध्ये तीच `Idempotency-Key` ठेवा आणि सर्व्हरवर तपासा"
                  },
                  "next": "e_ok",
                  "tokens": 0
                },
                {
                  "id": "c2",
                  "label": {
                    "en": "Increase retries to 10 without idempotency",
                    "hi": "बिना इडेम्पोटेंसी के रीट्राई 10 कर दें",
                    "mr": "इडेम्पोटेंसीशिवाय रीट्राय 10 करा"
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
                "en": "Right: idempotency keys are the gold standard for safe retries.",
                "hi": "सही: सुरक्षित रीट्राई के लिए इडेम्पोटेंसी की सर्वोत्तम मानक है।",
                "mr": "बरोबर: सुरक्षित रीट्रायसाठी इडेम्पोटेंसी की हा सर्वोत्तम मानक आहे."
              },
              "takeaway": {
                "en": "Idempotency keys ensure network retries never double-charge or double-order.",
                "hi": "इडेम्पोटेंसी की सुनिश्चित करती है कि रीट्राई से कभी डबल चार्ज या डबल ऑर्डर न हो।",
                "mr": "इडेम्पोटेंसी की खात्री देते की रीट्रायमुळे कधीही दुहेरी चार्ज किंवा डबल ऑर्डर होणार नाही."
              }
            },
            {
              "id": "e_fail",
              "outcome": "wrong_answer",
              "message": {
                "en": "Wrong: removing timeouts causes hung workers.",
                "hi": "गलत: टाइमआउट हटाने से सिस्टम हैंग हो जाता है।",
                "mr": "चूक: टाइमआउट काढल्याने सिस्टम हँग होते."
              },
              "takeaway": {
                "en": "Idempotency keys ensure network retries never double-charge or double-order.",
                "hi": "इडेम्पोटेंसी की सुनिश्चित करती है कि रीट्राई से कभी डबल चार्ज या डबल ऑर्डर न हो।",
                "mr": "इडेम्पोटेंसी की खात्री देते की रीट्रायमुळे कधीही दुहेरी चार्ज किंवा डबल ऑर्डर होणार नाही."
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
    window.AI_LAB_WORLDS[5] = WORLD_5_V2;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = WORLD_5_V2;
  }
})();
