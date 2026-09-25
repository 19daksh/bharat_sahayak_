import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  ExternalLink, 
  ArrowRight, 
  Sparkles, 
  FileText, 
  CheckSquare, 
  Clock, 
  ShieldCheck,
  Building,
  RefreshCw
} from 'lucide-react';
import { Scheme, Profile, UserDocument, Application, ActionPlanItem } from '../types';
import { SCHEMES_DATA } from '../data/schemes';
import { evaluateEligibility } from '../lib/eligibility';
import { getOrInitializeSchemeActionPlan, updateStepManualStatus } from '../lib/actionPlan';
import { createApplication } from '../lib/supabase';
import { useTranslation } from '../lib/i18n';
import { addRecentActivity } from '../lib/activity';

interface ActionPlanViewProps {
  userId: string;
  activeScheme: Scheme;
  setActiveScheme: (scheme: Scheme) => void;
  schemes?: Scheme[];
  profile: Profile | null;
  userDocuments: UserDocument[];
  applications: Application[];
  setApplications: React.Dispatch<React.SetStateAction<Application[]>>;
  onGoToTab: (tab: 'discover' | 'verify' | 'prepare' | 'apply' | 'track' | 'assistant') => void;
  onAskAi: (prompt: string) => void;
}

export const ActionPlanView: React.FC<ActionPlanViewProps> = ({
  userId,
  activeScheme,
  setActiveScheme,
  schemes = SCHEMES_DATA,
  profile,
  userDocuments,
  applications,
  setApplications,
  onGoToTab,
  onAskAi
}) => {
  const { language, t } = useTranslation();
  const [planItems, setPlanItems] = useState<ActionPlanItem[]>([]);
  const [progressPercent, setProgressPercent] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Quick tracker input state for Step 5
  const [ackNumberInput, setAckNumberInput] = useState('');
  const [isRecordingApp, setIsRecordingApp] = useState(false);
  const [recordSuccess, setRecordSuccess] = useState(false);

  // Deterministic eligibility for active scheme
  const eligibility = evaluateEligibility(profile, activeScheme);

  // Sync real action plan
  const syncActionPlan = async () => {
    setIsLoading(true);
    try {
      const plan = await getOrInitializeSchemeActionPlan(
        userId,
        activeScheme,
        eligibility,
        userDocuments,
        applications
      );
      setPlanItems(plan.items);
      setProgressPercent(plan.progressPercentage);
    } catch (err) {
      console.error('Error syncing action plan:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    syncActionPlan();
  }, [activeScheme.id, userDocuments, applications]);

  const toggleStepComplete = async (stepNumber: number, currentStatus: string) => {
    const nextStatus = currentStatus === 'completed' ? 'pending' : 'completed';
    const updated = await updateStepManualStatus(userId, activeScheme.id, stepNumber, nextStatus);
    setPlanItems(updated);
    const completedCount = updated.filter(i => i.status === 'completed').length;
    setProgressPercent(Math.round((completedCount / updated.length) * 100));

    if (nextStatus === 'completed') {
      addRecentActivity({
        action_type: 'action_plan',
        title_en: `Completed Step ${stepNumber} for ${activeScheme.code}`,
        title_hi: `${activeScheme.code} के लिए चरण ${stepNumber} पूरा किया`,
        description_en: `Action plan progress: ${Math.round((completedCount / updated.length) * 100)}%`,
        description_hi: `कार्य योजना प्रगति: ${Math.round((completedCount / updated.length) * 100)}%`,
        link_tab: 'apply',
        scheme_code: activeScheme.code,
        scheme_id: activeScheme.id
      });
    }
  };

  // Step 5: Quick Record Application Reference
  const handleRecordApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ackNumberInput.trim()) return;
    setIsRecordingApp(true);
    try {
      const newApp = await createApplication(
        userId,
        activeScheme.id,
        ackNumberInput.trim(),
        activeScheme.official_portal_url,
        'Recorded via Bharat Sahayak Scheme Action Plan'
      );
      setApplications(prev => [newApp, ...prev]);
      setRecordSuccess(true);
      setAckNumberInput('');
      await syncActionPlan();

      addRecentActivity({
        action_type: 'application',
        title_en: `Recorded ${activeScheme.code} Application`,
        title_hi: `${activeScheme.code} आवेदन दर्ज किया`,
        description_en: `Ack Ref: ${ackNumberInput.trim()}`,
        description_hi: `पावती सं: ${ackNumberInput.trim()}`,
        link_tab: 'track',
        scheme_code: activeScheme.code,
        scheme_id: activeScheme.id
      });

      setTimeout(() => setRecordSuccess(false), 3000);
    } catch (err) {
      console.error('Error creating application:', err);
    } finally {
      setIsRecordingApp(false);
    }
  };

  // Mandatory documents check for Step 2
  const mandatoryDocs = activeScheme.documents.filter(d => d.is_mandatory);
  const readyDocsCount = mandatoryDocs.filter(d =>
    userDocuments.some(u => u.document_name.toLowerCase() === d.document_name_en.toLowerCase() && u.status === 'ready')
  ).length;

  const existingApp = applications.find(a => a.scheme_id === activeScheme.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-colors">
      {/* Top Scheme Selector Pill Strip */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 scrollbar-none">
        {schemes.map(s => {
          const isSelected = s.id === activeScheme.id;
          return (
            <button
              key={s.id}
              id={`btn-select-plan-${s.slug}`}
              onClick={() => setActiveScheme(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                isSelected
                  ? 'bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 shadow-xs'
                  : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700'
              }`}
            >
              {s.code}
            </button>
          );
        })}
      </div>

      {/* Header Banner */}
      <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-5 sm:p-6 mb-8 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-900 dark:text-amber-200 bg-amber-100 dark:bg-amber-950/80 px-2 py-0.5 rounded border border-amber-200 dark:border-amber-800">
                {activeScheme.code} Action Roadmap
              </span>
              <span className="text-xs text-stone-500 dark:text-stone-400 font-medium">
                {activeScheme.financial_benefit_amount}
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100 tracking-tight leading-snug">
              {language === 'en' ? activeScheme.name_en : activeScheme.name_hi}
            </h2>
            <p className="text-xs text-stone-600 dark:text-stone-300 mt-1 max-w-2xl leading-relaxed">
              {language === 'en' ? activeScheme.tagline_en : activeScheme.tagline_hi}
            </p>
          </div>

          {/* Real progress gauge */}
          <div className="bg-stone-50 dark:bg-stone-800/70 border border-stone-200 dark:border-stone-700 rounded-xl p-3.5 sm:p-4 w-full lg:w-64 shrink-0 text-left sm:text-right">
            <div className="flex items-center justify-between text-xs font-bold text-stone-900 dark:text-stone-100 mb-1">
              <span>{t.planProgress}</span>
              <span className="font-mono text-sm">{progressPercent}%</span>
            </div>
            <div className="w-full h-2 bg-stone-200 dark:bg-stone-700 rounded-full overflow-hidden mb-1.5">
              <div 
                className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
            <span className="text-[10px] text-stone-500 dark:text-stone-400 block">
              Calculated from verified status
            </span>
          </div>
        </div>
      </div>

      {/* 5-Step Roadmap Flow */}
      <div className="space-y-6">
        {/* STEP 1: CHECK ELIGIBILITY */}
        <div className={`bg-white dark:bg-stone-900 border rounded-2xl p-5 sm:p-6 transition-all ${
          planItems.find(i => i.step_number === 1)?.status === 'completed' 
            ? 'border-emerald-200 dark:border-emerald-800 shadow-2xs' 
            : 'border-stone-200 dark:border-stone-800'
        }`}>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3 w-full">
              <button 
                onClick={() => toggleStepComplete(1, planItems.find(i => i.step_number === 1)?.status || 'pending')}
                className="mt-0.5 cursor-pointer text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 shrink-0"
              >
                {planItems.find(i => i.step_number === 1)?.status === 'completed' ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Circle className="w-6 h-6" />
                )}
              </button>

              <div className="w-full min-w-0">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  Step 01 / चरण 01
                </span>
                <h3 className="text-base font-bold text-stone-900 dark:text-stone-100 tracking-tight">
                  {language === 'en' ? 'Check Eligibility Requirements' : 'पात्रता मानदंडों की जांच करें'}
                </h3>
                <p className="text-xs text-stone-600 dark:text-stone-300 mt-1 leading-relaxed">
                  {language === 'en'
                    ? 'Verify citizen profile parameters against strict deterministic rules.'
                    : 'नागरिक प्रोफ़ाइल मापदंडों के विरुद्ध नियमों का सत्यापन करें।'}
                </p>

                {/* Eligibility Callout */}
                <div className="mt-3 p-3 rounded-lg bg-stone-50 dark:bg-stone-800/80 border border-stone-200 dark:border-stone-700 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-stone-800 dark:text-stone-200">Your Current Status:</span>
                    <span className={`px-2 py-0.5 rounded-full font-bold uppercase text-[11px] ${
                      eligibility.status === 'eligible' 
                        ? 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300' 
                        : eligibility.status === 'potentially_eligible'
                        ? 'bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300'
                        : 'bg-stone-200 dark:bg-stone-700 text-stone-700 dark:text-stone-300'
                    }`}>
                      {eligibility.status}
                    </span>
                  </div>

                  <button
                    onClick={() => onGoToTab('verify')}
                    className="text-xs text-amber-800 dark:text-amber-400 hover:underline font-semibold cursor-pointer shrink-0"
                  >
                    {language === 'en' ? 'Edit Profile & Rules →' : 'प्रोफ़ाइल बदलें →'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* STEP 2: PREPARE MANDATORY DOCUMENTS */}
        <div className={`bg-white dark:bg-stone-900 border rounded-2xl p-5 sm:p-6 transition-all ${
          planItems.find(i => i.step_number === 2)?.status === 'completed' 
            ? 'border-emerald-200 dark:border-emerald-800 shadow-2xs' 
            : 'border-stone-200 dark:border-stone-800'
        }`}>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3 w-full">
              <button 
                onClick={() => toggleStepComplete(2, planItems.find(i => i.step_number === 2)?.status || 'pending')}
                className="mt-0.5 cursor-pointer text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 shrink-0"
              >
                {planItems.find(i => i.step_number === 2)?.status === 'completed' ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Circle className="w-6 h-6" />
                )}
              </button>

              <div className="w-full min-w-0">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  Step 02 / चरण 02
                </span>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="text-base font-bold text-stone-900 dark:text-stone-100 tracking-tight">
                    {language === 'en' ? 'Prepare Mandatory Documents' : 'अनिवार्य दस्तावेज तैयार करें'}
                  </h3>
                  <span className="text-xs font-semibold text-stone-600 dark:text-stone-400 shrink-0">
                    {readyDocsCount} / {mandatoryDocs.length} {language === 'en' ? 'Ready' : 'तैयार'}
                  </span>
                </div>

                <p className="text-xs text-stone-600 dark:text-stone-300 mt-1 leading-relaxed">
                  {language === 'en'
                    ? 'Self-certify that you possess verified physical or digital copies of these required papers.'
                    : 'स्व-पुष्टि करें कि आपके पास इन आवश्यक दस्तावेजों की वैध प्रतियां उपलब्ध हैं।'}
                </p>

                {/* Scheme Documents List */}
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeScheme.documents.map((doc, idx) => {
                    const isReady = userDocuments.some(
                      u => u.document_name.toLowerCase() === doc.document_name_en.toLowerCase() && u.status === 'ready'
                    );

                    return (
                      <div 
                        key={idx}
                        className={`p-2.5 rounded-lg border text-xs flex items-center justify-between gap-2 ${
                          isReady 
                            ? 'bg-emerald-50/40 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-stone-900 dark:text-stone-100' 
                            : 'bg-stone-50 dark:bg-stone-800/80 border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <FileText className={`w-3.5 h-3.5 shrink-0 ${isReady ? 'text-emerald-600 dark:text-emerald-400' : 'text-stone-400'}`} />
                          <span className="font-medium truncate">
                            {language === 'en' ? doc.document_name_en : doc.document_name_hi}
                          </span>
                        </div>
                        <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded uppercase shrink-0 ${
                          isReady 
                            ? 'bg-emerald-200 dark:bg-emerald-900 text-emerald-900 dark:text-emerald-200' 
                            : 'bg-amber-200 dark:bg-amber-900 text-amber-900 dark:text-amber-200'
                        }`}>
                          {isReady ? 'Ready' : 'Missing'}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-3 flex justify-end">
                  <button
                    onClick={() => onGoToTab('prepare')}
                    className="text-xs font-semibold text-stone-900 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 transition-colors cursor-pointer"
                  >
                    {language === 'en' ? 'Manage Document Checklist in Readiness Center →' : 'दस्तावेज केंद्र में चेकलिस्ट प्रबंधित करें →'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* STEP 3: REVIEW APPLICATION GUIDELINES */}
        <div className={`bg-white dark:bg-stone-900 border rounded-2xl p-5 sm:p-6 transition-all ${
          planItems.find(i => i.step_number === 3)?.status === 'completed' 
            ? 'border-emerald-200 dark:border-emerald-800 shadow-2xs' 
            : 'border-stone-200 dark:border-stone-800'
        }`}>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3 w-full">
              <button 
                onClick={() => toggleStepComplete(3, planItems.find(i => i.step_number === 3)?.status || 'pending')}
                className="mt-0.5 cursor-pointer text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 shrink-0"
              >
                {planItems.find(i => i.step_number === 3)?.status === 'completed' ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Circle className="w-6 h-6" />
                )}
              </button>

              <div className="w-full min-w-0">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  Step 03 / चरण 03
                </span>
                <h3 className="text-base font-bold text-stone-900 dark:text-stone-100 tracking-tight">
                  {language === 'en' ? 'Review Official Application Procedure' : 'आधिकारिक आवेदन प्रक्रिया की समीक्षा करें'}
                </h3>
                <p className="text-xs text-stone-600 dark:text-stone-300 mt-1 leading-relaxed">
                  {language === 'en'
                    ? 'Step-by-step submission instructions compiled from the official ministry portal guidelines.'
                    : 'मंत्रालय पोर्टल दिशानिर्देशों से संकलित चरणबद्ध आवेदन निर्देश।'}
                </p>

                {/* Numbered Application Steps */}
                <div className="mt-3 space-y-2 bg-stone-50 dark:bg-stone-800/80 p-4 rounded-xl border border-stone-200 dark:border-stone-700">
                  {(language === 'en' ? activeScheme.application_steps_en : activeScheme.application_steps_hi).map((step, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-stone-800 dark:text-stone-200">
                      <span className="w-5 h-5 rounded-full bg-stone-200 dark:bg-stone-700 text-stone-800 dark:text-stone-200 font-bold flex items-center justify-center shrink-0 text-[10px]">
                        {idx + 1}
                      </span>
                      <span className="mt-0.5 leading-relaxed">{step}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <button
                    onClick={() => onAskAi(`Explain application instructions for ${activeScheme.name_en}`)}
                    className="inline-flex items-center gap-1.5 text-xs text-amber-800 dark:text-amber-400 hover:underline font-medium cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                    <span>{language === 'en' ? 'Ask AI Sahayak to clarify instructions' : 'एआई से निर्देश स्पष्ट कराएं'}</span>
                  </button>

                  <button
                    onClick={() => toggleStepComplete(3, planItems.find(i => i.step_number === 3)?.status || 'pending')}
                    className="text-xs px-3 py-1.5 rounded-lg bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 font-medium cursor-pointer transition-colors self-start sm:self-auto"
                  >
                    {planItems.find(i => i.step_number === 3)?.status === 'completed' ? 'Mark Incomplete' : 'Mark Reviewed'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* STEP 4: OPEN OFFICIAL APPLICATION PORTAL */}
        <div className={`bg-white dark:bg-stone-900 border rounded-2xl p-5 sm:p-6 transition-all ${
          planItems.find(i => i.step_number === 4)?.status === 'completed' 
            ? 'border-emerald-200 dark:border-emerald-800 shadow-2xs' 
            : 'border-stone-200 dark:border-stone-800'
        }`}>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3 w-full">
              <button 
                onClick={() => toggleStepComplete(4, planItems.find(i => i.step_number === 4)?.status || 'pending')}
                className="mt-0.5 cursor-pointer text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 shrink-0"
              >
                {planItems.find(i => i.step_number === 4)?.status === 'completed' ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Circle className="w-6 h-6" />
                )}
              </button>

              <div className="w-full min-w-0">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  Step 04 / चरण 04
                </span>
                <h3 className="text-base font-bold text-stone-900 dark:text-stone-100 tracking-tight">
                  {language === 'en' ? 'Open Official Government Portal' : 'आधिकारिक सरकारी पोर्टल खोलें'}
                </h3>
                <p className="text-xs text-stone-600 dark:text-stone-300 mt-1 leading-relaxed">
                  {language === 'en'
                    ? 'Launch the authentic government ministry website to submit your biometric e-KYC or registration form.'
                    : 'बायोमेट्रिक ई-केवाईसी या पंजीकरण फॉर्म जमा करने के लिए आधिकारिक सरकारी पोर्टल खोलें।'}
                </p>

                {/* Direct Portal Outbound CTA */}
                <div className="mt-4 p-4 rounded-xl bg-stone-900 dark:bg-stone-950 border border-stone-800 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                        Verified Official Endpoint
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-mono mt-1 text-stone-200 truncate">
                      {activeScheme.official_portal_url}
                    </p>
                    <p className="text-[11px] text-stone-400 mt-0.5 leading-relaxed">
                      {language === 'en' 
                        ? 'Applications are processed strictly on official government servers.' 
                        : 'आवेदन केवल आधिकारिक सरकारी सर्वर पर ही संसाधित होते हैं।'}
                    </p>
                  </div>

                  <a
                    id="btn-open-official-portal-hero"
                    href={activeScheme.official_portal_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => toggleStepComplete(4, 'pending')}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-stone-950 text-xs font-bold shadow-sm transition-all whitespace-nowrap shrink-0"
                  >
                    <span>{t.openPortalBtn}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* STEP 5: RECORD & TRACK APPLICATION REFERENCE */}
        <div className={`bg-white dark:bg-stone-900 border rounded-2xl p-5 sm:p-6 transition-all ${
          planItems.find(i => i.step_number === 5)?.status === 'completed' 
            ? 'border-emerald-200 dark:border-emerald-800 shadow-2xs' 
            : 'border-stone-200 dark:border-stone-800'
        }`}>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3 w-full">
              <button 
                onClick={() => toggleStepComplete(5, planItems.find(i => i.step_number === 5)?.status || 'pending')}
                className="mt-0.5 cursor-pointer text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 shrink-0"
              >
                {planItems.find(i => i.step_number === 5)?.status === 'completed' ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Circle className="w-6 h-6" />
                )}
              </button>

              <div className="w-full min-w-0">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  Step 05 / चरण 05
                </span>
                <h3 className="text-base font-bold text-stone-900 dark:text-stone-100 tracking-tight">
                  {language === 'en' ? 'Record & Track Application Reference' : 'आवेदन संदर्भ संख्या दर्ज व ट्रैक करें'}
                </h3>
                <p className="text-xs text-stone-600 dark:text-stone-300 mt-1 leading-relaxed">
                  {language === 'en'
                    ? 'Save your acknowledgment number to monitor lifecycle stages and never lose proof of submission.'
                    : 'आवेदन जीवनचक्र पर नजर रखने और रसीद सुरक्षित रखने के लिए अपनी पावती संख्या दर्ज करें।'}
                </p>

                {existingApp ? (
                  <div className="mt-4 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                    <div>
                      <p className="font-semibold text-emerald-950 dark:text-emerald-200">
                        {language === 'en' ? 'Active Tracked Application Found:' : 'सक्रिय ट्रैक किया गया आवेदन उपलब्ध:'}
                      </p>
                      <p className="font-mono text-sm font-bold text-emerald-800 dark:text-emerald-300 mt-0.5">
                        {existingApp.reference_number}
                      </p>
                      <p className="text-[11px] text-emerald-700 dark:text-emerald-400 mt-0.5">
                        Status: <strong className="capitalize">{existingApp.status.replace('_', ' ')}</strong> (Applied on {existingApp.applied_date})
                      </p>
                    </div>

                    <button
                      onClick={() => onGoToTab('track')}
                      className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-semibold rounded-lg transition-colors cursor-pointer self-start sm:self-auto"
                    >
                      {language === 'en' ? 'Open in Tracker →' : 'ट्रैकर में देखें →'}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleRecordApplication} className="mt-4 p-4 rounded-xl bg-stone-50 dark:bg-stone-800/80 border border-stone-200 dark:border-stone-700">
                    <p className="text-xs font-semibold text-stone-800 dark:text-stone-200 mb-2">
                      {language === 'en' ? 'Submitted on the government portal? Record reference number now:' : 'क्या आपने पोर्टल पर आवेदन जमा कर दिया है? संदर्भ संख्या दर्ज करें:'}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        id="input-action-plan-ack"
                        type="text"
                        value={ackNumberInput}
                        onChange={(e) => setAckNumberInput(e.target.value)}
                        placeholder="e.g. PMK-UP-2026-98124 or ACK/99214"
                        className="flex-1 px-3 py-2 bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg text-xs text-stone-900 dark:text-stone-100 placeholder-stone-400 dark:placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-stone-900 dark:focus:ring-amber-500"
                        required
                      />
                      <button
                        id="btn-save-ack-plan"
                        type="submit"
                        disabled={isRecordingApp}
                        className="px-4 py-2 bg-stone-900 hover:bg-stone-800 dark:bg-stone-100 dark:hover:bg-white text-white dark:text-stone-900 text-xs font-semibold rounded-lg transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
                      >
                        {isRecordingApp ? t.loading : (language === 'en' ? 'Save & Track' : 'सहेजें व ट्रैक करें')}
                      </button>
                    </div>

                    {recordSuccess && (
                      <p className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold mt-2">
                        ✓ Application saved! Synchronized with Tracker.
                      </p>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
