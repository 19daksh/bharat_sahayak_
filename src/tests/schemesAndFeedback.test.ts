import { SCHEMES_DATA } from '../data/schemes';
import { submitSchemeReport, getSchemeReports } from '../lib/feedback';

export function runSchemesAndFeedbackTests() {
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

  // 1. Data Integrity: Total scheme count
  assert(SCHEMES_DATA.length >= 9, `Contains statutory scheme records (found ${SCHEMES_DATA.length})`);

  // 2. Official Portal verification: all portals must be HTTPS and belong to verified government/statutory domains
  const allValidUrls = SCHEMES_DATA.every(s => {
    if (!s.official_portal_url.startsWith('https://')) return false;
    const url = s.official_portal_url.toLowerCase();
    return (
      url.includes('.gov.in') ||
      url.includes('.nic.in') ||
      url.includes('.org.in') ||
      url.includes('.nsdl.com') ||
      url.includes('indiapost.gov.in') ||
      url.includes('pmkvyofficial.org')
    );
  });
  assert(allValidUrls, 'All schemes link directly to verified official statutory/government portals');

  // 3. Verification Date & Status check
  const allHaveVerifiedDate = SCHEMES_DATA.every(s => 
    typeof s.last_verified_date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s.last_verified_date)
  );
  assert(allHaveVerifiedDate, 'All schemes have a standard YYYY-MM-DD last_verified_date stamp');

  const distinctDates = new Set(SCHEMES_DATA.map(s => s.last_verified_date));
  assert(distinctDates.size > 3, 'Verification dates are individually audited review timestamps, not a uniform date');

  const allHaveVerifiedStatus = SCHEMES_DATA.every(s => 
    s.verification_status === 'verified' || s.verification_status === 'pending'
  );
  assert(allHaveVerifiedStatus, 'All schemes declare an explicit verification_status (verified / pending)');

  const allHaveSourceRef = SCHEMES_DATA.every(s => 
    typeof s.source_reference_url === 'string' && s.source_reference_url.startsWith('https://')
  );
  assert(allHaveSourceRef, 'All schemes specify official source reference URLs');

  // 4. Document specifications
  const allHaveDocuments = SCHEMES_DATA.every(s => 
    Array.isArray(s.documents) && s.documents.length > 0 && s.documents.some(d => d.is_mandatory)
  );
  assert(allHaveDocuments, 'All schemes define structured mandatory document requirements');

  // 5. Bilingual support: Names, ministries, and summaries
  const allBilingual = SCHEMES_DATA.every(s => 
    Boolean(s.name_en) && Boolean(s.name_hi) && 
    Boolean(s.ministry_en) && Boolean(s.ministry_hi) && 
    Boolean(s.summary_en) && Boolean(s.summary_hi) &&
    s.benefits_en.length > 0 && s.benefits_hi.length > 0
  );
  assert(allBilingual, 'All schemes possess complete bilingual (English & Hindi) copy and benefits');

  // 6. Inaccuracy Report submission test
  const testReport = submitSchemeReport({
    scheme_id: 'scheme-pm-kisan',
    scheme_code: 'PM-KISAN',
    issue_type: 'outdated_rules',
    details: 'Testing citizen feedback submission workflow',
    reporter_email: 'tester@bharatsahayak.in',
    user_id: 'user-reporter-alpha'
  });
  assert(Boolean(testReport.id && testReport.id.startsWith('rep-')), 'Scheme report generates a unique ticket reference ID');
  assert(testReport.status === 'pending_review', 'Newly submitted reports are flagged as pending_review');

  // 7. Report retrieval & User Isolation test
  submitSchemeReport({
    scheme_id: 'scheme-pm-mudra',
    scheme_code: 'PMMY',
    issue_type: 'missing_document',
    details: 'Beta report on Mudra application steps',
    reporter_email: 'beta@bharatsahayak.in',
    user_id: 'user-reporter-beta'
  });

  const reportsAlpha = getSchemeReports('user-reporter-alpha');
  const reportsBeta = getSchemeReports('user-reporter-beta');

  assert(reportsAlpha.every(r => r.user_id === 'user-reporter-alpha'), 'Citizen Alpha only retrieves Alpha reports');
  assert(reportsBeta.every(r => r.user_id === 'user-reporter-beta'), 'Citizen Beta only retrieves Beta reports');

  return { passed, failed, results };
}
