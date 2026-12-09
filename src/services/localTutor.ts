import { SEED_CATEGORIES, SEED_LESSONS } from '@shared/curriculum/index';
import type { LanguageCode, Lesson } from '@shared/types';

export interface LocalTutorResponse {
  reply: string;
  suggestedLessonId?: string;
  suggestedRoute?: string;
  safetyIntercepted: boolean;
}

const SENSITIVE_PATTERN =
  /\b(otp|upi\s*pin|atm\s*pin|cvv|password|passcode|bank\s*account\s*number|card\s*number)\b|\b\d{12,16}\b/i;

const SENSITIVE_REFUSAL: Record<LanguageCode, string> = {
  en: 'For your safety, please never share your OTP, UPI PIN, password, or bank card numbers here or with anyone. SahAI Assistant never asks for credentials or performs transactions. Ask me how UPI works safely instead!',
  hi: 'आपकी सुरक्षा के लिए, कृपया यहाँ या किसी के भी साथ अपना ओटीपी (OTP), यूपीआई पिन, पासवर्ड या बैंक कार्ड नंबर साझा न करें। SahAI सहायक कभी वित्तीय जानकारी नहीं मांगता। आप मुझसे सुरक्षित यूपीआई के नियम पूछ सकते हैं!',
  mr: 'तुमच्या सुरक्षिततेसाठी, कृपया येथे किंवा कोणालाही तुमचा ओटीपी (OTP), यूपीआय पिन, पासवर्ड किंवा बँक कार्ड क्रमांक देऊ नका. SahAI सहाय्यक कधीही बँकेची माहिती मागत नाही. सुरक्षित यूपीआय कसे वापरावे ते मला विचारा!',
};

interface KnowledgeEntry {
  keywords: RegExp;
  lessonId?: string;
  route?: string;
  answer: Record<LanguageCode, string>;
}

