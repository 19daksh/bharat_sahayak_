import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'hi';

export interface Translations {
  // Brand & Global
  appName: string;
  tagline: string;
  journeyDiscover: string;
  journeyVerify: string;
  journeyPrepare: string;
  journeyApply: string;
  journeyTrack: string;
  primaryCta: string;
  secondaryCta: string;
  loading: string;
  save: string;
  cancel: string;
  delete: string;
  edit: string;
  status: string;
  date: string;
  actions: string;
  allSchemes: string;
  category: string;
  verifiedSourceNotice: string;
  disclaimerGovernment: string;

  // Nav
  navHome: string;
  navSchemes: string;
  navDashboard: string;
  navProfile: string;
  navDocuments: string;
  navActionPlan: string;
  navApplications: string;
  navAssistant: string;
  navLogin: string;
  navSignup: string;
  navLogout: string;

  // Home
  heroTitle: string;
  heroSubtitle: string;
  quickCheckTitle: string;
  quickCheckSubtitle: string;
  featuredSchemes: string;
  viewAllSchemes: string;

  // Profile
  profileTitle: string;
  profileSubtitle: string;
  fullName: string;
  age: string;
  gender: string;
  state: string;
  district: string;
  area: string;
  occupation: string;
  annualIncome: string;
  education: string;
  casteCategory: string;
  landOwnership: string;
  hasBplCard: string;
  hasGirlChild: string;
  isStreetVendor: string;
  saveProfileSuccess: string;
  profileCompletion: string;

  // Eligibility
  eligibilityStatusEligible: string;
  eligibilityStatusPotentially: string;
  eligibilityStatusNotEligible: string;
  scoreMatch: string;
  criteriaBreakdown: string;
  missingFieldsWarning: string;
  updateProfileToConfirm: string;

  // Documents
  documentsTitle: string;
  documentsSubtitle: string;
  documentReady: string;
  documentMissing: string;
  markAsReady: string;
  markAsMissing: string;
  documentReadinessDisclaimer: string;
  totalRequired: string;
  readyCount: string;
  missingCount: string;
  howToProcure: string;

  // Action Plan
  actionPlanTitle: string;
  actionPlanSubtitle: string;
  step: string;
  nextRecommendedStep: string;
  planProgress: string;
  openPortalBtn: string;
  markStepComplete: string;

  // Applications
  applicationsTitle: string;
  applicationsSubtitle: string;
  addApplication: string;
  referenceNumber: string;
  appliedDate: string;
  officialPortal: string;
  notes: string;
  noApplicationsYet: string;
  statusDraft: string;
  statusSubmitted: string;
  statusUnderReview: string;
  statusApproved: string;
  statusRejected: string;
  statusDisbursed: string;
  confirmDeleteApp: string;

  // AI Assistant
  assistantTitle: string;
  assistantSubtitle: string;
  assistantPlaceholder: string;
  send: string;
  safetyNotice: string;
  askAboutEligibility: string;
  askAboutDocs: string;
  askAboutNextStep: string;
  askAboutTracker: string;

  // Notifications
  notificationsTitle: string;
  notificationsSubtitle: string;
  notificationsEmpty: string;
  notificationsEmptyDesc: string;
  markAllAsRead: string;
  markAsRead: string;
  demoNoticeTag: string;
  notificationsUnreadCount: string;
  notificationsAll: string;
  notificationsUnread: string;
  notificationsDisclaimer: string;

  // Auth & Mobile OTP
  authSignIn: string;
  authSignUp: string;
  authMobileOtp: string;
  authEmailPassword: string;
  authMobileNumber: string;
  authMobilePlaceholder: string;
  authSendOtp: string;
  authEnterOtp: string;
  authVerifyOtp: string;
  authResendOtp: string;
  authResendIn: string;
  authChangePhone: string;
  authOtpDispatched: string;

  // Footer & Static
  aboutUs: string;
  privacyPolicy: string;
  termsOfService: string;
  officialPortalsReference: string;
}

