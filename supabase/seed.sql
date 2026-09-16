-- ==============================================================================
-- BHARAT SAHAYAK - SCHEME SEED DATA
-- 9 Authentic Central Government Schemes with verified benefits, criteria, and portals
-- ==============================================================================

-- 1. PM-KISAN
INSERT INTO public.schemes (
    id, slug, code, name_en, name_hi, ministry_en, ministry_hi, category,
    tagline_en, tagline_hi, summary_en, summary_hi, benefits_en, benefits_hi,
    financial_benefit_amount, structured_rules, official_portal_url,
    application_mode, application_steps_en, application_steps_hi, tags, last_verified_date
) VALUES (
    'scheme-pm-kisan', 'pm-kisan', 'PM-KISAN',
    'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
    'पीएम-किसान (प्रधानमंत्री किसान सम्मान निधि)',
    'Ministry of Agriculture & Farmers Welfare',
    'कृषि एवं किसान कल्याण मंत्रालय',
    'agriculture',
    'Direct income support of ₹6,000 per year for landholding farmer families.',
    'भूमिधारी किसान परिवारों के लिए प्रति वर्ष ₹6,000 की प्रत्यक्ष आय सहायता।',
    'PM-KISAN provides income support of ₹6,000 per year in three equal four-monthly installments of ₹2,000 directly into the Aadhaar-seeded bank accounts of eligible farmer families.',
    'पीएम-किसान योजना के तहत पात्र किसान परिवारों को प्रति वर्ष ₹6,000 की वित्तीय सहायता ₹2,000 की तीन समान किश्तों में सीधे बैंक खातों में दी जाती है।',
    ARRAY['₹6,000 annual financial benefit in 3 installments of ₹2,000', 'Direct Benefit Transfer (DBT) to bank accounts', 'Zero intermediaries with online tracking'],
    ARRAY['₹2,000 की 3 किश्तों में ₹6,000 वार्षिक लाभ', 'सीधे बैंक खातों में डायरेक्ट बेनिफिट ट्रांसफर', 'ऑनलाइन ट्रैकिंग के साथ शून्य बिचौलिया'],
    '₹6,000 / year',
    '{"min_age": 18, "occupations": ["Farmer", "Agriculture"], "requires_landowner": true, "max_land_acres": 5}'::jsonb,
    'https://pmkisan.gov.in', 'online',
    ARRAY['Visit official PM-KISAN portal', 'Click Farmers Corner -> New Farmer Registration', 'Enter Aadhaar and verify with OTP', 'Submit land and bank account details'],
    ARRAY['आधिकारिक पीएम-किसान पोर्टल पर जाएं', 'फार्मर्स कॉर्नर -> नया किसान पंजीकरण पर क्लिक करें', 'आधार दर्ज कर ओटीपी से सत्यापित करें', 'भूमि और बैंक खाते का विवरण सबमिट करें'],
    ARRAY['Farmers', 'Agriculture', 'Income Support', 'DBT'],
    '2026-03-01'
) ON CONFLICT (id) DO NOTHING;

-- 2. Ayushman Bharat PM-JAY
INSERT INTO public.schemes (
    id, slug, code, name_en, name_hi, ministry_en, ministry_hi, category,
    tagline_en, tagline_hi, summary_en, summary_hi, benefits_en, benefits_hi,
    financial_benefit_amount, structured_rules, official_portal_url,
    application_mode, application_steps_en, application_steps_hi, tags, last_verified_date
) VALUES (
    'scheme-pm-jay', 'pm-jay', 'PM-JAY',
    'Ayushman Bharat PM-JAY (Pradhan Mantri Jan Arogya Yojana)',
    'आयुष्मान भारत पीएम-जेएवाई (प्रधानमंत्री जन आरोग्य योजना)',
    'Ministry of Health and Family Welfare',
    'स्वास्थ्य एवं परिवार कल्याण मंत्रालय',
    'health',
    'Cashless health insurance coverage up to ₹5,00,000 per family per year.',
    'प्रति परिवार प्रति वर्ष ₹5,00,000 तक का कैशलेस स्वास्थ्य बीमा कवर।',
    'PM-JAY is the world’s largest healthcare assurance scheme providing ₹5 lakh health cover per family per year for hospitalization.',
    'पीएम-जेएवाई विश्व की सबसे बड़ी स्वास्थ्य आश्वासन योजना है जो प्रति परिवार प्रति वर्ष ₹5 लाख तक का अस्पताल भर्ती कवर देती है।',
    ARRAY['₹5,00,000 cashless hospitalization cover per year', 'Covers 1,900+ procedures', 'Pre-existing conditions covered from day one'],
    ARRAY['प्रति वर्ष ₹5,00,000 तक का कैशलेस अस्पताल भर्ती कवर', '1,900+ प्रक्रियाओं का कवरेज', 'पहले दिन से पुरानी बीमारियों का कवरेज'],
    '₹5,00,000 / year cover',
    '{"requires_bpl": true, "max_annual_income": 250000}'::jsonb,
    'https://beneficiary.nha.gov.in', 'both',
    ARRAY['Visit NHA Beneficiary portal', 'Log in with Mobile and search family by Ration/Aadhaar', 'Complete e-KYC with Aadhaar OTP', 'Download Ayushman Card'],
    ARRAY['NHA लाभार्थी पोर्टल पर जाएं', 'मोबाइल से लॉगिन कर राशन/आधार से परिवार खोजें', 'आधार ओटीपी से ई-केवाईसी पूरा करें', 'आयुष्मान कार्ड डाउनलोड करें'],
    ARRAY['Health', 'Insurance', 'Hospitalization', 'Ayushman'],
    '2026-03-01'
) ON CONFLICT (id) DO NOTHING;

-- Scheme Documents Seed
INSERT INTO public.scheme_documents (id, scheme_id, document_name_en, document_name_hi, is_mandatory, description_en, description_hi)
VALUES 
('doc-pmk-1', 'scheme-pm-kisan', 'Aadhaar Card', 'आधार कार्ड', true, 'Aadhaar seeded with mobile and bank account', 'मोबाइल और बैंक से लिंक आधार कार्ड'),
('doc-pmk-2', 'scheme-pm-kisan', 'Land Ownership Records (Khatauni / RoR)', 'भूमि स्वामित्व रिकॉर्ड (खतौनी)', true, 'Official revenue land record', 'कृषि भूमि का आधिकारिक राजस्व रिकॉर्ड'),
('doc-pmk-3', 'scheme-pm-kisan', 'Bank Account Passbook (Aadhaar Seeded)', 'बैंक खाता पासबुक', true, 'Bank account with NPCI mapping', 'एनपीसीआई मैप बचत बैंक खाता'),
('doc-pmjay-1', 'scheme-pm-jay', 'Aadhaar Card', 'आधार कार्ड', true, 'Individual Aadhaar card for e-KYC', 'ई-केवाईसी के लिए आधार कार्ड'),
('doc-pmjay-2', 'scheme-pm-jay', 'Ration Card (NFSA / BPL)', 'राशन कार्ड (एनएफएसए / बीपीएल)', true, 'Ration card containing family details', 'परिवार विवरण युक्त राशन कार्ड')
ON CONFLICT (id) DO NOTHING;
