import type { LanguageCode } from '@shared/types';

export interface UiStrings {
  brandName: string;
  tagline: string;
  supportingTagline: string;
  institution: string;
  nav: {
    home: string;
    learn: string;
    progress: string;
    profile: string;
    tutor: string;
    accessibility: string;
    admin: string;
    verify: string;
  };
  onboarding: {
    welcomeTitle: string;
    welcomeSubtitle: string;
    heroHeadline: string;
    heroSub: string;
    feature1: string;
    feature2: string;
    feature3: string;
    chooseLanguage: string;
    howToLearn: string;
    listenSpeak: string;
    tapLearn: string;
    bothModes: string;
    makeComfortable: string;
    normalText: string;
    largeText: string;
    highContrast: string;
    screenReader: string;
    createProfile: string;
    namePlaceholder: string;
    continueGuest: string;
    next: string;
    back: string;
    getStarted: string;
  };
  dashboard: {
    greeting: string;
    heroPrompt: string;
    speakOrTap: string;
    categoriesTitle: string;
    continueLearning: string;
    recommended: string;
    dailyGoal: string;
    streakLabel: string;
    days: string;
    minutesToday: string;
    recentlyCompleted: string;
    downloadedLessons: string;
    lessonsCount: string;
    openCategory: string;
  };
  voice: {
    idle: string;
    listening: string;
    processing: string;
    speaking: string;
    error: string;
    tapMic: string;
    stop: string;
    repeat: string;
    typeInstead: string;
    askPlaceholder: string;
    send: string;
    unsupported: string;
    permissionDenied: string;
    offlineVoiceNote: string;
    examplesTitle: string;
  };
  library: {
    title: string;
    searchPlaceholder: string;
    allCategories: string;
    allLevels: string;
    downloadedOnly: string;
    startLesson: string;
    resumeLesson: string;
    replayLesson: string;
    completedBadge: string;
    downloadOffline: string;
    downloaded: string;
    removeDownload: string;
    takeQuiz: string;
    minutes: string;
  };
  player: {
    play: string;
    pause: string;
    resume: string;
    replay: string;
    restart: string;
    speed: string;
    volume: string;
    transcriptToggle: string;
    learningObjectives: string;
    sectionOf: string;
    markComplete: string;
    askTutorAboutLesson: string;
    takeQuizNow: string;
    previousSection: string;
    nextSection: string;
    bookmark: string;
    bookmarked: string;
  };
  quiz: {
    questionOf: string;
    readAloud: string;
    answerByVoice: string;
    listeningAnswer: string;
    tapFallbackNote: string;
    confirmVoicePrompt: string;
    confirmYes: string;
    confirmRetry: string;
    nextQuestion: string;
    finishQuiz: string;
    correctTitle: string;
    incorrectTitle: string;
    resultsTitle: string;
    scoreLabel: string;
    timeTaken: string;
    tryAgain: string;
    backToLibrary: string;
    claimCertificate: string;
  };
  status: {
    online: string;
    offline: string;
    syncPending: string;
    syncCompleted: string;
    syncNow: string;
  };
  tutor: {
    title: string;
    subtitle: string;
    placeholder: string;
    readAloud: string;
    safetyNotice: string;
    retry: string;
  };
}

