import { 
  formatIndianPhoneNumber, 
  sendMobileOtp, 
  verifyMobileOtp,
  getCurrentUser
} from '../lib/supabase';
import fs from 'fs';
import path from 'path';

export async function runAuthAndMobileOtpTests() {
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

  // 1. Phone number format validation
  const valid10 = formatIndianPhoneNumber('9876543210');
  assert(valid10.valid && valid10.formatted === '+919876543210', 'Format: 10-digit mobile number formats to E.164 (+919876543210)');

  const validWithCountryCode = formatIndianPhoneNumber('919876543210');
  assert(validWithCountryCode.valid && validWithCountryCode.formatted === '+919876543210', 'Format: 12-digit number with 91 prefix formats cleanly');

  const validWithLeadingZero = formatIndianPhoneNumber('09876543210');
  assert(validWithLeadingZero.valid && validWithLeadingZero.formatted === '+919876543210', 'Format: 11-digit number with leading 0 formats cleanly');

  const invalidStartingDigit = formatIndianPhoneNumber('4876543210');
  assert(!invalidStartingDigit.valid, 'Format: Mobile numbers not starting with 6-9 are rejected');

  const tooShort = formatIndianPhoneNumber('98765432');
  assert(!tooShort.valid, 'Format: Incomplete mobile numbers are rejected');

  const emptyPhone = formatIndianPhoneNumber('');
  assert(!emptyPhone.valid, 'Format: Empty phone strings are rejected');

  // 2. Error handling when SMS / Supabase is unconfigured (NO fake OTP success)
  let sendErrorThrown = false;
  let sendErrorNotice = '';
  try {
    await sendMobileOtp('9876543210');
  } catch (err: any) {
    sendErrorThrown = true;
    sendErrorNotice = err.message || '';
  }
  assert(sendErrorThrown, 'sendMobileOtp: Throws real configuration error instead of faking success');
  assert(
    sendErrorNotice.includes('configured') || 
    sendErrorNotice.includes('Gateway') || 
    sendErrorNotice.includes('provider') ||
    sendErrorNotice.includes('कॉन्फ़िगर'),
    'sendMobileOtp: Explicitly guides citizen or admin on SMS provider / Supabase configuration'
  );

  // 3. Verification validation
  let verifyErrorThrown = false;
  try {
    await verifyMobileOtp('9876543210', '12'); // token too short
  } catch (err: any) {
    verifyErrorThrown = true;
  }
  assert(verifyErrorThrown, 'verifyMobileOtp: Rejects malformed OTP tokens');

  // 4. Scroll Stabilization Audit
  const cssPath = path.join(process.cwd(), 'src/index.css');
  const cssContent = fs.existsSync(cssPath) ? fs.readFileSync(cssPath, 'utf-8') : '';
  const htmlHasSmoothScroll = /html\s*\{[^}]*scroll-behavior\s*:\s*smooth/i.test(cssContent);
  assert(!htmlHasSmoothScroll, 'Scroll Fix: html root does not have continuous scroll-behavior: smooth');

  const aiAssistantPath = path.join(process.cwd(), 'src/components/AiAssistant.tsx');
  const aiContent = fs.existsSync(aiAssistantPath) ? fs.readFileSync(aiAssistantPath, 'utf-8') : '';
  const hasWindowScrollIntoView = /scrollIntoView/i.test(aiContent);
  assert(!hasWindowScrollIntoView, 'Scroll Fix: AiAssistant does not invoke window scrollIntoView() on message state changes');

  return { results, passed, failed };
}
