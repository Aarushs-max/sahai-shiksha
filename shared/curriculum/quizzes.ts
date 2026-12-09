import type { Quiz } from '../types.js';

export const SEED_QUIZZES: Quiz[] = [
  {
    quizId: 'quiz-digital-literacy',
    categoryId: 'digital-literacy',
    localizedTitle: {
      en: 'Digital Skills Check',
      hi: 'डिजिटल कौशल प्रश्नोत्तरी',
      mr: 'डिजिटल कौशल्य चाचणी',
    },
    localizedDescription: {
      en: '5 quick voice-or-tap questions about smartphones, internet search, and online safety.',
      hi: 'स्मार्टफोन, इंटरनेट खोज और ऑनलाइन सुरक्षा पर 5 आसान सवाल।',
      mr: 'स्मार्टफोन, इंटरनेट शोध आणि ऑनलाइन सुरक्षिततेवरील ५ सोपे प्रश्न.',
    },
    passingPercentage: 60,
    questions: [
      {
        questionId: 'dl-q1',
        type: 'multiple_choice',
        localizedPrompt: {
          en: 'Which button on the side of your phone makes SahAI’s voice louder?',
          hi: 'फोन के किनारे कौन-सा बटन SahAI की आवाज़ को तेज़ करता है?',
          mr: 'फोनच्या बाजूचे कोणते बटण SahAI चा आवाज मोठा करते?',
        },
        options: [
          {
            optionId: 'a',
            localizedLabel: { en: 'Volume Up button', hi: 'वॉल्यूम अप बटन', mr: 'व्हॉल्यूम अप बटण' },
            voiceKeywords: ['volume', 'loud', 'up', 'वॉल्यूम', 'आवाज़', 'व्हॉल्यूम'],
          },
          {
            optionId: 'b',
            localizedLabel: { en: 'Charging port', hi: 'चार्जिंग पोर्ट', mr: 'चार्जिंग पोर्ट' },
            voiceKeywords: ['charge', 'charging', 'चार्ज'],
          },
          {
            optionId: 'c',
            localizedLabel: { en: 'SIM tray', hi: 'सिम ट्रे', mr: 'सिम ट्रे' },
            voiceKeywords: ['sim', 'सिम'],
          },
        ],
        correctOptionId: 'a',
        localizedExplanation: {
          en: 'Pressing the upper part of the Volume button increases sound clearly.',
          hi: 'वॉल्यूम बटन का ऊपरी हिस्सा दबाने से आवाज़ साफ और तेज़ होती है।',
          mr: 'व्हॉल्यूम बटणाचा वरचा भाग दाबल्याने आवाज स्पष्ट आणि मोठा होतो.',
        },
      },
      {
        questionId: 'dl-q2',
        type: 'picture_based',
        visualKey: 'mic-icon',
        localizedPrompt: {
          en: 'Look at this Microphone icon. What can you do with it in Google Search?',
          hi: 'इस माइक आइकन को देखें। गूगल सर्च में इससे आप क्या कर सकते हैं?',
          mr: 'हे माइक चिन्ह पहा. गुगल सर्चमध्ये याचा वापर कशासाठी होतो?',
        },
        options: [
          {
            optionId: 'a',
            localizedLabel: {
              en: 'Speak your question instead of typing',
              hi: 'टाइप करने के बजाय बोलकर सवाल पूछना',
              mr: 'टाईप न करता बोलून प्रश्न विचारणे',
            },
            voiceKeywords: ['speak', 'voice', 'बोल', 'माइक', 'बोला'],
          },
          {
            optionId: 'b',
            localizedLabel: {
              en: 'Delete all contacts',
              hi: 'सभी नंबर हटाना',
              mr: 'सर्व नंबर काढून टाकणे',
            },
            voiceKeywords: ['delete', 'remove', 'हटा'],
          },
          {
            optionId: 'c',
            localizedLabel: {
              en: 'Turn off battery',
              hi: 'बैटरी बंद करना',
              mr: 'बॅटरी बंद करणे',
            },
            voiceKeywords: ['battery', 'बैटरी'],
          },
        ],
        correctOptionId: 'a',
        localizedExplanation: {
          en: 'The microphone icon lets you search by speaking in Hindi, Marathi, or English.',
          hi: 'माइक आइकन से आप हिंदी, मराठी या अंग्रेज़ी में बोलकर जानकारी खोज सकते हैं।',
          mr: 'माइक चिन्हामुळे तुम्ही मराठी, हिंदी किंवा इंग्रजीत बोलून माहिती शोधू शकता.',
        },
      },
      {
        questionId: 'dl-q3',
        type: 'true_false',
        localizedPrompt: {
          en: 'True or False: You should share your email password with friends so they can remember it.',
          hi: 'सही या गलत: दोस्तों को अपना ईमेल पासवर्ड बता देना चाहिए ताकि वे याद रखें।',
          mr: 'चूक की बरोबर: मित्रांना लक्षात ठेवण्यासाठी तुमचा ईमेल पासवर्ड सांगावा.',
        },
        options: [
          {
            optionId: 'true',
            localizedLabel: { en: 'True', hi: 'सही', mr: 'बरोबर' },
            voiceKeywords: ['true', 'yes', 'सही', 'हाँ', 'बरोबर', 'हो'],
          },
          {
            optionId: 'false',
            localizedLabel: { en: 'False', hi: 'गलत', mr: 'चूक' },
            voiceKeywords: ['false', 'no', 'गलत', 'नहीं', 'चूक', 'नाही'],
          },
        ],
        correctOptionId: 'false',
        localizedExplanation: {
          en: 'False! Never share your password; keep it written safely at home.',
          hi: 'गलत! अपना पासवर्ड कभी किसी को न बताएं; इसे घर पर सुरक्षित लिखकर रखें।',
          mr: 'चूक! पासवर्ड कधीही कोणाला सांगू नका; तो घरी सुरक्षित लिहून ठेवा.',
        },
      },
      {
        questionId: 'dl-q4',
        type: 'multiple_choice',
        localizedPrompt: {
          en: 'When battery falls below 20%, what should you do?',
          hi: 'बैटरी 20% से कम हो जाए, तो क्या करना चाहिए?',
          mr: 'बॅटरी २०% पेक्षा कमी झाल्यास काय करावे?',
        },
        options: [
          {
            optionId: 'a',
            localizedLabel: {
              en: 'Plug in an undamaged charger with dry hands',
              hi: 'सूखे हाथों से सही चार्जर लगाना',
              mr: 'कोरड्या हातांनी सुरक्षित चार्जर लावणे',
            },
            voiceKeywords: ['charger', 'dry', 'चार्जर', 'सूखे'],
          },
          {
            optionId: 'b',
            localizedLabel: {
              en: 'Use a broken exposed wire',
              hi: 'कटे हुए तार से चार्ज करना',
              mr: 'तुटलेल्या वायरने चार्ज करणे',
            },
            voiceKeywords: ['broken', 'कटे'],
          },
        ],
        correctOptionId: 'a',
        localizedExplanation: {
          en: 'Always charge safely with dry hands and a good cable.',
          hi: 'हमेशा सूखे हाथों और बिना कटी केबल से ही फोन चार्ज करें।',
          mr: 'नेहमी कोरड्या हातांनी आणि चांगल्या केबलनेच फोन चार्ज करा.',
        },
      },
      {
        questionId: 'dl-q5',
        type: 'picture_based',
        visualKey: 'padlock-icon',
        localizedPrompt: {
          en: 'What does a Padlock icon beside a website address (HTTPS) mean?',
          hi: 'वेबसाइट के पते के पास ताले (HTTPS) के निशान का क्या मतलब है?',
          mr: 'वेबसाइट पत्त्याशेजारी कुलूपाचे चिन्ह (HTTPS) काय दर्शवते?',
        },
        options: [
          {
            optionId: 'a',
            localizedLabel: {
              en: 'The connection is encrypted and safer',
              hi: 'कनेक्शन सुरक्षित और एन्क्रिप्टेड है',
              mr: 'कनेक्शन सुरक्षित आणि एन्क्रिप्टेड आहे',
            },
            voiceKeywords: ['safe', 'secure', 'सुरक्षित'],
          },
          {
            optionId: 'b',
            localizedLabel: {
              en: 'Your phone is broken',
              hi: 'आपका फोन खराब हो गया है',
              mr: 'तुमचा फोन खराब झाला आहे',
            },
            voiceKeywords: ['broken', 'खराब'],
          },
        ],
        correctOptionId: 'a',
        localizedExplanation: {
          en: 'The padlock means data sent between your phone and the website is protected.',
          hi: 'ताले का निशान बताता है कि आपके फोन और वेबसाइट के बीच की जानकारी सुरक्षित है।',
          mr: 'कुलूपाचे चिन्ह म्हणजे तुमच्या फोन आणि वेबसाइटमधील माहिती सुरक्षित असते.',
        },
      },
    ],
  },

  {
    quizId: 'quiz-safe-payments',
    categoryId: 'safe-payments',
    localizedTitle: {
      en: 'Safe Digital Payments Quiz',
      hi: 'सुरक्षित भुगतान प्रश्नोत्तरी',
      mr: 'सुरक्षित पेमेंट चाचणी',
    },
    localizedDescription: {
      en: 'Test your knowledge of UPI PIN rules, QR codes, OTP safety, and helpline 1930.',
      hi: 'यूपीआई पिन नियम, क्यूआर कोड, ओटीपी सुरक्षा और 1930 हेल्पलाइन की जांच करें।',
      mr: 'यूपीआय पिन नियम, क्यूआर कोड, ओटीपी सुरक्षा आणि १९३० हेल्पलाइन तपासा.',
    },
    passingPercentage: 60,
    questions: [
      {
        questionId: 'sp-q1',
        type: 'true_false',
        localizedPrompt: {
          en: 'True or False: You must enter your UPI PIN to RECEIVE money into your bank account.',
          hi: 'सही या गलत: बैंक खाते में पैसे पाने के लिए भी यूपीआई पिन डालना ज़रूरी है।',
          mr: 'चूक की बरोबर: बँक खात्यात पैसे येण्यासाठी यूपीआय पिन टाकावा लागतो.',
        },
        options: [
          {
            optionId: 'true',
            localizedLabel: { en: 'True', hi: 'सही', mr: 'बरोबर' },
            voiceKeywords: ['true', 'सही', 'बरोबर'],
          },
          {
            optionId: 'false',
            localizedLabel: { en: 'False', hi: 'गलत', mr: 'चूक' },
            voiceKeywords: ['false', 'गलत', 'चूक'],
          },
        ],
        correctOptionId: 'false',
        localizedExplanation: {
          en: 'False! You enter your UPI PIN ONLY when sending money out.',
          hi: 'गलत! यूपीआई पिन केवल तब डालें जब आप किसी को पैसे भेज रहे हों।',
          mr: 'चूक! यूपीआय पिन फक्त तुम्ही पैसे पाठवतानाच टाकायचा असतो.',
        },
      },
      {
        questionId: 'sp-q2',
        type: 'picture_based',
        visualKey: 'qr-icon',
        localizedPrompt: {
          en: 'After scanning a shop QR code, what is the FIRST thing to verify before typing the amount?',
          hi: 'दुकान का क्यूआर कोड स्कैन करने के बाद, रकम भरने से पहले सबसे पहले क्या जांचें?',
          mr: 'दुकानाचा क्यूआर कोड स्कॅन केल्यानंतर रक्कम टाकण्यापूर्वी सर्वात आधी काय तपासावे?',
        },
        options: [
          {
            optionId: 'a',
            localizedLabel: {
              en: 'The shopkeeper’s verified name on screen',
              hi: 'स्क्रीन पर दुकानदार का सही नाम',
              mr: 'स्क्रीनवर दिसणारे दुकानदाराचे नाव',
            },
            voiceKeywords: ['name', 'shopkeeper', 'नाम', 'नाव'],
          },
          {
            optionId: 'b',
            localizedLabel: {
              en: 'Your phone wallpaper',
              hi: 'फोन का वॉलपेपर',
              mr: 'फोनचा वॉलपेपर',
            },
            voiceKeywords: ['wallpaper', 'वॉलपेपर'],
          },
        ],
        correctOptionId: 'a',
        localizedExplanation: {
          en: 'Always confirm the recipient name displayed on screen with the shopkeeper.',
          hi: 'हमेशा स्क्रीन पर दिखने वाले नाम की दुकानदार से पुष्टि करें।',
          mr: 'स्क्रीनवर दिसणाऱ्या नावाची दुकानदाराशी नेहमी खात्री करा.',
        },
      },
      {
        questionId: 'sp-q3',
        type: 'multiple_choice',
        localizedPrompt: {
          en: 'A caller says your bank KYC will close tonight unless you share your SMS OTP. What should you do?',
          hi: 'कोई कॉल करके कहे कि आज बैंक केवाईसी बंद होगी, ओटीपी बताएं—तो आप क्या करेंगे?',
          mr: 'कोणी कॉल करून आज केवायसी बंद होईल आणि ओटीपी सांगा असे म्हटल्यास काय कराल?',
        },
        options: [
          {
            optionId: 'a',
            localizedLabel: {
              en: 'Hang up immediately and never share the OTP',
              hi: 'तुरंत फोन काटें और ओटीपी कभी न बताएं',
              mr: 'तात्काळ फोन बंद करा आणि ओटीपी कधीही देऊ नका',
            },
            voiceKeywords: ['hang up', 'never', 'काटें', 'बंद', 'नहीं'],
          },
          {
            optionId: 'b',
            localizedLabel: {
              en: 'Read the 6-digit OTP quickly',
              hi: 'जल्दी से 6 अंकों का ओटीपी बता दें',
              mr: 'लगेच ६ अंकी ओटीपी सांगा',
            },
            voiceKeywords: ['read', 'tell', 'बता'],
          },
        ],
        correctOptionId: 'a',
        localizedExplanation: {
          en: 'Real banks never ask for OTPs on phone calls. Hang up right away.',
          hi: 'असली बैंक कभी फोन पर ओटीपी नहीं मांगते। तुरंत कॉल काट दें।',
          mr: 'खऱ्या बँका कधीही फोनवर ओटीपी मागत नाहीत. लगेच कॉल बंद करा.',
        },
      },
      {
        questionId: 'sp-q4',
        type: 'multiple_choice',
        localizedPrompt: {
          en: 'Which free national helpline number should you call immediately after cyber payment fraud?',
          hi: 'ऑनलाइन भुगतान ठगी होने पर तुरंत किस मुफ्त राष्ट्रीय हेल्पलाइन पर कॉल करना चाहिए?',
          mr: 'ऑनलाइन पेमेंट फसवणूक झाल्यास तात्काळ कोणत्या मोफत राष्ट्रीय हेल्पलाइनवर कॉल करावा?',
        },
        options: [
          {
            optionId: 'a',
            localizedLabel: { en: '1930', hi: '1930', mr: '१९३० (1930)' },
            voiceKeywords: ['1930', 'nineteen thirty', 'उन्नीस सौ तीस'],
          },
          {
            optionId: 'b',
            localizedLabel: { en: '9999', hi: '9999', mr: '९९९९' },
            voiceKeywords: ['9999'],
          },
          {
            optionId: 'c',
            localizedLabel: { en: '0000', hi: '0000', mr: '००००' },
            voiceKeywords: ['0000'],
          },
        ],
        correctOptionId: 'a',
        localizedExplanation: {
          en: '1930 is India’s 24x7 National Cyber Crime Helpline.',
          hi: '1930 भारत की 24 घंटे चलने वाली राष्ट्रीय साइबर क्राइम हेल्पलाइन है।',
          mr: '१९३० ही भारताची २४ तास राष्ट्रीय सायबर क्राइम हेल्पलाइन आहे.',
        },
      },
      {
        questionId: 'sp-q5',
        type: 'true_false',
        localizedPrompt: {
          en: 'True or False: You should cover the keypad with your hand when entering your UPI PIN in public.',
          hi: 'सही या गलत: भीड़भाड़ वाली जगह पर यूपीआई पिन डालते समय कीपैड हाथ से ढक लेना चाहिए।',
          mr: 'चूक की बरोबर: सार्वजनिक ठिकाणी यूपीआय पिन टाकताना कीपॅड हाताने झाकावा.',
        },
        options: [
          {
            optionId: 'true',
            localizedLabel: { en: 'True', hi: 'सही', mr: 'बरोबर' },
            voiceKeywords: ['true', 'सही', 'बरोबर'],
          },
          {
            optionId: 'false',
            localizedLabel: { en: 'False', hi: 'गलत', mr: 'चूक' },
            voiceKeywords: ['false', 'गलत', 'चूक'],
          },
        ],
        correctOptionId: 'true',
        localizedExplanation: {
          en: 'True! Shielding your PIN prevents shoulder-surfing.',
          hi: 'सही! पिन ढकने से आसपास खड़े लोग उसे देख नहीं पाते।',
          mr: 'बरोबर! पिन झाकल्याने आजूबाजूचे लोक तो पाहू शकत नाहीत.',
        },
      },
    ],
  },

  {
    quizId: 'quiz-basic-english',
    categoryId: 'basic-english',
    localizedTitle: {
      en: 'Basic English Confidence Quiz',
      hi: 'बुनियादी अंग्रेज़ी प्रश्नोत्तरी',
      mr: 'मूलभूत इंग्रजी चाचणी',
    },
    localizedDescription: {
      en: 'Practice vowels, signboard words, polite greetings, and daily phrases.',
      hi: 'स्वर, साइनबोर्ड शब्द, विनम्र अभिवादन और रोज़मर्रा के वाक्यों का अभ्यास करें।',
      mr: 'स्वर, पाट्यांवरील शब्द, नम्र शुभेच्छा आणि दैनंदिन वाक्यांचा सराव करा.',
    },
    passingPercentage: 60,
    questions: [
      {
        questionId: 'en-q1',
        type: 'multiple_choice',
        localizedPrompt: {
          en: 'Which set lists the 5 English vowels?',
          hi: 'अंग्रेज़ी के 5 स्वर कौन-से हैं?',
          mr: 'इंग्रजीतील ५ स्वर कोणते आहेत?',
        },
        options: [
          {
            optionId: 'a',
            localizedLabel: { en: 'A, E, I, O, U', hi: 'A, E, I, O, U', mr: 'A, E, I, O, U' },
            voiceKeywords: ['a e i o u', 'aeiou'],
          },
          {
            optionId: 'b',
            localizedLabel: { en: 'B, C, D, F, G', hi: 'B, C, D, F, G', mr: 'B, C, D, F, G' },
            voiceKeywords: ['b c d'],
          },
        ],
        correctOptionId: 'a',
        localizedExplanation: {
          en: 'A, E, I, O, U are the five vowels in the English alphabet.',
          hi: 'A, E, I, O, U अंग्रेज़ी वर्णमाला के पाँच मुख्य स्वर हैं।',
          mr: 'A, E, I, O, U हे इंग्रजी मुळाक्षरातील पाच स्वर आहेत.',
        },
      },
      {
        questionId: 'en-q2',
        type: 'multiple_choice',
        localizedPrompt: {
          en: 'What does the signboard word "EXIT" mean at a railway station?',
          hi: 'रेलवे स्टेशन पर "EXIT" बोर्ड का क्या मतलब होता है?',
          mr: 'रेल्वे स्टेशनवर "EXIT" पाटीचा अर्थ काय होतो?',
        },
        options: [
          {
            optionId: 'a',
            localizedLabel: { en: 'Way out', hi: 'बाहर जाने का रास्ता', mr: 'बाहेर जाण्याचा मार्ग' },
            voiceKeywords: ['out', 'exit', 'बाहर', 'बाहेर जाण्याचा'],
          },
          {
            optionId: 'b',
            localizedLabel: { en: 'Ticket counter', hi: 'टिकट घर', mr: 'तिकीट खिडकी' },
            voiceKeywords: ['ticket', 'टिकट'],
          },
        ],
        correctOptionId: 'a',
        localizedExplanation: {
          en: 'EXIT marks the way out of a building or station.',
          hi: 'EXIT बाहर निकलने के रास्ते को दर्शाता है।',
          mr: 'EXIT म्हणजे इमारत किंवा स्टेशनमधून बाहेर पडण्याचा मार्ग.',
        },
      },
      {
        questionId: 'en-q3',
        type: 'multiple_choice',
        localizedPrompt: {
          en: 'How do you greet someone politely at 9:00 AM?',
          hi: 'सुबह 9 बजे किसी से मिलने पर विनम्रता से क्या कहेंगे?',
          mr: 'सकाळी ९ वाजता भेटल्यावर नम्रपणे काय म्हणाल?',
        },
        options: [
          {
            optionId: 'a',
            localizedLabel: { en: 'Good Morning', hi: 'Good Morning', mr: 'Good Morning' },
            voiceKeywords: ['morning', 'good morning'],
          },
          {
            optionId: 'b',
            localizedLabel: { en: 'Good Night', hi: 'Good Night', mr: 'Good Night' },
            voiceKeywords: ['night'],
          },
        ],
        correctOptionId: 'a',
        localizedExplanation: {
          en: 'We say Good Morning before 12 noon.',
          hi: 'दोपहर 12 बजे से पहले Good Morning कहा जाता है।',
          mr: 'दुपारी १२ पूर्वी Good Morning असे म्हणतात.',
        },
      },
      {
        questionId: 'en-q4',
        type: 'multiple_choice',
        localizedPrompt: {
          en: 'Which polite phrase means "कृपया धीरे बोलें" / "कृपया हळू बोला"?',
          hi: '"कृपया धीरे बोलें" को अंग्रेज़ी में कैसे कहेंगे?',
          mr: '"कृपया हळू बोला" ला इंग्रजीत काय म्हणतात?',
        },
        options: [
          {
            optionId: 'a',
            localizedLabel: {
              en: 'Please speak slowly',
              hi: 'Please speak slowly',
              mr: 'Please speak slowly',
            },
            voiceKeywords: ['slowly', 'please speak'],
          },
          {
            optionId: 'b',
            localizedLabel: { en: 'See you tomorrow', hi: 'See you tomorrow', mr: 'See you tomorrow' },
            voiceKeywords: ['tomorrow'],
          },
        ],
        correctOptionId: 'a',
        localizedExplanation: {
          en: '"Please speak slowly" helps anyone understand English comfortably.',
          hi: '"Please speak slowly" बोलने से सामने वाला आराम से और साफ बोलता है।',
          mr: '"Please speak slowly" म्हटल्यास समोरची व्यक्ती हळू आणि स्पष्ट बोलते.',
        },
      },
      {
        questionId: 'en-q5',
        type: 'true_false',
        localizedPrompt: {
          en: 'True or False: Saying "Thank you" shows gratitude when someone helps you.',
          hi: 'सही या गलत: किसी की मदद मिलने पर "Thank you" कहना आभार व्यक्त करता है।',
          mr: 'चूक की बरोबर: कोणी मदत केल्यावर "Thank you" म्हणणे कृतज्ञता दाखवते.',
        },
        options: [
          {
            optionId: 'true',
            localizedLabel: { en: 'True', hi: 'सही', mr: 'बरोबर' },
            voiceKeywords: ['true', 'सही', 'बरोबर'],
          },
          {
            optionId: 'false',
            localizedLabel: { en: 'False', hi: 'गलत', mr: 'चूक' },
            voiceKeywords: ['false', 'गलत', 'चूक'],
          },
        ],
        correctOptionId: 'true',
        localizedExplanation: {
          en: 'True! "Thank you" is one of the warmest words in English.',
          hi: 'सही! "Thank you" अंग्रेज़ी का सबसे विनम्र और प्यारा शब्द है।',
          mr: 'बरोबर! "Thank you" हा इंग्रजीतील खूप आदरपूर्ण शब्द आहे.',
        },
      },
    ],
  },

  {
    quizId: 'quiz-government-schemes',
    categoryId: 'government-schemes',
    localizedTitle: {
      en: 'Government Portals & Schemes Quiz',
      hi: 'सरकारी योजना जागरूकता प्रश्नोत्तरी',
      mr: 'सरकारी योजना जागरूकता चाचणी',
    },
    localizedDescription: {
      en: 'Check how to spot authentic .gov.in sites and keep your documents safe.',
      hi: 'असली .gov.in साइट पहचानने और दस्तावेज़ सुरक्षित रखने के सवाल हल करें।',
      mr: 'अधिकृत .gov.in साइट ओळखणे आणि कागदपत्रे सुरक्षित ठेवण्याचे प्रश्न सोडवा.',
    },
    passingPercentage: 60,
    questions: [
      {
        questionId: 'gs-q1',
        type: 'multiple_choice',
        localizedPrompt: {
          en: 'Official Indian government websites typically end with which domain?',
          hi: 'असली भारतीय सरकारी वेबसाइट के अंत में आमतौर पर क्या होता है?',
          mr: 'अधिकृत भारतीय सरकारी वेबसाइटच्या शेवटी सहसा काय असते?',
        },
        options: [
          {
            optionId: 'a',
            localizedLabel: { en: '.gov.in or .nic.in', hi: '.gov.in या .nic.in', mr: '.gov.in किंवा .nic.in' },
            voiceKeywords: ['gov', 'nic', 'गव'],
          },
          {
            optionId: 'b',
            localizedLabel: { en: '.free-gift.xyz', hi: '.free-gift.xyz', mr: '.free-gift.xyz' },
            voiceKeywords: ['xyz', 'gift'],
          },
        ],
        correctOptionId: 'a',
        localizedExplanation: {
          en: 'Always verify .gov.in or .nic.in before entering personal details.',
          hi: 'जानकारी भरने से पहले हमेशा .gov.in या .nic.in जरूर जांचें।',
          mr: 'माहिती भरण्यापूर्वी नेहमी .gov.in किंवा .nic.in तपासा.',
        },
      },
      {
        questionId: 'gs-q2',
        type: 'multiple_choice',
        localizedPrompt: {
          en: 'Which official portal helps citizens check eligibility across central & state schemes?',
          hi: 'केंद्र और राज्य की योजनाओं में पात्रता जांचने का आधिकारिक पोर्टल कौन-सा है?',
          mr: 'केंद्र व राज्य योजनांची पात्रता तपासण्याचे अधिकृत पोर्टल कोणते?',
        },
        options: [
          {
            optionId: 'a',
            localizedLabel: { en: 'myscheme.gov.in', hi: 'myscheme.gov.in', mr: 'myscheme.gov.in' },
            voiceKeywords: ['myscheme', 'scheme'],
          },
          {
            optionId: 'b',
            localizedLabel: { en: 'unknown-forward.com', hi: 'unknown-forward.com', mr: 'unknown-forward.com' },
            voiceKeywords: ['unknown'],
          },
        ],
        correctOptionId: 'a',
        localizedExplanation: {
          en: 'myscheme.gov.in is the Government of India’s unified scheme discovery portal.',
          hi: 'myscheme.gov.in भारत सरकार का आधिकारिक योजना खोज पोर्टल है।',
          mr: 'myscheme.gov.in हे भारत सरकारचे अधिकृत योजना शोध पोर्टल आहे.',
        },
      },
      {
        questionId: 'gs-q3',
        type: 'true_false',
        localizedPrompt: {
          en: 'True or False: You should hand over your original Aadhaar card permanently to an unknown agent.',
          hi: 'सही या गलत: किसी अनजान एजेंट को अपना मूल आधार कार्ड हमेशा के लिए दे देना चाहिए।',
          mr: 'चूक की बरोबर: तुमचे मूळ आधार कार्ड अनोळखी एजंटकडे कायमचे द्यावे.',
        },
        options: [
          {
            optionId: 'true',
            localizedLabel: { en: 'True', hi: 'सही', mr: 'बरोबर' },
            voiceKeywords: ['true', 'सही', 'बरोबर'],
          },
          {
            optionId: 'false',
            localizedLabel: { en: 'False', hi: 'गलत', mr: 'चूक' },
            voiceKeywords: ['false', 'गलत', 'चूक'],
          },
        ],
        correctOptionId: 'false',
        localizedExplanation: {
          en: 'False! Always keep original documents safely with yourself.',
          hi: 'गलत! अपने मूल दस्तावेज़ हमेशा अपने पास ही सुरक्षित रखें।',
          mr: 'चूक! मूळ कागदपत्रे नेहमी स्वतःकडे सुरक्षित ठेवा.',
        },
      },
      {
        questionId: 'gs-q4',
        type: 'multiple_choice',
        localizedPrompt: {
          en: 'Where can citizens get authorized assisted digital filing at nominal official fees?',
          hi: 'तय सरकारी शुल्क पर अधिकृत डिजिटल आवेदन सहायता कहाँ मिलती है?',
          mr: 'अधिकृत शुल्कात डिजिटल अर्ज भरण्याची मदत कुठे मिळते?',
        },
        options: [
          {
            optionId: 'a',
            localizedLabel: {
              en: 'Common Service Centre (CSC / Maha e-Seva)',
              hi: 'कॉमन सर्विस सेंटर (CSC / जनसेवा केंद्र)',
              mr: 'कॉमन सर्व्हिस सेंटर (CSC / महा ई-सेवा केंद्र)',
            },
            voiceKeywords: ['csc', 'common', 'जनसेवा', 'महा'],
          },
          {
            optionId: 'b',
            localizedLabel: {
              en: 'Random WhatsApp group admin',
              hi: 'कोई भी अनजान व्हाट्सएप ग्रुप',
              mr: 'अनोळखी व्हॉट्सअॅप ग्रुप',
            },
            voiceKeywords: ['whatsapp'],
          },
        ],
        correctOptionId: 'a',
        localizedExplanation: {
          en: 'Authorized CSC / Maha e-Seva centers assist citizens transparently.',
          hi: 'अधिकृत जनसेवा केंद्र (CSC) सही तरीके से आवेदन करने में मदद करते हैं।',
          mr: 'अधिकृत CSC / महा ई-सेवा केंद्रे नागरिकांना योग्य मदत करतात.',
        },
      },
      {
        questionId: 'gs-q5',
        type: 'true_false',
        localizedPrompt: {
          en: 'True or False: A WhatsApp message asking for ₹300 UPI fee to claim a "free government phone" is suspicious.',
          hi: 'सही या गलत: "मुफ्त सरकारी फोन" के नाम पर ₹300 यूपीआई फीस मांगने वाला संदेश संदिग्ध है।',
          mr: 'चूक की बरोबर: "मोफत सरकारी फोन" साठी ₹३०० यूपीआय फी मागणारा व्हॉट्सअॅप मेसेज संशयास्पद आहे.',
        },
        options: [
          {
            optionId: 'true',
            localizedLabel: { en: 'True', hi: 'सही', mr: 'बरोबर' },
            voiceKeywords: ['true', 'सही', 'बरोबर'],
          },
          {
            optionId: 'false',
            localizedLabel: { en: 'False', hi: 'गलत', mr: 'चूक' },
            voiceKeywords: ['false', 'गलत', 'चूक'],
          },
        ],
        correctOptionId: 'true',
        localizedExplanation: {
          en: 'True! That is a classic scam forward; never pay personal UPI IDs for schemes.',
          hi: 'सही! यह एक आम ठगी संदेश है; योजनाओं के लिए किसी निजी यूपीआई पर पैसे न भेजें।',
          mr: 'बरोबर! हा फसवणुकीचा प्रकार आहे; वैयक्तिक यूपीआयवर कधीही पैसे पाठवू नका.',
        },
      },
    ],
  },

  {
    quizId: 'quiz-vocational-skills',
    categoryId: 'vocational-skills',
    localizedTitle: {
      en: 'Vocational & Work Readiness Quiz',
      hi: 'व्यावसायिक कौशल प्रश्नोत्तरी',
      mr: 'व्यावसायिक कौशल्य चाचणी',
    },
    localizedDescription: {
      en: 'Review computer folders, small digital business tips, and safe job searches.',
      hi: 'फोल्डर की समझ, डिजिटल व्यापार और सुरक्षित नौकरी खोज से जुड़े 5 सवाल।',
      mr: 'फोल्डर, डिजिटल व्यवसाय आणि सुरक्षित नोकरी शोधावरील ५ प्रश्न.',
    },
    passingPercentage: 60,
    questions: [
      {
        questionId: 'vs-q1',
        type: 'multiple_choice',
        localizedPrompt: {
          en: 'What is a "Folder" on a computer?',
          hi: 'कंप्यूटर में "फोल्डर" क्या होता है?',
          mr: 'संगणकावरील "फोल्डर" म्हणजे काय?',
        },
        options: [
          {
            optionId: 'a',
            localizedLabel: {
              en: 'A container that groups related files neatly',
              hi: 'एक बॉक्स जिसमें जुड़ी हुई फाइलें संभालकर रखी जाती हैं',
              mr: 'संबंधित फाइल्स व्यवस्थित ठेवण्याचा विभाग',
            },
            voiceKeywords: ['container', 'group', 'बॉक्स', 'फाइल'],
          },
          {
            optionId: 'b',
            localizedLabel: { en: 'A battery charger', hi: 'बैटरी चार्जर', mr: 'बॅटरी चार्जर' },
            voiceKeywords: ['charger'],
          },
        ],
        correctOptionId: 'a',
        localizedExplanation: {
          en: 'Folders organize files just like labelled envelopes in a cupboard.',
          hi: 'फोल्डर फाइलों को व्यवस्थित रखते हैं जैसे अलमारी में लिफाफे।',
          mr: 'फोल्डर फाइल्स व्यवस्थित ठेवतात जसे कपाटातील पाकिटे.',
        },
      },
      {
        questionId: 'vs-q2',
        type: 'multiple_choice',
        localizedPrompt: {
          en: 'When taking photos of homemade items for WhatsApp Business, where should you click them?',
          hi: 'व्हाट्सएप बिज़नेस के लिए घर के बने सामान की फोटो कहाँ खींचना सबसे अच्छा है?',
          mr: 'व्हॉट्सअॅप बिझनेससाठी वस्तूंचे फोटो कुठे काढणे सर्वोत्तम असते?',
        },
        options: [
          {
            optionId: 'a',
            localizedLabel: {
              en: 'In bright natural daylight near a window',
              hi: 'खिड़की के पास दिन की साफ रोशनी में',
              mr: 'खिडकीजवळ दिवसाच्या स्वच्छ प्रकाशात',
            },
            voiceKeywords: ['daylight', 'bright', 'रोशनी', 'प्रकाशात'],
          },
          {
            optionId: 'b',
            localizedLabel: {
              en: 'In a dark room without light',
              hi: 'अंधेरे कमरे में',
              mr: 'अंधाऱ्या खोलीत',
            },
            voiceKeywords: ['dark', 'अंधेरे'],
          },
        ],
        correctOptionId: 'a',
        localizedExplanation: {
          en: 'Natural daylight makes products look clear and trustworthy.',
          hi: 'प्राकृतिक रोशनी में उत्पाद साफ और आकर्षक दिखते हैं।',
          mr: 'नैसर्गिक प्रकाशात वस्तू स्पष्ट आणि आकर्षक दिसतात.',
        },
      },
      {
        questionId: 'vs-q3',
        type: 'true_false',
        localizedPrompt: {
          en: 'True or False: Genuine companies ask job seekers for a ₹1,500 "interview fee" before hiring.',
          hi: 'सही या गलत: असली कंपनियां नौकरी देने से पहले ₹1,500 इंटरव्यू फीस मांगती हैं।',
          mr: 'चूक की बरोबर: खऱ्या कंपन्या नोकरी देण्यापूर्वी ₹१,५०० मुलाखत शुल्क मागतात.',
        },
        options: [
          {
            optionId: 'true',
            localizedLabel: { en: 'True', hi: 'सही', mr: 'बरोबर' },
            voiceKeywords: ['true', 'सही', 'बरोबर'],
          },
          {
            optionId: 'false',
            localizedLabel: { en: 'False', hi: 'गलत', mr: 'चूक' },
            voiceKeywords: ['false', 'गलत', 'चूक'],
          },
        ],
        correctOptionId: 'false',
        localizedExplanation: {
          en: 'False! Never pay money to get a job interview; that is a job scam.',
          hi: 'गलत! नौकरी के इंटरव्यू के लिए कभी पैसे न दें; यह ठगी होती है।',
          mr: 'चूक! नोकरीच्या मुलाखतीसाठी कधीही पैसे देऊ नका; ती फसवणूक असते.',
        },
      },
      {
        questionId: 'vs-q4',
        type: 'multiple_choice',
        localizedPrompt: {
          en: 'Why should small sellers separate household expenses from business earnings?',
          hi: 'छोटे व्यापारियों को घर का खर्च और व्यापार की कमाई अलग क्यों लिखनी चाहिए?',
          mr: 'छोट्या व्यावसायिकांनी घरखर्च आणि व्यवसायाचे उत्पन्न वेगळे का ठेवावे?',
        },
        options: [
          {
            optionId: 'a',
            localizedLabel: {
              en: 'To know actual profit accurately',
              hi: 'सही मुनाफे का पता लगाने के लिए',
              mr: 'खरा नफा अचूक समजण्यासाठी',
            },
            voiceKeywords: ['profit', 'मुनाफे', 'नफा'],
          },
          {
            optionId: 'b',
            localizedLabel: {
              en: 'To lose track of customers',
              hi: 'ग्राहकों को भूलने के लिए',
              mr: 'ग्राहक विसरण्यासाठी',
            },
            voiceKeywords: ['lose'],
          },
        ],
        correctOptionId: 'a',
        localizedExplanation: {
          en: 'Separate records show whether your business is growing.',
          hi: 'अलग हिसाब रखने से पता चलता है कि व्यापार में कितना फायदा हो रहा है।',
          mr: 'वेगळा हिशोब ठेवल्याने व्यवसायात किती नफा होतो ते समजते.',
        },
      },
      {
        questionId: 'vs-q5',
        type: 'true_false',
        localizedPrompt: {
          en: 'True or False: ncs.gov.in is an official Government of India career portal.',
          hi: 'सही या गलत: ncs.gov.in भारत सरकार का आधिकारिक रोजगार पोर्टल है।',
          mr: 'चूक की बरोबर: ncs.gov.in हे भारत सरकारचे अधिकृत रोजगार पोर्टल आहे.',
        },
        options: [
          {
            optionId: 'true',
            localizedLabel: { en: 'True', hi: 'सही', mr: 'बरोबर' },
            voiceKeywords: ['true', 'सही', 'बरोबर'],
          },
          {
            optionId: 'false',
            localizedLabel: { en: 'False', hi: 'गलत', mr: 'चूक' },
            voiceKeywords: ['false', 'गलत', 'चूक'],
          },
        ],
        correctOptionId: 'true',
        localizedExplanation: {
          en: 'True! National Career Service (ncs.gov.in) connects job seekers safely.',
          hi: 'सही! नेशनल करियर सर्विस (ncs.gov.in) एक भरोसेमंद सरकारी मंच है।',
          mr: 'बरोबर! नॅशनल करिअर सर्व्हिस (ncs.gov.in) हे अधिकृत सरकारी पोर्टल आहे.',
        },
      },
    ],
  },

  {
    quizId: 'quiz-smartphone-basics',
    categoryId: 'smartphone-basics',
    localizedTitle: {
      en: 'Smartphone Basics Quiz',
      hi: 'स्मार्टफोन बुनियादी प्रश्नोत्तरी',
      mr: 'स्मार्टफोन मूलभूत चाचणी',
    },
    localizedDescription: {
      en: 'Practice calls, WhatsApp voice notes, display settings, and suspicious link safety.',
      hi: 'कॉल, व्हाट्सएप वॉइस नोट, डिस्प्ले सेटिंग और संदिग्ध लिंक पहचानने का अभ्यास करें।',
      mr: 'कॉल, व्हॉट्सअॅप व्हॉइस नोट, डिस्प्ले सेटिंग आणि संशयास्पद लिंक ओळखण्याचा सराव.',
    },
    passingPercentage: 60,
    questions: [
      {
        questionId: 'sb-q1',
        type: 'multiple_choice',
        localizedPrompt: {
          en: 'Which button helps you hear a phone caller louder without holding the phone to your ear?',
          hi: 'फोन को कान से लगाए बिना आवाज़ तेज़ सुनने के लिए कौन-सा बटन दबाते हैं?',
          mr: 'फोन कानाला न लावता कॉल मोठ्याने ऐकण्यासाठी कोणते बटण दाबतात?',
        },
        options: [
          {
            optionId: 'a',
            localizedLabel: { en: 'Speaker icon', hi: 'स्पीकर आइकन', mr: 'स्पीकर चिन्ह' },
            voiceKeywords: ['speaker', 'स्पीकर'],
          },
          {
            optionId: 'b',
            localizedLabel: { en: 'Airplane mode', hi: 'एयरप्लेन मोड', mr: 'एअरप्लेन मोड' },
            voiceKeywords: ['airplane'],
          },
        ],
        correctOptionId: 'a',
        localizedExplanation: {
          en: 'The Speaker button plays the caller’s voice clearly through the loudspeaker.',
          hi: 'स्पीकर बटन से आवाज़ तेज़ और साफ सुनाई देती है।',
          mr: 'स्पीकर बटणामुळे कॉलचा आवाज स्पष्ट आणि मोठा ऐकू येतो.',
        },
      },
      {
        questionId: 'sb-q2',
        type: 'multiple_choice',
        localizedPrompt: {
          en: 'In WhatsApp, how do you send a voice note without typing?',
          hi: 'व्हाट्सएप पर बिना टाइप किए वॉइस संदेश कैसे भेजते हैं?',
          mr: 'व्हॉट्सअॅपवर टाइप न करता व्हॉइस मेसेज कसा पाठवतात?',
        },
        options: [
          {
            optionId: 'a',
            localizedLabel: {
              en: 'Hold the green microphone icon, speak, then release',
              hi: 'हरे माइक को दबाकर बोलें और फिर छोड़ें',
              mr: 'हिरवा माइक दाबून बोला आणि नंतर सोडा',
            },
            voiceKeywords: ['hold', 'mic', 'माइक', 'दाबून'],
          },
          {
            optionId: 'b',
            localizedLabel: {
              en: 'Restart the phone',
              hi: 'फोन बंद करके चालू करें',
              mr: 'फोन रीस्टार्ट करा',
            },
            voiceKeywords: ['restart'],
          },
        ],
        correctOptionId: 'a',
        localizedExplanation: {
          en: 'Holding the green microphone records your voice note quickly.',
          hi: 'हरे माइक को दबाकर रखने से आपकी आवाज़ रिकॉर्ड होकर तुरंत भेजी जाती है।',
          mr: 'हिरवा माइक दाबून ठेवल्याने तुमचा आवाज रेकॉर्ड होतो आणि लगेच पाठवला जातो.',
        },
      },
      {
        questionId: 'sb-q3',
        type: 'true_false',
        localizedPrompt: {
          en: 'True or False: You should install unknown .apk files sent by strangers on WhatsApp.',
          hi: 'सही या गलत: व्हाट्सएप पर अनजान लोगों द्वारा भेजी गई .apk फाइलें इंस्टॉल कर लेनी चाहिए।',
          mr: 'चूक की बरोबर: व्हॉट्सअॅपवर अनोळखी व्यक्तींनी पाठवलेल्या .apk फाइल्स इन्स्टॉल कराव्यात.',
        },
        options: [
          {
            optionId: 'true',
            localizedLabel: { en: 'True', hi: 'सही', mr: 'बरोबर' },
            voiceKeywords: ['true', 'सही', 'बरोबर'],
          },
          {
            optionId: 'false',
            localizedLabel: { en: 'False', hi: 'गलत', mr: 'चूक' },
            voiceKeywords: ['false', 'गलत', 'चूक'],
          },
        ],
        correctOptionId: 'false',
        localizedExplanation: {
          en: 'False! Unknown .apk files can steal bank data or OTPs.',
          hi: 'गलत! अनजान .apk फाइलें आपके फोन से बैंकिंग जानकारी चुरा सकती हैं।',
          mr: 'चूक! अनोळखी .apk फाइल्स तुमच्या फोनमधून बँक माहिती चोरू शकतात.',
        },
      },
      {
        questionId: 'sb-q4',
        type: 'multiple_choice',
        localizedPrompt: {
          en: 'Where in Phone Settings can you make screen letters bigger?',
          hi: 'फोन की सेटिंग्स में अक्षरों को बड़ा कहाँ से किया जाता है?',
          mr: 'फोनच्या सेटिंग्जमध्ये अक्षरे मोठी कुठून करतात?',
        },
        options: [
          {
            optionId: 'a',
            localizedLabel: { en: 'Display / Font Size', hi: 'डिस्प्ले / फॉन्ट साइज', mr: 'डिस्प्ले / फॉन्ट साइज' },
            voiceKeywords: ['display', 'font', 'डिस्प्ले'],
          },
          {
            optionId: 'b',
            localizedLabel: { en: 'Calculator', hi: 'कैलकुलेटर', mr: 'कॅल्क्युलेटर' },
            voiceKeywords: ['calculator'],
          },
        ],
        correctOptionId: 'a',
        localizedExplanation: {
          en: 'Display settings let you adjust text size and screen brightness.',
          hi: 'डिस्प्ले सेटिंग्स से आप अक्षरों का आकार और चमक बदल सकते हैं।',
          mr: 'डिस्प्ले सेटिंग्जमधून अक्षरांचा आकार आणि ब्राइटनेस बदलता येतो.',
        },
      },
      {
        questionId: 'sb-q5',
        type: 'true_false',
        localizedPrompt: {
          en: 'True or False: Saving family contacts by name helps you see who is calling immediately.',
          hi: 'सही या गलत: परिवार के नंबर नाम से सेव करने पर कॉल आते ही व्यक्ति का नाम दिखता है।',
          mr: 'चूक की बरोबर: कुटुंबातील नंबर नावाने सेव्ह केल्यास कॉल आल्यावर नाव लगेच दिसते.',
        },
        options: [
          {
            optionId: 'true',
            localizedLabel: { en: 'True', hi: 'सही', mr: 'बरोबर' },
            voiceKeywords: ['true', 'सही', 'बरोबर'],
          },
          {
            optionId: 'false',
            localizedLabel: { en: 'False', hi: 'गलत', mr: 'चूक' },
            voiceKeywords: ['false', 'गलत', 'चूक'],
          },
        ],
        correctOptionId: 'true',
        localizedExplanation: {
          en: 'True! Saved names reduce confusion when unknown spam callers ring.',
          hi: 'सही! नंबर सेव होने से आप अपनों और अनजान कॉल में तुरंत अंतर कर पाते हैं।',
          mr: 'बरोबर! नंबर सेव्ह असल्याने ओळखीचे आणि अनोळखी कॉल लगेच ओळखता येतात.',
        },
      },
    ],
  },
];