const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    appName: 'Bharat Sahayak',
    tagline: 'Don’t just find a scheme. Know what to do next.',
    journeyDiscover: 'DISCOVER',
    journeyVerify: 'VERIFY',
    journeyPrepare: 'PREPARE',
    journeyApply: 'APPLY',
    journeyTrack: 'TRACK',
    primaryCta: 'Check My Eligibility',
    secondaryCta: 'Explore Schemes',
    loading: 'Loading...',
    save: 'Save Changes',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    status: 'Status',
    date: 'Date',
    actions: 'Actions',
    allSchemes: 'All Government Schemes',
    category: 'Category',
    verifiedSourceNotice: 'Data verified against official portals: myScheme, India.gov.in, and Ministry portals.',
    disclaimerGovernment: 'Bharat Sahayak is an independent civic-tech platform. We do not represent any government agency or make legal determinations.',

    navHome: 'Home',
    navSchemes: 'Schemes',
    navDashboard: 'Dashboard',
    navProfile: 'Citizen Profile',
    navDocuments: 'Documents',
    navActionPlan: 'Action Plan',
    navApplications: 'Tracker',
    navAssistant: 'AI Sahayak',
    navLogin: 'Login',
    navSignup: 'Sign Up',
    navLogout: 'Log Out',

    heroTitle: 'From Eligibility to Actual Benefits',
    heroSubtitle: 'A civic-action platform that checks your deterministic eligibility across Indian government schemes, organizes required documents, generates actionable plans, and tracks your benefit journey.',
    quickCheckTitle: 'Instant Eligibility Checker',
    quickCheckSubtitle: 'Match your background against verified central and state schemes without bureaucratic confusion.',
    featuredSchemes: 'Key National Welfare Schemes',
    viewAllSchemes: 'View All Schemes',

    profileTitle: 'Citizen Profile',
    profileSubtitle: 'Your verified socio-economic parameters used for deterministic scheme eligibility matching.',
    fullName: 'Full Name',
    age: 'Age (Years)',
    gender: 'Gender',
    state: 'State / Union Territory',
    district: 'District',
    area: 'Area (Rural / Urban)',
    occupation: 'Primary Occupation',
    annualIncome: 'Annual Household Income (₹)',
    education: 'Highest Education Level',
    casteCategory: 'Social Category',
    landOwnership: 'Agricultural Land (Acres)',
    hasBplCard: 'Has BPL / NFSA Ration Card',
    hasGirlChild: 'Has Girl Child (< 10 years)',
    isStreetVendor: 'Engaged in Street Vending',
    saveProfileSuccess: 'Profile parameters updated successfully.',
    profileCompletion: 'Profile Completeness',

    eligibilityStatusEligible: 'Eligible',
    eligibilityStatusPotentially: 'Potentially Eligible',
    eligibilityStatusNotEligible: 'Not Eligible',
    scoreMatch: 'Match Confidence',
    criteriaBreakdown: 'Eligibility Rule Breakdown',
    missingFieldsWarning: 'Some profile information is incomplete. Complete your profile to get a definitive verdict.',
    updateProfileToConfirm: 'Update Profile to Verify',

    documentsTitle: 'Document Readiness Center',
    documentsSubtitle: 'Self-certify your paperwork readiness before applying to save time at CSCs and government portals.',
    documentReady: 'Ready',
    documentMissing: 'Missing',
    markAsReady: 'Mark Ready',
    markAsMissing: 'Mark Missing',
    documentReadinessDisclaimer: 'Notice: "Ready" signifies citizen self-preparation. It does not constitute official biometric or government authenticity verification.',
    totalRequired: 'Total Required',
    readyCount: 'Ready to Submit',
    missingCount: 'Action Needed',
    howToProcure: 'How to Procure',

    actionPlanTitle: 'Personalized Scheme Action Plan',
    actionPlanSubtitle: 'A clear, structured 5-step roadmap taking you from eligibility verification to final benefit disbursement.',
    step: 'Step',
    nextRecommendedStep: 'Next Recommended Action',
    planProgress: 'Action Plan Progress',
    openPortalBtn: 'Open Official Portal',
    markStepComplete: 'Mark as Completed',

    applicationsTitle: 'Application Lifecycle Tracker',
    applicationsSubtitle: 'Track your government applications, acknowledgment numbers, and status updates in one secure dashboard.',
    addApplication: 'Record New Application',
    referenceNumber: 'Application Reference / ACK Number',
    appliedDate: 'Submission Date',
    officialPortal: 'Official Submission Portal',
    notes: 'Citizen Notes & Next Follow-up',
    noApplicationsYet: 'No applications recorded yet. When you submit an application on an official government portal, record it here to track its lifecycle.',
    statusDraft: 'Draft Prepared',
    statusSubmitted: 'Submitted to Portal',
    statusUnderReview: 'Under Verification',
    statusApproved: 'Sanctioned / Approved',
    statusRejected: 'Rejected / Disqualified',
    statusDisbursed: 'Benefit Disbursed',
    confirmDeleteApp: 'Are you sure you want to remove this application record?',

    assistantTitle: 'Bharat Sahayak AI Guidance',
    assistantSubtitle: 'Context-aware civic intelligence answering questions based on your profile, eligibility results, document readiness, and action plans.',
    assistantPlaceholder: 'Ask in English or हिंदी (e.g. Am I eligible for PM-KISAN? What documents am I missing?)...',
    send: 'Send',
    safetyNotice: 'Strict civic safety rule: The AI provides helpful navigation and explains verified rules, but never makes final legal eligibility determinations or overrides deterministic evaluations.',
    askAboutEligibility: 'Am I eligible for PM-KISAN?',
    askAboutDocs: 'What documents am I missing for Ayushman Bharat?',
    askAboutNextStep: 'What is my next recommended action?',
    askAboutTracker: 'What is my current application status?',

    // Notifications
    notificationsTitle: 'Notifications & Alerts',
    notificationsSubtitle: 'Platform alerts and action reminders',
    notificationsEmpty: 'No notifications',
    notificationsEmptyDesc: 'Your scheme updates, document preparation alerts, and application status reminders will appear here.',
    markAllAsRead: 'Mark all as read',
    markAsRead: 'Mark as read',
    demoNoticeTag: 'Demo Notice',
    notificationsUnreadCount: 'unread',
    notificationsAll: 'All',
    notificationsUnread: 'Unread',
    notificationsDisclaimer: 'Notice: Bharat Sahayak provides citizen self-service alerts and demo workflows. Official government communications are received directly via authorized SMS/portals.',

    // Auth & Mobile OTP
    authSignIn: 'Sign In',
    authSignUp: 'Create Account',
    authMobileOtp: 'Mobile OTP',
    authEmailPassword: 'Email / Password',
    authMobileNumber: 'Mobile Number',
    authMobilePlaceholder: 'Enter 10-digit mobile number',
    authSendOtp: 'Send OTP via SMS',
    authEnterOtp: 'Enter 6-Digit OTP',
    authVerifyOtp: 'Verify OTP & Continue',
    authResendOtp: 'Resend OTP',
    authResendIn: 'Resend available in',
    authChangePhone: 'Change Number',
    authOtpDispatched: 'OTP dispatched via SMS',

    aboutUs: 'About Bharat Sahayak',
    privacyPolicy: 'Privacy Policy',
    termsOfService: 'Terms of Service',
    officialPortalsReference: 'Official Portals Directory'
  },
  hi: {
    appName: 'भारत सहायक',
    tagline: 'सिर्फ योजना न खोजें। जानें आगे क्या करना है।',
    journeyDiscover: 'खोजें',
    journeyVerify: 'सत्यापित करें',
    journeyPrepare: 'तैयारी करें',
    journeyApply: 'आवेदन करें',
    journeyTrack: 'ट्रैक करें',
    primaryCta: 'मेरी पात्रता जांचें',
    secondaryCta: 'योजनाएं देखें',
    loading: 'लोड हो रहा है...',
    save: 'बदलाव सहेजें',
    cancel: 'रद्द करें',
    delete: 'हटाएं',
    edit: 'संपादित करें',
    status: 'स्थिति',
    date: 'तारीख',
    actions: 'कार्रवाई',
    allSchemes: 'सभी सरकारी योजनाएं',
    category: 'श्रेणी',
    verifiedSourceNotice: 'myScheme, India.gov.in एवं आधिकारिक मंत्रालय पोर्टलों से सत्यापित जानकारी।',
    disclaimerGovernment: 'भारत सहायक एक स्वतंत्र नागरिक-प्रौद्योगिकी मंच है। हम किसी सरकारी एजेंसी का प्रतिनिधित्व नहीं करते हैं।',

    navHome: 'होम',
    navSchemes: 'योजनाएं',
    navDashboard: 'डैशबोर्ड',
    navProfile: 'नागरिक प्रोफ़ाइल',
    navDocuments: 'दस्तावेज',
    navActionPlan: 'कार्य योजना',
    navApplications: 'ट्रैकर',
    navAssistant: 'एआई सहायक',
    navLogin: 'लॉगिन',
    navSignup: 'पंजीकरण',
    navLogout: 'लॉग आउट',

    heroTitle: 'पात्रता से वास्तविक लाभ तक का सफर',
    heroSubtitle: 'एक नागरिक-कार्रवाई मंच जो भारतीय सरकारी योजनाओं में आपकी पात्रता की सटीक जांच करता है, आवश्यक दस्तावेज व्यवस्थित करता है, चरणबद्ध कार्य योजना बनाता है और आपके लाभ को ट्रैक करता है।',
    quickCheckTitle: 'त्वरित पात्रता चेकर',
    quickCheckSubtitle: 'बिना किसी परेशानी के केंद्र और राज्य सरकार की प्रमाणित योजनाओं के साथ अपनी पृष्ठभूमि का मिलान करें।',
    featuredSchemes: 'प्रमुख राष्ट्रीय कल्याणकारी योजनाएं',
    viewAllSchemes: 'सभी योजनाएं देखें',

    profileTitle: 'नागरिक प्रोफ़ाइल',
    profileSubtitle: 'आपके सामाजिक-आर्थिक मापदंड जिनका उपयोग योजना पात्रता के सटीक मिलान के लिए किया जाता है।',
    fullName: 'पूरा नाम',
    age: 'आयु (वर्ष)',
    gender: 'लिंग',
    state: 'राज्य / केंद्र शासित प्रदेश',
    district: 'जिला',
    area: 'क्षेत्र (ग्रामीण / शहरी)',
    occupation: 'मुख्य व्यवसाय',
    annualIncome: 'वार्षिक पारिवारिक आय (₹)',
    education: 'उच्चतम शैक्षणिक योग्यता',
    casteCategory: 'सामाजिक श्रेणी',
    landOwnership: 'कृषि भूमि (एकड़)',
    hasBplCard: 'बीपीएल / एनएफएसए राशन कार्ड धारक',
    hasGirlChild: 'परिवार में बालिका (< 10 वर्ष)',
    isStreetVendor: 'रेहड़ी-पटरी / स्ट्रीट वेंडर',
    saveProfileSuccess: 'प्रोफ़ाइल विवरण सफलतापूर्वक सहेजा गया।',
    profileCompletion: 'प्रोफ़ाइल पूर्णता',

    eligibilityStatusEligible: 'पात्र (Eligible)',
    eligibilityStatusPotentially: 'संभावित पात्र (Potentially Eligible)',
    eligibilityStatusNotEligible: 'अपात्र (Not Eligible)',
    scoreMatch: 'मिलान प्रतिशत',
    criteriaBreakdown: 'पात्रता नियम विश्लेषण',
    missingFieldsWarning: 'कुछ प्रोफ़ाइल जानकारी अधूरी है। निश्चित परिणाम के लिए अपनी प्रोफ़ाइल पूरी करें।',
    updateProfileToConfirm: 'सत्यापन के लिए प्रोफ़ाइल अपडेट करें',

    documentsTitle: 'दस्तावेज तैयारी केंद्र',
    documentsSubtitle: 'सरकारी पोर्टल या सीएससी पर जाने से पहले अपने दस्तावेजों की तैयारी की स्व-पुष्टि करें।',
    documentReady: 'तैयार है',
    documentMissing: 'बाकी है',
    markAsReady: 'तैयार चिह्नित करें',
    markAsMissing: 'बाकी चिह्नित करें',
    documentReadinessDisclaimer: 'सूचना: "तैयार" नागरिक द्वारा की गई स्व-तैयारी को दर्शाता है। यह सरकारी सत्यापन का विकल्प नहीं है।',
    totalRequired: 'कुल आवश्यक',
    readyCount: 'जमा करने हेतु तैयार',
    missingCount: 'बाकी दस्तावेज',
    howToProcure: 'प्राप्त कैसे करें',

    actionPlanTitle: 'व्यक्तिगत योजना कार्य योजना',
    actionPlanSubtitle: 'पात्रता सत्यापन से लेकर अंतिम लाभ हस्तांतरण तक का 5-चरणीय स्पष्ट रोडमैप।',
    step: 'चरण',
    nextRecommendedStep: 'अगला अनुशंसित कदम',
    planProgress: 'कार्य योजना प्रगति',
    openPortalBtn: 'आधिकारिक पोर्टल खोलें',
    markStepComplete: 'पूर्ण चिह्नित करें',

    applicationsTitle: 'आवेदन जीवनचक्र ट्रैकर',
    applicationsSubtitle: 'अपने सभी सरकारी आवेदनों, पावती संख्याओं और प्रगति को एक सुरक्षित स्थान पर ट्रैक करें।',
    addApplication: 'नया आवेदन दर्ज करें',
    referenceNumber: 'आवेदन संदर्भ / पावती संख्या',
    appliedDate: 'आवेदन की तारीख',
    officialPortal: 'आधिकारिक आवेदन पोर्टल',
    notes: 'नागरिक नोट्स और आगामी फॉलो-अप',
    noApplicationsYet: 'अभी तक कोई आवेदन दर्ज नहीं है। जब आप किसी सरकारी पोर्टल पर आवेदन करें, तो उसे यहां दर्ज करें।',
    statusDraft: 'प्रारूप तैयार',
    statusSubmitted: 'पोर्टल पर जमा',
    statusUnderReview: 'सत्यापन प्रगति पर',
    statusApproved: 'स्वीकृत / अनुमोदित',
    statusRejected: 'अस्वीकृत',
    statusDisbursed: 'लाभ जारी / प्राप्त',
    confirmDeleteApp: 'क्या आप वाकई इस आवेदन रिकॉर्ड को हटाना चाहते हैं?',

    assistantTitle: 'भारत सहायक एआई मार्गदर्शन',
    assistantSubtitle: 'आपकी प्रोफ़ाइल, पात्रता परिणामों, दस्तावेजों और कार्य योजनाओं के आधार पर त्वरित समाधान देने वाला नागरिक सहायक।',
    assistantPlaceholder: 'हिंदी या अंग्रेजी में पूछें (उदा. क्या मैं पीएम-किसान के लिए पात्र हूँ? कौन से दस्तावेज बाकी हैं?)...',
    send: 'भेजें',
    safetyNotice: 'नागरिक सुरक्षा नियम: एआई सहायक केवल नियम समझाता है और मार्गदर्शन करता है, यह कोई अंतिम सरकारी या कानूनी निर्णय नहीं लेता है।',
    askAboutEligibility: 'क्या मैं पीएम-किसान के लिए पात्र हूँ?',
    askAboutDocs: 'आयुष्मान भारत के लिए मेरे कौन से दस्तावेज बाकी हैं?',
    askAboutNextStep: 'मेरा अगला अनुशंसित कदम क्या है?',
    askAboutTracker: 'मेरे आवेदन की वर्तमान स्थिति क्या है?',

    // Notifications
    notificationsTitle: 'सूचनाएं एवं अलर्ट',
    notificationsSubtitle: 'मंच अपडेट और कार्य अनुस्मारक',
    notificationsEmpty: 'कोई सूचना नहीं है',
    notificationsEmptyDesc: 'आपकी पात्रता अपडेट, दस्तावेज चेकलिस्ट अलर्ट और आवेदन स्थिति के अनुस्मारक यहां दिखाई देंगे।',
    markAllAsRead: 'सभी को पढ़ा हुआ चिह्नित करें',
    markAsRead: 'पढ़ा हुआ चिह्नित करें',
    demoNoticeTag: 'डेमो सूचना',
    notificationsUnreadCount: 'अपठित',
    notificationsAll: 'सभी',
    notificationsUnread: 'अपठित',
    notificationsDisclaimer: 'सूचना: भारत सहायक नागरिक स्वयं-सेवा अलर्ट और डेमो वर्कफ़्लो प्रदान करता है। आधिकारिक सरकारी सूचनाएं अधिकृत एसएमएस/पोर्टल के माध्यम से प्राप्त होती हैं।',

    // Auth & Mobile OTP
    authSignIn: 'लॉगिन करें',
    authSignUp: 'खाता बनाएं',
    authMobileOtp: 'मोबाइल ओटीपी',
    authEmailPassword: 'ईमेल व पासवर्ड',
    authMobileNumber: 'मोबाइल नंबर',
    authMobilePlaceholder: '10 अंकों का मोबाइल नंबर दर्ज करें',
    authSendOtp: 'एसएमएस द्वारा ओटीपी भेजें',
    authEnterOtp: '6-अंकों का ओटीपी दर्ज करें',
    authVerifyOtp: 'ओटीपी सत्यापित कर आगे बढ़ें',
    authResendOtp: 'पुनः ओटीपी भेजें',
    authResendIn: 'पुनः भेजने का समय शेष',
    authChangePhone: 'नंबर बदलें',
    authOtpDispatched: 'ओटीपी एसएमएस द्वारा भेजा गया',

    aboutUs: 'भारत सहायक के बारे में',
    privacyPolicy: 'गोपनीयता नीति',
    termsOfService: 'उपयोग की शर्तें',
    officialPortalsReference: 'आधिकारिक पोर्टल निर्देशिका'
  }
};

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const I18nContext = createContext<I18nContextType>({
  language: 'en',
  setLanguage: () => {},
  t: TRANSLATIONS.en
});

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('bharat_sahayak_lang');
    return saved === 'hi' ? 'hi' : 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('bharat_sahayak_lang', lang);
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <I18nContext.Provider value={{ language, setLanguage, t: TRANSLATIONS[language] }}>
      {children}
    </I18nContext.Provider>
  );
};

export function useTranslation() {
  return useContext(I18nContext);
}
