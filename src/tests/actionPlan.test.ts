import { getOrInitializeSchemeActionPlan } from '../lib/actionPlan';
import { SCHEMES_DATA } from '../data/schemes';
import { EligibilityResult, UserDocument, Application } from '../types';

export async function runActionPlanTests() {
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

  const testUser = 'user-action-plan-test-' + Date.now();
  const pmKisan = SCHEMES_DATA[0];

  // 1. Initial plan creation without existing data
  const initialPlan = await getOrInitializeSchemeActionPlan(testUser, pmKisan);
  assert(initialPlan.items.length === 5, 'Action plan contains exactly 5 procedural steps');
  assert(initialPlan.progressPercentage === 0, 'New action plan starts at 0% progress');
  assert(initialPlan.nextStep?.step_number === 1, 'Next step points to Step 1 (Check Eligibility)');

  // 2. Action plan synchronization when citizen is eligible
  const eligibleResult: EligibilityResult = {
    status: 'eligible',
    scorePercentage: 100,
    breakdown: [
      {
        criterion: 'Occupation',
        status: 'PASS',
        message_en: 'Farmer occupation matches',
        message_hi: 'किसान व्यवसाय सुसंगत है'
      }
    ],
    reasons_en: ['Qualified landholder farmer'],
    reasons_hi: ['पात्र भूधारक किसान'],
    missing_profile_fields: []
  };

  const planWithElig = await getOrInitializeSchemeActionPlan(
    testUser, 
    pmKisan, 
    eligibleResult
  );
  const step1 = planWithElig.items.find(i => i.step_number === 1);
  assert(step1?.status === 'completed', 'Step 1 automatically completes when eligibility evaluated');
  assert(planWithElig.progressPercentage >= 20, 'Progress percentage reflects completed Step 1');

  // 3. Action plan synchronization when all required documents are ready
  const userDocs: UserDocument[] = pmKisan.documents.map((doc, idx) => ({
    id: `doc-ready-${idx}`,
    user_id: testUser,
    document_name: doc.document_name_en,
    status: 'ready',
    updated_at: new Date().toISOString()
  }));

  const planWithDocs = await getOrInitializeSchemeActionPlan(
    testUser,
    pmKisan,
    eligibleResult,
    userDocs
  );
  const step2 = planWithDocs.items.find(i => i.step_number === 2);
  assert(step2?.status === 'completed', 'Step 2 completes when all scheme mandatory documents are ready');

  // 4. Action plan synchronization when an application reference is recorded
  const testApp: Application = {
    id: 'app-test-1',
    user_id: testUser,
    scheme_id: pmKisan.id,
    reference_number: 'PMK-2026-9999',
    status: 'submitted',
    applied_date: '2026-03-01',
    portal_url: pmKisan.official_portal_url,
    notes: 'Self-reported farmer registration test',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };

  const planWithApp = await getOrInitializeSchemeActionPlan(
    testUser,
    pmKisan,
    eligibleResult,
    userDocs,
    [testApp]
  );
  const step5 = planWithApp.items.find(i => i.step_number === 5);
  assert(step5?.status === 'completed', 'Step 5 marks completed when citizen records an official reference');

  return { passed, failed, results };
}
