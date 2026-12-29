import type { ActiveLocale } from './languages.ts';

export interface LocalizedContent {
  nav: {
    services: string;
    regulatory: string;
    industries: string;
    locations: string;
    knowledge: string;
    contact: string;
    languageLabel: string;
  };
  legalBanner: string;
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    openNote: string;
  };
  servicesHub: {
    title: string;
    subtitle: string;
    viewEnglishGuide: string;
    items: {
      title: string;
      legalTerm: string;
      desc: string;
      to: string;
    }[];
  };
  faqs: {
    title: string;
    subtitle: string;
    items: { q: string; a: string }[];
  };
  contactPage: {
    title: string;
    subtitle: string;
    whatsappLabel: string;
    callLabel: string;
    noLoginNote: string;
    formHeading: string;
    formSubheading: string;
  };
  seo: {
    homeTitle: string;
    homeDesc: string;
    servicesTitle: string;
    servicesDesc: string;
    contactTitle: string;
    contactDesc: string;
    faqsTitle: string;
    faqsDesc: string;
  };
}

export const LOCALIZED_CONTENT: Record<ActiveLocale, LocalizedContent> = {
  en: {
    nav: {
      services: 'Services',
      regulatory: 'CPCB & About',
      industries: 'Industries',
      locations: 'Locations',
      knowledge: 'Knowledge Centre',
      contact: 'Contact Us',
      languageLabel: 'Language',
    },
    legalBanner:
      'English is the authoritative language of this portal. Regional translations retain exact English legal terms for accuracy.',
    hero: {
      eyebrow: 'Powered by A2Z Waste Management Solutions · India-wide Environmental Portal',
      title: 'Environmental engineering and regulatory guidance for Indian industry.',
      subtitle:
        'Pollution Consultants combines an open public knowledge portal on Indian environmental regulations with practical technical consultancy.',
      primaryCta: 'Request Consultation',
      secondaryCta: 'Explore Knowledge Centre',
      openNote: 'Open public information · No login or subscription required',
    },
    servicesHub: {
      title: 'Environmental Consultancy Services',
      subtitle:
        'Core statutory, EPR, waste management, testing, and treatment engineering guidance across India.',
      viewEnglishGuide: 'Open detailed guide',
      items: [
        {
          title: 'Pollution Control Board Consents',
          legalTerm: 'CTE & CTO (Water Act, 1974 & Air Act, 1981)',
          desc: 'Documentation and filing guidance for Consent to Establish, Consent to Operate, renewals, and amendments under WBPCB and state SPCBs/PCCs.',
          to: '/pollution-control-services/cte-and-cto',
        },
        {
          title: 'Extended Producer Responsibility',
          legalTerm: 'EPR (Plastic, E-Waste, Battery, Waste Tyre, Used Oil)',
          desc: 'Registration readiness, target calculation, portal filing assistance, and annual return reconciliation via CPCB portals.',
          to: '/epr-services',
        },
        {
          title: 'Solid & Hazardous Waste Management',
          legalTerm: 'SWM Rules, 2016 & HOWM Rules, 2016',
          desc: 'Bulk Waste Generator segregation, composting, Form 1 authorisation, Form 10 manifests, and Form 4 annual returns.',
          to: '/swm-waste-management',
        },
        {
          title: 'Water, Air Testing & Treatment Engineering',
          legalTerm: 'ETP, STP, ZLD & NAAQS Monitoring',
          desc: 'Analytical parameter planning, stack and ambient air monitoring coordination, and wastewater treatment engineering advisory.',
          to: '/environmental-technical-services',
        },
      ],
    },
    faqs: {
      title: 'Frequently Asked Questions',
      subtitle: 'Concise answers preserving official Indian regulatory terminology.',
      items: [
        {
          q: 'Do I need an account or login to use PollutionConsultants.in?',
          a: 'No. All regulatory guides are publicly accessible and all 10 enquiry forms work without signup, login, or payment.',
        },
        {
          q: 'Who issues CTE and CTO consents in India?',
          a: 'Site-level Consent to Establish (CTE) and Consent to Operate (CTO) are issued by the respective State Pollution Control Board (SPCB, e.g., WBPCB in West Bengal) or Union Territory PCC—not CPCB.',
        },
        {
          q: 'Where are national EPR registrations filed?',
          a: 'Multi-state and national EPR registrations for covered streams (Plastic, E-Waste, Battery, Waste Tyre, Used Oil) are processed through CPCB centralised portals (epr.cpcb.gov.in).',
        },
        {
          q: 'Does Pollution Consultants guarantee government approvals?',
          a: 'No. We prepare technically accurate documentation and compliance guidance; final decisions rest solely with CPCB, MoEFCC, or the concerned SPCB/PCC.',
        },
      ],
    },
    contactPage: {
      title: 'Consultation & Technical Enquiry Desk',
      subtitle: 'Submit your compliance or engineering requirement without creating an account.',
      whatsappLabel: 'WhatsApp',
      callLabel: 'Click to call',
      noLoginNote: 'No login, signup, or customer account required.',
      formHeading: 'Send Your Requirement',
      formSubheading: 'Complete the form below or connect directly on WhatsApp or phone.',
    },
    seo: {
      homeTitle: 'Pollution Consultants – Environmental Portal & Consultancy India',
      homeDesc:
        'Public environmental information portal and pollution consultancy across India, powered by A2Z Waste Management Solutions.',
      servicesTitle: 'Environmental Consultancy Services India – Pollution Consultants',
      servicesDesc:
        'Explore SPCB/WBPCB CTE & CTO consents, EPR compliance, SWM, hazardous waste, monitoring, and ETP/STP engineering services.',
      contactTitle: 'Contact Us – Environmental Consultation | Pollution Consultants',
      contactDesc:
        'Submit a public consultation enquiry without login or connect on WhatsApp (+91 7439103014) for India-wide support.',
      faqsTitle: 'Environmental Compliance FAQs – Pollution Consultants India',
      faqsDesc:
        'Direct answers to common Indian environmental compliance questions on CTE, CTO, EPR, SWM, and monitoring.',
    },
  },
  bn: {
    nav: {
      services: 'পরিষেবা',
      regulatory: 'CPCB ও পরিচিতি',
      industries: 'শিল্পক্ষেত্র',
      locations: 'অবস্থান',
      knowledge: 'নলেজ সেন্টার',
      contact: 'যোগাযোগ করুন',
      languageLabel: 'ভাষা',
    },
    legalBanner:
      'সতর্কতা: এটি বাংলায় একটি সহায়ক ব্যাখ্যা। সরকারি আইনগত নির্ভুলতার জন্য মূল ইংরেজি পরিভাষা (যেমন CTE, CTO, EPR, Form V, WBPCB, CPCB) অপরিবর্তিত রাখা হয়েছে। চূড়ান্ত আইনি ব্যাখ্যার জন্য সর্বদা সংশ্লিষ্ট সরকারি বিজ্ঞপ্তি ও ইংরেজি পাঠ্য যাচাই করুন।',
    hero: {
      eyebrow: 'A2Z Waste Management Solutions দ্বারা পরিচালিত · সর্বভারতীয় পরিবেশ তথ্য পোর্টাল',
      title: 'ভারতীয় শিল্পের জন্য পরিবেশ প্রকৌশল ও নিয়ন্ত্রক নির্দেশিকা।',
      subtitle:
        'Pollution Consultants বিনামূল্যে সরকারি পরিবেশ বিধি সংক্রান্ত তথ্য এবং CTE/CTO, EPR, বর্জ্য ব্যবস্থাপনা, জল ও বায়ু পরীক্ষা এবং ETP/STP প্রকৌশল পরামর্শ প্রদান করে।',
      primaryCta: 'পরামর্শের অনুরোধ করুন',
      secondaryCta: 'ইংরেজি বিস্তারিত গাইড দেখুন',
      openNote: 'সর্বজনীন উন্মুক্ত তথ্য · কোনো লগইন বা সাবস্ক্রিপশন প্রয়োজন নেই',
    },
    servicesHub: {
      title: 'পরিবেশ পরামর্শ পরিষেবাসমূহ (বাংলা ও ইংরেজি পরিভাষা)',
      subtitle:
        'ভারতজুড়ে দূষণ নিয়ন্ত্রণ পর্ষদ অনুমোদন, EPR, কঠিন ও বিপজ্জনক বর্জ্য ব্যবস্থাপনা এবং প্রযুক্তিগত পরিষেবা।',
      viewEnglishGuide: 'বিস্তারিত ইংরেজি গাইড খুলুন',
      items: [
        {
          title: 'দূষণ নিয়ন্ত্রণ পর্ষদের সম্মতি (CTE ও CTO)',
          legalTerm: 'Consent to Establish (CTE) & Consent to Operate (CTO)',
          desc: 'WBPCB (Silpa Sathi) এবং অন্যান্য রাজ্যের SPCB/PCC-এর মাধ্যমে Water Act, 1974 ও Air Act, 1981 অনুযায়ী আবেদন, নবায়ন ও সংশোধন সহায়তা।',
          to: '/pollution-control-services/cte-and-cto',
        },
        {
          title: 'এক্সটেন্ডেড প্রোডিউসার রেসপনসিবিলিটি (EPR)',
          legalTerm: 'Plastic, E-Waste, Battery, Waste Tyre & Used Oil EPR',
          desc: 'CPCB কেন্দ্রীয় পোর্টালে (epr.cpcb.gov.in) নিবন্ধন প্রস্তুতি, টার্গেট হিসাব, নথিপত্র এবং বার্ষিক রিটার্ন সহায়তা।',
          to: '/epr-services',
        },
        {
          title: 'কঠিন ও বিপজ্জনক বর্জ্য ব্যবস্থাপনা',
          legalTerm: 'SWM Rules, 2016 & HOWM Rules, 2016',
          desc: 'Bulk Waste Generator পৃথকীকরণ, কম্পোস্টিং, Hazardous Waste Form 1 অনুমোদন, Form 10 ম্যানিফেস্ট ও Form 4 রিটার্ন সংক্রান্ত পরামর্শ।',
          to: '/swm-waste-management',
        },
        {
          title: 'জল, বায়ু পরীক্ষা ও ট্রিটমেন্ট প্ল্যান্ট (ETP/STP)',
          legalTerm: 'ETP, STP, ZLD & Ambient/Stack Monitoring',
          desc: 'জল ও বর্জ্যজল পরীক্ষা, স্ট্যাক ও অ্যাম্বিয়েন্ট এয়ার মনিটরিং সমন্বয় এবং ETP/STP/ZLD প্রকৌশল নকশা পর্যালোচনা।',
          to: '/environmental-technical-services',
        },
      ],
    },
    faqs: {
      title: 'সাধারণ প্রশ্নোত্তর (FAQs)',
      subtitle: 'মূল সরকারি আইনি পরিভাষা বজায় রেখে সংক্ষিপ্ত ব্যাখ্যা।',
      items: [
        {
          q: 'PollutionConsultants.in ব্যবহার করতে কি লগইন বা অ্যাকাউন্ট দরকার?',
          a: 'না। সমস্ত তথ্য সম্পূর্ণ উন্মুক্ত এবং সব অনুসন্ধান ফর্ম কোনো সাইনআপ, লগইন বা পেমেন্ট ছাড়াই কাজ করে।',
        },
        {
          q: 'পশ্চিমবঙ্গে CTE ও CTO কে ইস্যু করে?',
          a: 'পশ্চিমবঙ্গে সাইট-স্তরের Consent to Establish (CTE) এবং Consent to Operate (CTO) পশ্চিমবঙ্গ দূষণ নিয়ন্ত্রণ পর্ষদ (WBPCB) Silpa Sathi পোর্টালের মাধ্যমে ইস্যু করে — CPCB নয়।',
        },
        {
          q: 'জাতীয় EPR নিবন্ধন কোথায় করা হয়?',
          a: 'আওতাভুক্ত ধারাগুলোর (Plastic, E-Waste, Battery, Waste Tyre, Used Oil) জাতীয় EPR নিবন্ধন CPCB কেন্দ্রীয় পোর্টালে (epr.cpcb.gov.in) সম্পন্ন হয়।',
        },
        {
          q: 'আপনারা কি সরকারি অনুমোদনের গ্যারান্টি দেন?',
          a: 'না। আমরা কারিগরি ও নথিপত্র প্রস্তুতিতে সহায়তা করি; চূড়ান্ত অনুমোদনের সিদ্ধান্ত সম্পূর্ণভাবে সংশ্লিষ্ট সরকারি পর্ষদের (CPCB/WBPCB/SPCB)।',
        },
      ],
    },
    contactPage: {
      title: 'পরামর্শ ও কারিগরি অনুসন্ধান ডেস্ক',
      subtitle: 'কোনো অ্যাকাউন্ট ছাড়াই সরাসরি আপনার শিল্প বা পরিবেশগত প্রয়োজনীয়তা পাঠান।',
      whatsappLabel: 'হোয়াটসঅ্যাপ (WhatsApp)',
      callLabel: 'সরাসরি কল করুন',
      noLoginNote: 'কোনো লগইন বা সাইনআপ প্রয়োজন নেই।',
      formHeading: 'আপনার প্রয়োজনীয়তা লিখুন',
      formSubheading: 'নিচের ফর্ম পূরণ করুন অথবা WhatsApp / ফোনে সরাসরি যোগাযোগ করুন।',
    },
    seo: {
      homeTitle: 'Pollution Consultants বাংলা – পরিবেশ পরামর্শ ও তথ্য পোর্টাল ভারত',
      homeDesc:
        'A2Z Waste Management Solutions পরিচালিত Pollution Consultants-এর বাংলা তথ্য পোর্টাল: WBPCB CTE/CTO, EPR, SWM, ETP/STP ও জল-বায়ু পরীক্ষা সহায়তা।',
      servicesTitle: 'পরিবেশ পরামর্শ পরিষেবাসমূহ (বাংলা) – Pollution Consultants',
      servicesDesc:
        'WBPCB ও SPCB সম্মতি (CTE/CTO), EPR নিবন্ধন, বর্জ্য ব্যবস্থাপনা (SWM) ও ETP/STP প্রকৌশল পরিষেবার বাংলা সংক্ষিপ্ত বিবরণ।',
      contactTitle: 'যোগাযোগ করুন (বাংলা) – Pollution Consultants ভারত',
      contactDesc:
        'লগইন ছাড়াই বাংলা বা ইংরেজিতে পরিবেশ পরামর্শের অনুসন্ধান পাঠান অথবা WhatsApp (+91 7439103014) এ যোগাযোগ করুন।',
      faqsTitle: 'পরিবেশ বিধি সাধারণ প্রশ্নোত্তর (বাংলা) – Pollution Consultants',
      faqsDesc:
        'WBPCB CTE/CTO, CPCB EPR এবং বর্জ্য ব্যবস্থাপনা সংক্রান্ত সাধারণ প্রশ্নের সংক্ষিপ্ত বাংলা উত্তর।',
    },
  },
  hi: {
    nav: {
      services: 'सेवाएं',
      regulatory: 'CPCB और परिचय',
      industries: 'उद्योग',
      locations: 'स्थान',
      knowledge: 'नॉलेज सेंटर',
      contact: 'संपर्क करें',
      languageLabel: 'भाषा',
    },
    legalBanner:
      'सूचना: यह हिन्दी में सहायक व्याख्या है। कानूनी सटीकता के लिए मूल अंग्रेज़ी विधिक शब्दावली (जैसे CTE, CTO, EPR, Form V, CPCB, SPCB, WBPCB) यथावत रखी गई है। अंतिम विधिक पुष्टि हेतु हमेशा आधिकारिक सरकारी अधिसूचना देखें।',
    hero: {
      eyebrow: 'A2Z Waste Management Solutions द्वारा संचालित · अखिल भारतीय पर्यावरण सूचना पोर्टल',
      title: 'भारतीय उद्योगों के लिए पर्यावरण इंजीनियरिंग और विनियामक मार्गदर्शन।',
      subtitle:
        'Pollution Consultants भारतीय पर्यावरण नियमों पर निःशुल्क सार्वजनिक जानकारी और CTE/CTO, EPR, अपशिष्ट प्रबंधन, जल-वायु परीक्षण एवं ETP/STP परामर्श प्रदान करता है।',
      primaryCta: 'परामर्श का अनुरोध करें',
      secondaryCta: 'अंग्रेज़ी विस्तृत गाइड देखें',
      openNote: 'खुली सार्वजनिक जानकारी · किसी लॉगिन या सदस्यता की आवश्यकता नहीं',
    },
    servicesHub: {
      title: 'पर्यावरण परामर्श सेवाएं (हिन्दी एवं अंग्रेज़ी शब्दावली)',
      subtitle:
        'भारत भर में प्रदूषण नियंत्रण बोर्ड सहमति, EPR, ठोस एवं खतरनाक अपशिष्ट प्रबंधन और तकनीकी सेवाएं।',
      viewEnglishGuide: 'विस्तृत अंग्रेज़ी गाइड खोलें',
      items: [
        {
          title: 'प्रदूषण नियंत्रण बोर्ड सहमति (CTE और CTO)',
          legalTerm: 'Consent to Establish (CTE) & Consent to Operate (CTO)',
          desc: 'Water Act, 1974 और Air Act, 1981 के अंतर्गत संबंधित SPCB/WBPCB/PCC में नई सहमति, नवीनीकरण और संशोधन हेतु दस्तावेज़ सहायता।',
          to: '/pollution-control-services/cte-and-cto',
        },
        {
          title: 'एक्सटेंडेड प्रोड्यूसर रिस्पॉन्सिबिलिटी (EPR)',
          legalTerm: 'Plastic, E-Waste, Battery, Waste Tyre & Used Oil EPR',
          desc: 'CPCB केंद्रीय पोर्टल (epr.cpcb.gov.in) पर पंजीकरण तैयारी, लक्ष्य गणना, दस्तावेज़ संकलन और वार्षिक रिटर्न सहायता।',
          to: '/epr-services',
        },
        {
          title: 'ठोस और खतरनाक अपशिष्ट प्रबंधन',
          legalTerm: 'SWM Rules, 2016 & HOWM Rules, 2016',
          desc: 'Bulk Waste Generator पृथक्करण, कम्पोस्टिंग, Hazardous Waste Form 1 प्राधिकरण, Form 10 मैनिफ़ेस्ट और Form 4 रिपोर्टिंग मार्गदर्शन।',
          to: '/swm-waste-management',
        },
        {
          title: 'जल, वायु परीक्षण और ट्रीटमेंट इंजीनियरिंग',
          legalTerm: 'ETP, STP, ZLD & Ambient/Stack Monitoring',
          desc: 'जल एवं अपशिष्ट जल परीक्षण योजना, स्टैक और परिवेशी वायु निगरानी समन्वय तथा ETP/STP/ZLD इंजीनियरिंग सलाह।',
          to: '/environmental-technical-services',
        },
      ],
    },
    faqs: {
      title: 'अक्सर पूछे जाने वाले प्रश्न (FAQs)',
      subtitle: 'आधिकारिक भारतीय विधिक शब्दावली के साथ संक्षिप्त उत्तर।',
      items: [
        {
          q: 'क्या PollutionConsultants.in के उपयोग के लिए लॉगिन आवश्यक है?',
          a: 'नहीं। सभी गाइड सार्वजनिक रूप से उपलब्ध हैं और सभी पूछताछ फ़ॉर्म बिना साइनअप, लॉगिन या भुगतान के काम करते हैं।',
        },
        {
          q: 'भारत में CTE और CTO सहमति कौन जारी करता है?',
          a: 'स्थल-स्तरीय Consent to Establish (CTE) और Consent to Operate (CTO) संबंधित राज्य प्रदूषण नियंत्रण बोर्ड (SPCB / WBPCB) या केंद्रशासित प्रदेश PCC द्वारा जारी किए जाते हैं — CPCB द्वारा नहीं।',
        },
        {
          q: 'राष्ट्रीय EPR पंजीकरण कहाँ दाखिल होता है?',
          a: 'आच्छादित श्रेणियों (Plastic, E-Waste, Battery, Waste Tyre, Used Oil) का राष्ट्रीय EPR पंजीकरण CPCB के केंद्रीकृत पोर्टल (epr.cpcb.gov.in) पर किया जाता है।',
        },
        {
          q: 'क्या आप सरकारी स्वीकृति की गारंटी देते हैं?',
          a: 'नहीं। हम सटीक तकनीकी दस्तावेज़ और अनुपालन तैयारी में सहयोग करते हैं; अंतिम स्वीकृति का निर्णय केवल CPCB, MoEFCC या संबंधित SPCB/PCC का होता है।',
        },
      ],
    },
    contactPage: {
      title: 'परामर्श एवं तकनीकी पूछताछ डेस्क',
      subtitle: 'बिना खाता बनाए सीधे अपनी अनुपालन या इंजीनियरिंग आवश्यकता भेजें।',
      whatsappLabel: 'व्हाट्सएप (WhatsApp)',
      callLabel: 'सीधे कॉल करें',
      noLoginNote: 'कोई लॉगिन, साइनअप या सदस्यता आवश्यक नहीं है।',
      formHeading: 'अपनी आवश्यकता भेजें',
      formSubheading: 'नीचे दिया गया फ़ॉर्म भरें या सीधे WhatsApp / फ़ोन से संपर्क करें।',
    },
    seo: {
      homeTitle: 'Pollution Consultants हिन्दी – पर्यावरण परामर्श व सूचना पोर्टल भारत',
      homeDesc:
        'A2Z Waste Management Solutions द्वारा संचालित Pollution Consultants का हिन्दी पोर्टल: CTE/CTO, EPR, SWM, ETP/STP और जल-वायु परीक्षण मार्गदर्शन।',
      servicesTitle: 'पर्यावरण परामर्श सेवाएं (हिन्दी) – Pollution Consultants',
      servicesDesc:
        'SPCB/WBPCB सहमति (CTE/CTO), CPCB EPR पंजीकरण, ठोस अपशिष्ट प्रबंधन (SWM) और ETP/STP इंजीनियरिंग का हिन्दी परिचय।',
      contactTitle: 'संपर्क करें (हिन्दी) – Pollution Consultants भारत',
      contactDesc:
        'बिना लॉगिन हिन्दी या अंग्रेज़ी में पर्यावरण परामर्श पूछताछ भेजें या WhatsApp (+91 7439103014) पर जुड़ें।',
      faqsTitle: 'पर्यावरण अनुपालन सामान्य प्रश्न (हिन्दी) – Pollution Consultants',
      faqsDesc:
        'CTE, CTO, EPR, SWM और पर्यावरण निगरानी से जुड़े मुख्य प्रश्नों के संक्षिप्त हिन्दी उत्तर।',
    },
  },
};
