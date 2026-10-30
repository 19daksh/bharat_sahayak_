import { Scheme } from '../types';

export const SCHEMES_DATA: Scheme[] = [
  {
    id: 'scheme-pm-kisan',
    slug: 'pm-kisan',
    code: 'PM-KISAN',
    name_en: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
    name_hi: 'पीएम-किसान (प्रधानमंत्री किसान सम्मान निधि)',
    ministry_en: 'Ministry of Agriculture & Farmers Welfare',
    ministry_hi: 'कृषि एवं किसान कल्याण मंत्रालय',
    category: 'agriculture',
    tagline_en: 'Direct income support of ₹6,000 per year for landholding farmer families across India.',
    tagline_hi: 'भारत भर के भूमिधारी किसान परिवारों के लिए प्रति वर्ष ₹6,000 की प्रत्यक्ष आय सहायता।',
    summary_en: 'PM-KISAN provides income support of ₹6,000 per year in three equal four-monthly installments of ₹2,000 directly into the Aadhaar-seeded bank accounts of all eligible landholding farmer families, subject to statutory exclusion criteria.',
    summary_hi: 'पीएम-किसान योजना के तहत पात्र भूमिधारक किसान परिवारों को प्रति वर्ष ₹6,000 की वित्तीय सहायता ₹2,000 की तीन समान किश्तों में सीधे बैंक खातों में दी जाती है (वैधानिक अपवर्जन शर्तों के अधीन)।',
    benefits_en: [
      '₹6,000 annual financial benefit in 3 four-monthly installments of ₹2,000',
      'Direct Benefit Transfer (DBT) straight to Aadhaar-linked bank accounts',
      'Zero intermediaries and transparent tracking via PM-KISAN portal',
      'Coverage for all landholding farmer families across India (2019 Cabinet expansion, without 5-acre ceiling)'
    ],
    benefits_hi: [
      '₹6,000 वार्षिक वित्तीय लाभ ₹2,000 की 3 चौमाही किश्तों में',
      'आधार से जुड़े बैंक खातों में सीधा लाभ हस्तांतरण (DBT)',
      'शून्य बिचौलिया और पीएम-किसान पोर्टल के माध्यम से पारदर्शी ट्रैकिंग',
      'संपूर्ण भारत के सभी भूमिधारक किसान परिवारों के लिए कवरेज (2019 कैबिनेट निर्णय, 5 एकड़ की सीमा समाप्त)'
    ],
    financial_benefit_amount: '₹6,000 / year',
    structured_rules: {
      min_age: 18,
      occupations: ['Farmer', 'Agriculture', 'Cultivator'],
      requires_landowner: true,
      excludes_taxpayers: true,
      excludes_govt_employees: true,
      unevaluated_conditions_en: [
        'Institutional landholders are statutorily excluded',
        'Present or former constitutional post holders are excluded',
        'Serving/retired employees of Central/State Govt/PSUs/Autonomous bodies (except Class IV/MTS) are excluded',
        'Pensioners with monthly pension >= ₹10,000 are excluded',
        'Registered professionals (Doctors, Engineers, Lawyers, CAs) are excluded'
      ],
      unevaluated_conditions_hi: [
        'संस्थागत भूस्वामी वैधानिक रूप से अपवर्जित हैं',
        'वर्तमान अथवा पूर्व संवैधानिक पदधारक अपवर्जित हैं',
        'सरकारी/पीएसयू कर्मचारी (चतुर्थ श्रेणी/एमटीएस छोड़कर) अपवर्जित हैं',
        '₹10,000 या अधिक मासिक पेंशन प्राप्त करने वाले पेंशनभोगी अपवर्जित हैं',
        'पंजीकृत पेशेवर (डॉक्टर, इंजीनियर, वकील, सीए) अपवर्जित हैं'
      ],
      other_criteria_en: [
        'Family must own cultivable agricultural land in their name',
        'Mandatory biometric or OTP-based Aadhaar e-KYC on PM-KISAN portal'
      ],
      other_criteria_hi: [
        'परिवार के नाम पर कृषि योग्य भूमि का स्वामित्व होना चाहिए',
        'पीएम-किसान पोर्टल पर अनिवार्य आधार ई-केवाईसी'
      ]
    },
    documents: [
      {
        id: 'doc-pmk-1',
        scheme_id: 'scheme-pm-kisan',
        document_name_en: 'Aadhaar Card',
        document_name_hi: 'आधार कार्ड',
        is_mandatory: true,
        description_en: 'Aadhaar number seeded with mobile and bank account for DBT verification.',
        description_hi: 'डीबीटी सत्यापन के लिए मोबाइल और बैंक खाते से जुड़ा आधार कार्ड।',
        how_to_procure_en: 'Download e-Aadhaar from uidai.gov.in or visit closest Aadhaar Seva Kendra.',
        how_to_procure_hi: 'uidai.gov.in से ई-आधार डाउनलोड करें या निकटतम आधार सेवा केंद्र पर जाएं।'
      },
      {
        id: 'doc-pmk-2',
        scheme_id: 'scheme-pm-kisan',
        document_name_en: 'Land Ownership Records (Khatauni / RoR)',
        document_name_hi: 'भूमि स्वामित्व रिकॉर्ड (खतौनी / जमाबंदी)',
        is_mandatory: true,
        description_en: 'Official revenue record proving legal ownership of cultivable land.',
        description_hi: 'कृषि योग्य भूमि के कानूनी स्वामित्व को प्रमाणित करने वाला राजस्व रिकॉर्ड।',
        how_to_procure_en: 'Obtain from your State Bhulekh / Land Records portal or Tehsil / Revenue Office.',
        how_to_procure_hi: 'अपने राज्य के भूलेख पोर्टल या तहसील/राजस्व कार्यालय से प्राप्त करें।'
      },
      {
        id: 'doc-pmk-3',
        scheme_id: 'scheme-pm-kisan',
        document_name_en: 'Bank Account Passbook (Aadhaar Seeded)',
        document_name_hi: 'बैंक खाता पासबुक (आधार सीडेड)',
        is_mandatory: true,
        description_en: 'Active savings account copy with IFSC code and Aadhaar linkage proof.',
        description_hi: 'आईएफएससी कोड और आधार लिंक प्रमाण के साथ सक्रिय बचत बैंक खाता पासबुक।',
        how_to_procure_en: 'Request passbook update from your local bank branch and confirm NPCI mapping.',
        how_to_procure_hi: 'अपनी बैंक शाखा से पासबुक अपडेट कराएं और एनपीसीआई मैपिंग की पुष्टि करें।'
      },
      {
        id: 'doc-pmk-4',
        scheme_id: 'scheme-pm-kisan',
        document_name_en: 'Active Mobile Number for OTP',
        document_name_hi: 'ओटीपी के लिए सक्रिय मोबाइल नंबर',
        is_mandatory: true,
        description_en: 'Mobile number linked to Aadhaar for e-KYC and status notifications.',
        description_hi: 'ई-केवाईसी और स्थिति सूचनाओं के लिए आधार से जुड़ा मोबाइल नंबर।',
        how_to_procure_en: 'Verify mobile linkage on myAadhaar portal.',
        how_to_procure_hi: 'myAadhaar पोर्टल पर मोबाइल लिंकिंग सत्यापित करें।'
      }
    ],
    official_portal_url: 'https://pmkisan.gov.in',
    source_reference_url: 'https://pmkisan.gov.in',
    verification_status: 'verified',
    application_mode: 'online',
    application_steps_en: [
      'Visit the official PM-KISAN portal (pmkisan.gov.in)',
      'Click on "Farmers Corner" and select "New Farmer Registration"',
      'Enter Aadhaar Number, select State, and verify with Mobile OTP',
      'Fill in land details (Khasra/Khatauni number) and bank account details',
      'Submit registration and note down the Farmer Application Reference ID',
      'Complete mandatory biometric or OTP-based e-KYC on the portal'
    ],
    application_steps_hi: [
      'आधिकारिक पीएम-किसान पोर्टल (pmkisan.gov.in) पर जाएं',
      '"फार्मर्स कॉर्नर" पर क्लिक करें और "नया किसान पंजीकरण" चुनें',
      'आधार नंबर दर्ज करें, राज्य चुनें और मोबाइल ओटीपी से सत्यापित करें',
      'भूमि का विवरण (खसरा/खतौनी संख्या) और बैंक खाते का विवरण भरें',
      'पंजीकरण सबमिट करें और किसान आवेदन संदर्भ संख्या नोट करें',
      'पोर्टल पर अनिवार्य बायोमेट्रिक या ओटीपी आधारित ई-केवाईसी पूर्ण करें'
    ],
    tags: ['Farmers', 'Income Support', 'Agriculture', 'DBT', 'Central Sector'],
    last_verified_date: '2024-11-15'
  },
  {
    id: 'scheme-pm-jay',
    slug: 'pm-jay',
    code: 'PM-JAY',
    name_en: 'Ayushman Bharat PM-JAY (Pradhan Mantri Jan Arogya Yojana)',
    name_hi: 'आयुष्मान भारत पीएम-जेएवाई (प्रधानमंत्री जन आरोग्य योजना)',
    ministry_en: 'Ministry of Health and Family Welfare',
    ministry_hi: 'स्वास्थ्य एवं परिवार कल्याण मंत्रालय',
    category: 'health',
    tagline_en: 'Cashless health insurance coverage up to ₹5,00,000 per family per year.',
    tagline_hi: 'प्रति परिवार प्रति वर्ष ₹5,00,000 तक का कैशलेस स्वास्थ्य बीमा कवर।',
    summary_en: 'PM-JAY is the world’s largest government-funded healthcare assurance scheme providing a health cover of ₹5 lakh per family per year for secondary and tertiary care hospitalization across empanelled public and private hospitals in India.',
    summary_hi: 'पीएम-जेएवाई दुनिया की सबसे बड़ी सरकारी स्वास्थ्य आश्वासन योजना है, जो भारत के सभी सूचीबद्ध सरकारी और निजी अस्पतालों में द्वितीयक और तृतीयक देखभाल के लिए प्रति परिवार प्रति वर्ष ₹5 लाख तक का कैशलेस कवर प्रदान करती है।',
    benefits_en: [
      '₹5,00,000 cashless and paperless hospitalization cover per family per year',
      'Covers 1,900+ medical and surgical procedures across 27 specialties',
      'Pre-existing diseases covered from day one without waiting periods',
      'Portability across 28,000+ empanelled hospitals across India'
    ],
    benefits_hi: [
      'प्रति परिवार प्रति वर्ष ₹5,00,000 तक का कैशलेस और पेपरलेस अस्पताल भर्ती कवर',
      '27 विशिष्टताओं में 1,900+ चिकित्सा और सर्जिकल प्रक्रियाओं का कवरेज',
      'पहले दिन से ही पहले से मौजूद बीमारियों का पूर्ण कवरेज बिना किसी प्रतीक्षा अवधि के',
      'भारत भर के 28,000+ सूचीबद्ध अस्पतालों में राष्ट्रीय पोर्टेबिलिटी'
    ],
    financial_benefit_amount: '₹5,00,000 / year cover',
    structured_rules: {
      min_age: 0,
      requires_bpl: true,
      max_annual_income: 250000,
      other_criteria_en: [
        'Targeted primarily at deprived households identified in SECC 2011 or NFSA ration card lists',
        'Senior citizens aged 70+ now eligible for Ayushman Vay Vandana universal top-up cover'
      ],
      other_criteria_hi: [
        'SECC 2011 या राष्ट्रीय खाद्य सुरक्षा अधिनियम (NFSA) राशन कार्ड सूची में शामिल परिवार',
        '70 वर्ष या उससे अधिक आयु के सभी वरिष्ठ नागरिक आयुष्मान वय वंदना कार्ड के लिए पात्र हैं'
      ]
    },
    documents: [
      {
        id: 'doc-pmjay-1',
        scheme_id: 'scheme-pm-jay',
        document_name_en: 'Aadhaar Card of all family members',
        document_name_hi: 'परिवार के सभी सदस्यों का आधार कार्ड',
        is_mandatory: true,
        description_en: 'Mandatory individual identification for Ayushman Card generation.',
        description_hi: 'आयुष्मान कार्ड निर्माण के लिए अनिवार्य व्यक्तिगत पहचान पत्र।',
        how_to_procure_en: 'Keep original Aadhaar cards ready for e-KYC verification.',
        how_to_procure_hi: 'ई-केवाईसी सत्यापन के लिए मूल आधार कार्ड तैयार रखें।'
      },
      {
        id: 'doc-pmjay-2',
        scheme_id: 'scheme-pm-jay',
        document_name_en: 'Ration Card (NFSA / BPL / Antyodaya)',
        document_name_hi: 'राशन कार्ड (एनएफएसए / बीपीएल / अंत्योदय)',
        is_mandatory: true,
        description_en: 'Proof of family composition and socio-economic eligibility.',
        description_hi: 'परिवार संरचना और सामाजिक-आर्थिक पात्रता का आधिकारिक प्रमाण।',
        how_to_procure_en: 'Issued by State Food and Civil Supplies Department.',
        how_to_procure_hi: 'राज्य के खाद्य एवं नागरिक आपूर्ति विभाग द्वारा जारी।'
      },
      {
        id: 'doc-pmjay-3',
        scheme_id: 'scheme-pm-jay',
        document_name_en: 'Mobile Number',
        document_name_hi: 'मोबाइल नंबर',
        is_mandatory: true,
        description_en: 'For OTP verification and delivery of digital Ayushman card.',
        description_hi: 'ओटीपी सत्यापन और डिजिटल आयुष्मान कार्ड प्राप्त करने हेतु।'
      }
    ],
    official_portal_url: 'https://beneficiary.nha.gov.in',
    source_reference_url: 'https://beneficiary.nha.gov.in',
    verification_status: 'verified',
    application_mode: 'both',
    application_steps_en: [
      'Visit National Health Authority Beneficiary portal (beneficiary.nha.gov.in)',
      'Log in with your Mobile Number and select "Beneficiary"',
      'Search your family using State, Scheme, District, and Ration Card or Aadhaar Number',
      'If name appears, click on "e-KYC" for the family member',
      'Authenticate with Aadhaar OTP and upload live photo',
      'Download your Ayushman Bharat Golden Card within minutes'
    ],
    application_steps_hi: [
      'राष्ट्रीय स्वास्थ्य प्राधिकरण लाभार्थी पोर्टल (beneficiary.nha.gov.in) पर जाएं',
      'मोबाइल नंबर से लॉगिन करें और "लाभार्थी" विकल्प चुनें',
      'राज्य, योजना, जिला और राशन कार्ड या आधार संख्या से अपने परिवार को खोजें',
      'नाम दिखने पर संबंधित सदस्य के लिए "e-KYC" पर क्लिक करें',
      'आधार ओटीपी से प्रमाणित करें और लाइव फोटो अपलोड करें',
      'सत्यापन उपरांत अपना आयुष्मान भारत गोल्डन कार्ड तुरंत डाउनलोड करें'
    ],
    tags: ['Health', 'Insurance', 'Hospitalization', 'Cashless', 'Ayushman'],
    last_verified_date: '2024-10-29'
  },
  {
    id: 'scheme-css-scholarship',
    slug: 'central-sector-scholarship',
    code: 'CSSS',
    name_en: 'Central Sector Scheme of Scholarship for College and University Students',
    name_hi: 'कॉलेज और विश्वविद्यालय के छात्रों के लिए केंद्रीय क्षेत्र छात्रवृत्ति योजना',
    ministry_en: 'Ministry of Education (Department of Higher Education)',
    ministry_hi: 'शिक्षा मंत्रालय (उच्च शिक्षा विभाग)',
    category: 'education',
    tagline_en: '₹12,000 to ₹20,000 annual scholarship for merit-cum-means undergraduate & postgraduate students.',
    tagline_hi: 'मेधावी स्नातक और स्नातकोत्तर छात्रों के लिए ₹12,000 से ₹20,000 तक की वार्षिक छात्रवृत्ति।',
    summary_en: 'Provides financial assistance to meritorious students from economically weaker sections for pursuing higher education in recognized colleges and universities across India.',
    summary_hi: 'देश भर के मान्यता प्राप्त कॉलेजों और विश्वविद्यालयों में उच्च शिक्षा प्राप्त करने के लिए आर्थिक रूप से कमजोर वर्गों के मेधावी छात्रों को वित्तीय सहायता प्रदान करता है।',
    benefits_en: [
      '₹12,000 per annum for the first three years of Undergraduate studies',
      '₹20,000 per annum for Postgraduate studies and professional courses (4th/5th year)',
      'Direct disbursement via National Scholarship Portal (NSP) DBT',
      'Renewable every year based on academic progression (50%+ marks)'
    ],
    benefits_hi: [
      'स्नातक अध्ययन के पहले तीन वर्षों के लिए ₹12,000 प्रति वर्ष',
      'स्नातकोत्तर अध्ययन और व्यावसायिक पाठ्यक्रमों (4थे/5वें वर्ष) के लिए ₹20,000 प्रति वर्ष',
      'राष्ट्रीय छात्रवृत्ति पोर्टल (NSP) के माध्यम से सीधा डीबीटी हस्तांतरण',
      'शैक्षणिक प्रगति (50%+ अंक) के आधार पर प्रत्येक वर्ष नवीकरणीय'
    ],
    financial_benefit_amount: '₹12,000 - ₹20,000 / year',
    structured_rules: {
      min_age: 17,
      max_age: 25,
      max_annual_income: 450000,
      min_education: '12th Pass',
      other_criteria_en: [
        'Above 80th percentile in Class 12 board examination in relevant stream',
        'Enrolled in regular, full-time Degree course in recognized college/university',
        'Not receiving any other Central or State government scholarship'
      ],
      other_criteria_hi: [
        'संबंधित स्ट्रीम में कक्षा 12 बोर्ड परीक्षा में 80वें पर्सेंटाइल से ऊपर अंक',
        'मान्यता प्राप्त कॉलेज/विश्वविद्यालय में नियमित, पूर्णकालिक डिग्री पाठ्यक्रम में नामांकित',
        'किसी अन्य केंद्र या राज्य सरकार की छात्रवृत्ति प्राप्त नहीं कर रहा हो'
      ]
    },
    documents: [
      {
        id: 'doc-css-1',
        scheme_id: 'scheme-css-scholarship',
        document_name_en: 'Class 12 Marks Sheet',
        document_name_hi: 'कक्षा 12वीं की अंकतालिका',
        is_mandatory: true,
        description_en: 'Proof of scoring above 80th percentile in the respective state board.',
        description_hi: 'संबंधित राज्य बोर्ड में 80वें पर्सेंटाइल से अधिक अंक प्राप्त करने का प्रमाण।',
        how_to_procure_en: 'Issued by CBSE / CISCE / State Board of Education.',
        how_to_procure_hi: 'सीबीएसई / सीआईएससीई / राज्य शिक्षा बोर्ड द्वारा जारी।'
      },
      {
        id: 'doc-css-2',
        scheme_id: 'scheme-css-scholarship',
        document_name_en: 'Annual Family Income Certificate (< ₹4.5 Lakh)',
        document_name_hi: 'वार्षिक पारिवारिक आय प्रमाण पत्र (< ₹4.5 लाख)',
        is_mandatory: true,
        description_en: 'Certified document by competent revenue authority stating annual family income.',
        description_hi: 'सक्षम राजस्व प्राधिकारी द्वारा प्रमाणित पारिवारिक वार्षिक आय प्रमाण पत्र।',
        how_to_procure_en: 'Apply at Tehsil / e-District portal.',
        how_to_procure_hi: 'तहसील / ई-डिस्ट्रिक्ट पोर्टल पर आवेदन करें।'
      },
      {
        id: 'doc-css-3',
        scheme_id: 'scheme-css-scholarship',
        document_name_en: 'College Admission Fee Receipt & Bonafide Certificate',
        document_name_hi: 'कॉलेज प्रवेश शुल्क रसीद और बोनाफाइड प्रमाणपत्र',
        is_mandatory: true,
        description_en: 'Proof of regular admission in a recognized degree college.',
        description_hi: 'मान्यता प्राप्त डिग्री कॉलेज में नियमित प्रवेश का प्रमाण।'
      },
      {
        id: 'doc-css-4',
        scheme_id: 'scheme-css-scholarship',
        document_name_en: 'Student Bank Account Details (Aadhaar Seeded)',
        document_name_hi: 'छात्र का बैंक खाता विवरण (आधार सीडेड)',
        is_mandatory: true,
        description_en: 'Account in student name with active NPCI Aadhaar bridge.',
        description_hi: 'सक्रिय एनपीसीआई आधार ब्रिज के साथ छात्र के नाम पर बैंक खाता।'
      }
    ],
    official_portal_url: 'https://scholarships.gov.in',
    source_reference_url: 'https://scholarships.gov.in',
    verification_status: 'verified',
    application_mode: 'online',
    application_steps_en: [
      'Register on National Scholarship Portal (scholarships.gov.in) with OTR (One Time Registration)',
      'Authenticate with Aadhaar face-auth or mobile OTP',
      'Select Central Sector Scheme of Scholarship (Higher Education)',
      'Enter Class 12 board roll number, institute AISHE code, and course details',
      'Upload Income Certificate, Marks Sheet, and Bonafide document',
      'Submit application and track Institute & District verification on NSP'
    ],
    application_steps_hi: [
      'ओटीआर (वन टाइम रजिस्ट्रेशन) के साथ नेशनल स्कॉलरशिप पोर्टल (scholarships.gov.in) पर रजिस्टर करें',
      'आधार फेस-ऑथ या मोबाइल ओटीपी से प्रमाणीकरण करें',
      'सेंट्रल सेक्टर स्कीम ऑफ स्कॉलरशिप (उच्च शिक्षा) का चयन करें',
      'कक्षा 12 बोर्ड रोल नंबर, संस्थान का AISHE कोड और पाठ्यक्रम विवरण दर्ज करें',
      'आय प्रमाण पत्र, अंकतालिका और बोनाफाइड दस्तावेज अपलोड करें',
      'आवेदन सबमिट करें और NSP पर संस्थान तथा जिला स्तरीय सत्यापन को ट्रैक करें'
    ],
    tags: ['Education', 'Scholarship', 'College', 'Students', 'Higher Education'],
    last_verified_date: '2024-08-20'
  },
  {
    id: 'scheme-pm-svanidhi',
    slug: 'pm-svanidhi',
    code: 'PM-SVANidhi',
    name_en: 'PM SVANidhi (PM Street Vendor’s AtmaNirbhar Nidhi)',
    name_hi: 'पीएम स्वनिधि (प्रधानमंत्री स्ट्रीट वेंडर्स आत्मनिर्भर निधि)',
    ministry_en: 'Ministry of Housing and Urban Affairs',
    ministry_hi: 'आवासन और शहरी कार्य मंत्रालय',
    category: 'business_msme',
    tagline_en: 'Affordable working capital collateral-free loans up to ₹50,000 with 7% interest subsidy.',
    tagline_hi: '7% ब्याज सब्सिडी के साथ ₹50,000 तक का किफायती कार्यशील पूंजी ऋण।',
    summary_en: 'Special micro-credit facility empowering urban and peri-urban street vendors to restart their livelihoods through formal working capital credit of ₹10,000 (1st tranche), ₹20,000 (2nd tranche), and ₹50,000 (3rd tranche).',
    summary_hi: 'शहरी और अर्ध-शहरी रेहड़ी-पटरी विक्रेताओं (स्ट्रीट वेंडर्स) को ₹10,000 (पहला चरण), ₹20,000 (दूसरा चरण) और ₹50,000 (तीसरा चरण) का कार्यशील पूंजी ऋण प्रदान करने वाली विशेष माइक्रो-क्रेडिट योजना।',
    benefits_en: [
      '1st Tranche loan up to ₹10,000 with 1-year tenure; upgrades to ₹20,000 and ₹50,000 upon timely repayment',
      '7% per annum interest subsidy credited directly to bank account on quarterly basis',
      'Cashback incentives up to ₹1,200/year on digital transactions (₹100/month)',
      'No collateral or processing fees required'
    ],
    benefits_hi: [
      '1 वर्ष की अवधि के लिए ₹10,000 तक का पहला ऋण; समय पर चुकाने पर ₹20,000 और ₹50,000 की वृद्धि',
      'तिमाही आधार पर सीधे बैंक खाते में जमा होने वाली 7% प्रति वर्ष ब्याज सब्सिडी',
      'डिजिटल लेनदेन पर प्रति वर्ष ₹1,200 तक का कैशबैक प्रोत्साहन (₹100/माह)',
      'किसी भी प्रकार की गारंटी (कोलैटरल) या प्रोसेसिंग शुल्क की आवश्यकता नहीं'
    ],
    financial_benefit_amount: '₹10,000 - ₹50,000 loan + 7% subsidy',
    structured_rules: {
      min_age: 18,
      rural_urban: 'urban',
      is_street_vendor: true,
      occupations: ['Street Vendor', 'Hawker', 'Thela Wala', 'Vegetable Seller', 'Fruit Seller', 'Cobbler', 'Artisan'],
      unevaluated_conditions_en: [
        'Must possess Certificate of Vending (CoV) or Letter of Recommendation (LoR) from Town Vending Committee'
      ],
      unevaluated_conditions_hi: [
        'टाउन वेंडिंग कमेटी से वेंडिंग प्रमाण पत्र (CoV) अथवा अनुशंसा पत्र (LoR) होना अनिवार्य है'
      ],
      other_criteria_en: [
        'Vending in urban/semi-urban areas with Certificate of Vending (CoV) or Identity Card issued by ULB',
        'Vendors without CoV can obtain a Letter of Recommendation (LoR) from Town Vending Committee (TVC)'
      ],
      other_criteria_hi: [
        'शहरी/अर्ध-शहरी क्षेत्रों में नगर निकाय (ULB) द्वारा जारी वेंडिंग प्रमाण पत्र (CoV) या पहचान पत्र',
        'बिना CoV वाले विक्रेता नगर वेंडिंग कमेटी (TVC) से अनुशंसा पत्र (LoR) प्राप्त कर सकते हैं'
      ]
    },
    documents: [
      {
        id: 'doc-sv-1',
        scheme_id: 'scheme-pm-svanidhi',
        document_name_en: 'Certificate of Vending (CoV) or Letter of Recommendation (LoR)',
        document_name_hi: 'वेंडिंग प्रमाणपत्र (CoV) या अनुशंसा पत्र (LoR)',
        is_mandatory: true,
        description_en: 'Proof of street vending activity issued by Urban Local Body / Municipality.',
        description_hi: 'शहरी स्थानीय निकाय / नगर पालिका द्वारा जारी रेहड़ी-पटरी वेंडिंग का आधिकारिक प्रमाण।',
        how_to_procure_en: 'Issued by your local Municipal Corporation / Council or apply on PM SVANidhi portal for LoR.',
        how_to_procure_hi: 'अपने स्थानीय नगर निगम / पालिका से प्राप्त करें या LoR के लिए पोर्टल पर आवेदन करें।'
      },
      {
        id: 'doc-sv-2',
        scheme_id: 'scheme-pm-svanidhi',
        document_name_en: 'Aadhaar Card linked with Mobile',
        document_name_hi: 'मोबाइल से जुड़ा आधार कार्ड',
        is_mandatory: true,
        description_en: 'Required for e-KYC and digital verification.',
        description_hi: 'ई-केवाईसी और डिजिटल सत्यापन के लिए आवश्यक।'
      },
      {
        id: 'doc-sv-3',
        scheme_id: 'scheme-pm-svanidhi',
        document_name_en: 'Bank Account Passbook / Statement',
        document_name_hi: 'बैंक खाता पासबुक / विवरण',
        is_mandatory: true,
        description_en: 'Savings bank account where loan amount will be disbursed directly.',
        description_hi: 'बचत बैंक खाता जिसमें ऋण राशि सीधे हस्तांतरित की जाएगी।'
      }
    ],
    official_portal_url: 'https://pmsvanidhi.mohua.gov.in',
    source_reference_url: 'https://pmsvanidhi.mohua.gov.in',
    verification_status: 'verified',
    application_mode: 'both',
    application_steps_en: [
      'Open PM SVANidhi portal (pmsvanidhi.mohua.gov.in) or visit nearest CSC/Banking Correspondent',
      'Verify mobile number linked with Aadhaar via OTP',
      'Select Vending Category (CoV holder or LoR applicant)',
      'Select preferred Lending Institution (Public Bank, Private Bank, NBFC or MFI)',
      'Submit digital application form with bank details',
      'Loan is sanctioned and disbursed directly into your bank account within 7-15 days'
    ],
    application_steps_hi: [
      'पीएम स्वनिधि पोर्टल (pmsvanidhi.mohua.gov.in) खोलें या निकटतम सीएससी / बैंक मित्र पर जाएं',
      'ओटीपी के माध्यम से आधार से जुड़े मोबाइल नंबर का सत्यापन करें',
      'वेंडिंग श्रेणी चुनें (CoV धारक या LoR आवेदक)',
      'अपनी पसंदीदा ऋणदाता संस्था (सरकारी बैंक, निजी बैंक, एनबीएफसी या एमएफआई) का चयन करें',
      'बैंक विवरण के साथ डिजिटल आवेदन पत्र जमा करें',
      'ऋण स्वीकृत होकर 7-15 दिनों के भीतर सीधे आपके बैंक खाते में जमा हो जाता है'
    ],
    tags: ['Street Vendors', 'Working Capital', 'Loan', 'Subsidy', 'Urban Livelihood'],
    last_verified_date: '2024-07-15'
  },
  {
    id: 'scheme-pmuy-ujjwala',
    slug: 'pmuy-ujjwala-2',
    code: 'PMUY',
    name_en: 'Pradhan Mantri Ujjwala Yojana (PMUY 2.0)',
    name_hi: 'प्रधानमंत्री उज्ज्वला योजना (पीएमयूवाई 2.0)',
    ministry_en: 'Ministry of Petroleum and Natural Gas',
    ministry_hi: 'पेट्रोलियम और प्राकृतिक गैस मंत्रालय',
    category: 'social_welfare',
    tagline_en: 'Deposit-free LPG connection with free first cylinder refill and hotplate stove for poor women.',
    tagline_hi: 'गरीब महिलाओं के लिए मुफ्त पहले सिलेंडर और चूल्हे के साथ बिना सिक्योरिटी डिपॉजिट एलपीजी कनेक्शन।',
    summary_en: 'PMUY provides clean cooking fuel (LPG) to women from underprivileged households across India, reducing health hazards associated with smoke from burning biomass and firewood.',
    summary_hi: 'पीएमयूवाई भारत भर के वंचित परिवारों की वयस्क महिलाओं को स्वच्छ रसोई ईंधन (एलपीजी) प्रदान करती है, जिससे पारंपरिक चूल्हों के धुएं से होने वाली स्वास्थ्य हानियों से मुक्ति मिलती है।',
    benefits_en: [
      'Deposit-free 14.2 kg or 5 kg LPG connection in the name of an adult woman of the household',
      'First LPG cylinder refill provided completely free of charge',
      'Free hotplate (stove) provided along with safety rubber hose and regulator',
      'Targeted subsidy of ₹300 per refill (up to 12 refills/year) transferred via DBT'
    ],
    benefits_hi: [
      'परिवार की वयस्क महिला के नाम पर बिना किसी जमानत राशि के 14.2 किग्रा या 5 किग्रा एलपीजी कनेक्शन',
      'पहला एलपीजी सिलेंडर रिफिल पूरी तरह से निःशुल्क प्रदान किया जाता है',
      'सुरक्षा रबर नली और रेगुलेटर के साथ निःशुल्क गैस चूल्हा (हॉटप्लेट)',
      'डीबीटी के माध्यम से प्रति रिफिल ₹300 की लक्षित सब्सिडी (प्रति वर्ष 12 रिफिल तक)'
    ],
    financial_benefit_amount: 'Free Connection + ₹300/cylinder subsidy',
    structured_rules: {
      min_age: 18,
      gender: 'female',
      requires_bpl: true,
      unevaluated_conditions_en: [
        'No other existing LPG connection in the household across all oil companies',
        'Applicant must be an adult woman of a BPL/SECC/Antyodaya/PMUY-priority family'
      ],
      unevaluated_conditions_hi: [
        'सभी तेल कंपनियों में परिवार के किसी सदस्य के नाम पर पहले से कोई गैस कनेक्शन नहीं होना चाहिए',
        'आवेदक बीपीएल/एसईसीसी/अंत्योदय परिवार की वयस्क महिला होनी चाहिए'
      ],
      other_criteria_en: [
        'Applicant must be an adult woman (18+) belonging to poor/BPL household or priority social categories',
        'No other existing LPG connection in the entire household (self-declaration required)',
        'Migrant families can apply with self-declaration without domicile certificate'
      ],
      other_criteria_hi: [
        'आवेदक गरीब/बीपीएल परिवार या प्राथमिकता श्रेणी से संबंधित 18 वर्ष से अधिक आयु की महिला होनी चाहिए',
        'पूरे परिवार में पहले से कोई अन्य एलपीजी कनेक्शन नहीं होना चाहिए (स्व-घोषणा आवश्यक)',
        'प्रवासी परिवार अधिवास प्रमाण पत्र के बिना स्व-घोषणा के साथ आवेदन कर सकते हैं'
      ]
    },
    documents: [
      {
        id: 'doc-uj-1',
        scheme_id: 'scheme-pmuy-ujjwala',
        document_name_en: 'Aadhaar Card of Woman Applicant',
        document_name_hi: 'महिला आवेदक का आधार कार्ड',
        is_mandatory: true,
        description_en: 'Primary KYC identification for connection sanction.',
        description_hi: 'कनेक्शन स्वीकृति के लिए प्राथमिक केवाईसी पहचान पत्र।',
        how_to_procure_en: 'Original Aadhaar card with biometric authentication at LPG distributorship.',
        how_to_procure_hi: 'गैस एजेंसी पर बायोमेट्रिक सत्यापन हेतु मूल आधार कार्ड प्रस्तुत करें।'
      },
      {
        id: 'doc-uj-2',
        scheme_id: 'scheme-pmuy-ujjwala',
        document_name_en: 'Ration Card / Family Composition Certificate',
        document_name_hi: 'राशन कार्ड / परिवार संरचना दस्तावेज',
        is_mandatory: true,
        description_en: 'Proves family members to ensure no duplicate LPG connections exist in household.',
        description_hi: 'यह सुनिश्चित करने के लिए परिवार के सदस्यों का विवरण कि घर में पहले से गैस कनेक्शन न हो।'
      },
      {
        id: 'doc-uj-3',
        scheme_id: 'scheme-pmuy-ujjwala',
        document_name_en: 'Bank Account Passbook (Aadhaar Seeded)',
        document_name_hi: 'बैंक खाता पासबुक (आधार सीडेड)',
        is_mandatory: true,
        description_en: 'Account in the woman applicant’s name for receiving cylinder subsidy DBT.',
        description_hi: 'सिलेंडर सब्सिडी डीबीटी प्राप्त करने के लिए महिला आवेदक के नाम पर बैंक खाता।'
      }
    ],
    official_portal_url: 'https://pmuy.gov.in',
    source_reference_url: 'https://pmuy.gov.in',
    verification_status: 'verified',
    application_mode: 'both',
    application_steps_en: [
      'Visit official PMUY website (pmuy.gov.in) and select "Apply for New Ujjwala 2.0 Connection"',
      'Choose your preferred Oil Marketing Company (Indane, Bharatgas, or HP Gas)',
      'Fill in applicant details, family member Aadhaar numbers, and bank account details',
      'Alternatively, collect and submit the simplified physical Ujjwala application form at nearest LPG distributor',
      'Distributor inspects and verifies family eligibility',
      'Collect free gas cylinder, regulator, hose pipe, and gas stove directly from the agency'
    ],
    application_steps_hi: [
      'आधिकारिक पीएमयूवाई वेबसाइट (pmuy.gov.in) पर जाएं और "उज्ज्वला 2.0 नए कनेक्शन के लिए आवेदन करें" चुनें',
      'अपनी पसंदीदा गैस कंपनी (इंडेन, भारतगैस, या एचपी गैस) चुनें',
      'आवेदक का विवरण, परिवार के सदस्यों के आधार नंबर और बैंक खाता विवरण भरें',
      'अथवा निकटतम गैस एजेंसी से फॉर्म लेकर भरकर आवश्यक दस्तावेजों के साथ जमा करें',
      'गैस वितरक द्वारा पारिवारिक पात्रता की जांच और सत्यापन',
      'एजेंसी से निःशुल्क गैस सिलेंडर, रेगुलेटर, सुरक्षा पाइप और गैस चूल्हा प्राप्त करें'
    ],
    tags: ['LPG', 'Women Empowerment', 'Clean Fuel', 'BPL', 'Subsidy'],
    last_verified_date: '2024-06-01'
  },
  {
    id: 'scheme-sukanya-samriddhi',
    slug: 'sukanya-samriddhi-account',
    code: 'SSA',
    name_en: 'Sukanya Samriddhi Account (Beti Bachao Beti Padhao)',
    name_hi: 'सुकन्या समृद्धि योजना (बेटी बचाओ बेटी पढ़ाओ)',
    ministry_en: 'Ministry of Finance / Department of Posts',
    ministry_hi: 'वित्त मंत्रालय / डाक विभाग',
    category: 'social_welfare',
    tagline_en: 'High-interest sovereign savings scheme (8.2%) with triple tax exemption for girl children.',
    tagline_hi: 'बालिकाओं के लिए 8.2% ब्याज दर और ट्रिपल टैक्स छूट वाली उच्च-रिटर्न बचत योजना।',
    summary_en: 'A government-backed small savings scheme designed specifically for parents of girl children to build a dedicated education and marriage corpus with highest sovereign interest rates and full Section 80C tax exemption.',
    summary_hi: 'बालिकाओं के भविष्य (शिक्षा और विवाह) को सुरक्षित करने के लिए शुरू की गई एक प्रमुख सरकारी बचत योजना, जो उच्चतम ब्याज दर (8.2%) और धारा 80C के तहत पूर्ण कर छूट प्रदान करती है।',
    benefits_en: [
      'Attractive government-guaranteed interest rate of 8.2% per annum (compounded annually)',
      'Exempt-Exempt-Exempt (EEE) tax status under Section 80C, 10(10D)',
      'Flexible deposit amount: minimum ₹250 to maximum ₹1,50,000 per financial year',
      'Partial withdrawal up to 50% allowed for higher education after girl reaches 18 years'
    ],
    benefits_hi: [
      'वार्षिक 8.2% की आकर्षक और सरकारी गारंटीकृत ब्याज दर (वार्षिक चक्रवृद्धि)',
      'आयकर अधिनियम की धारा 80C और 10(10D) के तहत पूर्ण कर छूट (EEE स्टेटस)',
      'लचीली जमा राशि: प्रति वित्तीय वर्ष न्यूनतम ₹250 से अधिकतम ₹1,50,000 तक',
      'बालिका के 18 वर्ष की आयु पूरी करने पर उच्च शिक्षा के लिए 50% तक आंशिक निकासी की अनुमति'
    ],
    financial_benefit_amount: '8.2% p.a. sovereign interest',
    structured_rules: {
      min_age: 0,
      max_age: 10,
      gender: 'female',
      requires_girl_child: true,
      unevaluated_conditions_en: [
        'Maximum 2 accounts per family (or 3 in case of first/second birth resulting in twin/triplet girl children)',
        'Girl child must be an Indian resident citizen'
      ],
      unevaluated_conditions_hi: [
        'प्रति परिवार अधिकतम 2 खाते (जुड़वां/तिड़वां बालिकाओं के जन्म के मामले में छूट)',
        'बालिका का भारत का निवासी नागरिक होना अनिवार्य है'
      ],
      other_criteria_en: [
        'Account can be opened by parents/legal guardians for a girl child below 10 years of age',
        'Maximum 2 accounts per family (allowed for twins/triplets)'
      ],
      other_criteria_hi: [
        'माता-पिता या कानूनी अभिभावक द्वारा 10 वर्ष से कम आयु की बालिका के लिए खोला जा सकता है',
        'एक परिवार में अधिकतम 2 बालिकाओं के खाते (जुड़वां/तिड़वां बालिकाओं के मामले में छूट)'
      ]
    },
    documents: [
      {
        id: 'doc-ssa-1',
        scheme_id: 'scheme-sukanya-samriddhi',
        document_name_en: 'Birth Certificate of the Girl Child',
        document_name_hi: 'बालिका का जन्म प्रमाण पत्र',
        is_mandatory: true,
        description_en: 'Official certificate proving date of birth issued by Municipal Registrar or Hospital.',
        description_hi: 'नगर निगम या अस्पताल द्वारा जारी जन्म तिथि का आधिकारिक प्रमाण पत्र।',
        how_to_procure_en: 'Obtain from local Registrar of Births and Deaths or hospital.',
        how_to_procure_hi: 'जन्म एवं मृत्यु रजिस्ट्रार कार्यालय या संबंधित अस्पताल से प्राप्त करें।'
      },
      {
        id: 'doc-ssa-2',
        scheme_id: 'scheme-sukanya-samriddhi',
        document_name_en: 'Identity & Address Proof of Guardian (Aadhaar/PAN)',
        document_name_hi: 'अभिभावक का पहचान एवं पता प्रमाण (आधार/पैन)',
        is_mandatory: true,
        description_en: 'KYC documents of the parent opening and managing the account.',
        description_hi: 'खाता खोलने और संचालित करने वाले माता-पिता/अभिभावक के केवाईसी दस्तावेज।'
      },
      {
        id: 'doc-ssa-3',
        scheme_id: 'scheme-sukanya-samriddhi',
        document_name_en: 'Passport Size Photographs of Child & Guardian',
        document_name_hi: 'बालिका और अभिभावक की पासपोर्ट आकार की तस्वीरें',
        is_mandatory: true,
        description_en: '2 recent photographs for passbook issuance.',
        description_hi: 'पासबुक जारी करने के लिए 2 हालिया पासपोर्ट साइज फोटो।'
      }
    ],
    official_portal_url: 'https://www.indiapost.gov.in',
    source_reference_url: 'https://www.indiapost.gov.in',
    verification_status: 'verified',
    application_mode: 'offline',
    application_steps_en: [
      'Visit your nearest Post Office or authorized commercial bank branch (SBI, PNB, BoB, etc.)',
      'Obtain and fill the Sukanya Samriddhi Account Opening Form (Form-1)',
      'Attach girl child’s birth certificate and parent’s KYC documents',
      'Deposit minimum opening amount of ₹250 in cash or cheque',
      'Receive official Sukanya Samriddhi Passbook with account number',
      'Set up standing instructions or IPPB digital deposits for regular annual contributions'
    ],
    application_steps_hi: [
      'अपने निकटतम डाकघर (Post Office) या अधिकृत बैंक शाखा (SBI, PNB आदि) पर जाएं',
      'सुकन्या समृद्धि खाता खोलने का फॉर्म (फॉर्म-1) प्राप्त कर भरें',
      'बालिका का जन्म प्रमाण पत्र और माता-पिता के केवाईसी दस्तावेज संलग्न करें',
      'नकद या चेक द्वारा न्यूनतम ₹250 की प्रारंभिक राशि जमा करें',
      'खाता संख्या दर्ज सुकन्या समृद्धि पासबुक प्राप्त करें',
      'नियमित वार्षिक बचत के लिए स्टैंडिंग इंस्ट्रक्शन या IPPB डिजिटल डिपॉजिट सक्रिय करें'
    ],
    tags: ['Girl Child', 'Savings', 'High Interest', 'Tax Free', 'Post Office'],
    last_verified_date: '2024-04-01'
  },
  {
    id: 'scheme-pmay-gramin',
    slug: 'pmay-gramin',
    code: 'PMAY-G',
    name_en: 'PMAY-Gramin (Pradhan Mantri Awaas Yojana - Gramin)',
    name_hi: 'पीएमएवाई-ग्रामीण (प्रधानमंत्री आवास योजना - ग्रामीण)',
    ministry_en: 'Ministry of Rural Development',
    ministry_hi: 'ग्रामीण विकास मंत्रालय',
    category: 'housing',
    tagline_en: 'Financial assistance of ₹1.20 to ₹1.30 lakh for construction of pucca house in rural India.',
    tagline_hi: 'ग्रामीण भारत में पक्के मकान के निर्माण के लिए ₹1.20 से ₹1.30 लाख की वित्तीय सहायता।',
    summary_en: 'Provides monetary grants to houseless rural families and those living in kutcha/dilapidated homes to construct quality, disaster-resilient pucca houses with basic amenities (toilet, electricity, LPG).',
    summary_hi: 'ग्रामीण क्षेत्रों में बेघर परिवारों तथा कच्चे व जर्जर मकानों में रहने वाले परिवारों को बुनियादी सुविधाओं (शौचालय, बिजली, स्वच्छ ईंधन) से युक्त पक्के मकान बनाने के लिए सीधी आर्थिक सहायता।',
    benefits_en: [
      'Grant of ₹1,20,000 in plain areas and ₹1,30,000 in hilly/difficult/IAP areas in installments',
      '90-95 days of unskilled labour under MGNREGS (approx. ₹20,000 - ₹25,000 additional wage)',
      '₹12,000 dedicated assistance for toilet construction under Swachh Bharat Mission-Gramin',
      'Convergence with Saubhagya (electricity) and Ujjwala (LPG connection)'
    ],
    benefits_hi: [
      'मैदानी क्षेत्रों में ₹1,20,000 तथा पहाड़ी/दुर्गम क्षेत्रों में ₹1,30,000 की अनुदान राशि किश्तों में',
      'मनरेगा (MGNREGS) के तहत 90-95 दिनों की अकुशल मजदूरी (लगभग ₹20,000-₹25,000 अतिरिक्त)',
      'स्वच्छ भारत मिशन-ग्रामीण के तहत शौचालय निर्माण हेतु ₹12,000 की अलग से सहायता',
      'सौभाग्य (बिजली) और उज्ज्वला (एलपीजी कनेक्शन) योजनाओं के साथ सीधा समन्वय'
    ],
    financial_benefit_amount: '₹1,20,000 - ₹1,30,000 grant',
    structured_rules: {
      min_age: 18,
      rural_urban: 'rural',
      requires_bpl: true,
      max_annual_income: 180000,
      requires_no_pucca_house: true,
      excludes_govt_employees: true,
      excludes_taxpayers: true,
      unevaluated_conditions_en: [
        'Selection prioritized strictly via Gram Sabha verified Awaas+ list and SECC 2011 deprivation indices',
        'Households owning motorized 2/3/4 wheeler, boat, or mechanized agricultural machinery are excluded'
      ],
      unevaluated_conditions_hi: [
        'ग्राम सभा द्वारा सत्यापित आवास+ प्राथमिकता सूची व SECC 2011 मानकों के अनुसार चयन',
        'दो/तीन/चार पहिया वाहन अथवा कृषि मशीनरी रखने वाले परिवार अपवर्जित हैं'
      ],
      other_criteria_en: [
        'Houseless or living in 0, 1, or 2 room kutcha houses with kutcha roof and kutcha wall',
        'Identification strictly based on SECC 2011 deprivation criteria verified by Gram Sabha (Awaas+ survey)'
      ],
      other_criteria_hi: [
        'बेघर अथवा 0, 1 या 2 कमरों वाले कच्चे मकान (कच्ची दीवार व कच्ची छत) में रहने वाले परिवार',
        'ग्राम सभा द्वारा सत्यापित आवास+ सूची / SECC 2011 वंचितता मानकों पर आधारित चयन'
      ]
    },
    documents: [
      {
        id: 'doc-pmay-1',
        scheme_id: 'scheme-pmay-gramin',
        document_name_en: 'Aadhaar Card of Applicant & Family Members',
        document_name_hi: 'आवेदक व परिवार के सदस्यों का आधार कार्ड',
        is_mandatory: true,
        description_en: 'Primary identification for AwaasSoft beneficiary registration.',
        description_hi: 'आवाससॉफ्ट लाभार्थी पंजीकरण के लिए प्राथमिक पहचान दस्तावेज।'
      },
      {
        id: 'doc-pmay-2',
        scheme_id: 'scheme-pmay-gramin',
        document_name_en: 'MGNREGA Job Card',
        document_name_hi: 'मनरेगा जॉब कार्ड',
        is_mandatory: true,
        description_en: 'Required to map 90-95 days unskilled construction wage entitlement.',
        description_hi: '90-95 दिनों की अकुशल निर्माण मजदूरी प्राप्त करने हेतु आवश्यक।'
      },
      {
        id: 'doc-pmay-3',
        scheme_id: 'scheme-pmay-gramin',
        document_name_en: 'Bank Account Passbook (Aadhaar Seeded)',
        document_name_hi: 'बैंक खाता पासबुक (आधार सीडेड)',
        is_mandatory: true,
        description_en: 'For receiving geotagged installment tranches (Foundation, Lintel, Roof, Completion).',
        description_hi: 'जियोटैग्ड किश्तों (नींव, लिंटेल, छत, पूर्णता) की राशि प्राप्त करने हेतु।'
      },
      {
        id: 'doc-pmay-4',
        scheme_id: 'scheme-pmay-gramin',
        document_name_en: 'Photograph of Existing Kutcha House / Site',
        document_name_hi: 'मौजूदा कच्चे मकान / निर्माण स्थल की तस्वीर',
        is_mandatory: true,
        description_en: 'Geotagged via AwaasApp by Gram Panchayat official.',
        description_hi: 'ग्राम पंचायत अधिकारी द्वारा आवासऐप के माध्यम से ली गई जियोटैग्ड फोटो।'
      }
    ],
    official_portal_url: 'https://pmayg.nic.in',
    source_reference_url: 'https://pmayg.nic.in',
    verification_status: 'verified',
    application_mode: 'both',
    application_steps_en: [
      'Check your name in the Gram Panchayat PMAY-G Beneficiary Priority List / Awaas+ list',
      'Gram Rozgar Sahayak / Panchayat Secretary registers beneficiary on AwaasSoft portal',
      'Upload Aadhaar consent, bank details, and MGNREGA job card number',
      'Field inspector takes initial geotagged photo of kutcha house site using AwaasApp',
      'Gram Sabha approves and Sanction Order is generated',
      'Installments are transferred directly in 3-4 stages upon geotag verification of each stage'
    ],
    application_steps_hi: [
      'ग्राम पंचायत की पीएमएवाई-जी लाभार्थी प्राथमिकता सूची / आवास+ सूची में अपना नाम जांचें',
      'ग्राम रोजगार सहायक / पंचायत सचिव द्वारा आवाससॉफ्ट पोर्टल पर लाभार्थी का पंजीकरण',
      'आधार सहमति, बैंक विवरण और मनरेगा जॉब कार्ड नंबर दर्ज करें',
      'क्षेत्रीय अधिकारी आवासऐप से निर्माण स्थल का पहला जियोटैग फोटो लेता है',
      'ग्राम सभा की स्वीकृति उपरांत स्वीकृति आदेश (Sanction Order) जारी होता है',
      'प्रत्येक निर्माण चरण (नींव, छत आदि) के जियोटैग सत्यापन पर किश्तें सीधे बैंक खाते में आती हैं'
    ],
    tags: ['Housing', 'Rural', 'Pucca House', 'Grants', 'PMAY'],
    last_verified_date: '2024-08-01'
  },
  {
    id: 'scheme-pmay-urban',
    slug: 'pmay-urban',
    code: 'PMAY-U',
    name_en: 'PMAY-Urban 2.0 (Pradhan Mantri Awas Yojana - Urban)',
    name_hi: 'पीएमएवाई-शहरी 2.0 (प्रधानमंत्री आवास योजना - शहरी)',
    ministry_en: 'Ministry of Housing and Urban Affairs',
    ministry_hi: 'आवासन और शहरी कार्य मंत्रालय',
    category: 'housing',
    tagline_en: 'Affordable housing and interest subsidy up to ₹1.80 lakh for urban families.',
    tagline_hi: 'शहरी परिवारों के लिए किफायती पक्का आवास और ₹1.80 लाख तक की ब्याज सब्सिडी।',
    summary_en: 'PMAY-U 2.0 provides interest subsidies, affordable housing in partnership, and direct financial grants of ₹2.5 lakh for Beneficiary-Led Construction (BLC) to eligible urban EWS and LIG families who do not own a pucca house anywhere in India.',
    summary_hi: 'पीएमएवाई-शहरी 2.0 योजना आर्थिक रूप से कमजोर (EWS) और निम्न आय (LIG) वर्ग के पात्र शहरी परिवारों को पक्के घर के निर्माण हेतु ₹2.5 लाख का अनुदान तथा गृह ऋण पर ब्याज सब्सिडी प्रदान करती है।',
    benefits_en: [
      'Direct grant of ₹2,50,000 for individual house construction under Beneficiary-Led Construction (BLC)',
      'Interest subsidy of 4% on home loans up to ₹25 lakh for 12-year tenure (subsidy up to ₹1.80 lakh)',
      'Mandatory property ownership in the name of the female head or joint ownership',
      'Civic infrastructure (potable water, electricity connection, sewerage) bundled'
    ],
    benefits_hi: [
      'स्वयं निर्माण (BLC) घटक के तहत घर बनाने हेतु ₹2,50,000 की सीधी वित्तीय सहायता',
      '12 वर्ष की अवधि के लिए ₹25 लाख तक के गृह ऋण पर 4% की ब्याज सब्सिडी (₹1.80 लाख तक लाभ)',
      'परिवार की महिला मुखिया के नाम पर अनिवार्य एकल अथवा संयुक्त संपत्ति स्वामित्व',
      'पेयजल, सीवरेज और बिजली जैसी बुनियादी नागरिक सुविधाओं से युक्त आवास'
    ],
    financial_benefit_amount: 'Grants up to ₹2,50,000',
    structured_rules: {
      min_age: 18,
      rural_urban: 'urban',
      requires_no_pucca_house: true,
      max_annual_income: 900000,
      unevaluated_conditions_en: [
        'Beneficiary family must not own a pucca house in their name anywhere in India',
        'Mandatory ownership/co-ownership in the name of adult female family member'
      ],
      unevaluated_conditions_hi: [
        'लाभार्थी परिवार के नाम भारत में कहीं भी कोई पक्का मकान नहीं होना चाहिए',
        'वयस्क महिला सदस्य के नाम पर अनिवार्य संपत्ति स्वामित्व अथवा सह-स्वामित्व'
      ],
      other_criteria_en: [
        'Urban residence within municipal corporation, municipality, or notified urban development authority'
      ],
      other_criteria_hi: [
        'नगर निगम, नगरपालिका या अधिसूचित शहरी विकास प्राधिकरण क्षेत्र में निवास'
      ]
    },
    documents: [
      {
        id: 'doc-pmayu-1',
        scheme_id: 'scheme-pmay-urban',
        document_name_en: 'Aadhaar Card of all family members',
        document_name_hi: 'परिवार के सभी सदस्यों का आधार कार्ड',
        is_mandatory: true,
        description_en: 'Mandatory identification to prevent duplication across nation.',
        description_hi: 'राष्ट्रीय स्तर पर दोहरे लाभ की रोकथाम हेतु परिवार का आधार।'
      },
      {
        id: 'doc-pmayu-2',
        scheme_id: 'scheme-pmay-urban',
        document_name_en: 'Land Ownership Proof / Patta / Possession Letter',
        document_name_hi: 'भूमि स्वामित्व प्रमाण / पट्टा / कब्जा पत्र',
        is_mandatory: true,
        description_en: 'Clear title of land for Beneficiary-Led Construction in urban area.',
        description_hi: 'शहरी क्षेत्र में स्वयं निर्माण हेतु भूमि का स्पष्ट कानूनी पट्टा।'
      },
      {
        id: 'doc-pmayu-3',
        scheme_id: 'scheme-pmay-urban',
        document_name_en: 'Income Certificate (EWS / LIG / MIG)',
        document_name_hi: 'सक्षम अधिकारी द्वारा जारी आय प्रमाण पत्र',
        is_mandatory: true,
        description_en: 'Issued by Revenue Authority verifying annual household income.',
        description_hi: 'वार्षिक पारिवारिक आय को सत्यापित करने वाला आधिकारिक प्रमाण पत्र।'
      },
      {
        id: 'doc-pmayu-4',
        scheme_id: 'scheme-pmay-urban',
        document_name_en: 'Self-Declaration Affidavit of Not Owning Pucca House',
        document_name_hi: 'पक्का मकान न होने का स्व-घोषणा शपथ पत्र',
        is_mandatory: true,
        description_en: 'Notarized declaration that family does not own a pucca house anywhere in India.',
        description_hi: 'शपथ पत्र कि परिवार के पास भारत में कहीं भी पक्का मकान नहीं है।'
      }
    ],
    official_portal_url: 'https://pmay-urban.gov.in',
    source_reference_url: 'https://pmay-urban.gov.in',
    verification_status: 'verified',
    application_mode: 'both',
    application_steps_en: [
      'Visit official PMAY-U portal (pmay-urban.gov.in) or citizen service center',
      'Select "Citizen Assessment" and choose component (BLC or Credit Linked Subsidy)',
      'Enter Aadhaar number and verify name format',
      'Fill in urban local body details, household income, and land details',
      'Upload bank account details and submit declaration affidavit',
      'Track Municipal verification and state sanction order on PMAY-U MIS'
    ],
    application_steps_hi: [
      'आधिकारिक पीएमएवाई-यू पोर्टल (pmay-urban.gov.in) अथवा नागरिक सेवा केंद्र पर जाएं',
      '"सिटिजन असेसमेंट" चुनें और घटक (BLC या क्रेडिट लिंक्ड सब्सिडी) का चयन करें',
      'आधार नंबर दर्ज करें और नाम का सत्यापन करें',
      'शहरी स्थानीय निकाय विवरण, पारिवारिक आय और भूमि विवरण भरें',
      'बैंक खाता विवरण अपलोड करें और स्व-घोषणा शपथ पत्र जमा करें',
      'पोर्टल पर नगर निगम सत्यापन और राज्य स्वीकृति आदेश को ट्रैक करें'
    ],
    tags: ['Housing', 'Urban', 'Pucca House', 'Subsidy', 'PMAY-Urban'],
    last_verified_date: '2024-09-01'
  },
  {
    id: 'scheme-atal-pension',
    slug: 'atal-pension-yojana',
    code: 'APY',
    name_en: 'Atal Pension Yojana (APY)',
    name_hi: 'अटल पेंशन योजना (एपीवाई)',
    ministry_en: 'Ministry of Finance (PFRDA)',
    ministry_hi: 'वित्त मंत्रालय (पीएफआरडीए)',
    category: 'pension',
    tagline_en: 'Guaranteed lifelong monthly pension of ₹1,00, to ₹5,000 starting from age 60.',
    tagline_hi: '60 वर्ष की आयु से ₹1,000 से ₹5,000 तक की आजीवन गारंटीकृत मासिक पेंशन।',
    summary_en: 'A government-backed pension scheme aimed at creating a universal social security system for all Indians, especially the poor, the underprivileged, and unorganised sector workers.',
    summary_hi: 'भारत सरकार द्वारा समर्थित एक प्रमुख सामाजिक सुरक्षा पेंशन योजना, जो असंगठित क्षेत्र के श्रमिकों और नागरिकों को 60 वर्ष की आयु के बाद आजीवन सुनिश्चित मासिक आय की गारंटी देती है।',
    benefits_en: [
      'Guaranteed monthly pension of ₹1,000, ₹2,000, ₹3,000, ₹4,000, or ₹5,000 after reaching 60 years',
      'Same pension continues to spouse lifelong after demise of the subscriber',
      'Full accumulated pension wealth (corpus up to ₹8.5 Lakh) returned to nominee after demise of spouse',
      'Automatic monthly/quarterly bank debit matching small regular savings'
    ],
    benefits_hi: [
      '60 वर्ष की आयु पूरी होने पर ₹1,000, ₹2,000, ₹3,000, ₹4,000 या ₹5,000 की गारंटीकृत मासिक पेंशन',
      'सब्सक्राइबर की मृत्यु के बाद जीवनसाथी (पति/पत्नी) को आजीवन समान पेंशन मिलती है',
      'दोनों की मृत्यु के पश्चात संपूर्ण संचित पेंशन निधि (₹8.5 लाख तक) नामांकित व्यक्ति (नॉमिनी) को वापस',
      'बैंक खाते से मासिक/तिमाही आधार पर छोटी बचत का ऑटो-डेबिट'
    ],
    financial_benefit_amount: '₹1,000 - ₹5,000 / month pension',
    structured_rules: {
      min_age: 18,
      max_age: 40,
      excludes_taxpayers: true,
      unevaluated_conditions_en: [
        'Must possess active savings bank account with auto-debit facility',
        'Income taxpayers are statutorily barred from subscribing as per Oct 1, 2022 notification'
      ],
      unevaluated_conditions_hi: [
        'ऑटो-डेबिट सुविधा युक्त सक्रिय बचत बैंक खाता होना अनिवार्य है',
        '1 अक्टूबर 2022 की अधिसूचना के अनुसार आयकर दाता जुड़ने के पात्र नहीं हैं'
      ],
      other_criteria_en: [
        'Must have an active savings bank account or post office savings account',
        'Applicant must not be an income taxpayer (as per revised guidelines effective Oct 2022)'
      ],
      other_criteria_hi: [
        'सक्रिय बचत बैंक खाता अथवा डाकघर बचत खाता होना अनिवार्य है',
        'आवेदक आयकर दाता (Income Taxpayer) नहीं होना चाहिए (अक्टूबर 2022 के संशोधित नियमानुसार)'
      ]
    },
    documents: [
      {
        id: 'doc-apy-1',
        scheme_id: 'scheme-atal-pension',
        document_name_en: 'Aadhaar Card',
        document_name_hi: 'आधार कार्ड',
        is_mandatory: true,
        description_en: 'For KYC verification and demographic age validation.',
        description_hi: 'केवाईसी सत्यापन और आयु पुष्टि हेतु।'
      },
      {
        id: 'doc-apy-2',
        scheme_id: 'scheme-atal-pension',
        document_name_en: 'Active Bank Savings Account with Auto-Debit Mandate',
        document_name_hi: 'ऑटो-डेबिट सुविधा युक्त सक्रिय बचत बैंक खाता',
        is_mandatory: true,
        description_en: 'Account from which monthly pension contribution will be automatically deducted.',
        description_hi: 'वह खाता जिससे मासिक पेंशन अंशदान राशि स्वतः काटी जाएगी।'
      },
      {
        id: 'doc-apy-3',
        scheme_id: 'scheme-atal-pension',
        document_name_en: 'Nominee Details & Aadhaar Proof',
        document_name_hi: 'नामांकित व्यक्ति (नॉमिनी) का विवरण व आधार',
        is_mandatory: true,
        description_en: 'Designation of nominee for return of pension corpus.',
        description_hi: 'पेंशन संचित राशि की वापसी हेतु कानूनी नॉमिनी का नाम व विवरण।'
      }
    ],
    official_portal_url: 'https://enps.nsdl.com',
    source_reference_url: 'https://enps.nsdl.com',
    verification_status: 'verified',
    application_mode: 'both',
    application_steps_en: [
      'Visit your bank branch or log in to your bank’s Internet Banking / Mobile App',
      'Search for "Atal Pension Yojana (APY) Registration"',
      'Select desired pension slab (₹1,000 to ₹5,000 per month)',
      'Review monthly contribution amount (e.g. ₹210/month at age 18 for ₹5,000 pension)',
      'Provide spouse and nominee details with Aadhaar',
      'Sign auto-debit consent; PRAN (Permanent Retirement Account Number) card is issued instantly'
    ],
    application_steps_hi: [
      'अपनी बैंक शाखा पर जाएं या बैंक के इंटरनेट बैंकिंग / मोबाइल ऐप में लॉगिन करें',
      '"अटल पेंशन योजना (APY) पंजीकरण" खोजें',
      'अपनी इच्छित पेंशन स्लैब (₹1,000 से ₹5,000 प्रति माह) का चयन करें',
      'मासिक योगदान राशि की जांच करें (जैसे 18 वर्ष की आयु में ₹5,000 पेंशन हेतु मात्र ₹210/माह)',
      'जीवनसाथी और नॉमिनी का विवरण व आधार दर्ज करें',
      'ऑटो-डेबिट सहमति पर हस्ताक्षर करें; आपका प्रान (PRAN) कार्ड तुरंत जारी कर दिया जाता है'
    ],
    tags: ['Pension', 'Old Age Security', 'Social Security', 'Unorganised Sector', 'Guaranteed'],
    last_verified_date: '2024-10-01'
  },
  {
    id: 'scheme-pm-mudra',
    slug: 'pm-mudra-yojana',
    code: 'PMMY',
    name_en: 'Pradhan Mantri MUDRA Yojana (PMMY)',
    name_hi: 'प्रधानमंत्री मुद्रा योजना (पीएमएमवाई)',
    ministry_en: 'Ministry of Finance (Department of Financial Services)',
    ministry_hi: 'वित्त मंत्रालय (वित्तीय सेवाएं विभाग)',
    category: 'business_msme',
    tagline_en: 'Collateral-free institutional loans up to ₹20 lakh for non-corporate micro & small enterprises.',
    tagline_hi: 'गैर-कॉर्पोरेट सूक्ष्म और लघु उद्यमों के लिए ₹20 लाख तक का बिना गारंटी संस्थागत ऋण।',
    summary_en: 'PMMY provides formal credit to non-corporate, non-farm small and micro enterprises across manufacturing, trading, and services sectors under Shishu, Kishore, Tarun, and Tarun Plus (enhanced to ₹20 lakh in Union Budget 2024).',
    summary_hi: 'विनिर्माण, व्यापार और सेवा क्षेत्रों में गैर-कॉर्पोरेट, गैर-कृषि लघु एवं सूक्ष्म उद्यमों को शिशु, किशोर, तरुण और तरुण प्लस (केंद्रीय बजट 2024 में ₹20 लाख तक विस्तारित) श्रेणियों में संस्थागत ऋण।',
    benefits_en: [
      'Collateral-free loans across categories: Shishu (up to ₹50k), Kishore (₹50k-₹5L), Tarun (₹5L-₹10L), Tarun Plus (₹10L-₹20L)',
      'Zero collateral or third-party guarantee required',
      'MUDRA Card provided (RuPay debit card for working capital cash credit)',
      'Credit guarantee support via National Credit Guarantee Trustee Company (NCGTC)'
    ],
    benefits_hi: [
      'विभिन्न श्रेणियों में गारंटी-मुक्त ऋण: शिशु (₹50,000 तक), किशोर (₹50,000 से ₹5 लाख), तरुण (₹5-₹10 लाख), तरुण प्लस (₹10-₹20 लाख)',
      'किसी कोलैटरल या थर्ड पार्टी गारंटी की आवश्यकता नहीं',
      'मुद्रा कार्ड प्रदान किया जाता है (दैनिक कार्यशील पूंजी निकासी हेतु रुपे कार्ड)',
      'एनसीजीटीसी (NCGTC) के माध्यम से क्रेडिट गारंटी सुरक्षा'
    ],
    financial_benefit_amount: 'Loans up to ₹20,00,000',
    structured_rules: {
      min_age: 18,
      occupations: ['Self Employed', 'Business Owner', 'Shopkeeper', 'Artisan', 'Manufacturer', 'Service Provider', 'Trader'],
      unevaluated_conditions_en: [
        'Business enterprise must be non-corporate and non-farm',
        'Applicant must have no past financial default with any bank or credit bureau'
      ],
      unevaluated_conditions_hi: [
        'व्यावसायिक इकाई गैर-कॉर्पोरेट और गैर-कृषि होनी चाहिए',
        'किसी भी बैंक या वित्तीय संस्थान में पिछला कोई ऋण डिफ़ॉल्ट नहीं होना चाहिए'
      ],
      other_criteria_en: [
        'Non-corporate, non-farm micro or small business enterprise',
        'Should have no past financial default with any bank or financial institution'
      ],
      other_criteria_hi: [
        'गैर-कॉर्पोरेट, गैर-कृषि लघु अथवा सूक्ष्म उद्यम',
        'किसी भी बैंक या वित्तीय संस्थान में पिछला कोई ऋण डिफ़ॉल्ट नहीं होना चाहिए'
      ]
    },
    documents: [
      {
        id: 'doc-mud-1',
        scheme_id: 'scheme-pm-mudra',
        document_name_en: 'Identity Proof (Aadhaar / Voter ID / PAN)',
        document_name_hi: 'पहचान प्रमाण (आधार / मतदाता पहचान पत्र / पैन)',
        is_mandatory: true,
        description_en: 'Official photo identity of the business promoter/proprietor.',
        description_hi: 'व्यवसाय के मालिक/प्रमोटर का आधिकारिक फोटो पहचान पत्र।'
      },
      {
        id: 'doc-mud-2',
        scheme_id: 'scheme-pm-mudra',
        document_name_en: 'Proof of Business Address & Registration / Udyam Certificate',
        document_name_hi: 'व्यवसाय के पते का प्रमाण व उद्यम पंजीकरण प्रमाण पत्र',
        is_mandatory: true,
        description_en: 'Udyam Registration Certificate, trade license, or electricity bill of enterprise.',
        description_hi: 'उद्यम पंजीकरण प्रमाणपत्र, ट्रेड लाइसेंस, अथवा दुकान का बिजली बिल।'
      },
      {
        id: 'doc-mud-3',
        scheme_id: 'scheme-pm-mudra',
        document_name_en: 'Bank Account Statements for last 6 months',
        document_name_hi: 'पिछले 6 महीनों का बैंक खाता विवरण',
        is_mandatory: true,
        description_en: 'To evaluate cash flow and transaction turnover.',
        description_hi: 'वित्तीय टर्नओवर और नकदी प्रवाह के मूल्यांकन हेतु।'
      },
      {
        id: 'doc-mud-4',
        scheme_id: 'scheme-pm-mudra',
        document_name_en: 'Business Project Report / Quotation for Machinery',
        document_name_hi: 'व्यापार परियोजना रिपोर्ट / मशीनरी का कोटेशन',
        is_mandatory: false,
        description_en: 'Required for Kishore and Tarun loans detailing projected sales and capital expense.',
        description_hi: 'किशोर और तरुण ऋणों के लिए आवश्यक जिसमें उपकरण लागत व अनुमानित आय का विवरण हो।'
      }
    ],
    official_portal_url: 'https://www.mudra.org.in',
    source_reference_url: 'https://www.mudra.org.in',
    verification_status: 'verified',
    application_mode: 'both',
    application_steps_en: [
      'Prepare your business proposal and estimate required capital (Shishu / Kishore / Tarun)',
      'Apply online via JanSamarth portal (jansamarth.in) or visit any commercial / rural bank / NBFC',
      'Submit Aadhaar, PAN, Udyam registration, and quotation for machinery or stock',
      'Bank assesses project viability and sanctions loan within prescribed timelines',
      'MUDRA Card is issued for working capital withdrawals; term loan disbursed to supplier directly'
    ],
    application_steps_hi: [
      'अपनी व्यापार योजना तैयार करें और आवश्यक पूंजी (शिशु / किशोर / तरुण) का आकलन करें',
      'जनसमर्थ पोर्टल (jansamarth.in) पर ऑनलाइन आवेदन करें या किसी भी बैंक/एनबीएफसी शाखा में जाएं',
      'आधार, पैन, उद्यम पंजीकरण और आवश्यक सामान/मशीनरी का कोटेशन जमा करें',
      'बैंक द्वारा प्रोजेक्ट की व्यवहार्यता का मूल्यांकन और निर्धारित समय सीमा में ऋण स्वीकृति',
      'कार्यशील पूंजी हेतु मुद्रा कार्ड जारी किया जाता है तथा उपकरण ऋण सीधे विक्रेता को हस्तांतरित होता है'
    ],
    tags: ['MSME', 'Business Loan', 'Startup', 'MUDRA', 'Self Employment'],
    last_verified_date: '2024-07-23'
  },
  {
    id: 'scheme-pmkvy',
    slug: 'pm-kaushal-vikas-yojana',
    code: 'PMKVY',
    name_en: 'PMKVY 4.0 (Pradhan Mantri Kaushal Vikas Yojana)',
    name_hi: 'पीएमकेवीवाई 4.0 (प्रधानमंत्री कौशल विकास योजना)',
    ministry_en: 'Ministry of Skill Development and Entrepreneurship',
    ministry_hi: 'कौशल विकास एवं उद्यमिता मंत्रालय',
    category: 'education',
    tagline_en: 'Free industry-aligned skill training, NSQF certification, and placement assistance for Indian youth.',
    tagline_hi: 'भारतीय युवाओं के लिए निःशुल्क उद्योग-उन्मुख कौशल प्रशिक्षण, NSQF प्रमाणन और रोजगार सहायता।',
    summary_en: 'Flagship skill certification scheme providing industry-relevant training, upskilling, and Recognition of Prior Learning (RPL) to school/college dropouts and unemployed youth in future-ready domains like Industry 4.0, AI, Green Energy, and Healthcare.',
    summary_hi: 'कौशल विकास मंत्रालय की प्रमुख योजना जो स्कूल/कॉलेज छोड़ चुके युवाओं तथा बेरोजगारों को आधुनिक क्षेत्रों (इंडस्ट्री 4.0, एआई, ग्रीन एनर्जी, स्वास्थ्य) में निःशुल्क कौशल प्रशिक्षण व प्रमाणन देती है।',
    benefits_en: [
      '100% free training and government assessment without any fee',
      'Government-recognized National Skills Qualifications Framework (NSQF) certification',
      'Monetary reward/stipend upon successful completion and assessment',
      'Apprenticeship and job placement facilitation through Skill India Digital portal'
    ],
    benefits_hi: [
      'बिना किसी शुल्क के 100% निःशुल्क सरकारी प्रशिक्षण और मूल्यांकन',
      'सरकार द्वारा मान्यता प्राप्त राष्ट्रीय कौशल योग्यता फ्रेमवर्क (NSQF) प्रमाणपत्र',
      'सफल प्रशिक्षण और मूल्यांकन उपरांत मौद्रिक स्टाइपेंड/प्रोत्साहन',
      'स्किल इंडिया डिजिटल पोर्टल के माध्यम से अप्रेंटिसशिप और रोजगार समन्वय'
    ],
    financial_benefit_amount: 'Free Skill Training + Certification',
    structured_rules: {
      min_age: 15,
      max_age: 45,
      unevaluated_conditions_en: [
        'Targeted primarily at unemployed youth or school/college dropouts seeking technical upskilling',
        'Mandatory Aadhaar-authenticated attendance (AEBAS) at accredited training center'
      ],
      unevaluated_conditions_hi: [
        'तकनीकी कौशल चाहने वाले बेरोजगार युवाओं अथवा स्कूल/कॉलेज छोड़ चुके छात्रों के लिए',
        'प्रत्यायित प्रशिक्षण केंद्र पर आधार आधारित बायोमेट्रिक उपस्थिति (AEBAS) अनिवार्य'
      ],
      other_criteria_en: [
        'Indian citizen with valid photo identification and bank account'
      ],
      other_criteria_hi: [
        'वैध पहचान पत्र और बैंक खाते वाला भारतीय नागरिक'
      ]
    },
    documents: [
      {
        id: 'doc-pmkvy-1',
        scheme_id: 'scheme-pmkvy',
        document_name_en: 'Aadhaar Card',
        document_name_hi: 'आधार कार्ड',
        is_mandatory: true,
        description_en: 'Mandatory identification for AEBAS biometric attendance and DigiLocker skill card.',
        description_hi: 'बायोमेट्रिक उपस्थिति और डिजिलॉकर स्किल कार्ड हेतु अनिवार्य आधार।'
      },
      {
        id: 'doc-pmkvy-2',
        scheme_id: 'scheme-pmkvy',
        document_name_en: 'Bank Account Passbook (Aadhaar Seeded)',
        document_name_hi: 'बैंक खाता पासबुक (आधार सीडेड)',
        is_mandatory: true,
        description_en: 'To disburse completion stipend directly via DBT.',
        description_hi: 'डीबीटी के माध्यम से प्रशिक्षण समापन स्टाइपेंड प्राप्त करने हेतु।'
      },
      {
        id: 'doc-pmkvy-3',
        scheme_id: 'scheme-pmkvy',
        document_name_en: 'Educational Qualification Certificate / School Leaving Proof',
        document_name_hi: 'शैक्षणिक योग्यता प्रमाण पत्र / स्कूल छोड़ने का प्रमाण',
        is_mandatory: false,
        description_en: 'Prior educational record for course entry level matching.',
        description_hi: 'पाठ्यक्रम के प्रवेश स्तर से मिलान के लिए शैक्षणिक रिकॉर्ड।'
      }
    ],
    official_portal_url: 'https://www.skillindiadigital.gov.in',
    source_reference_url: 'https://www.pmkvyofficial.org',
    verification_status: 'verified',
    application_mode: 'both',
    application_steps_en: [
      'Register on Skill India Digital portal (skillindiadigital.gov.in) with Aadhaar OTR',
      'Explore available skill courses and sectors near your location',
      'Select accredited PMKVY training center and batch',
      'Undergo hands-on classroom and lab training with AEBAS attendance',
      'Pass external assessment by Sector Skill Council (SSC) evaluator',
      'Download digital NSQF certificate and Skill India Card from DigiLocker'
    ],
    application_steps_hi: [
      'आधार ओटीआर के साथ स्किल इंडिया डिजिटल पोर्टल (skillindiadigital.gov.in) पर पंजीकरण करें',
      'अपने निकटतम उपलब्ध कौशल पाठ्यक्रमों और क्षेत्रों को खोजें',
      'संबद्ध पीएमकेवीवाई प्रशिक्षण केंद्र और बैच का चयन करें',
      'बायोमेट्रिक उपस्थिति के साथ व्यावहारिक कक्षा और लैब प्रशिक्षण प्राप्त करें',
      'सेक्टर स्किल काउंसिल (SSC) के मूल्यांकनकर्ता द्वारा आयोजित परीक्षा उत्तीर्ण करें',
      'डिजिलॉकर से डिजिटल NSQF प्रमाणपत्र और स्किल इंडिया कार्ड डाउनलोड करें'
    ],
    tags: ['Skill Training', 'Youth', 'NSQF', 'Certification', 'Employment'],
    last_verified_date: '2024-05-10'
  }
];
