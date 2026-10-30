import React, { useState, useMemo } from 'react';
import { 
  Search, 
  ExternalLink, 
  CheckCircle, 
  AlertCircle, 
  HelpCircle, 
  ArrowRight,
  ShieldCheck,
  IndianRupee,
  Layers,
  Sparkles,
  Calendar,
  Flag,
  X,
  Send,
  Check
} from 'lucide-react';
import { SCHEMES_DATA } from '../data/schemes';
import { Scheme, Profile } from '../types';
import { evaluateEligibility } from '../lib/eligibility';
import { useTranslation } from '../lib/i18n';
import { RecentActivityWidget } from './RecentActivityWidget';
import { addRecentActivity } from '../lib/activity';
import { 
  submitSchemeReportAsync, 
  fetchUserReportsAsync, 
  SchemeInaccuracyReport 
} from '../lib/feedback';

interface SchemeDirectoryProps {
  profile: Profile | null;
  schemes?: Scheme[];
  onSelectScheme: (scheme: Scheme) => void;
  onOpenActionPlan: (scheme: Scheme) => void;
  onAskAboutScheme: (scheme: Scheme) => void;
  onNavigateTab?: (tab: 'discover' | 'verify' | 'prepare' | 'apply' | 'track' | 'assistant') => void;
}