const KNOWLEDGE_BASE: KnowledgeEntry[] = [
  {
    keywords: /\b(upi|payment|pay|gpay|phonepe|paytm)\b|(यूपीआई|यूपीआय|भुगतान|पेमेंट|पैसे)/i,
    lessonId: 'sp-1-introduction-to-upi',
    answer: {
      en: 'UPI (Unified Payments Interface) sends money directly between bank accounts using your mobile phone.\n\nStep-by-step:\n1. Open your UPI app and tap Scan QR or Pay.\n2. Always check the receiver’s name on screen.\n3. Enter your secret UPI PIN ONLY when you are sending money — NEVER enter a PIN to receive money!',
      hi: 'यूपीआई (UPI) आपके मोबाइल फोन से सीधे एक बैंक खाते से दूसरे बैंक खाते में पैसे भेजने का सुरक्षित तरीका है।\n\nआसान कदम:\n1. अपना यूपीआई ऐप खोलें और Scan QR या Pay चुनें।\n2. स्क्रीन पर दुकानदार या प्राप्तकर्ता का नाम ज़रूर मिलाएं।\n3. अपना गुप्त यूपीआई पिन केवल पैसे भेजते समय डालें — पैसे पाने के लिए कभी पिन नहीं डालना होता!',
      mr: 'यूपीआय (UPI) ही तुमच्या मोबाईलवरून थेट बँक खात्यात पैसे पाठवण्याची सोपी पद्धत आहे.\n\nसोप्या पायऱ्या:\n१. यूपीआय अॅप उघडून Scan QR किंवा Pay निवडा.\n२. स्क्रीनवर समोरच्या व्यक्तीचे नाव तपासा.\n३. गुप्त यूपीआय पिन फक्त पैसे पाठवताना टाका — पैसे स्वीकारण्यासाठी कधीही पिन टाकू नका!',
    },
  },
  {
    keywords: /\b(qr|scan)\b|(स्कैन|क्यूआर|स्कॅन)/i,
    lessonId: 'sp-2-qr-codes-and-safe-payment',
    answer: {
      en: 'A QR code holds a shopkeeper’s payment address. When paying at a shop: (1) Scan the QR code, (2) Confirm the name shown on screen with the shopkeeper, (3) Check the zeros carefully (₹50 vs ₹500), and (4) Cover the keypad while entering your UPI PIN.',
      hi: 'क्यूआर कोड में दुकानदार का भुगतान पता होता है। दुकान पर भुगतान करते समय: (1) कोड स्कैन करें, (2) स्क्रीन पर दिखने वाला नाम दुकानदार से मिलाएं, (3) रकम के शून्य ध्यान से जांचें (₹50 या ₹500), और (4) पिन डालते समय कीपैड हाथ से ढकें।',
      mr: 'क्यूआर कोडमध्ये दुकानदाराचा पेमेंट पत्ता असतो. दुकानात पेमेंट करताना: (१) कोड स्कॅन करा, (२) स्क्रीनवरील नाव दुकानदाराशी खात्री करा, (३) रकमेतील शून्य नीट पहा (₹५० की ₹५००), आणि (४) पिन टाकताना कीपॅड हाताने झाका.',
    },
  },
  {
    keywords: /\b(scam|fraud|1930|kyc|lottery|suspicious)\b|(ठगी|धोखा|फसवणूक|हेल्पलाइन)/i,
    lessonId: 'sp-3-scams-and-otp-safety',
    answer: {
      en: 'Watch out for 3 common scams:\n1. Calls claiming your bank/SIM KYC will close tonight.\n2. Fake lottery or prize links.\n3. Requests to install screen-sharing apps.\n\nIf money is ever taken without permission, call 1930 (National Cyber Crime Helpline) immediately and inform your bank.',
      hi: 'इन 3 आम ठगियों से सावधान रहें:\n1. बैंक या सिम केवाईसी बंद होने की धमकी वाले कॉल।\n2. नकली लॉटरी या इनाम के लिंक।\n3. स्क्रीन-शेयरिंग ऐप डाउनलोड करने का दबाव।\n\nअगर कभी बिना अनुमति पैसे कट जाएं, तो तुरंत 1930 (राष्ट्रीय साइबर हेल्पलाइन) पर कॉल करें और बैंक को सूचित करें।',
      mr: 'या ३ सामान्य फसवणुकीपासून सावध रहा:\n१. बँक किंवा सिम केवायसी आज बंद होईल असे सांगणारे कॉल.\n२. बनावट लॉटरी किंवा बक्षिसाच्या लिंक.\n३. स्क्रीन-शेअरिंग अॅप डाउनलोड करण्यास सांगणारे कॉल.\n\nचुकून पैसे गेल्यास तात्काळ १९३० (राष्ट्रीय सायबर हेल्पलाइन) वर कॉल करा आणि बँकेला कळवा.',
    },
  },
  {
    keywords: /\b(english|greeting|hello|morning|thank)\b|(अंग्रेज़ी|अंग्रेजी|इंग्रजी|वाक्य)/i,
    lessonId: 'en-2-everyday-greetings',
    answer: {
      en: 'Here are 4 helpful English phrases for everyday life:\n1. "Good Morning" (before 12 PM)\n2. "Excuse me, please help me."\n3. "How much is this?" (at a shop)\n4. "Please speak slowly, I am learning English."',
      hi: 'रोज़मर्रा के लिए 4 आसान अंग्रेज़ी वाक्य:\n1. "Good Morning" — सुप्रभात (दोपहर 12 से पहले)\n2. "Excuse me, please help me" — माफ़ कीजिए, कृपया मेरी मदद करें\n3. "How much is this?" — यह कितने का है?\n4. "Please speak slowly" — कृपया धीरे बोलें।',
      mr: 'दररोजच्या वापरासाठी ४ सोपी इंग्रजी वाक्ये:\n१. "Good Morning" — शुभ सकाळ (दुपारी १२ पूर्वी)\n२. "Excuse me, please help me" — कृपया मला मदत करा\n३. "How much is this?" — हे कितीला आहे?\n४. "Please speak slowly" — कृपया हळू बोला.',
    },
  },
  {
    keywords: /\b(scheme|government|myscheme|csc|ration|pension|aadhaar)\b|(सरकारी|योजना|राशन|आधार)/i,
    lessonId: 'gs-2-official-scheme-eligibility',
    answer: {
      en: 'To check government schemes safely:\n1. Visit official portals ending in .gov.in or .nic.in (such as myscheme.gov.in).\n2. Visit an authorized Common Service Centre (CSC / Maha e-Seva) for assisted applications.\n3. Never pay a personal UPI number to claim a "free government phone" forwarded on WhatsApp.',
      hi: 'सरकारी योजनाओं की सही जांच के तरीके:\n1. केवल .gov.in या .nic.in वाली आधिकारिक वेबसाइट (जैसे myscheme.gov.in) देखें।\n2. सहायता के लिए नजदीकी अधिकृत जनसेवा केंद्र (CSC) जाएं।\n3. व्हाट्सएप पर "मुफ्त फोन/पैसे" के नाम पर निजी यूपीआई में कोई फीस न भेजें।',
      mr: 'सरकारी योजना सुरक्षितपणे तपासण्यासाठी:\n१. नेहमी .gov.in किंवा .nic.in ने संपणाऱ्या अधिकृत वेबसाइट (उदा. myscheme.gov.in) वापरा.\n२. अर्जासाठी अधिकृत महा ई-सेवा केंद्र (CSC) ला भेट द्या.\n३. व्हॉट्सअॅपवरील "मोफत फोन" मेसेजसाठी कोणालाही पैसे पाठवू नका.',
    },
  },
  {
    keywords: /\b(whatsapp|call|phone|contact|apk)\b|(व्हाट्सएप|व्हॉट्सअॅप|कॉल|फोन)/i,
    lessonId: 'sb-2-using-whatsapp-safely',
    answer: {
      en: 'Smartphone tips:\n• Save family contacts by name so you recognize callers immediately.\n• In WhatsApp, hold the green microphone icon to send a voice note without typing.\n• Never install unknown .apk files sent over SMS or WhatsApp.',
      hi: 'स्मार्टफोन के आसान टिप्स:\n• परिवार के नंबर नाम से सेव करें ताकि कॉल आने पर तुरंत पता चले।\n• व्हाट्सएप में टाइप किए बिना बात करने के लिए हरा माइक बटन दबाकर बोलें।\n• अनजान नंबर से आई .apk फाइल कभी इंस्टॉल न करें।',
      mr: 'स्मार्टफोनच्या सोप्या टिप्स:\n• कुटुंबाचे नंबर नावाने सेव्ह करा म्हणजे कॉल आल्यावर लगेच कळेल.\n• व्हॉट्सअॅपवर टाइप न करता बोलण्यासाठी हिरवा माइक दाबून ठेवा.\n• अनोळखी नंबरवरून आलेल्या .apk फाइल्स कधीही इन्स्टॉल करू नका.',
    },
  },
  {
    keywords: /\b(job|work|business|folder|ncs)\b|(नौकरी|नोकरी|व्यापार|व्यवसाय)/i,
    lessonId: 'vs-3-online-job-search-awareness',
    answer: {
      en: 'Work & Vocational tips:\n• Legitimate employers pay you — never pay a "registration or uniform fee" before getting hired.\n• Use official portals like ncs.gov.in.\n• For small businesses, take product photos in bright natural daylight and separate household expenses from business earnings.',
      hi: 'काम और व्यापार के सुझाव:\n• असली कंपनियां वेतन देती हैं — नौकरी के लिए कभी पहले फीस न भरें।\n• ncs.gov.in जैसे आधिकारिक पोर्टल का उपयोग करें।\n• छोटे व्यापार में सामान की फोटो दिन की रोशनी में लें और घर व व्यापार का हिसाब अलग रखें।',
      mr: 'काम आणि व्यवसायासाठी टिप्स:\n• खऱ्या कंपन्या पगार देतात — नोकरीपूर्वी कोणतेही शुल्क भरू नका.\n• ncs.gov.in सारख्या अधिकृत पोर्टलचा वापर करा.\n• छोट्या व्यवसायासाठी दिवसाच्या प्रकाशात स्वच्छ फोटो काढा आणि घरखर्च व व्यवसायाचा हिशोब वेगळा ठेवा.',
    },
  },
  {
    keywords: /\b(quiz|progress|certificate|offline)\b|(क्विज़|चाचणी|प्रगती|प्रोग्रेस|प्रमाणपत्र|ऑफ़लाइन)/i,
    route: '/progress',
    answer: {
      en: 'You can track your lessons, badges, and certificates on the Progress page. Download any lesson from the Learning Library to study offline, and complete all lessons + the category quiz (60%+) to download your PDF certificate!',
      hi: 'आप अपनी प्रगति, बैज और प्रमाणपत्र "प्रगति" (Progress) पेज पर देख सकते हैं। किसी भी पाठ को ऑफ़लाइन सहेजकर बिना इंटरनेट सुनें, और विषय के सभी पाठ + क्विज़ (60%+) पूरे करके अपना प्रमाणपत्र डाउनलोड करें!',
      mr: 'तुम्ही तुमची प्रगती, बॅजेस आणि प्रमाणपत्र "प्रगती" (Progress) पानावर पाहू शकता. कोणताही धडा ऑफलाइन जतन करा आणि सर्व धडे + चाचणी (६०%+) पूर्ण करून प्रमाणपत्र डाउनलोड करा!',
    },
  },
];

