import React, { useState } from 'react';
import { 
  User, 
  Save, 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  ArrowRight, 
  ChevronDown, 
  ChevronUp,
  Sparkles,
  ShieldAlert,
  Sliders
} from 'lucide-react';
import { Profile, Scheme } from '../types';
import { SCHEMES_DATA } from '../data/schemes';
import { evaluateEligibility } from '../lib/eligibility';
import { updateProfile } from '../lib/supabase';
import { useTranslation } from '../lib/i18n';
import { addRecentActivity } from '../lib/activity';

interface ProfileEligibilityViewProps {
  profile: Profile;
  schemes?: Scheme[];
  setProfile: React.Dispatch<React.SetStateAction<Profile | null>>;
  onOpenActionPlan: (scheme: Scheme) => void;
  onAskAboutScheme: (scheme: Scheme) => void;
}

export const ProfileEligibilityView: React.FC<ProfileEligibilityViewProps> = ({
  profile,
  schemes = SCHEMES_DATA,
  setProfile,
  onOpenActionPlan,
  onAskAboutScheme
}) => {
  const { language, t } = useTranslation();
  const [formData, setFormData] = useState<Profile>(profile);
  const [isSaving, setIsSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [expandedSchemeId, setExpandedSchemeId] = useState<string | null>('scheme-pm-kisan');

  // Calculate profile completeness score
  const completeness = React.useMemo(() => {
    const fields = [
      formData.full_name,
      formData.age,
      formData.gender,
      formData.state,
      formData.occupation,
      formData.annual_income !== null,
      formData.rural_urban,
      formData.education,
      formData.caste_category
    ];
    const filled = fields.filter(Boolean).length;
    return Math.round((filled / fields.length) * 100);
  }, [formData]);

  const handleInputChange = (field: keyof Profile, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    setSavedSuccess(false);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const updated = await updateProfile(formData.user_id, formData);
      setProfile(updated);
      setSavedSuccess(true);

      // Track recent activity for dashboard
      addRecentActivity({
        action_type: 'update_profile',
        title_en: 'Updated Citizen Profile',
        title_hi: 'नागरिक प्रोफ़ाइल अपडेट की',
        description_en: `Saved demographics & socio-economic profile (${completeness}% complete)`,
        description_hi: `जनसांख्यिकी व सामाजिक-आर्थिक विवरण सहेजे (${completeness}% पूर्ण)`,
        link_tab: 'verify'
      });

      setTimeout(() => setSavedSuccess(false), 4000);
    } catch (err) {
      console.error('Failed to save profile:', err);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-colors">
      {/* Title & Introduction */}
      <div className="mb-6 sm:mb-8">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100 tracking-tight">
          {t.profileTitle} & {t.journeyVerify}
        </h2>
        <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 max-w-3xl mt-1 leading-relaxed">
          {t.profileSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Citizen Profile Form (5 cols) */}
        <div className="lg:col-span-5">
          <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-xs sticky top-24">
            <div className="flex items-center justify-between pb-4 border-b border-stone-100 dark:border-stone-800 mb-5">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5 text-stone-700 dark:text-stone-300" />
                <h3 className="font-bold text-stone-900 dark:text-stone-100">{t.profileTitle}</h3>
              </div>
              
              {/* Profile Completeness Pill */}
              <div className="text-right">
                <span className="text-[11px] text-stone-500 dark:text-stone-400 font-medium block">
                  {t.profileCompletion}: <strong className="text-stone-900 dark:text-stone-100">{completeness}%</strong>
                </span>
                <div className="w-24 h-1.5 bg-stone-100 dark:bg-stone-800 rounded-full overflow-hidden mt-1">
                  <div 
                    className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                    style={{ width: `${completeness}%` }}
                  ></div>
                </div>
              </div>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  {t.fullName}
                </label>
                <input
                  id="profile-input-fullname"
                  type="text"
                  value={formData.full_name}
                  onChange={(e) => handleInputChange('full_name', e.target.value)}
                  className="w-full px-3 py-2 border border-stone-200 dark:border-stone-700 rounded-lg text-xs text-stone-900 dark:text-stone-100 bg-white dark:bg-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  required
                />
              </div>

              {/* Age & Gender */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    {t.age}
                  </label>
                  <input
                    id="profile-input-age"
                    type="number"
                    min="1"
                    max="120"
                    value={formData.age ?? ''}
                    onChange={(e) => handleInputChange('age', e.target.value ? parseInt(e.target.value) : null)}
                    className="w-full px-3 py-2 border border-stone-200 dark:border-stone-700 rounded-lg text-xs text-stone-900 dark:text-stone-100 bg-white dark:bg-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    {t.gender}
                  </label>
                  <select
                    id="profile-select-gender"
                    value={formData.gender || 'male'}
                    onChange={(e) => handleInputChange('gender', e.target.value)}
                    className="w-full px-3 py-2 border border-stone-200 dark:border-stone-700 rounded-lg text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white dark:bg-stone-800"
                  >
                    <option value="male">Male / पुरुष</option>
                    <option value="female">Female / महिला</option>
                    <option value="other">Other / अन्य</option>
                  </select>
                </div>
              </div>

              {/* State & District */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    {t.state}
                  </label>
                  <input
                    id="profile-input-state"
                    type="text"
                    value={formData.state}
                    onChange={(e) => handleInputChange('state', e.target.value)}
                    className="w-full px-3 py-2 border border-stone-200 dark:border-stone-700 rounded-lg text-xs text-stone-900 dark:text-stone-100 bg-white dark:bg-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    {t.district}
                  </label>
                  <input
                    id="profile-input-district"
                    type="text"
                    value={formData.district}
                    onChange={(e) => handleInputChange('district', e.target.value)}
                    className="w-full px-3 py-2 border border-stone-200 dark:border-stone-700 rounded-lg text-xs text-stone-900 dark:text-stone-100 bg-white dark:bg-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              {/* Area & Occupation */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    {t.area}
                  </label>
                  <select
                    id="profile-select-rural-urban"
                    value={formData.rural_urban || 'rural'}
                    onChange={(e) => handleInputChange('rural_urban', e.target.value)}
                    className="w-full px-3 py-2 border border-stone-200 dark:border-stone-700 rounded-lg text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white dark:bg-stone-800"
                  >
                    <option value="rural">Rural / ग्रामीण</option>
                    <option value="urban">Urban / शहरी</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    {t.occupation}
                  </label>
                  <input
                    id="profile-input-occupation"
                    type="text"
                    value={formData.occupation}
                    onChange={(e) => handleInputChange('occupation', e.target.value)}
                    placeholder="e.g. Farmer, Street Vendor"
                    className="w-full px-3 py-2 border border-stone-200 dark:border-stone-700 rounded-lg text-xs text-stone-900 dark:text-stone-100 bg-white dark:bg-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              {/* Annual Income & Land Ownership */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    {t.annualIncome}
                  </label>
                  <input
                    id="profile-input-income"
                    type="number"
                    value={formData.annual_income ?? ''}
                    onChange={(e) => handleInputChange('annual_income', e.target.value ? parseFloat(e.target.value) : null)}
                    className="w-full px-3 py-2 border border-stone-200 dark:border-stone-700 rounded-lg text-xs text-stone-900 dark:text-stone-100 bg-white dark:bg-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    {t.landOwnership}
                  </label>
                  <input
                    id="profile-input-land"
                    type="number"
                    step="0.1"
                    value={formData.land_ownership_acres ?? ''}
                    onChange={(e) => handleInputChange('land_ownership_acres', e.target.value ? parseFloat(e.target.value) : null)}
                    className="w-full px-3 py-2 border border-stone-200 dark:border-stone-700 rounded-lg text-xs text-stone-900 dark:text-stone-100 bg-white dark:bg-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              {/* Key Indicators Checkboxes */}
              <div className="p-3 bg-stone-50 dark:bg-stone-800/60 rounded-xl space-y-2.5 border border-stone-200 dark:border-stone-700">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    id="profile-check-bpl"
                    type="checkbox"
                    checked={formData.has_bpl_card}
                    onChange={(e) => handleInputChange('has_bpl_card', e.target.checked)}
                    className="rounded text-amber-500 focus:ring-amber-500 h-4 w-4"
                  />
                  <span className="text-xs text-stone-800 dark:text-stone-200 font-medium">{t.hasBplCard}</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    id="profile-check-girl-child"
                    type="checkbox"
                    checked={formData.has_girl_child}
                    onChange={(e) => handleInputChange('has_girl_child', e.target.checked)}
                    className="rounded text-amber-500 focus:ring-amber-500 h-4 w-4"
                  />
                  <span className="text-xs text-stone-800 dark:text-stone-200 font-medium">{t.hasGirlChild}</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    id="profile-check-vendor"
                    type="checkbox"
                    checked={formData.is_street_vendor}
                    onChange={(e) => handleInputChange('is_street_vendor', e.target.checked)}
                    className="rounded text-amber-500 focus:ring-amber-500 h-4 w-4"
                  />
                  <span className="text-xs text-stone-800 dark:text-stone-200 font-medium">{t.isStreetVendor}</span>
                </label>
              </div>

              {/* Save Button */}
              <button
                id="btn-save-profile"
                type="submit"
                disabled={isSaving}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-stone-900 hover:bg-stone-800 dark:bg-amber-500 dark:hover:bg-amber-600 dark:text-stone-950 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer disabled:opacity-50"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{isSaving ? t.loading : t.save}</span>
              </button>

              {savedSuccess && (
                <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-medium text-center">
                  ✓ {t.saveProfileSuccess}
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Right Column: Deterministic Eligibility Results Matrix (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-stone-900 dark:text-stone-100 tracking-tight flex items-center gap-2">
              <Sliders className="w-4 h-4 text-stone-700 dark:text-stone-300" />
              <span>{t.criteriaBreakdown} ({schemes.length} Schemes)</span>
            </h3>
            <span className="text-xs text-stone-500 dark:text-stone-400 font-mono">Deterministic Engine Active</span>
          </div>

          {schemes.map((scheme) => {
            const result = evaluateEligibility(formData, scheme);
            const isExpanded = expandedSchemeId === scheme.id;

            return (
              <div 
                key={scheme.id}
                id={`eligibility-card-${scheme.slug}`}
                className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl overflow-hidden shadow-2xs transition-all"
              >
                {/* Header Row */}
                <div 
                  onClick={() => setExpandedSchemeId(isExpanded ? null : scheme.id)}
                  className="p-4 flex items-center justify-between gap-3 cursor-pointer hover:bg-stone-50 dark:hover:bg-stone-800/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    {result.status === 'eligible' && (
                      <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-950/80 flex items-center justify-center text-emerald-700 dark:text-emerald-300 shrink-0">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                    )}
                    {result.status === 'potentially_eligible' && (
                      <div className="w-8 h-8 rounded-full bg-amber-100 dark:bg-amber-950/80 flex items-center justify-center text-amber-700 dark:text-amber-300 shrink-0">
                        <HelpCircle className="w-5 h-5" />
                      </div>
                    )}
                    {result.status === 'not_eligible' && (
                      <div className="w-8 h-8 rounded-full bg-stone-100 dark:bg-stone-800 flex items-center justify-center text-stone-500 dark:text-stone-400 shrink-0">
                        <XCircle className="w-5 h-5" />
                      </div>
                    )}

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-stone-900 dark:text-stone-100">
                          {scheme.code}
                        </span>
                        <span className="text-[11px] text-stone-500 dark:text-stone-400">
                          ({scheme.financial_benefit_amount || 'Central Benefit'})
                        </span>
                      </div>
                      <p className="text-xs text-stone-600 dark:text-stone-300 line-clamp-1">
                        {language === 'en' ? scheme.name_en : scheme.name_hi}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                      result.status === 'eligible' 
                        ? 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300'
                        : result.status === 'potentially_eligible'
                        ? 'bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300'
                        : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300'
                    }`}>
                      {result.status === 'eligible' && t.eligibilityStatusEligible}
                      {result.status === 'potentially_eligible' && t.eligibilityStatusPotentially}
                      {result.status === 'not_eligible' && t.eligibilityStatusNotEligible}
                    </span>

                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-stone-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-stone-400" />
                    )}
                  </div>
                </div>

                {/* Expanded Breakdown Accordion */}
                {isExpanded && (
                  <div className="p-4 bg-stone-50/70 dark:bg-stone-950/50 border-t border-stone-200 dark:border-stone-800 space-y-4">
                    {/* Disqualification or Incomplete Warning */}
                    {result.status === 'potentially_eligible' && (
                      <div className="p-3 bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 rounded-lg text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
                        <ShieldAlert className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                        <div>
                          <strong>{t.missingFieldsWarning}</strong>
                          <p className="mt-0.5">
                            {language === 'en' 
                              ? `Missing fields in profile: ${result.missing_profile_fields.join(', ')}`
                              : `प्रोफ़ाइल में छूटे हुए विवरण: ${result.missing_profile_fields.join(', ')}`}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Criteria List */}
                    <div className="space-y-2">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                        {language === 'en' ? 'Evaluated Rules:' : 'जांचे गए नियम:'}
                      </p>
                      {result.breakdown.map((item, idx) => (
                        <div 
                          key={idx}
                          className="p-2.5 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-lg flex items-start gap-2.5 text-xs"
                        >
                          {item.status === 'PASS' && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                          )}
                          {item.status === 'UNKNOWN' && (
                            <HelpCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                          )}
                          {item.status === 'FAIL' && (
                            <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                          )}

                          <div className="flex-1">
                            <span className="font-semibold text-stone-900 dark:text-stone-100 block">
                              {item.criterion}
                            </span>
                            <span className="text-stone-600 dark:text-stone-300">
                              {language === 'en' ? item.message_en : item.message_hi}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Action Bar */}
                    <div className="flex items-center justify-between pt-2 border-t border-stone-200 dark:border-stone-800">
                      <button
                        id={`btn-ask-ai-eval-${scheme.slug}`}
                        onClick={() => onAskAboutScheme(scheme)}
                        className="inline-flex items-center gap-1.5 text-xs text-amber-800 dark:text-amber-400 hover:text-amber-950 dark:hover:text-amber-300 font-medium cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                        <span>{language === 'en' ? 'Clarify with AI' : 'एआई से स्पष्ट करें'}</span>
                      </button>

                      <button
                        id={`btn-goto-plan-${scheme.slug}`}
                        onClick={() => onOpenActionPlan(scheme)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-stone-900 hover:bg-stone-800 dark:bg-stone-100 dark:hover:bg-white text-white dark:text-stone-900 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                      >
                        <span>{language === 'en' ? 'Open Action Plan' : 'कार्य योजना खोलें'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
