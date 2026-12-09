import type { Lesson } from '../types.js';

const NOW = '2026-01-15T09:00:00.000Z';

export const VOCATIONAL_AND_PHONE_LESSONS: Lesson[] = [
  // =========================================================================
  // CATEGORY E: VOCATIONAL SKILLS (3 Lessons)
  // =========================================================================
  {
    lessonId: 'vs-1-basic-computer-and-communication',
    categoryId: 'vocational-skills',
    localizedTitles: {
      en: 'Basic Computer & Workplace Communication',
      hi: 'कंप्यूटर की बुनियादी समझ और कार्यस्थल संवाद',
      mr: 'संगणक मूलभूत माहिती आणि कामाच्या ठिकाणचा संवाद',
    },
    localizedDescriptions: {
      en: 'Understand files, folders, polite workplace speaking, and keeping simple daily records.',
      hi: 'फाइल, फोल्डर, कार्यस्थल पर विनम्र बातचीत और दैनिक हिसाब रखने की आसान कला।',
      mr: 'फाइल, फोल्डर, कामाच्या ठिकाणी नम्र बोलणे आणि दैनंदिन नोंदी ठेवणे शिका.',
    },
    difficulty: 'beginner',
    durationMinutes: 6,
    illustrationKey: 'vocational-computer',
    learningObjectives: {
      en: [
        'Understand desktop, files, and folders in simple terms',
        'Speak clearly and politely with customers or supervisors',
        'Track daily work or income notes accurately',
      ],
      hi: [
        'डेस्कटॉप, फाइल और फोल्डर को आसान भाषा में समझना',
        'ग्राहकों या वरिष्ठों से स्पष्ट और विनम्र बात करना',
        'रोज़ के काम या आय का सही हिसाब रखना',
      ],
      mr: [
        'डेस्कटॉप, फाइल आणि फोल्डर सोप्या भाषेत समजणे',
        'ग्राहक किंवा वरिष्ठांशी स्पष्ट व नम्र संवाद साधणे',
        'दररोजच्या कामाचा किंवा उत्पन्नाचा हिशोब ठेवणे',
      ],
    },
    sections: [
      {
        sectionId: 'vs-1-s1',
        localizedHeading: {
          en: 'Files, Folders & Clear Speaking',
          hi: 'फाइल, फोल्डर और स्पष्ट संवाद',
          mr: 'फाइल्स, फोल्डर्स आणि स्पष्ट संवाद',
        },
        localizedBody: {
          en: 'Just like papers kept inside labelled envelopes in an almirah, computers store documents inside folders so you can find them quickly.',
          hi: 'जैसे अलमारी में लिफाफों के अंदर कागज़ रखे जाते हैं, वैसे ही कंप्यूटर में दस्तावेज़ फोल्डर के अंदर रखे जाते हैं।',
          mr: 'ज्याप्रमाणे कपाटात पाकिटांमधून कागदपत्रे ठेवली जातात, त्याचप्रमाणे संगणकावर कागदपत्रे फोल्डरमध्ये ठेवली जातात.',
        },
        localizedNarration: {
          en: 'Think of a File as a single sheet of paper, and a Folder as a labelled box holding many files. At work, combine basic organization with polite communication: listen carefully, confirm the customer’s request, and deliver on time.',
          hi: 'फाइल को एक कागज़ का पन्ना समझें, और फोल्डर को वह डिब्बा जिसमें कई फाइलें संभालकर रखी जाती हैं। काम पर विनम्र व्यवहार और साफ बात बहुत मायने रखती है: ध्यान से सुनें, काम की पुष्टि करें और समय पर पूरा करें।',
          mr: 'फाइल म्हणजे एक कागद आणि फोल्डर म्हणजे अनेक कागदपत्रे ठेवण्याचा डबा समजा. कामाच्या ठिकाणी नम्र संवाद महत्त्वाचा असतो: नीट ऐका, कामाची खात्री करा आणि वेळेवर पूर्ण करा.',
        },
        estimatedSeconds: 50,
        keyTakeaway: {
          en: 'Organize work in named folders and always confirm instructions politely.',
          hi: 'नाम वाले फोल्डर में काम सहेजें और निर्देशों की विनम्रता से पुष्टि करें।',
          mr: 'नावाच्या फोल्डरमध्ये काम जतन करा आणि सूचनांची खात्री करून घ्या.',
        },
      },
    ],
    quizId: 'quiz-vocational-skills',
    downloadableSizeKb: 38,
    published: true,
    isSampleSeed: true,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    lessonId: 'vs-2-digital-business-basics',
    categoryId: 'vocational-skills',
    localizedTitles: {
      en: 'Digital Business Basics for Small Sellers',
      hi: 'छोटे व्यापारियों के लिए डिजिटल व्यापार की समझ',
      mr: 'छोट्या व्यावसायिकांसाठी डिजिटल व्यवसायाचे धडे',
    },
    localizedDescriptions: {
      en: 'Take clear product photos, share price lists on WhatsApp Business, and track daily earnings.',
      hi: 'सामान की साफ फोटो खींचना, व्हाट्सएप पर दाम सूची भेजना और रोज़ की कमाई लिखना सीखें।',
      mr: 'वस्तूंचे स्पष्ट फोटो काढणे, व्हॉट्सअॅपवर दरपत्रक पाठवणे आणि दैनंदिन नफा नोंदवणे.',
    },
    difficulty: 'intermediate',
    durationMinutes: 6,
    illustrationKey: 'digital-business',
    learningObjectives: {
      en: [
        'Photograph homemade food, tailoring, or shop goods in good daylight',
        'Write clear product prices and delivery details',
        'Separate personal expenses from business income',
      ],
      hi: [
        'घर के बने सामान, सिलाई या दुकान के उत्पादों की दिन की रोशनी में साफ फोटो लेना',
        'साफ कीमत और डिलीवरी की जानकारी लिखना',
        'घर के खर्च और व्यापार की कमाई को अलग-अलग लिखना',
      ],
      mr: [
        'घरगुती पदार्थ, शिवणकाम किंवा दुकानातील वस्तूंचे दिवसाच्या प्रकाशात स्वच्छ फोटो काढणे',
        'अचूक किंमत आणि डिलिव्हरी माहिती लिहिणे',
        'घरखर्च आणि व्यवसायाचे उत्पन्न वेगळे ठेवणे',
      ],
    },
    sections: [
      {
        sectionId: 'vs-2-s1',
        localizedHeading: {
          en: 'Growing Local Trust Digitally',
          hi: 'डिजिटल माध्यम से स्थानीय भरोसा बढ़ाना',
          mr: 'डिजिटल माध्यमातून ग्राहकांचा विश्वास वाढवणे',
        },
        localizedBody: {
          en: 'Whether you run a tiffin service, tailoring shop, or grocery corner, sharing clear photos in daylight and honest prices helps repeat orders.',
          hi: 'चाहे आपका टिफिन का काम हो, सिलाई हो या किराना दुकान—दिन की रोशनी में साफ फोटो और सही दाम बताने से ग्राहक बार-बार ऑर्डर देते हैं।',
          mr: 'तुमचा टिफिन व्यवसाय असो, शिवणकाम असो किंवा किराणा दुकान—स्वच्छ फोटो आणि योग्य दर सांगितल्यास ग्राहक पुन्हा ऑर्डर देतात.',
        },
        localizedNarration: {
          en: 'To grow a small business using your phone, stand near a window for bright natural light when clicking product photos. Always write three things clearly: item name, exact price, and pickup or delivery timing. Keep business earnings separate from household spending.',
          hi: 'अपने फोन से छोटा व्यापार बढ़ाने के लिए खिड़की के पास प्राकृतिक रोशनी में सामान की साफ फोटो लें। ग्राहक को हमेशा तीन बातें साफ बताएं: सामान का नाम, सही कीमत और मिलने का समय। व्यापार की कमाई का हिसाब घर के खर्च से अलग रखें।',
          mr: 'फोनद्वारे छोटा व्यवसाय वाढवण्यासाठी खिडकीजवळ नैसर्गिक प्रकाशात वस्तूंचे फोटो काढा. नेहमी तीन गोष्टी स्पष्ट लिहा: वस्तूचे नाव, अचूक किंमत आणि वेळ. व्यवसायाचा हिशोब घरखर्चापासून वेगळा ठेवा.',
        },
        estimatedSeconds: 50,
        keyTakeaway: {
          en: 'Bright photos + clear prices + separate business bookkeeping = steady growth.',
          hi: 'साफ फोटो + स्पष्ट दाम + अलग हिसाब से व्यापार लगातार बढ़ता है।',
          mr: 'स्पष्ट फोटो + अचूक दर + वेगळा हिशोब यामुळे व्यवसाय वाढतो.',
        },
      },
    ],
    quizId: 'quiz-vocational-skills',
    downloadableSizeKb: 39,
    published: true,
    isSampleSeed: true,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    lessonId: 'vs-3-online-job-search-awareness',
    categoryId: 'vocational-skills',
    localizedTitles: {
      en: 'Safe Online Job-Search Awareness',
      hi: 'सुरक्षित ऑनलाइन नौकरी खोजने की समझ',
      mr: 'सुरक्षित ऑनलाइन नोकरी शोधण्याचे मार्गदर्शन',
    },
    localizedDescriptions: {
      en: 'Create a simple skill summary, use trusted portals, and avoid fake job fee scams.',
      hi: 'अपनी योग्यता का छोटा परिचय बनाएं, भरोसेमंद पोर्टल चुनें और नौकरी के नाम पर ठगी से बचें।',
      mr: 'तुमच्या कौशल्याची माहिती तयार करा, विश्वासार्ह पोर्टल वापरा आणि नोकरीच्या नावाखालील फसवणूक टाळा.',
    },
    difficulty: 'practical',
    durationMinutes: 5,
    illustrationKey: 'job-search',
    learningObjectives: {
      en: [
        'List your skills, experience, and contact city clearly',
        'Know that genuine employers NEVER charge a registration fee to hire you',
        'Verify interview locations and company details first',
      ],
      hi: [
        'अपने हुनर, अनुभव और शहर का नाम साफ लिखना',
        'जानना कि असली नियोक्ता नौकरी देने के लिए कभी रजिस्ट्रेशन फीस नहीं मांगते',
        'इंटरव्यू से पहले कंपनी और पते की पुष्टि करना',
      ],
      mr: [
        'तुमची कौशल्ये, अनुभव आणि शहराचे नाव स्पष्ट नोंदवणे',
        'खऱ्या कंपन्या नोकरीसाठी कधीही नोंदणी शुल्क मागत नाहीत हे लक्षात ठेवणे',
        'मुलाखतीपूर्वी कंपनी व पत्त्याची खात्री करणे',
      ],
    },
    sections: [
      {
        sectionId: 'vs-3-s1',
        localizedHeading: {
          en: 'Real Jobs Pay You — They Never Charge You',
          hi: 'असली नौकरी वेतन देती है — फीस नहीं मांगती',
          mr: 'खरी नोकरी पगार देते — पैसे मागत नाही',
        },
        localizedBody: {
          en: 'Legitimate companies pay workers a salary. Any message asking for ₹500 or ₹2,000 as a "job registration or uniform fee" before hiring is a red flag.',
          hi: 'असली कंपनियां काम के बदले वेतन देती हैं। नौकरी से पहले रजिस्ट्रेशन या यूनिफॉर्म के नाम पर पैसे मांगना धोखाधड़ी का संकेत है।',
          mr: 'खऱ्या कंपन्या कामाचा पगार देतात. नोकरीपूर्वी नोंदणी किंवा गणवेशासाठी पैसे मागणे हे फसवणुकीचे लक्षण आहे.',
        },
        localizedNarration: {
          en: 'When looking for work online, prepare a short summary with your name, area, work experience, and phone number. Use official portals like National Career Service (ncs.gov.in) or trusted local referrals. Never pay any "security deposit" or "joining fee" to get an interview.',
          hi: 'ऑनलाइन काम खोजते समय अपना नाम, इलाका, अनुभव और फोन नंबर साफ लिखकर रखें। नेशनल करियर सर्विस (ncs.gov.in) जैसे भरोसेमंद पोर्टल या परिचित लोगों की मदद लें। इंटरव्यू के लिए कभी कोई सिक्योरिटी या जॉइनिंग फीस न दें।',
          mr: 'ऑनलाइन नोकरी शोधताना तुमचे नाव, परिसर, अनुभव आणि फोन नंबर तयार ठेवा. नॅशनल करिअर सर्व्हिस (ncs.gov.in) सारखे अधिकृत पोर्टल किंवा ओळखीचे संदर्भ वापरा. मुलाखतीसाठी कधीही कोणतेही शुल्क भरू नका.',
        },
        estimatedSeconds: 50,
        keyTakeaway: {
          en: 'Never pay a fee to get hired; verify job offers through official portals.',
          hi: 'नौकरी पाने के लिए कभी पैसे न दें; आधिकारिक पोर्टल से जांच करें।',
          mr: 'नोकरीसाठी कधीही पैसे देऊ नका; अधिकृत पोर्टलवरून खात्री करा.',
        },
      },
    ],
    quizId: 'quiz-vocational-skills',
    downloadableSizeKb: 38,
    published: true,
    isSampleSeed: true,
    createdAt: NOW,
    updatedAt: NOW,
  },

  // =========================================================================
  // CATEGORY F: SMARTPHONE BASICS (3 Lessons)
  // =========================================================================
  {
    lessonId: 'sb-1-calls-and-messages',
    categoryId: 'smartphone-basics',
    localizedTitles: {
      en: 'Making Calls, Saving Contacts & SMS',
      hi: 'कॉल करना, नंबर सेव करना और एसएमएस पढ़ना',
      mr: 'कॉल करणे, नंबर सेव्ह करणे आणि एसएमएस वाचणे',
    },
    localizedDescriptions: {
      en: 'Dial numbers, save family contacts by name, and read SMS alerts comfortably.',
      hi: 'नंबर डायल करना, परिवार के नंबर नाम से सेव करना और जरूरी एसएमएस पढ़ना सीखें।',
      mr: 'नंबर डायल करणे, कुटुंबाचे नंबर नावाने सेव्ह करणे आणि एसएमएस वाचणे शिका.',
    },
    difficulty: 'beginner',
    durationMinutes: 5,
    illustrationKey: 'phone-calls',
    learningObjectives: {
      en: [
        'Answer green call buttons and end calls with the red button',
        'Save important family and emergency contacts',
        'Open Messages to check bank or appointment SMS',
      ],
      hi: [
        'हरे बटन से कॉल उठाना और लाल बटन से कॉल काटना',
        'परिवार और आपातकालीन नंबर नाम से सेव करना',
        'जरूरी बैंक या अस्पताल के संदेश (SMS) पढ़ना',
      ],
      mr: [
        'हिरव्या बटणाने कॉल उचलणे आणि लाल बटणाने कॉल बंद करणे',
        'कुटुंबातील व आपत्कालीन नंबर नावाने सेव्ह करणे',
        'बँक किंवा महत्त्वाचे एसएमएस वाचणे',
      ],
    },
    sections: [
      {
        sectionId: 'sb-1-s1',
        localizedHeading: {
          en: 'Green to Answer, Red to End',
          hi: 'हरा बटन बात करने के लिए, लाल काटने के लिए',
          mr: 'उचलण्यासाठी हिरवे, बंद करण्यासाठी लाल बटण',
        },
        localizedBody: {
          en: 'The green phone icon dials or answers a call. The red phone icon ends the call. Save family numbers so their name appears when they ring.',
          hi: 'हरा फोन आइकन कॉल लगाने या उठाने के लिए होता है। लाल आइकन कॉल काटने के लिए। परिवार के नंबर सेव करने पर घंटी बजते ही नाम दिखता है।',
          mr: 'हिरवे फोन चिन्ह कॉल करण्यासाठी किंवा उचलण्यासाठी असते. लाल चिन्ह कॉल बंद करण्यासाठी. नंबर सेव्ह केल्यास कॉल आल्यावर नाव दिसते.',
        },
        localizedNarration: {
          en: 'Tap the green Phone icon on your home screen. You can tap the keypad to dial ten digits, or tap Contacts to pick a saved family member. Remember to tap the Speaker icon if you want to hear the caller louder without holding the phone to your ear.',
          hi: 'होम स्क्रीन पर हरे फोन आइकन पर टैप करें। आप कीपैड से 10 अंकों का नंबर मिला सकते हैं या कॉन्टैक्ट्स में से परिवार का नाम चुन सकते हैं। अगर आप आवाज़ तेज़ सुनना चाहते हैं, तो स्पीकर आइकन दबाएं।',
          mr: 'होम स्क्रीनवरील हिरव्या फोन चिन्हावर टॅप करा. तुम्ही कीपॅडवरून १० अंकी नंबर डायल करू शकता किंवा कॉन्टॅक्ट्समधून नाव निवडू शकता. आवाज मोठा ऐकण्यासाठी स्पीकर चिन्ह दाबा.',
        },
        estimatedSeconds: 45,
        keyTakeaway: {
          en: 'Save trusted contacts and use the Speaker icon for comfortable listening.',
          hi: 'भरोसेमंद नंबर सेव करें और साफ सुनने के लिए स्पीकर का उपयोग करें।',
          mr: 'विश्वासू नंबर सेव्ह करा आणि स्पष्ट ऐकण्यासाठी स्पीकर वापरा.',
        },
      },
    ],
    quizId: 'quiz-smartphone-basics',
    downloadableSizeKb: 36,
    published: true,
    isSampleSeed: true,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    lessonId: 'sb-2-using-whatsapp-safely',
    categoryId: 'smartphone-basics',
    localizedTitles: {
      en: 'Using WhatsApp Voice Notes & Video Calls',
      hi: 'व्हाट्सएप वॉइस नोट और वीडियो कॉल का उपयोग',
      mr: 'व्हॉट्सअॅप व्हॉइस नोट आणि व्हिडिओ कॉल वापरणे',
    },
    localizedDescriptions: {
      en: 'Send voice messages without typing, make family video calls, and mute noisy groups.',
      hi: 'बिना टाइप किए बोलकर संदेश भेजना, परिवार से वीडियो कॉल करना और शोर वाले ग्रुप म्यूट करना।',
      mr: 'टाईप न करता आवाजात मेसेज पाठवणे, व्हिडिओ कॉल करणे आणि नको असलेले ग्रुप म्यूट करणे.',
    },
    difficulty: 'beginner',
    durationMinutes: 5,
    illustrationKey: 'whatsapp-voice',
    learningObjectives: {
      en: [
        'Hold the microphone button in WhatsApp to send a voice note',
        'Start a video call using the camera icon',
        'Stay safe by never forwarding unverified rumours',
      ],
      hi: [
        'व्हाट्सएप में माइक दबाकर बोलकर संदेश भेजना',
        'कैमरा आइकन दबाकर वीडियो कॉल करना',
        'बिना जांचे किसी अफवाह को आगे न बढ़ाना',
      ],
      mr: [
        'व्हॉट्सअॅपवर माइक दाबून व्हॉइस मेसेज पाठवणे',
        'कॅमेरा चिन्हाने व्हिडिओ कॉल करणे',
        'खात्री न करता कोणतीही अफवा पुढे न पाठवणे',
      ],
    },
    sections: [
      {
        sectionId: 'sb-2-s1',
        localizedHeading: {
          en: 'Speak Instead of Typing on WhatsApp',
          hi: 'व्हाट्सएप पर टाइप की जगह बोलें',
          mr: 'व्हॉट्सअॅपवर टाइप करण्याऐवजी बोला',
        },
        localizedBody: {
          en: 'Press and hold the green microphone icon at the bottom right of a chat, speak your message, and lift your finger to send it instantly.',
          hi: 'चैट में नीचे दाईं ओर हरे माइक आइकन को दबाकर रखें, अपनी बात बोलें और उंगली उठाते ही संदेश चला जाएगा।',
          mr: 'चॅटच्या तळाशी उजवीकडे असलेला हिरवा माइक दाबून ठेवा, तुमचा निरोप बोला आणि बोट सोडताच मेसेज पाठवला जाईल.',
        },
        localizedNarration: {
          en: 'Voice notes make staying close to family effortless. Open a family chat, press and hold the green microphone, speak warmly, and release to send. If you start speaking by mistake, slide your finger left to cancel.',
          hi: 'वॉइस नोट से परिवार से जुड़े रहना बहुत आसान है। परिवार की चैट खोलें, हरा माइक दबाकर रखें, अपना संदेश बोलें और उंगली छोड़ दें। अगर गलती से दब जाए तो उंगली बाईं ओर सरकाकर रद्द करें।',
          mr: 'व्हॉइस नोटमुळे कुटुंबाशी संवाद साधणे खूप सोपे होते. चॅट उघडा, हिरवा माइक दाबून ठेवा, तुमचा संदेश बोला आणि बोट सोडा. चुकून दाबले गेल्यास बोट डावीकडे सरकवून रद्द करा.',
        },
        estimatedSeconds: 45,
        keyTakeaway: {
          en: 'Hold green mic to record, release to send, slide left to cancel.',
          hi: 'रिकॉर्ड करने के लिए हरा माइक दबाएं, भेजने के लिए छोड़ें, रद्द करने के लिए बाएं सरकाएं।',
          mr: 'रेकॉर्ड करण्यासाठी हिरवा माइक दाबा, पाठवण्यासाठी सोडा, रद्द करण्यासाठी डावीकडे सरकवा.',
        },
      },
    ],
    quizId: 'quiz-smartphone-basics',
    downloadableSizeKb: 37,
    published: true,
    isSampleSeed: true,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    lessonId: 'sb-3-settings-and-suspicious-links',
    categoryId: 'smartphone-basics',
    localizedTitles: {
      en: 'Phone Settings & Identifying Suspicious Links',
      hi: 'फोन सेटिंग्स और संदिग्ध लिंक की पहचान',
      mr: 'फोन सेटिंग्ज आणि संशयास्पद लिंक ओळखणे',
    },
    localizedDescriptions: {
      en: 'Adjust screen brightness, text size, battery saver, and recognize dangerous links.',
      hi: 'स्क्रीन की चमक, अक्षरों का आकार, बैटरी सेवर बदलना और खतरनाक लिंक पहचानना।',
      mr: 'स्क्रीनचा प्रकाश, अक्षरांचा आकार, बॅटरी सेव्हर बदलणे आणि धोकादायक लिंक ओळखणे.',
    },
    difficulty: 'practical',
    durationMinutes: 6,
    illustrationKey: 'settings-links',
    learningObjectives: {
      en: [
        'Increase display font size and brightness in Settings',
        'Spot misspelled URLs and unknown APK file downloads',
        'Never install apps sent over SMS or WhatsApp',
      ],
      hi: [
        'सेटिंग्स में जाकर अक्षरों का आकार और चमक बढ़ाना',
        'गलत स्पेलिंग वाले लिंक और अनजान APK फाइल से बचना',
        'एसएमएस या व्हाट्सएप से भेजे गए ऐप कभी इंस्टॉल न करना',
      ],
      mr: [
        'सेटिंग्जमधून अक्षरांचा आकार आणि ब्राइटनेस वाढवणे',
        'चुकीचे स्पेलिंग असलेल्या लिंक आणि अनोळखी APK फाइल्स टाळणे',
        'एसएमएस किंवा व्हॉट्सअॅपवरून आलेले अॅप्स कधीही इन्स्टॉल न करणे',
      ],
    },
    sections: [
      {
        sectionId: 'sb-3-s1',
        localizedHeading: {
          en: 'Make Text Larger & Ignore Unknown APK Files',
          hi: 'अक्षर बड़े करें और अनजान फाइलें न खोलें',
          mr: 'अक्षरे मोठी करा आणि अनोळखी फाइल्स उघडू नका',
        },
        localizedBody: {
          en: 'Open Settings -> Display to increase font size for comfortable reading. Never tap links ending in .apk sent by unknown numbers.',
          hi: 'आराम से पढ़ने के लिए Settings -> Display में अक्षर बड़े करें। अनजान नंबर से आई .apk फाइल या संदिग्ध लिंक पर कभी क्लिक न करें।',
          mr: 'सोयीस्कर वाचण्यासाठी Settings -> Display मध्ये अक्षरे मोठी करा. अनोळखी नंबरवरून आलेल्या .apk फाइल किंवा लिंकवर कधीही क्लिक करू नका.',
        },
        localizedNarration: {
          en: 'Your phone settings are there to serve you. Inside Display settings you can make text larger and brighter. And remember one vital safety habit: only install apps from the official Google Play Store or Apple App Store — never open .apk files sent in messages.',
          hi: 'फोन की सेटिंग्स आपकी सुविधा के लिए हैं। डिस्प्ले सेटिंग में आप अक्षरों को बड़ा और स्क्रीन को साफ बना सकते हैं। एक ज़रूरी सुरक्षा नियम याद रखें: ऐप हमेशा आधिकारिक प्ले स्टोर से ही डाउनलोड करें — संदेश में आई .apk फाइल कभी न खोलें।',
          mr: 'फोनच्या सेटिंग्ज तुमच्या सोयीसाठी आहेत. डिस्प्ले सेटिंगमध्ये तुम्ही अक्षरे मोठी करू शकता. एक महत्त्वाची सवय ठेवा: अॅप्स नेहमी अधिकृत प्ले स्टोअरवरूनच घ्या — मेसेजमधील .apk फाइल कधीही उघडू नका.',
        },
        estimatedSeconds: 50,
        keyTakeaway: {
          en: 'Customize font size in Display Settings and never install .apk files from chats.',
          hi: 'डिस्प्ले सेटिंग में अक्षर बड़े करें और चैट से .apk फाइलें कभी इंस्टॉल न करें।',
          mr: 'डिस्प्ले सेटिंगमध्ये अक्षरे मोठी करा आणि चॅटमधील .apk फाइल्स कधीही इन्स्टॉल करू नका.',
        },
      },
    ],
    quizId: 'quiz-smartphone-basics',
    downloadableSizeKb: 38,
    published: true,
    isSampleSeed: true,
    createdAt: NOW,
    updatedAt: NOW,
  },
];
