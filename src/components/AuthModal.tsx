import React, { useState } from 'react';
import { X, Mail, Lock, User, AlertCircle, CheckCircle2, ArrowRight, Shield, LogIn, KeyRound } from 'lucide-react';
import { useTranslation } from '../lib/i18n';
import { signInUser, signUpUser, supabase, isSupabaseConfigured } from '../lib/supabase';
import { UserAuth } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess: (user: UserAuth) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onAuthSuccess }) => {
  const { language, t } = useTranslation();
  const [mode, setMode] = useState<'signin' | 'signup' | 'forgot'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setLoading(true);

    try {
      if (mode === 'signin') {
        if (!email || !password) {
          throw new Error(language === 'hi' ? 'कृपया ईमेल और पासवर्ड दर्ज करें।' : 'Please enter your email and password.');
        }
        const user = await signInUser(email, password);
        setSuccessMsg(language === 'hi' ? 'सफलतापूर्वक लॉगिन हो गया!' : 'Successfully signed in!');
        setTimeout(() => {
          onAuthSuccess(user);
          onClose();
        }, 600);
      } else if (mode === 'signup') {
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
        }, 900);
      } else if (mode === 'forgot') {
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

  const handleDemoLogin = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const demoUser: UserAuth = {
        id: 'user-demo-citizen',
        email: 'citizen.bharat@gov.in',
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
        className="relative w-full max-w-md bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-2xl overflow-hidden transition-all text-stone-900 dark:text-stone-100"
      >
        {/* Header Ribbon */}
        <div className="bg-stone-900 dark:bg-stone-950 px-6 py-4 flex items-center justify-between text-white border-b border-stone-800">
          <div className="flex items-center gap-2">
            <span className="text-base" role="img" aria-label="India Flag">🇮🇳</span>
            <span className="font-serif font-bold text-base tracking-wide">Bharat Sahayak</span>
            <span className="text-[10px] uppercase tracking-wider font-semibold px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
              Auth
            </span>
          </div>
          <button
            id="btn-close-auth-modal"
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-stone-800 text-stone-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Selector Tabs */}
        <div className="grid grid-cols-2 p-1.5 bg-stone-100 dark:bg-stone-800 border-b border-stone-200 dark:border-stone-700">
          <button
            id="btn-tab-signin"
            type="button"
            onClick={() => { setMode('signin'); setErrorMsg(null); setSuccessMsg(null); }}
            className={`py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              mode === 'signin'
                ? 'bg-white dark:bg-stone-900 text-stone-900 dark:text-white shadow-xs'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
            }`}
          >
            {language === 'hi' ? 'लॉगिन करें' : 'Sign In'}
          </button>
          <button
            id="btn-tab-signup"
            type="button"
            onClick={() => { setMode('signup'); setErrorMsg(null); setSuccessMsg(null); }}
            className={`py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              mode === 'signup'
                ? 'bg-white dark:bg-stone-900 text-stone-900 dark:text-white shadow-xs'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
            }`}
          >
            {language === 'hi' ? 'नया खाता बनाएं' : 'Create Account'}
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6">
          <div className="mb-4">
            <h2 className="text-lg font-bold font-serif text-stone-900 dark:text-stone-100">
              {mode === 'signin' && (language === 'hi' ? 'अपने खाते में प्रवेश करें' : 'Access Citizen Account')}
              {mode === 'signup' && (language === 'hi' ? 'भारत सहायक पर पंजीकरण करें' : 'Register Citizen Account')}
              {mode === 'forgot' && (language === 'hi' ? 'पासवर्ड रीसेट करें' : 'Reset Account Password')}
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
              {language === 'hi' 
                ? 'सुरक्षित रूप से अपनी पात्रता, दस्तावेज और आवेदन प्रबंधित करें।' 
                : 'Securely manage your scheme eligibility, document readiness, and applications.'}
            </p>
          </div>

          {/* Feedback Messages */}
          {errorMsg && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="mb-4 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-emerald-700 dark:text-emerald-300 text-xs flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            {mode === 'signup' && (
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

            {mode !== 'forgot' && (
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
                    {language === 'hi' ? 'पासवर्ड' : 'Password'}
                  </label>
                  {mode === 'signin' && (
                    <button
                      id="btn-forgot-password"
                      type="button"
                      onClick={() => { setMode('forgot'); setErrorMsg(null); setSuccessMsg(null); }}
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
                    {mode === 'signin' && (language === 'hi' ? 'लॉगिन करें' : 'Sign In')}
                    {mode === 'signup' && (language === 'hi' ? 'खाता बनाएं' : 'Create Account')}
                    {mode === 'forgot' && (language === 'hi' ? 'रीसेट लिंक भेजें' : 'Send Reset Link')}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>

            {mode === 'forgot' && (
              <button
                type="button"
                onClick={() => setMode('signin')}
                className="w-full text-center text-xs text-stone-500 dark:text-stone-400 hover:underline mt-2 cursor-pointer"
              >
                {language === 'hi' ? 'लॉगिन पर वापस जाएं' : 'Back to Sign In'}
              </button>
            )}
          </form>

          {/* Quick Demo Citizen Profile Button */}
          <div className="mt-5 pt-4 border-t border-stone-200 dark:border-stone-800 text-center">
            <p className="text-[11px] text-stone-500 dark:text-stone-400 mb-2">
              {language === 'hi' ? 'त्वरित परीक्षण के लिए डेमो नागरिक प्रोफ़ाइल:' : 'Want to explore without signing up?'}
            </p>
            <button
              id="btn-quick-demo-profile"
              type="button"
              onClick={handleDemoLogin}
              className="w-full py-2 px-3 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-800/80 hover:bg-stone-100 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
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