export const SchemeDirectory: React.FC<SchemeDirectoryProps> = ({
  profile,
  schemes = SCHEMES_DATA,
  onSelectScheme,
  onOpenActionPlan,
  onAskAboutScheme,
  onNavigateTab
}) => {
  const { language, t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Scheme Inaccuracy / Outdated Info Reporting State
  const [reportingScheme, setReportingScheme] = useState<Scheme | null>(null);
  const [reportIssueType, setReportIssueType] = useState<SchemeInaccuracyReport['issue_type']>('outdated_rules');
  const [reportDetails, setReportDetails] = useState('');
  const [reportEmail, setReportEmail] = useState('');
  const [reportSuccessId, setReportSuccessId] = useState<string | null>(null);
  const [isSubmittingReport, setIsSubmittingReport] = useState(false);

  // Citizen's Submitted Reports Modal State
  const [showMyReportsModal, setShowMyReportsModal] = useState(false);
  const [userReports, setUserReports] = useState<SchemeInaccuracyReport[]>([]);
  const [isLoadingUserReports, setIsLoadingUserReports] = useState(false);

  const handleOpenMyReports = async () => {
    setShowMyReportsModal(true);
    setIsLoadingUserReports(true);
    try {
      const reports = await fetchUserReportsAsync(profile?.user_id, reportEmail || undefined);
      setUserReports(reports);
    } catch (e) {
      console.warn('Could not load user reports:', e);
    } finally {
      setIsLoadingUserReports(false);
    }
  };

  const handleSubmitReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportingScheme || !reportDetails.trim()) return;
    setIsSubmittingReport(true);
    try {
      const created = await submitSchemeReportAsync({
        scheme_id: reportingScheme.id,
        scheme_code: reportingScheme.code,
        issue_type: reportIssueType,
        details: reportDetails.trim(),
        reporter_email: reportEmail.trim() || undefined,
        user_id: profile?.user_id
      });
      setReportSuccessId(created.id);
      setTimeout(() => {
        setReportSuccessId(null);
        setReportingScheme(null);
        setReportDetails('');
        setReportEmail('');
      }, 2400);
    } catch (err) {
      console.error('Failed to submit report:', err);
    } finally {
      setIsSubmittingReport(false);
    }
  };

  const handleOpenSchemeByCode = (schemeCode: string) => {
    const found = schemes.find(
      s => s.code.toLowerCase() === schemeCode.toLowerCase() || s.id === schemeCode
    );
    if (found) {
      handleOpenActionPlanWithTracking(found);
    }
  };

  const handleSelectSchemeWithTracking = (scheme: Scheme) => {
    addRecentActivity({
      action_type: 'view_scheme',
      title_en: `Viewed ${scheme.code}`,
      title_hi: `${scheme.code} योजना देखी`,
      description_en: scheme.name_en,
      description_hi: scheme.name_hi,
      link_tab: 'apply',
      scheme_code: scheme.code,
      scheme_id: scheme.id
    });
    onSelectScheme(scheme);
  };

  const handleOpenActionPlanWithTracking = (scheme: Scheme) => {
    addRecentActivity({
      action_type: 'view_scheme',
      title_en: `Viewed ${scheme.code}`,
      title_hi: `${scheme.code} योजना देखी`,
      description_en: scheme.name_en,
      description_hi: scheme.name_hi,
      link_tab: 'apply',
      scheme_code: scheme.code,
      scheme_id: scheme.id
    });
    onOpenActionPlan(scheme);
  };

  const handleAskAboutSchemeWithTracking = (scheme: Scheme) => {
    addRecentActivity({
      action_type: 'ask_ai',
      title_en: `Consulted AI on ${scheme.code}`,
      title_hi: `${scheme.code} पर एआई परामर्श लिया`,
      description_en: `Explored rules & application guidelines`,
      description_hi: `पात्रता नियम व आवेदन मार्गदर्शिका पूछी`,
      link_tab: 'assistant',
      scheme_code: scheme.code,
      scheme_id: scheme.id
    });
    onAskAboutScheme(scheme);
  };

  const categories = [
    { id: 'all', label_en: `All Schemes (${schemes.length})`, label_hi: `सभी योजनाएं (${schemes.length})` },
    { id: 'agriculture', label_en: 'Agriculture', label_hi: 'कृषि' },
    { id: 'health', label_en: 'Health', label_hi: 'स्वास्थ्य' },
    { id: 'housing', label_en: 'Housing', label_hi: 'आवास' },
    { id: 'education', label_en: 'Education', label_hi: 'शिक्षा' },
    { id: 'business_msme', label_en: 'MSME & Loans', label_hi: 'व्यवसाय व ऋण' },
    { id: 'social_welfare', label_en: 'Social Welfare', label_hi: 'सामाजिक कल्याण' },
    { id: 'pension', label_en: 'Pension', label_hi: 'पेंशन' }
  ];

  const filteredSchemes = useMemo(() => {
    return schemes.filter(scheme => {
      // Category filter
      if (selectedCategory !== 'all' && scheme.category !== selectedCategory) {
        return false;
      }
      // Search filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchNameEn = scheme.name_en.toLowerCase().includes(q);
        const matchNameHi = scheme.name_hi.toLowerCase().includes(q);
        const matchCode = scheme.code.toLowerCase().includes(q);
        const matchTaglineEn = scheme.tagline_en.toLowerCase().includes(q);
        const matchTaglineHi = scheme.tagline_hi.toLowerCase().includes(q);
        const matchMinistry = scheme.ministry_en.toLowerCase().includes(q) || scheme.ministry_hi.toLowerCase().includes(q);
        const matchTags = scheme.tags.some(t => t.toLowerCase().includes(q));

        return matchNameEn || matchNameHi || matchCode || matchTaglineEn || matchTaglineHi || matchMinistry || matchTags;
      }
      return true;
    });
  }, [selectedCategory, searchQuery, schemes]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-colors">
      {/* Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-2.5 py-1 rounded-md w-fit mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{t.verifiedSourceNotice}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100 tracking-tight">
            {t.allSchemes}
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 mt-1 max-w-2xl leading-relaxed">
            {language === 'en'
              ? 'Real-time deterministic eligibility matching against official Indian welfare schemes.'
              : 'भारतीय सरकारी योजनाओं के विरुद्ध आपकी नागरिक प्रोफ़ाइल का वास्तविक समय में पात्रता मिलान।'}
          </p>
        </div>

        {/* Search Bar & My Reports Button */}
        <div className="flex items-center gap-2 w-full lg:w-auto">
          <div className="w-full lg:w-80 relative min-w-0">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="input-search-schemes"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={language === 'en' ? 'Search schemes, benefits, ministry...' : 'योजना, लाभ या मंत्रालय खोजें...'}
              className="w-full pl-9 pr-8 py-2 bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg text-xs text-stone-900 dark:text-stone-100 placeholder-stone-400 dark:placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 cursor-pointer"
              >
                ×
              </button>
            )}
          </div>

          <button
            id="btn-view-my-reports"
            onClick={handleOpenMyReports}
            className="inline-flex items-center gap-1.5 px-3 py-2 bg-white dark:bg-stone-800 hover:bg-stone-50 dark:hover:bg-stone-700 border border-stone-200 dark:border-stone-700 rounded-lg text-xs font-semibold text-stone-700 dark:text-stone-300 transition-colors shrink-0 cursor-pointer shadow-xs"
            title={language === 'en' ? 'View your submitted civic feedback' : 'अपनी दर्ज की गई रिपोर्टें देखें'}
          >
            <Flag className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span className="hidden sm:inline">{language === 'en' ? 'My Reports' : 'मेरी रिपोर्टें'}</span>
          </button>
        </div>
      </div>

      {/* Recent Activity Widget */}
      <RecentActivityWidget 
        onNavigateTab={onNavigateTab}
        onOpenSchemeByCode={handleOpenSchemeByCode}
      />

      {/* Category Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2.5 mb-6 scrollbar-none py-1">
        {categories.map((cat) => (
          <button
            key={cat.id}
            id={`filter-category-${cat.id}`}
            onClick={() => setSelectedCategory(cat.id)}
            className={`flex-shrink-0 px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              selectedCategory === cat.id
                ? 'bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 shadow-xs'
                : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700'
            }`}
          >
            {language === 'en' ? cat.label_en : cat.label_hi}
          </button>
        ))}
      </div>

      {/* Schemes Grid */}
      {filteredSchemes.length === 0 ? (
        <div className="bg-stone-50 dark:bg-stone-800/40 border border-stone-200 dark:border-stone-800 rounded-2xl p-12 text-center">
          <Layers className="w-8 h-8 text-stone-400 mx-auto mb-3" />
          <p className="text-sm font-semibold text-stone-800 dark:text-stone-200">
            {language === 'en' ? 'No schemes found matching your search.' : 'आपकी खोज के अनुसार कोई योजना नहीं मिली।'}
          </p>
          <button
            onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
            className="mt-3 text-xs text-amber-600 dark:text-amber-400 hover:underline font-medium cursor-pointer"
          >
            {language === 'en' ? 'Clear all filters' : 'सभी फ़िल्टर साफ़ करें'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSchemes.map((scheme) => {
            const eligibility = evaluateEligibility(profile, scheme);
            const domainName = scheme.official_portal_url
              .replace(/^https?:\/\//, '')
              .replace(/\/.*$/, '');

            return (
              <div
                key={scheme.id}
                id={`scheme-card-${scheme.slug}`}
                className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 hover:border-stone-400 dark:hover:border-stone-600 rounded-xl p-5 flex flex-col justify-between transition-all hover:shadow-md group"
              >
                <div>
                  {/* Card Top: Category & Status */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 bg-stone-100 dark:bg-stone-800 px-2 py-0.5 rounded">
                      {scheme.category.replace('_', ' ')}
                    </span>

                    {/* Eligibility Badge */}
                    {eligibility.status === 'eligible' && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-2 py-0.5 rounded-full">
                        <CheckCircle className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                        <span>{t.eligibilityStatusEligible}</span>
                      </span>
                    )}
                    {eligibility.status === 'potentially_eligible' && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 px-2 py-0.5 rounded-full">
                        <AlertCircle className="w-3 h-3 text-amber-600 dark:text-amber-400" />
                        <span>{t.eligibilityStatusPotentially}</span>
                      </span>
                    )}
                    {eligibility.status === 'not_eligible' && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-stone-600 dark:text-stone-400 bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 px-2 py-0.5 rounded-full">
                        <HelpCircle className="w-3 h-3 text-stone-400" />
                        <span>{t.eligibilityStatusNotEligible}</span>
                      </span>
                    )}
                  </div>

                  {/* Ministry */}
                  <p className="text-[11px] text-stone-500 dark:text-stone-400 font-medium line-clamp-1 mb-1">
                    {language === 'en' ? scheme.ministry_en : scheme.ministry_hi}
                  </p>

                  {/* Scheme Name */}
                  <h3 
                    onClick={() => handleSelectSchemeWithTracking(scheme)}
                    className="text-base font-bold text-stone-900 dark:text-stone-100 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors line-clamp-2 cursor-pointer leading-snug tracking-tight"
                  >
                    {language === 'en' ? scheme.name_en : scheme.name_hi}
                  </h3>

                  {/* Tagline */}
                  <p className="text-xs text-stone-600 dark:text-stone-300 mt-2 line-clamp-2 leading-relaxed">
                    {language === 'en' ? scheme.tagline_en : scheme.tagline_hi}
                  </p>

                  {/* Financial Benefit Callout */}
                  {scheme.financial_benefit_amount && (
                    <div className="mt-3.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-stone-50 dark:bg-stone-800/80 border border-stone-200 dark:border-stone-700 text-xs font-semibold text-stone-800 dark:text-stone-200">
                      <IndianRupee className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>{scheme.financial_benefit_amount}</span>
                    </div>
                  )}

                  {/* Documents count preview */}
                  <div className="mt-3 pt-3 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between text-[11px] text-stone-500 dark:text-stone-400">
                    <span>{scheme.documents.length} {language === 'en' ? 'Required Documents' : 'आवश्यक दस्तावेज'}</span>
                    <span className="capitalize">{scheme.application_mode} {language === 'en' ? 'Mode' : 'माध्यम'}</span>
                  </div>

                  {/* Verification Date & Report Inaccuracy Trigger */}
                  <div className="mt-2.5 flex items-center justify-between text-[11px] text-stone-500 dark:text-stone-400">
                    <span className="inline-flex items-center gap-1 font-mono text-[10px]">
                      <Calendar className="w-3 h-3 text-stone-400 shrink-0" />
                      {scheme.verification_status === 'verified' ? (
                        <span className="text-emerald-700 dark:text-emerald-400 font-medium">
                          {language === 'en' ? 'Verified' : 'सत्यापित'}: {scheme.last_verified_date}
                        </span>
                      ) : (
                        <span className="text-amber-700 dark:text-amber-400 font-medium">
                          {language === 'en' ? 'Verification Pending' : 'सत्यापन लंबित'}
                        </span>
                      )}
                    </span>
                    <button
                      id={`btn-report-${scheme.slug}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setReportingScheme(scheme);
                        setReportSuccessId(null);
                      }}
                      className="inline-flex items-center gap-1 text-[11px] text-amber-700 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 font-medium cursor-pointer"
                      title={language === 'en' ? 'Report inaccurate or outdated information' : 'गलत या पुरानी जानकारी की रिपोर्ट करें'}
                    >
                      <Flag className="w-3 h-3" />
                      <span>{language === 'en' ? 'Report Issue' : 'रिपोर्ट करें'}</span>
                    </button>
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="mt-5 pt-3 border-t border-stone-100 dark:border-stone-800 flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      id={`btn-action-plan-${scheme.slug}`}
                      onClick={() => handleOpenActionPlanWithTracking(scheme)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-stone-900 hover:bg-stone-800 dark:bg-stone-100 dark:hover:bg-white text-white dark:text-stone-900 text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                    >
                      <span>{language === 'en' ? 'Action Plan' : 'कार्य योजना'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      id={`btn-ask-ai-scheme-${scheme.slug}`}
                      onClick={() => handleAskAboutSchemeWithTracking(scheme)}
                      title={language === 'en' ? 'Ask AI Sahayak about this scheme' : 'इस योजना के बारे में पूछें'}
                      className="p-2 rounded-lg border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-100 dark:hover:bg-amber-900 text-amber-900 dark:text-amber-300 transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Official Portal External Link */}
                  <a
                    id={`btn-portal-${scheme.slug}`}
                    href={scheme.official_portal_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 text-[11px] text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200 font-medium py-1 transition-colors truncate"
                  >
                    <span>{language === 'en' ? 'Official Portal' : 'आधिकारिक पोर्टल'} ({domainName})</span>
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Scheme Inaccuracy / Outdated Rules Reporting Modal */}
      {reportingScheme && (
        <div 
          id="modal-report-scheme"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 dark:bg-black/70 backdrop-blur-xs"
        >
          <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl max-w-lg w-full p-6 shadow-xl relative animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-stone-100 dark:border-stone-800 mb-4">
              <div className="flex items-center gap-2">
                <Flag className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                <h3 className="text-base font-bold text-stone-900 dark:text-stone-100">
                  {language === 'en' ? 'Report Inaccuracy / Suggest Correction' : 'गलत जानकारी की रिपोर्ट करें / सुधार सुझाएं'}
                </h3>
              </div>
              <button
                type="button"
                id="btn-close-report-modal"
                onClick={() => setReportingScheme(null)}
                className="text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {reportSuccessId ? (
              <div className="p-6 text-center space-y-3">
                <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="text-sm font-bold text-stone-900 dark:text-stone-100">
                  {language === 'en' ? 'Thank You for Improving Bharat Sahayak!' : 'भारत सहायक को बेहतर बनाने के लिए धन्यवाद!'}
                </h4>
                <p className="text-xs text-stone-600 dark:text-stone-300">
                  {language === 'en'
                    ? `Your report for ${reportingScheme.code} has been logged under ticket reference #${reportSuccessId}. Our civic verification team will cross-check the official gazette.`
                    : `${reportingScheme.code} के लिए आपकी रिपोर्ट संदर्भ संख्या #${reportSuccessId} के तहत दर्ज कर ली गई है। हमारी टीम आधिकारिक राजपत्र से इसका मिलान करेगी।`}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmitReport} className="space-y-4">
                <div className="bg-stone-50 dark:bg-stone-800/60 p-3 rounded-lg border border-stone-200 dark:border-stone-700 text-xs">
                  <span className="font-semibold text-stone-900 dark:text-stone-100">{reportingScheme.code}: </span>
                  <span className="text-stone-600 dark:text-stone-300">
                    {language === 'en' ? reportingScheme.name_en : reportingScheme.name_hi}
                  </span>
                  <div className="text-[10px] text-stone-500 mt-1">
                    {language === 'en' ? 'Current verified portal' : 'वर्तमान सत्यापित पोर्टल'}: {reportingScheme.official_portal_url}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    {language === 'en' ? 'Type of Issue' : 'समस्या का प्रकार'}
                  </label>
                  <select
                    id="select-report-issue-type"
                    value={reportIssueType}
                    onChange={(e) => setReportIssueType(e.target.value as any)}
                    className="w-full text-xs px-3 py-2 bg-white dark:bg-stone-800 border border-stone-300 dark:border-stone-700 rounded-lg text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  >
                    <option value="outdated_rules">
                      {language === 'en' ? 'Outdated Eligibility Rules / Guidelines' : 'पुराने पात्रता नियम या दिशानिर्देश'}
                    </option>
                    <option value="broken_link">
                      {language === 'en' ? 'Broken or Changed Official Portal Link' : 'निष्क्रिय या बदला हुआ आधिकारिक पोर्टल लिंक'}
                    </option>
                    <option value="incorrect_benefit">
                      {language === 'en' ? 'Incorrect Benefit Amount or Disbursal Mode' : 'गलत वित्तीय लाभ राशि या अंतरण माध्यम'}
                    </option>
                    <option value="missing_document">
                      {language === 'en' ? 'Missing or Extra Required Document' : 'छूटा हुआ या अतिरिक्त आवश्यक दस्तावेज़'}
                    </option>
                    <option value="other">
                      {language === 'en' ? 'Other Discrepancy' : 'अन्य विसंगति'}
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    {language === 'en' ? 'Specific Details / Official Notification Link' : 'विशिष्ट विवरण या आधिकारिक अधिसूचना लिंक'} <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    id="input-report-details"
                    rows={4}
                    required
                    value={reportDetails}
                    onChange={(e) => setReportDetails(e.target.value)}
                    placeholder={
                      language === 'en'
                        ? 'Explain what is incorrect or paste the official government circular URL...'
                        : 'विवरण दें कि क्या गलत है या आधिकारिक सरकारी आदेश/परिपत्र लिंक साझा करें...'
                    }
                    className="w-full text-xs px-3 py-2 bg-white dark:bg-stone-800 border border-stone-300 dark:border-stone-700 rounded-lg text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    {language === 'en' ? 'Your Contact Email (Optional, for resolution status)' : 'आपका ईमेल (वैकल्पिक, स्थिति जानने के लिए)'}
                  </label>
                  <input
                    type="email"
                    id="input-report-email"
                    value={reportEmail}
                    onChange={(e) => setReportEmail(e.target.value)}
                    placeholder="citizen@example.com"
                    className="w-full text-xs px-3 py-2 bg-white dark:bg-stone-800 border border-stone-300 dark:border-stone-700 rounded-lg text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-stone-100 dark:border-stone-800">
                  <button
                    type="button"
                    onClick={() => setReportingScheme(null)}
                    disabled={isSubmittingReport}
                    className="px-3 py-2 rounded-lg text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800 text-xs font-semibold cursor-pointer"
                  >
                    {t.cancel}
                  </button>
                  <button
                    type="submit"
                    id="btn-submit-report"
                    disabled={isSubmittingReport || !reportDetails.trim()}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold shadow-xs cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{isSubmittingReport ? t.loading : (language === 'en' ? 'Submit Report' : 'रिपोर्ट दर्ज करें')}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Citizen's Submitted Reports History Modal */}
      {showMyReportsModal && (
        <div 
          id="modal-my-reports"
          className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl w-full max-w-lg p-6 shadow-xl relative max-h-[85vh] flex flex-col">
            <button
              id="btn-close-my-reports"
              onClick={() => setShowMyReportsModal(false)}
              className="absolute right-4 top-4 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 cursor-pointer p-1"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-amber-100 dark:bg-amber-950/80 rounded-lg text-amber-800 dark:text-amber-400">
                <Flag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-stone-900 dark:text-stone-100">
                  {language === 'en' ? 'My Reported Scheme Issues' : 'मेरी दर्ज की गई योजना रिपोर्टें'}
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  {language === 'en' 
                    ? 'Track review status of rules or portal inaccuracies reported by you' 
                    : 'आपके द्वारा रिपोर्ट की गई गलतियों अथवा अद्यतन की समीक्षा स्थिति'}
                </p>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 pr-1">
              {isLoadingUserReports ? (
                <div className="py-8 text-center text-xs text-stone-500">
                  {t.loading}
                </div>
              ) : userReports.length === 0 ? (
                <div className="py-8 text-center text-xs text-stone-500 dark:text-stone-400">
                  {language === 'en' 
                    ? 'No scheme issues reported yet. Click "Report Issue" on any scheme card to notify our editorial team.' 
                    : 'अभी तक कोई रिपोर्ट दर्ज नहीं की गई है। किसी भी योजना कार्ड पर "रिपोर्ट करें" दबाएं।'}
                </div>
              ) : (
                userReports.map((item) => (
                  <div 
                    key={item.id}
                    className="p-3.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-800/50 flex flex-col gap-1.5"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-stone-900 dark:text-stone-100">
                        {item.scheme_code}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                        item.status === 'verified_and_updated' 
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300' 
                          : item.status === 'closed'
                          ? 'bg-stone-200 text-stone-700 dark:bg-stone-700 dark:text-stone-300'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300'
                      }`}>
                        {item.status === 'verified_and_updated' 
                          ? (language === 'en' ? 'Resolved & Updated' : 'सत्यापित व अद्यतित')
                          : item.status === 'closed'
                          ? (language === 'en' ? 'Closed' : 'समाप्त')
                          : (language === 'en' ? 'Under Review' : 'समीक्षाधीन')}
                      </span>
                    </div>

                    <p className="text-xs text-stone-700 dark:text-stone-300 leading-relaxed">
                      {item.details}
                    </p>

                    <div className="flex items-center justify-between text-[10px] text-stone-400 font-mono pt-1">
                      <span>Ticket: {item.id}</span>
                      <span>{new Date(item.created_at).toLocaleDateString()}</span>
                    </div>

                    {item.admin_response && (
                      <div className="mt-1 pt-1.5 border-t border-stone-200 dark:border-stone-700 text-[11px] text-stone-600 dark:text-stone-300">
                        <span className="font-semibold text-amber-700 dark:text-amber-400">Response: </span>
                        {item.admin_response}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

            <div className="pt-4 border-t border-stone-100 dark:border-stone-800 flex justify-end">
              <button
                onClick={() => setShowMyReportsModal(false)}
                className="px-4 py-2 bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 text-xs font-semibold rounded-lg hover:bg-stone-800 cursor-pointer"
              >
                {t.cancel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
