import React from 'react';
import { 
  Compass, 
  CheckCircle, 
  FileText, 
  ArrowUpRight, 
  Activity,
  ArrowRight
} from 'lucide-react';
import { useTranslation } from '../lib/i18n';

interface JourneyBannerProps {
  activeTab: 'discover' | 'verify' | 'prepare' | 'apply' | 'track' | 'assistant';
  setActiveTab: (tab: 'discover' | 'verify' | 'prepare' | 'apply' | 'track' | 'assistant') => void;
}

export const JourneyBanner: React.FC<JourneyBannerProps> = ({ activeTab, setActiveTab }) => {
  const { language, t } = useTranslation();

  const stages = [
    {
      id: 'discover' as const,
      num: '1',
      title: t.journeyDiscover,
      desc: language === 'en' ? 'Explore 9 Verified Schemes' : '9 सत्यापित योजनाएं खोजें',
      icon: Compass,
      color: 'border-blue-500 text-blue-700 bg-blue-50'
    },
    {
      id: 'verify' as const,
      num: '2',
      title: t.journeyVerify,
      desc: language === 'en' ? 'Check Deterministic Eligibility' : 'पात्रता का सटीक सत्यापन',
      icon: CheckCircle,
      color: 'border-emerald-500 text-emerald-700 bg-emerald-50'
    },
    {
      id: 'prepare' as const,
      num: '3',
      title: t.journeyPrepare,
      desc: language === 'en' ? 'Self-Certify Required Documents' : 'आवश्यक दस्तावेज तैयार करें',
      icon: FileText,
      color: 'border-amber-500 text-amber-700 bg-amber-50'
    },
    {
      id: 'apply' as const,
      num: '4',
      title: t.journeyApply,
      desc: language === 'en' ? 'Follow 5-Step Action Roadmap' : '5-चरणीय कार्य योजना रोडमैप',
      icon: ArrowUpRight,
      color: 'border-purple-500 text-purple-700 bg-purple-50'
    },
    {
      id: 'track' as const,
      num: '5',
      title: t.journeyTrack,
      desc: language === 'en' ? 'Record & Monitor Real Status' : 'आवेदन संदर्भ संख्या से ट्रैक करें',
      icon: Activity,
      color: 'border-rose-500 text-rose-700 bg-rose-50'
    }
  ];

  return (
    <section className="bg-gradient-to-b from-stone-100/70 to-white dark:from-stone-900/80 dark:to-stone-950 border-b border-stone-200 dark:border-stone-800 py-6 sm:py-8 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-6">
          <div className="max-w-2xl min-w-0">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-stone-100 dark:bg-stone-800/90 text-stone-700 dark:text-stone-300 text-[11px] font-semibold tracking-wide uppercase mb-3 border border-stone-200 dark:border-stone-700">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 dark:bg-amber-400"></span>
              <span>National Civic Action Framework</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-stone-900 dark:text-stone-100 font-serif leading-tight sm:leading-snug">
              {t.heroTitle}
            </h1>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 mt-2 leading-relaxed max-w-xl">
              {t.heroSubtitle}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 flex-wrap sm:flex-nowrap">
            <button
              id="hero-btn-check-eligibility"
              onClick={() => setActiveTab('verify')}
              className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-stone-900 hover:bg-stone-800 dark:bg-stone-100 dark:hover:bg-white text-white dark:text-stone-900 text-xs font-semibold shadow-xs transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{t.primaryCta}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              id="hero-btn-ask-ai"
              onClick={() => setActiveTab('assistant')}
              className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-amber-500 hover:bg-amber-600 text-stone-950 text-xs font-bold shadow-xs transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{t.navAssistant}</span>
            </button>
          </div>
        </div>

        {/* The 5-stage interactive pipeline - Clean responsive grid with no awkward empty space */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 pt-1">
          {stages.map((stage, idx) => {
            const Icon = stage.icon;
            const isCurrent = activeTab === stage.id;
            const isLastOnMobile = idx === 4;
            return (
              <div
                key={stage.id}
                id={`journey-card-${stage.id}`}
                onClick={() => setActiveTab(stage.id)}
                className={`relative rounded-xl p-3.5 border transition-all cursor-pointer select-none flex flex-col justify-between min-h-[96px] ${
                  isLastOnMobile ? 'col-span-2 lg:col-span-1' : 'col-span-1'
                } ${
                  isCurrent
                    ? 'border-stone-900 dark:border-amber-400 bg-white dark:bg-stone-800 shadow-sm ring-1 ring-stone-900/10 dark:ring-amber-400/20'
                    : 'border-stone-200 dark:border-stone-800 bg-white/70 dark:bg-stone-900/70 hover:bg-white dark:hover:bg-stone-800 hover:border-stone-300 dark:hover:border-stone-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`w-5 h-5 rounded flex items-center justify-center text-[10px] font-mono font-bold ${
                      isCurrent 
                        ? 'bg-stone-900 dark:bg-amber-400 text-white dark:text-stone-950' 
                        : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400'
                    }`}>
                      0{stage.num}
                    </span>
                    <Icon className={`w-4 h-4 ${isCurrent ? 'text-stone-900 dark:text-amber-400' : 'text-stone-400'}`} />
                  </div>
                  <h2 className="text-xs font-bold text-stone-900 dark:text-stone-100 tracking-wide uppercase">
                    {stage.title}
                  </h2>
                </div>
                <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-1 line-clamp-1 leading-normal">
                  {stage.desc}
                </p>

                {isCurrent && (
                  <div className="absolute -bottom-px left-3 right-3 h-0.5 bg-stone-900 dark:bg-amber-400 rounded-full"></div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
