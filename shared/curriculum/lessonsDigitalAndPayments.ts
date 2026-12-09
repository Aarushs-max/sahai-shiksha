import type { Lesson } from '../types.js';

const NOW = '2026-01-15T09:00:00.000Z';

export const DIGITAL_AND_PAYMENT_LESSONS: Lesson[] = [
  // =========================================================================
  // CATEGORY A: DIGITAL LITERACY (3 Lessons)
  // =========================================================================
  {
    lessonId: 'dl-1-understanding-smartphones',
    categoryId: 'digital-literacy',
    localizedTitles: {
      en: 'Understanding Smartphones & Touch Screens',
      hi: 'स्मार्टफोन और टच स्क्रीन को समझना',
      mr: 'स्मार्टफोन आणि टच स्क्रीन समजून घेणे',
    },
    localizedDescriptions: {
      en: 'Learn power buttons, volume keys, tapping, swiping, charging safely, and home screen icons.',
      hi: 'पावर बटन, वॉल्यूम की, टैप और स्वाइप करना, सुरक्षित चार्जिंग और होम स्क्रीन आइकन सीखें।',
      mr: 'पॉवर बटण, आवाज बटणे, टॅप आणि स्वाइप करणे, सुरक्षित चार्जिंग व होम स्क्रीन आयकॉन शिका.',
    },
    difficulty: 'beginner',
    durationMinutes: 5,
    illustrationKey: 'smartphone-guide',
    learningObjectives: {
      en: [
        'Identify the Power and Volume buttons on any phone',
        'Perform a gentle tap, long press, and swipe gesture',
        'Recognize Battery, Wi-Fi, and Mobile Network icons',
      ],
      hi: [
        'किसी भी फोन पर पावर और वॉल्यूम बटन पहचानना',
        'आराम से टैप, लॉन्ग प्रेस और स्वाइप करना',
        'बैटरी, वाई-फाई और मोबाइल नेटवर्क के निशान समझना',
      ],
      mr: [
        'कोणत्याही फोनवरील पॉवर आणि व्हॉल्यूम बटणे ओळखणे',
        'हलके टॅप, लाँग प्रेस आणि स्वाइप करणे',
        'बॅटरी, वाय-फाय आणि मोबाईल नेटवर्क चिन्हे ओळखणे',
      ],
    },
    sections: [
      {
        sectionId: 'dl-1-s1',
        localizedHeading: {
          en: 'Buttons and Screen Care',
          hi: 'बटन और स्क्रीन की देखभाल',
          mr: 'बटणे आणि स्क्रीनची काळजी',
        },
        localizedBody: {
          en: 'Every smartphone has two physical controls on the side: the Power button to wake or lock the screen, and Volume buttons to make sounds louder or softer.',
          hi: 'हर स्मार्टफोन के किनारे दो मुख्य बटन होते हैं: स्क्रीन चालू या लॉक करने के लिए पावर बटन, और आवाज़ कम-ज़्यादा करने के लिए वॉल्यूम बटन।',
          mr: 'प्रत्येक स्मार्टफोनच्या बाजूला दोन मुख्य बटणे असतात: स्क्रीन चालू किंवा लॉक करण्यासाठी पॉवर बटण आणि आवाज कमी-जास्त करण्यासाठी व्हॉल्यूम बटणे.',
        },
        localizedNarration: {
          en: 'Welcome! Look at the right or left edge of your phone. The smaller button is the Power button. Press it once gently to wake the screen. Above or below it is the longer Volume button. Pressing the top raises the voice so you can hear SahAI clearly.',
          hi: 'नमस्ते! अपने फोन के किनारे देखें। छोटा बटन पावर बटन है। स्क्रीन जगाने के लिए इसे एक बार हल्के से दबाएं। इसके पास लंबा वॉल्यूम बटन होता है। ऊपर वाला हिस्सा दबाने से आवाज़ तेज़ होती है ताकि आप SahAI को साफ सुन सकें।',
          mr: 'नमस्कार! तुमच्या फोनच्या बाजूला पहा. लहान बटण म्हणजे पॉवर बटण. स्क्रीन चालू करण्यासाठी ते एकदा हलके दाबा. त्याच्या शेजारी मोठे व्हॉल्यूम बटण असते. वरचा भाग दाबल्याने आवाज वाढतो आणि तुम्हाला SahAI स्पष्ट ऐकू येतो.',
        },
        estimatedSeconds: 45,
        keyTakeaway: {
          en: 'Use the Power button to wake the screen and Volume Up to hear clearly.',
          hi: 'स्क्रीन जगाने के लिए पावर बटन और साफ सुनने के लिए वॉल्यूम अप दबाएं।',
          mr: 'स्क्रीनसाठी पॉवर बटण आणि स्पष्ट ऐकण्यासाठी व्हॉल्यूम अप वापरा.',
        },
      },
      {
        sectionId: 'dl-1-s2',
        localizedHeading: {
          en: 'Tap, Swipe, and Back',
          hi: 'टैप, स्वाइप और पीछे जाना',
          mr: 'टॅप, स्वाइप आणि मागे जाणे',
        },
        localizedBody: {
          en: 'You do not need to press hard. A light touch with the pad of your finger opens an app. Sliding your finger up moves the page down.',
          hi: 'स्क्रीन को ज़ोर से दबाने की ज़रूरत नहीं होती। उंगली के हल्के स्पर्श से ऐप खुलता है। उंगली ऊपर सरकाने से पन्ना नीचे बढ़ता है।',
          mr: 'स्क्रीनवर जोर देऊन दाबण्याची गरज नाही. बोटाच्या हलक्या स्पर्शाने अॅप उघडते. बोट वर सरकवल्यास पान पुढे सरकते.',
        },
        localizedNarration: {
          en: 'A touch screen works with warmth from your fingertip, not pressure. Tap lightly once to open a button. Slide your finger upward to scroll and read more. If you ever open something by mistake, tap the Back arrow at the bottom of your phone.',
          hi: 'टच स्क्रीन दबाव से नहीं, उंगली के हल्के स्पर्श से काम करती है। किसी बटन को खोलने के लिए एक बार हल्का टैप करें। आगे बढ़ने के लिए उंगली को ऊपर की ओर सरकाएं। अगर गलती से कुछ खुल जाए, तो नीचे दिए बैक तीर पर टैप करें।',
          mr: 'टच स्क्रीन दाबाने नाही तर बोटाच्या हलक्या स्पर्शाने चालते. कोणतेही बटण उघडण्यासाठी एकदा हलके टॅप करा. पुढे वाचण्यासाठी बोट वर सरकवा. चुकून काही उघडल्यास खालील बॅक बाणावर टॅप करा.',
        },
        estimatedSeconds: 50,
        keyTakeaway: {
          en: 'A gentle tap selects; the Back arrow always returns you safely.',
          hi: 'हल्का टैप चुनता है; बैक बटन हमेशा सुरक्षित वापस लाता है।',
          mr: 'हलक्या टॅपने निवड होते; बॅक बटण नेहमी सुरक्षित मागे आणते.',
        },
      },
      {
        sectionId: 'dl-1-s3',
        localizedHeading: {
          en: 'Top Status Icons & Safe Charging',
          hi: 'ऊपर के संकेत और सुरक्षित चार्जिंग',
          mr: 'वरील चिन्हे आणि सुरक्षित चार्जिंग',
        },
        localizedBody: {
          en: 'Check the top bar for battery level, network bars, and Wi-Fi. Always use an undamaged charger and keep the phone away from water.',
          hi: 'ऊपरी पट्टी में बैटरी, नेटवर्क सिग्नल और वाई-फाई देखें। हमेशा सही चार्जर का इस्तेमाल करें और फोन को पानी से दूर रखें।',
          mr: 'वरच्या पट्टीवर बॅटरी, नेटवर्क रेषा आणि वाय-फाय पहा. नेहमी चांगला चार्जर वापरा आणि फोन पाण्यापासून दूर ठेवा.',
        },
        localizedNarration: {
          en: 'At the very top of your screen, the battery icon shows how much charge is left. When it falls below twenty percent, plug in your original charger. Never use a phone while charging with wet hands or damaged wires.',
          hi: 'स्क्रीन के सबसे ऊपर बैटरी का निशान बताता है कि कितनी चार्जिंग बची है। जब यह बीस प्रतिशत से कम हो, तो अपना सही चार्जर लगाएं। गीले हाथों से या टूटे तार से फोन कभी चार्ज न करें।',
          mr: 'स्क्रीनच्या अगदी वर बॅटरीचे चिन्ह किती चार्जिंग शिल्लक आहे ते दाखवते. वीस टक्क्यांपेक्षा कमी झाल्यावर मूळ चार्जर लावा. ओल्या हातांनी किंवा तुटलेल्या वायरने फोन कधीही चार्ज करू नका.',
        },
        estimatedSeconds: 45,
        keyTakeaway: {
          en: 'Charge safely below 20% using an undamaged cable.',
          hi: '20% से कम होने पर सुरक्षित और बिना कटी केबल से चार्ज करें।',
          mr: '२०% पेक्षा कमी झाल्यावर सुरक्षित केबलने चार्ज करा.',
        },
      },
    ],
    quizId: 'quiz-digital-literacy',
    downloadableSizeKb: 42,
    published: true,
    isSampleSeed: true,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    lessonId: 'dl-2-internet-and-google-search',
    categoryId: 'digital-literacy',
    localizedTitles: {
      en: 'Using the Internet & Voice Search',
      hi: 'इंटरनेट और आवाज़ से खोज करना',
      mr: 'इंटरनेट आणि आवाजाद्वारे शोध घेणे',
    },
    localizedDescriptions: {
      en: 'Connect to Wi-Fi or mobile data and search information by speaking into Google Search.',
      hi: 'वाई-फाई या मोबाइल डेटा जोड़ना और बोलकर गूगल पर सही जानकारी खोजना सीखें।',
      mr: 'वाय-फाय किंवा मोबाईल डेटा जोडणे आणि बोलून गुगलवर माहिती शोधणे शिका.',
    },
    difficulty: 'beginner',
    durationMinutes: 6,
    illustrationKey: 'internet-search',
    learningObjectives: {
      en: [
        'Turn Mobile Data or Wi-Fi on and off',
        'Use the microphone icon in Google Search',
        'Tell official websites apart from advertisements',
      ],
      hi: [
        'मोबाइल डेटा या वाई-फाई चालू और बंद करना',
        'गूगल सर्च में माइक आइकन का उपयोग करना',
        'विज्ञापनों और असली वेबसाइट के बीच फर्क समझना',
      ],
      mr: [
        'मोबाईल डेटा किंवा वाय-फाय सुरू व बंद करणे',
        'गुगल सर्चमध्ये माइक आयकॉन वापरणे',
        'जाहिराती आणि अधिकृत वेबसाइट यातील फरक ओळखणे',
      ],
    },
    sections: [
      {
        sectionId: 'dl-2-s1',
        localizedHeading: {
          en: 'What is the Internet?',
          hi: 'इंटरनेट क्या है?',
          mr: 'इंटरनेट म्हणजे काय?',
        },
        localizedBody: {
          en: 'The internet connects your phone to helpful information like weather, train timings, recipes, health tips, and learning lessons.',
          hi: 'इंटरनेट आपके फोन को मौसम, ट्रेन के समय, स्वास्थ्य जानकारी और पढ़ाई जैसी उपयोगी सेवाओं से जोड़ता है।',
          mr: 'इंटरनेट तुमच्या फोनला हवामान, रेल्वे वेळापत्रक, आरोग्य माहिती आणि शिक्षणाशी जोडते.',
        },
        localizedNarration: {
          en: 'Think of the internet like a huge library available on your phone. To reach it, you need either Mobile Data from your SIM card or a trusted Wi-Fi connection at home or a community center.',
          hi: 'इंटरनेट को अपने फोन में मौजूद एक विशाल पुस्तकालय समझें। इसका उपयोग करने के लिए आपके सिम में मोबाइल डेटा होना चाहिए या घर व केंद्र का भरोसेमंद वाई-फाई जुड़ा होना चाहिए।',
          mr: 'इंटरनेट म्हणजे तुमच्या फोनवर उपलब्ध असलेले एक मोठे ग्रंथालय आहे. ते वापरण्यासाठी तुमच्या सिमवर मोबाईल डेटा किंवा सुरक्षित वाय-फाय असणे आवश्यक असते.',
        },
        estimatedSeconds: 45,
        keyTakeaway: {
          en: 'Mobile Data or trusted Wi-Fi connects your phone to the internet.',
          hi: 'मोबाइल डेटा या भरोसेमंद वाई-फाई से फोन इंटरनेट से जुड़ता है।',
          mr: 'मोबाईल डेटा किंवा विश्वासार्ह वाय-फायमुळे फोन इंटरनेटशी जोडला जातो.',
        },
      },
      {
        sectionId: 'dl-2-s2',
        localizedHeading: {
          en: 'Searching by Voice without Typing',
          hi: 'बिना टाइप किए बोलकर खोजना',
          mr: 'टाईप न करता बोलून शोधणे',
        },
        localizedBody: {
          en: 'Tap the microphone icon in a search bar and ask your question naturally in Hindi, Marathi, or English.',
          hi: 'खोज बॉक्स में माइक आइकन दबाएं और हिंदी, मराठी या अंग्रेज़ी में अपना सवाल बोलें।',
          mr: 'सर्च बारमधील माइक चिन्हावर टॅप करा आणि मराठी, हिंदी किंवा इंग्रजीत तुमचा प्रश्न विचारा.',
        },
        localizedNarration: {
          en: 'You never have to struggle with a tiny keyboard. Tap the microphone icon in Google Search and say, "Today weather in Pune" or "Aaj ka mausam". Look closely at results marked "Sponsored" — those are paid ads, so scroll slightly below for trusted sources.',
          hi: 'छोटे कीबोर्ड पर टाइप करने की चिंता न करें। गूगल सर्च में माइक आइकन दबाएं और बोलें, "आज का मौसम"। जिन परिणामों पर "Sponsored" लिखा हो वे विज्ञापन होते हैं, इसलिए थोड़ा नीचे भरोसेमंद वेबसाइट चुनें।',
          mr: 'लहान कीबोर्डवर टाइप करण्याची काळजी करू नका. गुगल सर्चमधील माइक दाबा आणि बोला, "आजचे हवामान". ज्या निकालावर "Sponsored" लिहिलेले असते त्या जाहिराती असतात, त्यामुळे खालील अधिकृत माहिती निवडा.',
        },
        estimatedSeconds: 50,
        keyTakeaway: {
          en: 'Tap the microphone to search by voice and skip "Sponsored" ads.',
          hi: 'माइक से बोलकर खोजें और "Sponsored" विज्ञापनों से बचें।',
          mr: 'माइकने बोलून शोधा आणि "Sponsored" जाहिराती टाळा.',
        },
      },
    ],
    quizId: 'quiz-digital-literacy',
    downloadableSizeKb: 38,
    published: true,
    isSampleSeed: true,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    lessonId: 'dl-3-email-and-online-safety',
    categoryId: 'digital-literacy',
    localizedTitles: {
      en: 'Creating Email & Staying Safe Online',
      hi: 'ईमेल बनाना और ऑनलाइन सुरक्षित रहना',
      mr: 'ईमेल तयार करणे आणि ऑनलाइन सुरक्षित राहणे',
    },
    localizedDescriptions: {
      en: 'Understand what an email address is, create strong passwords, and protect your privacy.',
      hi: 'ईमेल पता क्या होता है, मजबूत पासवर्ड कैसे बनाएं और अपनी निजी जानकारी कैसे बचाएं।',
      mr: 'ईमेल पत्ता म्हणजे काय, मजबूत पासवर्ड कसा ठेवावा आणि गोपनीयता कशी जपावी.',
    },
    difficulty: 'intermediate',
    durationMinutes: 6,
    illustrationKey: 'email-safety',
    learningObjectives: {
      en: [
        'Understand the structure of an email ID (name@example.com)',
        'Create a memorable, strong password without sharing it',
        'Spot padlock icons (HTTPS) on trusted websites',
      ],
      hi: [
        'ईमेल आईडी की बनावट (name@example.com) समझना',
        'मजबूत पासवर्ड बनाना और किसी से साझा न करना',
        'भरोसेमंद वेबसाइट पर ताले (HTTPS) का निशान पहचानना',
      ],
      mr: [
        'ईमेल आयडीची रचना (name@example.com) समजून घेणे',
        'लक्षात राहणारा पण मजबूत पासवर्ड तयार करणे',
        'सुरक्षित वेबसाइटवरील कुलूपाचे चिन्ह (HTTPS) ओळखणे',
      ],
    },
    sections: [
      {
        sectionId: 'dl-3-s1',
        localizedHeading: {
          en: 'Your Digital Postbox: Email',
          hi: 'आपका डिजिटल पत्र-पेटी: ईमेल',
          mr: 'तुमचा डिजिटल पत्ता: ईमेल',
        },
        localizedBody: {
          en: 'An email address works like your digital home address for receiving job letters, certificates, and official receipts.',
          hi: 'ईमेल पता आपके डिजिटल घर के पते की तरह है जहां नौकरी के पत्र, प्रमाणपत्र और रसीदें आती हैं।',
          mr: 'ईमेल पत्ता तुमच्या डिजिटल पत्त्यासारखा आहे, ज्यावर नोकरीची पत्रे, प्रमाणपत्रे आणि पावत्या मिळतात.',
        },
        localizedNarration: {
          en: 'An email ID always has an @ symbol in the middle, like anita.sharma@gmail.com. Keep your password written safely in a personal notebook at home — never share your password or OTP with anyone on the phone.',
          hi: 'हर ईमेल आईडी के बीच में @ का निशान होता है, जैसे anita.sharma@gmail.com। अपना पासवर्ड घर की निजी डायरी में सुरक्षित लिखकर रखें — फोन पर किसी को अपना पासवर्ड या ओटीपी कभी न बताएं।',
          mr: 'प्रत्येक ईमेल आयडीमध्ये @ हे चिन्ह असते, जसे anita.sharma@gmail.com. तुमचा पासवर्ड घरातील खाजगी वहीत सुरक्षित लिहून ठेवा — फोनवर कोणालाही पासवर्ड किंवा ओटीपी सांगू नका.',
        },
        estimatedSeconds: 50,
        keyTakeaway: {
          en: 'Keep passwords private and look for the padlock icon before entering details.',
          hi: 'पासवर्ड निजी रखें और जानकारी भरने से पहले ताले का निशान देखें।',
          mr: 'पासवर्ड गुप्त ठेवा आणि माहिती भरण्यापूर्वी कुलूपाचे चिन्ह तपासा.',
        },
      },
    ],
    quizId: 'quiz-digital-literacy',
    downloadableSizeKb: 36,
    published: true,
    isSampleSeed: true,
    createdAt: NOW,
    updatedAt: NOW,
  },

  // =========================================================================
  // CATEGORY B: SAFE DIGITAL PAYMENTS (4 Lessons)
  // =========================================================================
  {
    lessonId: 'sp-1-introduction-to-upi',
    categoryId: 'safe-payments',
    localizedTitles: {
      en: 'Introduction to UPI',
      hi: 'यूपीआई (UPI) का परिचय',
      mr: 'यूपीआय (UPI) ची ओळख',
    },
    localizedDescriptions: {
      en: 'Understand how UPI transfers money directly between bank accounts using your phone.',
      hi: 'समझें कि यूपीआई आपके फोन से सीधे बैंक खाते में पैसे कैसे भेजता है।',
      mr: 'तुमच्या फोनवरून थेट बँक खात्यात यूपीआयद्वारे पैसे कसे पाठवले जातात ते समजून घ्या.',
    },
    difficulty: 'beginner',
    durationMinutes: 5,
    illustrationKey: 'upi-intro',
    learningObjectives: {
      en: [
        'Know what UPI stands for and how it connects to your bank',
        'Understand the difference between UPI ID and UPI PIN',
        'Remember: you NEVER enter a PIN to receive money',
      ],
      hi: [
        'यूपीआई क्या है और यह बैंक से कैसे जुड़ता है',
        'यूपीआई आईडी और यूपीआई पिन का अंतर समझना',
        'याद रखें: पैसे पाने के लिए कभी पिन नहीं डालना होता',
      ],
      mr: [
        'यूपीआय म्हणजे काय आणि ते बँकेशी कसे जोडलेले असते',
        'यूपीआय आयडी आणि यूपीआय पिन यातील फरक समजणे',
        'लक्षात ठेवा: पैसे स्वीकारण्यासाठी कधीही पिन टाकावा लागत नाही',
      ],
    },
    sections: [
      {
        sectionId: 'sp-1-s1',
        localizedHeading: {
          en: 'Sending vs Receiving Money',
          hi: 'पैसे भेजना बनाम पैसे पाना',
          mr: 'पैसे पाठवणे आणि पैसे मिळवणे',
        },
        localizedBody: {
          en: 'UPI lets you pay shops, family, or utility bills instantly. You only enter your 4 or 6 digit UPI PIN when YOU send money out.',
          hi: 'यूपीआई से आप दुकान, परिवार या बिल का भुगतान तुरंत कर सकते हैं। पिन केवल तब डालना होता है जब आप पैसे भेजते हैं।',
          mr: 'यूपीआयद्वारे तुम्ही दुकान, कुटुंब किंवा बिले लगेच भरू शकता. पिन फक्त तुम्ही पैसे पाठवतानाच टाकावा लागतो.',
        },
        localizedNarration: {
          en: 'UPI means Unified Payments Interface. It works like a digital bridge between your bank account and another person’s bank account. Remember the golden rule of UPI: you enter your secret UPI PIN ONLY when money is going OUT of your account. To RECEIVE money, you never enter any PIN.',
          hi: 'यूपीआई यानी यूनिफाइड पेमेंट्स इंटरफेस। यह आपके और सामने वाले के बैंक खाते के बीच एक सुरक्षित डिजिटल पुल की तरह काम करता है। यूपीआई का सुनहरा नियम याद रखें: आपका गुप्त पिन केवल तब डाला जाता है जब आपके खाते से पैसे जा रहे हों। पैसे पाने के लिए कभी पिन नहीं डालना पड़ता।',
          mr: 'यूपीआय म्हणजे युनिफाइड पेमेंट्स इंटरफेस. हे तुमच्या आणि समोरच्याच्या बँक खात्यातील डिजिटल पुलासारखे काम करते. यूपीआयचा सुवर्ण नियम लक्षात ठेवा: पैसे फक्त तुमच्या खात्यातून बाहेर जातानाच गुप्त यूपीआय पिन टाकायचा असतो. पैसे मिळवण्यासाठी कधीही पिन टाकावा लागत नाही.',
        },
        estimatedSeconds: 55,
        keyTakeaway: {
          en: 'Golden Rule: Enter UPI PIN ONLY to send money, NEVER to receive money.',
          hi: 'सुनहरा नियम: यूपीआई पिन केवल पैसे भेजने के लिए डालें, पाने के लिए कभी नहीं।',
          mr: 'सुवर्ण नियम: यूपीआय पिन फक्त पैसे पाठवताना वापरा, स्वीकारताना कधीही नाही.',
        },
      },
    ],
    quizId: 'quiz-safe-payments',
    video: {
      provider: 'youtube',
      youtubeId: 'zO6wERM2QA0',
      title: 'UPI Safety Shield Tips | UPI PIN Sirf Paise Bhejne Ke Liye Hota Hai',
      sourceName: 'UPI Chalega (NPCI)',
      durationLabel: 'Short Explainer',
      watchUrl: 'https://www.youtube.com/watch?v=zO6wERM2QA0',
      embedUrl: 'https://www.youtube.com/embed/zO6wERM2QA0?rel=0',
      thumbnailUrl: 'https://i.ytimg.com/vi/zO6wERM2QA0/hqdefault.jpg',
    },
    downloadableSizeKb: 40,
    published: true,
    isSampleSeed: true,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    lessonId: 'sp-2-qr-codes-and-safe-payment',
    categoryId: 'safe-payments',
    localizedTitles: {
      en: 'QR Codes & Making a Safe Payment',
      hi: 'क्यूआर कोड और सुरक्षित भुगतान करना',
      mr: 'क्यूआर कोड आणि सुरक्षित पेमेंट करणे',
    },
    localizedDescriptions: {
      en: 'Step-by-step guide to scanning a shop QR code, checking the recipient name, and paying safely.',
      hi: 'दुकान का क्यूआर कोड स्कैन करने, नाम जांचने और सुरक्षित भुगतान करने की पूरी विधि।',
      mr: 'दुकानाचा क्यूआर कोड स्कॅन करणे, नाव तपासणे आणि सुरक्षित पेमेंट करण्याची पद्धत.',
    },
    difficulty: 'beginner',
    durationMinutes: 6,
    illustrationKey: 'qr-payment',
    learningObjectives: {
      en: [
        'Scan a shopkeeper QR code correctly',
        'Always read or listen to the verified recipient name before paying',
        'Double-check the amount before typing the UPI PIN',
      ],
      hi: [
        'दुकानदार का क्यूआर कोड सही तरीके से स्कैन करना',
        'पैसे भेजने से पहले सामने वाले का नाम जांचना',
        'पिन डालने से पहले रकम को दो बार जांचना',
      ],
      mr: [
        'दुकानदाराचा क्यूआर कोड योग्य प्रकारे स्कॅन करणे',
        'पेमेंट करण्यापूर्वी समोरच्या व्यक्तीचे नाव तपासणे',
        'पिन टाकण्यापूर्वी रक्कम दोनदा तपासणे',
      ],
    },
    sections: [
      {
        sectionId: 'sp-2-s1',
        localizedHeading: {
          en: 'Four Safe Steps at Any Shop',
          hi: 'किसी भी दुकान पर 4 सुरक्षित कदम',
          mr: 'कोणत्याही दुकानात ४ सुरक्षित पायऱ्या',
        },
        localizedBody: {
          en: '1. Scan the QR code. 2. Check the shopkeeper’s name on screen. 3. Enter the exact amount carefully (check zeros!). 4. Enter UPI PIN privately.',
          hi: '1. क्यूआर कोड स्कैन करें। 2. स्क्रीन पर दुकानदार का नाम मिलाएं। 3. सही रकम ध्यान से भरें। 4. अकेले में पिन डालें।',
          mr: '१. क्यूआर कोड स्कॅन करा. २. स्क्रीनवर दुकानदाराचे नाव तपासा. ३. अचूक रक्कम टाका. ४. पिन कोणालाही न दिसता टाका.',
        },
        localizedNarration: {
          en: 'When paying at a vegetable stall or medical store, tap Scan QR. After scanning, read the name shown at the top and confirm with the shopkeeper. Carefully check the zeros in the amount — for example 50 versus 500 — then cover the keypad with your hand while typing your PIN.',
          hi: 'सब्ज़ी या दवा की दुकान पर भुगतान करते समय स्कैन क्यूआर दबाएं। स्कैन करने के बाद ऊपर दिखने वाला नाम दुकानदार से मिलाएं। रकम में शून्य ध्यान से गिनें — जैसे 50 या 500 — और पिन डालते समय कीपैड को हाथ से ढक लें।',
          mr: 'भाजी किंवा औषधाच्या दुकानात पेमेंट करताना स्कॅन क्यूआर दाबा. स्कॅन केल्यानंतर वर दिसणारे नाव दुकानदाराशी खात्री करा. रकमेतील शून्य नीट तपासा — जसे ५० किंवा ५०० — आणि पिन टाकताना कीपॅड हाताने झाका.',
        },
        estimatedSeconds: 50,
        keyTakeaway: {
          en: 'Check name + zeros + hide PIN keypad every single time.',
          hi: 'हर बार नाम, रकम के शून्य और पिन की गोपनीयता ज़रूर जांचें।',
          mr: 'दरवेळी नाव, रकमेतील शून्य आणि पिनची गोपनीयता तपासा.',
        },
      },
    ],
    quizId: 'quiz-safe-payments',
    video: {
      provider: 'youtube',
      youtubeId: 'g-Mfbk4j0Y8',
      title: 'UPI द्वारा पेमेंट करते समय इन सेफ्टी टिप्स को याद रखें | UPI Safety Shield Tips',
      sourceName: 'UPI Chalega (NPCI)',
      durationLabel: 'Short Explainer',
      watchUrl: 'https://www.youtube.com/watch?v=g-Mfbk4j0Y8',
      embedUrl: 'https://www.youtube.com/embed/g-Mfbk4j0Y8?rel=0',
      thumbnailUrl: 'https://i.ytimg.com/vi/g-Mfbk4j0Y8/hqdefault.jpg',
    },
    downloadableSizeKb: 41,
    published: true,
    isSampleSeed: true,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    lessonId: 'sp-3-scams-and-otp-safety',
    categoryId: 'safe-payments',
    localizedTitles: {
      en: 'Recognizing Payment Scams & OTP Safety',
      hi: 'भुगतान ठगी पहचानना और ओटीपी सुरक्षा',
      mr: 'पेमेंट फसवणूक ओळखणे आणि ओटीपी सुरक्षा',
    },
    localizedDescriptions: {
      en: 'Spot fake lottery calls, KYC expiry threats, screen-sharing traps, and protect your OTP.',
      hi: 'नकली लॉटरी कॉल, केवाईसी बंद होने की धमकी, स्क्रीन शेयरिंग जाल और ओटीपी चोरी से बचें।',
      mr: 'बनावट लॉटरी कॉल, केवायसी बंद होण्याची भीती, स्क्रीन शेअरिंग आणि ओटीपी फसवणुकीपासून वाचा.',
    },
    difficulty: 'practical',
    durationMinutes: 6,
    illustrationKey: 'otp-shield',
    learningObjectives: {
      en: [
        'Never share OTP, PIN, or CVV with callers pretending to be from a bank',
        'Refuse requests to install screen-sharing apps',
        'Ignore urgent threats about SIM or bank KYC blocking',
      ],
      hi: [
        'बैंक अधिकारी बनकर कॉल करने वालों को कभी ओटीपी या पिन न बताना',
        'स्क्रीन शेयरिंग ऐप डाउनलोड करने से मना करना',
        'सिम या बैंक केवाईसी बंद होने की झूठी धमकियों से न डरना',
      ],
      mr: [
        'बँक अधिकारी असल्याचे सांगणाऱ्यांना कधीही ओटीपी किंवा पिन न देणे',
        'स्क्रीन शेअरिंग अॅप्स डाउनलोड करण्यास नकार देणे',
        'सिम किंवा केवायसी बंद होण्याच्या खोट्या धमक्यांना बळी न पडणे',
      ],
    },
    sections: [
      {
        sectionId: 'sp-3-s1',
        localizedHeading: {
          en: 'What is an OTP & Why Fraudsters Want It',
          hi: 'ओटीपी क्या है और ठग इसे क्यों मांगते हैं?',
          mr: 'ओटीपी म्हणजे काय आणि फसवणूक करणारे तो का मागतात?',
        },
        localizedBody: {
          en: 'OTP stands for One-Time Password. It is the final key to your bank vault. Real bank staff NEVER ask for your OTP or PIN.',
          hi: 'ओटीपी एक बार इस्तेमाल होने वाला गुप्त कोड है। यह आपके बैंक खाते की आखिरी चाबी है। असली बैंक कर्मचारी कभी ओटीपी नहीं मांगते।',
          mr: 'ओटीपी म्हणजे एकदाच वापरता येणारा गुप्त कोड. ही तुमच्या बँक खात्याची शेवटची किल्ली आहे. खरे बँक कर्मचारी कधीही ओटीपी मागत नाहीत.',
        },
        localizedNarration: {
          en: 'If a stranger calls claiming you won a prize, or says your electricity or bank KYC will stop tonight unless you read an SMS number or scan a QR code to receive money — hang up immediately! That SMS number is an OTP. Sharing it gives them access to your money.',
          hi: 'अगर कोई अनजान व्यक्ति कॉल करके कहे कि आपकी लॉटरी लगी है, या आज रात बिजली व बैंक केवाईसी बंद हो जाएगी और पैसे पाने के लिए क्यूआर कोड स्कैन करें या एसएमएस का नंबर बताएं — तो तुरंत फोन काट दें! वह नंबर आपका ओटीपी होता है।',
          mr: 'जर अनोळखी व्यक्तीने फोन करून सांगितले की तुम्हाला लॉटरी लागली आहे, किंवा वीज व बँक केवायसी आज रात्री बंद होईल आणि एसएमएसमधील नंबर सांगा किंवा पैसे मिळवण्यासाठी क्यूआर कोड स्कॅन करा — तर लगेच फोन बंद करा! तो नंबर तुमचा ओटीपी असतो.',
        },
        estimatedSeconds: 55,
        keyTakeaway: {
          en: 'Hang up on urgent KYC/lottery calls and never share OTPs or install unknown apps.',
          hi: 'जल्दबाज़ी वाले केवाईसी या लॉटरी कॉल तुरंत काटें और ओटीपी कभी न बताएं।',
          mr: 'तातडीच्या केवायसी किंवा लॉटरी कॉलवर विश्वास ठेवू नका व ओटीपी देऊ नका.',
        },
      },
    ],
    quizId: 'quiz-safe-payments',
    downloadableSizeKb: 42,
    published: true,
    isSampleSeed: true,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    lessonId: 'sp-4-suspicious-transaction-action',
    categoryId: 'safe-payments',
    localizedTitles: {
      en: 'What to Do After a Suspicious Transaction',
      hi: 'संदिग्ध लेनदेन के बाद तुरंत क्या करें',
      mr: 'संशयास्पद व्यवहारानंतर लगेच काय करावे',
    },
    localizedDescriptions: {
      en: 'Know the Golden Hour steps: call 1930 Cyber Helpline, inform your bank, and block your UPI/card.',
      hi: 'गोल्डन ऑवर के कदम जानें: 1930 साइबर हेल्पलाइन पर कॉल करें, बैंक को बताएं और यूपीआई ब्लॉक करें।',
      mr: 'गोल्डन अवरचे उपाय जाणून घ्या: १९३० सायबर हेल्पलाइनवर कॉल करा, बँकेला कळवा आणि यूपीआय ब्लॉक करा.',
    },
    difficulty: 'practical',
    durationMinutes: 5,
    illustrationKey: 'helpline-1930',
    learningObjectives: {
      en: [
        'Act fast within the first hour after suspected fraud',
        'Call India’s National Cyber Crime Helpline 1930',
        'Save transaction screenshots and report at cybercrime.gov.in',
      ],
      hi: [
        'धोखाधड़ी का शक होने पर पहले एक घंटे में तेज़ी से कदम उठाना',
        'भारत के राष्ट्रीय साइबर हेल्पलाइन नंबर 1930 पर कॉल करना',
        'लेनदेन का स्क्रीनशॉट सहेजना और cybercrime.gov.in पर शिकायत करना',
      ],
      mr: [
        'फसवणुकीचा संशय आल्यास पहिल्या तासात तात्काळ कारवाई करणे',
        'भारताच्या राष्ट्रीय सायबर हेल्पलाइन १९३० वर कॉल करणे',
        'व्यवहाराचा स्क्रीनशॉट जतन करून cybercrime.gov.in वर तक्रार नोंदवणे',
      ],
    },
    sections: [
      {
        sectionId: 'sp-4-s1',
        localizedHeading: {
          en: 'Dial 1930 & Contact Your Bank Immediately',
          hi: 'तुरंत 1930 डायल करें और बैंक को सूचित करें',
          mr: 'तात्काळ १९३० वर कॉल करा आणि बँकेला कळवा',
        },
        localizedBody: {
          en: 'Do not feel ashamed or panic. Reporting quickly helps freeze stolen money before it leaves the banking system.',
          hi: 'घबराएं या संकोच न करें। जल्दी शिकायत करने से चोरी हुए पैसे बैंक सिस्टम में ही रोके जा सकते हैं।',
          mr: 'घाबरू नका किंवा संकोच करू नका. लवकर तक्रार केल्यास चोरीला गेलेले पैसे बँकेतच गोठवले जाऊ शकतात.',
        },
        localizedNarration: {
          en: 'If money leaves your account without your permission, act immediately. First, call 1930 — India’s free 24-hour cyber fraud helpline. Second, call your bank’s official customer care from the back of your passbook or debit card to freeze UPI or card access. Keep the SMS alert and transaction ID ready.',
          hi: 'यदि आपकी अनुमति के बिना खाते से पैसे कट जाएं, तो तुरंत कदम उठाएं। सबसे पहले 1930 पर कॉल करें — यह भारत की 24 घंटे चलने वाली मुफ्त साइबर हेल्पलाइन है। इसके बाद पासबुक या कार्ड के पीछे लिखे असली बैंक नंबर पर कॉल करके खाता या यूपीआई अस्थायी रूप से बंद करवाएं।',
          mr: 'तुमच्या परवानगीशिवाय खात्यातून पैसे गेल्यास लगेच कारवाई करा. प्रथम १९३० या भारताच्या मोफत २४ तास सायबर हेल्पलाइनवर कॉल करा. त्यानंतर पासबुक किंवा डेबिट कार्डवरील अधिकृत बँक क्रमांकावर फोन करून यूपीआय किंवा कार्ड तात्पुरते बंद करा.',
        },
        estimatedSeconds: 50,
        keyTakeaway: {
          en: 'Call 1930 + inform your bank immediately; quick reporting saves money.',
          hi: 'तुरंत 1930 पर कॉल करें और बैंक को बताएं; तेज़ी से पैसे बच सकते हैं।',
          mr: 'लगेच १९३० वर कॉल करा आणि बँकेला कळवा; वेळेवर तक्रारीने पैसे वाचू शकतात.',
        },
      },
    ],
    quizId: 'quiz-safe-payments',
    downloadableSizeKb: 39,
    published: true,
    isSampleSeed: true,
    createdAt: NOW,
    updatedAt: NOW,
  },
];
