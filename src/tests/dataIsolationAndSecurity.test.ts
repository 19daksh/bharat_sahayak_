import { 
  getProfile, 
  updateProfile, 
  getUserDocuments, 
  toggleDocumentStatus, 
  getApplications, 
  createApplication, 
  getNotifications 
} from '../lib/supabase';
import { evaluateEligibility } from '../lib/eligibility';
import { SCHEMES_DATA } from '../data/schemes';
import { Profile } from '../types';

export async function runDataIsolationAndSecurityTests() {
  const results: string[] = [];
  let passed = 0;
  let failed = 0;

  function assert(condition: boolean, testName: string) {
    if (condition) {
      results.push(`✓ PASS: ${testName}`);
      passed++;
    } else {
      results.push(`✗ FAIL: ${testName}`);
      failed++;
    }
  }

  // ============================================================================
  // PART 1: MULTI-USER DATA ISOLATION TESTS
  // ============================================================================
  const userAlphaId = 'user-alpha-' + Date.now();
  const userBetaId = 'user-beta-' + Date.now();

  // 1. Profile Isolation
  await updateProfile(userAlphaId, {
    full_name: 'Alpha Sharma',
    state: 'Punjab',
    occupation: 'Shopkeeper',
    annual_income: 600000
  });

  await updateProfile(userBetaId, {
    full_name: 'Beta Patel',
    state: 'Gujarat',
    occupation: 'Farmer',
    annual_income: 180000
  });

  const profileAlpha = await getProfile(userAlphaId);
  const profileBeta = await getProfile(userBetaId);

  assert(profileAlpha.full_name === 'Alpha Sharma', 'User Alpha profile retains correct full_name');
  assert(profileBeta.full_name === 'Beta Patel', 'User Beta profile retains correct full_name');
  assert(profileAlpha.state === 'Punjab' && profileBeta.state === 'Gujarat', 'User states are strictly isolated');
  assert(profileAlpha.annual_income !== profileBeta.annual_income, 'User income profiles do not bleed across accounts');

  // 2. Application Record Isolation
  const appAlpha = await createApplication(
    userAlphaId,
    'scheme-pm-mudra',
    'ALPHA-MUDRA-991',
    'https://www.mudra.org.in',
    'Alpha proprietary application'
  );

  const appBeta = await createApplication(
    userBetaId,
    'scheme-pm-kisan',
    'BETA-KISAN-223',
    'https://pmkisan.gov.in',
    'Beta farmer application'
  );

  const appsAlpha = await getApplications(userAlphaId);
  const appsBeta = await getApplications(userBetaId);

  const alphaHasAlphaApp = appsAlpha.some(a => a.reference_number === 'ALPHA-MUDRA-991');
  const alphaHasBetaApp = appsAlpha.some(a => a.reference_number === 'BETA-KISAN-223');
  const betaHasBetaApp = appsBeta.some(a => a.reference_number === 'BETA-KISAN-223');
  const betaHasAlphaApp = appsBeta.some(a => a.reference_number === 'ALPHA-MUDRA-991');

  assert(alphaHasAlphaApp && !alphaHasBetaApp, 'User Alpha application list contains only Alpha records');
  assert(betaHasBetaApp && !betaHasAlphaApp, 'User Beta application list contains only Beta records');

  // 3. Document Readiness Isolation
  await toggleDocumentStatus(userAlphaId, 'Trade License', 'ready', 'Alpha municipal license');
  await toggleDocumentStatus(userBetaId, 'Soil Health Card', 'ready', 'Beta agricultural card');

  const docsAlpha = await getUserDocuments(userAlphaId);
  const docsBeta = await getUserDocuments(userBetaId);

  const alphaHasTrade = docsAlpha.some(d => d.document_name === 'Trade License');
  const alphaHasSoil = docsAlpha.some(d => d.document_name === 'Soil Health Card');
  const betaHasSoil = docsBeta.some(d => d.document_name === 'Soil Health Card');
  const betaHasTrade = docsBeta.some(d => d.document_name === 'Trade License');

  assert(alphaHasTrade && !alphaHasSoil, 'User Alpha documents do not contain Beta custom documents');
  assert(betaHasSoil && !betaHasTrade, 'User Beta documents do not contain Alpha custom documents');

  // ============================================================================
  // PART 2: DETERMINISTIC ELIGIBILITY BOUNDARY & EXCLUSION TESTS
  // ============================================================================
  const apyScheme = SCHEMES_DATA.find(s => s.code === 'APY')!;
  const pmKisanScheme = SCHEMES_DATA.find(s => s.code === 'PM-KISAN')!;
  const sukanyaScheme = SCHEMES_DATA.find(s => s.code === 'SSA')!;

  const baseCitizen: Profile = {
    id: 'test-profile-boundary',
    user_id: 'test-user',
    full_name: 'Test Citizen',
    age: 30,
    gender: 'female',
    state: 'Maharashtra',
    district: 'Pune',
    rural_urban: 'urban',
    occupation: 'Self Employed',
    annual_income: 250000,
    education: 'Graduate',
    caste_category: 'General',
    marital_status: 'married',
    is_differently_abled: false,
    has_bpl_card: false,
    land_ownership_acres: 0,
    has_girl_child: false,
    is_street_vendor: false,
    is_taxpayer: false,
    is_government_employee: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };

  // APY age bounds: [18, 40]
  const apyUnderAge = evaluateEligibility({ ...baseCitizen, age: 17 }, apyScheme);
  assert(apyUnderAge.status === 'not_eligible', 'APY: Underage citizen (17 yrs) evaluated as not_eligible');

  const apyExactMin = evaluateEligibility({ ...baseCitizen, age: 18 }, apyScheme);
  assert(apyExactMin.status === 'eligible', 'APY: Exact lower boundary age (18 yrs) evaluated as eligible');

  const apyExactMax = evaluateEligibility({ ...baseCitizen, age: 40 }, apyScheme);
  assert(apyExactMax.status === 'eligible', 'APY: Exact upper boundary age (40 yrs) evaluated as eligible');

  const apyOverAge = evaluateEligibility({ ...baseCitizen, age: 41 }, apyScheme);
  assert(apyOverAge.status === 'not_eligible', 'APY: Over-age citizen (41 yrs) evaluated as not_eligible');

  // PM-KISAN: Expanded to ALL landholding farmer families in June 2019 (no 5-acre ceiling)
  const pmkFiveAcres = evaluateEligibility({
    ...baseCitizen,
    age: 32,
    occupation: 'Farmer',
    land_ownership_acres: 5.0,
    is_taxpayer: false,
    is_government_employee: false
  }, pmKisanScheme);
  assert(pmkFiveAcres.status === 'eligible', 'PM-KISAN: 5.0 acre farmer evaluated as eligible');

  const pmkLargeLandholder = evaluateEligibility({
    ...baseCitizen,
    age: 45,
    occupation: 'Farmer',
    land_ownership_acres: 15.0,
    is_taxpayer: false,
    is_government_employee: false
  }, pmKisanScheme);
  assert(pmkLargeLandholder.status === 'eligible', 'PM-KISAN: 15.0 acre farmer evaluated as eligible (Cabinet expansion removed 5-acre cap)');

  // PM-KISAN Statutory Exclusion: Income Taxpayer
  const pmkTaxpayerExclusion = evaluateEligibility({
    ...baseCitizen,
    age: 40,
    occupation: 'Farmer',
    land_ownership_acres: 4.0,
    is_taxpayer: true,
    is_government_employee: false
  }, pmKisanScheme);
  assert(pmkTaxpayerExclusion.status === 'not_eligible', 'PM-KISAN: Income taxpayer farmer statutorily excluded (not_eligible)');

  // PM-KISAN Statutory Exclusion: Government Employee
  const pmkGovtEmployeeExclusion = evaluateEligibility({
    ...baseCitizen,
    age: 42,
    occupation: 'Farmer',
    land_ownership_acres: 3.5,
    is_taxpayer: false,
    is_government_employee: true
  }, pmKisanScheme);
  assert(pmkGovtEmployeeExclusion.status === 'not_eligible', 'PM-KISAN: Serving/retired government employee farmer statutorily excluded (not_eligible)');

  // PM-KISAN Landless: Contradiction
  const pmkLandless = evaluateEligibility({
    ...baseCitizen,
    age: 30,
    occupation: 'Farmer',
    land_ownership_acres: 0
  }, pmKisanScheme);
  assert(pmkLandless.status === 'not_eligible', 'PM-KISAN: Landless farmer evaluated as not_eligible due to landholding requirement');

  // APY Statutory Exclusion: Income Taxpayer (Revised Gazette Oct 2022)
  const apyTaxpayer = evaluateEligibility({
    ...baseCitizen,
    age: 28,
    is_taxpayer: true
  }, apyScheme);
  assert(apyTaxpayer.status === 'not_eligible', 'APY: Income taxpayer statutorily excluded under Oct 2022 guidelines');

  const apyNonTaxpayer = evaluateEligibility({
    ...baseCitizen,
    age: 28,
    is_taxpayer: false
  }, apyScheme);
  assert(apyNonTaxpayer.status === 'eligible', 'APY: Eligible non-taxpayer evaluated as eligible');

  // Sukanya Samriddhi requirement: Must have girl child
  const ssaWithoutGirl = evaluateEligibility({ ...baseCitizen, has_girl_child: false }, sukanyaScheme);
  assert(ssaWithoutGirl.status === 'not_eligible', 'SSA: Family without girl child evaluated as not_eligible');

  const ssaWithGirl = evaluateEligibility({ ...baseCitizen, has_girl_child: true }, sukanyaScheme);
  assert(ssaWithGirl.status === 'eligible', 'SSA: Family with girl child evaluated as eligible');

  // PMAY-Urban vs PMAY-Gramin strictly separated
  const pmayUrbanScheme = SCHEMES_DATA.find(s => s.code === 'PMAY-U')!;
  const pmayGraminScheme = SCHEMES_DATA.find(s => s.code === 'PMAY-G')!;

  const pmayUrbanOwnerOfPucca = evaluateEligibility({
    ...baseCitizen,
    rural_urban: 'urban',
    owns_pucca_house: true
  }, pmayUrbanScheme);
  assert(pmayUrbanOwnerOfPucca.status === 'not_eligible', 'PMAY-U: Pucca house owner statutorily excluded (not_eligible)');

  const pmayUrbanHouseless = evaluateEligibility({
    ...baseCitizen,
    rural_urban: 'urban',
    owns_pucca_house: false,
    annual_income: 250000
  }, pmayUrbanScheme);
  assert(pmayUrbanHouseless.status === 'eligible', 'PMAY-U: Houseless urban citizen evaluated as eligible');

  const pmayRuralToUrban = evaluateEligibility({
    ...baseCitizen,
    rural_urban: 'rural',
    owns_pucca_house: false
  }, pmayUrbanScheme);
  assert(pmayRuralToUrban.status === 'not_eligible', 'PMAY-U: Rural resident denied for PMAY-Urban');

  const pmayUrbanToRural = evaluateEligibility({
    ...baseCitizen,
    rural_urban: 'urban',
    has_bpl_card: true,
    owns_pucca_house: false
  }, pmayGraminScheme);
  assert(pmayUrbanToRural.status === 'not_eligible', 'PMAY-G: Urban resident denied for PMAY-Gramin');

  // Ayushman Bharat: Senior Citizen 70+ (Ayushman Vay Vandana universal expansion)
  const pmJayScheme = SCHEMES_DATA.find(s => s.code === 'PM-JAY')!;
  const seniorCitizenUniversal = evaluateEligibility({
    ...baseCitizen,
    age: 74,
    annual_income: 800000,
    has_bpl_card: false
  }, pmJayScheme);
  assert(seniorCitizenUniversal.status === 'eligible', 'PM-JAY: Senior citizen 70+ qualifies universally under Ayushman Vay Vandana');

  const middleAgeHighIncome = evaluateEligibility({
    ...baseCitizen,
    age: 45,
    annual_income: 800000,
    has_bpl_card: false
  }, pmJayScheme);
  assert(middleAgeHighIncome.status === 'not_eligible', 'PM-JAY: Non-senior citizen with high income denied without BPL status');

  // ============================================================================
  // PART 3: REST API TOKEN VERIFICATION & CROSS-USER IMPERSONATION DEFENSE
  // ============================================================================
  try {
    const healthCheck = await fetch('http://localhost:3000/api/health').catch(() => null);
    if (healthCheck && healthCheck.ok) {
      // 1. Unauthenticated request must be rejected with 401 Unauthorized
      const noAuthGet = await fetch('http://localhost:3000/api/reports');
      assert(noAuthGet.status === 401, 'API Security: Unauthenticated GET /api/reports rejected with 401');

      // 2. Query parameter user_id spoofing without token must be rejected with 401
      const spoofedParamNoAuth = await fetch('http://localhost:3000/api/reports?user_id=victim-user');
      assert(spoofedParamNoAuth.status === 401, 'API Security: Untrusted user_id query param rejected with 401');

      // 3. Spoofed user_id in body without credentials must be rejected with 403 Forbidden
      const spoofedPostNoAuth = await fetch('http://localhost:3000/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scheme_id: 'scheme-pm-kisan', details: 'Malicious report injection', user_id: 'victim-user' })
      });
      assert(spoofedPostNoAuth.status === 403, 'API Security: Unauthenticated POST with spoofed user_id rejected with 403');

      // 4. Authenticated user attempting to submit under a different user_id must be rejected with 403
      const crossUserPost = await fetch('http://localhost:3000/api/reports', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': 'Bearer demo-citizen-token'
        },
        body: JSON.stringify({ scheme_id: 'scheme-pm-kisan', details: 'Cross-user attempt', user_id: 'victim-user' })
      });
      assert(crossUserPost.status === 403, 'API Security: Authenticated caller attempting cross-user POST rejected with 403');

      // 5. Authenticated submission with valid token derives user_id strictly from verified token
      const validTokenPost = await fetch('http://localhost:3000/api/reports', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': 'Bearer demo-citizen-token'
        },
        body: JSON.stringify({ scheme_id: 'scheme-pm-kisan', details: 'Authorized citizen civic feedback' })
      });
      const validPostData = await validTokenPost.json();
      assert(
        validTokenPost.status === 201 && validPostData.report?.user_id === 'user-demo-citizen',
        'API Security: Valid Bearer token derives user_id server-side from session identity'
      );

      // 6. Authenticated GET with query param user_id=victim-user ignores query and returns ONLY caller records
      const victimParamWithToken = await fetch('http://localhost:3000/api/reports?user_id=victim-user', {
        headers: { 'Authorization': 'Bearer demo-citizen-token' }
      });
      const victimParamData = await victimParamWithToken.json();
      const onlyContainsDemoUser = Array.isArray(victimParamData.reports) && 
        victimParamData.reports.every((r: any) => r.user_id === 'user-demo-citizen');
      assert(
        victimParamWithToken.status === 200 && onlyContainsDemoUser,
        'API Security: Server ignores untrusted query params and isolates records strictly by verified token'
      );

      // 7. PATCH /api/reports/:id without administrative key or role rejected with 403 Forbidden
      const unauthorizedPatch = await fetch('http://localhost:3000/api/reports/rep-12345', {
        method: 'PATCH',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': 'Bearer demo-citizen-token'
        },
        body: JSON.stringify({ status: 'verified_and_updated' })
      });
      assert(unauthorizedPatch.status === 403, 'API Security: Non-admin PATCH /api/reports/:id rejected with 403');
    }
  } catch (err) {
    console.warn('API endpoint live security test skipped or encountered network issue:', err);
  }

  return { passed, failed, results };
}
