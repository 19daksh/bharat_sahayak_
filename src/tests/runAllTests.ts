import { runEligibilityTests } from './eligibility.test';
import { runNotificationTests } from './notifications.test';
import { runSchemesAndFeedbackTests } from './schemesAndFeedback.test';
import { runActionPlanTests } from './actionPlan.test';
import { runDataIsolationAndSecurityTests } from './dataIsolationAndSecurity.test';
import { runAuthAndMobileOtpTests } from './authAndMobileOtp.test';

async function main() {
  console.log('========================================');
  console.log('RUNNING BHARAT SAHAYAK TEST SUITE');
  console.log('========================================\n');

  console.log('--- 1. Eligibility Rule Engine Tests ---');
  const eligResult = runEligibilityTests();
  eligResult.results.forEach(r => console.log(r));
  console.log(`Passed: ${eligResult.passed}, Failed: ${eligResult.failed}\n`);

  console.log('--- 2. Notifications & User Isolation Tests ---');
  const notifResult = await runNotificationTests();
  notifResult.results.forEach(r => console.log(r));
  console.log(`Passed: ${notifResult.passed}, Failed: ${notifResult.failed}\n`);

  console.log('--- 3. Scheme Catalog & Feedback Tests ---');
  const schemeResult = runSchemesAndFeedbackTests();
  schemeResult.results.forEach(r => console.log(r));
  console.log(`Passed: ${schemeResult.passed}, Failed: ${schemeResult.failed}\n`);

  console.log('--- 4. Action Plan & Document Synchronization Tests ---');
  const actionResult = await runActionPlanTests();
  actionResult.results.forEach(r => console.log(r));
  console.log(`Passed: ${actionResult.passed}, Failed: ${actionResult.failed}\n`);

  console.log('--- 5. Data Isolation, Boundary Conditions & Exclusions Tests ---');
  const securityResult = await runDataIsolationAndSecurityTests();
  securityResult.results.forEach(r => console.log(r));
  console.log(`Passed: ${securityResult.passed}, Failed: ${securityResult.failed}\n`);

  console.log('--- 6. Mobile OTP Authentication & Scroll Stabilization Tests ---');
  const authResult = await runAuthAndMobileOtpTests();
  authResult.results.forEach(r => console.log(r));
  console.log(`Passed: ${authResult.passed}, Failed: ${authResult.failed}\n`);

  const totalPassed = eligResult.passed + notifResult.passed + schemeResult.passed + actionResult.passed + securityResult.passed + authResult.passed;
  const totalFailed = eligResult.failed + notifResult.failed + schemeResult.failed + actionResult.failed + securityResult.failed + authResult.failed;

  console.log('========================================');
  console.log(`TOTAL: ${totalPassed} PASSED, ${totalFailed} FAILED`);
  console.log('========================================');

  if (totalFailed > 0) {
    process.exit(1);
  } else {
    process.exit(0);
  }
}

main().catch(err => {
  console.error('Test runner error:', err);
  process.exit(1);
});
