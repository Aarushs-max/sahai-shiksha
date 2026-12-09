import type { BadgeDefinition, Category } from '../types.js';

export const SEED_CATEGORIES: Category[] = [
  {
    categoryId: 'digital-literacy',
    slug: 'digital-skills',
    localizedTitles: {
      en: 'Digital Skills',
      hi: 'डिजिटल कौशल',
      mr: 'डिजिटल कौशल्ये',
    },
    localizedDescriptions: {
      en: 'Learn smartphones, internet browsing, Google Search, email, and staying safe online.',
      hi: 'स्मार्टफोन, इंटरनेट, गूगल सर्च, ईमेल और ऑनलाइन सुरक्षा की आसान जानकारी।',
      mr: 'स्मार्टफोन, इंटरनेट, गुगल सर्च, ईमेल आणि ऑनलाइन सुरक्षिततेची सोपी माहिती.',
    },
    iconKey: 'laptop',
    accentColor: '#326BFF',
    sortOrder: 1,
  },
  {
    categoryId: 'safe-payments',
    slug: 'safe-payments',
    localizedTitles: {
      en: 'Safe Payments',
      hi: 'सुरक्षित भुगतान',
      mr: 'सुरक्षित पेमेंट',
    },
    localizedDescriptions: {
      en: 'Master UPI, QR codes, OTP safety, scam recognition, and fraud reporting.',
      hi: 'यूपीआई, क्यूआर कोड, ओटीपी सुरक्षा, ठगी से बचाव और शिकायत करने के तरीके।',
      mr: 'यूपीआय, क्यूआर कोड, ओटीपी सुरक्षा, फसवणूक ओळखणे आणि तक्रार नोंदवणे.',
    },
    iconKey: 'shield-check',
    accentColor: '#10B981',
    sortOrder: 2,
  },
  {
    categoryId: 'basic-english',
    slug: 'basic-english',
    localizedTitles: {
      en: 'Basic English',
      hi: 'बुनियादी अंग्रेज़ी',
      mr: 'मूलभूत इंग्रजी',
    },
    localizedDescriptions: {
      en: 'Practice alphabet sounds, everyday greetings, common words, and daily sentences.',
      hi: 'अक्षरों का उच्चारण, रोज़मर्रा की बातचीत, आम शब्द और सरल वाक्य सीखें।',
      mr: 'अक्षरांचे उच्चार, रोजच्या शुभेच्छा, सामान्य शब्द आणि सोपी वाक्ये शिका.',
    },
    iconKey: 'languages',
    accentColor: '#FFB547',
    sortOrder: 3,
  },
  {
    categoryId: 'government-schemes',
    slug: 'government-schemes',
    localizedTitles: {
      en: 'Government Schemes',
      hi: 'सरकारी योजनाएं',
      mr: 'सरकारी योजना',
    },
    localizedDescriptions: {
      en: 'Find official citizen services, check eligibility, and use government portals safely.',
      hi: 'सरकारी सेवाओं, पात्रता की जांच और आधिकारिक पोर्टल के सुरक्षित उपयोग को समझें।',
      mr: 'सरकारी सेवा, पात्रता तपासणी आणि अधिकृत पोर्टलचा सुरक्षित वापर समजून घ्या.',
    },
    iconKey: 'landmark',
    accentColor: '#8B5CF6',
    sortOrder: 4,
  },
  {
    categoryId: 'vocational-skills',
    slug: 'vocational-skills',
    localizedTitles: {
      en: 'Vocational Skills',
      hi: 'व्यावसायिक कौशल',
      mr: 'व्यावसायिक कौशल्ये',
    },
    localizedDescriptions: {
      en: 'Build computer basics, workplace communication, small digital business, and job search skills.',
      hi: 'कंप्यूटर के बुनियादी कौशल, संवाद, डिजिटल व्यापार और नौकरी खोजने की समझ।',
      mr: 'संगणक मूलभूत माहिती, संवाद कौशल्य, डिजिटल व्यवसाय आणि नोकरी शोध मार्गदर्शन.',
    },
    iconKey: 'briefcase',
    accentColor: '#0EA5E9',
    sortOrder: 5,
  },
  {
    categoryId: 'smartphone-basics',
    slug: 'smartphone-basics',
    localizedTitles: {
      en: 'Smartphone Basics',
      hi: 'स्मार्टफोन की बुनियादी बातें',
      mr: 'स्मार्टफोन मूलभूत गोष्टी',
    },
    localizedDescriptions: {
      en: 'Make calls, send SMS, use WhatsApp safely, manage settings, and spot fake links.',
      hi: 'कॉल करना, मैसेज भेजना, व्हाट्सएप का उपयोग, फोन सेटिंग्स और संदिग्ध लिंक पहचानना।',
      mr: 'कॉल करणे, मेसेज पाठवणे, व्हॉट्सअॅप वापर, सेटिंग्ज आणि संशयास्पद लिंक ओळखणे.',
    },
    iconKey: 'smartphone',
    accentColor: '#F97316',
    sortOrder: 6,
  },
];

