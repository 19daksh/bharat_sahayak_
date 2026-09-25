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
  Sparkles
} from 'lucide-react';
import { SCHEMES_DATA } from '../data/schemes';
import { Scheme, Profile } from '../types';
import { evaluateEligibility } from '../lib/eligibility';
import { useTranslation } from '../lib/i18n';
import { RecentActivityWidget } from './RecentActivityWidget';
import { addRecentActivity } from '../lib/activity';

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

        {/* Search Bar */}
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
    </div>
  );
};
