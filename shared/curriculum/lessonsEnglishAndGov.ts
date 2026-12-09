import type { Lesson } from '../types.js';

const NOW = '2026-01-15T09:00:00.000Z';

export const ENGLISH_AND_GOV_LESSONS: Lesson[] = [
  // =========================================================================
  // CATEGORY C: BASIC ENGLISH (3 Lessons)
  // =========================================================================
  {
    lessonId: 'en-1-alphabet-and-pronunciation',
    categoryId: 'basic-english',
    localizedTitles: {
      en: 'English Alphabet & Vowel Sounds',
      hi: 'अंग्रेज़ी वर्णमाला और स्वरों का उच्चारण',
      mr: 'इंग्रजी मुळाक्षरे आणि स्वरांचे उच्चार',
    },
    localizedDescriptions: {
      en: 'Listen and repeat A to Z sounds and the 5 helpful vowels (A, E, I, O, U).',
      hi: 'A से Z तक की आवाज़ें और 5 मुख्य स्वरों (A, E, I, O, U) को सुनकर दोहराएं।',
      mr: 'A ते Z पर्यंतचे आवाज आणि ५ मुख्य स्वर (A, E, I, O, U) ऐकून सराव करा.',
    },
    difficulty: 'beginner',
    durationMinutes: 5,
    illustrationKey: 'english-abc',
    learningObjectives: {
      en: [
        'Recognize the 5 vowel letters: A, E, I, O, U',
        'Hear how letters sound in everyday words like Apple, Bus, Water',
        'Speak simple English words aloud with confidence',
      ],
      hi: [
        '5 स्वर अक्षरों (A, E, I, O, U) को पहचानना',
        'Apple, Bus, Water जैसे रोज़मर्रा के शब्दों का उच्चारण सुनना',
        'आत्मविश्वास के साथ आसान अंग्रेज़ी शब्द बोलना',
      ],
      mr: [
        '५ स्वर अक्षरे (A, E, I, O, U) ओळखणे',
        'Apple, Bus, Water यांसारख्या रोजच्या शब्दांचे उच्चार ऐकणे',
        'आत्मविश्वासाने सोपे इंग्रजी शब्द बोलणे',
      ],
    },
    sections: [
      {
        sectionId: 'en-1-s1',
        localizedHeading: {
          en: 'The 5 Vowels: A, E, I, O, U',
          hi: 'पांच स्वर: A, E, I, O, U',
          mr: 'पाच स्वर: A, E, I, O, U',
        },
        localizedBody: {
          en: 'English has 26 letters. Five special letters—A, E, I, O, U—appear in almost every word to give it a clear sound.',
          hi: 'अंग्रेज़ी में 26 अक्षर होते हैं। इनमें 5 खास अक्षर—A, E, I, O, U—लगभग हर शब्द को आवाज़ देते हैं।',
          mr: 'इंग्रजीमध्ये २६ अक्षरे आहेत. त्यापैकी ५ खास अक्षरे—A, E, I, O, U—जवळपास प्रत्येक शब्दाला आवाज देतात.',
        },
        localizedNarration: {
          en: 'Let us practice gently together. Repeat after me: A for Apple. E for Egg. I for India. O for Orange. U for Umbrella. Notice how each vowel opens the mouth smoothly.',
          hi: 'आइए साथ मिलकर धीरे-धीरे अभ्यास करें। मेरे बाद बोलें: A से Apple (सेब)। E से Egg (अंडा)। I से India (भारत)। O से Orange (संतरा)। U से Umbrella (छाता)।',
          mr: 'चला एकत्र हळूहळू सराव करूया. माझ्यामागे म्हणा: A फॉर Apple (सफरचंद). E फॉर Egg (अंडे). I फॉर India (भारत). O फॉर Orange (संत्रे). U फॉर Umbrella (छत्री).',
        },
        estimatedSeconds: 45,
        keyTakeaway: {
          en: 'A, E, I, O, U are the 5 vowels that help pronounce English words.',
          hi: 'A, E, I, O, U वे 5 स्वर हैं जो अंग्रेज़ी शब्दों के उच्चारण में मदद करते हैं।',
          mr: 'A, E, I, O, U हे ५ स्वर इंग्रजी शब्द उच्चारण्यास मदत करतात.',
        },
      },
      {
        sectionId: 'en-1-s2',
        localizedHeading: {
          en: 'Everyday Signboard Words',
          hi: 'रोज़मर्रा के साइनबोर्ड वाले शब्द',
          mr: 'रोजच्या पाट्यांवरील शब्द',
        },
        localizedBody: {
          en: 'Words you see at railway stations, hospitals, and shops: EXIT, ENTRY, OPEN, CLOSED, WATER, HELP.',
          hi: 'रेलवे स्टेशन, अस्पताल और दुकानों पर दिखने वाले शब्द: EXIT (बाहर), ENTRY (प्रवेश), OPEN (खुला), CLOSED (बंद), WATER (पानी), HELP (मदद)।',
          mr: 'रेल्वे स्टेशन, रुग्णालय आणि दुकानांमध्ये दिसणारे शब्द: EXIT (बाहेर), ENTRY (प्रवेश), OPEN (सुरू), CLOSED (बंद), WATER (पाणी), HELP (मदत).',
        },
        localizedNarration: {
          en: 'Even knowing six signboard words makes travel easier! ENTRY means way in. EXIT means way out. OPEN means a shop is working. CLOSED means it is shut. HELP is where you ask for support.',
          hi: 'सिर्फ छह साइनबोर्ड शब्द जानने से सफर आसान हो जाता है! ENTRY का मतलब अंदर जाने का रास्ता। EXIT का मतलब बाहर निकलने का रास्ता। OPEN मतलब दुकान खुली है। CLOSED मतलब बंद है। HELP मतलब सहायता केंद्र।',
          mr: 'फक्त सहा पाट्यांवरील शब्द समजले तरी प्रवास सोपा होतो! ENTRY म्हणजे आत जाण्याचा मार्ग. EXIT म्हणजे बाहेर पडण्याचा मार्ग. OPEN म्हणजे दुकान सुरू आहे. CLOSED म्हणजे बंद आहे. HELP म्हणजे मदत.',
        },
        estimatedSeconds: 50,
        keyTakeaway: {
          en: 'Recognizing OPEN, CLOSED, ENTRY, EXIT, and HELP builds instant confidence.',
          hi: 'OPEN, CLOSED, ENTRY, EXIT और HELP पहचानने से बाहर जाने में आसानी होती है।',
          mr: 'OPEN, CLOSED, ENTRY, EXIT आणि HELP ओळखल्याने आत्मविश्वास वाढतो.',
        },
      },
    ],
    quizId: 'quiz-basic-english',
    downloadableSizeKb: 40,
    published: true,
    isSampleSeed: true,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    lessonId: 'en-2-everyday-greetings',
    categoryId: 'basic-english',
    localizedTitles: {
      en: 'Everyday Greetings & Polite Words',
      hi: 'रोज़मर्रा का अभिवादन और विनम्र शब्द',
      mr: 'रोजच्या शुभेच्छा आणि नम्र शब्द',
    },
    localizedDescriptions: {
      en: 'Use Good Morning, Thank You, Please, Excuse Me, and Sorry naturally in daily life.',
      hi: 'Good Morning, Thank You, Please, Excuse Me और Sorry का सही इस्तेमाल सीखें।',
      mr: 'Good Morning, Thank You, Please, Excuse Me आणि Sorry चा दैनंदिन वापर शिका.',
    },
    difficulty: 'beginner',
    durationMinutes: 5,
    illustrationKey: 'english-greetings',
    learningObjectives: {
      en: [
        'Greet people politely in the morning, afternoon, and evening',
        'Use Thank you, Please, and Excuse me comfortably',
        'Ask politely for help when needed',
      ],
      hi: [
        'सुबह, दोपहर और शाम को विनम्र अभिवादन करना',
        'Thank you, Please और Excuse me का सहज उपयोग करना',
        'ज़रूरत पड़ने पर विनम्रता से मदद मांगना',
      ],
      mr: [
        'सकाळ, दुपार आणि संध्याकाळी नम्रपणे शुभेच्छा देणे',
        'Thank you, Please आणि Excuse me सहज वापरणे',
        'गरज पडल्यास नम्रपणे मदत मागणे',
      ],
    },
    sections: [
      {
        sectionId: 'en-2-s1',
        localizedHeading: {
          en: 'Polite Phrases Everyone Loves',
          hi: 'विनम्र वाक्य जो सबको पसंद आते हैं',
          mr: 'सर्वांना आवडणारे नम्र शब्द',
        },
        localizedBody: {
          en: 'Good Morning (before 12 PM), Good Afternoon (12–5 PM), Good Evening (after 5 PM). Always pair requests with "Please" and gratitude with "Thank you".',
          hi: 'दोपहर 12 से पहले Good Morning, 12 से 5 के बीच Good Afternoon और शाम को Good Evening बोलें। मदद मांगते समय "Please" और मदद मिलने पर "Thank you" कहें।',
          mr: 'दुपारी १२ पूर्वी Good Morning, १२ ते ५ दरम्यान Good Afternoon आणि संध्याकाळी Good Evening म्हणा. विनंती करताना "Please" आणि मदत मिळाल्यावर "Thank you" म्हणा.',
        },
        localizedNarration: {
          en: 'Polite English is very easy. Say "Good Morning" when you meet someone early in the day. Say "Excuse me" when you want to ask a question politely. Say "Please help me" when you need support, and "Thank you" with a smile!',
          hi: 'विनम्र अंग्रेज़ी बोलना बहुत आसान है। सुबह मिलने पर "Good Morning" कहें। किसी से बात शुरू करने से पहले "Excuse me" कहें। मदद मांगते समय "Please help me" और बाद में मुस्कुराकर "Thank you" कहें।',
          mr: 'नम्र इंग्रजी बोलणे खूप सोपे आहे. सकाळी भेटल्यावर "Good Morning" म्हणा. कोणाचे लक्ष वेधण्यासाठी "Excuse me" म्हणा. मदत हवी असल्यास "Please help me" आणि नंतर हसून "Thank you" म्हणा.',
        },
        estimatedSeconds: 45,
        keyTakeaway: {
          en: 'Please, Thank You, and Excuse Me make every conversation respectful.',
          hi: 'Please, Thank You और Excuse Me हर बातचीत को सम्मानजनक बनाते हैं।',
          mr: 'Please, Thank You आणि Excuse Me प्रत्येक संवाद आदरयुक्त बनवतात.',
        },
      },
    ],
    quizId: 'quiz-basic-english',
    video: {
      provider: 'youtube',
      youtubeId: 'OkhjwTk0Bwo',
      title: 'Top basic ways HOW TO GREET PEOPLE IN ENGLISH for Learners!',
      sourceName: 'Mr Kumar English',
      durationLabel: 'Video Lesson',
      watchUrl: 'https://www.youtube.com/watch?v=OkhjwTk0Bwo',
      embedUrl: 'https://www.youtube.com/embed/OkhjwTk0Bwo?rel=0',
      thumbnailUrl: 'https://i.ytimg.com/vi/OkhjwTk0Bwo/hqdefault.jpg',
    },
    downloadableSizeKb: 38,
    published: true,
    isSampleSeed: true,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    lessonId: 'en-3-simple-sentences-conversations',
    categoryId: 'basic-english',
    localizedTitles: {
      en: 'Simple Sentences & Daily Conversations',
      hi: 'सरल वाक्य और दैनिक बातचीत',
      mr: 'सोपी वाक्ये आणि दैनंदिन संभाषण',
    },
    localizedDescriptions: {
      en: 'Speak short sentences at a clinic, bank, market, or workplace.',
      hi: 'दवाखाने, बैंक, बाज़ार या काम की जगह पर छोटे अंग्रेज़ी वाक्य बोलें।',
      mr: 'दवाखाना, बँक, बाजार किंवा कामाच्या ठिकाणी छोटी इंग्रजी वाक्ये बोला.',
    },
    difficulty: 'intermediate',
    durationMinutes: 6,
    illustrationKey: 'english-chat',
    learningObjectives: {
      en: [
        'Introduce yourself: "My name is..."',
        'Ask prices or directions: "How much is this?", "Where is the bus stop?"',
        'Ask someone to speak slowly: "Please speak slowly"',
      ],
      hi: [
        'अपना परिचय देना: "My name is..."',
        'दाम या रास्ता पूछना: "How much is this?", "Where is the bus stop?"',
        'धीरे बोलने का अनुरोध करना: "Please speak slowly"',
      ],
      mr: [
        'स्वतःची ओळख करून देणे: "My name is..."',
        'किंमत किंवा रस्ता विचारणे: "How much is this?", "Where is the bus stop?"',
        'हळू बोलण्याची विनंती करणे: "Please speak slowly"',
      ],
    },
    sections: [
      {
        sectionId: 'en-3-s1',
        localizedHeading: {
          en: '5 Sentences for Everyday Confidence',
          hi: 'रोज़मर्रा के आत्मविश्वास के 5 वाक्य',
          mr: 'रोजच्या आत्मविश्वासासाठी ५ वाक्ये',
        },
        localizedBody: {
          en: '1. My name is Asha. 2. How much is this? 3. Where is the exit? 4. Please speak slowly. 5. I am learning English.',
          hi: '1. My name is Asha (मेरा नाम आशा है)। 2. How much is this? (यह कितने का है?)। 3. Where is the exit? (बाहर जाने का रास्ता कहाँ है?)। 4. Please speak slowly (कृपया धीरे बोलें)। 5. I am learning English (मैं अंग्रेज़ी सीख रही/रहा हूँ)।',
          mr: '१. My name is Asha (माझे नाव आशा आहे). २. How much is this? (हे कितीला आहे?). ३. Where is the exit? (बाहेर जाण्याचा मार्ग कुठे आहे?). ४. Please speak slowly (कृपया हळू बोला). ५. I am learning English (मी इंग्रजी शिकत आहे).',
        },
        localizedNarration: {
          en: 'Never feel shy if you are still learning. You can proudly say, "Please speak slowly, I am learning English." At a shop, point and ask, "How much is this?" Practising one sentence a day builds fluency quickly.',
          hi: 'अंग्रेज़ी सीखते समय कभी संकोच न करें। आप गर्व से कह सकते हैं, "Please speak slowly, I am learning English." दुकान पर किसी चीज़ के लिए पूछें, "How much is this?" रोज़ एक वाक्य बोलने से आदत बन जाती है।',
          mr: 'शिकताना कधीही लाजू नका. तुम्ही अभिमानाने म्हणू शकता, "Please speak slowly, I am learning English." दुकानात एखाद्या वस्तूसाठी विचारा, "How much is this?" दररोज एक वाक्य सरावाने लगेच बोलता येते.',
        },
        estimatedSeconds: 50,
        keyTakeaway: {
          en: 'Short, clear 4-word sentences are enough for most daily situations.',
          hi: 'रोज़ की ज़्यादातर ज़रूरतों के लिए 4 शब्दों के छोटे वाक्य काफी हैं।',
          mr: 'दररोजच्या गरजांसाठी ४ शब्दांची छोटी वाक्ये पुरेशी असतात.',
        },
      },
    ],
    quizId: 'quiz-basic-english',
    downloadableSizeKb: 39,
    published: true,
    isSampleSeed: true,
    createdAt: NOW,
    updatedAt: NOW,
  },

  // =========================================================================
  // CATEGORY D: GOVERNMENT SCHEMES AWARENESS (3 Lessons)
  // =========================================================================
  {
    lessonId: 'gs-1-understanding-gov-services',
    categoryId: 'government-schemes',
    localizedTitles: {
      en: 'Understanding Public Welfare Services',
      hi: 'सरकारी जन-कल्याण सेवाओं को समझना',
      mr: 'सरकारी लोककल्याणकारी सेवा समजून घेणे',
    },
    localizedDescriptions: {
      en: 'Learn about healthcare, pension, ration, education, and farmer support schemes safely.',
      hi: 'स्वास्थ्य, पेंशन, राशन, छात्रवृत्ति और किसान सहायता योजनाओं की बुनियादी समझ।',
      mr: 'आरोग्य, पेन्शन, रेशन, शिष्यवृत्ती आणि शेतकरी सहाय्य योजनांची मूलभूत माहिती.',
    },
    difficulty: 'beginner',
    durationMinutes: 5,
    illustrationKey: 'gov-services',
    learningObjectives: {
      en: [
        'Know major citizen welfare categories (Health, Pension, Ration, Education)',
        'Understand the role of Common Service Centres (CSC / Maha e-Seva)',
        'Avoid paying middlemen for free official information',
      ],
      hi: [
        'प्रमुख नागरिक योजनाओं (स्वास्थ्य, पेंशन, राशन, शिक्षा) को जानना',
        'कॉमन सर्विस सेंटर (CSC / जनसेवा केंद्र) की भूमिका समझना',
        'मुफ्त आधिकारिक जानकारी के लिए दलालों को पैसे देने से बचना',
      ],
      mr: [
        'प्रमुख नागरी योजना (आरोग्य, पेन्शन, रेशन, शिक्षण) समजून घेणे',
        'कॉमन सर्व्हिस सेंटर (CSC / महा ई-सेवा केंद्र) ची भूमिका जाणून घेणे',
        'मोफत अधिकृत माहितीसाठी मध्यस्थांना पैसे देणे टाळणे',
      ],
    },
    sections: [
      {
        sectionId: 'gs-1-s1',
        localizedHeading: {
          en: 'Citizen Services & CSC Centers',
          hi: 'नागरिक सेवाएं और जनसेवा केंद्र (CSC)',
          mr: 'नागरी सेवा आणि महा ई-सेवा केंद्र (CSC)',
        },
        localizedBody: {
          en: 'Government schemes support families with healthcare (Ayushman Bharat), pensions, LPG subsidies, and scholarships. Local CSC centers provide assisted digital filing at nominal official fees.',
          hi: 'सरकारी योजनाएं परिवारों को स्वास्थ्य (आयुष्मान भारत), पेंशन, रसोई गैस और छात्रवृत्ति में मदद करती हैं। नजदीकी जनसेवा केंद्र (CSC) तय सरकारी शुल्क पर आवेदन में सहायता करते हैं।',
          mr: 'सरकारी योजना कुटुंबांना आरोग्य (आयुष्मान भारत), पेन्शन, गॅस सबसिडी आणि शिष्यवृत्तीसाठी मदत करतात. जवळील CSC किंवा महा ई-सेवा केंद्रे अधिकृत शुल्कात अर्ज भरण्यास मदत करतात.',
        },
        localizedNarration: {
          en: 'Government welfare schemes exist to support citizens fairly. Before paying any agent, check whether a nearby government-authorized Common Service Centre or Gram Panchayat helpdesk can guide you for free or at a fixed official fee.',
          hi: 'सरकारी योजनाएं नागरिकों की मदद के लिए बनाई गई हैं। किसी अनजान एजेंट को ज़्यादा पैसे देने से पहले अपने नजदीकी सरकारी जनसेवा केंद्र (CSC) या ग्राम पंचायत सहायता केंद्र से सही जानकारी ज़रूर लें।',
          mr: 'सरकारी योजना नागरिकांच्या मदतीसाठी असतात. कोणत्याही एजंटला पैसे देण्यापूर्वी तुमच्या जवळच्या अधिकृत महा ई-सेवा केंद्र किंवा ग्रामपंचायत मदत कक्षातून माहिती घ्या.',
        },
        estimatedSeconds: 50,
        keyTakeaway: {
          en: 'Use authorized CSC / Maha e-Seva centers and avoid unauthorized agents.',
          hi: 'अधिकृत CSC / जनसेवा केंद्रों की मदद लें और अनजान दलालों से बचें।',
          mr: 'अधिकृत CSC / महा ई-सेवा केंद्रांची मदत घ्या आणि बनावट एजंटांपासून सावध रहा.',
        },
      },
    ],
    quizId: 'quiz-government-schemes',
    downloadableSizeKb: 38,
    published: true,
    isSampleSeed: true,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    lessonId: 'gs-2-official-scheme-eligibility',
    categoryId: 'government-schemes',
    localizedTitles: {
      en: 'Finding Official Info & Checking Eligibility',
      hi: 'आधिकारिक जानकारी और पात्रता जांचना',
      mr: 'अधिकृत माहिती व पात्रता तपासणे',
    },
    localizedDescriptions: {
      en: 'Learn how to verify eligibility on myscheme.gov.in and prepare documents like Aadhaar and Ration Card.',
      hi: 'myscheme.gov.in पर पात्रता जांचने और आधार, राशन व आय प्रमाणपत्र तैयार रखने का तरीका।',
      mr: 'myscheme.gov.in वर पात्रता तपासणे आणि आधार, रेशन कार्ड व उत्पन्न दाखला तयार ठेवणे.',
    },
    difficulty: 'intermediate',
    durationMinutes: 6,
    illustrationKey: 'gov-eligibility',
    learningObjectives: {
      en: [
        'Use India’s official discovery portal myscheme.gov.in',
        'Check basic criteria like age, income, state, and occupation',
        'Keep original documents safe and use DigiLocker when comfortable',
      ],
      hi: [
        'भारत के आधिकारिक पोर्टल myscheme.gov.in का उपयोग समझना',
        'आयु, आय, राज्य और व्यवसाय के आधार पर पात्रता जांचना',
        'मूल दस्तावेज़ सुरक्षित रखना और डिजिलॉकर (DigiLocker) के बारे में जानना',
      ],
      mr: [
        'भारताच्या अधिकृत myscheme.gov.in पोर्टलची माहिती घेणे',
        'वय, उत्पन्न, राज्य आणि व्यवसायानुसार पात्रता तपासणे',
        'मूळ कागदपत्रे सुरक्षित ठेवणे आणि डिजिलॉकर (DigiLocker) समजून घेणे',
      ],
    },
    sections: [
      {
        sectionId: 'gs-2-s1',
        localizedHeading: {
          en: 'Check Eligibility First, Apply Second',
          hi: 'पहले पात्रता जांचें, फिर आवेदन करें',
          mr: 'प्रथम पात्रता तपासा, नंतर अर्ज करा',
        },
        localizedBody: {
          en: 'Every scheme has clear rules called eligibility—such as age group, family income limit, or occupation. Official portals like myscheme.gov.in let you check eligibility in minutes.',
          hi: 'हर योजना के कुछ नियम होते हैं जिन्हें पात्रता कहते हैं—जैसे उम्र, पारिवारिक आय या काम। myscheme.gov.in जैसे आधिकारिक पोर्टल पर आप अपनी पात्रता कुछ ही मिनटों में देख सकते हैं।',
          mr: 'प्रत्येक योजनेचे नियम म्हणजेच पात्रता असते—जसे वय, कौटुंबिक उत्पन्न मर्यादा किंवा व्यवसाय. myscheme.gov.in सारख्या अधिकृत पोर्टलवर तुम्ही काही मिनिटांत पात्रता तपासू शकता.',
        },
        localizedNarration: {
          en: 'Before submitting any form, check whether you are eligible on myscheme.gov.in. Keep photocopies of Aadhaar, bank passbook, and income or residence certificates ready. Never hand over your original Aadhaar or bank passbook permanently to anyone.',
          hi: 'कोई भी फॉर्म भरने से पहले myscheme.gov.in पर अपनी पात्रता जांच लें। आधार कार्ड, बैंक पासबुक और आय या निवास प्रमाणपत्र की फोटोकॉपी साथ रखें। अपने मूल दस्तावेज़ कभी किसी को स्थायी रूप से न दें।',
          mr: 'कोणताही अर्ज भरण्यापूर्वी myscheme.gov.in वर तुमची पात्रता तपासा. आधार कार्ड, बँक पासबुक आणि उत्पन्न किंवा रहिवासी दाखल्याची झेरॉक्स प्रत जवळ ठेवा. मूळ कागदपत्रे कोणाकडेही कायमची देऊ नका.',
        },
        estimatedSeconds: 50,
        keyTakeaway: {
          en: 'Verify eligibility on .gov.in portals and keep original documents in your own hands.',
          hi: '.gov.in पोर्टल पर पात्रता जांचें और मूल दस्तावेज़ हमेशा अपने पास रखें।',
          mr: '.gov.in पोर्टलवर पात्रता तपासा आणि मूळ कागदपत्रे नेहमी स्वतःकडेच ठेवा.',
        },
      },
    ],
    quizId: 'quiz-government-schemes',
    video: {
      provider: 'youtube',
      youtubeId: 'bNOWkB-6cmc',
      title: 'myScheme: One Stop Research For Government schemes',
      sourceName: 'MyGov India',
      durationLabel: 'Official Guide',
      watchUrl: 'https://www.youtube.com/watch?v=bNOWkB-6cmc',
      embedUrl: 'https://www.youtube.com/embed/bNOWkB-6cmc?rel=0',
      thumbnailUrl: 'https://i.ytimg.com/vi/bNOWkB-6cmc/hqdefault.jpg',
    },
    downloadableSizeKb: 39,
    published: true,
    isSampleSeed: true,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    lessonId: 'gs-3-using-official-portals-safely',
    categoryId: 'government-schemes',
    localizedTitles: {
      en: 'Spotting Official .gov.in Portals vs Fake Sites',
      hi: 'असली .gov.in वेबसाइट और नकली साइट में फर्क',
      mr: 'अधिकृत .gov.in वेबसाइट आणि बनावट साइट ओळखणे',
    },
    localizedDescriptions: {
      en: 'Protect yourself from fake WhatsApp scheme messages promising free phones or instant cash.',
      hi: 'मुफ्त फोन या तुरंत पैसे का लालच देने वाले नकली व्हाट्सएप संदेशों से खुद को बचाएं।',
      mr: 'मोफत फोन किंवा तात्काळ पैशांचे आमिष दाखवणाऱ्या बनावट व्हॉट्सअॅप मेसेजपासून वाचा.',
    },
    difficulty: 'practical',
    durationMinutes: 5,
    illustrationKey: 'gov-portal-check',
    learningObjectives: {
      en: [
        'Recognize official Indian government domains ending in .gov.in or .nic.in',
        'Identify fake WhatsApp forwards asking for processing fees',
        'Verify schemes through official helplines or local offices',
      ],
      hi: [
        '.gov.in या .nic.in से खत्म होने वाली असली सरकारी वेबसाइट पहचानना',
        'प्रोसेसिंग फीस मांगने वाले नकली व्हाट्सएप संदेश पहचानना',
        'असली हेल्पलाइन या नजदीकी कार्यालय से योजना की पुष्टि करना',
      ],
      mr: [
        '.gov.in किंवा .nic.in ने संपणाऱ्या अधिकृत सरकारी वेबसाइट ओळखणे',
        'प्रोसेसिंग फी मागणारे बनावट व्हॉट्सअॅप मेसेज ओळखणे',
        'अधिकृत हेल्पलाइन किंवा स्थानिक कार्यालयातून खात्री करणे',
      ],
    },
    sections: [
      {
        sectionId: 'gs-3-s1',
        localizedHeading: {
          en: 'Always Look for .gov.in or .nic.in',
          hi: 'हमेशा .gov.in या .nic.in देखें',
          mr: 'नेहमी .gov.in किंवा .nic.in तपासा',
        },
        localizedBody: {
          en: 'Real Indian government websites end with .gov.in or .nic.in. Fake websites often use .com, .xyz, or free blog links and ask for UPI money.',
          hi: 'असली भारतीय सरकारी वेबसाइट के अंत में .gov.in या .nic.in होता है। नकली साइटें .com या .xyz इस्तेमाल करती हैं और यूपीआई से पैसे मांगती हैं।',
          mr: 'अधिकृत भारतीय सरकारी वेबसाइटच्या शेवटी .gov.in किंवा .nic.in असते. बनावट साइट्स .com किंवा .xyz वापरतात आणि यूपीआयने पैसे मागतात.',
        },
        localizedNarration: {
          en: 'If someone forwards a WhatsApp link claiming "Register here for free cash or a free laptop", pause and inspect the address. Official government portals always end in dot gov dot in or dot nic dot in, and never ask you to pay a personal UPI number.',
          hi: 'अगर व्हाट्सएप पर कोई लिंक आए कि "मुफ्त पैसे या लैपटॉप के लिए यहाँ भरें", तो रुकें और वेबसाइट का पता देखें। असली सरकारी वेबसाइट हमेशा .gov.in या .nic.in पर खत्म होती है और निजी यूपीआई नंबर पर पैसे नहीं मांगती।',
          mr: 'जर व्हॉट्सअॅपवर "मोफत पैसे किंवा लॅपटॉपसाठी येथे नोंदणी करा" अशी लिंक आली, तर थांबा आणि पत्ता पहा. अधिकृत सरकारी पोर्टल नेहमी .gov.in किंवा .nic.in ने संपतात आणि वैयक्तिक यूपीआयवर पैसे मागत नाहीत.',
        },
        estimatedSeconds: 50,
        keyTakeaway: {
          en: 'Trust .gov.in / .nic.in domains; ignore WhatsApp forwards asking for UPI fees.',
          hi: '.gov.in / .nic.in पर भरोसा करें; फीस मांगने वाले व्हाट्सएप लिंक न खोलें।',
          mr: '.gov.in / .nic.in वर विश्वास ठेवा; फी मागणाऱ्या व्हॉट्सअॅप लिंककडे दुर्लक्ष करा.',
        },
      },
    ],
    quizId: 'quiz-government-schemes',
    downloadableSizeKb: 37,
    published: true,
    isSampleSeed: true,
    createdAt: NOW,
    updatedAt: NOW,
  },
];
