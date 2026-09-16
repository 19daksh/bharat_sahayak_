import React, { useState } from 'react';
import { 
  Building2, 
  ExternalLink, 
  ShieldCheck, 
  Globe, 
  FileText, 
  Info,
  X
} from 'lucide-react';
import { SCHEMES_DATA } from '../data/schemes';
import { useTranslation } from '../lib/i18n';

export const Footer: React.FC = () => {
  const { language, setLanguage, t } = useTranslation();
  const [showDisclaimerModal, setShowDisclaimerModal] = useState(false);

  return (
    <footer className="bg-stone-900 text-stone-300 border-t border-stone-800 text-xs mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Col 1: Brand & Purpose */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="text-xl" role="img" aria-label="India Flag">🇮🇳</span>
              <span className="text-base font-bold text-white font-serif">
                {t.appName}
              </span>
            </div>
            <p className="text-stone-400 text-xs leading-relaxed max-w-md">
              {t.tagline} {t.heroSubtitle}
            </p>
            <div className="pt-2 text-[11px] text-stone-500">
              {t.disclaimerGovernment}
            </div>
          </div>

          {/* Col 2: Official Verified Portals */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              {language === 'en' ? 'Official Portals' : 'आधिकारिक पोर्टल'}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a 
                  href="https://myscheme.gov.in" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <span>myScheme.gov.in</span>
                  <ExternalLink className="w-3 h-3 text-stone-500" />
                </a>
              </li>
              <li>
                <a 
                  href="https://india.gov.in" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <span>National Portal of India</span>
                  <ExternalLink className="w-3 h-3 text-stone-500" />
                </a>
              </li>
              <li>
                <a 
                  href="https://pmkisan.gov.in" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <span>PM-KISAN Portal</span>
                  <ExternalLink className="w-3 h-3 text-stone-500" />
                </a>
              </li>
              <li>
                <a 
                  href="https://beneficiary.nha.gov.in" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <span>Ayushman NHA Portal</span>
                  <ExternalLink className="w-3 h-3 text-stone-500" />
                </a>
              </li>
              <li>
                <a 
                  href="https://scholarships.gov.in" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <span>National Scholarship Portal</span>
                  <ExternalLink className="w-3 h-3 text-stone-500" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Civic Standards & Privacy */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              {language === 'en' ? 'Civic Governance' : 'नागरिक मानक'}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => setShowDisclaimerModal(true)}
                  className="hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer text-left"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{t.disclaimerGovernment.substring(0, 32)}...</span>
                </button>
              </li>
              <li>
                <span className="text-stone-400">Deterministic Rule Engine v1.0</span>
              </li>
              <li>
                <span className="text-stone-400">Zero Commercial Advertisements</span>
              </li>
              <li>
                <span className="text-stone-400">Bilingual Citizen Accessibility</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-stone-500">
          <p>© 2026 Bharat Sahayak. Built for civic empowerment across all 28 States & 8 Union Territories.</p>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
              className="hover:text-white flex items-center gap-1 cursor-pointer transition-colors"
            >
              <Globe className="w-3 h-3" />
              <span>{language === 'en' ? 'हिंदी में पढ़ें' : 'Read in English'}</span>
            </button>

            <button
              onClick={() => setShowDisclaimerModal(true)}
              className="hover:text-white underline cursor-pointer"
            >
              Terms & Safety Policy
            </button>
          </div>
        </div>
      </div>

      {/* Safety & Legal Terms Modal */}
      {showDisclaimerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-xs">
          <div className="bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 border border-stone-200 dark:border-stone-800 rounded-2xl max-w-xl w-full p-6 shadow-2xl relative">
            <div className="flex items-center justify-between pb-3 border-b border-stone-100 dark:border-stone-800 mb-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <h3 className="font-bold text-stone-900 dark:text-stone-100 text-sm font-serif">
                  Statutory Non-Government Civic Notice
                </h3>
              </div>
              <button
                onClick={() => setShowDisclaimerModal(false)}
                className="text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs leading-relaxed text-stone-600 dark:text-stone-300">
              <p>
                <strong>1. Independent Civic Technology Platform:</strong> Bharat Sahayak is an autonomous citizen-assistance utility developed to bridge information gaps and organize documentation. It is NOT affiliated with, authorized by, or an agency of the Government of India or any State Government.
              </p>
              <p>
                <strong>2. Deterministic Eligibility & AI Role:</strong> Eligibility assessments in Bharat Sahayak are mathematical checks against published guidelines. The integrated Gemini AI guidance assistant never makes legal statutory determinations or overrides deterministic rules. Statutory authority rests exclusively with the relevant ministry and designated public officials.
              </p>
              <p>
                <strong>3. Official Submissions:</strong> Bharat Sahayak does not collect fees, issue government biometric ID cards, or approve welfare disbursals. Citizens must submit final applications on verified portals (e.g. pmkisan.gov.in, beneficiary.nha.gov.in) or at authorized Common Service Centres (CSCs).
              </p>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setShowDisclaimerModal(false)}
                className="px-4 py-2 bg-stone-900 dark:bg-amber-500 text-white dark:text-stone-950 rounded-lg text-xs font-semibold cursor-pointer"
              >
                Understood & Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
