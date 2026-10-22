import { runEligibilityTests } from './eligibility.test';
import { runNotificationTests } from './notifications.test';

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

  const totalPassed = eligResult.passed + notifResult.passed;
  const totalFailed = eligResult.failed + notifResult.failed;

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
