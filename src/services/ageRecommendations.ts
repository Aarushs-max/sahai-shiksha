import type { AgeGroup, LanguageCode, Lesson, LocalizedText } from '@shared/types';

export interface AgeGroupOption {
  id: AgeGroup;
  ageRange: string;
  label: LocalizedText;
  description: LocalizedText;
  recommendedLessonIds: string[];
  reasonByLesson: Record<string, LocalizedText>;
}

export const AGE_GROUP_OPTIONS: AgeGroupOption[] = [
  {
    id: 'youth',
    ageRange: 'Under 18',
    label: {
      en: 'Student / Young Learner',
      hi: 'विद्यार्थी / युवा शिक्षार्थी',
      mr: 'विद्यार्थी / तरुण शिकाऊ',
    },
    description: {
      en: 'Build strong English, safe internet search, and computer fundamentals.',
      hi: 'मज़बूत अंग्रेज़ी, सुरक्षित इंटरनेट खोज और कंप्यूटर की बुनियाद सीखें।',
      mr: 'मजबूत इंग्रजी, सुरक्षित इंटरनेट शोध आणि संगणकाची मूलभूत माहिती शिका.',
    },
    recommendedLessonIds: [
      'en-1-alphabet-and-pronunciation',
      'dl-2-internet-and-google-search',
      'sb-3-settings-and-suspicious-links',
      'vs-1-basic-computer-and-communication',
    ],
    reasonByLesson: {
      'en-1-alphabet-and-pronunciation': {
        en: 'Great foundation for school & spoken confidence',
        hi: 'स्कूल और बोलने के आत्मविश्वास के लिए बेहतरीन शुरुआत',
        mr: 'शाळा आणि संभाषणाच्या आत्मविश्वासासाठी उत्तम सुरुवात',
      },
      'dl-2-internet-and-google-search': {
        en: 'Search school topics safely by voice',
        hi: 'बोलकर पढ़ाई की सही जानकारी खोजना सीखें',
        mr: 'बोलून अभ्यासाची योग्य माहिती सुरक्षितपणे शोधा',
      },
      'sb-3-settings-and-suspicious-links': {
        en: 'Stay safe from fake links and unsafe apps',
        hi: 'नकली लिंक और खतरनाक ऐप से सुरक्षित रहें',
        mr: 'बनावट लिंक आणि असुरक्षित अॅप्सपासून वाचा',
      },
      'vs-1-basic-computer-and-communication': {
        en: 'Organize study files and speak clearly',
        hi: 'फाइलें संभालना और स्पष्ट संवाद सीखें',
        mr: 'फाइल्स व्यवस्थित ठेवणे आणि स्पष्ट संवाद शिका',
      },
    },
  },
  {
    id: 'young_adult',
    ageRange: '18 – 30',
    label: {
      en: 'Young Adult / Career Starter',
      hi: 'युवा / रोज़गार की तैयारी',
      mr: 'तरुण / करिअर सुरुवात',
    },
    description: {
      en: 'Focus on job-search safety, English conversations, UPI, and digital skills.',
      hi: 'सुरक्षित नौकरी खोज, अंग्रेज़ी बातचीत, यूपीआई और डिजिटल कौशल सीखें।',
      mr: 'सुरक्षित नोकरी शोध, इंग्रजी संभाषण, यूपीआय आणि डिजिटल कौशल्ये शिका.',
    },
    recommendedLessonIds: [
      'vs-3-online-job-search-awareness',
      'en-3-simple-sentences-conversations',
      'sp-1-introduction-to-upi',
      'dl-3-email-and-online-safety',
    ],
    reasonByLesson: {
      'vs-3-online-job-search-awareness': {
        en: 'Find genuine jobs and avoid interview fee scams',
        hi: 'असली नौकरी पहचानें और इंटरव्यू फीस ठगी से बचें',
        mr: 'खऱ्या नोकऱ्या ओळखा आणि मुलाखत फी फसवणूक टाळा',
      },
      'en-3-simple-sentences-conversations': {
        en: 'Essential sentences for interviews and workplaces',
        hi: 'इंटरव्यू और काम की जगह के लिए ज़रूरी वाक्य',
        mr: 'मुलाखत आणि कामाच्या ठिकाणासाठी उपयुक्त वाक्ये',
      },
      'sp-1-introduction-to-upi': {
        en: 'Send and receive money safely every day',
        hi: 'रोज़मर्रा में सुरक्षित यूपीआई लेनदेन करें',
        mr: 'दररोज सुरक्षित यूपीआय व्यवहार करा',
      },
      'dl-3-email-and-online-safety': {
        en: 'Create an email ID for job applications',
        hi: 'नौकरी के आवेदन के लिए ईमेल और पासवर्ड सुरक्षा',
        mr: 'नोकरीच्या अर्जासाठी ईमेल आणि पासवर्ड सुरक्षा',
      },
    },
  },
  {
    id: 'adult',
    ageRange: '31 – 55',
    label: {
      en: 'Working Adult / Homemaker',
      hi: 'कामकाजी वयस्क / गृहिणी',
      mr: 'कामातील प्रौढ / गृहिणी',
    },
    description: {
      en: 'Practical UPI payments, small digital business, WhatsApp, and citizen schemes.',
      hi: 'सुरक्षित यूपीआई भुगतान, छोटा डिजिटल व्यापार, व्हाट्सएप और सरकारी योजनाएं।',
      mr: 'सुरक्षित यूपीआय पेमेंट, छोटा डिजिटल व्यवसाय, व्हॉट्सअॅप आणि सरकारी योजना.',
    },
    recommendedLessonIds: [
      'sp-2-qr-codes-and-safe-payment',
      'vs-2-digital-business-basics',
      'gs-2-official-scheme-eligibility',
      'sp-3-scams-and-otp-safety',
    ],
    reasonByLesson: {
      'sp-2-qr-codes-and-safe-payment': {
        en: 'Pay confidently at shops and verify names',
        hi: 'दुकानों पर सुरक्षित क्यूआर भुगतान करें',
        mr: 'दुकानात सुरक्षित क्यूआर पेमेंट करा',
      },
      'vs-2-digital-business-basics': {
        en: 'Grow home or local shop sales on WhatsApp',
        hi: 'व्हाट्सएप से घर या दुकान का काम बढ़ाएं',
        mr: 'व्हॉट्सअॅपद्वारे घरगुती किंवा दुकान व्यवसाय वाढवा',
      },
      'gs-2-official-scheme-eligibility': {
        en: 'Check family scheme eligibility on myScheme',
        hi: 'myScheme पर परिवार की पात्रता जांचें',
        mr: 'myScheme वर कुटुंबाची पात्रता तपासा',
      },
      'sp-3-scams-and-otp-safety': {
        en: 'Protect family savings from OTP fraud calls',
        hi: 'ओटीपी ठगी कॉल से परिवार की बचत सुरक्षित रखें',
        mr: 'ओटीपी फसवणुकीपासून कुटुंबाची बचत वाचवा',
      },
    },
  },
  {
    id: 'senior',
    ageRange: '56+',
    label: {
      en: 'Senior Citizen / Elder',
      hi: 'वरिष्ठ नागरिक',
      mr: 'ज्येष्ठ नागरिक',
    },
    description: {
      en: 'Calm, voice-guided phone basics, scam/OTP protection, and pension services.',
      hi: 'आसान फोन उपयोग, ओटीपी व ठगी से सुरक्षा और पेंशन-सरकारी सेवाएं।',
      mr: 'सोपा फोन वापर, ओटीपी व फसवणूक संरक्षण आणि पेन्शन-सरकारी सेवा.',
    },
    recommendedLessonIds: [
      'dl-1-understanding-smartphones',
      'sp-3-scams-and-otp-safety',
      'sb-1-calls-and-messages',
      'gs-1-understanding-gov-services',
    ],
    reasonByLesson: {
      'dl-1-understanding-smartphones': {
        en: 'Gentle guide to volume, tapping, and safe charging',
        hi: 'आवाज़ बढ़ाने, टैप करने और सुरक्षित चार्जिंग की आसान सीख',
        mr: 'आवाज वाढवणे, टॅप करणे आणि सुरक्षित चार्जिंगचे धडे',
      },
      'sp-3-scams-and-otp-safety': {
        en: 'Spot fake KYC & pension calls immediately',
        hi: 'नकली केवाईसी और पेंशन कॉल को तुरंत पहचानें',
        mr: 'बनावट केवायसी आणि पेन्शन कॉल लगेच ओळखा',
      },
      'sb-1-calls-and-messages': {
        en: 'Save family numbers and use Speaker comfortably',
        hi: 'परिवार के नंबर सेव करें और स्पीकर से साफ सुनें',
        mr: 'कुटुंबाचे नंबर सेव्ह करा आणि स्पीकरवरून स्पष्ट ऐका',
      },
      'gs-1-understanding-gov-services': {
        en: 'Understand senior welfare & CSC support',
        hi: 'वरिष्ठ नागरिक सेवाओं और CSC केंद्रों की जानकारी',
        mr: 'ज्येष्ठ नागरिक सेवा आणि CSC केंद्रांची माहिती',
      },
    },
  },
];

export function inferAgeGroupFromNumber(age: number): AgeGroup {
  if (age < 18) return 'youth';
  if (age <= 30) return 'young_adult';
  if (age <= 55) return 'adult';
  return 'senior';
}

export function getAgeRecommendations(
  ageGroup: AgeGroup | undefined,
  lessons: Lesson[],
  language: LanguageCode
): Array<{ lesson: Lesson; reason: string }> {
  const group = AGE_GROUP_OPTIONS.find((g) => g.id === (ageGroup || 'adult')) || AGE_GROUP_OPTIONS[2];
  const results: Array<{ lesson: Lesson; reason: string }> = [];

  for (const id of group.recommendedLessonIds) {
    const lesson = lessons.find((l) => l.lessonId === id);
    if (lesson) {
      results.push({
        lesson,
        reason: group.reasonByLesson[id]?.[language] || lesson.localizedDescriptions[language],
      });
    }
  }
  return results;
}
