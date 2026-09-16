-- ==============================================================================
-- BHARAT SAHAYAK - FULL 9 SCHEMES AND DOCUMENTS SEED
-- ==============================================================================

INSERT INTO public.schemes (
    id, slug, code, name_en, name_hi, ministry_en, ministry_hi, category,
    tagline_en, tagline_hi, summary_en, summary_hi, benefits_en, benefits_hi,
    financial_benefit_amount, structured_rules, official_portal_url,
    application_mode, application_steps_en, application_steps_hi, tags, last_verified_date
) VALUES (
    'scheme-pm-kisan', 'pm-kisan', 'PM-KISAN',
    'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)', 'पीएम-किसान (प्रधानमंत्री किसान सम्मान निधि)',
    'Ministry of Agriculture & Farmers Welfare', 'कृषि एवं किसान कल्याण मंत्रालय',
    'agriculture', 'Direct income support of ₹6,000 per year for landholding farmer families.', 'भूमिधारी किसान परिवारों के लिए प्रति वर्ष ₹6,000 की प्रत्यक्ष आय सहायता।',
    'PM-KISAN provides income support of ₹6,000 per year in three equal four-monthly installments of ₹2,000 directly into the Aadhaar-seeded bank accounts of eligible farmer families.', 'पीएम-किसान योजना के तहत पात्र किसान परिवारों को प्रति वर्ष ₹6,000 की वित्तीय सहायता ₹2,000 की तीन समान किश्तों में सीधे बैंक खातों में दी जाती है।',
    ARRAY['₹6,000 annual financial benefit in 3 four-monthly installments of ₹2,000', 'Direct Benefit Transfer (DBT) straight to Aadhaar-linked bank accounts', 'Zero intermediaries and transparent tracking via PM-KISAN portal', 'Coverage for small and marginal landholding farmer families']::TEXT[], ARRAY['₹6,000 वार्षिक वित्तीय लाभ ₹2,000 की 3 चौमाही किश्तों में', 'आधार से जुड़े बैंक खातों में सीधा लाभ हस्तांतरण (DBT)', 'शून्य बिचौलिया और पीएम-किसान पोर्टल के माध्यम से पारदर्शी ट्रैकिंग', 'छोटे और सीमांत भूमिधारक किसान परिवारों के लिए व्यापक कवरेज']::TEXT[],
    '₹6,000 / year',
    '{"min_age":18,"occupations":["Farmer","Agriculture","Cultivator"],"requires_landowner":true,"max_land_acres":5,"other_criteria_en":["Family must hold cultivable land in their name","Institutional landholders and serving/retired govt employees paying income tax are excluded"],"other_criteria_hi":["परिवार के नाम पर कृषि योग्य भूमि का स्वामित्व होना चाहिए","संस्थागत भूस्वामी और आयकर देने वाले सेवारत/सेवानिवृत्त सरकारी कर्मचारी बहिष्कृत हैं"]}'::jsonb,
    'https://pmkisan.gov.in', 'online',
    ARRAY['Visit the official PM-KISAN portal (pmkisan.gov.in)', 'Click on "Farmers Corner" and select "New Farmer Registration"', 'Enter Aadhaar Number, select State, and verify with Mobile OTP', 'Fill in land details (Khasra/Khatauni number) and bank account details', 'Submit registration and note down the Farmer Application Reference ID', 'Complete mandatory biometric or OTP-based e-KYC on the portal']::TEXT[], ARRAY['आधिकारिक पीएम-किसान पोर्टल (pmkisan.gov.in) पर जाएं', '"फार्मर्स कॉर्नर" पर क्लिक करें और "नया किसान पंजीकरण" चुनें', 'आधार नंबर दर्ज करें, राज्य चुनें और मोबाइल ओटीपी से सत्यापित करें', 'भूमि का विवरण (खसरा/खतौनी संख्या) और बैंक खाते का विवरण भरें', 'पंजीकरण सबमिट करें और किसान आवेदन संदर्भ संख्या नोट करें', 'पोर्टल पर अनिवार्य बायोमेट्रिक या ओटीपी आधारित ई-केवाईसी पूर्ण करें']::TEXT[],
    ARRAY['Farmers', 'Income Support', 'Agriculture', 'DBT', 'Central Sector']::TEXT[], '2026-03-01'
) ON CONFLICT (id) DO UPDATE SET
    name_en = EXCLUDED.name_en,
    name_hi = EXCLUDED.name_hi,
    benefits_en = EXCLUDED.benefits_en,
    benefits_hi = EXCLUDED.benefits_hi,
    structured_rules = EXCLUDED.structured_rules;