export const SEED_BADGES: BadgeDefinition[] = [
  {
    badgeId: 'first-step',
    localizedTitle: {
      en: 'First Step',
      hi: 'पहला कदम',
      mr: 'पहिले पाऊल',
    },
    localizedDescription: {
      en: 'Completed your very first SahAI Shiksha lesson.',
      hi: 'SahAI शिक्षा का अपना पहला पाठ पूरा किया।',
      mr: 'SahAI शिक्षा मधील तुमचा पहिला धडा पूर्ण केला.',
    },
    iconKey: 'footprints',
    starsReward: 20,
    criteriaType: 'first_lesson',
  },
  {
    badgeId: 'curious-learner',
    localizedTitle: {
      en: 'Curious Learner',
      hi: 'जिज्ञासु विद्यार्थी',
      mr: 'जिज्ञासू विद्यार्थी',
    },
    localizedDescription: {
      en: 'Completed your first interactive voice or tap quiz.',
      hi: 'अपनी पहली इंटरैक्टिव प्रश्नोत्तरी पूरी की।',
      mr: 'तुमची पहिली प्रश्नमंजुषा यशस्वीरित्या पूर्ण केली.',
    },
    iconKey: 'sparkles',
    starsReward: 30,
    criteriaType: 'first_quiz',
  },
  {
    badgeId: 'five-lessons',
    localizedTitle: {
      en: '5 Lessons Completed',
      hi: '5 पाठ पूरे हुए',
      mr: '५ धडे पूर्ण',
    },
    localizedDescription: {
      en: 'Completed 5 full lessons across any learning category.',
      hi: 'किसी भी श्रेणी में 5 पूरे पाठ सफलतापूर्वक समाप्त किए।',
      mr: 'कोणत्याही विभागात ५ पूर्ण धडे यशस्वीरित्या पूर्ण केले.',
    },
    iconKey: 'award',
    starsReward: 50,
    criteriaType: 'five_lessons',
  },
  {
    badgeId: 'digital-explorer',
    localizedTitle: {
      en: 'Digital Explorer',
      hi: 'डिजिटल अन्वेषक',
      mr: 'डिजिटल शोधक',
    },
    localizedDescription: {
      en: 'Completed all lessons in Digital Skills.',
      hi: 'डिजिटल कौशल श्रेणी के सभी पाठ पूरे किए।',
      mr: 'डिजिटल कौशल्ये विभागातील सर्व धडे पूर्ण केले.',
    },
    iconKey: 'compass',
    starsReward: 60,
    criteriaType: 'digital_explorer',
  },
  {
    badgeId: 'english-beginner',
    localizedTitle: {
      en: 'English Beginner',
      hi: 'अंग्रेज़ी शुरुआत',
      mr: 'इंग्रजी सुरुवात',
    },
    localizedDescription: {
      en: 'Completed the Basic English foundation track.',
      hi: 'बुनियादी अंग्रेज़ी के सभी शुरुआती पाठ पूरे किए।',
      mr: 'मूलभूत इंग्रजीचे सर्व धडे पूर्ण केले.',
    },
    iconKey: 'book-open',
    starsReward: 60,
    criteriaType: 'english_beginner',
  },
  {
    badgeId: 'safe-payments-learner',
    localizedTitle: {
      en: 'Safe Payments Learner',
      hi: 'सुरक्षित भुगतान रक्षक',
      mr: 'सुरक्षित पेमेंट रक्षक',
    },
    localizedDescription: {
      en: 'Mastered safe UPI payments and scam protection.',
      hi: 'सुरक्षित यूपीआई भुगतान और धोखाधड़ी से बचाव सीखा।',
      mr: 'सुरक्षित यूपीआय पेमेंट आणि फसवणूक संरक्षण शिकले.',
    },
    iconKey: 'shield',
    starsReward: 70,
    criteriaType: 'safe_payments',
  },
  {
    badgeId: 'streak-3',
    localizedTitle: {
      en: '3-Day Streak',
      hi: '3 दिन की लगातार सीख',
      mr: '३ दिवसांचा सातत्यपूर्ण अभ्यास',
    },
    localizedDescription: {
      en: 'Learned consistently for 3 days.',
      hi: 'लगातार 3 दिनों तक अभ्यास किया।',
      mr: 'सलग ३ दिवस अभ्यास केला.',
    },
    iconKey: 'flame',
    starsReward: 40,
    criteriaType: 'streak_3',
  },
];
