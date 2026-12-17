/* ============================================================================
   Study Hub — AI Learning World 2 (Trilingual EN | HI | MR · schemaVersion 2.0)
   100% Compatible with ai-lab.js · Zero Supabase · Zero Emojis · jsDelivr Ready
   ============================================================================ */
(function () {
  'use strict';
  const WORLD_2_V2 = {
  "schemaVersion": "2.0",
  "world": {
    "id": 2,
    "title": {
      "en": "Pro Prompt Engineering & Reasoning",
      "hi": "प्रो प्रॉम्प्ट इंजीनियरिंग और रीज़निंग",
      "mr": "प्रो प्रॉम्प्ट इंजिनिअरिंग आणि रीझनिंग"
    },
    "outcome": {
      "en": "Write, test and debug prompts that work reliably across varied inputs.",
      "hi": "ऐसे प्रॉम्प्ट लिखें और डीबग करें जो हर इनपुट पर सटीक काम करें।",
      "mr": "विविध इनपुटवर अचूक चालणारे प्रॉम्प्ट लिहा, तपासा आणि डीबग करा."
    }
  },
  "lessons": [
    {
      "id": "w2-l1",
      "world": 2,
      "order": 1,
      "lastVerified": "2026-12-17",
      "estimatedMinutes": 8,
      "title": {
        "en": "R-C-T-C-F Framework",
        "hi": "R-C-T-C-F फ्रेमवर्क",
        "mr": "R-C-T-C-F फ्रेमवर्क"
      },
      "hook": {
        "en": "Your prompt works once, then breaks completely on the next ticket. Why does structure beat clever wording?",
        "hi": "आपका प्रॉम्प्ट एक बार सही चलता है, लेकिन अगले टिकट पर फेल हो जाता है। स्पष्ट संरचना क्यों ज़रूरी है?",
        "mr": "तुमचा प्रॉम्प्ट एकदा छान चालतो, पण पुढच्या प्रश्नावर चुकतो. स्पष्ट रचना का आवश्यक आहे?"
      },
      "concept": {
        "en": "R-C-T-C-F stands for Role, Context, Task, Constraints, and Format.\n\n- Role sets expertise lens\n- Context supplies ground truth\n- Task defines one measurable verb\n- Constraints block unwanted behavior\n- Format locks the output shape",
        "hi": "R-C-T-C-F का अर्थ है Role, Context, Task, Constraints और Format।\n\n- Role विशेषज्ञ दृष्टिकोण तय करता है\n- Context सच्चे तथ्य देता है\n- Task स्पष्ट कार्य तय करता है\n- Constraints अवांछित उत्तर रोकते हैं\n- Format आउटपुट का ढांचा तय करता है",
        "mr": "R-C-T-C-F म्हणजे Role, Context, Task, Constraints आणि Format.\n\n- Role तज्ज्ञ दृष्टिकोन ठरवते\n- Context नेमकी माहिती देते\n- Task स्पष्ट काम सांगते\n- Constraints चुकीच्या गोष्टी रोखतात\n- Format आउटपुटचा साचा ठरवते"
      },
      "comparison": {
        "bad": {
          "en": "Write a reply to this angry customer.",
          "hi": "इस नाराज़ ग्राहक को जवाब लिखो।",
          "mr": "या रागावलेल्या ग्राहकाला उत्तर लिहा."
        },
        "pro": {
          "en": "Role: Support Lead. Context: Order #412 delayed by 2 days due to rain. Task: Write a calm apology email. Constraints: Under 90 words, no false refund promises. Format: Subject + 3 short sentences.",
          "hi": "Role: सपोर्ट लीड। Context: बारिश के कारण ऑर्डर #412 में 2 दिन की देरी। Task: शांत माफी ईमेल लिखें। Constraints: 90 शब्दों से कम, कोई झूठा रिफंड वादा नहीं। Format: विषय + 3 छोटे वाक्य।",
          "mr": "Role: सपोर्ट लीड. Context: पावसामुळे ऑर्डर #412 ला 2 दिवस उशीर झाला. Task: शांत दिलगिरी ईमेल लिहा. Constraints: 90 शब्दांच्या आत, खोटे रिफंड आश्वासन नको. Format: विषय + 3 लहान वाक्ये."
        },
        "reasons": [
          {
            "technique": "rctcf-structure",
            "why": {
              "en": "Separating constraints from the task eliminates ambiguity across repeated runs.",
              "hi": "शर्तों को कार्य से अलग लिखने से हर बार एक जैसा सटीक आउटपुट मिलता है।",
              "mr": "अटी आणि मुख्य काम वेगळे लिहिल्याने प्रत्येक वेळी एकसारखे अचूक उत्तर मिळते."
            }
          }
        ]
      },
      "quiz": [
        {
          "id": "q1",
          "scenario": {
            "en": "Which component prevents the model from making unauthorized discount offers?",
            "hi": "कौन सा हिस्सा मॉडल को बिना अनुमति छूट का वादा करने से रोकता है?",
            "mr": "कोणता भाग मॉडेलला परवानगीशिवाय सवलतीचे आश्वासन देण्यापासून रोखतो?"
          },
          "options": [
            {
              "id": "a",
              "label": {
                "en": "Explicit Constraints (e.g., 'Never offer refunds or discounts')",
                "hi": "स्पष्ट Constraints (जैसे 'कभी रिफंड या छूट का वादा न करें')",
                "mr": "स्पष्ट Constraints (उदा. 'कधीही रिफंड किंवा सवलत देऊ नका')"
              },
              "feedback": {
                "en": "Right: hard constraints act as behavioral guardrails.",
                "hi": "सही: स्पष्ट शर्तें सुरक्षित सीमा तय करती हैं।",
                "mr": "बरोबर: स्पष्ट अटी सुरक्षित मर्यादा ठरवतात."
              }
            },
            {
              "id": "b",
              "label": {
                "en": "A polite greeting at the top of the prompt",
                "hi": "प्रॉम्प्ट की शुरुआत में विनम्र अभिवादन",
                "mr": "प्रॉम्प्टच्या सुरुवातीला नम्र अभिवादन"
              },
              "feedback": {
                "en": "Wrong: politeness does not enforce business rules.",
                "hi": "गलत: केवल विनम्रता व्यावसायिक नियम लागू नहीं करती।",
                "mr": "चूक: केवळ नम्रपणाने व्यावसायिक नियम पाळले जात नाहीत."
              }
            }
          ],
          "correctOptionId": "a"
        }
      ],
      "template": {
        "body": {
          "en": "Role: Support Lead. Context: Order #412 delayed by 2 days due to rain. Task: Write a calm apology email. Constraints: Under 90 words, no false refund promises. Format: Subject + 3 short sentences.",
          "hi": "Role: सपोर्ट लीड। Context: बारिश के कारण ऑर्डर #412 में 2 दिन की देरी। Task: शांत माफी ईमेल लिखें। Constraints: 90 शब्दों से कम, कोई झूठा रिफंड वादा नहीं। Format: विषय + 3 छोटे वाक्य।",
          "mr": "Role: सपोर्ट लीड. Context: पावसामुळे ऑर्डर #412 ला 2 दिवस उशीर झाला. Task: शांत दिलगिरी ईमेल लिहा. Constraints: 90 शब्दांच्या आत, खोटे रिफंड आश्वासन नको. Format: विषय + 3 लहान वाक्ये."
        },
        "variables": [
          "input",
          "constraints",
          "format"
        ]
      },
      "mission": {
        "instructions": {
          "en": "Apply 'R-C-T-C-F Framework' on a real task today and compare the output against your old prompt.",
          "hi": "आज किसी वास्तविक कार्य पर 'R-C-T-C-F फ्रेमवर्क' लागू करें और पुराने प्रॉम्प्ट से परिणाम की तुलना करें।",
          "mr": "आज एका खऱ्या कामावर 'R-C-T-C-F फ्रेमवर्क' वापरा आणि जुन्या प्रॉम्प्टशी निकालाची तुलना करा."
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
          "id": "w2-l1-a",
          "type": "assemble_blocks",
          "title": {
            "en": "Assemble: R-C-T-C-F Framework",
            "hi": "क्रमबद्ध करें: R-C-T-C-F फ्रेमवर्क",
            "mr": "योग्य क्रम लावा: R-C-T-C-F फ्रेमवर्क"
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
                "en": "Role: Support Lead + Order context",
                "hi": "Role: सपोर्ट लीड + ऑर्डर संदर्भ",
                "mr": "Role: सपोर्ट लीड + ऑर्डर संदर्भ"
              }
            },
            {
              "id": "b2",
              "label": {
                "en": "Task: Draft calm delay apology",
                "hi": "Task: देरी के लिए शांत माफी लिखें",
                "mr": "Task: उशिरासाठी शांत दिलगिरी लिहा"
              }
            },
            {
              "id": "b3",
              "label": {
                "en": "Constraints: <90 words, no refund promise",
                "hi": "Constraints: 90 शब्दों से कम, रिफंड वादा नहीं",
                "mr": "Constraints: 90 शब्दांच्या आत, रिफंड वचन नाही"
              }
            },
            {
              "id": "trap",
              "label": {
                "en": "Add extra emotional drama to sound convincing",
                "hi": "प्रभावशाली दिखने के लिए अतिरिक्त नाटकीयता जोड़ें",
                "mr": "प्रभावी दिसण्यासाठी अतिशयोक्ती जोडा"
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
          "id": "w2-l1-f",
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
                "en": "Role: Support Lead + Order context",
                "hi": "Role: सपोर्ट लीड + ऑर्डर संदर्भ",
                "mr": "Role: सपोर्ट लीड + ऑर्डर संदर्भ"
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
                "en": "Promise a 50% refund if the customer sounds very upset.",
                "hi": "यदि ग्राहक ज़्यादा नाराज़ लगे तो 50% रिफंड का वादा कर दें।",
                "mr": "ग्राहक जास्त रागावलेला वाटल्यास 50% रिफंडचे वचन द्या."
              },
              "isFlaw": true,
              "feedback": {
                "en": "Wrong: politeness does not enforce business rules.",
                "hi": "गलत: केवल विनम्रता व्यावसायिक नियम लागू नहीं करती।",
                "mr": "चूक: केवळ नम्रपणाने व्यावसायिक नियम पाळले जात नाहीत."
              }
            },
            {
              "id": "l3",
              "text": {
                "en": "Constraints: <90 words, no refund promise",
                "hi": "Constraints: 90 शब्दों से कम, रिफंड वादा नहीं",
                "mr": "Constraints: 90 शब्दांच्या आत, रिफंड वचन नाही"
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
            "en": "Right: hard constraints act as behavioral guardrails.",
            "hi": "सही: स्पष्ट शर्तें सुरक्षित सीमा तय करती हैं।",
            "mr": "बरोबर: स्पष्ट अटी सुरक्षित मर्यादा ठरवतात."
          }
        },
        {
          "id": "w2-l1-s",
          "type": "branching_sim",
          "title": {
            "en": "Support Ticket Triage",
            "hi": "सपोर्ट टिकट ट्राइएज",
            "mr": "सपोर्ट तिकीट वर्गवारी"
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
                "en": "You must classify 200 support emails into Billing, Bug, or Shipping with zero extra chatter.",
                "hi": "आपको 200 सपोर्ट ईमेल को Billing, Bug या Shipping में बिना अतिरिक्त टेक्स्ट के वर्गीकृत करना है।",
                "mr": "तुम्हाला 200 सपोर्ट ईमेल्स Billing, Bug किंवा Shipping मध्ये अतिरिक्त मजकुराशिवाय वर्गीकृत करायचे आहेत."
              },
              "choices": [
                {
                  "id": "c1",
                  "label": {
                    "en": "Specify R-C-T-C-F with Format: single label only",
                    "hi": "R-C-T-C-F के साथ Format: केवल एक लेबल तय करें",
                    "mr": "R-C-T-C-F सह Format: फक्त एकच लेबल ठरवा"
                  },
                  "next": "e_ok",
                  "tokens": 0
                },
                {
                  "id": "c2",
                  "label": {
                    "en": "Ask 'Please read and tell me what this email is about'",
                    "hi": "'कृपया पढ़ें और बताएं कि यह ईमेल किस बारे में है' पूछें",
                    "mr": "'कृपया वाचा आणि हा ईमेल कशाबद्दल आहे ते सांगा' असे विचारा"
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
                "en": "Right: hard constraints act as behavioral guardrails.",
                "hi": "सही: स्पष्ट शर्तें सुरक्षित सीमा तय करती हैं।",
                "mr": "बरोबर: स्पष्ट अटी सुरक्षित मर्यादा ठरवतात."
              },
              "takeaway": {
                "en": "Separating constraints from the task eliminates ambiguity across repeated runs.",
                "hi": "शर्तों को कार्य से अलग लिखने से हर बार एक जैसा सटीक आउटपुट मिलता है।",
                "mr": "अटी आणि मुख्य काम वेगळे लिहिल्याने प्रत्येक वेळी एकसारखे अचूक उत्तर मिळते."
              }
            },
            {
              "id": "e_fail",
              "outcome": "wrong_answer",
              "message": {
                "en": "Wrong: politeness does not enforce business rules.",
                "hi": "गलत: केवल विनम्रता व्यावसायिक नियम लागू नहीं करती।",
                "mr": "चूक: केवळ नम्रपणाने व्यावसायिक नियम पाळले जात नाहीत."
              },
              "takeaway": {
                "en": "Separating constraints from the task eliminates ambiguity across repeated runs.",
                "hi": "शर्तों को कार्य से अलग लिखने से हर बार एक जैसा सटीक आउटपुट मिलता है।",
                "mr": "अटी आणि मुख्य काम वेगळे लिहिल्याने प्रत्येक वेळी एकसारखे अचूक उत्तर मिळते."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "w2-l2",
      "world": 2,
      "order": 2,
      "lastVerified": "2026-12-17",
      "estimatedMinutes": 8,
      "title": {
        "en": "Few-Shot: Show, Don't Tell",
        "hi": "फ्यू-शॉट: उदाहरण दिखाएं",
        "mr": "फ्यू-शॉट: उदाहरण दाखवा"
      },
      "hook": {
        "en": "You wrote 10 lines explaining your tone, yet the model still sounds robotic. How do 2 crisp examples outperform 10 rules?",
        "hi": "आपने टोन समझाने के लिए 10 पंक्तियाँ लिखीं, फिर भी उत्तर रोबोटिक है। 2 सटीक उदाहरण 10 नियमों से बेहतर क्यों हैं?",
        "mr": "तुम्ही भाषाशैली समजावायला 10 ओळी लिहिल्या, तरी उत्तर यांत्रिक येते. 2 नेमकी उदाहरणे 10 नियमांपेक्षा भारी का ठरतात?"
      },
      "concept": {
        "en": "Few-shot prompting gives 2–4 input/output pairs before the real input.\n\n- Demonstrates exact tone and formatting\n- Covers edge cases (like 'Unknown')\n- Anchors output length automatically",
        "hi": "फ्यू-शॉट प्रॉम्प्टिंग में असली प्रश्न से पहले 2–4 इनपुट/आउटपुट उदाहरण दिए जाते हैं।\n\n- सटीक शैली और प्रारूप दिखाता है\n- कठिन मामलों (जैसे 'अज्ञात') को स्पष्ट करता है\n- आउटपुट की लंबाई अपने आप नियंत्रित होती है",
        "mr": "फ्यू-शॉट प्रॉम्प्टिंगमध्ये खऱ्या प्रश्नाआधी 2–4 इनपुट/आउटपुट उदाहरणे देतात.\n\n- नेमकी शैली व स्वरूप दाखवते\n- अपवादात्मक प्रकरणे ('अज्ञात') स्पष्ट करते\n- उत्तराची लांबी आपोआप नियंत्रित होते"
      },
      "comparison": {
        "bad": {
          "en": "Classify sentiment accurately in short format.",
          "hi": "भावना को संक्षिप्त रूप में सही वर्गीकृत करें।",
          "mr": "भावना थोडक्यात अचूक वर्गीकृत करा."
        },
        "pro": {
          "en": "Input: 'App crashed at checkout' -> Output: NEGATIVE | BUG\nInput: 'Love the dark mode!' -> Output: POSITIVE | UI\nInput: '[paste review]' -> Output:",
          "hi": "इनपुट: 'चेकआउट पर ऐप क्रैश हुआ' -> आउटपुट: NEGATIVE | BUG\nइनपुट: 'डार्क मोड बढ़िया है!' -> आउटपुट: POSITIVE | UI\nइनपुट: '[रिव्यू पेस्ट करें]' -> आउटपुट:",
          "mr": "इनपुट: 'चेकआउटला ॲप क्रॅश झाले' -> आउटपुट: NEGATIVE | BUG\nइनपुट: 'डार्क मोड छान आहे!' -> आउटपुट: POSITIVE | UI\nइनपुट: '[रिव्ह्यू पेस्ट करा]' -> आउटपुट:"
        },
        "reasons": [
          {
            "technique": "few-shot-anchoring",
            "why": {
              "en": "Examples demonstrate exact delimiter patterns and edge-case labels better than prose.",
              "hi": "उदाहरण लंबे विवरण की तुलना में सटीक पैटर्न और लेबल तुरंत सिखाते हैं।",
              "mr": "लांबलचक वर्णनापेक्षा उदाहरणे नेमका पॅटर्न आणि लेबल्स लगेच शिकवतात."
            }
          }
        ]
      },
      "quiz": [
        {
          "id": "q1",
          "scenario": {
            "en": "What makes a 3-shot example set most effective?",
            "hi": "3 उदाहरणों का सेट सबसे प्रभावी कब बनता है?",
            "mr": "3 उदाहरणांचा संच सर्वात प्रभावी केव्हा ठरतो?"
          },
          "options": [
            {
              "id": "a",
              "label": {
                "en": "Diverse cases including 1 tricky/edge case in identical output format",
                "hi": "विविध मामले जिनमें 1 कठिन/एज केस समान आउटपुट प्रारूप में हो",
                "mr": "वेगवेगळी प्रकरणे ज्यात 1 कठीण/अपवाद केस सारख्याच आउटपुट स्वरूपात असेल"
              },
              "feedback": {
                "en": "Right: consistent format + edge-case diversity prevents drift.",
                "hi": "सही: एकसमान प्रारूप और विविध उदाहरण भटकाव रोकते हैं।",
                "mr": "बरोबर: एकसमान स्वरूप आणि विविध उदाहरणे चुका टाळतात."
              }
            },
            {
              "id": "b",
              "label": {
                "en": "3 nearly identical easy examples with different formats",
                "hi": "अलग-अलग प्रारूप में 3 लगभग समान आसान उदाहरण",
                "mr": "वेगवेगळ्या स्वरूपात 3 जवळपास सारखी सोपी उदाहरणे"
              },
              "feedback": {
                "en": "Wrong: inconsistent formats confuse the model.",
                "hi": "गलत: असंगत प्रारूप मॉडल को भ्रमित करते हैं।",
                "mr": "चूक: विसंगत स्वरूप मॉडेलला गोंधळात टाकते."
              }
            }
          ],
          "correctOptionId": "a"
        }
      ],
      "template": {
        "body": {
          "en": "Input: 'App crashed at checkout' -> Output: NEGATIVE | BUG\nInput: 'Love the dark mode!' -> Output: POSITIVE | UI\nInput: '[paste review]' -> Output:",
          "hi": "इनपुट: 'चेकआउट पर ऐप क्रैश हुआ' -> आउटपुट: NEGATIVE | BUG\nइनपुट: 'डार्क मोड बढ़िया है!' -> आउटपुट: POSITIVE | UI\nइनपुट: '[रिव्यू पेस्ट करें]' -> आउटपुट:",
          "mr": "इनपुट: 'चेकआउटला ॲप क्रॅश झाले' -> आउटपुट: NEGATIVE | BUG\nइनपुट: 'डार्क मोड छान आहे!' -> आउटपुट: POSITIVE | UI\nइनपुट: '[रिव्ह्यू पेस्ट करा]' -> आउटपुट:"
        },
        "variables": [
          "input",
          "constraints",
          "format"
        ]
      },
      "mission": {
        "instructions": {
          "en": "Apply 'Few-Shot: Show, Don't Tell' on a real task today and compare the output against your old prompt.",
          "hi": "आज किसी वास्तविक कार्य पर 'फ्यू-शॉट: उदाहरण दिखाएं' लागू करें और पुराने प्रॉम्प्ट से परिणाम की तुलना करें।",
          "mr": "आज एका खऱ्या कामावर 'फ्यू-शॉट: उदाहरण दाखवा' वापरा आणि जुन्या प्रॉम्प्टशी निकालाची तुलना करा."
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
          "id": "w2-l2-a",
          "type": "assemble_blocks",
          "title": {
            "en": "Assemble: Few-Shot: Show, Don't Tell",
            "hi": "क्रमबद्ध करें: फ्यू-शॉट: उदाहरण दिखाएं",
            "mr": "योग्य क्रम लावा: फ्यू-शॉट: उदाहरण दाखवा"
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
                "en": "Define task in 1 line",
                "hi": "1 पंक्ति में कार्य बताएं",
                "mr": "1 ओळीत काम सांगा"
              }
            },
            {
              "id": "b2",
              "label": {
                "en": "Provide 2–3 input->output pairs (incl. edge case)",
                "hi": "2–3 इनपुट->आउटपुट उदाहरण दें (एज केस सहित)",
                "mr": "2–3 इनपुट->आउटपुट उदाहरणे द्या (अपवादासहित)"
              }
            },
            {
              "id": "b3",
              "label": {
                "en": "Append target input with 'Output:' cue",
                "hi": "अंत में लक्ष्य इनपुट और 'आउटपुट:' लिखें",
                "mr": "शेवटी मुख्य इनपुट आणि 'आउटपुट:' लिहा"
              }
            },
            {
              "id": "trap",
              "label": {
                "en": "Mix 3 different output formats across examples",
                "hi": "उदाहरणों में 3 अलग-अलग आउटपुट प्रारूप मिलाएं",
                "mr": "उदाहरणांमध्ये 3 वेगवेगळी आउटपुट स्वरूपे मिसळा"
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
          "id": "w2-l2-f",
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
                "en": "Define task in 1 line",
                "hi": "1 पंक्ति में कार्य बताएं",
                "mr": "1 ओळीत काम सांगा"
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
                "en": "Example 1 uses JSON, Example 2 uses bullets, Example 3 uses a paragraph.",
                "hi": "उदाहरण 1 JSON में है, उदाहरण 2 बुलेट में और उदाहरण 3 पैराग्राफ में।",
                "mr": "उदाहरण 1 JSON मध्ये, उदाहरण 2 बुलेटमध्ये आणि उदाहरण 3 परिच्छेदात आहे."
              },
              "isFlaw": true,
              "feedback": {
                "en": "Wrong: inconsistent formats confuse the model.",
                "hi": "गलत: असंगत प्रारूप मॉडल को भ्रमित करते हैं।",
                "mr": "चूक: विसंगत स्वरूप मॉडेलला गोंधळात टाकते."
              }
            },
            {
              "id": "l3",
              "text": {
                "en": "Append target input with 'Output:' cue",
                "hi": "अंत में लक्ष्य इनपुट और 'आउटपुट:' लिखें",
                "mr": "शेवटी मुख्य इनपुट आणि 'आउटपुट:' लिहा"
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
            "en": "Right: consistent format + edge-case diversity prevents drift.",
            "hi": "सही: एकसमान प्रारूप और विविध उदाहरण भटकाव रोकते हैं।",
            "mr": "बरोबर: एकसमान स्वरूप आणि विविध उदाहरणे चुका टाळतात."
          }
        },
        {
          "id": "w2-l2-s",
          "type": "branching_sim",
          "title": {
            "en": "Invoice Extractor",
            "hi": "इनवॉइस एक्सट्रैक्टर",
            "mr": "इनव्हॉइस माहिती संकलन"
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
                "en": "Some receipts have no GST number. How should your few-shot examples handle it?",
                "hi": "कुछ रसीदों में GST नंबर नहीं है। आपके फ्यू-शॉट उदाहरण इसे कैसे दिखाएं?",
                "mr": "काही पावत्यांवर GST क्रमांक नाही. तुमच्या फ्यू-शॉट उदाहरणांमध्ये ते कसे दाखवाल?"
              },
              "choices": [
                {
                  "id": "c1",
                  "label": {
                    "en": "Include 1 example where GST is missing -> 'GST: NONE'",
                    "hi": "1 उदाहरण जोड़ें जहाँ GST न हो -> 'GST: NONE'",
                    "mr": "1 उदाहरण जोडा जिथे GST नसेल -> 'GST: NONE'"
                  },
                  "next": "e_ok",
                  "tokens": 0
                },
                {
                  "id": "c2",
                  "label": {
                    "en": "Only show receipts that have GST numbers",
                    "hi": "केवल वही रसीदें दिखाएं जिनमें GST नंबर है",
                    "mr": "फक्त GST क्रमांक असलेल्याच पावत्या दाखवा"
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
                "en": "Right: consistent format + edge-case diversity prevents drift.",
                "hi": "सही: एकसमान प्रारूप और विविध उदाहरण भटकाव रोकते हैं।",
                "mr": "बरोबर: एकसमान स्वरूप आणि विविध उदाहरणे चुका टाळतात."
              },
              "takeaway": {
                "en": "Examples demonstrate exact delimiter patterns and edge-case labels better than prose.",
                "hi": "उदाहरण लंबे विवरण की तुलना में सटीक पैटर्न और लेबल तुरंत सिखाते हैं।",
                "mr": "लांबलचक वर्णनापेक्षा उदाहरणे नेमका पॅटर्न आणि लेबल्स लगेच शिकवतात."
              }
            },
            {
              "id": "e_fail",
              "outcome": "wrong_answer",
              "message": {
                "en": "Wrong: inconsistent formats confuse the model.",
                "hi": "गलत: असंगत प्रारूप मॉडल को भ्रमित करते हैं।",
                "mr": "चूक: विसंगत स्वरूप मॉडेलला गोंधळात टाकते."
              },
              "takeaway": {
                "en": "Examples demonstrate exact delimiter patterns and edge-case labels better than prose.",
                "hi": "उदाहरण लंबे विवरण की तुलना में सटीक पैटर्न और लेबल तुरंत सिखाते हैं।",
                "mr": "लांबलचक वर्णनापेक्षा उदाहरणे नेमका पॅटर्न आणि लेबल्स लगेच शिकवतात."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "w2-l3",
      "world": 2,
      "order": 3,
      "lastVerified": "2026-12-17",
      "estimatedMinutes": 8,
      "title": {
        "en": "Step-by-Step Reasoning",
        "hi": "चरण-दर-चरण रीज़निंग",
        "mr": "पायरी-पायरीने रीझनिंग"
      },
      "hook": {
        "en": "A model jumps straight to the final number on a multi-step discount math problem and gets it wrong. Why?",
        "hi": "मल्टी-स्टेप डिस्काउंट गणित के सवाल पर मॉडल सीधे अंतिम संख्या बता देता है और गलत हो जाता है। क्यों?",
        "mr": "बहु-टप्प्यांच्या सवलत गणितात मॉडेल थेट अंतिम आकडा सांगते आणि चुकते. असे का होते?"
      },
      "concept": {
        "en": "Asking the model to break down intermediate steps before the final answer reduces arithmetic and logic errors.\n\n- Separate Assumptions, Calculation Steps, and Final Answer\n- Verify each intermediate total\n- Keep steps concise so context stays clean",
        "hi": "अंतिम उत्तर से पहले चरणों को लिखने को कहने से गणना और तर्क की गलतियाँ कम होती हैं।\n\n- मान्यताएं, गणना के चरण और अंतिम उत्तर अलग रखें\n- हर मध्यवर्ती योग की जांच करें\n- चरण संक्षिप्त और स्पष्ट रखें",
        "mr": "अंतिम उत्तराआधी मधल्या पायऱ्या लिहायला सांगितल्याने गणिती व तार्किक चुका कमी होतात.\n\n- गृहीतके, गणनेच्या पायऱ्या आणि अंतिम उत्तर वेगळे ठेवा\n- प्रत्येक मधली बेरीज तपासा\n- पायऱ्या थोडक्यात व स्पष्ट ठेवा"
      },
      "comparison": {
        "bad": {
          "en": "What is the final price of ₹1,200 after 15% off and 18% GST? Give number only.",
          "hi": "₹1,200 पर 15% छूट और 18% GST के बाद अंतिम कीमत क्या है? केवल संख्या दें।",
          "mr": "₹1,200 वर 15% सूट आणि 18% GST नंतर अंतिम किंमत किती? फक्त आकडा द्या."
        },
        "pro": {
          "en": "Calculate step-by-step:\n1. Discount amount (15% of 1200)\n2. Discounted subtotal\n3. 18% GST on subtotal\n4. Final payable total.\nRecheck every arithmetic step.",
          "hi": "चरण-दर-चरण गणना करें:\n1. छूट राशि (1200 का 15%)\n2. छूट के बाद उप-योग\n3. उप-योग पर 18% GST\n4. अंतिम देय राशि।\nहर गणना को दोबारा जांचें।",
          "mr": "पायरी-पायरीने गणना करा:\n1. सवलत रक्कम (1200 चे 15%)\n2. सवलतीनंतरची रक्कम\n3. त्या रकमेवर 18% GST\n4. अंतिम देय रक्कम.\nप्रत्येक बेरीज-गुणाकार पुन्हा तपासा."
        },
        "reasons": [
          {
            "technique": "structured-cot",
            "why": {
              "en": "Explicit step decomposition exposes arithmetic mistakes before the final answer is emitted.",
              "hi": "चरणबद्ध विभाजन अंतिम उत्तर से पहले ही गणना की गलती पकड़ लेता है।",
              "mr": "टप्प्याटप्प्याने मांडणी केल्याने अंतिम उत्तराआधीच गणिती चूक लक्षात येते."
            }
          }
        ]
      },
      "quiz": [
        {
          "id": "q1",
          "scenario": {
            "en": "When is step-by-step reasoning most valuable?",
            "hi": "चरण-दर-चरण रीज़निंग सबसे अधिक उपयोगी कब होती है?",
            "mr": "पायरी-पायरीने रीझनिंग सर्वात उपयुक्त केव्हा ठरते?"
          },
          "options": [
            {
              "id": "a",
              "label": {
                "en": "Multi-step math, eligibility rules, and logic comparisons",
                "hi": "मल्टी-स्टेप गणित, पात्रता नियम और तार्किक तुलना में",
                "mr": "बहु-टप्पा गणित, पात्रता नियम आणि तार्किक तुलनेत"
              },
              "feedback": {
                "en": "Right: reasoning shines on multi-condition problems.",
                "hi": "सही: जटिल बहु-शर्त प्रश्नों में रीज़निंग सबसे प्रभावी है।",
                "mr": "बरोबर: अनेक अटी असलेल्या प्रश्नांमध्ये रीझनिंग सर्वोत्तम ठरते."
              }
            },
            {
              "id": "b",
              "label": {
                "en": "Simple 1-word spelling corrections",
                "hi": "साधारण 1-शब्द वर्तनी सुधार में",
                "mr": "साध्या 1-शब्दाच्या शुद्धलेखनात"
              },
              "feedback": {
                "en": "Wrong: simple lookups do not need heavy reasoning chains.",
                "hi": "गलत: साधारण सुधार के लिए लंबी रीज़निंग की ज़रूरत नहीं।",
                "mr": "चूक: साध्या दुरुस्तीसाठी लांबलचक रीझनिंगची गरज नसते."
              }
            }
          ],
          "correctOptionId": "a"
        }
      ],
      "template": {
        "body": {
          "en": "Calculate step-by-step:\n1. Discount amount (15% of 1200)\n2. Discounted subtotal\n3. 18% GST on subtotal\n4. Final payable total.\nRecheck every arithmetic step.",
          "hi": "चरण-दर-चरण गणना करें:\n1. छूट राशि (1200 का 15%)\n2. छूट के बाद उप-योग\n3. उप-योग पर 18% GST\n4. अंतिम देय राशि।\nहर गणना को दोबारा जांचें।",
          "mr": "पायरी-पायरीने गणना करा:\n1. सवलत रक्कम (1200 चे 15%)\n2. सवलतीनंतरची रक्कम\n3. त्या रकमेवर 18% GST\n4. अंतिम देय रक्कम.\nप्रत्येक बेरीज-गुणाकार पुन्हा तपासा."
        },
        "variables": [
          "input",
          "constraints",
          "format"
        ]
      },
      "mission": {
        "instructions": {
          "en": "Apply 'Step-by-Step Reasoning' on a real task today and compare the output against your old prompt.",
          "hi": "आज किसी वास्तविक कार्य पर 'चरण-दर-चरण रीज़निंग' लागू करें और पुराने प्रॉम्प्ट से परिणाम की तुलना करें।",
          "mr": "आज एका खऱ्या कामावर 'पायरी-पायरीने रीझनिंग' वापरा आणि जुन्या प्रॉम्प्टशी निकालाची तुलना करा."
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
          "id": "w2-l3-a",
          "type": "assemble_blocks",
          "title": {
            "en": "Assemble: Step-by-Step Reasoning",
            "hi": "क्रमबद्ध करें: चरण-दर-चरण रीज़निंग",
            "mr": "योग्य क्रम लावा: पायरी-पायरीने रीझनिंग"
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
                "en": "List given numbers/rules",
                "hi": "दी गई संख्याएं/नियम सूचीबद्ध करें",
                "mr": "दिलेल्या संख्या/नियम यादीत घ्या"
              }
            },
            {
              "id": "b2",
              "label": {
                "en": "Compute each intermediate step explicitly",
                "hi": "हर मध्यवर्ती चरण की स्पष्ट गणना करें",
                "mr": "प्रत्येक मधल्या पायरीची स्पष्ट गणना करा"
              }
            },
            {
              "id": "b3",
              "label": {
                "en": "Verify & emit final answer",
                "hi": "जांचें और अंतिम उत्तर लिखें",
                "mr": "तपासा आणि अंतिम उत्तर लिहा"
              }
            },
            {
              "id": "trap",
              "label": {
                "en": "Skip all steps and guess immediately",
                "hi": "सभी चरण छोड़कर तुरंत अनुमान लगाएं",
                "mr": "सर्व पायऱ्या सोडून लगेच अंदाज लावा"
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
          "id": "w2-l3-f",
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
                "en": "List given numbers/rules",
                "hi": "दी गई संख्याएं/नियम सूचीबद्ध करें",
                "mr": "दिलेल्या संख्या/नियम यादीत घ्या"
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
                "en": "Output only the final number in 1 second without showing work.",
                "hi": "बिना गणना दिखाए 1 सेकंड में केवल अंतिम संख्या दें।",
                "mr": "कोणतीही गणना न दाखवता फक्त अंतिम संख्या द्या."
              },
              "isFlaw": true,
              "feedback": {
                "en": "Wrong: simple lookups do not need heavy reasoning chains.",
                "hi": "गलत: साधारण सुधार के लिए लंबी रीज़निंग की ज़रूरत नहीं।",
                "mr": "चूक: साध्या दुरुस्तीसाठी लांबलचक रीझनिंगची गरज नसते."
              }
            },
            {
              "id": "l3",
              "text": {
                "en": "Verify & emit final answer",
                "hi": "जांचें और अंतिम उत्तर लिखें",
                "mr": "तपासा आणि अंतिम उत्तर लिहा"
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
            "en": "Right: reasoning shines on multi-condition problems.",
            "hi": "सही: जटिल बहु-शर्त प्रश्नों में रीज़निंग सबसे प्रभावी है।",
            "mr": "बरोबर: अनेक अटी असलेल्या प्रश्नांमध्ये रीझनिंग सर्वोत्तम ठरते."
          }
        },
        {
          "id": "w2-l3-s",
          "type": "branching_sim",
          "title": {
            "en": "Scholarship Eligibility Check",
            "hi": "छात्रवृत्ति पात्रता जांच",
            "mr": "शिष्यवृत्ती पात्रता तपासणी"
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
                "en": "A scholarship has 3 conditions: income <= ₹2.5L, marks >= 75%, domicile = Maharashtra.",
                "hi": "एक छात्रवृत्ति की 3 शर्तें हैं: आय <= ₹2.5L, अंक >= 75%, निवास = महाराष्ट्र।",
                "mr": "एका शिष्यवृत्तीच्या 3 अटी आहेत: उत्पन्न <= ₹2.5L, गुण >= 75%, रहिवास = महाराष्ट्र."
              },
              "choices": [
                {
                  "id": "c1",
                  "label": {
                    "en": "Evaluate each of the 3 conditions Pass/Fail first, then decide",
                    "hi": "पहले तीनों शर्तों को Pass/Fail जांचें, फिर अंतिम निर्णय दें",
                    "mr": "आधी तिन्ही अटी Pass/Fail तपासा, मग अंतिम निर्णय द्या"
                  },
                  "next": "e_ok",
                  "tokens": 0
                },
                {
                  "id": "c2",
                  "label": {
                    "en": "Ask for a direct Yes/No without checking individual rules",
                    "hi": "बिना अलग-अलग नियम जांचे सीधा हाँ/नहीं पूछें",
                    "mr": "प्रत्येक अट न तपासता थेट होय/नाही विचारा"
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
                "en": "Right: reasoning shines on multi-condition problems.",
                "hi": "सही: जटिल बहु-शर्त प्रश्नों में रीज़निंग सबसे प्रभावी है।",
                "mr": "बरोबर: अनेक अटी असलेल्या प्रश्नांमध्ये रीझनिंग सर्वोत्तम ठरते."
              },
              "takeaway": {
                "en": "Explicit step decomposition exposes arithmetic mistakes before the final answer is emitted.",
                "hi": "चरणबद्ध विभाजन अंतिम उत्तर से पहले ही गणना की गलती पकड़ लेता है।",
                "mr": "टप्प्याटप्प्याने मांडणी केल्याने अंतिम उत्तराआधीच गणिती चूक लक्षात येते."
              }
            },
            {
              "id": "e_fail",
              "outcome": "wrong_answer",
              "message": {
                "en": "Wrong: simple lookups do not need heavy reasoning chains.",
                "hi": "गलत: साधारण सुधार के लिए लंबी रीज़निंग की ज़रूरत नहीं।",
                "mr": "चूक: साध्या दुरुस्तीसाठी लांबलचक रीझनिंगची गरज नसते."
              },
              "takeaway": {
                "en": "Explicit step decomposition exposes arithmetic mistakes before the final answer is emitted.",
                "hi": "चरणबद्ध विभाजन अंतिम उत्तर से पहले ही गणना की गलती पकड़ लेता है।",
                "mr": "टप्प्याटप्प्याने मांडणी केल्याने अंतिम उत्तराआधीच गणिती चूक लक्षात येते."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "w2-l4",
      "world": 2,
      "order": 4,
      "lastVerified": "2026-12-17",
      "estimatedMinutes": 8,
      "title": {
        "en": "Meta-Prompting",
        "hi": "मेटा-प्रॉम्प्टिंग",
        "mr": "मेटा-प्रॉम्प्टिंग"
      },
      "hook": {
        "en": "Staring at a blank prompt box for a complex task? Let AI draft and tighten the prompt specification with you.",
        "hi": "जटिल कार्य के लिए खाली प्रॉम्प्ट बॉक्स देखकर उलझन हो रही है? AI से ही बेहतर प्रॉम्प्ट ड्राफ्ट करवाएं।",
        "mr": "अवघड कामासाठी प्रॉम्प्ट कसा लिहावा सुचत नाही? AI कडूनच उत्तम प्रॉम्प्टचा मसुदा तयार करून घ्या."
      },
      "concept": {
        "en": "Meta-prompting asks the model to interview you for missing requirements and then produce a clean, reusable prompt.\n\n- Ask for 3–5 clarifying questions first\n- Specify target audience and failure modes\n- Lock the final prompt into a template",
        "hi": "मेटा-प्रॉम्प्टिंग में मॉडल पहले आपसे ज़रूरी जानकारी पूछता है और फिर एक सटीक, पुन: उपयोगी प्रॉम्प्ट बनाता है।\n\n- पहले 3–5 स्पष्टीकरण प्रश्न पूछने को कहें\n- लक्षित दर्शक और संभावित गलतियाँ बताएं\n- अंतिम प्रॉम्प्ट को टेम्पलेट में सेव करें",
        "mr": "मेटा-प्रॉम्प्टिंगमध्ये मॉडेल आधी तुमच्याकडून गरजेची माहिती विचारते आणि मग अचूक, पुन्हा वापरता येणारा प्रॉम्प्ट बनवते.\n\n- आधी 3–5 स्पष्टीकरणात्मक प्रश्न विचारायला सांगा\n- वाचक वर्ग आणि संभाव्य चुका नमूद करा\n- अंतिम प्रॉम्प्ट टेम्पलेट म्हणून जतन करा"
      },
      "comparison": {
        "bad": {
          "en": "Make a great prompt for my business.",
          "hi": "मेरे व्यवसाय के लिए एक बढ़िया प्रॉम्प्ट बनाओ।",
          "mr": "माझ्या व्यवसायासाठी एक छान प्रॉम्प्ट बनवा."
        },
        "pro": {
          "en": "I want a reusable prompt to summarize 12th Physics chapters into 1-page revision sheets. First ask me 4 short clarifying questions about format and difficulty. Wait for my answers before writing the final prompt.",
          "hi": "मुझे 12वीं फिजिक्स के अध्यायों को 1-पेज रिवीजन शीट में बदलने का प्रॉम्प्ट चाहिए। पहले प्रारूप और स्तर पर 4 संक्षिप्त प्रश्न पूछें। मेरे उत्तर के बाद ही अंतिम प्रॉम्प्ट लिखें।",
          "mr": "मला 12वी फिजिक्सचे धडे 1-पानी रिव्हिजन शीटमध्ये बदलणारा प्रॉम्प्ट हवा आहे. आधी स्वरूप व काठिण्य पातळीवर 4 छोटे प्रश्न विचारा. माझ्या उत्तरानंतरच अंतिम प्रॉम्प्ट लिहा."
        },
        "reasons": [
          {
            "technique": "clarify-before-generate",
            "why": {
              "en": "Forcing a short clarifying interview surfaces hidden constraints before generation.",
              "hi": "पहले संक्षिप्त प्रश्न पूछवाने से छिपी हुई आवश्यकताएं सामने आ जाती हैं।",
              "mr": "आधी छोटे प्रश्न विचारून घेतल्याने लपलेल्या गरजा स्पष्ट होतात."
            }
          }
        ]
      },
      "quiz": [
        {
          "id": "q1",
          "scenario": {
            "en": "Why include 'Wait for my answers before writing the final prompt'?",
            "hi": "'मेरे उत्तर की प्रतीक्षा करें' लिखना क्यों ज़रूरी है?",
            "mr": "'माझ्या उत्तराची वाट पहा' असे का लिहावे?"
          },
          "options": [
            {
              "id": "a",
              "label": {
                "en": "Stops the model from guessing assumptions and generating a generic prompt immediately",
                "hi": "मॉडल को अनुमान लगाकर तुरंत सामान्य प्रॉम्प्ट लिखने से रोकता है",
                "mr": "मॉडेलला अंदाज बांधून लगेच सामान्य प्रॉम्प्ट लिहिण्यापासून रोखते"
              },
              "feedback": {
                "en": "Right: pausing for input yields a tailored, high-precision prompt.",
                "hi": "सही: आपकी जानकारी मिलने पर सटीक और उपयोगी प्रॉम्प्ट बनता है।",
                "mr": "बरोबर: तुमची माहिती मिळाल्यावर अचूक व उपयुक्त प्रॉम्प्ट तयार होतो."
              }
            },
            {
              "id": "b",
              "label": {
                "en": "Makes the response longer for no reason",
                "hi": "उत्तर को बिना वजह लंबा बनाता है",
                "mr": "उत्तर उगाचच लांबवते"
              },
              "feedback": {
                "en": "Wrong: skipping questions leads to generic assumptions.",
                "hi": "गलत: प्रश्न छोड़ने पर मॉडल केवल सामान्य अनुमान लगाता है।",
                "mr": "चूक: प्रश्न टाळल्यास मॉडेल फक्त सामान्य अंदाज लावते."
              }
            }
          ],
          "correctOptionId": "a"
        }
      ],
      "template": {
        "body": {
          "en": "I want a reusable prompt to summarize 12th Physics chapters into 1-page revision sheets. First ask me 4 short clarifying questions about format and difficulty. Wait for my answers before writing the final prompt.",
          "hi": "मुझे 12वीं फिजिक्स के अध्यायों को 1-पेज रिवीजन शीट में बदलने का प्रॉम्प्ट चाहिए। पहले प्रारूप और स्तर पर 4 संक्षिप्त प्रश्न पूछें। मेरे उत्तर के बाद ही अंतिम प्रॉम्प्ट लिखें।",
          "mr": "मला 12वी फिजिक्सचे धडे 1-पानी रिव्हिजन शीटमध्ये बदलणारा प्रॉम्प्ट हवा आहे. आधी स्वरूप व काठिण्य पातळीवर 4 छोटे प्रश्न विचारा. माझ्या उत्तरानंतरच अंतिम प्रॉम्प्ट लिहा."
        },
        "variables": [
          "input",
          "constraints",
          "format"
        ]
      },
      "mission": {
        "instructions": {
          "en": "Apply 'Meta-Prompting' on a real task today and compare the output against your old prompt.",
          "hi": "आज किसी वास्तविक कार्य पर 'मेटा-प्रॉम्प्टिंग' लागू करें और पुराने प्रॉम्प्ट से परिणाम की तुलना करें।",
          "mr": "आज एका खऱ्या कामावर 'मेटा-प्रॉम्प्टिंग' वापरा आणि जुन्या प्रॉम्प्टशी निकालाची तुलना करा."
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
          "id": "w2-l4-a",
          "type": "assemble_blocks",
          "title": {
            "en": "Assemble: Meta-Prompting",
            "hi": "क्रमबद्ध करें: मेटा-प्रॉम्प्टिंग",
            "mr": "योग्य क्रम लावा: मेटा-प्रॉम्प्टिंग"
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
                "en": "State your end goal",
                "hi": "अपना अंतिम लक्ष्य बताएं",
                "mr": "तुमचे अंतिम ध्येय सांगा"
              }
            },
            {
              "id": "b2",
              "label": {
                "en": "Ask model for 4 clarifying questions",
                "hi": "मॉडल से 4 स्पष्टीकरण प्रश्न पूछने को कहें",
                "mr": "मॉडेलला 4 स्पष्टीकरण प्रश्न विचारायला सांगा"
              }
            },
            {
              "id": "b3",
              "label": {
                "en": "Instruct it to wait before drafting",
                "hi": "ड्राफ्ट से पहले प्रतीक्षा करने का निर्देश दें",
                "mr": "मसुद्यापूर्वी वाट पाहण्याची सूचना द्या"
              }
            },
            {
              "id": "trap",
              "label": {
                "en": "Tell it to assume all missing details",
                "hi": "सभी छूटी जानकारी अपने आप मान लेने को कहें",
                "mr": "सर्व नसलेली माहिती स्वतःच गृहीत धरायला सांगा"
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
          "id": "w2-l4-f",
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
                "en": "State your end goal",
                "hi": "अपना अंतिम लक्ष्य बताएं",
                "mr": "तुमचे अंतिम ध्येय सांगा"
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
                "en": "Don't ask me anything; just guess my audience and format.",
                "hi": "मुझसे कुछ मत पूछो; बस मेरे दर्शक और प्रारूप का अनुमान लगा लो।",
                "mr": "मला काहीही विचारू नका; फक्त वाचक आणि स्वरूपाचा अंदाज लावा."
              },
              "isFlaw": true,
              "feedback": {
                "en": "Wrong: skipping questions leads to generic assumptions.",
                "hi": "गलत: प्रश्न छोड़ने पर मॉडल केवल सामान्य अनुमान लगाता है।",
                "mr": "चूक: प्रश्न टाळल्यास मॉडेल फक्त सामान्य अंदाज लावते."
              }
            },
            {
              "id": "l3",
              "text": {
                "en": "Instruct it to wait before drafting",
                "hi": "ड्राफ्ट से पहले प्रतीक्षा करने का निर्देश दें",
                "mr": "मसुद्यापूर्वी वाट पाहण्याची सूचना द्या"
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
            "en": "Right: pausing for input yields a tailored, high-precision prompt.",
            "hi": "सही: आपकी जानकारी मिलने पर सटीक और उपयोगी प्रॉम्प्ट बनता है।",
            "mr": "बरोबर: तुमची माहिती मिळाल्यावर अचूक व उपयुक्त प्रॉम्प्ट तयार होतो."
          }
        },
        {
          "id": "w2-l4-s",
          "type": "branching_sim",
          "title": {
            "en": "Course Outline Prompt",
            "hi": "कोर्स आउटलाइन प्रॉम्प्ट",
            "mr": "कोर्स आराखडा प्रॉम्प्ट"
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
                "en": "You need a repeatable prompt for generating weekly student study plans.",
                "hi": "आपको साप्ताहिक छात्र अध्ययन योजना बनाने के लिए पुन: उपयोगी प्रॉम्प्ट चाहिए।",
                "mr": "तुम्हाला साप्ताहिक अभ्यास वेळापत्रक तयार करण्यासाठी पुन्हा वापरता येणारा प्रॉम्प्ट हवा आहे."
              },
              "choices": [
                {
                  "id": "c1",
                  "label": {
                    "en": "Run a 4-question meta-prompt interview, then lock the template",
                    "hi": "4 प्रश्नों का मेटा-प्रॉम्प्ट इंटरव्यू चलाएं और टेम्पलेट लॉक करें",
                    "mr": "4 प्रश्नांची मेटा-प्रॉम्प्ट मुलाखत घ्या आणि टेम्पलेट निश्चित करा"
                  },
                  "next": "e_ok",
                  "tokens": 0
                },
                {
                  "id": "c2",
                  "label": {
                    "en": "Use a vague 5-word prompt every week",
                    "hi": "हर सप्ताह 5 शब्दों का अस्पष्ट प्रॉम्प्ट उपयोग करें",
                    "mr": "दर आठवड्याला 5 शब्दांचा अस्पष्ट प्रॉम्प्ट वापरा"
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
                "en": "Right: pausing for input yields a tailored, high-precision prompt.",
                "hi": "सही: आपकी जानकारी मिलने पर सटीक और उपयोगी प्रॉम्प्ट बनता है।",
                "mr": "बरोबर: तुमची माहिती मिळाल्यावर अचूक व उपयुक्त प्रॉम्प्ट तयार होतो."
              },
              "takeaway": {
                "en": "Forcing a short clarifying interview surfaces hidden constraints before generation.",
                "hi": "पहले संक्षिप्त प्रश्न पूछवाने से छिपी हुई आवश्यकताएं सामने आ जाती हैं।",
                "mr": "आधी छोटे प्रश्न विचारून घेतल्याने लपलेल्या गरजा स्पष्ट होतात."
              }
            },
            {
              "id": "e_fail",
              "outcome": "wrong_answer",
              "message": {
                "en": "Wrong: skipping questions leads to generic assumptions.",
                "hi": "गलत: प्रश्न छोड़ने पर मॉडल केवल सामान्य अनुमान लगाता है।",
                "mr": "चूक: प्रश्न टाळल्यास मॉडेल फक्त सामान्य अंदाज लावते."
              },
              "takeaway": {
                "en": "Forcing a short clarifying interview surfaces hidden constraints before generation.",
                "hi": "पहले संक्षिप्त प्रश्न पूछवाने से छिपी हुई आवश्यकताएं सामने आ जाती हैं।",
                "mr": "आधी छोटे प्रश्न विचारून घेतल्याने लपलेल्या गरजा स्पष्ट होतात."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "w2-l5",
      "world": 2,
      "order": 5,
      "lastVerified": "2026-12-17",
      "estimatedMinutes": 8,
      "title": {
        "en": "Self-Critique Loops",
        "hi": "सेल्फ-क्रिटिक लूप्स",
        "mr": "सेल्फ-क्रिटिक लूप्स"
      },
      "hook": {
        "en": "First drafts from AI often hide subtle factual slips or weak openings. How do you make AI audit its own draft objectively?",
        "hi": "AI के पहले ड्राफ्ट में अक्सर छोटी गलतियाँ छिपी रहती हैं। AI से ही उसके ड्राफ्ट का निष्पक्ष ऑडिट कैसे कराएं?",
        "mr": "AI च्या पहिल्या मसुद्यात अनेकदा छोट्या चुका लपलेल्या असतात. AI कडूनच स्वतःच्या मसुद्याचे तटस्थ परीक्षण कसे करावे?"
      },
      "concept": {
        "en": "A two-pass Draft -> Rubric Critique -> Revise loop dramatically improves quality.\n\n- Give a concrete 3–5 item rubric\n- Ask for specific defects first (not praise)\n- Apply only verified fixes in Pass 2",
        "hi": "दो-चरणीय Draft -> Rubric Critique -> Revise लूप गुणवत्ता को बहुत बढ़ाता है।\n\n- 3–5 बिंदुओं का ठोस रूब्रिक दें\n- पहले विशिष्ट कमियाँ ढूँढने को कहें\n- दूसरे चरण में केवल सत्यापित सुधार लागू करें",
        "mr": "दोन टप्प्यांचा Draft -> Rubric Critique -> Revise लूप गुणवत्ता खूप सुधारतो.\n\n- 3–5 मुद्द्यांचा ठोस निकष (रूब्रिक) द्या\n- आधी नेमक्या त्रुटी शोधायला सांगा\n- दुसऱ्या टप्प्यात फक्त योग्य सुधारणा लागू करा"
      },
      "comparison": {
        "bad": {
          "en": "Make this essay better.",
          "hi": "इस निबंध को बेहतर बनाओ।",
          "mr": "हा निबंध अधिक चांगला करा."
        },
        "pro": {
          "en": "Review the draft below against 3 criteria: (1) Zero unsupported stats, (2) Active voice, (3) Under 150 words. List exact line-level issues first, then output the revised version.",
          "hi": "नीचे दिए ड्राफ्ट को 3 मानदंडों पर जांचें: (1) कोई अप्रमाणित आंकड़ा नहीं, (2) स्पष्ट सक्रिय भाषा, (3) 150 शब्दों से कम। पहले पंक्ति-वार कमियाँ लिखें, फिर संशोधित संस्करण दें।",
          "mr": "खालील मसुदा 3 निकषांवर तपासा: (1) कोणतीही अप्रमाणित आकडेवारी नको, (2) स्पष्ट भाषा, (3) 150 शब्दांच्या आत. आधी ओळीनुसार त्रुटी नोंदवा, मग सुधारित मसुदा द्या."
        },
        "reasons": [
          {
            "technique": "rubric-critique-loop",
            "why": {
              "en": "A concrete rubric stops vague rewrites and forces targeted defect removal.",
              "hi": "ठोस रूब्रिक सामान्य बदलाव की बजाय सटीक त्रुटि सुधार सुनिश्चित करता है।",
              "mr": "ठोस निकषांमुळे उगाच बदल न होता नेमक्या चुका दुरुस्त होतात."
            }
          }
        ]
      },
      "quiz": [
        {
          "id": "q1",
          "scenario": {
            "en": "What makes a self-critique prompt actually find real bugs?",
            "hi": "सेल्फ-क्रिटिक प्रॉम्प्ट असली गलतियाँ कब पकड़ता है?",
            "mr": "सेल्फ-क्रिटिक प्रॉम्प्ट खऱ्या चुका केव्हा पकडतो?"
          },
          "options": [
            {
              "id": "a",
              "label": {
                "en": "A numbered checklist of failure criteria before rewriting",
                "hi": "पुनर्लेखन से पहले विफलता मानदंडों की क्रमांकित चेकलिस्ट",
                "mr": "पुन्हा लिहिण्याआधी त्रुटींच्या निकषांची क्रमांकित यादी"
              },
              "feedback": {
                "en": "Right: explicit rubric items force critical inspection.",
                "hi": "सही: स्पष्ट रूब्रिक बिंदु गहन जांच कराते हैं।",
                "mr": "बरोबर: स्पष्ट निकष बारकाईने तपासणी करायला भाग पाडतात."
              }
            },
            {
              "id": "b",
              "label": {
                "en": "Asking 'Is this good? Please polish it'",
                "hi": "'क्या यह अच्छा है? कृपया सुधारें' पूछना",
                "mr": "'हे छान आहे का? कृपया सुधारा' असे विचारणे"
              },
              "feedback": {
                "en": "Wrong: vague polish requests invite flattering sycophancy.",
                "hi": "गलत: अस्पष्ट अनुरोध से मॉडल केवल तारीफ या सतही बदलाव करता है।",
                "mr": "चूक: अस्पष्ट विनंतीमुळे मॉडेल फक्त वरवरचे बदल करते."
              }
            }
          ],
          "correctOptionId": "a"
        }
      ],
      "template": {
        "body": {
          "en": "Review the draft below against 3 criteria: (1) Zero unsupported stats, (2) Active voice, (3) Under 150 words. List exact line-level issues first, then output the revised version.",
          "hi": "नीचे दिए ड्राफ्ट को 3 मानदंडों पर जांचें: (1) कोई अप्रमाणित आंकड़ा नहीं, (2) स्पष्ट सक्रिय भाषा, (3) 150 शब्दों से कम। पहले पंक्ति-वार कमियाँ लिखें, फिर संशोधित संस्करण दें।",
          "mr": "खालील मसुदा 3 निकषांवर तपासा: (1) कोणतीही अप्रमाणित आकडेवारी नको, (2) स्पष्ट भाषा, (3) 150 शब्दांच्या आत. आधी ओळीनुसार त्रुटी नोंदवा, मग सुधारित मसुदा द्या."
        },
        "variables": [
          "input",
          "constraints",
          "format"
        ]
      },
      "mission": {
        "instructions": {
          "en": "Apply 'Self-Critique Loops' on a real task today and compare the output against your old prompt.",
          "hi": "आज किसी वास्तविक कार्य पर 'सेल्फ-क्रिटिक लूप्स' लागू करें और पुराने प्रॉम्प्ट से परिणाम की तुलना करें।",
          "mr": "आज एका खऱ्या कामावर 'सेल्फ-क्रिटिक लूप्स' वापरा आणि जुन्या प्रॉम्प्टशी निकालाची तुलना करा."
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
          "id": "w2-l5-a",
          "type": "assemble_blocks",
          "title": {
            "en": "Assemble: Self-Critique Loops",
            "hi": "क्रमबद्ध करें: सेल्फ-क्रिटिक लूप्स",
            "mr": "योग्य क्रम लावा: सेल्फ-क्रिटिक लूप्स"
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
                "en": "Paste Draft v1",
                "hi": "ड्राफ्ट v1 पेस्ट करें",
                "mr": "मसुदा v1 पेस्ट करा"
              }
            },
            {
              "id": "b2",
              "label": {
                "en": "Provide 3-point grading rubric",
                "hi": "3-बिंदु मूल्यांकन रूब्रिक दें",
                "mr": "3-मुद्द्यांचे मूल्यांकन निकष द्या"
              }
            },
            {
              "id": "b3",
              "label": {
                "en": "List defects -> produce Draft v2",
                "hi": "कमियाँ लिखें -> ड्राफ्ट v2 बनाएं",
                "mr": "त्रुटी नोंदवा -> मसुदा v2 तयार करा"
              }
            },
            {
              "id": "trap",
              "label": {
                "en": "Ask 'Tell me why this draft is already perfect'",
                "hi": "'बताएं यह ड्राफ्ट पहले से परफेक्ट क्यों है' पूछें",
                "mr": "'हा मसुदा आधीच परिपूर्ण का आहे ते सांगा' असे विचारा"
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
          "id": "w2-l5-f",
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
                "en": "Paste Draft v1",
                "hi": "ड्राफ्ट v1 पेस्ट करें",
                "mr": "मसुदा v1 पेस्ट करा"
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
                "en": "Praise the draft first and skip mentioning minor errors.",
                "hi": "पहले ड्राफ्ट की तारीफ करें और छोटी गलतियाँ छोड़ दें।",
                "mr": "आधी मसुद्याची स्तुती करा आणि छोट्या चुका सोडून द्या."
              },
              "isFlaw": true,
              "feedback": {
                "en": "Wrong: vague polish requests invite flattering sycophancy.",
                "hi": "गलत: अस्पष्ट अनुरोध से मॉडल केवल तारीफ या सतही बदलाव करता है।",
                "mr": "चूक: अस्पष्ट विनंतीमुळे मॉडेल फक्त वरवरचे बदल करते."
              }
            },
            {
              "id": "l3",
              "text": {
                "en": "List defects -> produce Draft v2",
                "hi": "कमियाँ लिखें -> ड्राफ्ट v2 बनाएं",
                "mr": "त्रुटी नोंदवा -> मसुदा v2 तयार करा"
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
            "en": "Right: explicit rubric items force critical inspection.",
            "hi": "सही: स्पष्ट रूब्रिक बिंदु गहन जांच कराते हैं।",
            "mr": "बरोबर: स्पष्ट निकष बारकाईने तपासणी करायला भाग पाडतात."
          }
        },
        {
          "id": "w2-l5-s",
          "type": "branching_sim",
          "title": {
            "en": "Exam Notice Review",
            "hi": "परीक्षा नोटिस समीक्षा",
            "mr": "परीक्षा सूचना तपासणी"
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
                "en": "You drafted a school exam circular and want zero ambiguity before sending to 500 parents.",
                "hi": "आपने स्कूल परीक्षा परिपत्र लिखा है और 500 अभिभावकों को भेजने से पहले शून्य अस्पष्टता चाहते हैं।",
                "mr": "तुम्ही शाळेचे परीक्षा परिपत्रक लिहिले आहे आणि 500 पालकांना पाठवण्याआधी त्यात कोणतीही संदिग्धता नको आहे."
              },
              "choices": [
                {
                  "id": "c1",
                  "label": {
                    "en": "Audit against checklist: Date, Time, Venue, Contact, Word Limit",
                    "hi": "चेकलिस्ट पर ऑडिट करें: तिथि, समय, स्थान, संपर्क, शब्द सीमा",
                    "mr": "चेकलिस्टवर तपासा: तारीख, वेळ, ठिकाण, संपर्क, शब्दमर्यादा"
                  },
                  "next": "e_ok",
                  "tokens": 0
                },
                {
                  "id": "c2",
                  "label": {
                    "en": "Ask 'Does this sound nice?' and send immediately",
                    "hi": "'क्या यह अच्छा लग रहा है?' पूछें और तुरंत भेज दें",
                    "mr": "'हे वाचायला छान वाटते का?' विचारून लगेच पाठवा"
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
                "en": "Right: explicit rubric items force critical inspection.",
                "hi": "सही: स्पष्ट रूब्रिक बिंदु गहन जांच कराते हैं।",
                "mr": "बरोबर: स्पष्ट निकष बारकाईने तपासणी करायला भाग पाडतात."
              },
              "takeaway": {
                "en": "A concrete rubric stops vague rewrites and forces targeted defect removal.",
                "hi": "ठोस रूब्रिक सामान्य बदलाव की बजाय सटीक त्रुटि सुधार सुनिश्चित करता है।",
                "mr": "ठोस निकषांमुळे उगाच बदल न होता नेमक्या चुका दुरुस्त होतात."
              }
            },
            {
              "id": "e_fail",
              "outcome": "wrong_answer",
              "message": {
                "en": "Wrong: vague polish requests invite flattering sycophancy.",
                "hi": "गलत: अस्पष्ट अनुरोध से मॉडल केवल तारीफ या सतही बदलाव करता है।",
                "mr": "चूक: अस्पष्ट विनंतीमुळे मॉडेल फक्त वरवरचे बदल करते."
              },
              "takeaway": {
                "en": "A concrete rubric stops vague rewrites and forces targeted defect removal.",
                "hi": "ठोस रूब्रिक सामान्य बदलाव की बजाय सटीक त्रुटि सुधार सुनिश्चित करता है।",
                "mr": "ठोस निकषांमुळे उगाच बदल न होता नेमक्या चुका दुरुस्त होतात."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "w2-l6",
      "world": 2,
      "order": 6,
      "lastVerified": "2026-12-17",
      "estimatedMinutes": 8,
      "title": {
        "en": "Prompt Debugging (Boss: The Support Inbox)",
        "hi": "प्रॉम्प्ट डीबगिंग (बॉस: सपोर्ट इनबॉक्स)",
        "mr": "प्रॉम्प्ट डीबगिंग (बॉस: सपोर्ट इनबॉक्स)"
      },
      "hook": {
        "en": "Boss Challenge: Your automated support prompt fails on 3 out of 10 real tickets. How do you debug systematically instead of random edits?",
        "hi": "बॉस चुनौती: आपका सपोर्ट प्रॉम्प्ट 10 में से 3 असली टिकटों पर फेल हो रहा है। बिना अंदाज़े के इसे वैज्ञानिक रूप से कैसे ठीक करें?",
        "mr": "बॉस आव्हान: तुमचा सपोर्ट प्रॉम्प्ट 10 पैकी 3 खऱ्या तिकिटांवर चुकतोय. अंदाजे बदल न करता तो शास्त्रशुद्धपणे कसा दुरुस्त कराल?"
      },
      "concept": {
        "en": "Prompt debugging treats prompts like software code.\n\n- Collect 5–10 real failing inputs\n- Change ONE instruction at a time\n- Re-test ALL cases to catch regressions",
        "hi": "प्रॉम्प्ट डीबगिंग प्रॉम्प्ट को सॉफ़्टवेयर कोड की तरह जांचती है।\n\n- 5–10 वास्तविक विफल उदाहरण इकट्ठा करें\n- एक बार में केवल एक निर्देश बदलें\n- रिग्रेशन पकड़ने के लिए सभी उदाहरण दोबारा टेस्ट करें",
        "mr": "प्रॉम्प्ट डीबगिंग प्रॉम्प्टला सॉफ्टवेअर कोडप्रमाणे तपासते.\n\n- 5–10 खऱ्या चुकलेल्या केसेस गोळा करा\n- एका वेळी फक्त एकच सूचना बदला\n- जुने बरोबर केस बिघडू नयेत म्हणून सर्व पुन्हा तपासा"
      },
      "comparison": {
        "bad": {
          "en": "Rewrite the entire prompt from scratch every time 1 ticket fails.",
          "hi": "1 टिकट फेल होते ही पूरा प्रॉम्प्ट नए सिरे से बदल दें।",
          "mr": "1 तिकीट चुकले की संपूर्ण प्रॉम्प्ट नव्याने लिहा."
        },
        "pro": {
          "en": "Log failing ticket #3 -> Identify root conflict (conflicting tone rules) -> Edit only that 1 rule -> Re-run all 10 test tickets to verify 10/10 pass.",
          "hi": "विफल टिकट #3 लॉग करें -> मूल टकराव पहचानें -> केवल वही 1 नियम सुधारें -> 10/10 पास जांचने के लिए सभी 10 टिकट दोबारा चलाएं।",
          "mr": "चुकलेले तिकीट #3 नोंदवा -> मूळ विसंगती ओळखा -> फक्त तो 1 नियम बदला -> 10/10 बरोबर येण्यासाठी सर्व 10 तिकिटे पुन्हा तपासा."
        },
        "reasons": [
          {
            "technique": "regression-testing",
            "why": {
              "en": "Changing one rule and re-running a fixed test set prevents fixing one bug while creating two new ones.",
              "hi": "एक नियम बदलकर पूरे टेस्ट सेट पर जांचने से नई गलतियाँ पैदा नहीं होतीं।",
              "mr": "एकच नियम बदलून संपूर्ण चाचणी संचावर तपासल्याने नवीन चुका निर्माण होत नाहीत."
            }
          }
        ]
      },
      "quiz": [
        {
          "id": "q1",
          "scenario": {
            "en": "After fixing a prompt for Ticket #7, what must you do next?",
            "hi": "टिकट #7 के लिए प्रॉम्प्ट ठीक करने के बाद अगला कदम क्या होना चाहिए?",
            "mr": "तिकीट #7 साठी प्रॉम्प्ट दुरुस्त केल्यानंतर पुढची पायरी कोणती?"
          },
          "options": [
            {
              "id": "a",
              "label": {
                "en": "Re-test Tickets #1–#10 to ensure no previous cases broke",
                "hi": "टिकट #1–#10 दोबारा टेस्ट करें ताकि पुराने केस न टूटें",
                "mr": "जुने केस बिघडले नाहीत ना हे पाहण्यासाठी तिकीट #1–#10 पुन्हा तपासा"
              },
              "feedback": {
                "en": "Right: regression checks protect production reliability.",
                "hi": "सही: रिग्रेशन जांच से विश्वसनीयता बनी रहती है।",
                "mr": "बरोबर: रिग्रेशन चाचणीमुळे विश्वासार्हता टिकून राहते."
              }
            },
            {
              "id": "b",
              "label": {
                "en": "Deploy immediately without checking earlier tickets",
                "hi": "पिछले टिकट जांचे बिना तुरंत डिप्लॉय कर दें",
                "mr": "मागील तिकिटे न तपासता लगेच लाइव्ह करा"
              },
              "feedback": {
                "en": "Wrong: unverified edits often break previously passing inputs.",
                "hi": "गलत: बिना जांच के बदलाव पुराने सही मामलों को बिगाड़ सकते हैं।",
                "mr": "चूक: न तपासलेले बदल जुन्या बरोबर केसेसना बिघडवू शकतात."
              }
            }
          ],
          "correctOptionId": "a"
        }
      ],
      "template": {
        "body": {
          "en": "Log failing ticket #3 -> Identify root conflict (conflicting tone rules) -> Edit only that 1 rule -> Re-run all 10 test tickets to verify 10/10 pass.",
          "hi": "विफल टिकट #3 लॉग करें -> मूल टकराव पहचानें -> केवल वही 1 नियम सुधारें -> 10/10 पास जांचने के लिए सभी 10 टिकट दोबारा चलाएं।",
          "mr": "चुकलेले तिकीट #3 नोंदवा -> मूळ विसंगती ओळखा -> फक्त तो 1 नियम बदला -> 10/10 बरोबर येण्यासाठी सर्व 10 तिकिटे पुन्हा तपासा."
        },
        "variables": [
          "input",
          "constraints",
          "format"
        ]
      },
      "mission": {
        "instructions": {
          "en": "Apply 'Prompt Debugging (Boss: The Support Inbox)' on a real task today and compare the output against your old prompt.",
          "hi": "आज किसी वास्तविक कार्य पर 'प्रॉम्प्ट डीबगिंग (बॉस: सपोर्ट इनबॉक्स)' लागू करें और पुराने प्रॉम्प्ट से परिणाम की तुलना करें।",
          "mr": "आज एका खऱ्या कामावर 'प्रॉम्प्ट डीबगिंग (बॉस: सपोर्ट इनबॉक्स)' वापरा आणि जुन्या प्रॉम्प्टशी निकालाची तुलना करा."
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
          "id": "w2-l6-a",
          "type": "assemble_blocks",
          "title": {
            "en": "Assemble: Prompt Debugging (Boss: The Support Inbox)",
            "hi": "क्रमबद्ध करें: प्रॉम्प्ट डीबगिंग (बॉस: सपोर्ट इनबॉक्स)",
            "mr": "योग्य क्रम लावा: प्रॉम्प्ट डीबगिंग (बॉस: सपोर्ट इनबॉक्स)"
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
                "en": "Save 5–10 failing real tickets",
                "hi": "5–10 विफल असली टिकट सेव करें",
                "mr": "5–10 चुकलेली खरी तिकिटे जतन करा"
              }
            },
            {
              "id": "b2",
              "label": {
                "en": "Isolate & edit 1 conflicting rule",
                "hi": "1 विरोधाभासी नियम पहचानें और सुधारें",
                "mr": "1 विसंगत नियम वेगळा करून बदला"
              }
            },
            {
              "id": "b3",
              "label": {
                "en": "Re-run full test set for regressions",
                "hi": "रिग्रेशन के लिए पूरा टेस्ट सेट दोबारा चलाएं",
                "mr": "संपूर्ण चाचणी संच पुन्हा चालवून तपासा"
              }
            },
            {
              "id": "trap",
              "label": {
                "en": "Add 5 contradictory rules at once",
                "hi": "एक साथ 5 परस्पर विरोधी नियम जोड़ दें",
                "mr": "एकाच वेळी 5 परस्परविरोधी नियम जोडा"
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
          "id": "w2-l6-f",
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
                "en": "Save 5–10 failing real tickets",
                "hi": "5–10 विफल असली टिकट सेव करें",
                "mr": "5–10 चुकलेली खरी तिकिटे जतन करा"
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
                "en": "Add 'Be super brief' at top and 'Explain every detail thoroughly' at bottom.",
                "hi": "ऊपर 'बहुत संक्षिप्त रहें' और नीचे 'हर विवरण विस्तार से समझाएं' लिखें।",
                "mr": "वर 'खूप थोडक्यात लिहा' आणि खाली 'प्रत्येक तपशील सविस्तर सांगा' असे लिहा."
              },
              "isFlaw": true,
              "feedback": {
                "en": "Wrong: unverified edits often break previously passing inputs.",
                "hi": "गलत: बिना जांच के बदलाव पुराने सही मामलों को बिगाड़ सकते हैं।",
                "mr": "चूक: न तपासलेले बदल जुन्या बरोबर केसेसना बिघडवू शकतात."
              }
            },
            {
              "id": "l3",
              "text": {
                "en": "Re-run full test set for regressions",
                "hi": "रिग्रेशन के लिए पूरा टेस्ट सेट दोबारा चलाएं",
                "mr": "संपूर्ण चाचणी संच पुन्हा चालवून तपासा"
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
            "en": "Right: regression checks protect production reliability.",
            "hi": "सही: रिग्रेशन जांच से विश्वसनीयता बनी रहती है।",
            "mr": "बरोबर: रिग्रेशन चाचणीमुळे विश्वासार्हता टिकून राहते."
          }
        },
        {
          "id": "w2-l6-s",
          "type": "branching_sim",
          "title": {
            "en": "Boss: The Support Inbox",
            "hi": "बॉस: सपोर्ट इनबॉक्स",
            "mr": "बॉस: सपोर्ट इनबॉक्स"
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
                "en": "A high-priority billing refund ticket is misrouted as General Inquiry after your last edit.",
                "hi": "आपके पिछले बदलाव के बाद एक ज़रूरी बिलिंग रिफंड टिकट गलत श्रेणी में चला गया है।",
                "mr": "तुमच्या शेवटच्या बदलानंतर एक महत्त्वाचे बिलिंग रिफंड तिकीट चुकीच्या गटात गेले आहे."
              },
              "choices": [
                {
                  "id": "c1",
                  "label": {
                    "en": "Diff the last prompt edit, fix the routing rule, and re-test all 10 inbox tickets",
                    "hi": "पिछले बदलाव की तुलना करें, रूटिंग नियम सुधारें और सभी 10 टिकट फिर जांचें",
                    "mr": "शेवटच्या बदलाची तुलना करा, रूटिंग नियम सुधारा आणि सर्व 10 तिकिटे पुन्हा तपासा"
                  },
                  "next": "e_ok",
                  "tokens": 0
                },
                {
                  "id": "c2",
                  "label": {
                    "en": "Add 'ALWAYS USE BILLING' at the top of the prompt",
                    "hi": "प्रॉम्प्ट के ऊपर 'हमेशा BILLING चुनें' जोड़ दें",
                    "mr": "प्रॉम्प्टच्या वर 'नेहमी BILLING निवडा' असे जोडा"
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
                "en": "Right: regression checks protect production reliability.",
                "hi": "सही: रिग्रेशन जांच से विश्वसनीयता बनी रहती है।",
                "mr": "बरोबर: रिग्रेशन चाचणीमुळे विश्वासार्हता टिकून राहते."
              },
              "takeaway": {
                "en": "Changing one rule and re-running a fixed test set prevents fixing one bug while creating two new ones.",
                "hi": "एक नियम बदलकर पूरे टेस्ट सेट पर जांचने से नई गलतियाँ पैदा नहीं होतीं।",
                "mr": "एकच नियम बदलून संपूर्ण चाचणी संचावर तपासल्याने नवीन चुका निर्माण होत नाहीत."
              }
            },
            {
              "id": "e_fail",
              "outcome": "wrong_answer",
              "message": {
                "en": "Wrong: unverified edits often break previously passing inputs.",
                "hi": "गलत: बिना जांच के बदलाव पुराने सही मामलों को बिगाड़ सकते हैं।",
                "mr": "चूक: न तपासलेले बदल जुन्या बरोबर केसेसना बिघडवू शकतात."
              },
              "takeaway": {
                "en": "Changing one rule and re-running a fixed test set prevents fixing one bug while creating two new ones.",
                "hi": "एक नियम बदलकर पूरे टेस्ट सेट पर जांचने से नई गलतियाँ पैदा नहीं होतीं।",
                "mr": "एकच नियम बदलून संपूर्ण चाचणी संचावर तपासल्याने नवीन चुका निर्माण होत नाहीत."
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
    window.AI_LAB_WORLDS[2] = WORLD_2_V2;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = WORLD_2_V2;
  }
})();