INSERT INTO public.scheme_documents (
    id, scheme_id, document_name_en, document_name_hi, is_mandatory,
    description_en, description_hi, how_to_procure_en, how_to_procure_hi
) VALUES (
    'doc-pmk-1', 'scheme-pm-kisan',
    'Aadhaar Card', 'आधार कार्ड',
    true,
    'Aadhaar number seeded with mobile and bank account for DBT verification.', 'डीबीटी सत्यापन के लिए मोबाइल और बैंक खाते से जुड़ा आधार कार्ड।',
    'Download e-Aadhaar from uidai.gov.in or visit closest Aadhaar Seva Kendra.', 'uidai.gov.in से ई-आधार डाउनलोड करें या निकटतम आधार सेवा केंद्र पर जाएं।'
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.scheme_documents (
    id, scheme_id, document_name_en, document_name_hi, is_mandatory,
    description_en, description_hi, how_to_procure_en, how_to_procure_hi
) VALUES (
    'doc-pmk-2', 'scheme-pm-kisan',
    'Land Ownership Records (Khatauni / RoR)', 'भूमि स्वामित्व रिकॉर्ड (खतौनी / जमाबंदी)',
    true,
    'Official revenue record proving legal ownership of cultivable land.', 'कृषि योग्य भूमि के कानूनी स्वामित्व को प्रमाणित करने वाला राजस्व रिकॉर्ड।',
    'Obtain from your State Bhulekh / Land Records portal or Tehsil / Revenue Office.', 'अपने राज्य के भूलेख पोर्टल या तहसील/राजस्व कार्यालय से प्राप्त करें।'
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.scheme_documents (
    id, scheme_id, document_name_en, document_name_hi, is_mandatory,
    description_en, description_hi, how_to_procure_en, how_to_procure_hi
) VALUES (
    'doc-pmk-3', 'scheme-pm-kisan',
    'Bank Account Passbook (Aadhaar Seeded)', 'बैंक खाता पासबुक (आधार सीडेड)',
    true,
    'Active savings account copy with IFSC code and Aadhaar linkage proof.', 'आईएफएससी कोड और आधार लिंक प्रमाण के साथ सक्रिय बचत बैंक खाता पासबुक।',
    'Request passbook update from your local bank branch and confirm NPCI mapping.', 'अपनी बैंक शाखा से पासबुक अपडेट कराएं और एनपीसीआई मैपिंग की पुष्टि करें।'
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.scheme_documents (
    id, scheme_id, document_name_en, document_name_hi, is_mandatory,
    description_en, description_hi, how_to_procure_en, how_to_procure_hi
) VALUES (
    'doc-pmk-4', 'scheme-pm-kisan',
    'Active Mobile Number for OTP', 'ओटीपी के लिए सक्रिय मोबाइल नंबर',
    true,
    'Mobile number linked to Aadhaar for e-KYC and status notifications.', 'ई-केवाईसी और स्थिति सूचनाओं के लिए आधार से जुड़ा मोबाइल नंबर।',
    'Verify mobile linkage on myAadhaar portal.', 'myAadhaar पोर्टल पर मोबाइल लिंकिंग सत्यापित करें।'
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.schemes (
    id, slug, code, name_en, name_hi, ministry_en, ministry_hi, category,
    tagline_en, tagline_hi, summary_en, summary_hi, benefits_en, benefits_hi,
    financial_benefit_amount, structured_rules, official_portal_url,
    application_mode, application_steps_en, application_steps_hi, tags, last_verified_date
) VALUES (
    'scheme-pm-jay', 'pm-jay', 'PM-JAY',
    'Ayushman Bharat PM-JAY (Pradhan Mantri Jan Arogya Yojana)', 'आयुष्मान भारत पीएम-जेएवाई (प्रधानमंत्री जन आरोग्य योजना)',
    'Ministry of Health and Family Welfare', 'स्वास्थ्य एवं परिवार कल्याण मंत्रालय',
    'health', 'Cashless health insurance coverage up to ₹5,00,000 per family per year.', 'प्रति परिवार प्रति वर्ष ₹5,00,000 तक का कैशलेस स्वास्थ्य बीमा कवर।',
    'PM-JAY is the world’s largest government-funded healthcare assurance scheme providing a health cover of ₹5 lakh per family per year for secondary and tertiary care hospitalization across empanelled public and private hospitals in India.', 'पीएम-जेएवाई दुनिया की सबसे बड़ी सरकारी स्वास्थ्य आश्वासन योजना है, जो भारत के सभी सूचीबद्ध सरकारी और निजी अस्पतालों में द्वितीयक और तृतीयक देखभाल के लिए प्रति परिवार प्रति वर्ष ₹5 लाख तक का कैशलेस कवर प्रदान करती है।',
    ARRAY['₹5,00,000 cashless and paperless hospitalization cover per family per year', 'Covers 1,900+ medical and surgical procedures across 27 specialties', 'Pre-existing diseases covered from day one without waiting periods', 'Portability across 28,000+ empanelled hospitals across India']::TEXT[], ARRAY['प्रति परिवार प्रति वर्ष ₹5,00,000 तक का कैशलेस और पेपरलेस अस्पताल भर्ती कवर', '27 विशिष्टताओं में 1,900+ चिकित्सा और सर्जिकल प्रक्रियाओं का कवरेज', 'पहले दिन से ही पहले से मौजूद बीमारियों का पूर्ण कवरेज बिना किसी प्रतीक्षा अवधि के', 'भारत भर के 28,000+ सूचीबद्ध अस्पतालों में राष्ट्रीय पोर्टेबिलिटी']::TEXT[],
    '₹5,00,000 / year cover',
    '{"min_age":0,"requires_bpl":true,"max_annual_income":250000,"other_criteria_en":["Targeted primarily at deprived households identified in SECC 2011 or NFSA ration card lists","Senior citizens aged 70+ now eligible for Ayushman Vay Vandana universal top-up cover"],"other_criteria_hi":["SECC 2011 या राष्ट्रीय खाद्य सुरक्षा अधिनियम (NFSA) राशन कार्ड सूची में शामिल परिवार","70 वर्ष या उससे अधिक आयु के सभी वरिष्ठ नागरिक आयुष्मान वय वंदना कार्ड के लिए पात्र हैं"]}'::jsonb,
    'https://beneficiary.nha.gov.in', 'both',
    ARRAY['Visit National Health Authority Beneficiary portal (beneficiary.nha.gov.in)', 'Log in with your Mobile Number and select "Beneficiary"', 'Search your family using State, Scheme, District, and Ration Card or Aadhaar Number', 'If name appears, click on "e-KYC" for the family member', 'Authenticate with Aadhaar OTP and upload live photo', 'Download your Ayushman Bharat Golden Card within minutes']::TEXT[], ARRAY['राष्ट्रीय स्वास्थ्य प्राधिकरण लाभार्थी पोर्टल (beneficiary.nha.gov.in) पर जाएं', 'मोबाइल नंबर से लॉगिन करें और "लाभार्थी" विकल्प चुनें', 'राज्य, योजना, जिला और राशन कार्ड या आधार संख्या से अपने परिवार को खोजें', 'नाम दिखने पर संबंधित सदस्य के लिए "e-KYC" पर क्लिक करें', 'आधार ओटीपी से प्रमाणित करें और लाइव फोटो अपलोड करें', 'सत्यापन उपरांत अपना आयुष्मान भारत गोल्डन कार्ड तुरंत डाउनलोड करें']::TEXT[],
    ARRAY['Health', 'Insurance', 'Hospitalization', 'Cashless', 'Ayushman']::TEXT[], '2026-03-01'
) ON CONFLICT (id) DO UPDATE SET
    name_en = EXCLUDED.name_en,
    name_hi = EXCLUDED.name_hi,
    benefits_en = EXCLUDED.benefits_en,
    benefits_hi = EXCLUDED.benefits_hi,
    structured_rules = EXCLUDED.structured_rules;

INSERT INTO public.scheme_documents (
    id, scheme_id, document_name_en, document_name_hi, is_mandatory,
    description_en, description_hi, how_to_procure_en, how_to_procure_hi
) VALUES (
    'doc-pmjay-1', 'scheme-pm-jay',
    'Aadhaar Card of all family members', 'परिवार के सभी सदस्यों का आधार कार्ड',
    true,
    'Mandatory individual identification for Ayushman Card generation.', 'आयुष्मान कार्ड निर्माण के लिए अनिवार्य व्यक्तिगत पहचान पत्र।',
    'Keep original Aadhaar cards ready for e-KYC verification.', 'ई-केवाईसी सत्यापन के लिए मूल आधार कार्ड तैयार रखें।'
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.scheme_documents (
    id, scheme_id, document_name_en, document_name_hi, is_mandatory,
    description_en, description_hi, how_to_procure_en, how_to_procure_hi
) VALUES (
    'doc-pmjay-2', 'scheme-pm-jay',
    'Ration Card (NFSA / BPL / Antyodaya)', 'राशन कार्ड (एनएफएसए / बीपीएल / अंत्योदय)',
    true,
    'Proof of family composition and socio-economic eligibility.', 'परिवार संरचना और सामाजिक-आर्थिक पात्रता का आधिकारिक प्रमाण।',
    'Issued by State Food and Civil Supplies Department.', 'राज्य के खाद्य एवं नागरिक आपूर्ति विभाग द्वारा जारी।'
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.scheme_documents (
    id, scheme_id, document_name_en, document_name_hi, is_mandatory,
    description_en, description_hi, how_to_procure_en, how_to_procure_hi
) VALUES (
    'doc-pmjay-3', 'scheme-pm-jay',
    'Mobile Number', 'मोबाइल नंबर',
    true,
    'For OTP verification and delivery of digital Ayushman card.', 'ओटीपी सत्यापन और डिजिटल आयुष्मान कार्ड प्राप्त करने हेतु।',
    '', ''
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.schemes (
    id, slug, code, name_en, name_hi, ministry_en, ministry_hi, category,
    tagline_en, tagline_hi, summary_en, summary_hi, benefits_en, benefits_hi,
    financial_benefit_amount, structured_rules, official_portal_url,
    application_mode, application_steps_en, application_steps_hi, tags, last_verified_date
) VALUES (
    'scheme-css-scholarship', 'central-sector-scholarship', 'CSSS',
    'Central Sector Scheme of Scholarship for College and University Students', 'कॉलेज और विश्वविद्यालय के छात्रों के लिए केंद्रीय क्षेत्र छात्रवृत्ति योजना',
    'Ministry of Education (Department of Higher Education)', 'शिक्षा मंत्रालय (उच्च शिक्षा विभाग)',
    'education', '₹12,000 to ₹20,000 annual scholarship for merit-cum-means undergraduate & postgraduate students.', 'मेधावी स्नातक और स्नातकोत्तर छात्रों के लिए ₹12,000 से ₹20,000 तक की वार्षिक छात्रवृत्ति।',
    'Provides financial assistance to meritorious students from economically weaker sections for pursuing higher education in recognized colleges and universities across India.', 'देश भर के मान्यता प्राप्त कॉलेजों और विश्वविद्यालयों में उच्च शिक्षा प्राप्त करने के लिए आर्थिक रूप से कमजोर वर्गों के मेधावी छात्रों को वित्तीय सहायता प्रदान करता है।',
    ARRAY['₹12,000 per annum for the first three years of Undergraduate studies', '₹20,000 per annum for Postgraduate studies and professional courses (4th/5th year)', 'Direct disbursement via National Scholarship Portal (NSP) DBT', 'Renewable every year based on academic progression (50%+ marks)']::TEXT[], ARRAY['स्नातक अध्ययन के पहले तीन वर्षों के लिए ₹12,000 प्रति वर्ष', 'स्नातकोत्तर अध्ययन और व्यावसायिक पाठ्यक्रमों (4थे/5वें वर्ष) के लिए ₹20,000 प्रति वर्ष', 'राष्ट्रीय छात्रवृत्ति पोर्टल (NSP) के माध्यम से सीधा डीबीटी हस्तांतरण', 'शैक्षणिक प्रगति (50%+ अंक) के आधार पर प्रत्येक वर्ष नवीकरणीय']::TEXT[],
    '₹12,000 - ₹20,000 / year',
    '{"min_age":17,"max_age":25,"max_annual_income":450000,"min_education":"12th Pass","other_criteria_en":["Above 80th percentile in Class 12 board examination in relevant stream","Enrolled in regular, full-time Degree course in recognized college/university","Not receiving any other Central or State government scholarship"],"other_criteria_hi":["संबंधित स्ट्रीम में कक्षा 12 बोर्ड परीक्षा में 80वें पर्सेंटाइल से ऊपर अंक","मान्यता प्राप्त कॉलेज/विश्वविद्यालय में नियमित, पूर्णकालिक डिग्री पाठ्यक्रम में नामांकित","किसी अन्य केंद्र या राज्य सरकार की छात्रवृत्ति प्राप्त नहीं कर रहा हो"]}'::jsonb,
    'https://scholarships.gov.in', 'online',
    ARRAY['Register on National Scholarship Portal (scholarships.gov.in) with OTR (One Time Registration)', 'Authenticate with Aadhaar face-auth or mobile OTP', 'Select Central Sector Scheme of Scholarship (Higher Education)', 'Enter Class 12 board roll number, institute AISHE code, and course details', 'Upload Income Certificate, Marks Sheet, and Bonafide document', 'Submit application and track Institute & District verification on NSP']::TEXT[], ARRAY['ओटीआर (वन टाइम रजिस्ट्रेशन) के साथ नेशनल स्कॉलरशिप पोर्टल (scholarships.gov.in) पर रजिस्टर करें', 'आधार फेस-ऑथ या मोबाइल ओटीपी से प्रमाणीकरण करें', 'सेंट्रल सेक्टर स्कीम ऑफ स्कॉलरशिप (उच्च शिक्षा) का चयन करें', 'कक्षा 12 बोर्ड रोल नंबर, संस्थान का AISHE कोड और पाठ्यक्रम विवरण दर्ज करें', 'आय प्रमाण पत्र, अंकतालिका और बोनाफाइड दस्तावेज अपलोड करें', 'आवेदन सबमिट करें और NSP पर संस्थान तथा जिला स्तरीय सत्यापन को ट्रैक करें']::TEXT[],
    ARRAY['Education', 'Scholarship', 'College', 'Students', 'Higher Education']::TEXT[], '2026-03-01'
) ON CONFLICT (id) DO UPDATE SET
    name_en = EXCLUDED.name_en,
    name_hi = EXCLUDED.name_hi,
    benefits_en = EXCLUDED.benefits_en,
    benefits_hi = EXCLUDED.benefits_hi,
    structured_rules = EXCLUDED.structured_rules;

INSERT INTO public.scheme_documents (
    id, scheme_id, document_name_en, document_name_hi, is_mandatory,
    description_en, description_hi, how_to_procure_en, how_to_procure_hi
) VALUES (
    'doc-css-1', 'scheme-css-scholarship',
    'Class 12 Marks Sheet', 'कक्षा 12वीं की अंकतालिका',
    true,
    'Proof of scoring above 80th percentile in the respective state board.', 'संबंधित राज्य बोर्ड में 80वें पर्सेंटाइल से अधिक अंक प्राप्त करने का प्रमाण।',
    'Issued by CBSE / CISCE / State Board of Education.', 'सीबीएसई / सीआईएससीई / राज्य शिक्षा बोर्ड द्वारा जारी।'
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.scheme_documents (
    id, scheme_id, document_name_en, document_name_hi, is_mandatory,
    description_en, description_hi, how_to_procure_en, how_to_procure_hi
) VALUES (
    'doc-css-2', 'scheme-css-scholarship',
    'Annual Family Income Certificate (< ₹4.5 Lakh)', 'वार्षिक पारिवारिक आय प्रमाण पत्र (< ₹4.5 लाख)',
    true,
    'Certified document by competent revenue authority stating annual family income.', 'सक्षम राजस्व प्राधिकारी द्वारा प्रमाणित पारिवारिक वार्षिक आय प्रमाण पत्र।',
    'Apply at Tehsil / e-District portal.', 'तहसील / ई-डिस्ट्रिक्ट पोर्टल पर आवेदन करें।'
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.scheme_documents (
    id, scheme_id, document_name_en, document_name_hi, is_mandatory,
    description_en, description_hi, how_to_procure_en, how_to_procure_hi
) VALUES (
    'doc-css-3', 'scheme-css-scholarship',
    'College Admission Fee Receipt & Bonafide Certificate', 'कॉलेज प्रवेश शुल्क रसीद और बोनाफाइड प्रमाणपत्र',
    true,
    'Proof of regular admission in a recognized degree college.', 'मान्यता प्राप्त डिग्री कॉलेज में नियमित प्रवेश का प्रमाण।',
    '', ''
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.scheme_documents (
    id, scheme_id, document_name_en, document_name_hi, is_mandatory,
    description_en, description_hi, how_to_procure_en, how_to_procure_hi
) VALUES (
    'doc-css-4', 'scheme-css-scholarship',
    'Student Bank Account Details (Aadhaar Seeded)', 'छात्र का बैंक खाता विवरण (आधार सीडेड)',
    true,
    'Account in student name with active NPCI Aadhaar bridge.', 'सक्रिय एनपीसीआई आधार ब्रिज के साथ छात्र के नाम पर बैंक खाता।',
    '', ''
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.schemes (
    id, slug, code, name_en, name_hi, ministry_en, ministry_hi, category,
    tagline_en, tagline_hi, summary_en, summary_hi, benefits_en, benefits_hi,
    financial_benefit_amount, structured_rules, official_portal_url,
    application_mode, application_steps_en, application_steps_hi, tags, last_verified_date
) VALUES (
    'scheme-pm-svanidhi', 'pm-svanidhi', 'PM-SVANidhi',
    'PM SVANidhi (PM Street Vendor’s AtmaNirbhar Nidhi)', 'पीएम स्वनिधि (प्रधानमंत्री स्ट्रीट वेंडर्स आत्मनिर्भर निधि)',
    'Ministry of Housing and Urban Affairs', 'आवासन और शहरी कार्य मंत्रालय',
    'business_msme', 'Affordable working capital collateral-free loans up to ₹50,000 with 7% interest subsidy.', '7% ब्याज सब्सिडी के साथ ₹50,000 तक का किफायती कार्यशील पूंजी ऋण।',
    'Special micro-credit facility empowering urban and peri-urban street vendors to restart their livelihoods through formal working capital credit of ₹10,000 (1st tranche), ₹20,000 (2nd tranche), and ₹50,000 (3rd tranche).', 'शहरी और अर्ध-शहरी रेहड़ी-पटरी विक्रेताओं (स्ट्रीट वेंडर्स) को ₹10,000 (पहला चरण), ₹20,000 (दूसरा चरण) और ₹50,000 (तीसरा चरण) का कार्यशील पूंजी ऋण प्रदान करने वाली विशेष माइक्रो-क्रेडिट योजना।',
    ARRAY['1st Tranche loan up to ₹10,000 with 1-year tenure; upgrades to ₹20,000 and ₹50,000 upon timely repayment', '7% per annum interest subsidy credited directly to bank account on quarterly basis', 'Cashback incentives up to ₹1,200/year on digital transactions (₹100/month)', 'No collateral or processing fees required']::TEXT[], ARRAY['1 वर्ष की अवधि के लिए ₹10,000 तक का पहला ऋण; समय पर चुकाने पर ₹20,000 और ₹50,000 की वृद्धि', 'तिमाही आधार पर सीधे बैंक खाते में जमा होने वाली 7% प्रति वर्ष ब्याज सब्सिडी', 'डिजिटल लेनदेन पर प्रति वर्ष ₹1,200 तक का कैशबैक प्रोत्साहन (₹100/माह)', 'किसी भी प्रकार की गारंटी (कोलैटरल) या प्रोसेसिंग शुल्क की आवश्यकता नहीं']::TEXT[],
    '₹10,000 - ₹50,000 loan + 7% subsidy',
    '{"min_age":18,"rural_urban":"urban","is_street_vendor":true,"occupations":["Street Vendor","Hawker","Thela Wala","Vegetable Seller","Fruit Seller","Cobbler","Artisan"],"other_criteria_en":["Vending in urban/semi-urban areas with Certificate of Vending (CoV) or Identity Card issued by ULB","Vendors without CoV can obtain a Letter of Recommendation (LoR) from Town Vending Committee (TVC)"],"other_criteria_hi":["शहरी/अर्ध-शहरी क्षेत्रों में नगर निकाय (ULB) द्वारा जारी वेंडिंग प्रमाण पत्र (CoV) या पहचान पत्र","बिना CoV वाले विक्रेता नगर वेंडिंग कमेटी (TVC) से अनुशंसा पत्र (LoR) प्राप्त कर सकते हैं"]}'::jsonb,
    'https://pmsvanidhi.mohua.gov.in', 'both',
    ARRAY['Open PM SVANidhi portal (pmsvanidhi.mohua.gov.in) or visit nearest CSC/Banking Correspondent', 'Verify mobile number linked with Aadhaar via OTP', 'Select Vending Category (CoV holder or LoR applicant)', 'Select preferred Lending Institution (Public Bank, Private Bank, NBFC or MFI)', 'Submit digital application form with bank details', 'Loan is sanctioned and disbursed directly into your bank account within 7-15 days']::TEXT[], ARRAY['पीएम स्वनिधि पोर्टल (pmsvanidhi.mohua.gov.in) खोलें या निकटतम सीएससी / बैंक मित्र पर जाएं', 'ओटीपी के माध्यम से आधार से जुड़े मोबाइल नंबर का सत्यापन करें', 'वेंडिंग श्रेणी चुनें (CoV धारक या LoR आवेदक)', 'अपनी पसंदीदा ऋणदाता संस्था (सरकारी बैंक, निजी बैंक, एनबीएफसी या एमएफआई) का चयन करें', 'बैंक विवरण के साथ डिजिटल आवेदन पत्र जमा करें', 'ऋण स्वीकृत होकर 7-15 दिनों के भीतर सीधे आपके बैंक खाते में जमा हो जाता है']::TEXT[],
    ARRAY['Street Vendors', 'Working Capital', 'Loan', 'Subsidy', 'Urban Livelihood']::TEXT[], '2026-03-01'
) ON CONFLICT (id) DO UPDATE SET
    name_en = EXCLUDED.name_en,
    name_hi = EXCLUDED.name_hi,
    benefits_en = EXCLUDED.benefits_en,
    benefits_hi = EXCLUDED.benefits_hi,
    structured_rules = EXCLUDED.structured_rules;

INSERT INTO public.scheme_documents (
    id, scheme_id, document_name_en, document_name_hi, is_mandatory,
    description_en, description_hi, how_to_procure_en, how_to_procure_hi
) VALUES (
    'doc-sv-1', 'scheme-pm-svanidhi',
    'Certificate of Vending (CoV) or Letter of Recommendation (LoR)', 'वेंडिंग प्रमाणपत्र (CoV) या अनुशंसा पत्र (LoR)',
    true,
    'Proof of street vending activity issued by Urban Local Body / Municipality.', 'शहरी स्थानीय निकाय / नगर पालिका द्वारा जारी रेहड़ी-पटरी वेंडिंग का आधिकारिक प्रमाण।',
    'Issued by your local Municipal Corporation / Council or apply on PM SVANidhi portal for LoR.', 'अपने स्थानीय नगर निगम / पालिका से प्राप्त करें या LoR के लिए पोर्टल पर आवेदन करें।'
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.scheme_documents (
    id, scheme_id, document_name_en, document_name_hi, is_mandatory,
    description_en, description_hi, how_to_procure_en, how_to_procure_hi
) VALUES (
    'doc-sv-2', 'scheme-pm-svanidhi',
    'Aadhaar Card linked with Mobile', 'मोबाइल से जुड़ा आधार कार्ड',
    true,
    'Required for e-KYC and digital verification.', 'ई-केवाईसी और डिजिटल सत्यापन के लिए आवश्यक।',
    '', ''
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.scheme_documents (
    id, scheme_id, document_name_en, document_name_hi, is_mandatory,
    description_en, description_hi, how_to_procure_en, how_to_procure_hi
) VALUES (
    'doc-sv-3', 'scheme-pm-svanidhi',
    'Bank Account Passbook / Statement', 'बैंक खाता पासबुक / विवरण',
    true,
    'Savings bank account where loan amount will be disbursed directly.', 'बचत बैंक खाता जिसमें ऋण राशि सीधे हस्तांतरित की जाएगी।',
    '', ''
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.schemes (
    id, slug, code, name_en, name_hi, ministry_en, ministry_hi, category,
    tagline_en, tagline_hi, summary_en, summary_hi, benefits_en, benefits_hi,
    financial_benefit_amount, structured_rules, official_portal_url,
    application_mode, application_steps_en, application_steps_hi, tags, last_verified_date
) VALUES (
    'scheme-pmuy-ujjwala', 'pmuy-ujjwala-2', 'PMUY',
    'Pradhan Mantri Ujjwala Yojana (PMUY 2.0)', 'प्रधानमंत्री उज्ज्वला योजना (पीएमयूवाई 2.0)',
    'Ministry of Petroleum and Natural Gas', 'पेट्रोलियम और प्राकृतिक गैस मंत्रालय',
    'social_welfare', 'Deposit-free LPG connection with free first cylinder refill and hotplate stove for poor women.', 'गरीब महिलाओं के लिए मुफ्त पहले सिलेंडर और चूल्हे के साथ बिना सिक्योरिटी डिपॉजिट एलपीजी कनेक्शन।',
    'PMUY provides clean cooking fuel (LPG) to women from underprivileged households across India, reducing health hazards associated with smoke from burning biomass and firewood.', 'पीएमयूवाई भारत भर के वंचित परिवारों की वयस्क महिलाओं को स्वच्छ रसोई ईंधन (एलपीजी) प्रदान करती है, जिससे पारंपरिक चूल्हों के धुएं से होने वाली स्वास्थ्य हानियों से मुक्ति मिलती है।',
    ARRAY['Deposit-free 14.2 kg or 5 kg LPG connection in the name of an adult woman of the household', 'First LPG cylinder refill provided completely free of charge', 'Free hotplate (stove) provided along with safety rubber hose and regulator', 'Targeted subsidy of ₹300 per refill (up to 12 refills/year) transferred via DBT']::TEXT[], ARRAY['परिवार की वयस्क महिला के नाम पर बिना किसी जमानत राशि के 14.2 किग्रा या 5 किग्रा एलपीजी कनेक्शन', 'पहला एलपीजी सिलेंडर रिफिल पूरी तरह से निःशुल्क प्रदान किया जाता है', 'सुरक्षा रबर नली और रेगुलेटर के साथ निःशुल्क गैस चूल्हा (हॉटप्लेट)', 'डीबीटी के माध्यम से प्रति रिफिल ₹300 की लक्षित सब्सिडी (प्रति वर्ष 12 रिफिल तक)']::TEXT[],
    'Free Connection + ₹300/cylinder subsidy',
    '{"min_age":18,"gender":"female","requires_bpl":true,"other_criteria_en":["Applicant must be an adult woman (18+) belonging to poor/BPL household or priority social categories","No other existing LPG connection in the entire household (self-declaration required)","Migrant families can apply with self-declaration without domicile certificate"],"other_criteria_hi":["आवेदक गरीब/बीपीएल परिवार या प्राथमिकता श्रेणी से संबंधित 18 वर्ष से अधिक आयु की महिला होनी चाहिए","पूरे परिवार में पहले से कोई अन्य एलपीजी कनेक्शन नहीं होना चाहिए (स्व-घोषणा आवश्यक)","प्रवासी परिवार अधिवास प्रमाण पत्र के बिना स्व-घोषणा के साथ आवेदन कर सकते हैं"]}'::jsonb,
    'https://pmuy.gov.in', 'both',
    ARRAY['Visit official PMUY website (pmuy.gov.in) and select "Apply for New Ujjwala 2.0 Connection"', 'Choose your preferred Oil Marketing Company (Indane, Bharatgas, or HP Gas)', 'Fill in applicant details, family member Aadhaar numbers, and bank account details', 'Alternatively, collect and submit the simplified physical Ujjwala application form at nearest LPG distributor', 'Distributor inspects and verifies family eligibility', 'Collect free gas cylinder, regulator, hose pipe, and gas stove directly from the agency']::TEXT[], ARRAY['आधिकारिक पीएमयूवाई वेबसाइट (pmuy.gov.in) पर जाएं और "उज्ज्वला 2.0 नए कनेक्शन के लिए आवेदन करें" चुनें', 'अपनी पसंदीदा गैस कंपनी (इंडेन, भारतगैस, या एचपी गैस) चुनें', 'आवेदक का विवरण, परिवार के सदस्यों के आधार नंबर और बैंक खाता विवरण भरें', 'अथवा निकटतम गैस एजेंसी से फॉर्म लेकर भरकर आवश्यक दस्तावेजों के साथ जमा करें', 'गैस वितरक द्वारा पारिवारिक पात्रता की जांच और सत्यापन', 'एजेंसी से निःशुल्क गैस सिलेंडर, रेगुलेटर, सुरक्षा पाइप और गैस चूल्हा प्राप्त करें']::TEXT[],
    ARRAY['LPG', 'Women Empowerment', 'Clean Fuel', 'BPL', 'Subsidy']::TEXT[], '2026-03-01'
) ON CONFLICT (id) DO UPDATE SET
    name_en = EXCLUDED.name_en,
    name_hi = EXCLUDED.name_hi,
    benefits_en = EXCLUDED.benefits_en,
    benefits_hi = EXCLUDED.benefits_hi,
    structured_rules = EXCLUDED.structured_rules;

INSERT INTO public.scheme_documents (
    id, scheme_id, document_name_en, document_name_hi, is_mandatory,
    description_en, description_hi, how_to_procure_en, how_to_procure_hi
) VALUES (
    'doc-uj-1', 'scheme-pmuy-ujjwala',
    'Aadhaar Card of Woman Applicant', 'महिला आवेदक का आधार कार्ड',
    true,
    'Primary KYC identification for connection sanction.', 'कनेक्शन स्वीकृति के लिए प्राथमिक केवाईसी पहचान पत्र।',
    'Original Aadhaar card with biometric authentication at LPG distributorship.', 'गैस एजेंसी पर बायोमेट्रिक सत्यापन हेतु मूल आधार कार्ड प्रस्तुत करें।'
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.scheme_documents (
    id, scheme_id, document_name_en, document_name_hi, is_mandatory,
    description_en, description_hi, how_to_procure_en, how_to_procure_hi
) VALUES (
    'doc-uj-2', 'scheme-pmuy-ujjwala',
    'Ration Card / Family Composition Certificate', 'राशन कार्ड / परिवार संरचना दस्तावेज',
    true,
    'Proves family members to ensure no duplicate LPG connections exist in household.', 'यह सुनिश्चित करने के लिए परिवार के सदस्यों का विवरण कि घर में पहले से गैस कनेक्शन न हो।',
    '', ''
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.scheme_documents (
    id, scheme_id, document_name_en, document_name_hi, is_mandatory,
    description_en, description_hi, how_to_procure_en, how_to_procure_hi
) VALUES (
    'doc-uj-3', 'scheme-pmuy-ujjwala',
    'Bank Account Passbook (Aadhaar Seeded)', 'बैंक खाता पासबुक (आधार सीडेड)',
    true,
    'Account in the woman applicant’s name for receiving cylinder subsidy DBT.', 'सिलेंडर सब्सिडी डीबीटी प्राप्त करने के लिए महिला आवेदक के नाम पर बैंक खाता।',
    '', ''
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.schemes (
    id, slug, code, name_en, name_hi, ministry_en, ministry_hi, category,
    tagline_en, tagline_hi, summary_en, summary_hi, benefits_en, benefits_hi,
    financial_benefit_amount, structured_rules, official_portal_url,
    application_mode, application_steps_en, application_steps_hi, tags, last_verified_date
) VALUES (
    'scheme-sukanya-samriddhi', 'sukanya-samriddhi-account', 'SSA',
    'Sukanya Samriddhi Account (Beti Bachao Beti Padhao)', 'सुकन्या समृद्धि योजना (बेटी बचाओ बेटी पढ़ाओ)',
    'Ministry of Finance / Department of Posts', 'वित्त मंत्रालय / डाक विभाग',
    'social_welfare', 'High-interest sovereign savings scheme (8.2%) with triple tax exemption for girl children.', 'बालिकाओं के लिए 8.2% ब्याज दर और ट्रिपल टैक्स छूट वाली उच्च-रिटर्न बचत योजना।',
    'A government-backed small savings scheme designed specifically for parents of girl children to build a dedicated education and marriage corpus with highest sovereign interest rates and full Section 80C tax exemption.', 'बालिकाओं के भविष्य (शिक्षा और विवाह) को सुरक्षित करने के लिए शुरू की गई एक प्रमुख सरकारी बचत योजना, जो उच्चतम ब्याज दर (8.2%) और धारा 80C के तहत पूर्ण कर छूट प्रदान करती है।',
    ARRAY['Attractive government-guaranteed interest rate of 8.2% per annum (compounded annually)', 'Exempt-Exempt-Exempt (EEE) tax status under Section 80C, 10(10D)', 'Flexible deposit amount: minimum ₹250 to maximum ₹1,50,000 per financial year', 'Partial withdrawal up to 50% allowed for higher education after girl reaches 18 years']::TEXT[], ARRAY['वार्षिक 8.2% की आकर्षक और सरकारी गारंटीकृत ब्याज दर (वार्षिक चक्रवृद्धि)', 'आयकर अधिनियम की धारा 80C और 10(10D) के तहत पूर्ण कर छूट (EEE स्टेटस)', 'लचीली जमा राशि: प्रति वित्तीय वर्ष न्यूनतम ₹250 से अधिकतम ₹1,50,000 तक', 'बालिका के 18 वर्ष की आयु पूरी करने पर उच्च शिक्षा के लिए 50% तक आंशिक निकासी की अनुमति']::TEXT[],
    '8.2% p.a. sovereign interest',
    '{"min_age":0,"max_age":10,"gender":"female","requires_girl_child":true,"other_criteria_en":["Account can be opened by parents/legal guardians for a girl child below 10 years of age","Maximum 2 accounts per family (allowed for twins/triplets)"],"other_criteria_hi":["माता-पिता या कानूनी अभिभावक द्वारा 10 वर्ष से कम आयु की बालिका के लिए खोला जा सकता है","एक परिवार में अधिकतम 2 बालिकाओं के खाते (जुड़वां/तिड़वां बालिकाओं के मामले में छूट)"]}'::jsonb,
    'https://www.indiapost.gov.in', 'offline',
    ARRAY['Visit your nearest Post Office or authorized commercial bank branch (SBI, PNB, BoB, etc.)', 'Obtain and fill the Sukanya Samriddhi Account Opening Form (Form-1)', 'Attach girl child’s birth certificate and parent’s KYC documents', 'Deposit minimum opening amount of ₹250 in cash or cheque', 'Receive official Sukanya Samriddhi Passbook with account number', 'Set up standing instructions or IPPB digital deposits for regular annual contributions']::TEXT[], ARRAY['अपने निकटतम डाकघर (Post Office) या अधिकृत बैंक शाखा (SBI, PNB आदि) पर जाएं', 'सुकन्या समृद्धि खाता खोलने का फॉर्म (फॉर्म-1) प्राप्त कर भरें', 'बालिका का जन्म प्रमाण पत्र और माता-पिता के केवाईसी दस्तावेज संलग्न करें', 'नकद या चेक द्वारा न्यूनतम ₹250 की प्रारंभिक राशि जमा करें', 'खाता संख्या दर्ज सुकन्या समृद्धि पासबुक प्राप्त करें', 'नियमित वार्षिक बचत के लिए स्टैंडिंग इंस्ट्रक्शन या IPPB डिजिटल डिपॉजिट सक्रिय करें']::TEXT[],
    ARRAY['Girl Child', 'Savings', 'High Interest', 'Tax Free', 'Post Office']::TEXT[], '2026-03-01'
) ON CONFLICT (id) DO UPDATE SET
    name_en = EXCLUDED.name_en,
    name_hi = EXCLUDED.name_hi,
    benefits_en = EXCLUDED.benefits_en,
    benefits_hi = EXCLUDED.benefits_hi,
    structured_rules = EXCLUDED.structured_rules;

INSERT INTO public.scheme_documents (
    id, scheme_id, document_name_en, document_name_hi, is_mandatory,
    description_en, description_hi, how_to_procure_en, how_to_procure_hi
) VALUES (
    'doc-ssa-1', 'scheme-sukanya-samriddhi',
    'Birth Certificate of the Girl Child', 'बालिका का जन्म प्रमाण पत्र',
    true,
    'Official certificate proving date of birth issued by Municipal Registrar or Hospital.', 'नगर निगम या अस्पताल द्वारा जारी जन्म तिथि का आधिकारिक प्रमाण पत्र।',
    'Obtain from local Registrar of Births and Deaths or hospital.', 'जन्म एवं मृत्यु रजिस्ट्रार कार्यालय या संबंधित अस्पताल से प्राप्त करें।'
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.scheme_documents (
    id, scheme_id, document_name_en, document_name_hi, is_mandatory,
    description_en, description_hi, how_to_procure_en, how_to_procure_hi
) VALUES (
    'doc-ssa-2', 'scheme-sukanya-samriddhi',
    'Identity & Address Proof of Guardian (Aadhaar/PAN)', 'अभिभावक का पहचान एवं पता प्रमाण (आधार/पैन)',
    true,
    'KYC documents of the parent opening and managing the account.', 'खाता खोलने और संचालित करने वाले माता-पिता/अभिभावक के केवाईसी दस्तावेज।',
    '', ''
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.scheme_documents (
    id, scheme_id, document_name_en, document_name_hi, is_mandatory,
    description_en, description_hi, how_to_procure_en, how_to_procure_hi
) VALUES (
    'doc-ssa-3', 'scheme-sukanya-samriddhi',
    'Passport Size Photographs of Child & Guardian', 'बालिका और अभिभावक की पासपोर्ट आकार की तस्वीरें',
    true,
    '2 recent photographs for passbook issuance.', 'पासबुक जारी करने के लिए 2 हालिया पासपोर्ट साइज फोटो।',
    '', ''
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.schemes (
    id, slug, code, name_en, name_hi, ministry_en, ministry_hi, category,
    tagline_en, tagline_hi, summary_en, summary_hi, benefits_en, benefits_hi,
    financial_benefit_amount, structured_rules, official_portal_url,
    application_mode, application_steps_en, application_steps_hi, tags, last_verified_date
) VALUES (
    'scheme-pmay-gramin', 'pmay-gramin', 'PMAY-G',
    'PMAY-Gramin (Pradhan Mantri Awaas Yojana - Gramin)', 'पीएमएवाई-ग्रामीण (प्रधानमंत्री आवास योजना - ग्रामीण)',
    'Ministry of Rural Development', 'ग्रामीण विकास मंत्रालय',
    'housing', 'Financial assistance of ₹1.20 to ₹1.30 lakh for construction of pucca house in rural India.', 'ग्रामीण भारत में पक्के मकान के निर्माण के लिए ₹1.20 से ₹1.30 लाख की वित्तीय सहायता।',
    'Provides monetary grants to houseless rural families and those living in kutcha/dilapidated homes to construct quality, disaster-resilient pucca houses with basic amenities (toilet, electricity, LPG).', 'ग्रामीण क्षेत्रों में बेघर परिवारों तथा कच्चे व जर्जर मकानों में रहने वाले परिवारों को बुनियादी सुविधाओं (शौचालय, बिजली, स्वच्छ ईंधन) से युक्त पक्के मकान बनाने के लिए सीधी आर्थिक सहायता।',
    ARRAY['Grant of ₹1,20,000 in plain areas and ₹1,30,000 in hilly/difficult/IAP areas in installments', '90-95 days of unskilled labour under MGNREGS (approx. ₹20,000 - ₹25,000 additional wage)', '₹12,000 dedicated assistance for toilet construction under Swachh Bharat Mission-Gramin', 'Convergence with Saubhagya (electricity) and Ujjwala (LPG connection)']::TEXT[], ARRAY['मैदानी क्षेत्रों में ₹1,20,000 तथा पहाड़ी/दुर्गम क्षेत्रों में ₹1,30,000 की अनुदान राशि किश्तों में', 'मनरेगा (MGNREGS) के तहत 90-95 दिनों की अकुशल मजदूरी (लगभग ₹20,000-₹25,000 अतिरिक्त)', 'स्वच्छ भारत मिशन-ग्रामीण के तहत शौचालय निर्माण हेतु ₹12,000 की अलग से सहायता', 'सौभाग्य (बिजली) और उज्ज्वला (एलपीजी कनेक्शन) योजनाओं के साथ सीधा समन्वय']::TEXT[],
    '₹1,20,000 - ₹1,30,000 grant',
    '{"min_age":18,"rural_urban":"rural","requires_bpl":true,"max_annual_income":180000,"other_criteria_en":["Houseless or living in 0, 1, or 2 room kutcha houses with kutcha roof and kutcha wall","Identification strictly based on SECC 2011 deprivation criteria verified by Gram Sabha (Awaas+ survey)","Household must not own a 4-wheeler, motorized boat, or motorized 3/4-wheeler agricultural equipment"],"other_criteria_hi":["बेघर अथवा 0, 1 या 2 कमरों वाले कच्चे मकान (कच्ची दीवार व कच्ची छत) में रहने वाले परिवार","ग्राम सभा द्वारा सत्यापित आवास+ सूची / SECC 2011 वंचितता मानकों पर आधारित चयन","परिवार के पास चौपहिया वाहन, मोटरबोट अथवा भारी कृषि उपकरण नहीं होना चाहिए"]}'::jsonb,
    'https://pmayg.nic.in', 'both',
    ARRAY['Check your name in the Gram Panchayat PMAY-G Beneficiary Priority List / Awaas+ list', 'Gram Rozgar Sahayak / Panchayat Secretary registers beneficiary on AwaasSoft portal', 'Upload Aadhaar consent, bank details, and MGNREGA job card number', 'Field inspector takes initial geotagged photo of kutcha house site using AwaasApp', 'Gram Sabha approves and Sanction Order is generated', 'Installments are transferred directly in 3-4 stages upon geotag verification of each stage']::TEXT[], ARRAY['ग्राम पंचायत की पीएमएवाई-जी लाभार्थी प्राथमिकता सूची / आवास+ सूची में अपना नाम जांचें', 'ग्राम रोजगार सहायक / पंचायत सचिव द्वारा आवाससॉफ्ट पोर्टल पर लाभार्थी का पंजीकरण', 'आधार सहमति, बैंक विवरण और मनरेगा जॉब कार्ड नंबर दर्ज करें', 'क्षेत्रीय अधिकारी आवासऐप से निर्माण स्थल का पहला जियोटैग फोटो लेता है', 'ग्राम सभा की स्वीकृति उपरांत स्वीकृति आदेश (Sanction Order) जारी होता है', 'प्रत्येक निर्माण चरण (नींव, छत आदि) के जियोटैग सत्यापन पर किश्तें सीधे बैंक खाते में आती हैं']::TEXT[],
    ARRAY['Housing', 'Rural', 'Pucca House', 'Grants', 'PMAY']::TEXT[], '2026-03-01'
) ON CONFLICT (id) DO UPDATE SET
    name_en = EXCLUDED.name_en,
    name_hi = EXCLUDED.name_hi,
    benefits_en = EXCLUDED.benefits_en,
    benefits_hi = EXCLUDED.benefits_hi,
    structured_rules = EXCLUDED.structured_rules;

INSERT INTO public.scheme_documents (
    id, scheme_id, document_name_en, document_name_hi, is_mandatory,
    description_en, description_hi, how_to_procure_en, how_to_procure_hi
) VALUES (
    'doc-pmay-1', 'scheme-pmay-gramin',
    'Aadhaar Card of Applicant & Family Members', 'आवेदक व परिवार के सदस्यों का आधार कार्ड',
    true,
    'Primary identification for AwaasSoft beneficiary registration.', 'आवाससॉफ्ट लाभार्थी पंजीकरण के लिए प्राथमिक पहचान दस्तावेज।',
    '', ''
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.scheme_documents (
    id, scheme_id, document_name_en, document_name_hi, is_mandatory,
    description_en, description_hi, how_to_procure_en, how_to_procure_hi
) VALUES (
    'doc-pmay-2', 'scheme-pmay-gramin',
    'MGNREGA Job Card', 'मनरेगा जॉब कार्ड',
    true,
    'Required to map 90-95 days unskilled construction wage entitlement.', '90-95 दिनों की अकुशल निर्माण मजदूरी प्राप्त करने हेतु आवश्यक।',
    '', ''
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.scheme_documents (
    id, scheme_id, document_name_en, document_name_hi, is_mandatory,
    description_en, description_hi, how_to_procure_en, how_to_procure_hi
) VALUES (
    'doc-pmay-3', 'scheme-pmay-gramin',
    'Bank Account Passbook (Aadhaar Seeded)', 'बैंक खाता पासबुक (आधार सीडेड)',
    true,
    'For receiving geotagged installment tranches (Foundation, Lintel, Roof, Completion).', 'जियोटैग्ड किश्तों (नींव, लिंटेल, छत, पूर्णता) की राशि प्राप्त करने हेतु।',
    '', ''
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.scheme_documents (
    id, scheme_id, document_name_en, document_name_hi, is_mandatory,
    description_en, description_hi, how_to_procure_en, how_to_procure_hi
) VALUES (
    'doc-pmay-4', 'scheme-pmay-gramin',
    'Photograph of Existing Kutcha House / Site', 'मौजूदा कच्चे मकान / निर्माण स्थल की तस्वीर',
    true,
    'Geotagged via AwaasApp by Gram Panchayat official.', 'ग्राम पंचायत अधिकारी द्वारा आवासऐप के माध्यम से ली गई जियोटैग्ड फोटो।',
    '', ''
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.schemes (
    id, slug, code, name_en, name_hi, ministry_en, ministry_hi, category,
    tagline_en, tagline_hi, summary_en, summary_hi, benefits_en, benefits_hi,
    financial_benefit_amount, structured_rules, official_portal_url,
    application_mode, application_steps_en, application_steps_hi, tags, last_verified_date
) VALUES (
    'scheme-atal-pension', 'atal-pension-yojana', 'APY',
    'Atal Pension Yojana (APY)', 'अटल पेंशन योजना (एपीवाई)',
    'Ministry of Finance (PFRDA)', 'वित्त मंत्रालय (पीएफआरडीए)',
    'pension', 'Guaranteed lifelong monthly pension of ₹1,000 to ₹5,000 starting from age 60.', '60 वर्ष की आयु से ₹1,000 से ₹5,000 तक की आजीवन गारंटीकृत मासिक पेंशन।',
    'A government-backed pension scheme aimed at creating a universal social security system for all Indians, especially the poor, the underprivileged, and unorganised sector workers.', 'भारत सरकार द्वारा समर्थित एक प्रमुख सामाजिक सुरक्षा पेंशन योजना, जो असंगठित क्षेत्र के श्रमिकों और नागरिकों को 60 वर्ष की आयु के बाद आजीवन सुनिश्चित मासिक आय की गारंटी देती है।',
    ARRAY['Guaranteed monthly pension of ₹1,000, ₹2,000, ₹3,000, ₹4,000, or ₹5,000 after reaching 60 years', 'Same pension continues to spouse lifelong after demise of the subscriber', 'Full accumulated pension wealth (corpus up to ₹8.5 Lakh) returned to nominee after demise of spouse', 'Automatic monthly/quarterly bank debit matching small regular savings']::TEXT[], ARRAY['60 वर्ष की आयु पूरी होने पर ₹1,000, ₹2,000, ₹3,000, ₹4,000 या ₹5,000 की गारंटीकृत मासिक पेंशन', 'सब्सक्राइबर की मृत्यु के बाद जीवनसाथी (पति/पत्नी) को आजीवन समान पेंशन मिलती है', 'दोनों की मृत्यु के पश्चात संपूर्ण संचित पेंशन निधि (₹8.5 लाख तक) नामांकित व्यक्ति (नॉमिनी) को वापस', 'बैंक खाते से मासिक/तिमाही आधार पर छोटी बचत का ऑटो-डेबिट']::TEXT[],
    '₹1,000 - ₹5,000 / month pension',
    '{"min_age":18,"max_age":40,"other_criteria_en":["Must have an active savings bank account or post office savings account","Applicant must not be an income taxpayer (as per revised guidelines effective Oct 2022)"],"other_criteria_hi":["सक्रिय बचत बैंक खाता अथवा डाकघर बचत खाता होना अनिवार्य है","आवेदक आयकर दाता (Income Taxpayer) नहीं होना चाहिए (अक्टूबर 2022 के संशोधित नियमानुसार)"]}'::jsonb,
    'https://enps.nsdl.com', 'both',
    ARRAY['Visit your bank branch or log in to your bank’s Internet Banking / Mobile App', 'Search for "Atal Pension Yojana (APY) Registration"', 'Select desired pension slab (₹1,000 to ₹5,000 per month)', 'Review monthly contribution amount (e.g. ₹210/month at age 18 for ₹5,000 pension)', 'Provide spouse and nominee details with Aadhaar', 'Sign auto-debit consent; PRAN (Permanent Retirement Account Number) card is issued instantly']::TEXT[], ARRAY['अपनी बैंक शाखा पर जाएं या बैंक के इंटरनेट बैंकिंग / मोबाइल ऐप में लॉगिन करें', '"अटल पेंशन योजना (APY) पंजीकरण" खोजें', 'अपनी इच्छित पेंशन स्लैब (₹1,000 से ₹5,000 प्रति माह) का चयन करें', 'मासिक योगदान राशि की जांच करें (जैसे 18 वर्ष की आयु में ₹5,000 पेंशन हेतु मात्र ₹210/माह)', 'जीवनसाथी और नॉमिनी का विवरण व आधार दर्ज करें', 'ऑटो-डेबिट सहमति पर हस्ताक्षर करें; आपका प्रान (PRAN) कार्ड तुरंत जारी कर दिया जाता है']::TEXT[],
    ARRAY['Pension', 'Old Age Security', 'Social Security', 'Unorganised Sector', 'Guaranteed']::TEXT[], '2026-03-01'
) ON CONFLICT (id) DO UPDATE SET
    name_en = EXCLUDED.name_en,
    name_hi = EXCLUDED.name_hi,
    benefits_en = EXCLUDED.benefits_en,
    benefits_hi = EXCLUDED.benefits_hi,
    structured_rules = EXCLUDED.structured_rules;

INSERT INTO public.scheme_documents (
    id, scheme_id, document_name_en, document_name_hi, is_mandatory,
    description_en, description_hi, how_to_procure_en, how_to_procure_hi
) VALUES (
    'doc-apy-1', 'scheme-atal-pension',
    'Aadhaar Card', 'आधार कार्ड',
    true,
    'For KYC verification and demographic age validation.', 'केवाईसी सत्यापन और आयु पुष्टि हेतु।',
    '', ''
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.scheme_documents (
    id, scheme_id, document_name_en, document_name_hi, is_mandatory,
    description_en, description_hi, how_to_procure_en, how_to_procure_hi
) VALUES (
    'doc-apy-2', 'scheme-atal-pension',
    'Active Bank Savings Account with Auto-Debit Mandate', 'ऑटो-डेबिट सुविधा युक्त सक्रिय बचत बैंक खाता',
    true,
    'Account from which monthly pension contribution will be automatically deducted.', 'वह खाता जिससे मासिक पेंशन अंशदान राशि स्वतः काटी जाएगी।',
    '', ''
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.scheme_documents (
    id, scheme_id, document_name_en, document_name_hi, is_mandatory,
    description_en, description_hi, how_to_procure_en, how_to_procure_hi
) VALUES (
    'doc-apy-3', 'scheme-atal-pension',
    'Nominee Details & Aadhaar Proof', 'नामांकित व्यक्ति (नॉमिनी) का विवरण व आधार',
    true,
    'Designation of nominee for return of pension corpus.', 'पेंशन संचित राशि की वापसी हेतु कानूनी नॉमिनी का नाम व विवरण।',
    '', ''
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.schemes (
    id, slug, code, name_en, name_hi, ministry_en, ministry_hi, category,
    tagline_en, tagline_hi, summary_en, summary_hi, benefits_en, benefits_hi,
    financial_benefit_amount, structured_rules, official_portal_url,
    application_mode, application_steps_en, application_steps_hi, tags, last_verified_date
) VALUES (
    'scheme-pm-mudra', 'pm-mudra-yojana', 'PMMY',
    'Pradhan Mantri MUDRA Yojana (PMMY)', 'प्रधानमंत्री मुद्रा योजना (पीएमएमवाई)',
    'Ministry of Finance (Department of Financial Services)', 'वित्त मंत्रालय (वित्तीय सेवाएं विभाग)',
    'business_msme', 'Collateral-free institutional loans up to ₹20 lakh for non-corporate micro & small enterprises.', 'गैर-कॉर्पोरेट सूक्ष्म और लघु उद्यमों के लिए ₹20 लाख तक का बिना गारंटी संस्थागत ऋण।',
    'PMMY provides formal credit to non-corporate, non-farm small and micro enterprises across manufacturing, trading, and services sectors under three tiers: Shishu, Kishore, and Tarun.', 'विनिर्माण, व्यापार और सेवा क्षेत्रों में गैर-कॉर्पोरेट, गैर-कृषि लघु एवं सूक्ष्म उद्यमों को तीन श्रेणियों—शिशु, किशोर और तरुण—के तहत संस्थागत ऋण उपलब्ध कराती है।',
    ARRAY['Collateral-free loans across three categories: Shishu (up to ₹50k), Kishore (₹50k-₹5 lakh), Tarun (₹5 lakh-₹10/20 lakh)', 'No processing fee for Shishu and Kishore loans in most public sector banks', 'MUDRA Card provided (debit card for working capital cash credit withdrawal)', 'Credit guarantee support via National Credit Guarantee Trustee Company (NCGTC)']::TEXT[], ARRAY['तीन श्रेणियों में गारंटी-मुक्त ऋण: शिशु (₹50,000 तक), किशोर (₹50,000 से ₹5 लाख), तरुण (₹5 लाख से ₹10/20 लाख)', 'अधिकांश सरकारी बैंकों में शिशु और किशोर ऋणों के लिए शून्य प्रोसेसिंग शुल्क', 'मुद्रा कार्ड प्रदान किया जाता है (कार्यशील पूंजी की दैनिक निकासी के लिए रुपे डेबिट कार्ड)', 'एनसीजीटीसी (NCGTC) के माध्यम से क्रेडिट गारंटी सुरक्षा']::TEXT[],
    'Loans up to ₹20,00,000',
    '{"min_age":18,"occupations":["Self Employed","Business Owner","Shopkeeper","Artisan","Manufacturer","Service Provider","Trader"],"other_criteria_en":["Non-corporate, non-farm micro or small business enterprise","Should have no past financial default with any bank or financial institution"],"other_criteria_hi":["गैर-कॉर्पोरेट, गैर-कृषि लघु अथवा सूक्ष्म उद्यम","किसी भी बैंक या वित्तीय संस्थान में पिछला कोई ऋण डिफ़ॉल्ट नहीं होना चाहिए"]}'::jsonb,
    'https://www.mudra.org.in', 'both',
    ARRAY['Prepare your business proposal and estimate required capital (Shishu / Kishore / Tarun)', 'Apply online via JanSamarth portal (jansamarth.in) or visit any commercial / rural bank / NBFC', 'Submit Aadhaar, PAN, Udyam registration, and quotation for machinery or stock', 'Bank assesses project viability and sanctions loan within prescribed timelines', 'MUDRA Card is issued for working capital withdrawals; term loan disbursed to supplier directly']::TEXT[], ARRAY['अपनी व्यापार योजना तैयार करें और आवश्यक पूंजी (शिशु / किशोर / तरुण) का आकलन करें', 'जनसमर्थ पोर्टल (jansamarth.in) पर ऑनलाइन आवेदन करें या किसी भी बैंक/एनबीएफसी शाखा में जाएं', 'आधार, पैन, उद्यम पंजीकरण और आवश्यक सामान/मशीनरी का कोटेशन जमा करें', 'बैंक द्वारा प्रोजेक्ट की व्यवहार्यता का मूल्यांकन और निर्धारित समय सीमा में ऋण स्वीकृति', 'कार्यशील पूंजी हेतु मुद्रा कार्ड जारी किया जाता है तथा उपकरण ऋण सीधे विक्रेता को हस्तांतरित होता है']::TEXT[],
    ARRAY['MSME', 'Business Loan', 'Startup', 'MUDRA', 'Self Employment']::TEXT[], '2026-03-01'
) ON CONFLICT (id) DO UPDATE SET
    name_en = EXCLUDED.name_en,
    name_hi = EXCLUDED.name_hi,
    benefits_en = EXCLUDED.benefits_en,
    benefits_hi = EXCLUDED.benefits_hi,
    structured_rules = EXCLUDED.structured_rules;

INSERT INTO public.scheme_documents (
    id, scheme_id, document_name_en, document_name_hi, is_mandatory,
    description_en, description_hi, how_to_procure_en, how_to_procure_hi
) VALUES (
    'doc-mud-1', 'scheme-pm-mudra',
    'Identity Proof (Aadhaar / Voter ID / PAN)', 'पहचान प्रमाण (आधार / मतदाता पहचान पत्र / पैन)',
    true,
    'Official photo identity of the business promoter/proprietor.', 'व्यवसाय के मालिक/प्रमोटर का आधिकारिक फोटो पहचान पत्र।',
    '', ''
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.scheme_documents (
    id, scheme_id, document_name_en, document_name_hi, is_mandatory,
    description_en, description_hi, how_to_procure_en, how_to_procure_hi
) VALUES (
    'doc-mud-2', 'scheme-pm-mudra',
    'Proof of Business Address & Registration / Udyam Certificate', 'व्यवसाय के पते का प्रमाण व उद्यम पंजीकरण प्रमाण पत्र',
    true,
    'Udyam Registration Certificate, trade license, or electricity bill of enterprise.', 'उद्यम पंजीकरण प्रमाणपत्र, ट्रेड लाइसेंस, अथवा दुकान का बिजली बिल।',
    '', ''
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.scheme_documents (
    id, scheme_id, document_name_en, document_name_hi, is_mandatory,
    description_en, description_hi, how_to_procure_en, how_to_procure_hi
) VALUES (
    'doc-mud-3', 'scheme-pm-mudra',
    'Bank Account Statements for last 6 months', 'पिछले 6 महीनों का बैंक खाता विवरण',
    true,
    'To evaluate cash flow and transaction turnover.', 'वित्तीय टर्नओवर और नकदी प्रवाह के मूल्यांकन हेतु।',
    '', ''
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.scheme_documents (
    id, scheme_id, document_name_en, document_name_hi, is_mandatory,
    description_en, description_hi, how_to_procure_en, how_to_procure_hi
) VALUES (
    'doc-mud-4', 'scheme-pm-mudra',
    'Business Project Report / Quotation for Machinery', 'व्यापार परियोजना रिपोर्ट / मशीनरी का कोटेशन',
    false,
    'Required for Kishore and Tarun loans detailing projected sales and capital expense.', 'किशोर और तरुण ऋणों के लिए आवश्यक जिसमें उपकरण लागत व अनुमानित आय का विवरण हो।',
    '', ''
) ON CONFLICT (id) DO NOTHING;

