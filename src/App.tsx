import React, { useState, useEffect } from 'react';
import { I18nProvider, useTranslation } from './lib/i18n';
import { ThemeProvider } from './lib/theme';
import { Navbar } from './components/Navbar';
import { JourneyBanner } from './components/JourneyBanner';
import { SchemeDirectory } from './components/SchemeDirectory';
import { ProfileEligibilityView } from './components/ProfileEligibilityView';
import { DocumentCenter } from './components/DocumentCenter';
import { ActionPlanView } from './components/ActionPlanView';
import { ApplicationTracker } from './components/ApplicationTracker';
import { AiAssistant } from './components/AiAssistant';
import { Footer } from './components/Footer';
import { BrandLogo } from './components/BrandLogo';
import { SCHEMES_DATA } from './data/schemes';
import { Profile, Scheme, UserDocument, Application } from './types';
import { getCurrentUser, getProfile, getUserDocuments, getApplications, getSchemes } from './lib/supabase';
import { addRecentActivity } from './lib/activity';
import { RefreshCw } from 'lucide-react';

export type ActiveTab = 'discover' | 'verify' | 'prepare' | 'apply' | 'track' | 'assistant';

function MainApp() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<ActiveTab>('discover');
  const [schemes, setSchemes] = useState<Scheme[]>(SCHEMES_DATA);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [userDocuments, setUserDocuments] = useState<UserDocument[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [activeScheme, setActiveScheme] = useState<Scheme>(SCHEMES_DATA[0]);
  const [initialAssistantPrompt, setInitialAssistantPrompt] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);

  // Initialize citizen profile and data
  useEffect(() => {
    async function initData() {
      try {
        const user = await getCurrentUser();
        const userId = user?.id || 'user-demo-citizen';
        const userProfile = await getProfile(userId);
        const docs = await getUserDocuments(userId);
        const apps = await getApplications(userId);
        const loadedSchemes = await getSchemes();

        setProfile(userProfile);
        setUserDocuments(docs);
        setApplications(apps);
        if (loadedSchemes && loadedSchemes.length > 0) {
          setSchemes(loadedSchemes);
          setActiveScheme(loadedSchemes[0]);
        }
      } catch (err) {
        console.error('Failed to initialize Bharat Sahayak state:', err);
      } finally {
        setLoading(false);
      }
    }
    initData();
  }, []);

  // Handler to jump to Action Plan for a chosen scheme
  const handleOpenActionPlan = (scheme: Scheme) => {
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
    setActiveScheme(scheme);
    setActiveTab('apply');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handler to trigger AI Assistant with specific contextual prompt
  const handleAskAboutScheme = (scheme: Scheme) => {
    setActiveScheme(scheme);
    setInitialAssistantPrompt(`Explain eligibility rules and application steps for ${scheme.code} (${scheme.name_en}).`);
    setActiveTab('assistant');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAskAiGeneral = (prompt: string) => {
    setInitialAssistantPrompt(prompt);
    setActiveTab('assistant');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading || !profile) {
    return (
      <div className="min-h-screen bg-stone-50 dark:bg-stone-950 flex items-center justify-center transition-colors">
        <div className="text-center animate-pulse">
          <BrandLogo flagSize={36} showTag={false} showSubtitle={false} className="justify-center mb-3" />
          <p className="text-xs text-stone-500 dark:text-stone-400">
            Loading verified civic welfare engine...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-stone-50/50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 font-sans antialiased selection:bg-amber-200 selection:text-stone-900 transition-colors overflow-x-hidden w-full">
      {/* Navigation Bar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        profile={profile} 
      />

      {/* 5-Stage Visual Journey Stepper */}
      <JourneyBanner 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
      />

      {/* Main Dynamic Viewport */}
      <main className="flex-1">
        {activeTab === 'discover' && (
          <SchemeDirectory
            profile={profile}
            schemes={schemes}
            onSelectScheme={handleOpenActionPlan}
            onOpenActionPlan={handleOpenActionPlan}
            onAskAboutScheme={handleAskAboutScheme}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeTab === 'verify' && (
          <ProfileEligibilityView
            profile={profile}
            schemes={schemes}
            setProfile={setProfile}
            onOpenActionPlan={handleOpenActionPlan}
            onAskAboutScheme={handleAskAboutScheme}
          />
        )}

        {activeTab === 'prepare' && (
          <DocumentCenter
            userId={profile.user_id}
            userDocuments={userDocuments}
            schemes={schemes}
            setUserDocuments={setUserDocuments}
            onOpenActionPlan={handleOpenActionPlan}
            onAskAi={handleAskAiGeneral}
          />
        )}

        {activeTab === 'apply' && (
          <ActionPlanView
            userId={profile.user_id}
            activeScheme={activeScheme}
            setActiveScheme={setActiveScheme}
            schemes={schemes}
            profile={profile}
            userDocuments={userDocuments}
            applications={applications}
            setApplications={setApplications}
            onGoToTab={setActiveTab}
            onAskAi={handleAskAiGeneral}
          />
        )}

        {activeTab === 'track' && (
          <ApplicationTracker
            userId={profile.user_id}
            applications={applications}
            setApplications={setApplications}
            onOpenActionPlan={handleOpenActionPlan}
          />
        )}

        {activeTab === 'assistant' && (
          <AiAssistant
            userId={profile.user_id}
            profile={profile}
            activeScheme={activeScheme}
            schemes={schemes}
            setActiveScheme={setActiveScheme}
            userDocuments={userDocuments}
            applications={applications}
            initialPrompt={initialAssistantPrompt}
            onClearInitialPrompt={() => setInitialAssistantPrompt('')}
            onGoToTab={setActiveTab}
          />
        )}
      </main>

      {/* Footer & Statutory Disclaimer */}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <I18nProvider>
        <MainApp />
      </I18nProvider>
    </ThemeProvider>
  );
}
