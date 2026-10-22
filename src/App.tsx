import React, { useState, useEffect } from 'react';
import { I18nProvider, useTranslation } from './lib/i18n';
import { ThemeProvider } from './lib/theme';
import { Navbar } from './components/Navbar';
import { AuthModal } from './components/AuthModal';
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
import { Profile, Scheme, UserDocument, Application, UserAuth, NotificationItem } from './types';
import { 
  getCurrentUser, 
  signOutUser, 
  getProfile, 
  getUserDocuments, 
  getApplications, 
  getSchemes,
  getNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead
} from './lib/supabase';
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
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [notificationsLoading, setNotificationsLoading] = useState<boolean>(false);
  const [activeScheme, setActiveScheme] = useState<Scheme>(SCHEMES_DATA[0]);
  const [initialAssistantPrompt, setInitialAssistantPrompt] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [currentUser, setCurrentUser] = useState<UserAuth | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);

  // Initialize citizen profile and data
  useEffect(() => {
    async function initData() {
      try {
        const user = await getCurrentUser();
        setCurrentUser(user);
        const userId = user?.id || 'user-demo-citizen';
        const userProfile = await getProfile(userId);
        const docs = await getUserDocuments(userId);
        const apps = await getApplications(userId);
        const loadedSchemes = await getSchemes();
        const notes = await getNotifications(userId);

        setProfile(userProfile);
        setUserDocuments(docs);
        setApplications(apps);
        setNotifications(notes);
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

  // Handler for successful authentication (Sign In / Sign Up / Demo Citizen)
  const handleAuthSuccess = async (user: UserAuth) => {
    setCurrentUser(user);
    setLoading(true);
    try {
      const userProfile = await getProfile(user.id);
      const docs = await getUserDocuments(user.id);
      const apps = await getApplications(user.id);
      const notes = await getNotifications(user.id);
      setProfile(userProfile);
      setUserDocuments(docs);
      setApplications(apps);
      setNotifications(notes);
    } catch (err) {
      console.error('Failed to load user profile and documents:', err);
    } finally {
      setLoading(false);
    }
  };

  // Handler for user sign out
  const handleSignOut = async () => {
    setLoading(true);
    try {
      await signOutUser();
      setCurrentUser(null);
      // Reset back to demo citizen baseline state
      const demoUserId = 'user-demo-citizen';
      const userProfile = await getProfile(demoUserId);
      const docs = await getUserDocuments(demoUserId);
      const apps = await getApplications(demoUserId);
      const notes = await getNotifications(demoUserId);
      setProfile(userProfile);
      setUserDocuments(docs);
      setApplications(apps);
      setNotifications(notes);
    } catch (err) {
      console.error('Failed to sign out:', err);
    } finally {
      setLoading(false);
    }
  };

  // Notification handlers
  const handleMarkNotificationRead = async (id: string) => {
    const userId = profile?.user_id || currentUser?.id || 'user-demo-citizen';
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, is_read: true } : n));
    try {
      await markNotificationAsRead(userId, id);
    } catch (err) {
      console.error('Failed to mark notification as read:', err);
    }
  };

  const handleMarkAllNotificationsRead = async () => {
    const userId = profile?.user_id || currentUser?.id || 'user-demo-citizen';
    setNotifications(prev => prev.map(n => ({ ...n, is_read: true })));
    try {
      await markAllNotificationsAsRead(userId);
    } catch (err) {
      console.error('Failed to mark all notifications as read:', err);
    }
  };

  const unreadNotificationsCount = notifications.filter(n => !n.is_read).length;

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
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onSignOut={handleSignOut}
        isUserAuthenticated={Boolean(currentUser)}
        notifications={notifications}
        unreadNotificationsCount={unreadNotificationsCount}
        onMarkNotificationRead={handleMarkNotificationRead}
        onMarkAllNotificationsRead={handleMarkAllNotificationsRead}
        notificationsLoading={notificationsLoading}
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

      {/* Authentication Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onAuthSuccess={handleAuthSuccess}
      />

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
