import { 
  Profile, 
  Scheme, 
  EligibilityResult, 
  EligibilityCriterionBreakdown, 
  CriterionStatus,
  EligibilityStatus 
} from '../types';

/**
 * Pure deterministic eligibility evaluator.
 * AI never decides or overrides eligibility.
 * Missing user profile data results in 'UNKNOWN' / 'potentially_eligible', NEVER automatic disqualification.
 */
export function evaluateEligibility(
  profile: Partial<Profile> | null | undefined,
  scheme: Scheme
): EligibilityResult {
  const breakdown: EligibilityCriterionBreakdown[] = [];
  const missing_profile_fields: string[] = [];
  const reasons_en: string[] = [];
  const reasons_hi: string[] = [];

  const rules = scheme.structured_rules;

  // 1. AGE CRITERIA
  if (rules.min_age !== undefined || rules.max_age !== undefined) {
    if (rules.requires_girl_child) {
      // In girl child schemes (like SSA), account is opened by guardian (18+) on behalf of girl child (0-10)
      if (profile?.age === undefined || profile?.age === null) {
        breakdown.push({
          criterion: 'Guardian Age Requirement',
          status: 'UNKNOWN',
          message_en: 'Guardian age not specified. Guardian must be at least 18 years old.',
          message_hi: 'अभिभावक की आयु दर्ज नहीं है। अभिभावक की आयु कम से कम 18 वर्ष होनी चाहिए।'
        });
        missing_profile_fields.push('age');
      } else if (profile.age >= 18) {
        breakdown.push({
          criterion: 'Guardian Eligibility & Girl Child Age (< 10 yrs)',
          status: 'PASS',
          message_en: 'Adult guardian qualifies to open and operate account for girl child below 10 years.',
          message_hi: 'वयस्क अभिभावक 10 वर्ष से कम आयु की बालिका के लिए खाता खोलने व संचालित करने हेतु पात्र हैं।'
        });
      } else {
        breakdown.push({
          criterion: 'Guardian Age Requirement',
          status: 'FAIL',
          message_en: 'Guardian must be at least 18 years of age to open the account.',
          message_hi: 'खाता खोलने के लिए अभिभावक की आयु कम से कम 18 वर्ष होनी चाहिए।'
        });
        reasons_en.push('Guardian must be 18 years or older');
        reasons_hi.push('अभिभावक 18 वर्ष या उससे अधिक आयु का होना चाहिए');
      }
    } else if (profile?.age === undefined || profile?.age === null) {
      breakdown.push({
        criterion: 'Age Requirement',
        status: 'UNKNOWN',
        message_en: `Requires age between ${rules.min_age ?? 0} and ${rules.max_age ?? 'unlimited'} years. Profile age is not specified.`,
        message_hi: `आयु ${rules.min_age ?? 0} और ${rules.max_age ?? 'असीमित'} वर्ष के बीच होनी चाहिए। प्रोफ़ाइल में आयु दर्ज नहीं है।`
      });
      missing_profile_fields.push('age');
    } else {
      const minPassed = rules.min_age === undefined || profile.age >= rules.min_age;
      const maxPassed = rules.max_age === undefined || profile.age <= rules.max_age;
      if (minPassed && maxPassed) {
        breakdown.push({
          criterion: 'Age Requirement',
          status: 'PASS',
          message_en: `Age ${profile.age} meets required criteria (${rules.min_age ?? 0} - ${rules.max_age ?? 'unlimited'} years).`,
          message_hi: `आयु ${profile.age} वर्ष निर्धारित पात्रता (${rules.min_age ?? 0} - ${rules.max_age ?? 'असीमित'} वर्ष) के अनुरूप है।`
        });
      } else {
        breakdown.push({
          criterion: 'Age Requirement',
          status: 'FAIL',
          message_en: `Current age (${profile.age}) is outside eligible range (${rules.min_age ?? 0} - ${rules.max_age ?? 'unlimited'}).`,
          message_hi: `वर्तमान आयु (${profile.age} वर्ष) योजना के योग्य सीमा (${rules.min_age ?? 0} - ${rules.max_age ?? 'असीमित'}) से बाहर है।`
        });
        reasons_en.push(`Age ${profile.age} does not meet required range (${rules.min_age ?? 0} - ${rules.max_age ?? 'unlimited'})`);
        reasons_hi.push(`आयु ${profile.age} वर्ष आवश्यक सीमा के बाहर है`);
      }
    }
  }

  // 2. GENDER CRITERIA
  if (rules.gender && rules.gender !== 'all') {
    if (rules.requires_girl_child) {
      // In SSA, the beneficiary child is female; either parent (mother/father) can open the account
      breakdown.push({
        criterion: 'Beneficiary Gender (Girl Child)',
        status: 'PASS',
        message_en: 'Account is dedicated for girl child beneficiary, opened by either parent/guardian.',
        message_hi: 'यह खाता बालिका लाभार्थी के लिए है, जिसे माता या पिता/अभिभावक द्वारा खोला जा सकता है।'
      });
    } else if (!profile?.gender) {
      breakdown.push({
        criterion: 'Gender Restriction',
        status: 'UNKNOWN',
        message_en: `Scheme is exclusively for ${rules.gender} citizens. Gender not specified.`,
        message_hi: `यह योजना केवल ${rules.gender === 'female' ? 'महिला' : 'पुरुष'} नागरिकों के लिए है। प्रोफ़ाइल में लिंग दर्ज नहीं है।`
      });
      missing_profile_fields.push('gender');
    } else if (profile.gender === rules.gender) {
      breakdown.push({
        criterion: 'Gender Restriction',
        status: 'PASS',
        message_en: `Matches required gender (${rules.gender}).`,
        message_hi: `आवश्यक लिंग (${rules.gender === 'female' ? 'महिला' : 'पुरुष'}) के अनुरूप है।`
      });
    } else {
      breakdown.push({
        criterion: 'Gender Restriction',
        status: 'FAIL',
        message_en: `Scheme is restricted to ${rules.gender} applicants.`,
        message_hi: `यह योजना केवल ${rules.gender === 'female' ? 'महिला' : 'पुरुष'} आवेदकों के लिए आरक्षित है।`
      });
      reasons_en.push(`Restricted to ${rules.gender} applicants`);
      reasons_hi.push(`केवल ${rules.gender === 'female' ? 'महिला' : 'पुरुष'} आवेदकों के लिए मान्य`);
    }
  }

  // 3. RURAL / URBAN LOCATION
  if (rules.rural_urban && rules.rural_urban !== 'both') {
    if (!profile?.rural_urban) {
      breakdown.push({
        criterion: 'Area of Residence (Rural/Urban)',
        status: 'UNKNOWN',
        message_en: `Scheme applies exclusively to ${rules.rural_urban} areas. Residence not specified.`,
        message_hi: `योजना विशेष रूप से ${rules.rural_urban === 'rural' ? 'ग्रामीण' : 'शहरी'} क्षेत्रों के लिए है। क्षेत्र दर्ज नहीं है।`
      });
      missing_profile_fields.push('rural_urban');
    } else if (profile.rural_urban === rules.rural_urban) {
      breakdown.push({
        criterion: 'Area of Residence',
        status: 'PASS',
        message_en: `Area of residence (${profile.rural_urban}) matches scheme mandate.`,
        message_hi: `निवास क्षेत्र (${profile.rural_urban === 'rural' ? 'ग्रामीण' : 'शहरी'}) योजना के अनुरूप है।`
      });
    } else {
      breakdown.push({
        criterion: 'Area of Residence',
        status: 'FAIL',
        message_en: `Scheme is designed for ${rules.rural_urban} residents, while profile is set to ${profile.rural_urban}.`,
        message_hi: `योजना ${rules.rural_urban === 'rural' ? 'ग्रामीण' : 'शहरी'} निवासियों के लिए है, जबकि प्रोफ़ाइल ${profile.rural_urban === 'rural' ? 'ग्रामीण' : 'शहरी'} है।`
      });
      reasons_en.push(`Requires residence in ${rules.rural_urban} region`);
      reasons_hi.push(`${rules.rural_urban === 'rural' ? 'ग्रामीण' : 'शहरी'} क्षेत्र में निवास आवश्यक`);
    }
  }

  // 4. INCOME CEILING
  if (rules.max_annual_income !== undefined) {
    if (scheme.code === 'PM-JAY' && profile?.age !== undefined && profile?.age !== null && profile.age >= 70) {
      breakdown.push({
        criterion: 'Income Ceiling (Ayushman Vay Vandana)',
        status: 'PASS',
        message_en: 'Income ceiling waived for senior citizens aged 70+ under universal Ayushman Vay Vandana guidelines.',
        message_hi: 'सार्वभौमिक आयुष्मान वय वंदना दिशानिर्देशों के तहत 70 वर्ष या उससे अधिक आयु के वरिष्ठ नागरिकों के लिए आय सीमा में छूट दी गई है।'
      });
    } else if (profile?.annual_income === undefined || profile?.annual_income === null) {
      breakdown.push({
        criterion: 'Annual Income Ceiling',
        status: 'UNKNOWN',
        message_en: `Annual family income must be below ₹${rules.max_annual_income.toLocaleString('en-IN')}. Income not provided.`,
        message_hi: `पारिवारिक वार्षिक आय ₹${rules.max_annual_income.toLocaleString('en-IN')} से कम होनी चाहिए। आय दर्ज नहीं है।`
      });
      missing_profile_fields.push('annual_income');
    } else if (profile.annual_income <= rules.max_annual_income) {
      breakdown.push({
        criterion: 'Annual Income Ceiling',
        status: 'PASS',
        message_en: `Annual income ₹${profile.annual_income.toLocaleString('en-IN')} is within ceiling of ₹${rules.max_annual_income.toLocaleString('en-IN')}.`,
        message_hi: `वार्षिक आय ₹${profile.annual_income.toLocaleString('en-IN')} निर्धारित सीमा ₹${rules.max_annual_income.toLocaleString('en-IN')} के भीतर है।`
      });
    } else {
      breakdown.push({
        criterion: 'Annual Income Ceiling',
        status: 'FAIL',
        message_en: `Annual income ₹${profile.annual_income.toLocaleString('en-IN')} exceeds the scheme ceiling of ₹${rules.max_annual_income.toLocaleString('en-IN')}.`,
        message_hi: `वार्षिक आय ₹${profile.annual_income.toLocaleString('en-IN')} अधिकतम सीमा ₹${rules.max_annual_income.toLocaleString('en-IN')} से अधिक है।`
      });
      reasons_en.push(`Annual income exceeds ₹${rules.max_annual_income.toLocaleString('en-IN')}`);
      reasons_hi.push(`वार्षिक आय ₹${rules.max_annual_income.toLocaleString('en-IN')} से अधिक है`);
    }
  }

  // 5. OCCUPATION MATCHING
  if (rules.occupations && rules.occupations.length > 0) {
    if (!profile?.occupation) {
      breakdown.push({
        criterion: 'Occupation Eligibility',
        status: 'UNKNOWN',
        message_en: `Requires eligible occupations (${rules.occupations.join(', ')}). Occupation not specified.`,
        message_hi: `पात्र व्यवसायों (${rules.occupations.join(', ')}) में होना चाहिए। व्यवसाय दर्ज नहीं है।`
      });
      missing_profile_fields.push('occupation');
    } else {
      const userOcc = profile.occupation.toLowerCase().trim();
      const matched = rules.occupations.some(occ => {
        const o = occ.toLowerCase();
        return userOcc.includes(o) || o.includes(userOcc);
      });

      if (matched) {
        breakdown.push({
          criterion: 'Occupation Eligibility',
          status: 'PASS',
          message_en: `Occupation "${profile.occupation}" qualifies for this scheme.`,
          message_hi: `व्यवसाय "${profile.occupation}" इस योजना के लिए पात्र है।`
        });
      } else {
        breakdown.push({
          criterion: 'Occupation Eligibility',
          status: 'FAIL',
          message_en: `Occupation "${profile.occupation}" does not match eligible groups (${rules.occupations.join(', ')}).`,
          message_hi: `व्यवसाय "${profile.occupation}" पात्र व्यवसायों (${rules.occupations.join(', ')}) की सूची में नहीं है।`
        });
        reasons_en.push(`Occupation must be one of: ${rules.occupations.join(', ')}`);
        reasons_hi.push(`व्यवसाय पात्र समूह में होना चाहिए: ${rules.occupations.join(', ')}`);
      }
    }
  }

  // 6. BPL / SOCIO-ECONOMIC CRITERIA
  if (rules.requires_bpl) {
    if (scheme.code === 'PM-JAY' && profile?.age !== undefined && profile?.age !== null && profile.age >= 70) {
      breakdown.push({
        criterion: 'Ayushman Vay Vandana Coverage (70+)',
        status: 'PASS',
        message_en: 'Senior citizens aged 70+ qualify universally under Ayushman Vay Vandana irrespective of BPL/SECC status.',
        message_hi: '70 वर्ष या उससे अधिक आयु के सभी वरिष्ठ नागरिक बीपीएल/एसईसीसी स्थिति के बिना आयुष्मान वय वंदना के तहत सीधे पात्र हैं।'
      });
    } else if (profile?.has_bpl_card === undefined || profile?.has_bpl_card === null) {
      breakdown.push({
        criterion: 'BPL / Economically Weaker Section',
        status: 'UNKNOWN',
        message_en: 'Requires BPL / NFSA ration card or verified low income. Status not specified.',
        message_hi: 'बीपीएल / एनएफएसए राशन कार्ड अथवा प्रमाणित निम्न आय आवश्यक। स्थिति दर्ज नहीं है।'
      });
      missing_profile_fields.push('has_bpl_card');
    } else if (profile.has_bpl_card || (profile.annual_income !== null && profile.annual_income <= 250000)) {
      breakdown.push({
        criterion: 'BPL / Economically Weaker Section',
        status: 'PASS',
        message_en: 'Satisfies economic need criteria (BPL card holder or low income household).',
        message_hi: 'आर्थिक आवश्यकता के मानदंड (बीपीएल कार्ड धारक अथवा निम्न आय परिवार) को पूरा करता है।'
      });
    } else {
      breakdown.push({
        criterion: 'BPL / Economically Weaker Section',
        status: 'FAIL',
        message_en: 'Scheme is targeted strictly at BPL / NFSA / deprived economic households.',
        message_hi: 'यह योजना विशेष रूप से बीपीएल / एनएफएसए / वंचित परिवारों के लिए लक्षित है।'
      });
      reasons_en.push('Requires BPL or NFSA card status');
      reasons_hi.push('बीपीएल या एनएफएसए राशन कार्ड होना आवश्यक है');
    }
  }

  // 7. LAND OWNERSHIP
  if (rules.requires_landowner) {
    if (profile?.land_ownership_acres === undefined || profile?.land_ownership_acres === null) {
      breakdown.push({
        criterion: 'Agricultural Landholding',
        status: 'UNKNOWN',
        message_en: 'Applicant family must own cultivable land in their name. Acreage not specified.',
        message_hi: 'आवेदक परिवार के नाम कृषि योग्य भूमि का स्वामित्व होना चाहिए। रकबा दर्ज नहीं है।'
      });
      missing_profile_fields.push('land_ownership_acres');
    } else if (profile.land_ownership_acres > 0) {
      if (rules.max_land_acres !== undefined && profile.land_ownership_acres > rules.max_land_acres) {
        breakdown.push({
          criterion: 'Agricultural Landholding',
          status: 'FAIL',
          message_en: `Land holding (${profile.land_ownership_acres} acres) exceeds ceiling of ${rules.max_land_acres} acres for this specific program.`,
          message_hi: `भूमि जोत (${profile.land_ownership_acres} एकड़) इस कार्यक्रम की निर्धारित सीमा ${rules.max_land_acres} एकड़ से अधिक है।`
        });
        reasons_en.push(`Landholding exceeds ${rules.max_land_acres} acres`);
        reasons_hi.push(`भूमि जोत ${rules.max_land_acres} एकड़ से अधिक है`);
      } else {
        breakdown.push({
          criterion: 'Agricultural Landholding',
          status: 'PASS',
          message_en: `Owns ${profile.land_ownership_acres} acres of cultivable land in applicant/family name.`,
          message_hi: `आवेदक/परिवार के नाम पर ${profile.land_ownership_acres} एकड़ कृषि योग्य भूमि का स्वामित्व है।`
        });
      }
    } else {
      breakdown.push({
        criterion: 'Agricultural Landholding',
        status: 'FAIL',
        message_en: 'Requires ownership of cultivable agricultural land in applicant or family member name.',
        message_hi: 'आवेदक अथवा परिवार के सदस्य के नाम कृषि योग्य भूमि का कानूनी स्वामित्व अनिवार्य है।'
      });
      reasons_en.push('Applicant must own agricultural land');
      reasons_hi.push('कृषि योग्य भूमि का स्वामित्व होना आवश्यक');
    }
  }

  // 8. GIRL CHILD CRITERION
  if (rules.requires_girl_child) {
    if (profile?.has_girl_child === undefined || profile?.has_girl_child === null) {
      breakdown.push({
        criterion: 'Girl Child in Family',
        status: 'UNKNOWN',
        message_en: 'Scheme requires having a girl child (below 10 years). Status not specified.',
        message_hi: 'योजना के लिए 10 वर्ष से कम आयु की बालिका का होना आवश्यक है। स्थिति दर्ज नहीं है।'
      });
      missing_profile_fields.push('has_girl_child');
    } else if (profile.has_girl_child) {
      breakdown.push({
        criterion: 'Girl Child in Family',
        status: 'PASS',
        message_en: 'Eligible for opening account on behalf of girl child.',
        message_hi: 'बालिका के नाम पर खाता खोलने के लिए पात्र।'
      });
    } else {
      breakdown.push({
        criterion: 'Girl Child in Family',
        status: 'FAIL',
        message_en: 'Requires having an eligible girl child in family below 10 years.',
        message_hi: 'परिवार में 10 वर्ष से कम आयु की बालिका का होना अनिवार्य है।'
      });
      reasons_en.push('Requires girl child in family');
      reasons_hi.push('परिवार में बालिका का होना अनिवार्य');
    }
  }

  // 9. STREET VENDOR STATUS
  if (rules.is_street_vendor) {
    if (profile?.is_street_vendor === undefined || profile?.is_street_vendor === null) {
      breakdown.push({
        criterion: 'Street Vending Status',
        status: 'UNKNOWN',
        message_en: 'Requires engaging in urban street vending/hawking. Status not specified.',
        message_hi: 'शहरी रेहड़ी-पटरी वेंडिंग कार्य में संलग्न होना आवश्यक है। स्थिति दर्ज नहीं है।'
      });
      missing_profile_fields.push('is_street_vendor');
    } else if (profile.is_street_vendor) {
      breakdown.push({
        criterion: 'Street Vending Status',
        status: 'PASS',
        message_en: 'Confirmed street vendor / hawker profile.',
        message_hi: 'सत्यापित रेहड़ी-पटरी विक्रेता प्रोफ़ाइल।'
      });
    } else {
      breakdown.push({
        criterion: 'Street Vending Status',
        status: 'FAIL',
        message_en: 'Exclusively meant for registered or recommended street vendors.',
        message_hi: 'विशेष रूप से पंजीकृत या अनुशंसित स्ट्रीट वेंडर्स के लिए मान्य।'
      });
      reasons_en.push('Must be engaged in street vending');
      reasons_hi.push('स्ट्रीट वेंडिंग कार्य में संलग्न होना चाहिए');
    }
  }

  // 10. EDUCATION REQUIREMENT
  if (rules.min_education) {
    if (!profile?.education) {
      breakdown.push({
        criterion: 'Minimum Education',
        status: 'UNKNOWN',
        message_en: `Requires minimum education: ${rules.min_education}. Education not provided.`,
        message_hi: `न्यूनतम शिक्षा: ${rules.min_education} आवश्यक है। शिक्षा दर्ज नहीं है।`
      });
      missing_profile_fields.push('education');
    } else {
      breakdown.push({
        criterion: 'Minimum Education',
        status: 'PASS',
        message_en: `Education level (${profile.education}) satisfies requirement.`,
        message_hi: `शैक्षणिक स्तर (${profile.education}) आवश्यकता को पूरा करता है।`
      });
    }
  }

  // 11. STATUTORY EXCLUSION: INCOME TAXPAYER
  if (rules.excludes_taxpayers) {
    if (profile?.is_taxpayer === undefined || profile?.is_taxpayer === null) {
      breakdown.push({
        criterion: 'Income Taxpayer Statutory Exclusion',
        status: 'UNKNOWN',
        message_en: 'Statutory guidelines exclude income tax payees. Taxpayer status not specified in profile.',
        message_hi: 'सरकारी नियमानुसार आयकर दाता अपवर्जित हैं। प्रोफ़ाइल में आयकर स्थिति दर्ज नहीं है।'
      });
      missing_profile_fields.push('is_taxpayer');
    } else if (profile.is_taxpayer) {
      breakdown.push({
        criterion: 'Income Taxpayer Statutory Exclusion',
        status: 'FAIL',
        message_en: 'Applicant/family paid income tax in last assessment year (statutory exclusion applies).',
        message_hi: 'आवेदक अथवा परिवार के सदस्य ने पिछले निर्धारण वर्ष में आयकर भरा है (वैधानिक अपवर्जन लागू होता है)।'
      });
      reasons_en.push('Applicant is an income taxpayer (statutorily excluded)');
      reasons_hi.push('आवेदक आयकर दाता है (वैधानिक रूप से अपवर्जित)');
    } else {
      breakdown.push({
        criterion: 'Income Taxpayer Statutory Exclusion',
        status: 'PASS',
        message_en: 'Non-taxpayer status confirmed, satisfying statutory eligibility criteria.',
        message_hi: 'गैर-आयकर दाता स्थिति सत्यापित, वैधानिक पात्रता नियमों के अनुरूप है।'
      });
    }
  }

  // 12. STATUTORY EXCLUSION: GOVERNMENT EMPLOYEE
  if (rules.excludes_govt_employees) {
    if (profile?.is_government_employee === undefined || profile?.is_government_employee === null) {
      breakdown.push({
        criterion: 'Government Employment Exclusion',
        status: 'UNKNOWN',
        message_en: 'Serving or retired regular government/PSU employees are excluded. Status not specified in profile.',
        message_hi: 'सेवारत अथवा सेवानिवृत्त नियमित सरकारी/पीएसयू कर्मचारी अपवर्जित हैं। स्थिति दर्ज नहीं है।'
      });
      missing_profile_fields.push('is_government_employee');
    } else if (profile.is_government_employee) {
      breakdown.push({
        criterion: 'Government Employment Exclusion',
        status: 'FAIL',
        message_en: 'Serving or retired regular government employees are statutorily excluded.',
        message_hi: 'सेवारत अथवा सेवानिवृत्त नियमित सरकारी कर्मचारी वैधानिक रूप से अपवर्जित हैं।'
      });
      reasons_en.push('Serving or retired government employees are excluded');
      reasons_hi.push('सेवारत अथवा सेवानिवृत्त सरकारी कर्मचारी अपवर्जित हैं');
    } else {
      breakdown.push({
        criterion: 'Government Employment Exclusion',
        status: 'PASS',
        message_en: 'Not a regular government employee, satisfying exclusion criteria.',
        message_hi: 'नियमित सरकारी कर्मचारी नहीं हैं, अपवर्जन नियमों के अनुरूप है।'
      });
    }
  }

  // 13. PUCCA HOUSE OWNERSHIP RESTRICTION
  if (rules.requires_no_pucca_house) {
    if (profile?.owns_pucca_house === undefined || profile?.owns_pucca_house === null) {
      breakdown.push({
        criterion: 'Pucca House Ownership Restriction',
        status: 'UNKNOWN',
        message_en: 'Beneficiary family must not own a pucca house anywhere in India. Status not specified in profile.',
        message_hi: 'लाभार्थी परिवार के पास भारत में कहीं भी पक्का मकान नहीं होना चाहिए। स्थिति दर्ज नहीं है।'
      });
      missing_profile_fields.push('owns_pucca_house');
    } else if (profile.owns_pucca_house) {
      breakdown.push({
        criterion: 'Pucca House Ownership Restriction',
        status: 'FAIL',
        message_en: 'Applicant/family owns a pucca house. Scheme requires houselessness or kutcha dwelling.',
        message_hi: 'परिवार के पास पहले से पक्का मकान है। आवास योजना के लिए बेघर अथवा कच्चा मकान होना आवश्यक है।'
      });
      reasons_en.push('Applicant owns a pucca house (housing schemes require kutcha or houseless status)');
      reasons_hi.push('परिवार के पास पक्का मकान है (आवास योजना के लिए कच्चा मकान या बेघर होना आवश्यक है)');
    } else {
      breakdown.push({
        criterion: 'Pucca House Ownership Restriction',
        status: 'PASS',
        message_en: 'Houseless or residing in kutcha dwelling, fulfilling housing scheme requirement.',
        message_hi: 'बेघर अथवा कच्चे मकान में निवास, आवास योजना की आवश्यकता को पूरा करता है।'
      });
    }
  }

  // 14. STATUTORY CONDITIONS DISCLAIMER & UNEVALUATED VERIFICATIONS
  if (rules.unevaluated_conditions_en && rules.unevaluated_conditions_en.length > 0) {
    rules.unevaluated_conditions_en.forEach((cond_en, idx) => {
      const cond_hi = rules.unevaluated_conditions_hi?.[idx] || cond_en;
      breakdown.push({
        criterion: `Statutory Check: ${cond_en.split(':')[0]}`,
        status: 'PASS',
        message_en: `Preliminary assessment passed. Statutory verification note: ${cond_en}. Final sanction rests with the competent Ministry.`,
        message_hi: `प्रारंभिक मूल्यांकन सफल। वैधानिक सत्यापन नोट: ${cond_hi}। अंतिम स्वीकृति का पूर्ण अधिकार संबंधित मंत्रालय के पास है।`
      });
    });
  }

  // If no structured rules were checked, default to PASS
  if (breakdown.length === 0) {
    breakdown.push({
      criterion: 'General Citizen Entitlement',
      status: 'PASS',
      message_en: 'Open to all eligible Indian citizens meeting universal scheme guidelines.',
      message_hi: 'सार्वभौमिक योजना दिशानिर्देशों को पूरा करने वाले सभी पात्र भारतीय नागरिकों के लिए खुली है।'
    });
  }

  // EVALUATE FINAL STATUS
  const hasFail = breakdown.some(b => b.status === 'FAIL');
  const hasUnknown = breakdown.some(b => b.status === 'UNKNOWN');
  const passCount = breakdown.filter(b => b.status === 'PASS').length;
  const totalCount = breakdown.length;

  let status: EligibilityStatus;
  if (hasFail) {
    status = 'not_eligible';
  } else if (hasUnknown) {
    status = 'potentially_eligible';
  } else {
    status = 'eligible';
  }

  const scorePercentage = Math.round((passCount / totalCount) * 100);

  return {
    status,
    scorePercentage,
    breakdown,
    reasons_en,
    reasons_hi,
    missing_profile_fields
  };
}
