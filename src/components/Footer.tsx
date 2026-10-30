import React, { useState } from 'react';
import { 
  Building2, 
  ExternalLink, 
  ShieldCheck, 
  Globe, 
  FileText, 
  Info,
  PhoneCall,
  Lock,
  Scale,
  X
} from 'lucide-react';
import { useTranslation } from '../lib/i18n';
import { BrandLogo } from './BrandLogo';

type LegalModalTab = 'disclaimer' | 'privacy' | 'terms' | 'grievance';

export const Footer: React.FC = () => {
  const { language, setLanguage, t } = useTranslation();
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [activeLegalTab, setActiveLegalTab] = useState<LegalModalTab>('disclaimer');

  const openLegalModal = (tab: LegalModalTab) => {
    setActiveLegalTab(tab);
    setLegalModalOpen(true);
  };

  return (
    <footer className="bg-stone-900 text-stone-300 border-t border-stone-800 text-xs mt-16 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Col 1: Brand & Purpose */}
          <div className="md:col-span-2 space-y-3">
            <BrandLogo flagSize={28} showTag={false} showSubtitle={false} textColor="text-white" />
            <p className="text-stone-400 text-xs leading-relaxed max-w-md">
              {t.tagline} {t.heroSubtitle}
            </p>
            <div className="pt-2 text-[11px] text-stone-500 leading-relaxed">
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
                  href="https://pgportal.gov.in" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <span>CPGRAMS Grievance Portal</span>
                  <ExternalLink className="w-3 h-3 text-stone-500" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Civic Standards & Legal */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              {language === 'en' ? 'Civic Governance' : 'नागरिक मानक'}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  id="footer-btn-disclaimer"
                  onClick={() => openLegalModal('disclaimer')}
                  className="hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer text-left"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{language === 'en' ? 'Statutory Disclaimer' : 'वैधानिक गैर-सरकारी अस्वीकरण'}</span>
                </button>
              </li>
              <li>
                <button
                  id="footer-btn-privacy"
                  onClick={() => openLegalModal('privacy')}
                  className="hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer text-left"
                >
                  <Lock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>{language === 'en' ? 'Privacy & Data Protection' : 'गोपनीयता एवं डेटा सुरक्षा'}</span>
                </button>
              </li>
              <li>
                <button
                  id="footer-btn-terms"
                  onClick={() => openLegalModal('terms')}
                  className="hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer text-left"
                >
                  <Scale className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <span>{language === 'en' ? 'Terms of Use' : 'उपयोग की शर्तें'}</span>
                </button>
              </li>
              <li>
                <button
                  id="footer-btn-grievance"
                  onClick={() => openLegalModal('grievance')}
                  className="hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer text-left text-amber-300 hover:text-amber-200"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>{language === 'en' ? 'Official Helplines & CPGRAMS' : 'आधिकारिक हेल्पलाइन व सीपीग्राम्स'}</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-stone-500">
          <p>© 2026 Bharat Sahayak. Built for civic empowerment across all 28 States & 8 Union Territories.</p>

          <div className="flex items-center gap-4">
            <button
              id="footer-btn-lang"
              onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
              className="hover:text-white flex items-center gap-1 cursor-pointer transition-colors"
            >
              <Globe className="w-3 h-3" />
              <span>{language === 'en' ? 'हिंदी में पढ़ें' : 'Read in English'}</span>
            </button>

            <button
              onClick={() => openLegalModal('disclaimer')}
              className="hover:text-white underline cursor-pointer"
            >
              Legal & Disclaimers
            </button>
          </div>
        </div>
      </div>

      {/* Comprehensive Legal & Civic Information Modal */}
      {legalModalOpen && (
        <div 
          id="modal-legal-civic"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-xs"
        >
          <div className="bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 border border-stone-200 dark:border-stone-800 rounded-2xl max-w-2xl w-full p-6 shadow-2xl relative max-h-[85vh] flex flex-col">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-stone-200 dark:border-stone-800">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <h3 className="font-bold text-stone-900 dark:text-stone-100 text-base tracking-tight">
                  {language === 'en' ? 'Civic Governance, Privacy & Statutory Terms' : 'नागरिक मानक, गोपनीयता व वैधानिक शर्तें'}
                </h3>
              </div>
              <button
                type="button"
                id="btn-close-legal-modal"
                onClick={() => setLegalModalOpen(false)}
                className="text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Navigation Tabs */}
            <div className="flex items-center gap-2 border-b border-stone-100 dark:border-stone-800 pt-3 pb-2 overflow-x-auto">
              <button
                onClick={() => setActiveLegalTab('disclaimer')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                  activeLegalTab === 'disclaimer'
                    ? 'bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900'
                    : 'text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
                }`}
              >
                {language === 'en' ? 'Statutory Disclaimer' : 'वैधानिक अस्वीकरण'}
              </button>
              <button
                onClick={() => setActiveLegalTab('privacy')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                  activeLegalTab === 'privacy'
                    ? 'bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900'
                    : 'text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
                }`}
              >
                {language === 'en' ? 'Privacy Policy' : 'गोपनीयता नीति'}
              </button>
              <button
                onClick={() => setActiveLegalTab('terms')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                  activeLegalTab === 'terms'
                    ? 'bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900'
                    : 'text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
                }`}
              >
                {language === 'en' ? 'Terms of Use' : 'उपयोग की शर्तें'}
              </button>
              <button
                onClick={() => setActiveLegalTab('grievance')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                  activeLegalTab === 'grievance'
                    ? 'bg-amber-600 text-white'
                    : 'text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
                }`}
              >
                {language === 'en' ? 'Official Helplines' : 'सरकारी हेल्पलाइन'}
              </button>
            </div>

            {/* Modal Body Content */}
            <div className="flex-1 overflow-y-auto py-4 space-y-3.5 text-xs text-stone-600 dark:text-stone-300 leading-relaxed pr-1">
              {activeLegalTab === 'disclaimer' && (
                <>
                  <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-xs font-medium">
                    {language === 'en'
                      ? 'Bharat Sahayak is an autonomous civic technology tool. It is NOT affiliated with, authorized by, or an official agency of the Government of India or any State Government.'
                      : 'भारत सहायक एक स्वतंत्र नागरिक तकनीकी माध्यम है। यह भारत सरकार या किसी राज्य सरकार का आधिकारिक अंग या अधिकृत प्रतिनिधि नहीं है।'}
                  </div>
                  <p>
                    <strong>1. Deterministic Rule Matching:</strong> Eligibility calculations are executed via mathematical rule evaluations derived from publicly released government gazettes and official scheme guidelines.
                  </p>
                  <p>
                    <strong>2. Role of AI Assistant:</strong> The integrated AI Sahayak acts solely as an educational linguistic assistant to help citizens understand application workflows and documentation requirements. The AI model has no statutory authority to grant benefits or override government eligibility rules.
                  </p>
                  <p>
                    <strong>3. Final Statutory Authority:</strong> All final application acceptances, biometric verifications, field inspections, and benefit disbursals remain under the exclusive jurisdiction of the respective Central or State Government ministries.
                  </p>
                </>
              )}

              {activeLegalTab === 'privacy' && (
                <>
                  <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 text-xs font-medium">
                    {language === 'en'
                      ? 'Your civic data belongs entirely to you. We do not sell citizen data, monetize user profiles, or display commercial third-party ads.'
                      : 'आपकी नागरिक जानकारी केवल आपकी है। हम नागरिक डेटा नहीं बेचते हैं और कोई व्यावसायिक विज्ञापन नहीं दिखाते हैं।'}
                  </div>
                  <p>
                    <strong>1. Row-Level Security & User Isolation:</strong> When signed in, all your applications, documents, and notifications are isolated via database row-level security (RLS) bound strictly to your unique authenticated user ID.
                  </p>
                  <p>
                    <strong>2. Self-Certified Documents:</strong> Document status tracking in Bharat Sahayak is a checklist of readiness managed by you. We never request or store sensitive Aadhaar biometrics or banking passwords.
                  </p>
                  <p>
                    <strong>3. Local & Server Data Management:</strong> You can edit or delete your application records and profile parameters at any time from your dashboard.
                  </p>
                </>
              )}

              {activeLegalTab === 'terms' && (
                <>
                  <p>
                    <strong>1. Free Civic Access:</strong> Bharat Sahayak is provided completely free of charge to help Indian citizens navigate welfare programs without paying intermediaries or middlemen.
                  </p>
                  <p>
                    <strong>2. Citizen Accuracy Responsibility:</strong> The accuracy of eligibility recommendations depends on the factual inputs entered in your profile. Citizens should verify current portal requirements on official .gov.in domains before submitting final applications.
                  </p>
                  <p>
                    <strong>3. Fair Use:</strong> Automated scraping, malicious injection, or commercial resale of the Bharat Sahayak interface or rule engine is strictly prohibited.
                  </p>
                </>
              )}

              {activeLegalTab === 'grievance' && (
                <>
                  <p className="font-semibold text-stone-900 dark:text-stone-100">
                    {language === 'en'
                      ? 'If you encounter issues with official government scheme disbursals, use these authorized grievance channels:'
                      : 'यदि आपको सरकारी योजनाओं के लाभ या वितरण में कोई समस्या आ रही है, तो इन आधिकारिक माध्यमों का उपयोग करें:'}
                  </p>
                  <div className="space-y-2">
                    <div className="p-2.5 rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-800/60">
                      <div className="font-semibold text-stone-900 dark:text-stone-100 flex items-center justify-between">
                        <span>CPGRAMS (Centralized Public Grievance Redress and Monitoring System)</span>
                        <a href="https://pgportal.gov.in" target="_blank" rel="noopener noreferrer" className="text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1 text-[11px]">
                          pgportal.gov.in <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                      <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-1">
                        Official national portal for lodging grievances against any Ministry, Department, or State Government.
                      </p>
                    </div>

                    <div className="p-2.5 rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-800/60">
                      <div className="font-semibold text-stone-900 dark:text-stone-100 flex items-center justify-between">
                        <span>PM-KISAN National Helpline</span>
                        <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400">155261 / 011-24300606</span>
                      </div>
                      <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-1">
                        Direct assistance for farmer DBT installment queries and Aadhaar seeding status.
                      </p>
                    </div>

                    <div className="p-2.5 rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-800/60">
                      <div className="font-semibold text-stone-900 dark:text-stone-100 flex items-center justify-between">
                        <span>National Health Authority (Ayushman PM-JAY) Helpline</span>
                        <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400">14555</span>
                      </div>
                      <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-1">
                        24x7 toll-free helpline for cashless treatment empanelment and Golden Card queries.
                      </p>
                    </div>

                    <div className="p-2.5 rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-800/60">
                      <div className="font-semibold text-stone-900 dark:text-stone-100 flex items-center justify-between">
                        <span>National Cyber Crime Reporting Helpline</span>
                        <span className="font-mono text-xs text-rose-600 dark:text-rose-400">1930</span>
                      </div>
                      <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-1">
                        Immediate assistance in case of fraudulent welfare calls or financial cyber scam attempts.
                      </p>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Modal Footer */}
            <div className="pt-3 border-t border-stone-100 dark:border-stone-800 flex items-center justify-end">
              <button
                type="button"
                id="btn-dismiss-legal"
                onClick={() => setLegalModalOpen(false)}
                className="px-4 py-2 bg-stone-900 hover:bg-stone-800 dark:bg-stone-100 dark:hover:bg-white text-white dark:text-stone-900 rounded-lg text-xs font-semibold cursor-pointer transition-colors"
              >
                {language === 'en' ? 'Close Notice' : 'सूचना बंद करें'}
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
