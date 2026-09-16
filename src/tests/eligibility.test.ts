import { evaluateEligibility } from '../lib/eligibility';
import { SCHEMES_DATA } from '../data/schemes';
import { Profile } from '../types';

export function runEligibilityTests(): { passed: number; failed: number; results: string[] } {
  const results: string[] = [];
  let passed = 0;
  let failed = 0;

  function assert(condition: boolean, testName: string) {
    if (condition) {
      passed++;
      results.push(`✓ PASS: ${testName}`);
    } else {
      failed++;
      results.push(`✗ FAIL: ${testName}`);
    }
  }

  const pmKisan = SCHEMES_DATA.find(s => s.code === 'PM-KISAN')!;
  const ssa = SCHEMES_DATA.find(s => s.code === 'SSA')!;
  const pmSvanidhi = SCHEMES_DATA.find(s => s.code === 'PM-SVANidhi')!;

  // TEST 1: Fully qualified farmer for PM-KISAN
  const farmerProfile: Partial<Profile> = {
    age: 42,
    gender: 'male',
    occupation: 'Farmer',
    land_ownership_acres: 2.5,
    state: 'Uttar Pradesh'
  };
  const res1 = evaluateEligibility(farmerProfile, pmKisan);
  assert(res1.status === 'eligible', 'Eligible farmer should be marked eligible for PM-KISAN');
  assert(res1.breakdown.every(b => b.status === 'PASS'), 'All criteria should pass for qualified farmer');

  // TEST 2: Missing land ownership acreage should be potentially_eligible, NOT not_eligible
  const incompleteProfile: Partial<Profile> = {
    age: 35,
    gender: 'female',
    occupation: 'Farmer'
    // land_ownership_acres is missing!
  };
  const res2 = evaluateEligibility(incompleteProfile, pmKisan);
  assert(res2.status === 'potentially_eligible', 'Missing profile info must yield potentially_eligible, never not_eligible');
  assert(res2.missing_profile_fields.includes('land_ownership_acres'), 'Missing land_ownership_acres must be identified');

  // TEST 3: Definite disqualification (e.g. Non-farmer landless for PM-KISAN)
  const softwareEngineerProfile: Partial<Profile> = {
    age: 28,
    gender: 'male',
    occupation: 'Software Engineer',
    land_ownership_acres: 0
  };
  const res3 = evaluateEligibility(softwareEngineerProfile, pmKisan);
  assert(res3.status === 'not_eligible', 'Non-landholding non-farmer must be marked not_eligible for PM-KISAN');
  assert(res3.reasons_en.length > 0, 'Disqualification reasons must be provided');

  // TEST 4: Sukanya Samriddhi Account requires girl child
  const parentWithGirlChild: Partial<Profile> = {
    age: 32,
    gender: 'female',
    has_girl_child: true
  };
  const res4 = evaluateEligibility(parentWithGirlChild, ssa);
  assert(res4.status === 'eligible', 'Parent with girl child qualifies for SSA');

  const parentWithoutGirlChild: Partial<Profile> = {
    age: 32,
    gender: 'male',
    has_girl_child: false
  };
  const res5 = evaluateEligibility(parentWithoutGirlChild, ssa);
  assert(res5.status === 'not_eligible', 'Family without girl child should not be eligible for SSA');

  // TEST 5: PM SVANidhi requires street vendor & urban residence
  const streetVendorUrban: Partial<Profile> = {
    age: 29,
    rural_urban: 'urban',
    is_street_vendor: true,
    occupation: 'Street Vendor'
  };
  const res6 = evaluateEligibility(streetVendorUrban, pmSvanidhi);
  assert(res6.status === 'eligible', 'Urban street vendor qualifies for PM SVANidhi');

  return { passed, failed, results };
}