export function generateLocalTutorReply(params: {
  message: string;
  language: LanguageCode;
  lessonId?: string;
  lessons?: Lesson[];
}): LocalTutorResponse {
  const { message, language, lessonId, lessons = SEED_LESSONS } = params;
  const clean = message.trim();

  if (SENSITIVE_PATTERN.test(clean)) {
    return {
      reply: SENSITIVE_REFUSAL[language],
      safetyIntercepted: true,
    };
  }

  // 1. If a specific lesson is selected and user asks general "explain / summarize / help"
  const activeLesson = lessonId ? lessons.find((l) => l.lessonId === lessonId) : undefined;
  if (
    activeLesson &&
    /\b(this lesson|explain|summary|summarize|samjhao|समझाओ|समजावून|सारांश|धडा|पाठ)\b/i.test(clean)
  ) {
    const firstSection = activeLesson.sections[0];
    const takeaways = activeLesson.sections
      .map((s, idx) => `${idx + 1}. ${s.keyTakeaway[language]}`)
      .join('\n');
    return {
      reply: `${activeLesson.localizedTitles[language]}\n\n${
        firstSection ? firstSection.localizedBody[language] : activeLesson.localizedDescriptions[language]
      }\n\n${takeaways}`,
      suggestedLessonId: activeLesson.lessonId,
      safetyIntercepted: false,
    };
  }

  // 2. Match curated knowledge base topics
  for (const entry of KNOWLEDGE_BASE) {
    if (entry.keywords.test(clean)) {
      return {
        reply: entry.answer[language],
        suggestedLessonId: entry.lessonId,
        suggestedRoute: entry.route,
        safetyIntercepted: false,
      };
    }
  }

  // 3. Search across local lessons by title/description keywords
  const tokens = clean
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w.length >= 3);
  if (tokens.length > 0) {
    const matchedLesson = lessons.find((l) => {
      const hay = `${l.localizedTitles.en} ${l.localizedTitles.hi} ${l.localizedTitles.mr} ${l.localizedDescriptions[language]}`.toLowerCase();
      return tokens.some((tok) => hay.includes(tok));
    });
    if (matchedLesson) {
      const firstSec = matchedLesson.sections[0];
      return {
        reply: `${matchedLesson.localizedTitles[language]}\n\n${
          firstSec ? firstSec.localizedBody[language] : matchedLesson.localizedDescriptions[language]
        }\n\n${firstSec ? firstSec.keyTakeaway[language] : ''}`,
        suggestedLessonId: matchedLesson.lessonId,
        safetyIntercepted: false,
      };
    }
  }

  // 4. Helpful fallback listing available categories
  const catNames = SEED_CATEGORIES.map((c) => c.localizedTitles[language]).join(', ');
  const fallback: Record<LanguageCode, string> = {
    en: `I am your local SahAI Learning Assistant. I can explain topics from our courses (${catNames}), UPI safety, OTP scams, basic English greetings, or government portals like myScheme. Try asking "What is UPI?" or open a lesson below!`,
    hi: `मैं आपका स्थानीय SahAI शिक्षण सहायक हूँ। मैं हमारे विषयों (${catNames}), यूपीआई सुरक्षा, ओटीपी ठगी से बचाव, बुनियादी अंग्रेज़ी या सरकारी पोर्टल के बारे में सरल भाषा में समझा सकता हूँ। पूछें: "यूपीआई क्या है?"`,
    mr: `मी तुमचा स्थानिक SahAI शिक्षण सहाय्यक आहे. मी तुम्हाला आमच्या विषयांबद्दल (${catNames}), यूपीआय सुरक्षा, ओटीपी फसवणूक बचाव, मूलभूत इंग्रजी किंवा सरकारी पोर्टलविषयी सोप्या भाषेत समजावून सांगू शकतो. विचारा: "यूपीआय म्हणजे काय?"`,
  };

  return {
    reply: fallback[language],
    route: '/learn',
    suggestedRoute: '/learn',
    safetyIntercepted: false,
  } as LocalTutorResponse;
}
