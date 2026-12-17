/* ============================================================================
   Study Hub — AI Learning World 3 (Trilingual EN | HI | MR · schemaVersion 2.0)
   100% Compatible with ai-lab.js · Zero Supabase · Zero Emojis · jsDelivr Ready
   ============================================================================ */
(function () {
  'use strict';
  const WORLD_3_V2 = {
  "schemaVersion": "2.0",
  "world": {
    "id": 3,
    "title": {
      "en": "Visual, Image & Multimodal Creation",
      "hi": "विज़ुअल, इमेज और मल्टीमॉडल क्रिएशन",
      "mr": "व्हिज्युअल, इमेज आणि मल्टीमॉडल क्रिएशन"
    },
    "outcome": {
      "en": "Create consistent visuals, short narrated clips and verified PDF/screenshot answers.",
      "hi": "सुसंगत विज़ुअल, शॉर्ट क्लिप्स और सत्यापित PDF/स्क्रीनशॉट उत्तर बनाएं।",
      "mr": "सुसंगत चित्रे, लहान क्लिप्स आणि तपासलेली PDF/स्क्रीनशॉट उत्तरे तयार करा."
    }
  },
  "lessons": [
    {
      "id": "w3-l1",
      "world": 3,
      "order": 1,
      "lastVerified": "2026-12-17",
      "estimatedMinutes": 8,
      "title": {
        "en": "Image Prompt Anatomy",
        "hi": "इमेज प्रॉम्प्ट संरचना",
        "mr": "इमेज प्रॉम्प्ट रचना"
      },
      "hook": {
        "en": "Typing 'cool poster' produces generic clutter. What 5 visual ingredients turn an image prompt into studio-grade output?",
        "hi": "'कूल पोस्टर' लिखने से औसत और बिखरा डिज़ाइन मिलता है। वे 5 विज़ुअल तत्व कौन से हैं जो स्टूडियो-ग्रेड इमेज बनाते हैं?",
        "mr": "'कूल पोस्टर' लिहिल्याने साधे व गोंधळलेले चित्र येते. स्टुडिओ दर्जाचे चित्र मिळवण्यासाठी कोणते 5 घटक लागतात?"
      },
      "concept": {
        "en": "Strong image prompts follow: Subject + Environment + Composition/Camera + Lighting/Mood + Style/Aspect Ratio.\n\n- Put the main subject first\n- Specify clean negative space for text overlays\n- Avoid conflicting styles (e.g., watercolor + 8k photorealistic)",
        "hi": "मज़बूत इमेज प्रॉम्प्ट का क्रम: Subject + Environment + Composition + Lighting + Style/Ratio।\n\n- मुख्य विषय सबसे पहले रखें\n- टेक्स्ट के लिए साफ़ खाली जगह बताएं\n- विरोधी शैलियाँ एक साथ न मिलाएं",
        "mr": "उत्तम इमेज प्रॉम्प्टचा क्रम: Subject + Environment + Composition + Lighting + Style/Ratio.\n\n- मुख्य विषय सर्वात आधी लिहा\n- मजकुरासाठी स्वच्छ मोकळी जागा सांगा\n- परस्परविरोधी शैली एकत्र करू नका"
      },
      "comparison": {
        "bad": {
          "en": "Make an awesome science banner.",
          "hi": "एक शानदार साइंस बैनर बनाओ।",
          "mr": "एक भारी सायन्स बॅनर बनवा."
        },
        "pro": {
          "en": "Subject: Brass microscope on a clean wooden study desk. Lighting: Warm morning window light. Composition: 16:9 wide shot, clean empty right-side space for title text. Style: Minimal editorial photography.",
          "hi": "Subject: साफ़ लकड़ी की मेज़ पर पीतल का माइक्रोस्कोप। Lighting: सुबह की गुनगुनी खिड़की की रोशनी। Composition: 16:9 वाइड शॉट, दाईं ओर शीर्षक के लिए खाली जगह। Style: मिनिमल एडिटोरियल फ़ोटोग्राफ़ी।",
          "mr": "Subject: स्वच्छ लाकडी टेबलावर पितळी सूक्ष्मदर्शक. Lighting: सकाळचा कोवळा सूर्यप्रकाश. Composition: 16:9 वाइड शॉट, उजव्या बाजूला शीर्षकासाठी मोकळी जागा. Style: मिनिमल एडिटोरियल फोटोग्राफी."
        },
        "reasons": [
          {
            "technique": "visual-anatomy",
            "why": {
              "en": "Explicit lighting, framing, and negative space prevent cluttered AI compositions.",
              "hi": "स्पष्ट रोशनी, फ्रेमिंग और खाली जगह से साफ़ व उपयोगी डिज़ाइन मिलता है।",
              "mr": "स्पष्ट प्रकाश, फ्रेमिंग आणि मोकळ्या जागेमुळे स्वच्छ व उपयुक्त डिझाइन मिळते."
            }
          }
        ]
      },
      "quiz": [
        {
          "id": "q1",
          "scenario": {
            "en": "Why specify 'clean empty right-side space' in a banner prompt?",
            "hi": "बैनर प्रॉम्प्ट में 'दाईं ओर खाली जगह' क्यों लिखनी चाहिए?",
            "mr": "बॅनर प्रॉम्प्टमध्ये 'उजव्या बाजूला मोकळी जागा' का नमूद करावी?"
          },
          "options": [
            {
              "id": "a",
              "label": {
                "en": "Leaves readable room to place crisp typography later without clashing with objects",
                "hi": "बाद में साफ़ टेक्स्ट जोड़ने के लिए बिना टकराव के जगह मिलती है",
                "mr": "नंतर स्वच्छ अक्षरे टाकण्यासाठी चित्रांशी न भिडणारी जागा मिळते"
              },
              "feedback": {
                "en": "Right: intentional negative space makes visuals production-ready.",
                "hi": "सही: खाली जगह से डिज़ाइन तुरंत उपयोग के योग्य बनता है।",
                "mr": "बरोबर: योग्य मोकळ्या जागेमुळे डिझाइन लगेच वापरता येते."
              }
            },
            {
              "id": "b",
              "label": {
                "en": "Forces the model to draw random unreadable letters",
                "hi": "मॉडल से अजीब अक्षर बनवाने के लिए",
                "mr": "मॉडेलकडून चुकीची अक्षरे काढून घेण्यासाठी"
              },
              "feedback": {
                "en": "Wrong: cluttered backgrounds ruin text legibility.",
                "hi": "गलत: भरी हुई पृष्ठभूमि पर टेक्स्ट पढ़ना कठिन होता है।",
                "mr": "चूक: गजबजलेल्या पार्श्वभूमीवर मजकूर वाचता येत नाही."
              }
            }
          ],
          "correctOptionId": "a"
        }
      ],
      "template": {
        "body": {
          "en": "Subject: Brass microscope on a clean wooden study desk. Lighting: Warm morning window light. Composition: 16:9 wide shot, clean empty right-side space for title text. Style: Minimal editorial photography.",
          "hi": "Subject: साफ़ लकड़ी की मेज़ पर पीतल का माइक्रोस्कोप। Lighting: सुबह की गुनगुनी खिड़की की रोशनी। Composition: 16:9 वाइड शॉट, दाईं ओर शीर्षक के लिए खाली जगह। Style: मिनिमल एडिटोरियल फ़ोटोग्राफ़ी।",
          "mr": "Subject: स्वच्छ लाकडी टेबलावर पितळी सूक्ष्मदर्शक. Lighting: सकाळचा कोवळा सूर्यप्रकाश. Composition: 16:9 वाइड शॉट, उजव्या बाजूला शीर्षकासाठी मोकळी जागा. Style: मिनिमल एडिटोरियल फोटोग्राफी."
        },
        "variables": [
          "input",
          "constraints",
          "format"
        ]
      },
      "mission": {
        "instructions": {
          "en": "Apply 'Image Prompt Anatomy' on a real task today and compare the output against your old prompt.",
          "hi": "आज किसी वास्तविक कार्य पर 'इमेज प्रॉम्प्ट संरचना' लागू करें और पुराने प्रॉम्प्ट से परिणाम की तुलना करें।",
          "mr": "आज एका खऱ्या कामावर 'इमेज प्रॉम्प्ट रचना' वापरा आणि जुन्या प्रॉम्प्टशी निकालाची तुलना करा."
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
          "id": "w3-l1-a",
          "type": "assemble_blocks",
          "title": {
            "en": "Assemble: Image Prompt Anatomy",
            "hi": "क्रमबद्ध करें: इमेज प्रॉम्प्ट संरचना",
            "mr": "योग्य क्रम लावा: इमेज प्रॉम्प्ट रचना"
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
                "en": "Subject: Main focal object",
                "hi": "Subject: मुख्य वस्तु",
                "mr": "Subject: मुख्य वस्तू"
              }
            },
            {
              "id": "b2",
              "label": {
                "en": "Lighting & Camera Framing (16:9)",
                "hi": "रोशनी और कैमरा फ्रेमिंग (16:9)",
                "mr": "प्रकाश आणि कॅमेरा फ्रेमिंग (16:9)"
              }
            },
            {
              "id": "b3",
              "label": {
                "en": "Clean negative space + single style",
                "hi": "खाली जगह + एक स्पष्ट शैली",
                "mr": "मोकळी जागा + एकच स्पष्ट शैली"
              }
            },
            {
              "id": "trap",
              "label": {
                "en": "Mix anime, oil painting, and 3D photorealism",
                "hi": "एनीमे, ऑयल पेंटिंग और 3D फ़ोटो सब मिलाएं",
                "mr": "ॲनिमे, ऑईल पेंटिंग आणि 3D फोटो एकत्र करा"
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
          "id": "w3-l1-f",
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
                "en": "Subject: Main focal object",
                "hi": "Subject: मुख्य वस्तु",
                "mr": "Subject: मुख्य वस्तू"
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
                "en": "Combine cartoon, photorealistic, neon cyberpunk, and vintage watercolor together.",
                "hi": "कार्टून, फ़ोटोरियलिस्टिक, नियॉन और वॉटरकलर सबको एक साथ मिलाएं।",
                "mr": "कार्टून, फोटोरियलिस्टिक, निऑन आणि वॉटरकलर सगळे एकत्र करा."
              },
              "isFlaw": true,
              "feedback": {
                "en": "Wrong: cluttered backgrounds ruin text legibility.",
                "hi": "गलत: भरी हुई पृष्ठभूमि पर टेक्स्ट पढ़ना कठिन होता है।",
                "mr": "चूक: गजबजलेल्या पार्श्वभूमीवर मजकूर वाचता येत नाही."
              }
            },
            {
              "id": "l3",
              "text": {
                "en": "Clean negative space + single style",
                "hi": "खाली जगह + एक स्पष्ट शैली",
                "mr": "मोकळी जागा + एकच स्पष्ट शैली"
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
            "en": "Right: intentional negative space makes visuals production-ready.",
            "hi": "सही: खाली जगह से डिज़ाइन तुरंत उपयोग के योग्य बनता है।",
            "mr": "बरोबर: योग्य मोकळ्या जागेमुळे डिझाइन लगेच वापरता येते."
          }
        },
        {
          "id": "w3-l1-s",
          "type": "branching_sim",
          "title": {
            "en": "Thumbnail Framing",
            "hi": "थंबनेल फ्रेमिंग",
            "mr": "थंबनेल फ्रेमिंग"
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
                "en": "You need a 16:9 thumbnail for a Marathi Grammar lecture with room for a bold headline.",
                "hi": "आपको मराठी व्याकरण लेक्चर के लिए 16:9 थंबनेल चाहिए जिसमें शीर्षक की जगह हो।",
                "mr": "तुम्हाला मराठी व्याकरण लेक्चरसाठी 16:9 थंबनेल हवे आहे ज्यात शीर्षकासाठी जागा असेल."
              },
              "choices": [
                {
                  "id": "c1",
                  "label": {
                    "en": "Describe focal subject on left + clean dark-slate negative space on right, 16:9",
                    "hi": "बाईं ओर मुख्य विषय + दाईं ओर साफ़ खाली जगह, 16:9 लिखें",
                    "mr": "डाव्या बाजूला मुख्य विषय + उजवीकडे स्वच्छ मोकळी जागा, 16:9 लिहा"
                  },
                  "next": "e_ok",
                  "tokens": 0
                },
                {
                  "id": "c2",
                  "label": {
                    "en": "Ask for 'best YouTube thumbnail ever with lots of colors'",
                    "hi": "'ढेर सारे रंगों वाला बेस्ट थंबनेल' मांगें",
                    "mr": "'भरपूर रंग असलेले बेस्ट थंबनेल' मागा"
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
                "en": "Right: intentional negative space makes visuals production-ready.",
                "hi": "सही: खाली जगह से डिज़ाइन तुरंत उपयोग के योग्य बनता है।",
                "mr": "बरोबर: योग्य मोकळ्या जागेमुळे डिझाइन लगेच वापरता येते."
              },
              "takeaway": {
                "en": "Explicit lighting, framing, and negative space prevent cluttered AI compositions.",
                "hi": "स्पष्ट रोशनी, फ्रेमिंग और खाली जगह से साफ़ व उपयोगी डिज़ाइन मिलता है।",
                "mr": "स्पष्ट प्रकाश, फ्रेमिंग आणि मोकळ्या जागेमुळे स्वच्छ व उपयुक्त डिझाइन मिळते."
              }
            },
            {
              "id": "e_fail",
              "outcome": "wrong_answer",
              "message": {
                "en": "Wrong: cluttered backgrounds ruin text legibility.",
                "hi": "गलत: भरी हुई पृष्ठभूमि पर टेक्स्ट पढ़ना कठिन होता है।",
                "mr": "चूक: गजबजलेल्या पार्श्वभूमीवर मजकूर वाचता येत नाही."
              },
              "takeaway": {
                "en": "Explicit lighting, framing, and negative space prevent cluttered AI compositions.",
                "hi": "स्पष्ट रोशनी, फ्रेमिंग और खाली जगह से साफ़ व उपयोगी डिज़ाइन मिलता है।",
                "mr": "स्पष्ट प्रकाश, फ्रेमिंग आणि मोकळ्या जागेमुळे स्वच्छ व उपयुक्त डिझाइन मिळते."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "w3-l2",
      "world": 3,
      "order": 2,
      "lastVerified": "2026-12-17",
      "estimatedMinutes": 8,
      "title": {
        "en": "Model-Specific Rules",
        "hi": "मॉडल-विशिष्ट नियम",
        "mr": "मॉडेल-विशिष्ट नियम"
      },
      "hook": {
        "en": "Why does a comma-separated tag soup work poorly in modern natural-language image models?",
        "hi": "आधुनिक इमेज मॉडल्स में कॉमा-सेपरेटेड टैग्स की लंबी सूची ठीक से काम क्यों नहीं करती?",
        "mr": "आधुनिक इमेज मॉडेल्समध्ये स्वल्पविरामाने जोडलेल्या टॅग्सची यादी नीट काम का करत नाही?"
      },
      "concept": {
        "en": "Modern multimodal models understand plain natural sentences far better than keyword spam.\n\n- Avoid empty buzzwords ('8k, masterpiece, trending')\n- Put exact quoted text inside quotes for text-capable models\n- Match aspect ratio parameter to your platform",
        "hi": "आधुनिक मल्टीमॉडल मॉडल कीवर्ड स्पैम की बजाय स्पष्ट स्वाभाविक वाक्य बेहतर समझते हैं।\n\n- खाली शब्दों ('8k, masterpiece') से बचें\n- सटीक टेक्स्ट को उद्धरण चिह्नों में लिखें\n- प्लेटफॉर्म के अनुसार आस्पेक्ट रेशियो चुनें",
        "mr": "आधुनिक मल्टीमॉडल मॉडेल्स कीवर्ड स्पॅमपेक्षा साधी नैसर्गिक वाक्ये जास्त चांगली समजतात.\n\n- रिकामे शब्द ('8k, masterpiece') टाळा\n- नेमका मजकूर अवतरण चिन्हात लिहा\n- प्लॅटफॉर्मनुसार आस्पेक्ट रेशियो निवडा"
      },
      "comparison": {
        "bad": {
          "en": "book, study, 8k, ultra HD, masterpiece, trending, hyperreal, best quality",
          "hi": "बुक, स्टडी, 8k, अल्ट्रा HD, मास्टरपीस, ट्रेंडिंग",
          "mr": "बुक, स्टडी, 8k, अल्ट्रा HD, मास्टरपीस, ट्रेंडिंग"
        },
        "pro": {
          "en": "A clean studio photograph of an open notebook and fountain pen on warm ivory paper, soft side lighting, shallow depth of field, 4:5 vertical portrait.",
          "hi": "गर्म आइवरी पेपर पर खुली नोटबुक और फाउंटेन पेन की साफ़ स्टूडियो फ़ोटो, हल्की साइड लाइटिंग, 4:5 वर्टिकल पोर्ट्रेट।",
          "mr": "उबदार आयव्हरी कागदावर उघडी वही आणि फाउंटेन पेनचा स्वच्छ स्टुडिओ फोटो, सौम्य बाजूचा प्रकाश, 4:5 उभा पोर्ट्रेट."
        },
        "reasons": [
          {
            "technique": "natural-language-visuals",
            "why": {
              "en": "Plain descriptive sentences control object placement far more accurately than tag spam.",
              "hi": "स्पष्ट वर्णनात्मक वाक्य कीवर्ड सूची से कहीं बेहतर नियंत्रण देते हैं।",
              "mr": "स्पष्ट वर्णनात्मक वाक्ये कीवर्ड यादीपेक्षा खूप चांगले नियंत्रण देतात."
            }
          }
        ]
      },
      "quiz": [
        {
          "id": "q1",
          "scenario": {
            "en": "Which phrasing gives cleaner typography inside an AI-generated poster?",
            "hi": "AI पोस्टर में साफ़ टेक्स्ट के लिए कौन सा तरीका बेहतर है?",
            "mr": "AI पोस्टरमध्ये स्वच्छ अक्षरांसाठी कोणती पद्धत चांगली आहे?"
          },
          "options": [
            {
              "id": "a",
              "label": {
                "en": "Short exact phrase in quotes: Title reads \"STUDY HUB\" in clean bold sans-serif",
                "hi": "उद्धरण में छोटा सटीक शीर्षक: \"STUDY HUB\" साफ़ बोल्ड फॉन्ट में",
                "mr": "अवतरण चिन्हात छोटे अचूक शीर्षक: \"STUDY HUB\" स्वच्छ बोल्ड फॉन्टमध्ये"
              },
              "feedback": {
                "en": "Right: short quoted phrases render cleanly; long paragraphs garble.",
                "hi": "सही: छोटे उद्धृत शब्द साफ़ बनते हैं; लंबे पैराग्राफ बिगड़ जाते हैं।",
                "mr": "बरोबर: छोटे अवतरित शब्द स्वच्छ येतात; मोठे परिच्छेद बिघडतात."
              }
            },
            {
              "id": "b",
              "label": {
                "en": "A 40-word paragraph embedded inside the image",
                "hi": "इमेज के अंदर 40 शब्दों का पूरा पैराग्राफ",
                "mr": "चित्राच्या आत 40 शब्दांचा संपूर्ण परिच्छेद"
              },
              "feedback": {
                "en": "Wrong: image models distort dense body paragraphs.",
                "hi": "गलत: इमेज मॉडल लंबे टेक्स्ट पैराग्राफ को बिगाड़ देते हैं।",
                "mr": "चूक: इमेज मॉडेल्स दाट परिच्छेद बिघडवतात."
              }
            }
          ],
          "correctOptionId": "a"
        }
      ],
      "template": {
        "body": {
          "en": "A clean studio photograph of an open notebook and fountain pen on warm ivory paper, soft side lighting, shallow depth of field, 4:5 vertical portrait.",
          "hi": "गर्म आइवरी पेपर पर खुली नोटबुक और फाउंटेन पेन की साफ़ स्टूडियो फ़ोटो, हल्की साइड लाइटिंग, 4:5 वर्टिकल पोर्ट्रेट।",
          "mr": "उबदार आयव्हरी कागदावर उघडी वही आणि फाउंटेन पेनचा स्वच्छ स्टुडिओ फोटो, सौम्य बाजूचा प्रकाश, 4:5 उभा पोर्ट्रेट."
        },
        "variables": [
          "input",
          "constraints",
          "format"
        ]
      },
      "mission": {
        "instructions": {
          "en": "Apply 'Model-Specific Rules' on a real task today and compare the output against your old prompt.",
          "hi": "आज किसी वास्तविक कार्य पर 'मॉडल-विशिष्ट नियम' लागू करें और पुराने प्रॉम्प्ट से परिणाम की तुलना करें।",
          "mr": "आज एका खऱ्या कामावर 'मॉडेल-विशिष्ट नियम' वापरा आणि जुन्या प्रॉम्प्टशी निकालाची तुलना करा."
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
          "id": "w3-l2-a",
          "type": "assemble_blocks",
          "title": {
            "en": "Assemble: Model-Specific Rules",
            "hi": "क्रमबद्ध करें: मॉडल-विशिष्ट नियम",
            "mr": "योग्य क्रम लावा: मॉडेल-विशिष्ट नियम"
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
                "en": "Use plain natural sentences",
                "hi": "स्वाभाविक स्पष्ट वाक्य लिखें",
                "mr": "सोपी नैसर्गिक वाक्ये लिहा"
              }
            },
            {
              "id": "b2",
              "label": {
                "en": "Keep quoted image text under 4 words",
                "hi": "उद्धृत टेक्स्ट 4 शब्दों से कम रखें",
                "mr": "अवतरणातील मजकूर 4 शब्दांपेक्षा कमी ठेवा"
              }
            },
            {
              "id": "b3",
              "label": {
                "en": "Set exact platform aspect ratio",
                "hi": "प्लेटफॉर्म का सही अनुपात चुनें",
                "mr": "प्लॅटफॉर्मचा योग्य आस्पेक्ट रेशियो निवडा"
              }
            },
            {
              "id": "trap",
              "label": {
                "en": "Paste 25 buzzword tags like 8k, trending",
                "hi": "8k, trending जैसे 25 टैग पेस्ट करें",
                "mr": "8k, trending सारखे 25 टॅग्स पेस्ट करा"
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
          "id": "w3-l2-f",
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
                "en": "Use plain natural sentences",
                "hi": "स्वाभाविक स्पष्ट वाक्य लिखें",
                "mr": "सोपी नैसर्गिक वाक्ये लिहा"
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
                "en": "Put a 60-word terms and conditions paragraph inside the generated PNG.",
                "hi": "जेनरेट की गई PNG के अंदर 60 शब्दों की नियम शर्तें लिख दें।",
                "mr": "तयार केलेल्या PNG मध्ये 60 शब्दांच्या अटी व शर्ती लिहा."
              },
              "isFlaw": true,
              "feedback": {
                "en": "Wrong: image models distort dense body paragraphs.",
                "hi": "गलत: इमेज मॉडल लंबे टेक्स्ट पैराग्राफ को बिगाड़ देते हैं।",
                "mr": "चूक: इमेज मॉडेल्स दाट परिच्छेद बिघडवतात."
              }
            },
            {
              "id": "l3",
              "text": {
                "en": "Set exact platform aspect ratio",
                "hi": "प्लेटफॉर्म का सही अनुपात चुनें",
                "mr": "प्लॅटफॉर्मचा योग्य आस्पेक्ट रेशियो निवडा"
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
            "en": "Right: short quoted phrases render cleanly; long paragraphs garble.",
            "hi": "सही: छोटे उद्धृत शब्द साफ़ बनते हैं; लंबे पैराग्राफ बिगड़ जाते हैं।",
            "mr": "बरोबर: छोटे अवतरित शब्द स्वच्छ येतात; मोठे परिच्छेद बिघडतात."
          }
        },
        {
          "id": "w3-l2-s",
          "type": "branching_sim",
          "title": {
            "en": "Poster Aspect Ratio",
            "hi": "पोस्टर अनुपात चयन",
            "mr": "पोस्टर आकार निवड"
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
                "en": "You are designing a mobile story graphic (9:16) vs a web hero banner (16:9).",
                "hi": "आप मोबाइल स्टोरी (9:16) बनाम वेब हीरो बैनर (16:9) बना रहे हैं।",
                "mr": "तुम्ही मोबाइल स्टोरी (9:16) आणि वेब बैनर (16:9) तयार करत आहात."
              },
              "choices": [
                {
                  "id": "c1",
                  "label": {
                    "en": "Generate separate 9:16 and 16:9 compositions tailored to each frame",
                    "hi": "दोनों के लिए अलग-अलग 9:16 और 16:9 फ्रेमिंग तैयार करें",
                    "mr": "दोन्हींसाठी वेगवेगळी 9:16 आणि 16:9 फ्रेमिंग तयार करा"
                  },
                  "next": "e_ok",
                  "tokens": 0
                },
                {
                  "id": "c2",
                  "label": {
                    "en": "Generate one square image and stretch it to fit both",
                    "hi": "एक चौकोर इमेज बनाकर दोनों जगह खींचकर लगा दें",
                    "mr": "एक चौरस चित्र बनवून दोन्ही ठिकाणी ताणून बसवा"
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
                "en": "Right: short quoted phrases render cleanly; long paragraphs garble.",
                "hi": "सही: छोटे उद्धृत शब्द साफ़ बनते हैं; लंबे पैराग्राफ बिगड़ जाते हैं।",
                "mr": "बरोबर: छोटे अवतरित शब्द स्वच्छ येतात; मोठे परिच्छेद बिघडतात."
              },
              "takeaway": {
                "en": "Plain descriptive sentences control object placement far more accurately than tag spam.",
                "hi": "स्पष्ट वर्णनात्मक वाक्य कीवर्ड सूची से कहीं बेहतर नियंत्रण देते हैं।",
                "mr": "स्पष्ट वर्णनात्मक वाक्ये कीवर्ड यादीपेक्षा खूप चांगले नियंत्रण देतात."
              }
            },
            {
              "id": "e_fail",
              "outcome": "wrong_answer",
              "message": {
                "en": "Wrong: image models distort dense body paragraphs.",
                "hi": "गलत: इमेज मॉडल लंबे टेक्स्ट पैराग्राफ को बिगाड़ देते हैं।",
                "mr": "चूक: इमेज मॉडेल्स दाट परिच्छेद बिघडवतात."
              },
              "takeaway": {
                "en": "Plain descriptive sentences control object placement far more accurately than tag spam.",
                "hi": "स्पष्ट वर्णनात्मक वाक्य कीवर्ड सूची से कहीं बेहतर नियंत्रण देते हैं।",
                "mr": "स्पष्ट वर्णनात्मक वाक्ये कीवर्ड यादीपेक्षा खूप चांगले नियंत्रण देतात."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "w3-l3",
      "world": 3,
      "order": 3,
      "lastVerified": "2026-12-17",
      "estimatedMinutes": 8,
      "title": {
        "en": "Editing & Consistency",
        "hi": "एडिटिंग और सुसंगति",
        "mr": "एडिटिंग आणि सातत्य"
      },
      "hook": {
        "en": "You need 5 matching lesson illustrations that look like one brand, not 5 random artists. How do you lock visual consistency?",
        "hi": "आपको एक ही ब्रांड जैसे दिखने वाले 5 मैचिंग इलस्ट्रेशन चाहिए। विज़ुअल सुसंगति कैसे लॉक करें?",
        "mr": "तुम्हाला एकाच ब्रँडसारखी दिसणारी 5 चित्रे हवी आहेत. व्हिज्युअल सातत्य कसे टिकवाल?"
      },
      "concept": {
        "en": "Visual consistency comes from reusing a locked Style Sheet block across prompts and editing only one change per iteration.\n\n- Lock color palette, lighting, and lens\n- Change ONLY the subject between cards\n- Use targeted edit instructions ('Change only the jacket to navy')",
        "hi": "सुसंगति के लिए हर प्रॉम्प्ट में एक स्थिर स्टाइल-शीट ब्लॉक रखें और एक बार में केवल एक बदलाव करें।\n\n- रंग पैलेट, रोशनी और लेंस लॉक रखें\n- कार्ड्स के बीच केवल विषय बदलें\n- सटीक एडिट निर्देश दें ('केवल जैकेट का रंग नेवी करें')",
        "mr": "सातत्यासाठी प्रत्येक प्रॉम्प्टमध्ये एकच स्टाइल-शीट ब्लॉक ठेवा आणि एका वेळी फक्त एकच बदल करा.\n\n- रंगसंगती, प्रकाश आणि लेन्स स्थिर ठेवा\n- कार्ड्समध्ये फक्त मुख्य विषय बदला\n- नेमकी एडिट सूचना द्या ('फक्त जॅकेटचा रंग नेव्ही करा')"
      },
      "comparison": {
        "bad": {
          "en": "Draw another similar picture with a laptop.",
          "hi": "लैपटॉप के साथ एक और मिलती-जुलती तस्वीर बनाओ।",
          "mr": "लॅपटॉपसह आणखी एक सारखे चित्र काढा."
        },
        "pro": {
          "en": "Keep the exact same isometric vector style, #0F172A navy background, #F59E0B gold accent, and soft top-left light from our style block. Change ONLY the center object to a minimal laptop.",
          "hi": "हमारे स्टाइल ब्लॉक की वही आइसोमेट्रिक वेक्टर शैली, #0F172A नेवी बैकग्राउंड और #F59E0B गोल्ड एक्सेंट रखें। केवल बीच की वस्तु को मिनिमल लैपटॉप में बदलें।",
          "mr": "आमच्या स्टाइल ब्लॉकमधील तीच आयसोमेट्रिक वेक्टर शैली, #0F172A नेव्ही बॅकग्राउंड आणि #F59E0B गोल्ड अ‍ॅक्सेंट ठेवा. फक्त मधली वस्तू मिनिमल लॅपटॉपमध्ये बदला."
        },
        "reasons": [
          {
            "technique": "locked-style-sheet",
            "why": {
              "en": "Reusing an identical style block keeps an entire series visually cohesive.",
              "hi": "एकसमान स्टाइल ब्लॉक से पूरी सीरीज़ एक जैसी और प्रोफेशनल दिखती है।",
              "mr": "समान स्टाइल ब्लॉक वापरल्याने संपूर्ण मालिका एकसंध व व्यावसायिक दिसते."
            }
          }
        ]
      },
      "quiz": [
        {
          "id": "q1",
          "scenario": {
            "en": "When editing an existing AI image, what prevents unwanted background changes?",
            "hi": "मौजूदा AI इमेज एडिट करते समय बैकग्राउंड को अनचाहे बदलाव से कैसे बचाएं?",
            "mr": "असलेले AI चित्र एडिट करताना बॅकग्राउंडमधील नको असलेले बदल कसे टाळावेत?"
          },
          "options": [
            {
              "id": "a",
              "label": {
                "en": "Explicitly state what must stay unchanged + specify only 1 target edit",
                "hi": "स्पष्ट बताएं कि क्या नहीं बदलना है और केवल 1 बदलाव निर्देश दें",
                "mr": "काय बदलायचे नाही हे स्पष्ट सांगा आणि फक्त 1 नेमका बदल सुचवा"
              },
              "feedback": {
                "en": "Right: preservation instructions anchor untouched regions.",
                "hi": "सही: स्थिर रखने के निर्देश बाकी हिस्सों को सुरक्षित रखते हैं।",
                "mr": "बरोबर: स्थिर ठेवण्याच्या सूचना इतर भाग सुरक्षित ठेवतात."
              }
            },
            {
              "id": "b",
              "label": {
                "en": "Rewrite the whole prompt with brand new adjectives",
                "hi": "नए विशेषणों के साथ पूरा प्रॉम्प्ट दोबारा लिखें",
                "mr": "नवीन विशेषणांसह संपूर्ण प्रॉम्प्ट पुन्हा लिहा"
              },
              "feedback": {
                "en": "Wrong: rewriting everything causes total visual drift.",
                "hi": "गलत: सब दोबारा लिखने से पूरा लुक बदल जाता है।",
                "mr": "चूक: सगळे पुन्हा लिहिल्याने संपूर्ण लूक बदलून जातो."
              }
            }
          ],
          "correctOptionId": "a"
        }
      ],
      "template": {
        "body": {
          "en": "Keep the exact same isometric vector style, #0F172A navy background, #F59E0B gold accent, and soft top-left light from our style block. Change ONLY the center object to a minimal laptop.",
          "hi": "हमारे स्टाइल ब्लॉक की वही आइसोमेट्रिक वेक्टर शैली, #0F172A नेवी बैकग्राउंड और #F59E0B गोल्ड एक्सेंट रखें। केवल बीच की वस्तु को मिनिमल लैपटॉप में बदलें।",
          "mr": "आमच्या स्टाइल ब्लॉकमधील तीच आयसोमेट्रिक वेक्टर शैली, #0F172A नेव्ही बॅकग्राउंड आणि #F59E0B गोल्ड अ‍ॅक्सेंट ठेवा. फक्त मधली वस्तू मिनिमल लॅपटॉपमध्ये बदला."
        },
        "variables": [
          "input",
          "constraints",
          "format"
        ]
      },
      "mission": {
        "instructions": {
          "en": "Apply 'Editing & Consistency' on a real task today and compare the output against your old prompt.",
          "hi": "आज किसी वास्तविक कार्य पर 'एडिटिंग और सुसंगति' लागू करें और पुराने प्रॉम्प्ट से परिणाम की तुलना करें।",
          "mr": "आज एका खऱ्या कामावर 'एडिटिंग आणि सातत्य' वापरा आणि जुन्या प्रॉम्प्टशी निकालाची तुलना करा."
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
          "id": "w3-l3-a",
          "type": "assemble_blocks",
          "title": {
            "en": "Assemble: Editing & Consistency",
            "hi": "क्रमबद्ध करें: एडिटिंग और सुसंगति",
            "mr": "योग्य क्रम लावा: एडिटिंग आणि सातत्य"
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
                "en": "Reuse locked Style & Palette block",
                "hi": "लॉक स्टाइल और पैलेट ब्लॉक दोहराएं",
                "mr": "स्थिर स्टाइल आणि रंग ब्लॉक पुन्हा वापरा"
              }
            },
            {
              "id": "b2",
              "label": {
                "en": "State what must stay unchanged",
                "hi": "स्पष्ट करें कि क्या नहीं बदलना है",
                "mr": "काय बदलायचे नाही हे स्पष्ट सांगा"
              }
            },
            {
              "id": "b3",
              "label": {
                "en": "Swap only the focal subject",
                "hi": "केवल मुख्य विषय बदलें",
                "mr": "फक्त मुख्य विषय बदला"
              }
            },
            {
              "id": "trap",
              "label": {
                "en": "Change lighting and art style on every card",
                "hi": "हर कार्ड पर रोशनी और कला शैली बदल दें",
                "mr": "प्रत्येक कार्डवर प्रकाश आणि कलाशैली बदला"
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
          "id": "w3-l3-f",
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
                "en": "Reuse locked Style & Palette block",
                "hi": "लॉक स्टाइल और पैलेट ब्लॉक दोहराएं",
                "mr": "स्थिर स्टाइल आणि रंग ब्लॉक पुन्हा वापरा"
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
                "en": "Pick a totally random color palette for each of the 6 module icons.",
                "hi": "सभी 6 मॉड्यूल आइकनों के लिए बिल्कुल अलग रैंडम रंग चुनें।",
                "mr": "सर्व 6 मॉड्यूल आयकॉन्ससाठी पूर्णपणे वेगळे रँडम रंग निवडा."
              },
              "isFlaw": true,
              "feedback": {
                "en": "Wrong: rewriting everything causes total visual drift.",
                "hi": "गलत: सब दोबारा लिखने से पूरा लुक बदल जाता है।",
                "mr": "चूक: सगळे पुन्हा लिहिल्याने संपूर्ण लूक बदलून जातो."
              }
            },
            {
              "id": "l3",
              "text": {
                "en": "Swap only the focal subject",
                "hi": "केवल मुख्य विषय बदलें",
                "mr": "फक्त मुख्य विषय बदला"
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
            "en": "Right: preservation instructions anchor untouched regions.",
            "hi": "सही: स्थिर रखने के निर्देश बाकी हिस्सों को सुरक्षित रखते हैं।",
            "mr": "बरोबर: स्थिर ठेवण्याच्या सूचना इतर भाग सुरक्षित ठेवतात."
          }
        },
        {
          "id": "w3-l3-s",
          "type": "branching_sim",
          "title": {
            "en": "6-Card Icon Series",
            "hi": "6-कार्ड आइकन सीरीज़",
            "mr": "6-कार्ड आयकॉन मालिका"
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
                "en": "You need 6 matching subject icons for a study app.",
                "hi": "आपको स्टडी ऐप के लिए 6 मैचिंग विषय आइकन चाहिए।",
                "mr": "तुम्हाला स्टडी ॲपसाठी 6 एकसारखे विषय आयकॉन हवे आहेत."
              },
              "choices": [
                {
                  "id": "c1",
                  "label": {
                    "en": "Lock one Style Block (line weight, palette, lighting) and vary only the icon subject",
                    "hi": "एक स्टाइल ब्लॉक लॉक करें और केवल आइकन विषय बदलें",
                    "mr": "एक स्टाइल ब्लॉक स्थिर ठेवा आणि फक्त आयकॉनचा विषय बदला"
                  },
                  "next": "e_ok",
                  "tokens": 0
                },
                {
                  "id": "c2",
                  "label": {
                    "en": "Write 6 completely unrelated prompts from memory",
                    "hi": "स्मृति से 6 बिल्कुल अलग प्रॉम्प्ट लिखें",
                    "mr": "मनाने 6 पूर्णपणे वेगळे प्रॉम्प्ट लिहा"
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
                "en": "Right: preservation instructions anchor untouched regions.",
                "hi": "सही: स्थिर रखने के निर्देश बाकी हिस्सों को सुरक्षित रखते हैं।",
                "mr": "बरोबर: स्थिर ठेवण्याच्या सूचना इतर भाग सुरक्षित ठेवतात."
              },
              "takeaway": {
                "en": "Reusing an identical style block keeps an entire series visually cohesive.",
                "hi": "एकसमान स्टाइल ब्लॉक से पूरी सीरीज़ एक जैसी और प्रोफेशनल दिखती है।",
                "mr": "समान स्टाइल ब्लॉक वापरल्याने संपूर्ण मालिका एकसंध व व्यावसायिक दिसते."
              }
            },
            {
              "id": "e_fail",
              "outcome": "wrong_answer",
              "message": {
                "en": "Wrong: rewriting everything causes total visual drift.",
                "hi": "गलत: सब दोबारा लिखने से पूरा लुक बदल जाता है।",
                "mr": "चूक: सगळे पुन्हा लिहिल्याने संपूर्ण लूक बदलून जातो."
              },
              "takeaway": {
                "en": "Reusing an identical style block keeps an entire series visually cohesive.",
                "hi": "एकसमान स्टाइल ब्लॉक से पूरी सीरीज़ एक जैसी और प्रोफेशनल दिखती है।",
                "mr": "समान स्टाइल ब्लॉक वापरल्याने संपूर्ण मालिका एकसंध व व्यावसायिक दिसते."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "w3-l4",
      "world": 3,
      "order": 4,
      "lastVerified": "2026-12-17",
      "estimatedMinutes": 8,
      "title": {
        "en": "Video & Audio Workflows",
        "hi": "वीडियो और ऑडियो वर्कफ़्लो",
        "mr": "व्हिडिओ आणि ऑडिओ वर्कफ्लो"
      },
      "hook": {
        "en": "Generating a 60-second explainer in one shot creates awkward pacing. How do pros script audio and short clips cleanly?",
        "hi": "एक ही बार में 60 सेकंड का वीडियो बनाने से गति बिगड़ जाती है। प्रोफेशनल ऑडियो और शॉर्ट क्लिप्स की स्क्रिप्ट कैसे बनाते हैं?",
        "mr": "एकाच झटक्यात 60 सेकंदांचा व्हिडिओ बनवल्यास लय बिघडते. तज्ज्ञ ऑडिओ आणि लहान क्लिप्सची स्क्रिप्ट कशी बनवतात?"
      },
      "concept": {
        "en": "Break media into a Beat Sheet: 5–8 second scenes with paired narration and visual cue.\n\n- Write spoken Marathi/Hindi/English for the ear (short sentences)\n- Mark natural pauses with punctuation\n- Match 1 visual idea per beat",
        "hi": "मीडिया को बीट-शीट में बांटें: 5–8 सेकंड के दृश्य + स्पष्ट वॉइसओवर।\n\n- सुनने में आसान छोटे वाक्य लिखें\n- विराम चिह्नों से स्वाभाविक ठहराव दें\n- हर बीट में केवल 1 विज़ुअल विचार रखें",
        "mr": "मीडियाची बीट-शीट करा: 5–8 सेकंदांचे दृश्य + स्पष्ट निवेदन.\n\n- ऐकायला सोपी लहान वाक्ये लिहा\n- विरामचिन्हांनी नैसर्गिक थांबा द्या\n- प्रत्येक बीटमध्ये फक्त 1 व्हिज्युअल कल्पना ठेवा"
      },
      "comparison": {
        "bad": {
          "en": "Write a script about Indian Constitution.",
          "hi": "भारतीय संविधान पर एक स्क्रिप्ट लिखो।",
          "mr": "भारतीय राज्यघटनेवर एक स्क्रिप्ट लिहा."
        },
        "pro": {
          "en": "Create a 45-second narrated audio script on Fundamental Rights (Articles 12–35) in Marathi. Structure: 5 beats of ~9 seconds each. Short spoken sentences, clear pronunciation, zero jargon.",
          "hi": "मौलिक अधिकारों (अनुच्छेद 12–35) पर 45 सेकंड की हिंदी ऑडियो स्क्रिप्ट लिखें। संरचना: लगभग 9 सेकंड के 5 बीट्स। छोटे बोलचाल के वाक्य, स्पष्ट उच्चारण।",
          "mr": "मूलभूत हक्कांवर (कलम 12–35) 45 सेकंदांची मराठी ऑडिओ स्क्रिप्ट लिहा. रचना: प्रत्येकी ~9 सेकंदांचे 5 बीट्स. लहान बोलकी वाक्ये, स्पष्ट उच्चार."
        },
        "reasons": [
          {
            "technique": "beat-sheet-scripting",
            "why": {
              "en": "Short timed beats keep AI narration natural and easy to pair with visuals.",
              "hi": "समयबद्ध छोटे बीट्स से AI वॉइसओवर स्वाभाविक और स्पष्ट सुनाई देता है।",
              "mr": "वेळेनुसार आखलेल्या लहान बीट्समुळे AI निवेदन नैसर्गिक व स्पष्ट ऐकू येते."
            }
          }
        ]
      },
      "quiz": [
        {
          "id": "q1",
          "scenario": {
            "en": "Why use short sentences with clear punctuation for TTS audio capsules?",
            "hi": "TTS ऑडियो कैप्सूल में छोटे वाक्य और स्पष्ट विराम चिह्न क्यों ज़रूरी हैं?",
            "mr": "TTS ऑडिओ कॅप्सूलमध्ये लहान वाक्ये आणि स्पष्ट विरामचिन्हे का महत्त्वाची आहेत?"
          },
          "options": [
            {
              "id": "a",
              "label": {
                "en": "Controls breathing, pacing, and pronunciation clarity in synthesized voice",
                "hi": "आवाज़ की गति, ठहराव और उच्चारण को स्पष्ट नियंत्रित करता है",
                "mr": "आवाजाचा वेग, थांबा आणि उच्चाराची स्पष्टता नियंत्रित करते"
              },
              "feedback": {
                "en": "Right: punctuation directly guides TTS cadence and emphasis.",
                "hi": "सही: विराम चिह्न सीधे आवाज़ के उतार-चढ़ाव को नियंत्रित करते हैं।",
                "mr": "बरोबर: विरामचिन्हे थेट आवाजाचा चढ-उतार नियंत्रित करतात."
              }
            },
            {
              "id": "b",
              "label": {
                "en": "Makes the MP3 file larger",
                "hi": "MP3 फाइल का आकार बढ़ाता है",
                "mr": "MP3 फाइलचा आकार वाढवते"
              },
              "feedback": {
                "en": "Wrong: run-on sentences make AI voices rush and slur.",
                "hi": "गलत: लंबे वाक्यों में AI आवाज़ तेज़ और अस्पष्ट हो जाती है।",
                "mr": "चूक: लांबलचक वाक्यांमध्ये AI आवाज घाईघाईत व अस्पष्ट होतो."
              }
            }
          ],
          "correctOptionId": "a"
        }
      ],
      "template": {
        "body": {
          "en": "Create a 45-second narrated audio script on Fundamental Rights (Articles 12–35) in Marathi. Structure: 5 beats of ~9 seconds each. Short spoken sentences, clear pronunciation, zero jargon.",
          "hi": "मौलिक अधिकारों (अनुच्छेद 12–35) पर 45 सेकंड की हिंदी ऑडियो स्क्रिप्ट लिखें। संरचना: लगभग 9 सेकंड के 5 बीट्स। छोटे बोलचाल के वाक्य, स्पष्ट उच्चारण।",
          "mr": "मूलभूत हक्कांवर (कलम 12–35) 45 सेकंदांची मराठी ऑडिओ स्क्रिप्ट लिहा. रचना: प्रत्येकी ~9 सेकंदांचे 5 बीट्स. लहान बोलकी वाक्ये, स्पष्ट उच्चार."
        },
        "variables": [
          "input",
          "constraints",
          "format"
        ]
      },
      "mission": {
        "instructions": {
          "en": "Apply 'Video & Audio Workflows' on a real task today and compare the output against your old prompt.",
          "hi": "आज किसी वास्तविक कार्य पर 'वीडियो और ऑडियो वर्कफ़्लो' लागू करें और पुराने प्रॉम्प्ट से परिणाम की तुलना करें।",
          "mr": "आज एका खऱ्या कामावर 'व्हिडिओ आणि ऑडिओ वर्कफ्लो' वापरा आणि जुन्या प्रॉम्प्टशी निकालाची तुलना करा."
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
          "id": "w3-l4-a",
          "type": "assemble_blocks",
          "title": {
            "en": "Assemble: Video & Audio Workflows",
            "hi": "क्रमबद्ध करें: वीडियो और ऑडियो वर्कफ़्लो",
            "mr": "योग्य क्रम लावा: व्हिडिओ आणि ऑडिओ वर्कफ्लो"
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
                "en": "Define total duration (45s)",
                "hi": "कुल अवधि तय करें (45s)",
                "mr": "एकूण कालावधी ठरवा (45s)"
              }
            },
            {
              "id": "b2",
              "label": {
                "en": "Split into 5 timed spoken beats",
                "hi": "5 समयबद्ध बीट्स में बांटें",
                "mr": "5 वेळेनुसार बीट्समध्ये विभागा"
              }
            },
            {
              "id": "b3",
              "label": {
                "en": "Use short sentences + clear punctuation",
                "hi": "छोटे वाक्य + स्पष्ट विराम चिह्न रखें",
                "mr": "लहान वाक्ये + स्पष्ट विरामचिन्हे ठेवा"
              }
            },
            {
              "id": "trap",
              "label": {
                "en": "Write one 120-word run-on sentence",
                "hi": "120 शब्दों का एक ही लंबा वाक्य लिखें",
                "mr": "120 शब्दांचे एकच लांब वाक्य लिहा"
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
          "id": "w3-l4-f",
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
                "en": "Define total duration (45s)",
                "hi": "कुल अवधि तय करें (45s)",
                "mr": "एकूण कालावधी ठरवा (45s)"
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
                "en": "Pack 180 words into a 30-second audio clip with no commas or periods.",
                "hi": "बिना विराम चिह्न के 30 सेकंड के ऑडियो में 180 शब्द भर दें।",
                "mr": "विरामचिन्हांशिवाय 30 सेकंदांच्या ऑडिओमध्ये 180 शब्द कोंबा."
              },
              "isFlaw": true,
              "feedback": {
                "en": "Wrong: run-on sentences make AI voices rush and slur.",
                "hi": "गलत: लंबे वाक्यों में AI आवाज़ तेज़ और अस्पष्ट हो जाती है।",
                "mr": "चूक: लांबलचक वाक्यांमध्ये AI आवाज घाईघाईत व अस्पष्ट होतो."
              }
            },
            {
              "id": "l3",
              "text": {
                "en": "Use short sentences + clear punctuation",
                "hi": "छोटे वाक्य + स्पष्ट विराम चिह्न रखें",
                "mr": "लहान वाक्ये + स्पष्ट विरामचिन्हे ठेवा"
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
            "en": "Right: punctuation directly guides TTS cadence and emphasis.",
            "hi": "सही: विराम चिह्न सीधे आवाज़ के उतार-चढ़ाव को नियंत्रित करते हैं।",
            "mr": "बरोबर: विरामचिन्हे थेट आवाजाचा चढ-उतार नियंत्रित करतात."
          }
        },
        {
          "id": "w3-l4-s",
          "type": "branching_sim",
          "title": {
            "en": "Chapter Audio Capsule",
            "hi": "अध्याय ऑडियो कैप्सूल",
            "mr": "प्रकरण ऑडिओ कॅप्सूल"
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
                "en": "You are generating a 60-second revision audio for Police Bharti aspirants.",
                "hi": "आप पुलिस भर्ती छात्रों के लिए 60 सेकंड का रिवीजन ऑडियो बना रहे हैं।",
                "mr": "तुम्ही पोलीस भरतीच्या विद्यार्थ्यांसाठी 60 सेकंदांचा रिव्हिजन ऑडिओ बनवत आहात."
              },
              "choices": [
                {
                  "id": "c1",
                  "label": {
                    "en": "Script 110–130 crisp spoken words split into 4 clear takeaways",
                    "hi": "4 स्पष्ट बिंदुओं में 110–130 संक्षिप्त बोलचाल के शब्द लिखें",
                    "mr": "4 स्पष्ट मुद्द्यांमध्ये 110–130 सुटसुटीत बोलके शब्द लिहा"
                  },
                  "next": "e_ok",
                  "tokens": 0
                },
                {
                  "id": "c2",
                  "label": {
                    "en": "Paste a dense 500-word textbook table directly into TTS",
                    "hi": "500 शब्दों की पाठ्यपुस्तक तालिका सीधे TTS में पेस्ट कर दें",
                    "mr": "500 शब्दांचा पुस्तकातील तक्ता थेट TTS मध्ये पेस्ट करा"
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
                "en": "Right: punctuation directly guides TTS cadence and emphasis.",
                "hi": "सही: विराम चिह्न सीधे आवाज़ के उतार-चढ़ाव को नियंत्रित करते हैं।",
                "mr": "बरोबर: विरामचिन्हे थेट आवाजाचा चढ-उतार नियंत्रित करतात."
              },
              "takeaway": {
                "en": "Short timed beats keep AI narration natural and easy to pair with visuals.",
                "hi": "समयबद्ध छोटे बीट्स से AI वॉइसओवर स्वाभाविक और स्पष्ट सुनाई देता है।",
                "mr": "वेळेनुसार आखलेल्या लहान बीट्समुळे AI निवेदन नैसर्गिक व स्पष्ट ऐकू येते."
              }
            },
            {
              "id": "e_fail",
              "outcome": "wrong_answer",
              "message": {
                "en": "Wrong: run-on sentences make AI voices rush and slur.",
                "hi": "गलत: लंबे वाक्यों में AI आवाज़ तेज़ और अस्पष्ट हो जाती है।",
                "mr": "चूक: लांबलचक वाक्यांमध्ये AI आवाज घाईघाईत व अस्पष्ट होतो."
              },
              "takeaway": {
                "en": "Short timed beats keep AI narration natural and easy to pair with visuals.",
                "hi": "समयबद्ध छोटे बीट्स से AI वॉइसओवर स्वाभाविक और स्पष्ट सुनाई देता है।",
                "mr": "वेळेनुसार आखलेल्या लहान बीट्समुळे AI निवेदन नैसर्गिक व स्पष्ट ऐकू येते."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "w3-l5",
      "world": 3,
      "order": 5,
      "lastVerified": "2026-12-17",
      "estimatedMinutes": 8,
      "title": {
        "en": "Screenshot-to-Solution",
        "hi": "स्क्रीनशॉट से समाधान",
        "mr": "स्क्रीनशॉटवरून उपाय"
      },
      "hook": {
        "en": "Sending a blurry screenshot with 'fix this' wastes 5 turns. How do you pair a screenshot with context for a 1-turn fix?",
        "hi": "'इसे ठीक करो' लिखकर धुंधला स्क्रीनशॉट भेजने से समय बर्बाद होता है। 1 ही बार में सही समाधान कैसे पाएं?",
        "mr": "'हे दुरुस्त करा' लिहून अस्पष्ट स्क्रीनशॉट पाठवल्याने वेळ वाया जातो. एकाच वेळी अचूक उपाय कसा मिळवाल?"
      },
      "concept": {
        "en": "Multimodal vision models read pixels, not your mind.\n\n- Crop tightly to the relevant UI/error area\n- Mask any personal/API secrets before uploading\n- State Expected vs Actual behavior in 2 lines",
        "hi": "विज़न मॉडल स्क्रीन देखते हैं, आपका मन नहीं पढ़ते।\n\n- केवल ज़रूरी त्रुटि/UI भाग क्रॉप करें\n- अपलोड से पहले निजी डेटा/पासवर्ड छुपाएं\n- अपेक्षित बनाम वास्तविक व्यवहार 2 पंक्तियों में लिखें",
        "mr": "व्हिजन मॉडेल्स स्क्रीन पाहतात, तुमचे मन वाचत नाहीत.\n\n- फक्त आवश्यक त्रुटी/UI भाग क्रॉप करा\n- अपलोडआधी खाजगी माहिती/पासवर्ड लपवा\n- अपेक्षित विरुद्ध प्रत्यक्ष वर्तन 2 ओळींत लिहा"
      },
      "comparison": {
        "bad": {
          "en": "[uploads full desktop screenshot] Why isn't this working?",
          "hi": "[पूरा डेस्कटॉप स्क्रीनशॉट] यह काम क्यों नहीं कर रहा?",
          "mr": "[संपूर्ण डेस्कटॉप स्क्रीनशॉट] हे का चालत नाहीये?"
        },
        "pro": {
          "en": "[cropped error screenshot, secrets masked] Expected: Button submits form. Actual: Button stays greyed out. Inspect the console error in the image and give the 1 root cause.",
          "hi": "[क्रॉप किया त्रुटि स्क्रीनशॉट, निजी डेटा छुपा हुआ] अपेक्षित: बटन फॉर्म सबमिट करे। वास्तविक: बटन ग्रे रहता है। इमेज में कंसोल त्रुटि देखकर 1 मूल कारण बताएं।",
          "mr": "[क्रॉप केलेला त्रुटी स्क्रीनशॉट, खाजगी माहिती लपवलेली] अपेक्षित: बटण फॉर्म सबमिट करेल. प्रत्यक्ष: बटण ग्रे राहते. चित्रातील कन्सोल त्रुटी पाहून 1 मूळ कारण सांगा."
        },
        "reasons": [
          {
            "technique": "cropped-vision-context",
            "why": {
              "en": "Cropping + masking secrets + stating Expected vs Actual yields accurate first-turn diagnoses.",
              "hi": "क्रॉपिंग, निजी डेटा सुरक्षा और अपेक्षित/वास्तविक तुलना से पहली बार में सटीक समाधान मिलता है।",
              "mr": "क्रॉपिंग, गोपनीयता आणि अपेक्षित/प्रत्यक्ष तुलनेमुळे पहिल्याच प्रयत्नात अचूक निदान मिळते."
            }
          }
        ]
      },
      "quiz": [
        {
          "id": "q1",
          "scenario": {
            "en": "What must you ALWAYS check before uploading a screenshot to an AI chat?",
            "hi": "AI चैट पर स्क्रीनशॉट अपलोड करने से पहले हमेशा क्या जांचना चाहिए?",
            "mr": "AI चॅटवर स्क्रीनशॉट अपलोड करण्याआधी नेहमी काय तपासावे?"
          },
          "options": [
            {
              "id": "a",
              "label": {
                "en": "Crop out or blur passwords, phone numbers, OTPs, and API keys",
                "hi": "पासवर्ड, फ़ोन नंबर, OTP और API की को क्रॉप या ब्लर करें",
                "mr": "पासवर्ड, फोन नंबर, OTP आणि API की क्रॉप किंवा ब्लर करा"
              },
              "feedback": {
                "en": "Right: never leak credentials or PII inside screenshots.",
                "hi": "सही: स्क्रीनशॉट में कभी निजी डेटा या पासवर्ड साझा न करें।",
                "mr": "बरोबर: स्क्रीनशॉटमधून कधीही पासवर्ड किंवा खाजगी माहिती शेअर करू नका."
              }
            },
            {
              "id": "b",
              "label": {
                "en": "Increase brightness to 100%",
                "hi": "ब्राइटनेस 100% कर दें",
                "mr": "ब्राइटनेस 100% करा"
              },
              "feedback": {
                "en": "Wrong: brightness does not protect private credentials.",
                "hi": "गलत: ब्राइटनेस से निजी जानकारी सुरक्षित नहीं होती।",
                "mr": "चूक: ब्राइटनेसमुळे खाजगी माहिती सुरक्षित राहत नाही."
              }
            }
          ],
          "correctOptionId": "a"
        }
      ],
      "template": {
        "body": {
          "en": "[cropped error screenshot, secrets masked] Expected: Button submits form. Actual: Button stays greyed out. Inspect the console error in the image and give the 1 root cause.",
          "hi": "[क्रॉप किया त्रुटि स्क्रीनशॉट, निजी डेटा छुपा हुआ] अपेक्षित: बटन फॉर्म सबमिट करे। वास्तविक: बटन ग्रे रहता है। इमेज में कंसोल त्रुटि देखकर 1 मूल कारण बताएं।",
          "mr": "[क्रॉप केलेला त्रुटी स्क्रीनशॉट, खाजगी माहिती लपवलेली] अपेक्षित: बटण फॉर्म सबमिट करेल. प्रत्यक्ष: बटण ग्रे राहते. चित्रातील कन्सोल त्रुटी पाहून 1 मूळ कारण सांगा."
        },
        "variables": [
          "input",
          "constraints",
          "format"
        ]
      },
      "mission": {
        "instructions": {
          "en": "Apply 'Screenshot-to-Solution' on a real task today and compare the output against your old prompt.",
          "hi": "आज किसी वास्तविक कार्य पर 'स्क्रीनशॉट से समाधान' लागू करें और पुराने प्रॉम्प्ट से परिणाम की तुलना करें।",
          "mr": "आज एका खऱ्या कामावर 'स्क्रीनशॉटवरून उपाय' वापरा आणि जुन्या प्रॉम्प्टशी निकालाची तुलना करा."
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
          "id": "w3-l5-a",
          "type": "assemble_blocks",
          "title": {
            "en": "Assemble: Screenshot-to-Solution",
            "hi": "क्रमबद्ध करें: स्क्रीनशॉट से समाधान",
            "mr": "योग्य क्रम लावा: स्क्रीनशॉटवरून उपाय"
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
                "en": "Crop tightly to the error area",
                "hi": "केवल त्रुटि क्षेत्र क्रॉप करें",
                "mr": "फक्त त्रुटीचा भाग क्रॉप करा"
              }
            },
            {
              "id": "b2",
              "label": {
                "en": "Blur/hide any personal data or keys",
                "hi": "निजी डेटा या की छुपाएं",
                "mr": "खाजगी माहिती किंवा की लपवा"
              }
            },
            {
              "id": "b3",
              "label": {
                "en": "State Expected vs Actual behavior",
                "hi": "अपेक्षित बनाम वास्तविक व्यवहार लिखें",
                "mr": "अपेक्षित विरुद्ध प्रत्यक्ष वर्तन लिहा"
              }
            },
            {
              "id": "trap",
              "label": {
                "en": "Upload full screen with open banking tab",
                "hi": "खुले बैंकिंग टैब के साथ पूरी स्क्रीन अपलोड करें",
                "mr": "उघड्या बँकिंग टॅबसह संपूर्ण स्क्रीन अपलोड करा"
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
          "id": "w3-l5-f",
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
                "en": "Crop tightly to the error area",
                "hi": "केवल त्रुटि क्षेत्र क्रॉप करें",
                "mr": "फक्त त्रुटीचा भाग क्रॉप करा"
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
                "en": "Upload the uncropped screenshot showing your .env API keys in the sidebar.",
                "hi": "साइडबार में दिखती .env API की के साथ पूरा स्क्रीनशॉट अपलोड करें।",
                "mr": "साइडबारमध्ये दिसणाऱ्या .env API की सह संपूर्ण स्क्रीनशॉट अपलोड करा."
              },
              "isFlaw": true,
              "feedback": {
                "en": "Wrong: brightness does not protect private credentials.",
                "hi": "गलत: ब्राइटनेस से निजी जानकारी सुरक्षित नहीं होती।",
                "mr": "चूक: ब्राइटनेसमुळे खाजगी माहिती सुरक्षित राहत नाही."
              }
            },
            {
              "id": "l3",
              "text": {
                "en": "State Expected vs Actual behavior",
                "hi": "अपेक्षित बनाम वास्तविक व्यवहार लिखें",
                "mr": "अपेक्षित विरुद्ध प्रत्यक्ष वर्तन लिहा"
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
            "en": "Right: never leak credentials or PII inside screenshots.",
            "hi": "सही: स्क्रीनशॉट में कभी निजी डेटा या पासवर्ड साझा न करें।",
            "mr": "बरोबर: स्क्रीनशॉटमधून कधीही पासवर्ड किंवा खाजगी माहिती शेअर करू नका."
          }
        },
        {
          "id": "w3-l5-s",
          "type": "branching_sim",
          "title": {
            "en": "UI Layout Bug",
            "hi": "UI लेआउट बग",
            "mr": "UI लेआउट त्रुटी"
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
                "en": "A mobile card overflows horizontally on a 360px phone screen.",
                "hi": "360px फ़ोन स्क्रीन पर एक मोबाइल कार्ड बाहर कट रहा है।",
                "mr": "360px फोन स्क्रीनवर एक मोबाइल कार्ड बाजूने कापले जात आहे."
              },
              "choices": [
                {
                  "id": "c1",
                  "label": {
                    "en": "Send cropped 360px screenshot + the card's CSS flex/grid snippet",
                    "hi": "क्रॉप किया 360px स्क्रीनशॉट + कार्ड का CSS स्निपेट भेजें",
                    "mr": "क्रॉप केलेला 360px स्क्रीनशॉट + कार्डचा CSS कोड पाठवा"
                  },
                  "next": "e_ok",
                  "tokens": 0
                },
                {
                  "id": "c2",
                  "label": {
                    "en": "Send only 'My app looks weird' with no screenshot",
                    "hi": "बिना स्क्रीनशॉट के केवल 'मेरा ऐप अजीब दिख रहा है' लिखें",
                    "mr": "स्क्रीनशॉटशिवाय फक्त 'माझे ॲप विचित्र दिसतेय' असे लिहा"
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
                "en": "Right: never leak credentials or PII inside screenshots.",
                "hi": "सही: स्क्रीनशॉट में कभी निजी डेटा या पासवर्ड साझा न करें।",
                "mr": "बरोबर: स्क्रीनशॉटमधून कधीही पासवर्ड किंवा खाजगी माहिती शेअर करू नका."
              },
              "takeaway": {
                "en": "Cropping + masking secrets + stating Expected vs Actual yields accurate first-turn diagnoses.",
                "hi": "क्रॉपिंग, निजी डेटा सुरक्षा और अपेक्षित/वास्तविक तुलना से पहली बार में सटीक समाधान मिलता है।",
                "mr": "क्रॉपिंग, गोपनीयता आणि अपेक्षित/प्रत्यक्ष तुलनेमुळे पहिल्याच प्रयत्नात अचूक निदान मिळते."
              }
            },
            {
              "id": "e_fail",
              "outcome": "wrong_answer",
              "message": {
                "en": "Wrong: brightness does not protect private credentials.",
                "hi": "गलत: ब्राइटनेस से निजी जानकारी सुरक्षित नहीं होती।",
                "mr": "चूक: ब्राइटनेसमुळे खाजगी माहिती सुरक्षित राहत नाही."
              },
              "takeaway": {
                "en": "Cropping + masking secrets + stating Expected vs Actual yields accurate first-turn diagnoses.",
                "hi": "क्रॉपिंग, निजी डेटा सुरक्षा और अपेक्षित/वास्तविक तुलना से पहली बार में सटीक समाधान मिलता है।",
                "mr": "क्रॉपिंग, गोपनीयता आणि अपेक्षित/प्रत्यक्ष तुलनेमुळे पहिल्याच प्रयत्नात अचूक निदान मिळते."
              }
            }
          ]
        }
      ]
    },
    {
      "id": "w3-l6",
      "world": 3,
      "order": 6,
      "lastVerified": "2026-12-17",
      "estimatedMinutes": 8,
      "title": {
        "en": "PDF & Document Analysis (Boss: The Picky Client)",
        "hi": "PDF और दस्तावेज़ विश्लेषण (बॉस: सख्त क्लाइंट)",
        "mr": "PDF आणि दस्तऐवज विश्लेषण (बॉस: चोखंदळ क्लायंट)"
      },
      "hook": {
        "en": "Boss Challenge: A client hands you a 40-page government GR PDF and wants exact eligibility numbers with zero mistakes. How do you extract safely?",
        "hi": "बॉस चुनौती: क्लाइंट ने 40 पेज का सरकारी GR PDF दिया है और शून्य गलती के साथ पात्रता संख्याएं मांगी हैं। सुरक्षित रूप से कैसे निकालें?",
        "mr": "बॉस आव्हान: क्लायंटने 40 पानी सरकारी GR PDF दिले आहे आणि शून्य चुकांसह पात्रता आकडे मागितले आहेत. सुरक्षितपणे कसे काढाल?"
      },
      "concept": {
        "en": "Large PDFs cause models to skim middle pages unless you require page-number citations.\n\n- Require Page Number + Exact Quote for every fact\n- Extract into a structured table\n- Explicitly mark missing fields as 'Not in PDF'",
        "hi": "बड़े PDF में मॉडल बीच के पेज छोड़ सकता है, इसलिए पेज नंबर उद्धरण अनिवार्य करें।\n\n- हर तथ्य के साथ पेज नंबर और सटीक पंक्ति मांगें\n- संरचित तालिका में जानकारी निकालें\n- अनुपलब्ध जानकारी को 'PDF में नहीं' चिह्नित करें",
        "mr": "मोठ्या PDF मध्ये मॉडेल मधली पाने गाळू शकते, म्हणून पान क्रमांक उद्धृत करणे सक्तीचे करा.\n\n- प्रत्येक तथ्यासोबत पान क्रमांक व नेमकी ओळ मागा\n- सुव्यवस्थित तक्त्यात माहिती काढा\n- नसलेली माहिती 'PDF मध्ये नाही' अशी नोंदवा"
      },
      "comparison": {
        "bad": {
          "en": "Summarize this 40-page GR PDF.",
          "hi": "इस 40 पेज के GR PDF का सारांश दें।",
          "mr": "या 40 पानी GR PDF चा सारांश द्या."
        },
        "pro": {
          "en": "From the attached GR PDF ONLY, extract Eligibility, Age Limit, and Last Date into a table: Field | Value | Page No. | Exact Quote. If any field is absent, write 'Not in PDF'.",
          "hi": "केवल संलग्न GR PDF से पात्रता, आयु सीमा और अंतिम तिथि तालिका में निकालें: क्षेत्र | मान | पेज नं. | सटीक पंक्ति। जो न हो, वहां 'PDF में नहीं' लिखें।",
          "mr": "फक्त जोडलेल्या GR PDF मधून पात्रता, वयोमर्यादा आणि अंतिम तारीख तक्त्यात काढा: मुद्दा | मूल्य | पान क्र. | नेमकी ओळ. जे नसेल तिथे 'PDF मध्ये नाही' लिहा."
        },
        "reasons": [
          {
            "technique": "page-cited-extraction",
            "why": {
              "en": "Page numbers + verbatim quotes turn a 40-page audit into a 30-second verification.",
              "hi": "पेज नंबर और सटीक उद्धरण से 40 पेज की जांच 30 सेकंड में हो जाती है।",
              "mr": "पान क्रमांक आणि नेमक्या ओळींमुळे 40 पानांची तपासणी 30 सेकंदांत होते."
            }
          }
        ]
      },
      "quiz": [
        {
          "id": "q1",
          "scenario": {
            "en": "Why require 'Page No. + Exact Quote' when analyzing long PDFs?",
            "hi": "लंबे PDF के विश्लेषण में 'पेज नं. + सटीक उद्धरण' क्यों ज़रूरी है?",
            "mr": "मोठ्या PDF च्या विश्लेषणात 'पान क्र. + नेमकी ओळ' का आवश्यक आहे?"
          },
          "options": [
            {
              "id": "a",
              "label": {
                "en": "Lets you instantly jump to the exact page and verify no number was hallucinated",
                "hi": "आपको तुरंत सही पेज पर जाकर संख्या सत्यापित करने देता है",
                "mr": "तुम्हाला लगेच नेमक्या पानावर जाऊन आकडा खरा आहे का ते तपासता येते"
              },
              "feedback": {
                "en": "Right: verifiable citations eliminate silent middle-page errors.",
                "hi": "सही: सत्यापन योग्य उद्धरण छिपी गलतियों को खत्म करते हैं।",
                "mr": "बरोबर: पडताळता येणारे संदर्भ लपलेल्या चुका संपवतात."
              }
            },
            {
              "id": "b",
              "label": {
                "en": "Makes the PDF download faster",
                "hi": "PDF को तेज़ी से डाउनलोड करता है",
                "mr": "PDF वेगाने डाउनलोड होते"
              },
              "feedback": {
                "en": "Wrong: citations are for accuracy verification, not download speed.",
                "hi": "गलत: उद्धरण सटीकता जांच के लिए होते हैं, डाउनलोड स्पीड के लिए नहीं।",
                "mr": "चूक: संदर्भ अचूकता तपासण्यासाठी असतात, डाउनलोड वेगासाठी नाही."
              }
            }
          ],
          "correctOptionId": "a"
        }
      ],
      "template": {
        "body": {
          "en": "From the attached GR PDF ONLY, extract Eligibility, Age Limit, and Last Date into a table: Field | Value | Page No. | Exact Quote. If any field is absent, write 'Not in PDF'.",
          "hi": "केवल संलग्न GR PDF से पात्रता, आयु सीमा और अंतिम तिथि तालिका में निकालें: क्षेत्र | मान | पेज नं. | सटीक पंक्ति। जो न हो, वहां 'PDF में नहीं' लिखें।",
          "mr": "फक्त जोडलेल्या GR PDF मधून पात्रता, वयोमर्यादा आणि अंतिम तारीख तक्त्यात काढा: मुद्दा | मूल्य | पान क्र. | नेमकी ओळ. जे नसेल तिथे 'PDF मध्ये नाही' लिहा."
        },
        "variables": [
          "input",
          "constraints",
          "format"
        ]
      },
      "mission": {
        "instructions": {
          "en": "Apply 'PDF & Document Analysis (Boss: The Picky Client)' on a real task today and compare the output against your old prompt.",
          "hi": "आज किसी वास्तविक कार्य पर 'PDF और दस्तावेज़ विश्लेषण (बॉस: सख्त क्लाइंट)' लागू करें और पुराने प्रॉम्प्ट से परिणाम की तुलना करें।",
          "mr": "आज एका खऱ्या कामावर 'PDF आणि दस्तऐवज विश्लेषण (बॉस: चोखंदळ क्लायंट)' वापरा आणि जुन्या प्रॉम्प्टशी निकालाची तुलना करा."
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
          "id": "w3-l6-a",
          "type": "assemble_blocks",
          "title": {
            "en": "Assemble: PDF & Document Analysis (Boss: The Picky Client)",
            "hi": "क्रमबद्ध करें: PDF और दस्तावेज़ विश्लेषण (बॉस: सख्त क्लाइंट)",
            "mr": "योग्य क्रम लावा: PDF आणि दस्तऐवज विश्लेषण (बॉस: चोखंदळ क्लायंट)"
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
                "en": "Scope strictly to attached PDF",
                "hi": "केवल संलग्न PDF तक सीमित रखें",
                "mr": "फक्त जोडलेल्या PDF पुरते मर्यादित ठेवा"
              }
            },
            {
              "id": "b2",
              "label": {
                "en": "Request Table: Field | Value | Page | Quote",
                "hi": "तालिका मांगें: क्षेत्र | मान | पेज | उद्धरण",
                "mr": "तक्ता मागा: मुद्दा | मूल्य | पान | ओळ"
              }
            },
            {
              "id": "b3",
              "label": {
                "en": "Require 'Not in PDF' for missing items",
                "hi": "अनुपलब्ध हेतु 'PDF में नहीं' अनिवार्य करें",
                "mr": "नसलेल्या मुद्द्यांसाठी 'PDF मध्ये नाही' सक्तीचे करा"
              }
            },
            {
              "id": "trap",
              "label": {
                "en": "Ask for a casual summary from memory",
                "hi": "स्मृति से सामान्य सारांश मांगें",
                "mr": "स्मृतीतून सामान्य सारांश मागा"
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
          "id": "w3-l6-f",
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
                "en": "Scope strictly to attached PDF",
                "hi": "केवल संलग्न PDF तक सीमित रखें",
                "mr": "फक्त जोडलेल्या PDF पुरते मर्यादित ठेवा"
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
                "en": "If a date is blurry in the scanned PDF, estimate the most likely date.",
                "hi": "यदि स्कैन PDF में तारीख धुंधली हो, तो संभावित तारीख का अनुमान लगा लें।",
                "mr": "स्कॅन PDF मध्ये तारीख अस्पष्ट असल्यास संभाव्य तारखेचा अंदाज लावा."
              },
              "isFlaw": true,
              "feedback": {
                "en": "Wrong: citations are for accuracy verification, not download speed.",
                "hi": "गलत: उद्धरण सटीकता जांच के लिए होते हैं, डाउनलोड स्पीड के लिए नहीं।",
                "mr": "चूक: संदर्भ अचूकता तपासण्यासाठी असतात, डाउनलोड वेगासाठी नाही."
              }
            },
            {
              "id": "l3",
              "text": {
                "en": "Require 'Not in PDF' for missing items",
                "hi": "अनुपलब्ध हेतु 'PDF में नहीं' अनिवार्य करें",
                "mr": "नसलेल्या मुद्द्यांसाठी 'PDF मध्ये नाही' सक्तीचे करा"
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
            "en": "Right: verifiable citations eliminate silent middle-page errors.",
            "hi": "सही: सत्यापन योग्य उद्धरण छिपी गलतियों को खत्म करते हैं।",
            "mr": "बरोबर: पडताळता येणारे संदर्भ लपलेल्या चुका संपवतात."
          }
        },
        {
          "id": "w3-l6-s",
          "type": "branching_sim",
          "title": {
            "en": "Boss: The Picky Client",
            "hi": "बॉस: सख्त क्लाइंट",
            "mr": "बॉस: चोखंदळ क्लायंट"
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
                "en": "The client demands a verified summary of 3 policy changes in a 35-page contract before signing.",
                "hi": "क्लाइंट हस्ताक्षर से पहले 35 पेज के अनुबंध में 3 नीतिगत बदलावों का सत्यापित सारांश मांगता है।",
                "mr": "क्लायंट सही करण्यापूर्वी 35 पानी करारातील 3 धोरणात्मक बदलांचा तपासलेला सारांश मागतो."
              },
              "choices": [
                {
                  "id": "c1",
                  "label": {
                    "en": "Extract each change with Clause No., Page No., and Verbatim Quote, then spot-check",
                    "hi": "हर बदलाव को क्लॉज़ नं., पेज नं. और सटीक उद्धरण के साथ निकालें और जांचें",
                    "mr": "प्रत्येक बदल कलम क्र., पान क्र. आणि नेमक्या ओळीसह काढा व तपासा"
                  },
                  "next": "e_ok",
                  "tokens": 0
                },
                {
                  "id": "c2",
                  "label": {
                    "en": "Send a 3-bullet unverified summary straight to the client",
                    "hi": "बिना जांच का 3-बुलेट सारांश सीधे क्लाइंट को भेज दें",
                    "mr": "न तपासलेला 3-बुलेट सारांश थेट क्लायंटला पाठवा"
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
                "en": "Right: verifiable citations eliminate silent middle-page errors.",
                "hi": "सही: सत्यापन योग्य उद्धरण छिपी गलतियों को खत्म करते हैं।",
                "mr": "बरोबर: पडताळता येणारे संदर्भ लपलेल्या चुका संपवतात."
              },
              "takeaway": {
                "en": "Page numbers + verbatim quotes turn a 40-page audit into a 30-second verification.",
                "hi": "पेज नंबर और सटीक उद्धरण से 40 पेज की जांच 30 सेकंड में हो जाती है।",
                "mr": "पान क्रमांक आणि नेमक्या ओळींमुळे 40 पानांची तपासणी 30 सेकंदांत होते."
              }
            },
            {
              "id": "e_fail",
              "outcome": "wrong_answer",
              "message": {
                "en": "Wrong: citations are for accuracy verification, not download speed.",
                "hi": "गलत: उद्धरण सटीकता जांच के लिए होते हैं, डाउनलोड स्पीड के लिए नहीं।",
                "mr": "चूक: संदर्भ अचूकता तपासण्यासाठी असतात, डाउनलोड वेगासाठी नाही."
              },
              "takeaway": {
                "en": "Page numbers + verbatim quotes turn a 40-page audit into a 30-second verification.",
                "hi": "पेज नंबर और सटीक उद्धरण से 40 पेज की जांच 30 सेकंड में हो जाती है।",
                "mr": "पान क्रमांक आणि नेमक्या ओळींमुळे 40 पानांची तपासणी 30 सेकंदांत होते."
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
    window.AI_LAB_WORLDS[3] = WORLD_3_V2;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = WORLD_3_V2;
  }
})();
