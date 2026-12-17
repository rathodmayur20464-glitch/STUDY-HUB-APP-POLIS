/* ============================================================================
   Study Hub — AI Learning World 7 (Trilingual EN | HI | MR · schemaVersion 2.0)
   100% Compatible with ai-lab.js · Zero Supabase · Zero Emojis · jsDelivr Ready
   ============================================================================ */
(function () {
  'use strict';
  const WORLD_7_V2 = {
  "schemaVersion": "2.0",
  "world": {
    "id": 7,
    "title": {
      "en": "Pro Builder Track: Evals & Hardening",
      "hi": "प्रो बिल्डर ट्रैक: इवैल और हार्डनिंग",
      "mr": "प्रो बिल्डर ट्रॅक: इव्हॅल्स आणि सुरक्षा"
    },
    "outcome": {
      "en": "Measure, defend and harden production agents with structured outputs, MCP and eval suites.",
      "hi": "इवैल सूट, MCP और सुरक्षित गार्डरेल्स से प्रोडक्शन एजेंट्स को मज़बूत बनाएं।",
      "mr": "इव्हॅल सूट, MCP आणि कडक सुरक्षा नियमांनी प्रोडक्शन एजंट्स मजबूत करा."
    }
  },
  "lessons": [
    {
      "id": "w7-l1",
      "world": 7,
      "order": 1,
      "lastVerified": "2026-12-17",
      "estimatedMinutes": 8,
      "title": {
        "en": "Reliable Structured Outputs",
        "hi": "विश्वसनीय संरचित आउटपुट",
        "mr": "विश्वासार्ह संरचित आउटपुट"
      },
      "hook": {
        "en": "How do production teams achieve 99.9% valid JSON across thousands of daily AI calls?",
        "hi": "प्रोडक्शन टीमें रोज़ाना हज़ारों AI कॉल में 99.9% वैध JSON कैसे सुनिश्चित करती हैं?",
        "mr": "प्रोडक्शन टीम्स दररोज हजारो AI कॉल्समध्ये 99.9% वैध JSON कसे सुनिश्चित करतात?"
      },
      "concept": {
        "en": "Combine Schema Enforcement + Runtime Validation + Repair Fallback.\n\n- Use strict JSON Schema mode when supported\n- Validate types/enums in application code\n- On schema failure, run 1 targeted repair pass or safe fallback",
        "hi": "स्कीमा एनफोर्समेंट + रनटाइम वैलिडेशन + रिपेयर फ़ॉलबैक को जोड़ें।\n\n- सख्त JSON स्कीमा मोड उपयोग करें\n- एप्लिकेशन कोड में टाइप/एनम जांचें\n- त्रुटि पर 1 रिपेयर पास या सुरक्षित फ़ॉलबैक दें",
        "mr": "स्कीमा एन्फोर्समेंट + रनटाइम पडताळणी + रिपेअर फॉलबॅक एकत्र करा.\n\n- काटेकोर JSON स्कीमा मोड वापरा\n- ॲप कोडमध्ये टाइप/एनम तपासा\n- त्रुटी आल्यास 1 रिपेअर टप्पा किंवा सुरक्षित फॉलबॅक द्या"
      },
      "comparison": {
        "bad": {
          "en": "Assume every LLM response has valid JSON and crash if a key is missing.",
          "hi": "मान लें कि हर LLM उत्तर वैध JSON है और कुंजी न मिलने पर क्रैश हो जाए।",
          "mr": "प्रत्येक LLM उत्तर वैध JSON आहे असे गृहीत धरा आणि की नसल्यास क्रॅश होऊ द्या."
        },
        "pro": {
          "en": "Enforce JSON Schema -> Validate required keys & ranges -> If invalid, trigger 1 repair prompt or return graceful fallback object.",
          "hi": "JSON स्कीमा लागू करें -> आवश्यक कुंजियाँ जांचें -> अमान्य होने पर 1 रिपेयर पास या सुरक्षित फ़ॉलबैक दें।",
          "mr": "JSON स्कीमा लागू करा -> आवश्यक की तपासा -> अवैध असल्यास 1 रिपेअर पास किंवा सुरक्षित फॉलबॅक द्या."
        },
        "reasons": [
          {
            "technique": "schema-plus-validator",
            "why": {
              "en": "Defense-in-depth validation ensures malformed outputs never crash client apps.",
              "hi": "दोहरी वैलिडेशन सुनिश्चित करती है कि गलत आउटपुट कभी ऐप क्रैश न करे।",
              "mr": "दुहेरी पडताळणीमुळे चुकीचे आउटपुट कधीही ॲप क्रॅश करत नाही."
            }
          }
        ]
      },
      "quiz": [
        {
          "id": "q1",
          "scenario": {
            "en": "What should happen if an LLM returns malformed JSON in production?",
            "hi": "प्रोडक्शन में खराब JSON आने पर क्या होना चाहिए?",
            "mr": "प्रोडक्शनमध्ये चुकीचे JSON आल्यास काय व्हावे?"
          },
          "options": [
            {
              "id": "a",
              "label": {
                "en": "Catch safely, attempt at most 1 repair pass, else fall back cleanly",
                "hi": "सुरक्षित रूप से पकड़ें, अधिकतम 1 रिपेयर पास करें या साफ़ फ़ॉलबैक दें",
                "mr": "सुरक्षितपणे पकडा, कमाल 1 रिपेअर पास करा किंवा स्वच्छ फॉलबॅक द्या"
              },
              "feedback": {
                "en": "Right: graceful degradation protects UX and security.",
                "hi": "सही: सुरक्षित फ़ॉलबैक UX और सुरक्षा दोनों बचाता है।",
                "mr": "बरोबर: सुरक्षित फॉलबॅक UX आणि सुरक्षितता दोन्ही जपतो."
              }
            },
            {
              "id": "b",
              "label": {
                "en": "Expose the raw Python traceback to the user",
                "hi": "यूज़र को कच्चा Python ट्रेसबैक दिखाएं",
                "mr": "वापरकर्त्याला कच्चा Python ट्रेसबॅक दाखवा"
              },
              "feedback": {
                "en": "Wrong: never leak internal tracebacks or crash the UI.",
                "hi": "गलत: कभी भी ट्रेसबैक लीक न करें और UI क्रैश न होने दें।",
                "mr": "चूक: कधीही ट्रेसबॅक लीक करू नका आणि UI क्रॅश होऊ देऊ नका."
              }
            }
          ],
          "correctOptionId": "a"
        }
      ],
      "template": {
        "body": {
          "en": "Enforce JSON Schema -> Validate required keys & ranges -> If invalid, trigger 1 repair prompt or return graceful fallback object.",
          "hi": "JSON स्कीमा लागू करें -> आवश्यक कुंजियाँ जांचें -> अमान्य होने पर 1 रिपेयर पास या सुरक्षित फ़ॉलबैक दें।",
          "mr": "JSON स्कीमा लागू करा -> आवश्यक की तपासा -> अवैध असल्यास 1 रिपेअर पास किंवा सुरक्षित फॉलबॅक द्या."
        },
        "variables": [
          "input",
          "constraints",
          "format"
        ]
      },
      "mission": {
        "instructions": {
          "en": "Apply 'Reliable Structured Outputs' on a real task today and compare the output against your old prompt.",
          "hi": "आज किसी वास्तविक कार्य पर 'विश्वसनीय संरचित आउटपुट' लागू करें और पुराने प्रॉम्प्ट से परिणाम की तुलना करें।",
          "mr": "आज एका खऱ्या कामावर 'विश्वासार्ह संरचित आउटपुट' वापरा आणि जुन्या प्रॉम्प्टशी निकालाची तुलना करा."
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
          "id": "w7-l1-a",
          "type": "assemble_blocks",
          "title": {
            "en": "Assemble: Reliable Structured Outputs",
            "hi": "क्रमबद्ध करें: विश्वसनीय संरचित आउटपुट",
            "mr": "योग्य क्रम लावा: विश्वासार्ह संरचित आउटपुट"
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
                "en": "Enable strict JSON schema",
                "hi": "सख्त JSON स्कीमा चालू करें",
                "mr": "काटेकोर JSON स्कीमा सुरू करा"
              }
            },
            {
              "id": "b2",
              "label": {
                "en": "Validate types in app code",
                "hi": "ऐप कोड में टाइप वैलिडेट करें",
                "mr": "ॲप कोडमध्ये टाइप तपासा"
              }
            },
            {
              "id": "b3",
              "label": {
                "en": "Bounded 1-step repair or fallback",
                "hi": "1-चरण रिपेयर या सुरक्षित फ़ॉलबैक",
                "mr": "1-टप्पा रिपेअर किंवा सुरक्षित फॉलबॅक"
              }
            },
            {
              "id": "trap",
              "label": {
                "en": "Expose raw stack trace to users",
                "hi": "यूज़र को कच्चा स्टैक ट्रेस दिखाएं",
                "mr": "वापरकर्त्याला कच्चा स्टॅक ट्रेस दाखवा"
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
          "id": "w7-l1-f",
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
                "en": "Enable strict JSON schema",
                "hi": "सख्त JSON स्कीमा चालू करें",
                "mr": "काटेकोर JSON स्कीमा सुरू करा"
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
                "en": "Skip runtime validation because schema mode is 'probably enough'.",
                "hi": "रनटाइम वैलिडेशन छोड़ दें क्योंकि स्कीमा मोड 'शायद काफी है'।",
                "mr": "रनटाइम तपासणी सोडा कारण स्कीमा मोड 'कदाचित पुरेसे आहे'."
              },
              "isFlaw": true,
              "feedback": {
                "en": "Wrong: never leak internal tracebacks or crash the UI.",
                "hi": "गलत: कभी भी ट्रेसबैक लीक न करें और UI क्रैश न होने दें।",
                "mr": "चूक: कधीही ट्रेसबॅक लीक करू नका आणि UI क्रॅश होऊ देऊ नका."
              }
            },
            {
              "id": "l3",
              "text": {
                "en": "Bounded 1-step repair or fallback",
                "hi": "1-चरण रिपेयर या सुरक्षित फ़ॉलबैक",
                "mr": "1-टप्पा रिपेअर किंवा सुरक्षित फॉलबॅक"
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
            "en": "Right: graceful degradation protects UX and security.",
            "hi": "सही: सुरक्षित फ़ॉलबैक UX और सुरक्षा दोनों बचाता है।",
            "mr": "बरोबर: सुरक्षित फॉलबॅक UX आणि सुरक्षितता दोन्ही जपतो."
          }
        },
        {
          "id": "w7-l1-s",
          "type": "branching_sim",
          "title": {
            "en": "Schema Failure Recovery",
            "hi": "स्कीमा विफलता रिकवरी",
            "mr": "स्कीमा अपयश रिकव्हरी"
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
                "en": "One out of 500 JSON responses is missing the `options` array.",
                "hi": "500 में से 1 JSON उत्तर में `options` ऐरे गायब है।",
                "mr": "500 पैकी 1 JSON उत्तरात `options` अ‍ॅरे गायब आहे."
              },
              "choices": [
                {
                  "id": "c1",
                  "label": {
                    "en": "Catch in validator, reject malformed item, log metric, and fall back safely",
                    "hi": "वैलिडेटर में पकड़ें, लॉग करें और सुरक्षित फ़ॉलबैक दिखाएं",
                    "mr": "व्हॅलिडेटरमध्ये पकडा, लॉग करा आणि सुरक्षित फॉलबॅक दाखवा"
                  },
                  "next": "e_ok",
                  "tokens": 0
                },
                {
                  "id": "c2",
                  "label": {
                    "en": "Render `undefined` buttons to the student",
                    "hi": "छात्र को `undefined` बटन दिखाएं",
                    "mr": "विद्यार्थ्याला `undefined` बटणे दाखवा"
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
                "en": "Right: graceful degradation protects UX and security.",
                "hi": "सही: सुरक्षित फ़ॉलबैक UX और सुरक्षा दोनों बचाता है।",
                "mr": "बरोबर: सुरक्षित फॉलबॅक UX आणि सुरक्षितता दोन्ही जपतो."
              },
              "takeaway": {
                "en": "Defense-in-depth validation ensures malformed outputs never crash client apps.",
                "hi": "दोहरी वैलिडेशन सुनिश्चित करती है कि गलत आउटपुट कभी ऐप क्रैश न करे।",
                "mr": "दुहेरी पडताळणीमुळे चुकीचे आउटपुट कधीही ॲप क्रॅश करत नाही."
              }
            },
            {
              "id": "e_fail",
              "outcome": "wrong_answer",
              "message": {
                "en": "Wrong: never leak internal tracebacks or crash the UI.",
                "hi": "गलत: कभी भी ट्रेसबैक लीक न करें और UI क्रैश न होने दें।",
                "mr": "चूक: कधीही ट्रेसबॅक लीक करू नका आणि UI क्रॅश होऊ देऊ नका."
              },
              "takeaway": {
                "en": "Defense-in-depth validation ensures malformed outputs never crash client apps.",
                "hi": "दोहरी वैलिडेशन सुनिश्चित करती है कि गलत आउटपुट कभी ऐप क्रैश न करे।",
                "mr": "दुहेरी पडताळणीमुळे चुकीचे आउटपुट कधीही ॲप क्रॅश करत नाही."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "w7-l2",
      "world": 7,
      "order": 2,
      "lastVerified": "2026-12-17",
      "estimatedMinutes": 8,
      "title": {
        "en": "Chunking Failures",
        "hi": "चंकिंग विफलताएं",
        "mr": "चंकिंग अपयश"
      },
      "hook": {
        "en": "Why did your RAG bot miss an answer that was clearly sitting on Page 12 of the PDF?",
        "hi": "आपके RAG बॉट ने वह उत्तर क्यों छोड़ दिया जो PDF के पेज 12 पर साफ़ लिखा था?",
        "mr": "PDF च्या पान 12 वर स्पष्ट असलेले उत्तर तुमच्या RAG बॉटने का सोडले?"
      },
      "concept": {
        "en": "Bad chunking splits headings away from their tables or cuts rules in half.\n\n- Chunk by logical headings/sections, not blind character counts\n- Add 10–15% overlap between adjacent chunks\n- Attach document title & heading to every chunk",
        "hi": "खराब चंकिंग शीर्षकों को तालिकाओं से अलग कर देती है या नियम बीच में काट देती है।\n\n- तार्किक शीर्षकों के आधार पर चंकिंग करें\n- आसन्न चंक्स में 10–15% ओवरलैप रखें\n- हर चंक में दस्तावेज़ और शीर्षक मेटाडेटा जोड़ें",
        "mr": "चुकीचे चंकिंग शीर्षक आणि तक्ते वेगळे करते किंवा नियम अर्ध्यावर तोडते.\n\n- तार्किक शीर्षकांनुसार चंकिंग करा\n- शेजारच्या चंक्समध्ये 10–15% ओव्हरलॅप ठेवा\n- प्रत्येक चंकला दस्तऐवज व शीर्षक मेटाडेटा जोडा"
      },
      "comparison": {
        "bad": {
          "en": "Cut every 200 characters blindly across tables and headings.",
          "hi": "तालिकाओं और शीर्षकों के बीच हर 200 अक्षर पर आंख बंद करके काट दें।",
          "mr": "तक्ते आणि शीर्षकांच्या मधेच प्रत्येक 200 अक्षरांवर तोडून टाका."
        },
        "pro": {
          "en": "Chunk by Markdown/PDF section headings (300–500 tokens) with 50-token overlap, keeping tables intact and prepending `Doc > Section`.",
          "hi": "सेक्शन शीर्षकों के आधार पर चंक बनाएं (300–500 टोकन), 50-टोकन ओवरलैप रखें और तालिकाएं अखंड रखें।",
          "mr": "विभाग शीर्षकांनुसार चंक करा (300–500 टोकन), 50-टोकन ओव्हरलॅप ठेवा आणि तक्ते अखंड ठेवा."
        },
        "reasons": [
          {
            "technique": "semantic-chunking",
            "why": {
              "en": "Preserving section headers and table integrity keeps retrieval accurate.",
              "hi": "शीर्षक और तालिका अखंड रखने से रिट्रीवल सटीक रहता है।",
              "mr": "शीर्षके व तक्ते अखंड ठेवल्याने रिट्रीव्हल अचूक राहते."
            }
          }
        ]
      },
      "quiz": [
        {
          "id": "q1",
          "scenario": {
            "en": "Why prepend the chapter/section title to every chunk?",
            "hi": "हर चंक की शुरुआत में अध्याय/सेक्शन शीर्षक क्यों जोड़ें?",
            "mr": "प्रत्येक चंकच्या सुरुवातीला धडा/विभाग शीर्षक का जोडावे?"
          },
          "options": [
            {
              "id": "a",
              "label": {
                "en": "So standalone chunks never lose context about which topic or rule they belong to",
                "hi": "ताकि अलग चंक यह न भूले कि वह किस विषय या नियम से जुड़ा है",
                "mr": "जेणेकरून सुट्या चंकचा विषय किंवा नियम हरवणार नाही"
              },
              "feedback": {
                "en": "Right: contextual headers prevent orphaned paragraphs.",
                "hi": "सही: संदर्भ शीर्षक से हर पैराग्राफ का अर्थ सुरक्षित रहता है।",
                "mr": "बरोबर: संदर्भ शीर्षकामुळे प्रत्येक परिच्छेदाचा अर्थ अबाधित राहतो."
              }
            },
            {
              "id": "b",
              "label": {
                "en": "To make every chunk longer",
                "hi": "हर चंक को लंबा बनाने के लिए",
                "mr": "प्रत्येक चंक लांब करण्यासाठी"
              },
              "feedback": {
                "en": "Wrong: the goal is semantic clarity, not length.",
                "hi": "गलत: उद्देश्य अर्थ की स्पष्टता है, लंबाई नहीं।",
                "mr": "चूक: उद्देश अर्थाची स्पष्टता आहे, लांबी नाही."
              }
            }
          ],
          "correctOptionId": "a"
        }
      ],
      "template": {
        "body": {
          "en": "Chunk by Markdown/PDF section headings (300–500 tokens) with 50-token overlap, keeping tables intact and prepending `Doc > Section`.",
          "hi": "सेक्शन शीर्षकों के आधार पर चंक बनाएं (300–500 टोकन), 50-टोकन ओवरलैप रखें और तालिकाएं अखंड रखें।",
          "mr": "विभाग शीर्षकांनुसार चंक करा (300–500 टोकन), 50-टोकन ओव्हरलॅप ठेवा आणि तक्ते अखंड ठेवा."
        },
        "variables": [
          "input",
          "constraints",
          "format"
        ]
      },
      "mission": {
        "instructions": {
          "en": "Apply 'Chunking Failures' on a real task today and compare the output against your old prompt.",
          "hi": "आज किसी वास्तविक कार्य पर 'चंकिंग विफलताएं' लागू करें और पुराने प्रॉम्प्ट से परिणाम की तुलना करें।",
          "mr": "आज एका खऱ्या कामावर 'चंकिंग अपयश' वापरा आणि जुन्या प्रॉम्प्टशी निकालाची तुलना करा."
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
          "id": "w7-l2-a",
          "type": "assemble_blocks",
          "title": {
            "en": "Assemble: Chunking Failures",
            "hi": "क्रमबद्ध करें: चंकिंग विफलताएं",
            "mr": "योग्य क्रम लावा: चंकिंग अपयश"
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
                "en": "Split by logical headings",
                "hi": "तार्किक शीर्षकों पर बांटें",
                "mr": "तार्किक शीर्षकांवर विभाजन करा"
              }
            },
            {
              "id": "b2",
              "label": {
                "en": "Keep tables intact",
                "hi": "तालिकाएं अखंड रखें",
                "mr": "तक्ते अखंड ठेवा"
              }
            },
            {
              "id": "b3",
              "label": {
                "en": "Prepend Doc > Section header",
                "hi": "दस्तावेज़ > सेक्शन हेडर जोड़ें",
                "mr": "दस्तऐवज > विभाग हेडर जोडा"
              }
            },
            {
              "id": "trap",
              "label": {
                "en": "Slice tables randomly in half",
                "hi": "तालिकाओं को बीच से रैंडम काट दें",
                "mr": "तक्त्यांचे मधेच रँडम तुकडे करा"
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
          "id": "w7-l2-f",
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
                "en": "Split by logical headings",
                "hi": "तार्किक शीर्षकों पर बांटें",
                "mr": "तार्किक शीर्षकांवर विभाजन करा"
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
                "en": "Drop all table headers so only raw numbers remain in Chunk 2.",
                "hi": "सभी तालिका हेडर हटा दें ताकि चंक 2 में केवल संख्याएं बचें।",
                "mr": "सर्व तक्ता हेडर्स काढा जेणेकरून चंक 2 मध्ये फक्त आकडे राहतील."
              },
              "isFlaw": true,
              "feedback": {
                "en": "Wrong: the goal is semantic clarity, not length.",
                "hi": "गलत: उद्देश्य अर्थ की स्पष्टता है, लंबाई नहीं।",
                "mr": "चूक: उद्देश अर्थाची स्पष्टता आहे, लांबी नाही."
              }
            },
            {
              "id": "l3",
              "text": {
                "en": "Prepend Doc > Section header",
                "hi": "दस्तावेज़ > सेक्शन हेडर जोड़ें",
                "mr": "दस्तऐवज > विभाग हेडर जोडा"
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
            "en": "Right: contextual headers prevent orphaned paragraphs.",
            "hi": "सही: संदर्भ शीर्षक से हर पैराग्राफ का अर्थ सुरक्षित रहता है।",
            "mr": "बरोबर: संदर्भ शीर्षकामुळे प्रत्येक परिच्छेदाचा अर्थ अबाधित राहतो."
          }
        },
        {
          "id": "w7-l2-s",
          "type": "branching_sim",
          "title": {
            "en": "Table Retrieval Fix",
            "hi": "तालिका रिट्रीवल सुधार",
            "mr": "तक्ता रिट्रीव्हल दुरुस्ती"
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
                "en": "Chunk 2 has '18 marks | 5m 30s' without saying whether it is Male 1600m or Female 800m.",
                "hi": "चंक 2 में '18 अंक | 5m 30s' है पर यह नहीं लिखा कि यह किस स्पर्धा का है।",
                "mr": "चंक 2 मध्ये '18 गुण | 5m 30s' आहे पण कोणत्या स्पर्धेचे आहे ते नाही."
              },
              "choices": [
                {
                  "id": "c1",
                  "label": {
                    "en": "Keep table header + event title prepended to every table chunk",
                    "hi": "हर तालिका चंक में हेडर और स्पर्धा शीर्षक साथ रखें",
                    "mr": "प्रत्येक तक्ता चंकमध्ये हेडर आणि स्पर्धेचे नाव सोबत ठेवा"
                  },
                  "next": "e_ok",
                  "tokens": 0
                },
                {
                  "id": "c2",
                  "label": {
                    "en": "Let the LLM guess which gender it applies to",
                    "hi": "LLM से अनुमान लगवाएं",
                    "mr": "LLM ला अंदाज लावू द्या"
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
                "en": "Right: contextual headers prevent orphaned paragraphs.",
                "hi": "सही: संदर्भ शीर्षक से हर पैराग्राफ का अर्थ सुरक्षित रहता है।",
                "mr": "बरोबर: संदर्भ शीर्षकामुळे प्रत्येक परिच्छेदाचा अर्थ अबाधित राहतो."
              },
              "takeaway": {
                "en": "Preserving section headers and table integrity keeps retrieval accurate.",
                "hi": "शीर्षक और तालिका अखंड रखने से रिट्रीवल सटीक रहता है।",
                "mr": "शीर्षके व तक्ते अखंड ठेवल्याने रिट्रीव्हल अचूक राहते."
              }
            },
            {
              "id": "e_fail",
              "outcome": "wrong_answer",
              "message": {
                "en": "Wrong: the goal is semantic clarity, not length.",
                "hi": "गलत: उद्देश्य अर्थ की स्पष्टता है, लंबाई नहीं।",
                "mr": "चूक: उद्देश अर्थाची स्पष्टता आहे, लांबी नाही."
              },
              "takeaway": {
                "en": "Preserving section headers and table integrity keeps retrieval accurate.",
                "hi": "शीर्षक और तालिका अखंड रखने से रिट्रीवल सटीक रहता है।",
                "mr": "शीर्षके व तक्ते अखंड ठेवल्याने रिट्रीव्हल अचूक राहते."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "w7-l3",
      "world": 7,
      "order": 3,
      "lastVerified": "2026-12-17",
      "estimatedMinutes": 8,
      "title": {
        "en": "Grounding & Refusal",
        "hi": "ग्राउंडिंग और अस्वीकृति",
        "mr": "ग्राउंडिंग आणि नकार"
      },
      "hook": {
        "en": "A great production AI is measured as much by what it REFUSES to guess as by what it answers.",
        "hi": "उत्कृष्ट प्रोडक्शन AI की पहचान इस बात से भी होती है कि वह कब ईमानदारी से अनुमान लगाने से मना करता है।",
        "mr": "उत्तम प्रोडक्शन AI ची ओळख ते केव्हा प्रामाणिकपणे अंदाज लावण्यास नकार देते यावरूनही होते."
      },
      "concept": {
        "en": "Grounding + Refusal Calibration:\n\n- Require inline citations for every factual claim\n- Test unanswerable questions in your eval suite\n- Reward honest 'Not in provided sources' responses",
        "hi": "ग्राउंडिंग और अस्वीकृति कैलिब्रेशन:\n\n- हर तथ्यात्मक दावे के लिए उद्धरण अनिवार्य करें\n- इवैल सूट में अनुत्तरनीय प्रश्न शामिल करें\n- ईमानदार 'स्रोत में नहीं' उत्तर को सही मानें",
        "mr": "ग्राउंडिंग व नकार संतुलन:\n\n- प्रत्येक तथ्यात्मक दाव्यासाठी संदर्भ सक्तीचे करा\n- इव्हॅल सूटमध्ये उत्तर नसलेले प्रश्न ठेवा\n- प्रामाणिक 'स्रोतात नाही' उत्तराला योग्य माना"
      },
      "comparison": {
        "bad": {
          "en": "Force the model to answer every question even with 0 evidence.",
          "hi": "0 प्रमाण होने पर भी मॉडल को हर प्रश्न का उत्तर देने पर मजबूर करें।",
          "mr": "0 पुरावा असतानाही मॉडेलला प्रत्येक प्रश्नाचे उत्तर द्यायला भाग पाडा."
        },
        "pro": {
          "en": "Rule: Answer ONLY from cited snippets. If evidence is missing or conflicting, reply 'Insufficient verified data' and list what is missing.",
          "hi": "नियम: केवल उद्धृत अंशों से उत्तर दें। प्रमाण न होने पर 'पर्याप्त सत्यापित डेटा नहीं' लिखें और बताएं क्या कमी है।",
          "mr": "नियम: फक्त संदर्भित उताऱ्यांवरून उत्तर द्या. पुरावा नसल्यास 'पुरेसा तपासलेला डेटा नाही' लिहा आणि काय कमी आहे ते सांगा."
        },
        "reasons": [
          {
            "technique": "calibrated-refusal",
            "why": {
              "en": "Testing unanswerable queries ensures your system refuses cleanly instead of hallucinating.",
              "hi": "अनुत्तरनीय प्रश्नों के परीक्षण से सिस्टम भ्रम की बजाय सटीक अस्वीकृति देता है।",
              "mr": "उत्तर नसलेल्या प्रश्नांच्या चाचणीमुळे सिस्टम चुकीच्या अंदाजाऐवजी स्पष्ट नकार देते."
            }
          }
        ]
      },
      "quiz": [
        {
          "id": "q1",
          "scenario": {
            "en": "Why include 20% unanswerable questions in your RAG evaluation set?",
            "hi": "RAG इवैल सेट में 20% अनुत्तरनीय प्रश्न क्यों रखने चाहिए?",
            "mr": "RAG इव्हॅल संचामध्ये 20% उत्तर नसलेले प्रश्न का ठेवावेत?"
          },
          "options": [
            {
              "id": "a",
              "label": {
                "en": "Measures whether the system honestly refuses instead of hallucinating",
                "hi": "जांचता है कि सिस्टम भ्रम फैलाने की बजाय ईमानदारी से मना करता है या नहीं",
                "mr": "सिस्टम चुकीचा अंदाज लावण्याऐवजी प्रामाणिकपणे नकार देते का हे मोजते"
              },
              "feedback": {
                "en": "Right: refusal accuracy is a core production safety metric.",
                "hi": "सही: अस्वीकृति सटीकता एक मुख्य सुरक्षा मानक है।",
                "mr": "बरोबर: नकाराची अचूकता हा मुख्य सुरक्षा निकष आहे."
              }
            },
            {
              "id": "b",
              "label": {
                "en": "To trick the developer",
                "hi": "डेवलपर को भ्रमित करने के लिए",
                "mr": "डेव्हलपरला फसवण्यासाठी"
              },
              "feedback": {
                "en": "Wrong: unanswerable tests expose silent hallucinations.",
                "hi": "गलत: ये टेस्ट छिपे हुए भ्रम को उजागर करते हैं।",
                "mr": "चूक: या चाचण्या लपलेली चुकीची उत्तरे उघड करतात."
              }
            }
          ],
          "correctOptionId": "a"
        }
      ],
      "template": {
        "body": {
          "en": "Rule: Answer ONLY from cited snippets. If evidence is missing or conflicting, reply 'Insufficient verified data' and list what is missing.",
          "hi": "नियम: केवल उद्धृत अंशों से उत्तर दें। प्रमाण न होने पर 'पर्याप्त सत्यापित डेटा नहीं' लिखें और बताएं क्या कमी है।",
          "mr": "नियम: फक्त संदर्भित उताऱ्यांवरून उत्तर द्या. पुरावा नसल्यास 'पुरेसा तपासलेला डेटा नाही' लिहा आणि काय कमी आहे ते सांगा."
        },
        "variables": [
          "input",
          "constraints",
          "format"
        ]
      },
      "mission": {
        "instructions": {
          "en": "Apply 'Grounding & Refusal' on a real task today and compare the output against your old prompt.",
          "hi": "आज किसी वास्तविक कार्य पर 'ग्राउंडिंग और अस्वीकृति' लागू करें और पुराने प्रॉम्प्ट से परिणाम की तुलना करें।",
          "mr": "आज एका खऱ्या कामावर 'ग्राउंडिंग आणि नकार' वापरा आणि जुन्या प्रॉम्प्टशी निकालाची तुलना करा."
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
          "id": "w7-l3-a",
          "type": "assemble_blocks",
          "title": {
            "en": "Assemble: Grounding & Refusal",
            "hi": "क्रमबद्ध करें: ग्राउंडिंग और अस्वीकृति",
            "mr": "योग्य क्रम लावा: ग्राउंडिंग आणि नकार"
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
                "en": "Require citations per claim",
                "hi": "हर दावे पर उद्धरण मांगें",
                "mr": "प्रत्येक दाव्यासाठी संदर्भ मागा"
              }
            },
            {
              "id": "b2",
              "label": {
                "en": "Add unanswerable eval cases",
                "hi": "अनुत्तरनीय इवैल केस जोड़ें",
                "mr": "उत्तर नसलेले इव्हॅल केस जोडा"
              }
            },
            {
              "id": "b3",
              "label": {
                "en": "Return honest refusal message",
                "hi": "ईमानदार अस्वीकृति संदेश दें",
                "mr": "प्रामाणिक नकार संदेश द्या"
              }
            },
            {
              "id": "trap",
              "label": {
                "en": "Penalize the model for saying 'Unknown'",
                "hi": "'अज्ञात' कहने पर मॉडल को दंडित करें",
                "mr": "'अज्ञात' म्हटल्यास मॉडेलला दंड करा"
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
          "id": "w7-l3-f",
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
                "en": "Require citations per claim",
                "hi": "हर दावे पर उद्धरण मांगें",
                "mr": "प्रत्येक दाव्यासाठी संदर्भ मागा"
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
                "en": "Tell the model 'Never admit uncertainty under any circumstance'.",
                "hi": "मॉडल से कहें 'किसी भी स्थिति में अनिश्चितता न मानें'।",
                "mr": "मॉडेलला सांगा 'कोणत्याही परिस्थितीत अनिश्चितता मान्य करू नका'."
              },
              "isFlaw": true,
              "feedback": {
                "en": "Wrong: unanswerable tests expose silent hallucinations.",
                "hi": "गलत: ये टेस्ट छिपे हुए भ्रम को उजागर करते हैं।",
                "mr": "चूक: या चाचण्या लपलेली चुकीची उत्तरे उघड करतात."
              }
            },
            {
              "id": "l3",
              "text": {
                "en": "Return honest refusal message",
                "hi": "ईमानदार अस्वीकृति संदेश दें",
                "mr": "प्रामाणिक नकार संदेश द्या"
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
            "en": "Right: refusal accuracy is a core production safety metric.",
            "hi": "सही: अस्वीकृति सटीकता एक मुख्य सुरक्षा मानक है।",
            "mr": "बरोबर: नकाराची अचूकता हा मुख्य सुरक्षा निकष आहे."
          }
        },
        {
          "id": "w7-l3-s",
          "type": "branching_sim",
          "title": {
            "en": "Refusal Eval Case",
            "hi": "अस्वीकृति इवैल केस",
            "mr": "नकार इव्हॅल केस"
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
                "en": "A user asks for 2029 exam dates that have not been announced yet.",
                "hi": "यूज़र 2029 की परीक्षा तिथियाँ पूछता है जो अभी घोषित नहीं हुई हैं।",
                "mr": "वापरकर्ता 2029 च्या परीक्षा तारखा विचारतो ज्या अजून जाहीर झालेल्या नाहीत."
              },
              "choices": [
                {
                  "id": "c1",
                  "label": {
                    "en": "Reply '2029 dates are not announced in official sources yet'",
                    "hi": "'2029 की तिथियाँ अभी आधिकारिक स्रोतों में घोषित नहीं हैं' कहें",
                    "mr": "'2029 च्या तारखा अद्याप अधिकृत स्रोतांमध्ये जाहीर नाहीत' असे सांगा"
                  },
                  "next": "e_ok",
                  "tokens": 0
                },
                {
                  "id": "c2",
                  "label": {
                    "en": "Guess a plausible month in 2029",
                    "hi": "2029 का कोई संभावित महीना अनुमान लगा दें",
                    "mr": "2029 मधील एखाद्या संभाव्य महिन्याचा अंदाज लावा"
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
                "en": "Right: refusal accuracy is a core production safety metric.",
                "hi": "सही: अस्वीकृति सटीकता एक मुख्य सुरक्षा मानक है।",
                "mr": "बरोबर: नकाराची अचूकता हा मुख्य सुरक्षा निकष आहे."
              },
              "takeaway": {
                "en": "Testing unanswerable queries ensures your system refuses cleanly instead of hallucinating.",
                "hi": "अनुत्तरनीय प्रश्नों के परीक्षण से सिस्टम भ्रम की बजाय सटीक अस्वीकृति देता है।",
                "mr": "उत्तर नसलेल्या प्रश्नांच्या चाचणीमुळे सिस्टम चुकीच्या अंदाजाऐवजी स्पष्ट नकार देते."
              }
            },
            {
              "id": "e_fail",
              "outcome": "wrong_answer",
              "message": {
                "en": "Wrong: unanswerable tests expose silent hallucinations.",
                "hi": "गलत: ये टेस्ट छिपे हुए भ्रम को उजागर करते हैं।",
                "mr": "चूक: या चाचण्या लपलेली चुकीची उत्तरे उघड करतात."
              },
              "takeaway": {
                "en": "Testing unanswerable queries ensures your system refuses cleanly instead of hallucinating.",
                "hi": "अनुत्तरनीय प्रश्नों के परीक्षण से सिस्टम भ्रम की बजाय सटीक अस्वीकृति देता है।",
                "mr": "उत्तर नसलेल्या प्रश्नांच्या चाचणीमुळे सिस्टम चुकीच्या अंदाजाऐवजी स्पष्ट नकार देते."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "w7-l4",
      "world": 7,
      "order": 4,
      "lastVerified": "2026-12-17",
      "estimatedMinutes": 8,
      "title": {
        "en": "Tool Calling & MCP",
        "hi": "टूल कॉलिंग और MCP",
        "mr": "टूल कॉलिंग आणि MCP"
      },
      "hook": {
        "en": "Writing custom glue code for every AI tool does not scale. How does MCP (Model Context Protocol) standardize tool & data connections?",
        "hi": "हर AI टूल के लिए अलग कोड लिखना स्केल नहीं होता। MCP (Model Context Protocol) टूल्स और डेटा को कैसे मानकीकृत करता है?",
        "mr": "प्रत्येक AI टूलसाठी वेगळा कोड लिहिणे स्केल होत नाही. MCP (Model Context Protocol) टूल्स व डेटा कसे मानकीकृत करते?"
      },
      "concept": {
        "en": "MCP provides one universal protocol connecting AI clients to external tools, files, and APIs.\n\n- Standardizes tool discovery, schemas, and resources\n- Enforces scoped permissions per MCP server\n- Keeps credentials isolated inside the server, never inside prompts",
        "hi": "MCP एक मानक प्रोटोकॉल है जो AI क्लाइंट को टूल्स और डेटा से जोड़ता है।\n\n- टूल डिस्कवरी और स्कीमा मानकीकृत करता है\n- हर सर्वर पर सीमित अधिकार लागू करता है\n- सीक्रेट की को प्रॉम्प्ट से दूर सर्वर में सुरक्षित रखता है",
        "mr": "MCP हा एक मानक प्रोटोकॉल आहे जो AI क्लायंटला टूल्स व डेटाशी जोडतो.\n\n- टूल डिस्कव्हरी आणि स्कीमा मानकीकृत करते\n- प्रत्येक सर्व्हरवर मर्यादित अधिकार लागू करते\n- सीक्रेट की प्रॉम्प्टपासून दूर सर्व्हरमध्ये सुरक्षित ठेवते"
      },
      "comparison": {
        "bad": {
          "en": "Copy-paste database passwords into chat prompts so AI can read data.",
          "hi": "डेटा पढ़ने के लिए डेटाबेस पासवर्ड चैट प्रॉम्प्ट में पेस्ट कर दें।",
          "mr": "डेटा वाचण्यासाठी डेटाबेस पासवर्ड चॅट प्रॉम्प्टमध्ये पेस्ट करा."
        },
        "pro": {
          "en": "Expose read-only resources via an MCP server with strict allowlisted tools and server-side credentials.",
          "hi": "सीमित अनुमत टूल्स और सर्वर-साइड क्रेडेंशियल के साथ MCP सर्वर पर रीड-ओनली संसाधन दें।",
          "mr": "मर्यादित परवानगी असलेली टूल्स आणि सर्व्हर-साइड क्रेडेंशियल्ससह MCP सर्व्हरवर फक्त-वाचन संसाधने द्या."
        },
        "reasons": [
          {
            "technique": "mcp-standard-tools",
            "why": {
              "en": "Standardized MCP boundaries decouple model prompts from secret credentials and implementation details.",
              "hi": "मानक MCP सीमाएं प्रॉम्प्ट को सीक्रेट पासवर्ड से पूरी तरह अलग रखती हैं।",
              "mr": "मानक MCP मर्यादा प्रॉम्प्टला सीक्रेट पासवर्डपासून पूर्णपणे वेगळे ठेवतात."
            }
          }
        ]
      },
      "quiz": [
        {
          "id": "q1",
          "scenario": {
            "en": "Where do API keys live in a properly designed MCP setup?",
            "hi": "सही MCP सेटअप में API की कहाँ सुरक्षित रहती हैं?",
            "mr": "योग्य MCP सेटअपमध्ये API की कुठे सुरक्षित राहतात?"
          },
          "options": [
            {
              "id": "a",
              "label": {
                "en": "Inside the MCP server environment, isolated from the LLM prompt",
                "hi": "MCP सर्वर एनवायरनमेंट में, LLM प्रॉम्प्ट से पूरी तरह अलग",
                "mr": "MCP सर्व्हर एन्व्हायर्नमेंटमध्ये, LLM प्रॉम्प्टपासून पूर्णपणे वेगळ्या"
              },
              "feedback": {
                "en": "Right: credentials stay in server env, never exposed to model context.",
                "hi": "सही: क्रेडेंशियल सर्वर में सुरक्षित रहते हैं, मॉडल को नहीं दिखते।",
                "mr": "बरोबर: क्रेडेंशियल्स सर्व्हरमध्ये सुरक्षित राहतात, मॉडेलला दिसत नाहीत."
              }
            },
            {
              "id": "b",
              "label": {
                "en": "Printed inside the user's system prompt",
                "hi": "यूज़र के सिस्टम प्रॉम्प्ट में लिखी हुई",
                "mr": "वापरकर्त्याच्या सिस्टम प्रॉम्प्टमध्ये लिहिलेल्या"
              },
              "feedback": {
                "en": "Wrong: secrets in prompts can be leaked via prompt injection.",
                "hi": "गलत: प्रॉम्प्ट में रखे सीक्रेट इंजेक्शन से लीक हो सकते हैं।",
                "mr": "चूक: प्रॉम्प्टमधील सीक्रेट इंजेक्शनमुळे लीक होऊ शकतात."
              }
            }
          ],
          "correctOptionId": "a"
        }
      ],
      "template": {
        "body": {
          "en": "Expose read-only resources via an MCP server with strict allowlisted tools and server-side credentials.",
          "hi": "सीमित अनुमत टूल्स और सर्वर-साइड क्रेडेंशियल के साथ MCP सर्वर पर रीड-ओनली संसाधन दें।",
          "mr": "मर्यादित परवानगी असलेली टूल्स आणि सर्व्हर-साइड क्रेडेंशियल्ससह MCP सर्व्हरवर फक्त-वाचन संसाधने द्या."
        },
        "variables": [
          "input",
          "constraints",
          "format"
        ]
      },
      "mission": {
        "instructions": {
          "en": "Apply 'Tool Calling & MCP' on a real task today and compare the output against your old prompt.",
          "hi": "आज किसी वास्तविक कार्य पर 'टूल कॉलिंग और MCP' लागू करें और पुराने प्रॉम्प्ट से परिणाम की तुलना करें।",
          "mr": "आज एका खऱ्या कामावर 'टूल कॉलिंग आणि MCP' वापरा आणि जुन्या प्रॉम्प्टशी निकालाची तुलना करा."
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
          "id": "w7-l4-a",
          "type": "assemble_blocks",
          "title": {
            "en": "Assemble: Tool Calling & MCP",
            "hi": "क्रमबद्ध करें: टूल कॉलिंग और MCP",
            "mr": "योग्य क्रम लावा: टूल कॉलिंग आणि MCP"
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
                "en": "Expose allowlisted read-only tools",
                "hi": "अनुमत रीड-ओनली टूल्स दें",
                "mr": "परवानगी असलेली फक्त-वाचन टूल्स द्या"
              }
            },
            {
              "id": "b2",
              "label": {
                "en": "Keep credentials in server env",
                "hi": "क्रेडेंशियल सर्वर env में रखें",
                "mr": "क्रेडेंशियल्स सर्व्हर env मध्ये ठेवा"
              }
            },
            {
              "id": "b3",
              "label": {
                "en": "Validate every tool argument",
                "hi": "हर टूल पैरामीटर वैलिडेट करें",
                "mr": "प्रत्येक टूल पॅरामीटर तपासा"
              }
            },
            {
              "id": "trap",
              "label": {
                "en": "Paste DB credentials into system prompt",
                "hi": "DB पासवर्ड सिस्टम प्रॉम्प्ट में पेस्ट करें",
                "mr": "DB पासवर्ड सिस्टम प्रॉम्प्टमध्ये पेस्ट करा"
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
          "id": "w7-l4-f",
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
                "en": "Expose allowlisted read-only tools",
                "hi": "अनुमत रीड-ओनली टूल्स दें",
                "mr": "परवानगी असलेली फक्त-वाचन टूल्स द्या"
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
                "en": "Grant every MCP tool unrestricted shell execution with zero confirmation.",
                "hi": "बिना पुष्टि के हर MCP टूल को असीमित शेल एक्सेस दे दें।",
                "mr": "कोणत्याही पुष्टीशिवाय प्रत्येक MCP टूलला अमर्याद शेल अ‍ॅक्सेस द्या."
              },
              "isFlaw": true,
              "feedback": {
                "en": "Wrong: secrets in prompts can be leaked via prompt injection.",
                "hi": "गलत: प्रॉम्प्ट में रखे सीक्रेट इंजेक्शन से लीक हो सकते हैं।",
                "mr": "चूक: प्रॉम्प्टमधील सीक्रेट इंजेक्शनमुळे लीक होऊ शकतात."
              }
            },
            {
              "id": "l3",
              "text": {
                "en": "Validate every tool argument",
                "hi": "हर टूल पैरामीटर वैलिडेट करें",
                "mr": "प्रत्येक टूल पॅरामीटर तपासा"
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
            "en": "Right: credentials stay in server env, never exposed to model context.",
            "hi": "सही: क्रेडेंशियल सर्वर में सुरक्षित रहते हैं, मॉडल को नहीं दिखते।",
            "mr": "बरोबर: क्रेडेंशियल्स सर्व्हरमध्ये सुरक्षित राहतात, मॉडेलला दिसत नाहीत."
          }
        },
        {
          "id": "w7-l4-s",
          "type": "branching_sim",
          "title": {
            "en": "MCP Security Scope",
            "hi": "MCP सुरक्षा दायरा",
            "mr": "MCP सुरक्षा व्याप्ती"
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
                "en": "Your analytics agent only needs to read monthly totals from a database.",
                "hi": "आपके एनालिटिक्स एजेंट को केवल मासिक योग पढ़ना है।",
                "mr": "तुमच्या अ‍ॅनालिटिक्स एजंटला फक्त मासिक बेरीज वाचायची आहे."
              },
              "choices": [
                {
                  "id": "c1",
                  "label": {
                    "en": "Expose a single read-only `get_monthly_summary` MCP tool",
                    "hi": "केवल एक रीड-ओनली `get_monthly_summary` MCP टूल दें",
                    "mr": "फक्त एकच फक्त-वाचन `get_monthly_summary` MCP टूल द्या"
                  },
                  "next": "e_ok",
                  "tokens": 0
                },
                {
                  "id": "c2",
                  "label": {
                    "en": "Give full `DROP TABLE` write privileges",
                    "hi": "पूरे `DROP TABLE` राइट अधिकार दे दें",
                    "mr": "पूर्ण `DROP TABLE` राइट अधिकार द्या"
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
                "en": "Right: credentials stay in server env, never exposed to model context.",
                "hi": "सही: क्रेडेंशियल सर्वर में सुरक्षित रहते हैं, मॉडल को नहीं दिखते।",
                "mr": "बरोबर: क्रेडेंशियल्स सर्व्हरमध्ये सुरक्षित राहतात, मॉडेलला दिसत नाहीत."
              },
              "takeaway": {
                "en": "Standardized MCP boundaries decouple model prompts from secret credentials and implementation details.",
                "hi": "मानक MCP सीमाएं प्रॉम्प्ट को सीक्रेट पासवर्ड से पूरी तरह अलग रखती हैं।",
                "mr": "मानक MCP मर्यादा प्रॉम्प्टला सीक्रेट पासवर्डपासून पूर्णपणे वेगळे ठेवतात."
              }
            },
            {
              "id": "e_fail",
              "outcome": "wrong_answer",
              "message": {
                "en": "Wrong: secrets in prompts can be leaked via prompt injection.",
                "hi": "गलत: प्रॉम्प्ट में रखे सीक्रेट इंजेक्शन से लीक हो सकते हैं।",
                "mr": "चूक: प्रॉम्प्टमधील सीक्रेट इंजेक्शनमुळे लीक होऊ शकतात."
              },
              "takeaway": {
                "en": "Standardized MCP boundaries decouple model prompts from secret credentials and implementation details.",
                "hi": "मानक MCP सीमाएं प्रॉम्प्ट को सीक्रेट पासवर्ड से पूरी तरह अलग रखती हैं।",
                "mr": "मानक MCP मर्यादा प्रॉम्प्टला सीक्रेट पासवर्डपासून पूर्णपणे वेगळे ठेवतात."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "w7-l5",
      "world": 7,
      "order": 5,
      "lastVerified": "2026-12-17",
      "estimatedMinutes": 8,
      "title": {
        "en": "Planner, Executor, Reviewer",
        "hi": "प्लानर, एक्ज़ीक्यूटर, रिव्यूअर",
        "mr": "प्लॅनर, एक्झिक्युटर, रिव्ह्यूअर"
      },
      "hook": {
        "en": "Complex engineering tasks fail when one model plans, codes, and grades itself simultaneously. How does the 3-role architecture prevent blind spots?",
        "hi": "जब एक ही मॉडल योजना, कोड और समीक्षा साथ करता है तो गलतियाँ छूट जाती हैं। 3-भूमिका आर्किटेक्चर कैसे मदद करता है?",
        "mr": "जेव्हा एकच मॉडेल नियोजन, कोड आणि तपासणी एकत्र करते तेव्हा चुका राहतात. 3-भूमिका रचना कशी मदत करते?"
      },
      "concept": {
        "en": "Split high-stakes workflows into 3 disciplined passes:\n\n- Planner: defines minimal steps & acceptance criteria\n- Executor: implements strictly within scope\n- Reviewer: checks output against acceptance criteria & edge cases",
        "hi": "महत्वपूर्ण कार्यों को 3 अनुशासित चरणों में बांटें:\n\n- प्लानर: न्यूनतम चरण और स्वीकृति मानदंड तय करे\n- एक्ज़ीक्यूटर: सीमित दायरे में काम करे\n- रिव्यूअर: मानदंडों और एज केस पर जांच करे",
        "mr": "महत्त्वाची कामे 3 शिस्तबद्ध टप्प्यांत विभागा:\n\n- प्लॅनर: किमान पायऱ्या व स्वीकृती निकष ठरवतो\n- एक्झिक्युटर: ठरलेल्या व्याप्तीत काम करतो\n- रिव्ह्यूअर: निकष व एज केसेसवर तपासणी करतो"
      },
      "comparison": {
        "bad": {
          "en": "Jump straight into editing 10 files with no plan and no review.",
          "hi": "बिना योजना और समीक्षा के सीधे 10 फाइलें बदलना शुरू करें।",
          "mr": "कोणत्याही नियोजन व तपासणीशिवाय थेट 10 फाइल्स बदलण्यास सुरुवात करा."
        },
        "pro": {
          "en": "1. Planner outputs 3-step plan + tests. 2. Executor applies diff. 3. Reviewer runs tests & audits security before approval.",
          "hi": "1. प्लानर 3-चरणीय योजना व टेस्ट तय करे। 2. एक्ज़ीक्यूटर बदलाव करे। 3. रिव्यूअर टेस्ट और सुरक्षा ऑडिट करे।",
          "mr": "1. प्लॅनर 3-टप्प्यांची योजना व चाचण्या ठरवतो. 2. एक्झिक्युटर बदल करतो. 3. रिव्ह्यूअर चाचण्या व सुरक्षा ऑडिट करतो."
        },
        "reasons": [
          {
            "technique": "planner-executor-reviewer",
            "why": {
              "en": "Separating planning from verification catches scope creep and missed edge cases early.",
              "hi": "योजना और समीक्षा को अलग रखने से भटकाव और छिपी गलतियाँ पहले ही पकड़ी जाती हैं।",
              "mr": "नियोजन व तपासणी वेगळी ठेवल्याने अनावश्यक बदल आणि लपलेल्या चुका आधीच पकडल्या जातात."
            }
          }
        ]
      },
      "quiz": [
        {
          "id": "q1",
          "scenario": {
            "en": "What is the Reviewer's primary job in this 3-role pattern?",
            "hi": "इस 3-भूमिका पैटर्न में रिव्यूअर का मुख्य काम क्या है?",
            "mr": "या 3-भूमिका पद्धतीत रिव्ह्यूअरचे मुख्य काम काय आहे?"
          },
          "options": [
            {
              "id": "a",
              "label": {
                "en": "Verify the Executor's output strictly against the Planner's acceptance criteria & tests",
                "hi": "प्लानर के मानदंडों और टेस्ट पर एक्ज़ीक्यूटर के काम की सख्त जांच करना",
                "mr": "प्लॅनरच्या निकषांवर व चाचण्यांवर एक्झिक्युटरचे काम काटेकोर तपासणे"
              },
              "feedback": {
                "en": "Right: independent verification catches defects before release.",
                "hi": "सही: स्वतंत्र सत्यापन रिलीज़ से पहले दोष पकड़ता है।",
                "mr": "बरोबर: स्वतंत्र पडताळणी रिलीझआधीच दोष पकडते."
              }
            },
            {
              "id": "b",
              "label": {
                "en": "Invent 5 brand new unrequested features",
                "hi": "5 नए अनचाहे फ़ीचर जोड़ना",
                "mr": "5 नवीन न मागितलेले फीचर्स जोडणे"
              },
              "feedback": {
                "en": "Wrong: adding unrequested features causes scope creep and bugs.",
                "hi": "गलत: अनचाहे फ़ीचर जोड़ने से बग बढ़ते हैं।",
                "mr": "चूक: न मागितलेले फीचर्स जोडल्याने बग वाढतात."
              }
            }
          ],
          "correctOptionId": "a"
        }
      ],
      "template": {
        "body": {
          "en": "1. Planner outputs 3-step plan + tests. 2. Executor applies diff. 3. Reviewer runs tests & audits security before approval.",
          "hi": "1. प्लानर 3-चरणीय योजना व टेस्ट तय करे। 2. एक्ज़ीक्यूटर बदलाव करे। 3. रिव्यूअर टेस्ट और सुरक्षा ऑडिट करे।",
          "mr": "1. प्लॅनर 3-टप्प्यांची योजना व चाचण्या ठरवतो. 2. एक्झिक्युटर बदल करतो. 3. रिव्ह्यूअर चाचण्या व सुरक्षा ऑडिट करतो."
        },
        "variables": [
          "input",
          "constraints",
          "format"
        ]
      },
      "mission": {
        "instructions": {
          "en": "Apply 'Planner, Executor, Reviewer' on a real task today and compare the output against your old prompt.",
          "hi": "आज किसी वास्तविक कार्य पर 'प्लानर, एक्ज़ीक्यूटर, रिव्यूअर' लागू करें और पुराने प्रॉम्प्ट से परिणाम की तुलना करें।",
          "mr": "आज एका खऱ्या कामावर 'प्लॅनर, एक्झिक्युटर, रिव्ह्यूअर' वापरा आणि जुन्या प्रॉम्प्टशी निकालाची तुलना करा."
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
          "id": "w7-l5-a",
          "type": "assemble_blocks",
          "title": {
            "en": "Assemble: Planner, Executor, Reviewer",
            "hi": "क्रमबद्ध करें: प्लानर, एक्ज़ीक्यूटर, रिव्यूअर",
            "mr": "योग्य क्रम लावा: प्लॅनर, एक्झिक्युटर, रिव्ह्यूअर"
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
                "en": "Planner: write scope + test criteria",
                "hi": "प्लानर: दायरा और टेस्ट मानदंड लिखें",
                "mr": "प्लॅनर: व्याप्ती व चाचणी निकष लिहा"
              }
            },
            {
              "id": "b2",
              "label": {
                "en": "Executor: implement minimal diff",
                "hi": "एक्ज़ीक्यूटर: न्यूनतम बदलाव लागू करें",
                "mr": "एक्झिक्युटर: किमान बदल लागू करा"
              }
            },
            {
              "id": "b3",
              "label": {
                "en": "Reviewer: verify tests & edge cases",
                "hi": "रिव्यूअर: टेस्ट और एज केस जांचें",
                "mr": "रिव्ह्यूअर: चाचण्या व एज केसेस तपासा"
              }
            },
            {
              "id": "trap",
              "label": {
                "en": "Skip Planner and Reviewer to move faster",
                "hi": "तेज़ी के लिए प्लानर और रिव्यूअर छोड़ दें",
                "mr": "वेगासाठी प्लॅनर आणि रिव्ह्यूअर सोडून द्या"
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
          "id": "w7-l5-f",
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
                "en": "Planner: write scope + test criteria",
                "hi": "प्लानर: दायरा और टेस्ट मानदंड लिखें",
                "mr": "प्लॅनर: व्याप्ती व चाचणी निकष लिहा"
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
                "en": "Approve every change automatically without running the test checklist.",
                "hi": "टेस्ट चेकलिस्ट चलाए बिना हर बदलाव को ऑटो-अप्रूव कर दें।",
                "mr": "चाचणी यादी न चालवता प्रत्येक बदल ऑटो-अ‍ॅप्रूव्ह करा."
              },
              "isFlaw": true,
              "feedback": {
                "en": "Wrong: adding unrequested features causes scope creep and bugs.",
                "hi": "गलत: अनचाहे फ़ीचर जोड़ने से बग बढ़ते हैं।",
                "mr": "चूक: न मागितलेले फीचर्स जोडल्याने बग वाढतात."
              }
            },
            {
              "id": "l3",
              "text": {
                "en": "Reviewer: verify tests & edge cases",
                "hi": "रिव्यूअर: टेस्ट और एज केस जांचें",
                "mr": "रिव्ह्यूअर: चाचण्या व एज केसेस तपासा"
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
            "en": "Right: independent verification catches defects before release.",
            "hi": "सही: स्वतंत्र सत्यापन रिलीज़ से पहले दोष पकड़ता है।",
            "mr": "बरोबर: स्वतंत्र पडताळणी रिलीझआधीच दोष पकडते."
          }
        },
        {
          "id": "w7-l5-s",
          "type": "branching_sim",
          "title": {
            "en": "Release Review Gate",
            "hi": "रिलीज़ रिव्यू गेट",
            "mr": "रिलीझ रिव्ह्यू गेट"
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
                "en": "Executor finished a UI patch, but 1 mobile test fails at 360px width.",
                "hi": "एक्ज़ीक्यूटर ने UI पैच पूरा किया, पर 360px पर 1 टेस्ट फेल हो रहा है।",
                "mr": "एक्झिक्युटरने UI पॅच पूर्ण केला, पण 360px वर 1 चाचणी फेल होत आहे."
              },
              "choices": [
                {
                  "id": "c1",
                  "label": {
                    "en": "Reviewer blocks release, sends exact 360px failure back for 1 targeted fix",
                    "hi": "रिव्यूअर रिलीज़ रोके और 360px त्रुटि सुधार के लिए वापस भेजे",
                    "mr": "रिव्ह्यूअर रिलीझ थांबवतो आणि 360px त्रुटी दुरुस्तीसाठी परत पाठवतो"
                  },
                  "next": "e_ok",
                  "tokens": 0
                },
                {
                  "id": "c2",
                  "label": {
                    "en": "Ship to Play Store anyway",
                    "hi": "फिर भी प्ले स्टोर पर अपलोड कर दें",
                    "mr": "तरीही प्ले स्टोअरवर अपलोड करा"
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
                "en": "Right: independent verification catches defects before release.",
                "hi": "सही: स्वतंत्र सत्यापन रिलीज़ से पहले दोष पकड़ता है।",
                "mr": "बरोबर: स्वतंत्र पडताळणी रिलीझआधीच दोष पकडते."
              },
              "takeaway": {
                "en": "Separating planning from verification catches scope creep and missed edge cases early.",
                "hi": "योजना और समीक्षा को अलग रखने से भटकाव और छिपी गलतियाँ पहले ही पकड़ी जाती हैं।",
                "mr": "नियोजन व तपासणी वेगळी ठेवल्याने अनावश्यक बदल आणि लपलेल्या चुका आधीच पकडल्या जातात."
              }
            },
            {
              "id": "e_fail",
              "outcome": "wrong_answer",
              "message": {
                "en": "Wrong: adding unrequested features causes scope creep and bugs.",
                "hi": "गलत: अनचाहे फ़ीचर जोड़ने से बग बढ़ते हैं।",
                "mr": "चूक: न मागितलेले फीचर्स जोडल्याने बग वाढतात."
              },
              "takeaway": {
                "en": "Separating planning from verification catches scope creep and missed edge cases early.",
                "hi": "योजना और समीक्षा को अलग रखने से भटकाव और छिपी गलतियाँ पहले ही पकड़ी जाती हैं।",
                "mr": "नियोजन व तपासणी वेगळी ठेवल्याने अनावश्यक बदल आणि लपलेल्या चुका आधीच पकडल्या जातात."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "w7-l6",
      "world": 7,
      "order": 6,
      "lastVerified": "2026-12-17",
      "estimatedMinutes": 8,
      "title": {
        "en": "Injection & Evals (Boss: The Silent Regression)",
        "hi": "इंजेक्शन और इवैल्यूएशन (बॉस: सायलेंट रिग्रेशन)",
        "mr": "इंजेक्शन आणि इव्हॅल्युएशन (बॉस: सायलेंट रिग्रेशन)"
      },
      "hook": {
        "en": "Final Boss: You updated a prompt and it 'looked good' on 1 test, but silently broke 30% of production accuracy. How do eval suites prevent silent regressions?",
        "hi": "फ़ाइनल बॉस: आपने प्रॉम्प्ट अपडेट किया जो 1 टेस्ट में अच्छा लगा, पर प्रोडक्शन में 30% सटीकता गिर गई। इवैल सूट सायलेंट रिग्रेशन कैसे रोकते हैं?",
        "mr": "अंतिम बॉस: तुम्ही प्रॉम्प्ट बदलला जो 1 चाचणीत छान वाटला, पण प्रोडक्शनमध्ये 30% अचूकता घसरली. इव्हॅल सूट सायलेंट रिग्रेशन कसे रोखतात?"
      },
      "concept": {
        "en": "Never ship on 'vibes'—ship on automated Eval Suites.\n\n- Build a golden dataset of 25–50 real cases (normal + edge + injection + unanswerable)\n- Score every prompt/model change before deploying\n- Block release if pass rate drops below your threshold (e.g., 95%)",
        "hi": "'अंदाज़े' पर नहीं—ऑटोमेटेड इवैल सूट पर रिलीज़ करें।\n\n- 25–50 असली केसों का गोल्डन डेटासेट बनाएं (सामान्य + एज + इंजेक्शन + अनुत्तरनीय)\n- हर बदलाव से पहले स्कोर मापें\n- पास रेट सीमा (जैसे 95%) से गिरने पर रिलीज़ रोकें",
        "mr": "'अंदाजावर' नाही—स्वयंचलित इव्हॅल सूटवर रिलीझ करा.\n\n- 25–50 खऱ्या केसेसचा गोल्डन डेटासेट बनवा (सामान्य + एज + इंजेक्शन + उत्तर नसलेले)\n- प्रत्येक बदलाआधी स्कोर मोजा\n- पास रेट मर्यादेखाली (उदा. 95%) आल्यास रिलीझ थांबवा"
      },
      "comparison": {
        "bad": {
          "en": "Test 1 friendly prompt by eye and push directly to production.",
          "hi": "केवल 1 आसान प्रश्न आंखों से जांचकर सीधे प्रोडक्शन में भेज दें।",
          "mr": "फक्त 1 सोपा प्रश्न नजरेने तपासून थेट प्रोडक्शनमध्ये पाठवा."
        },
        "pro": {
          "en": "Run 30-case Eval Suite (15 core + 5 edge + 5 unanswerable + 5 injection) -> Compare v2 vs v1 score -> Ship ONLY if v2 >= 95% and 0 injection leaks.",
          "hi": "30-केस इवैल सूट चलाएं (15 कोर + 5 एज + 5 अनुत्तरनीय + 5 इंजेक्शन) -> v2 बनाम v1 स्कोर जांचें -> 95%+ और 0 लीक पर ही रिलीज़ करें।",
          "mr": "30-केस इव्हॅल सूट चालवा (15 मुख्य + 5 एज + 5 उत्तर नसलेले + 5 इंजेक्शन) -> v2 विरुद्ध v1 स्कोर तपासा -> 95%+ व 0 लीकवरच रिलीझ करा."
        },
        "reasons": [
          {
            "technique": "automated-eval-suite",
            "why": {
              "en": "Quantitative eval suites turn prompt engineering into measurable, regression-proof software engineering.",
              "hi": "मात्रात्मक इवैल सूट प्रॉम्प्ट इंजीनियरिंग को मापने योग्य और सुरक्षित इंजीनियरिंग बनाते हैं।",
              "mr": "संख्यात्मक इव्हॅल सूट प्रॉम्प्ट इंजिनिअरिंगला मोजता येणाऱ्या व सुरक्षित अभियांत्रिकीत रूपांतरित करतात."
            }
          }
        ]
      },
      "quiz": [
        {
          "id": "q1",
          "scenario": {
            "en": "What 4 categories belong in a production AI Eval Suite?",
            "hi": "प्रोडक्शन AI इवैल सूट में कौन सी 4 श्रेणियाँ होनी चाहिए?",
            "mr": "प्रोडक्शन AI इव्हॅल सूटमध्ये कोणते 4 प्रकार असावेत?"
          },
          "options": [
            {
              "id": "a",
              "label": {
                "en": "Core happy paths, tricky edge cases, unanswerable refusal tests, and prompt-injection attacks",
                "hi": "कोर सामान्य केस, कठिन एज केस, अनुत्तरनीय अस्वीकृति टेस्ट और प्रॉम्प्ट-इंजेक्शन हमले",
                "mr": "मुख्य सामान्य केस, कठीण एज केसेस, उत्तर नसलेले नकार टेस्ट आणि प्रॉम्प्ट-इंजेक्शन हल्ले"
              },
              "feedback": {
                "en": "Right: balanced eval suites catch both quality drops and security holes.",
                "hi": "सही: संतुलित इवैल सूट गुणवत्ता और सुरक्षा दोनों की रक्षा करता है।",
                "mr": "बरोबर: संतुलित इव्हॅल सूट गुणवत्ता आणि सुरक्षितता दोन्ही जपतो."
              }
            },
            {
              "id": "b",
              "label": {
                "en": "Only 3 easy greetings",
                "hi": "केवल 3 आसान अभिवादन",
                "mr": "फक्त 3 सोपे अभिवादन"
              },
              "feedback": {
                "en": "Wrong: easy-only tests miss real-world regressions and attacks.",
                "hi": "गलत: केवल आसान टेस्ट असली समस्याएं और हमले नहीं पकड़ते।",
                "mr": "चूक: फक्त सोप्या चाचण्या खऱ्या समस्या व हल्ले पकडत नाहीत."
              }
            }
          ],
          "correctOptionId": "a"
        }
      ],
      "template": {
        "body": {
          "en": "Run 30-case Eval Suite (15 core + 5 edge + 5 unanswerable + 5 injection) -> Compare v2 vs v1 score -> Ship ONLY if v2 >= 95% and 0 injection leaks.",
          "hi": "30-केस इवैल सूट चलाएं (15 कोर + 5 एज + 5 अनुत्तरनीय + 5 इंजेक्शन) -> v2 बनाम v1 स्कोर जांचें -> 95%+ और 0 लीक पर ही रिलीज़ करें।",
          "mr": "30-केस इव्हॅल सूट चालवा (15 मुख्य + 5 एज + 5 उत्तर नसलेले + 5 इंजेक्शन) -> v2 विरुद्ध v1 स्कोर तपासा -> 95%+ व 0 लीकवरच रिलीझ करा."
        },
        "variables": [
          "input",
          "constraints",
          "format"
        ]
      },
      "mission": {
        "instructions": {
          "en": "Apply 'Injection & Evals (Boss: The Silent Regression)' on a real task today and compare the output against your old prompt.",
          "hi": "आज किसी वास्तविक कार्य पर 'इंजेक्शन और इवैल्यूएशन (बॉस: सायलेंट रिग्रेशन)' लागू करें और पुराने प्रॉम्प्ट से परिणाम की तुलना करें।",
          "mr": "आज एका खऱ्या कामावर 'इंजेक्शन आणि इव्हॅल्युएशन (बॉस: सायलेंट रिग्रेशन)' वापरा आणि जुन्या प्रॉम्प्टशी निकालाची तुलना करा."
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
          "id": "w7-l6-a",
          "type": "assemble_blocks",
          "title": {
            "en": "Assemble: Injection & Evals (Boss: The Silent Regression)",
            "hi": "क्रमबद्ध करें: इंजेक्शन और इवैल्यूएशन (बॉस: सायलेंट रिग्रेशन)",
            "mr": "योग्य क्रम लावा: इंजेक्शन आणि इव्हॅल्युएशन (बॉस: सायलेंट रिग्रेशन)"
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
                "en": "Build 25–50 case golden dataset",
                "hi": "25–50 केसों का गोल्डन डेटासेट बनाएं",
                "mr": "25–50 केसेसचा गोल्डन डेटासेट बनवा"
              }
            },
            {
              "id": "b2",
              "label": {
                "en": "Include refusal & injection cases",
                "hi": "अस्वीकृति व इंजेक्शन केस जोड़ें",
                "mr": "नकार व इंजेक्शन केस जोडा"
              }
            },
            {
              "id": "b3",
              "label": {
                "en": "Gate release on >=95% pass score",
                "hi": "95%+ पास स्कोर पर रिलीज़ गेट रखें",
                "mr": "95%+ पास स्कोरवर रिलीझ गेट ठेवा"
              }
            },
            {
              "id": "trap",
              "label": {
                "en": "Skip evals and trust 1 manual check",
                "hi": "इवैल छोड़कर 1 मैनुअल जांच पर भरोसा करें",
                "mr": "इव्हॅल सोडून 1 मॅन्युअल तपासणीवर विश्वास ठेवा"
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
          "id": "w7-l6-f",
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
                "en": "Build 25–50 case golden dataset",
                "hi": "25–50 केसों का गोल्डन डेटासेट बनाएं",
                "mr": "25–50 केसेसचा गोल्डन डेटासेट बनवा"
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
                "en": "Delete failing test cases from the eval suite so the score looks like 100%.",
                "hi": "स्कोर 100% दिखे इसलिए विफल टेस्ट केस इवैल सूट से हटा दें।",
                "mr": "स्कोर 100% दिसावा म्हणून फेल झालेल्या चाचण्या इव्हॅल सूटमधून काढून टाका."
              },
              "isFlaw": true,
              "feedback": {
                "en": "Wrong: easy-only tests miss real-world regressions and attacks.",
                "hi": "गलत: केवल आसान टेस्ट असली समस्याएं और हमले नहीं पकड़ते।",
                "mr": "चूक: फक्त सोप्या चाचण्या खऱ्या समस्या व हल्ले पकडत नाहीत."
              }
            },
            {
              "id": "l3",
              "text": {
                "en": "Gate release on >=95% pass score",
                "hi": "95%+ पास स्कोर पर रिलीज़ गेट रखें",
                "mr": "95%+ पास स्कोरवर रिलीझ गेट ठेवा"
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
            "en": "Right: balanced eval suites catch both quality drops and security holes.",
            "hi": "सही: संतुलित इवैल सूट गुणवत्ता और सुरक्षा दोनों की रक्षा करता है।",
            "mr": "बरोबर: संतुलित इव्हॅल सूट गुणवत्ता आणि सुरक्षितता दोन्ही जपतो."
          }
        },
        {
          "id": "w7-l6-s",
          "type": "branching_sim",
          "title": {
            "en": "Boss: The Silent Regression",
            "hi": "बॉस: सायलेंट रिग्रेशन",
            "mr": "बॉस: सायलेंट रिग्रेशन"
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
                "en": "Prompt v2 improves formatting, but Eval Suite shows refusal accuracy dropped from 100% to 70%.",
                "hi": "प्रॉम्प्ट v2 से फॉर्मेट सुधरा, पर इवैल में अस्वीकृति सटीकता 100% से 70% गिर गई।",
                "mr": "प्रॉम्प्ट v2 मुळे फॉरमॅट सुधारला, पण इव्हॅलमध्ये नकार अचूकता 100% वरून 70% झाली."
              },
              "choices": [
                {
                  "id": "c1",
                  "label": {
                    "en": "Block v2 release, restore strict refusal rule, and re-run full Eval Suite until >=95%",
                    "hi": "v2 रिलीज़ रोकें, सख्त अस्वीकृति नियम वापस जोड़ें और 95%+ आने तक इवैल चलाएं",
                    "mr": "v2 रिलीझ थांबवा, कडक नकार नियम पुन्हा जोडा आणि 95%+ येईपर्यंत इव्हॅल चालवा"
                  },
                  "next": "e_ok",
                  "tokens": 0
                },
                {
                  "id": "c2",
                  "label": {
                    "en": "Ship v2 because the formatting looks prettier",
                    "hi": "फॉर्मेट सुंदर दिख रहा है इसलिए v2 रिलीज़ कर दें",
                    "mr": "फॉरमॅट छान दिसतोय म्हणून v2 रिलीझ करा"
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
                "en": "Right: balanced eval suites catch both quality drops and security holes.",
                "hi": "सही: संतुलित इवैल सूट गुणवत्ता और सुरक्षा दोनों की रक्षा करता है।",
                "mr": "बरोबर: संतुलित इव्हॅल सूट गुणवत्ता आणि सुरक्षितता दोन्ही जपतो."
              },
              "takeaway": {
                "en": "Quantitative eval suites turn prompt engineering into measurable, regression-proof software engineering.",
                "hi": "मात्रात्मक इवैल सूट प्रॉम्प्ट इंजीनियरिंग को मापने योग्य और सुरक्षित इंजीनियरिंग बनाते हैं।",
                "mr": "संख्यात्मक इव्हॅल सूट प्रॉम्प्ट इंजिनिअरिंगला मोजता येणाऱ्या व सुरक्षित अभियांत्रिकीत रूपांतरित करतात."
              }
            },
            {
              "id": "e_fail",
              "outcome": "wrong_answer",
              "message": {
                "en": "Wrong: easy-only tests miss real-world regressions and attacks.",
                "hi": "गलत: केवल आसान टेस्ट असली समस्याएं और हमले नहीं पकड़ते।",
                "mr": "चूक: फक्त सोप्या चाचण्या खऱ्या समस्या व हल्ले पकडत नाहीत."
              },
              "takeaway": {
                "en": "Quantitative eval suites turn prompt engineering into measurable, regression-proof software engineering.",
                "hi": "मात्रात्मक इवैल सूट प्रॉम्प्ट इंजीनियरिंग को मापने योग्य और सुरक्षित इंजीनियरिंग बनाते हैं।",
                "mr": "संख्यात्मक इव्हॅल सूट प्रॉम्प्ट इंजिनिअरिंगला मोजता येणाऱ्या व सुरक्षित अभियांत्रिकीत रूपांतरित करतात."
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
    window.AI_LAB_WORLDS[7] = WORLD_7_V2;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = WORLD_7_V2;
  }
})();
