import React, { useState, useEffect } from 'react';
import { 
  X, 
  Mail, 
  Lock, 
  User, 
  Phone, 
  AlertCircle, 
  CheckCircle2, 
  ArrowRight, 
  Shield, 
  LogIn, 
  KeyRound, 
  RotateCcw,
  AlertTriangle,
  Info
} from 'lucide-react';
import { useTranslation } from '../lib/i18n';
import { 
  signInUser, 
  signUpUser, 
  sendMobileOtp, 
  verifyMobileOtp, 
  formatIndianPhoneNumber,
  supabase, 
  isSupabaseConfigured 
} from '../lib/supabase';
import { UserAuth } from '../types';
import { BrandLogo } from './BrandLogo';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess: (user: UserAuth) => void;
}

type AuthMethod = 'otp' | 'email';
type EmailMode = 'signin' | 'signup' | 'forgot';

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onAuthSuccess }) => {
  const { language, t } = useTranslation();
  
  // Auth Method (Mobile OTP vs Email/Password)
  const [authMethod, setAuthMethod] = useState<AuthMethod>('otp');
  const [emailMode, setEmailMode] = useState<EmailMode>('signin');

  // Mobile OTP States
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpToken, setOtpToken] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [otpRecipientPhone, setOtpRecipientPhone] = useState('');
  const [otpCitizenName, setOtpCitizenName] = useState('');
  const [isSmsProviderMissing, setIsSmsProviderMissing] = useState(false);

  // Email States
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');

  // Status & Feedback States
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Resend Countdown Timer
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (resendCooldown > 0) {
      timer = setTimeout(() => {
        setResendCooldown(prev => prev - 1);
      }, 1000);
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [resendCooldown]);

  if (!isOpen) return null;

  const resetMessages = () => {
    setErrorMsg(null);
    setSuccessMsg(null);
    setIsSmsProviderMissing(false);
  };

  // ============================================================================
  // MOBILE OTP HANDLERS
  // ============================================================================
  const handleSendOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    resetMessages();

    const formatted = formatIndianPhoneNumber(phoneNumber);
    if (!formatted.valid) {
      setErrorMsg(
        language === 'hi'
          ? 'कृपया एक मान्य 10-अंकों का भारतीय मोबाइल नंबर दर्ज करें (उदा. 9876543210)।'
          : 'Please enter a valid 10-digit Indian mobile number (e.g. 9876543210).'
      );
      return;
    }

    setLoading(true);
    try {
      const res = await sendMobileOtp(phoneNumber, language);
      setOtpSent(true);
      setOtpRecipientPhone(res.phone);
      setResendCooldown(45);
      setSuccessMsg(res.message);
    } catch (err: any) {
      const msg = err.message || '';
      if (msg.includes('SMS Gateway') || msg.includes('एसएमएस गेटवे') || msg.includes('SMS provider') || msg.includes('not configured')) {
        setIsSmsProviderMissing(true);
      }
      setErrorMsg(msg || (language === 'hi' ? 'ओटीपी भेजने में त्रुटि हुई।' : 'Failed to dispatch OTP.'));
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    resetMessages();

    if (!otpToken || otpToken.trim().length < 4) {
      setErrorMsg(
        language === 'hi'
          ? 'कृपया 6-अंकों का सत्यापन कोड दर्ज करें।'
          : 'Please enter the 6-digit verification code.'
      );
      return;
    }

    setLoading(true);
    try {
      const user = await verifyMobileOtp(
        otpRecipientPhone || phoneNumber, 
        otpToken, 
        otpCitizenName, 
        language
      );
      setSuccessMsg(language === 'hi' ? 'ओटीपी सत्यापित! स्वागत है।' : 'Mobile OTP verified successfully! Welcome.');
      setTimeout(() => {
        onAuthSuccess(user);
        onClose();
      }, 600);
    } catch (err: any) {
      setErrorMsg(err.message || (language === 'hi' ? 'ओटीपी सत्यापन विफल रहा।' : 'OTP verification failed.'));
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (resendCooldown > 0 || loading) return;
    resetMessages();
    setLoading(true);
    try {
      const res = await sendMobileOtp(otpRecipientPhone || phoneNumber, language);
      setResendCooldown(45);
      setSuccessMsg(res.message);
    } catch (err: any) {
      setErrorMsg(err.message || (language === 'hi' ? 'ओटीपी पुनः भेजने में त्रुटि हुई।' : 'Failed to resend OTP.'));
    } finally {
      setLoading(false);
    }
  };

  // ============================================================================
  // EMAIL / PASSWORD HANDLERS
  // ============================================================================
  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    resetMessages();
    setLoading(true);

    try {
      if (emailMode === 'signin') {
        if (!email || !password) {
          throw new Error(language === 'hi' ? 'कृपया ईमेल और पासवर्ड दर्ज करें।' : 'Please enter your email and password.');
        }
        const user = await signInUser(email, password);
        setSuccessMsg(language === 'hi' ? 'सफलतापूर्वक लॉगिन हो गया!' : 'Successfully signed in!');
        setTimeout(() => {
          onAuthSuccess(user);
          onClose();
        }, 600);
      } else if (emailMode === 'signup') {
        if (!email || !password || !fullName) {
          throw new Error(language === 'hi' ? 'कृपया सभी आवश्यक फ़ील्ड भरें।' : 'Please fill in all required fields.');
        }
        if (password.length < 6) {
          throw new Error(language === 'hi' ? 'पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।' : 'Password must be at least 6 characters.');
        }
        const user = await signUpUser(email, password, fullName);
        setSuccessMsg(
          language === 'hi'
            ? 'खाता सफलतापूर्वक बनाया गया! यदि आवश्यक हो, तो कृपया अपना ईमेल सत्यापित करें।'
            : 'Account created successfully! Check your email for confirmation if required.'
        );
        setTimeout(() => {
          onAuthSuccess(user);
          onClose();
        }, 800);
      } else if (emailMode === 'forgot') {
        if (!email) {
          throw new Error(language === 'hi' ? 'कृपया अपना पंजीकृत ईमेल दर्ज करें।' : 'Please enter your registered email.');
        }
        if (isSupabaseConfigured && supabase) {
          const { error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: window.location.origin
          });
          if (error) throw error;
        }
        setSuccessMsg(
          language === 'hi'
            ? 'पासवर्ड रीसेट लिंक आपके ईमेल पर भेज दिया गया है।'
            : 'Password reset link has been dispatched to your email.'
        );
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Authentication error');
    } finally {
      setLoading(false);
    }
  };

  // One-Click Demo Profile
  const handleDemoLogin = async () => {
    setLoading(true);
    resetMessages();
    try {
      const demoUser: UserAuth = {
        id: 'user-demo-citizen',
        email: 'citizen.bharat@gov.in',
        phone: '+919876543210',
        role: 'citizen'
      };
      localStorage.setItem('bharat_sahayak_auth', JSON.stringify(demoUser));
      setSuccessMsg(language === 'hi' ? 'डेमो नागरिक प्रोफ़ाइल सक्रिय!' : 'Demo Citizen Profile Loaded!');
      setTimeout(() => {
        onAuthSuccess(demoUser);
        onClose();
      }, 400);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs transition-opacity">
      <div 
        id="auth-modal-card"
        className="relative w-full max-w-md bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-2xl overflow-hidden transition-all text-stone-900 dark:text-stone-100 max-h-[92vh] flex flex-col"
      >
        {/* Header Ribbon */}
        <div className="bg-stone-900 dark:bg-stone-950 px-6 py-4 flex items-center justify-between text-white border-b border-stone-800 shrink-0">
          <div className="flex items-center gap-2">
            <BrandLogo flagSize={28} showTag={false} showSubtitle={false} textColor="text-white" />
            <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
              Civic Auth
            </span>
          </div>
          <button
            id="btn-close-auth-modal"
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-stone-800 text-stone-400 hover:text-white transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Primary Auth Method Tabs (Mobile OTP vs Email/Password) */}
        <div className="grid grid-cols-2 p-1.5 bg-stone-100 dark:bg-stone-800 border-b border-stone-200 dark:border-stone-700 shrink-0">
          <button
            id="btn-auth-method-otp"
            type="button"
            onClick={() => { setAuthMethod('otp'); resetMessages(); }}
            className={`py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
              authMethod === 'otp'
                ? 'bg-white dark:bg-stone-900 text-stone-900 dark:text-white shadow-xs'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
            }`}
          >
            <Phone className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span>{t.authMobileOtp}</span>
            <span className="text-[9px] px-1 py-0.2 rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 font-bold">
              {language === 'hi' ? 'अनुशंसित' : 'Fast'}
            </span>
          </button>

          <button
            id="btn-auth-method-email"
            type="button"
            onClick={() => { setAuthMethod('email'); resetMessages(); }}
            className={`py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
              authMethod === 'email'
                ? 'bg-white dark:bg-stone-900 text-stone-900 dark:text-white shadow-xs'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
            }`}
          >
            <Mail className="w-3.5 h-3.5 text-stone-500" />
            <span>{t.authEmailPassword}</span>
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 overflow-y-auto flex-1">
          {/* Header Title */}
          <div className="mb-4">
            <h2 className="text-lg font-bold tracking-tight text-stone-900 dark:text-stone-100">
              {authMethod === 'otp' && (
                otpSent 
                  ? (language === 'hi' ? 'ओटीपी सत्यापन करें' : 'Verify Mobile OTP')
                  : (language === 'hi' ? 'मोबाइल नंबर से त्वरित प्रवेश' : 'Fast Access with Mobile OTP')
              )}
              {authMethod === 'email' && emailMode === 'signin' && (language === 'hi' ? 'ईमेल से लॉगिन करें' : 'Sign In with Email')}
              {authMethod === 'email' && emailMode === 'signup' && (language === 'hi' ? 'नया नागरिक खाता बनाएं' : 'Create Citizen Account')}
              {authMethod === 'email' && emailMode === 'forgot' && (language === 'hi' ? 'पासवर्ड रीसेट करें' : 'Reset Account Password')}
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
              {authMethod === 'otp' 
                ? (language === 'hi' 
                    ? 'बिना पासवर्ड के सीधे अपने 10-अंकों के मोबाइल नंबर पर एसएमएस ओटीपी प्राप्त करें।' 
                    : 'Log in without passwords using a 6-digit one-time code sent directly to your phone.')
                : (language === 'hi' 
                    ? 'सुरक्षित रूप से अपनी पात्रता, दस्तावेज और आवेदन प्रबंधित करें।' 
                    : 'Securely manage your scheme eligibility, document readiness, and applications.')}
            </p>
          </div>

          {/* Feedback Messages */}
          {errorMsg && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <div className="flex-1 text-left leading-relaxed">
                <span>{errorMsg}</span>
              </div>
            </div>
          )}

          {/* Special SMS Gateway Missing Guidance Banner */}
          {isSmsProviderMissing && (
            <div className="mb-4 p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-xs space-y-2">
              <div className="flex items-center gap-2 font-bold text-amber-950 dark:text-amber-100">
                <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                <span>
                  {language === 'hi' ? 'एसएमएस गेटवे कॉन्फ़िगरेशन आवश्यक' : 'External SMS Provider Required'}
                </span>
              </div>
              <p className="text-[11px] leading-relaxed text-amber-800 dark:text-amber-300">
                {language === 'hi'
                  ? 'सुपाबेस फोन प्रमाणीकरण के लिए ट्विलियो (Twilio), मैसेज बर्ड (MessageBird) या कस्टम एसएमएस हुक को सुपाबेस कंसोल में कॉन्फ़िगर करना होता है। तब तक आप ईमेल से लॉगिन कर सकते हैं या डेमो प्रोफ़ाइल का उपयोग कर सकते हैं।'
                  : 'Supabase Phone Auth requires configuring an active SMS Provider (e.g. Twilio, MessageBird, or custom SMS hook) under Supabase Dashboard → Authentication → Providers → Phone. You can proceed immediately using Email Login or Demo Profile below.'}
              </p>
              <div className="flex items-center gap-2 pt-1 flex-wrap">
                <button
                  type="button"
                  onClick={() => { setAuthMethod('email'); resetMessages(); }}
                  className="px-2.5 py-1 rounded bg-amber-200 dark:bg-amber-900/60 hover:bg-amber-300 dark:hover:bg-amber-900 text-amber-950 dark:text-amber-100 text-[11px] font-semibold transition-colors cursor-pointer"
                >
                  {language === 'hi' ? 'ईमेल लॉगिन का उपयोग करें' : 'Switch to Email Login'}
                </button>
                <button
                  type="button"
                  onClick={handleDemoLogin}
                  className="px-2.5 py-1 rounded bg-white dark:bg-stone-800 hover:bg-stone-100 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 border border-amber-300 dark:border-amber-800 text-[11px] font-semibold transition-colors cursor-pointer"
                >
                  {language === 'hi' ? 'डेमो प्रोफ़ाइल लोड करें' : 'Load Demo Profile'}
                </button>
              </div>
            </div>
          )}

          {successMsg && (
            <div className="mb-4 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-emerald-700 dark:text-emerald-300 text-xs flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* ==================================================================== */}
          {/* METHOD 1: MOBILE OTP FLOW */}
          {/* ==================================================================== */}
          {authMethod === 'otp' && (
            <div>
              {!otpSent ? (
                /* Step 1: Input Mobile Number */
                <form onSubmit={handleSendOtp} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                      {t.authMobileNumber} <span className="text-red-500">*</span>
                    </label>
                    <div className="relative flex rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 overflow-hidden focus-within:ring-2 focus-within:ring-amber-500">
                      <div className="px-3 py-2 bg-stone-100 dark:bg-stone-700 border-r border-stone-300 dark:border-stone-600 flex items-center gap-1.5 text-xs font-semibold text-stone-700 dark:text-stone-200 select-none">
                        <span className="text-sm">🇮🇳</span>
                        <span>+91</span>
                      </div>
                      <input
                        id="input-auth-phone"
                        type="tel"
                        required
                        maxLength={10}
                        pattern="[0-9]*"
                        inputMode="numeric"
                        value={phoneNumber}
                        onChange={(e) => {
                          const digits = e.target.value.replace(/\D/g, '').slice(0, 10);
                          setPhoneNumber(digits);
                        }}
                        placeholder="9876543210"
                        className="w-full px-3 py-2 text-xs bg-transparent text-stone-900 dark:text-stone-100 focus:outline-none font-mono"
                      />
                    </div>
                    <p className="text-[10px] text-stone-400 mt-1">
                      {language === 'hi' ? 'मान्य 10-अंकों का भारतीय मोबाइल नंबर दर्ज करें (6, 7, 8 या 9 से शुरू)' : 'Enter 10-digit mobile number starting with 6, 7, 8, or 9'}
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                      {language === 'hi' ? 'पूरा नाम (वैकल्पिक)' : 'Citizen Name (Optional)'}
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
                      <input
                        id="input-auth-otp-name"
                        type="text"
                        value={otpCitizenName}
                        onChange={(e) => setOtpCitizenName(e.target.value)}
                        placeholder="e.g. Rameshwar Kumar"
                        className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />
                    </div>
                  </div>

                  <button
                    id="btn-send-mobile-otp"
                    type="submit"
                    disabled={loading || phoneNumber.length < 10}
                    className="w-full py-2.5 px-4 rounded-xl bg-stone-900 hover:bg-stone-800 dark:bg-amber-500 dark:hover:bg-amber-600 dark:text-stone-950 text-white text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-2 mt-2 disabled:opacity-50"
                  >
                    {loading ? (
                      <span>{language === 'hi' ? 'एसएमएस भेजा जा रहा है...' : 'Sending SMS...'}</span>
                    ) : (
                      <>
                        <span>{t.authSendOtp}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                /* Step 2: Input 6-Digit Verification Code */
                <form onSubmit={handleVerifyOtp} className="space-y-4">
                  <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-emerald-500" />
                      <div>
                        <span className="text-stone-500 dark:text-stone-400 text-[10px] block">
                          {language === 'hi' ? 'सत्यापन कोड भेजा गया:' : 'OTP sent to:'}
                        </span>
                        <strong className="text-stone-900 dark:text-stone-100 font-mono">
                          {otpRecipientPhone || `+91 ${phoneNumber}`}
                        </strong>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => { setOtpSent(false); setOtpToken(''); resetMessages(); }}
                      className="text-amber-600 dark:text-amber-400 hover:underline text-[11px] font-semibold cursor-pointer"
                    >
                      {t.authChangePhone}
                    </button>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                      {t.authEnterOtp} <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <KeyRound className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
                      <input
                        id="input-mobile-otp"
                        type="text"
                        required
                        maxLength={6}
                        pattern="[0-9]*"
                        inputMode="numeric"
                        autoFocus
                        value={otpToken}
                        onChange={(e) => setOtpToken(e.target.value.replace(/\D/g, '').slice(0, 6))}
                        placeholder="••••••"
                        className="w-full pl-10 pr-3 py-2.5 text-center tracking-[0.4em] font-mono text-base font-bold rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />
                    </div>
                    <p className="text-[10px] text-stone-400 mt-1">
                      {language === 'hi' ? 'अपने फोन पर प्राप्त 6 अंकों का संख्यात्मक कोड दर्ज करें' : 'Enter the 6-digit numeric code received on your phone'}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="text-stone-500 dark:text-stone-400 text-[11px]">
                      {resendCooldown > 0 ? (
                        <span>{t.authResendIn}: <strong className="font-mono text-stone-800 dark:text-stone-200">{resendCooldown}s</strong></span>
                      ) : (
                        <span>{language === 'hi' ? 'कोड नहीं मिला?' : 'Didn’t receive code?'}</span>
                      )}
                    </span>
                    <button
                      id="btn-resend-mobile-otp"
                      type="button"
                      disabled={resendCooldown > 0 || loading}
                      onClick={handleResendOtp}
                      className="text-amber-600 dark:text-amber-400 hover:underline text-[11px] font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>{t.authResendOtp}</span>
                    </button>
                  </div>

                  <button
                    id="btn-verify-mobile-otp"
                    type="submit"
                    disabled={loading || otpToken.length < 4}
                    className="w-full py-2.5 px-4 rounded-xl bg-stone-900 hover:bg-stone-800 dark:bg-amber-500 dark:hover:bg-amber-600 dark:text-stone-950 text-white text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-2 mt-2 disabled:opacity-50"
                  >
                    {loading ? (
                      <span>{language === 'hi' ? 'सत्यापित हो रहा है...' : 'Verifying Code...'}</span>
                    ) : (
                      <>
                        <Shield className="w-3.5 h-3.5" />
                        <span>{t.authVerifyOtp}</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          )}

          {/* ==================================================================== */}
          {/* METHOD 2: EMAIL / PASSWORD FLOW */}
          {/* ==================================================================== */}
          {authMethod === 'email' && (
            <div>
              {/* Sub-mode selector (Sign In vs Create Account) */}
              <div className="grid grid-cols-2 p-1 bg-stone-100 dark:bg-stone-800 rounded-lg mb-4">
                <button
                  id="btn-tab-signin"
                  type="button"
                  onClick={() => { setEmailMode('signin'); resetMessages(); }}
                  className={`py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    emailMode === 'signin'
                      ? 'bg-white dark:bg-stone-900 text-stone-900 dark:text-white shadow-2xs'
                      : 'text-stone-600 dark:text-stone-400'
                  }`}
                >
                  {t.authSignIn}
                </button>
                <button
                  id="btn-tab-signup"
                  type="button"
                  onClick={() => { setEmailMode('signup'); resetMessages(); }}
                  className={`py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    emailMode === 'signup'
                      ? 'bg-white dark:bg-stone-900 text-stone-900 dark:text-white shadow-2xs'
                      : 'text-stone-600 dark:text-stone-400'
                  }`}
                >
                  {t.authSignUp}
                </button>
              </div>

              <form onSubmit={handleEmailSubmit} className="space-y-3.5">
                {emailMode === 'signup' && (
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                      {language === 'hi' ? 'पूरा नाम' : 'Full Name'}
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
                      <input
                        id="input-auth-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Rameshwar Kumar"
                        className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    {language === 'hi' ? 'ईमेल पता' : 'Email Address'}
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
                    <input
                      id="input-auth-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="citizen@example.com"
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                </div>

                {emailMode !== 'forgot' && (
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
                        {language === 'hi' ? 'पासवर्ड' : 'Password'}
                      </label>
                      {emailMode === 'signin' && (
                        <button
                          id="btn-forgot-password"
                          type="button"
                          onClick={() => { setEmailMode('forgot'); resetMessages(); }}
                          className="text-[11px] text-amber-600 dark:text-amber-400 hover:underline cursor-pointer"
                        >
                          {language === 'hi' ? 'पासवर्ड भूल गए?' : 'Forgot password?'}
                        </button>
                      )}
                    </div>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
                      <input
                        id="input-auth-password"
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />
                    </div>
                  </div>
                )}

                <button
                  id="btn-submit-auth"
                  type="submit"
                  disabled={loading}
                  className="w-full py-2.5 px-4 rounded-xl bg-stone-900 hover:bg-stone-800 dark:bg-amber-500 dark:hover:bg-amber-600 dark:text-stone-950 text-white text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-2 mt-2 disabled:opacity-50"
                >
                  {loading ? (
                    <span>{language === 'hi' ? 'प्रक्रिया जारी है...' : 'Processing...'}</span>
                  ) : (
                    <>
                      <span>
                        {emailMode === 'signin' && (language === 'hi' ? 'लॉगिन करें' : 'Sign In')}
                        {emailMode === 'signup' && (language === 'hi' ? 'खाता बनाएं' : 'Create Account')}
                        {emailMode === 'forgot' && (language === 'hi' ? 'रीसेट लिंक भेजें' : 'Send Reset Link')}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>

                {emailMode === 'forgot' && (
                  <button
                    type="button"
                    onClick={() => setEmailMode('signin')}
                    className="w-full text-center text-xs text-stone-500 dark:text-stone-400 hover:underline mt-2 cursor-pointer"
                  >
                    {language === 'hi' ? 'लॉगिन पर वापस जाएं' : 'Back to Sign In'}
                  </button>
                )}
              </form>
            </div>
          )}

          {/* Quick Demo Citizen Profile Button */}
          <div className="mt-5 pt-4 border-t border-stone-200 dark:border-stone-800 text-center">
            <p className="text-[11px] text-stone-500 dark:text-stone-400 mb-2">
              {language === 'hi' ? 'त्वरित अन्वेषण हेतु डेमो नागरिक प्रोफ़ाइल:' : 'Want to explore without signing up?'}
            </p>
            <button
              id="btn-quick-demo-profile"
              type="button"
              onClick={handleDemoLogin}
              className="w-full py-2 px-3 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-800/80 hover:bg-stone-100 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
            >
              <Shield className="w-3.5 h-3.5 text-emerald-500" />
              <span>{language === 'hi' ? 'डेमो नागरिक प्रोफ़ाइल से प्रवेश करें' : 'Use Demo Citizen Profile (One-Click)'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