export const UI_TRANSLATIONS: Record<LanguageCode, UiStrings> = {
  en: {
    brandName: 'SahAI Shiksha',
    tagline: 'Learn by listening and tapping, not by typing and reading — in your own language, on any phone.',
    supportingTagline: 'Education that listens, understands and empowers everyone.',
    institution: 'Nirman Lab, Terna Engineering College',
    nav: {
      home: 'Home',
      learn: 'Learn',
      progress: 'Progress',
      profile: 'Profile',
      tutor: 'SahAI Tutor',
      accessibility: 'Accessibility',
      admin: 'Educator',
      verify: 'Verify ID',
    },
    onboarding: {
      welcomeTitle: 'Welcome to SahAI Shiksha',
      welcomeSubtitle: 'Learning made simple for everyone.',
      heroHeadline: 'Learning should have no language barrier.',
      heroSub: 'Listen, learn and grow with an intelligent learning companion designed for everyone.',
      feature1: 'Learn in your language',
      feature2: 'Speak instead of typing',
      feature3: 'Continue learning offline',
      chooseLanguage: 'Choose your language',
      howToLearn: 'How would you like to learn?',
      listenSpeak: 'Listen and speak',
      tapLearn: 'Tap and learn',
      bothModes: 'Both listening & tapping',
      makeComfortable: "Let's make learning comfortable",
      normalText: 'Normal text',
      largeText: 'Large text',
      highContrast: 'High contrast',
      screenReader: 'Screen reader friendly',
      createProfile: 'Create your learner profile',
      namePlaceholder: 'Enter your first name or nickname',
      continueGuest: 'Continue as Guest',
      next: 'Continue',
      back: 'Back',
      getStarted: 'Start Learning',
    },
    dashboard: {
      greeting: 'Namaste',
      heroPrompt: 'Namaste! What would you like to learn today?',
      speakOrTap: 'Speak to SahAI or tap a category icon below.',
      categoriesTitle: 'Explore Learning Categories',
      continueLearning: 'Continue Learning',
      recommended: 'Recommended for You',
      dailyGoal: 'Daily Learning Goal',
      streakLabel: 'Learning Streak',
      days: 'days',
      minutesToday: 'min today',
      recentlyCompleted: 'Recently Completed',
      downloadedLessons: 'Downloaded for Offline',
      lessonsCount: 'lessons',
      openCategory: 'Open',
    },
    voice: {
      idle: 'How can I help you learn today?',
      listening: "I'm listening...",
      processing: 'Understanding your request...',
      speaking: 'SahAI is speaking...',
      error: "I couldn't understand that. Try again or tap an option.",
      tapMic: 'Tap to Speak',
      stop: 'Stop',
      repeat: 'Repeat',
      typeInstead: 'Or type a command',
      askPlaceholder: 'Try: "Teach me English" or "Show my progress"',
      send: 'Go',
      unsupported: 'Voice recognition is not supported on this browser. You can use all tap controls or type a command below.',
      permissionDenied: 'Microphone permission was blocked. Enable mic access in browser settings or use tap controls below.',
      offlineVoiceNote: 'Voice recognition may be unavailable offline in some browsers; tap navigation and downloaded lessons work 100% offline.',
      examplesTitle: 'Try saying:',
    },
    library: {
      title: 'Learning Library',
      searchPlaceholder: 'Search lessons by topic or keyword...',
      allCategories: 'All Categories',
      allLevels: 'All Levels',
      downloadedOnly: 'Downloaded Only',
      startLesson: 'Start Lesson',
      resumeLesson: 'Resume',
      replayLesson: 'Replay',
      completedBadge: 'Completed',
      downloadOffline: 'Download Offline',
      downloaded: 'Saved Offline',
      removeDownload: 'Remove',
      takeQuiz: 'Take Quiz',
      minutes: 'min',
    },
    player: {
      play: 'Play Audio',
      pause: 'Pause',
      resume: 'Resume',
      replay: 'Replay Section',
      restart: 'Restart Lesson',
      speed: 'Speed',
      volume: 'Volume',
      transcriptToggle: 'Show Text Transcript',
      learningObjectives: 'What You Will Learn',
      sectionOf: 'Section',
      markComplete: 'Mark Lesson Complete',
      askTutorAboutLesson: 'Ask SahAI Tutor',
      takeQuizNow: 'Take Category Quiz',
      previousSection: 'Previous',
      nextSection: 'Next Section',
      bookmark: 'Bookmark',
      bookmarked: 'Bookmarked',
    },
    quiz: {
      questionOf: 'Question',
      readAloud: 'Listen Again',
      answerByVoice: 'Answer by Voice',
      listeningAnswer: 'Listening for your answer...',
      tapFallbackNote: 'Speech recognition unsure? Simply tap your chosen answer card anytime.',
      confirmVoicePrompt: 'Did you mean:',
      confirmYes: 'Yes, Submit',
      confirmRetry: 'Try Again',
      nextQuestion: 'Next Question',
      finishQuiz: 'See Results',
      correctTitle: 'Well done!',
      incorrectTitle: 'Good effort — let’s learn why:',
      resultsTitle: 'Quiz Complete',
      scoreLabel: 'Your Score',
      timeTaken: 'Time Taken',
      tryAgain: 'Retry Quiz',
      backToLibrary: 'Back to Library',
      claimCertificate: 'Claim Course Certificate',
    },
    status: {
      online: 'Online',
      offline: 'Offline Mode',
      syncPending: 'Sync Pending',
      syncCompleted: 'All Synced',
      syncNow: 'Sync Now',
    },
    tutor: {
      title: 'SahAI Tutor',
      subtitle: 'Ask simple questions in Hindi, Marathi, or English',
      placeholder: 'Ask a question (e.g., "What is UPI?" or "Explain OTP simply")',
      readAloud: 'Listen',
      safetyNotice: 'Never enter your UPI PIN, OTP, password, or bank details.',
      retry: 'Retry',
    },
  },

  hi: {
    brandName: 'SahAI शिक्षा',
    tagline: 'टाइप और पढ़कर नहीं, बल्कि सुनकर और टैप करके सीखें — अपनी भाषा में, किसी भी फोन पर।',
    supportingTagline: 'शिक्षा जो सुने, समझे और हर किसी को सशक्त बनाए।',
    institution: 'निर्माण लैब, तेरणा इंजीनियरिंग कॉलेज',
    nav: {
      home: 'होम',
      learn: 'सीखें',
      progress: 'प्रगति',
      profile: 'प्रोफ़ाइल',
      tutor: 'SahAI ट्यूटर',
      accessibility: 'सुगम्यता',
      admin: 'शिक्षक',
      verify: 'प्रमाणपत्र जांच',
    },
    onboarding: {
      welcomeTitle: 'SahAI शिक्षा में आपका स्वागत है',
      welcomeSubtitle: 'सबके लिए आसान और सरल पढ़ाई।',
      heroHeadline: 'सीखने में भाषा की कोई बाधा नहीं होनी चाहिए।',
      heroSub: 'सबके लिए बने बुद्धिमान और सरल साथी के साथ सुनें, सीखें और आगे बढ़ें।',
      feature1: 'अपनी भाषा में सीखें',
      feature2: 'टाइप की जगह बोलकर चलाएं',
      feature3: 'बिना इंटरनेट ऑफ़लाइन सीखें',
      chooseLanguage: 'अपनी भाषा चुनें',
      howToLearn: 'आप कैसे सीखना पसंद करेंगे?',
      listenSpeak: 'सुनकर और बोलकर',
      tapLearn: 'टैप करके सीखें',
      bothModes: 'दोनों — सुनना और टैप करना',
      makeComfortable: 'आइए पढ़ाई को आरामदायक बनाएं',
      normalText: 'सामान्य अक्षर',
      largeText: 'बड़े अक्षर',
      highContrast: 'हाई कॉन्ट्रास्ट',
      screenReader: 'स्क्रीन रीडर अनुकूल',
      createProfile: 'अपनी प्रोफ़ाइल बनाएं',
      namePlaceholder: 'अपना नाम या उपनाम लिखें',
      continueGuest: 'मेहमान के रूप में जारी रखें',
      next: 'आगे बढ़ें',
      back: 'पीछे',
      getStarted: 'सीखना शुरू करें',
    },
    dashboard: {
      greeting: 'नमस्ते',
      heroPrompt: 'नमस्ते! आज आप क्या सीखना चाहेंगे?',
      speakOrTap: 'SahAI से बोलें या नीचे किसी विषय पर टैप करें।',
      categoriesTitle: 'सीखने के विषय चुनें',
      continueLearning: 'जहां छोड़ा था वहां से शुरू करें',
      recommended: 'आपके लिए सुझाव',
      dailyGoal: 'दैनिक लक्ष्य',
      streakLabel: 'लगातार सीख',
      days: 'दिन',
      minutesToday: 'मिनट आज',
      recentlyCompleted: 'हाल ही में पूरे किए गए पाठ',
      downloadedLessons: 'ऑफ़लाइन सहेजे गए पाठ',
      lessonsCount: 'पाठ',
      openCategory: 'खोलें',
    },
    voice: {
      idle: 'आज मैं आपकी क्या मदद कर सकता हूँ?',
      listening: 'मैं सुन रहा हूँ...',
      processing: 'आपकी बात समझ रहा हूँ...',
      speaking: 'SahAI बोल रहा है...',
      error: 'मैं समझ नहीं पाया। फिर से बोलें या नीचे टैप करें।',
      tapMic: 'बोलने के लिए टैप करें',
      stop: 'रोकें',
      repeat: 'दोहराएं',
      typeInstead: 'या लिखकर कमांड दें',
      askPlaceholder: 'जैसे: "मुझे अंग्रेज़ी सीखनी है" या "मेरा प्रोग्रेस दिखाओ"',
      send: 'जाएं',
      unsupported: 'इस ब्राउज़र में वॉइस पहचान उपलब्ध नहीं है। आप नीचे दिए बटन टैप कर सकते हैं।',
      permissionDenied: 'माइक की अनुमति बंद है। ब्राउज़र सेटिंग से अनुमति दें या टैप बटन उपयोग करें।',
      offlineVoiceNote: 'कुछ ब्राउज़र में ऑफ़लाइन वॉइस पहचान काम नहीं करती; टैप बटन और डाउनलोड किए पाठ पूरी तरह चलते हैं।',
      examplesTitle: 'यह बोलकर देखें:',
    },
    library: {
      title: 'पाठ पुस्तकालय',
      searchPlaceholder: 'विषय या शब्द से पाठ खोजें...',
      allCategories: 'सभी विषय',
      allLevels: 'सभी स्तर',
      downloadedOnly: 'केवल ऑफ़लाइन पाठ',
      startLesson: 'पाठ शुरू करें',
      resumeLesson: 'जारी रखें',
      replayLesson: 'फिर से सुनें',
      completedBadge: 'पूर्ण',
      downloadOffline: 'ऑफ़लाइन सहेजें',
      downloaded: 'ऑफ़लाइन उपलब्ध',
      removeDownload: 'हटाएं',
      takeQuiz: 'क्विज़ दें',
      minutes: 'मिनट',
    },
    player: {
      play: 'ऑडियो चलाएं',
      pause: 'रोकें',
      resume: 'चलाएं',
      replay: 'भाग दोहराएं',
      restart: 'शुरू से सुनें',
      speed: 'गति',
      volume: 'आवाज़',
      transcriptToggle: 'लिखा हुआ पाठ दिखाएं',
      learningObjectives: 'इस पाठ में आप सीखेंगे',
      sectionOf: 'भाग',
      markComplete: 'पाठ पूर्ण चिह्नित करें',
      askTutorAboutLesson: 'SahAI ट्यूटर से पूछें',
      takeQuizNow: 'इस विषय का क्विज़ दें',
      previousSection: 'पिछला',
      nextSection: 'अगला भाग',
      bookmark: 'सहेजें',
      bookmarked: 'सहेजा गया',
    },
    quiz: {
      questionOf: 'प्रश्न',
      readAloud: 'फिर से सुनें',
      answerByVoice: 'बोलकर उत्तर दें',
      listeningAnswer: 'आपका उत्तर सुन रहा हूँ...',
      tapFallbackNote: 'आवाज़ पहचान में दिक्कत हो तो सीधे सही उत्तर पर टैप करें।',
      confirmVoicePrompt: 'क्या आपका उत्तर यह है:',
      confirmYes: 'हाँ, जमा करें',
      confirmRetry: 'फिर बोलें',
      nextQuestion: 'अगला प्रश्न',
      finishQuiz: 'परिणाम देखें',
      correctTitle: 'बहुत बढ़िया!',
      incorrectTitle: 'अच्छा प्रयास — आइए सही कारण समझें:',
      resultsTitle: 'क्विज़ पूरा हुआ',
      scoreLabel: 'आपका स्कोर',
      timeTaken: 'लगा समय',
      tryAgain: 'फिर से प्रयास करें',
      backToLibrary: 'पाठ पर लौटें',
      claimCertificate: 'प्रमाणपत्र प्राप्त करें',
    },
    status: {
      online: 'ऑनलाइन',
      offline: 'ऑफ़लाइन मोड',
      syncPending: 'सिंक बाकी',
      syncCompleted: 'सिंक पूर्ण',
      syncNow: 'अभी सिंक करें',
    },
    tutor: {
      title: 'SahAI ट्यूटर',
      subtitle: 'हिंदी, मराठी या अंग्रेज़ी में सरल सवाल पूछें',
      placeholder: 'अपना सवाल पूछें (जैसे: "UPI क्या है?")',
      readAloud: 'सुनें',
      safetyNotice: 'अपना यूपीआई पिन, ओटीपी, पासवर्ड या बैंक नंबर कभी न लिखें।',
      retry: 'पुनः प्रयास करें',
    },
  },

  mr: {
    brandName: 'SahAI शिक्षा',
    tagline: 'टाईप आणि वाचून नाही, तर ऐकून आणि टॅप करून शिका — तुमच्या स्वतःच्या भाषेत, कोणत्याही फोनवर.',
    supportingTagline: 'ऐकणारे, समजणारे आणि सर्वांना सक्षम बनवणारे शिक्षण.',
    institution: 'निर्माण लॅब, तेरणा अभियांत्रिकी महाविद्यालय',
    nav: {
      home: 'मुख्यपृष्ठ',
      learn: 'शिका',
      progress: 'प्रगती',
      profile: 'प्रोफाइल',
      tutor: 'SahAI ट्यूटर',
      accessibility: 'सुलभता',
      admin: 'शिक्षक',
      verify: 'पडताळणी',
    },
    onboarding: {
      welcomeTitle: 'SahAI शिक्षा मध्ये आपले स्वागत आहे',
      welcomeSubtitle: 'सर्वांसाठी सोपे आणि सुलभ शिक्षण.',
      heroHeadline: 'शिकण्यासाठी भाषेचे कोणतेही बंधन नसावे.',
      heroSub: 'सर्वांसाठी तयार केलेल्या बुद्धिमान सहकाऱ्यासह ऐका, शिका आणि प्रगती करा.',
      feature1: 'तुमच्या भाषेत शिका',
      feature2: 'टाईप ऐवजी बोलून वापरा',
      feature3: 'इंटरनेटशिवाय ऑफलाइन शिका',
      chooseLanguage: 'तुमची भाषा निवडा',
      howToLearn: 'तुम्हाला कसे शिकायला आवडेल?',
      listenSpeak: 'ऐकून आणि बोलून',
      tapLearn: 'टॅप करून शिका',
      bothModes: 'दोन्ही — ऐकणे आणि टॅप करणे',
      makeComfortable: 'चला शिक्षण आरामदायी करूया',
      normalText: 'सामान्य अक्षरे',
      largeText: 'मोठी अक्षरे',
      highContrast: 'उच्च कॉन्ट्रास्ट',
      screenReader: 'स्क्रीन रीडर अनुकूल',
      createProfile: 'तुमचे प्रोफाइल तयार करा',
      namePlaceholder: 'तुमचे नाव किंवा टोपणनाव लिहा',
      continueGuest: 'पाहुणे म्हणून पुढे जा',
      next: 'पुढे जा',
      back: 'मागे',
      getStarted: 'शिकण्यास सुरुवात करा',
    },
    dashboard: {
      greeting: 'नमस्कार',
      heroPrompt: 'नमस्कार! आज तुम्हाला काय शिकायचे आहे?',
      speakOrTap: 'SahAI शी बोला किंवा खालील विषयावर टॅप करा.',
      categoriesTitle: 'शिकण्याचे विभाग निवडा',
      continueLearning: 'पुढे शिका',
      recommended: 'तुमच्यासाठी शिफारस केलेले',
      dailyGoal: 'दैनिक ध्येय',
      streakLabel: 'सातत्य',
      days: 'दिवस',
      minutesToday: 'मिनिटे आज',
      recentlyCompleted: 'नुकतेच पूर्ण झालेले धडे',
      downloadedLessons: 'ऑफलाइन जतन केलेले धडे',
      lessonsCount: 'धडे',
      openCategory: 'उघडा',
    },
    voice: {
      idle: 'आज मी तुम्हाला कशी मदत करू शकतो?',
      listening: 'मी ऐकत आहे...',
      processing: 'तुमची विनंती समजून घेत आहे...',
      speaking: 'SahAI बोलत आहे...',
      error: 'मला समजले नाही. पुन्हा प्रयत्न करा किंवा बटणावर टॅप करा.',
      tapMic: 'बोलण्यासाठी टॅप करा',
      stop: 'थांबवा',
      repeat: 'पुन्हा ऐका',
      typeInstead: 'किंवा आदेश टाईप करा',
      askPlaceholder: 'उदा: "मला इंग्रजी शिकायचे आहे" किंवा "माझी प्रगती दाखवा"',
      send: 'जा',
      unsupported: 'या ब्राउझरमध्ये आवाज ओळख उपलब्ध नाही. तुम्ही सर्व टॅप बटणे वापरू शकता.',
      permissionDenied: 'माइक परवानगी नाकारली आहे. सेटिंग्जमधून परवानगी द्या किंवा टॅप बटणे वापरा.',
      offlineVoiceNote: 'ऑफलाइन असताना काही ब्राउझरमध्ये आवाज ओळख चालत नाही; डाउनलोड केलेले धडे आणि टॅप बटणे १००% चालतात.',
      examplesTitle: 'असे बोलून पहा:',
    },
    library: {
      title: 'अभ्यास ग्रंथालय',
      searchPlaceholder: 'विषय किंवा शब्दाने धडे शोधा...',
      allCategories: 'सर्व विभाग',
      allLevels: 'सर्व स्तर',
      downloadedOnly: 'फक्त ऑफलाइन धडे',
      startLesson: 'धडा सुरू करा',
      resumeLesson: 'पुढे ऐका',
      replayLesson: 'पुन्हा ऐका',
      completedBadge: 'पूर्ण',
      downloadOffline: 'ऑफलाइन जतन करा',
      downloaded: 'ऑफलाइन उपलब्ध',
      removeDownload: 'काढून टाका',
      takeQuiz: 'चाचणी द्या',
      minutes: 'मिनिटे',
    },
    player: {
      play: 'ऑडिओ सुरू करा',
      pause: 'थांबवा',
      resume: 'पुढे चालू करा',
      replay: 'भाग पुन्हा ऐका',
      restart: 'सुरुवातीपासून ऐका',
      speed: 'वेग',
      volume: 'आवाज',
      transcriptToggle: 'लिहिलेला मजकूर पहा',
      learningObjectives: 'या धड्यात तुम्ही काय शिकाल',
      sectionOf: 'भाग',
      markComplete: 'धडा पूर्ण करा',
      askTutorAboutLesson: 'SahAI ट्यूटरला विचारा',
      takeQuizNow: 'विभागाची चाचणी द्या',
      previousSection: 'मागील',
      nextSection: 'पुढील भाग',
      bookmark: 'जतन करा',
      bookmarked: 'जतन केले',
    },
    quiz: {
      questionOf: 'प्रश्न',
      readAloud: 'पुन्हा ऐका',
      answerByVoice: 'बोलून उत्तर द्या',
      listeningAnswer: 'तुमचे उत्तर ऐकत आहे...',
      tapFallbackNote: 'आवाज ओळखण्यात अडचण आल्यास थेट उत्तरावर टॅप करा.',
      confirmVoicePrompt: 'तुमचे उत्तर हे आहे का:',
      confirmYes: 'होय, नोंदवा',
      confirmRetry: 'पुन्हा बोला',
      nextQuestion: 'पुढील प्रश्न',
      finishQuiz: 'निकाल पहा',
      correctTitle: 'खूप छान!',
      incorrectTitle: 'चांगला प्रयत्न — योग्य कारण समजून घेऊया:',
      resultsTitle: 'चाचणी पूर्ण झाली',
      scoreLabel: 'तुमचे गुण',
      timeTaken: 'लागलेला वेळ',
      tryAgain: 'पुन्हा प्रयत्न करा',
      backToLibrary: 'ग्रंथालयात परत जा',
      claimCertificate: 'प्रमाणपत्र मिळवा',
    },
    status: {
      online: 'ऑनलाइन',
      offline: 'ऑफलाइन मोड',
      syncPending: 'सिंक प्रलंबित',
      syncCompleted: 'सर्व सिंक झाले',
      syncNow: 'आता सिंक करा',
    },
    tutor: {
      title: 'SahAI ट्यूटर',
      subtitle: 'मराठी, हिंदी किंवा इंग्रजीत सोपे प्रश्न विचारा',
      placeholder: 'प्रश्न विचारा (उदा. "UPI म्हणजे काय?")',
      readAloud: 'ऐका',
      safetyNotice: 'कधीही तुमचा यूपीआय पिन, ओटीपी, पासवर्ड किंवा बँक तपशील देऊ नका.',
      retry: 'पुन्हा प्रयत्न करा',
    },
  },
};
