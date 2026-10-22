import React from 'react';
import { 
  Building2, 
  Globe, 
  User, 
  Sparkles, 
  Layers, 
  FileCheck2, 
  ListOrdered, 
  Clock, 
  CheckCircle2,
  Database,
  Sun,
  Moon,
  LogIn,
  LogOut
} from 'lucide-react';
import { useTranslation } from '../lib/i18n';
import { isSupabaseConfigured } from '../lib/supabase';
import { Profile, NotificationItem } from '../types';
import { useTheme } from '../lib/theme';
import { BrandLogo } from './BrandLogo';
import { NotificationsPopover } from './NotificationsPopover';

interface NavbarProps {
  activeTab: 'discover' | 'verify' | 'prepare' | 'apply' | 'track' | 'assistant';
  setActiveTab: (tab: 'discover' | 'verify' | 'prepare' | 'apply' | 'track' | 'assistant') => void;
  profile: Profile | null;
  onOpenAuth?: () => void;
  onSignOut?: () => void;
  isUserAuthenticated?: boolean;
  notifications?: NotificationItem[];
  unreadNotificationsCount?: number;
  onMarkNotificationRead?: (id: string) => void;
  onMarkAllNotificationsRead?: () => void;
  notificationsLoading?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  activeTab, 
  setActiveTab, 
  profile,
  onOpenAuth,
  onSignOut,
  isUserAuthenticated = false,
  notifications = [],
  unreadNotificationsCount = 0,
  onMarkNotificationRead = () => {},
  onMarkAllNotificationsRead = () => {},
  notificationsLoading = false
}) => {
  const { language, setLanguage, t } = useTranslation();
  const { theme, toggleTheme } = useTheme();

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'hi' : 'en');
  };

  const navItems = [
    { id: 'discover' as const, label: t.journeyDiscover, icon: Layers, count: 9 },
    { id: 'verify' as const, label: t.journeyVerify, icon: CheckCircle2 },
    { id: 'prepare' as const, label: t.journeyPrepare, icon: FileCheck2 },
    { id: 'apply' as const, label: t.journeyApply, icon: ListOrdered },
    { id: 'track' as const, label: t.journeyTrack, icon: Clock },
    { id: 'assistant' as const, label: t.navAssistant, icon: Sparkles, highlight: true }
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-stone-200 dark:border-stone-800 bg-white/95 dark:bg-stone-900/95 backdrop-blur-md transition-colors">
      {/* Top micro-bar with official disclaimer, database status, theme toggle, and language */}
      <div className="bg-stone-900 dark:bg-stone-950 text-stone-300 dark:text-stone-400 text-xs px-4 py-1.5 flex flex-wrap items-center justify-between gap-2 border-b border-stone-800">
        <div className="flex items-center gap-2">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
          <p className="line-clamp-1">
            <strong className="text-white font-medium">Bharat Sahayak</strong> — {t.tagline}
          </p>
        </div>

        <div className="flex items-center gap-3 sm:gap-4 text-[11px]">
          <div className="hidden sm:flex items-center gap-1.5 text-stone-400">
            <Database className="w-3.5 h-3.5 text-emerald-400" />
            <span>{isSupabaseConfigured ? 'Supabase Cloud (PostgreSQL)' : 'Local Engine (Cloud Ready)'}</span>
          </div>

          <div className="hidden sm:block h-3 w-px bg-stone-700"></div>

          {/* Theme Toggle Button */}
          <button
            id="btn-theme-toggle"
            type="button"
            onClick={toggleTheme}
            className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-stone-800 hover:bg-stone-700 text-amber-300 font-medium transition-colors cursor-pointer"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-3 h-3 text-amber-300" />
                <span className="hidden xs:inline">{language === 'hi' ? 'लाइट मोड' : 'Light'}</span>
              </>
            ) : (
              <>
                <Moon className="w-3 h-3 text-amber-300" />
                <span className="hidden xs:inline">{language === 'hi' ? 'डार्क मोड' : 'Dark'}</span>
              </>
            )}
          </button>

          <div className="h-3 w-px bg-stone-700"></div>

          {/* Language Switcher */}
          <button
            id="btn-language-toggle"
            type="button"
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-stone-800 hover:bg-stone-700 text-white font-medium transition-colors cursor-pointer"
            title="Switch Language / भाषा बदलें"
          >
            <Globe className="w-3 h-3 text-amber-400" />
            <span>{language === 'en' ? 'हिंदी' : 'English'}</span>
          </button>
        </div>
      </div>

      {/* Main Navigation bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">
          {/* Brand Identity with Indian Flag Logo: 🇮🇳 Bharat Sahayak */}
          <div 
            id="brand-logo-container"
            onClick={() => setActiveTab('discover')}
            className="cursor-pointer group hover:opacity-95 transition-opacity shrink-0"
          >
            <BrandLogo flagSize={28} showTag={true} showSubtitle={true} />
          </div>

          {/* Core 5-Stage Journey Navigation - Desktop */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5 shrink min-w-0">
            {navItems.map((item, idx) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-tab-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-lg text-xs font-semibold tracking-normal transition-all cursor-pointer whitespace-nowrap ${
                    isActive
                      ? item.highlight 
                        ? 'bg-amber-100 dark:bg-amber-950 text-amber-950 dark:text-amber-200 shadow-xs ring-1 ring-amber-300 dark:ring-amber-700' 
                        : 'bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 shadow-xs'
                      : item.highlight
                        ? 'text-amber-700 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/30'
                        : 'text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 hover:text-stone-900 dark:hover:text-white'
                  }`}
                >
                  <span className="hidden xl:inline text-[10px] opacity-70 font-mono">0{idx + 1}.</span>
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{item.label}</span>
                  {item.count !== undefined && (
                    <span className={`hidden xl:inline text-[10px] px-1.5 py-0.2 rounded-full ${
                      isActive 
                        ? 'bg-stone-700 dark:bg-stone-300 text-white dark:text-stone-900' 
                        : 'bg-stone-200 dark:bg-stone-700 text-stone-700 dark:text-stone-300'
                    }`}>
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* User Profile & Auth Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Theme Toggle Button */}
            <button
              id="btn-header-theme-toggle"
              type="button"
              onClick={toggleTheme}
              className="flex items-center justify-center w-8 h-8 rounded-lg border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 hover:bg-stone-100 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-200 transition-colors cursor-pointer shrink-0"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-stone-600 dark:text-stone-300" />
              )}
            </button>

            {/* Notification Center Popover / Drawer */}
            <NotificationsPopover
              notifications={notifications}
              unreadCount={unreadNotificationsCount}
              onMarkRead={onMarkNotificationRead}
              onMarkAllRead={onMarkAllNotificationsRead}
              onNavigateTab={setActiveTab}
              isLoading={notificationsLoading}
            />

            <button
              id="btn-user-profile-header"
              onClick={() => setActiveTab('verify')}
              className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 hover:bg-stone-100 dark:hover:bg-stone-700/80 text-xs text-stone-800 dark:text-stone-200 transition-colors cursor-pointer shrink-0"
            >
              <div className="w-6 h-6 rounded-full bg-stone-200 dark:bg-stone-700 flex items-center justify-center text-stone-600 dark:text-stone-300 shrink-0">
                <User className="w-3.5 h-3.5" />
              </div>
              <div className="text-left hidden md:block">
                <p className="font-semibold line-clamp-1 text-xs">{profile?.full_name || 'Citizen'}</p>
                <p className="text-[10px] text-stone-500 dark:text-stone-400 line-clamp-1">{profile?.occupation || 'Registered Profile'}</p>
              </div>
            </button>

            {/* Auth Action Button */}
            {onOpenAuth && (
              isUserAuthenticated ? (
                <button
                  id="btn-nav-signout"
                  onClick={onSignOut}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 hover:bg-stone-100 dark:hover:bg-stone-700 text-stone-600 dark:text-stone-300 text-xs font-semibold transition-colors cursor-pointer shrink-0"
                  title="Sign Out / लॉगआउट"
                >
                  <LogOut className="w-3.5 h-3.5 text-red-500" />
                  <span className="hidden sm:inline">{language === 'hi' ? 'लॉगआउट' : 'Sign Out'}</span>
                </button>
              ) : (
                <button
                  id="btn-nav-signin"
                  onClick={onOpenAuth}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 dark:bg-amber-500 dark:hover:bg-amber-600 text-white dark:text-stone-950 text-xs font-bold transition-colors cursor-pointer shadow-xs shrink-0 whitespace-nowrap"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>{language === 'hi' ? 'लॉगिन' : 'Sign In'}</span>
                </button>
              )
            )}
          </div>
        </div>
      </div>

      {/* Tablet & Mobile Sub-Navigation Bar */}
      <div className="lg:hidden border-t border-stone-200 dark:border-stone-800 bg-stone-50/95 dark:bg-stone-900/95 px-3 py-2 overflow-x-auto scrollbar-none">
        <div className="flex items-center gap-1.5 min-w-max mx-auto justify-start sm:justify-center">
          {navItems.map((item, idx) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-mobile-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? item.highlight
                      ? 'bg-amber-100 dark:bg-amber-950 text-amber-950 dark:text-amber-200 shadow-xs ring-1 ring-amber-300 dark:ring-amber-700'
                      : 'bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 shadow-xs'
                    : item.highlight
                      ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                      : 'bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-700'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{item.label}</span>
                {item.count !== undefined && (
                  <span className={`text-[9px] px-1.5 py-0.2 rounded-full font-semibold ${
                    isActive
                      ? 'bg-stone-700 dark:bg-stone-300 text-white dark:text-stone-900'
                      : 'bg-stone-200 dark:bg-stone-700 text-stone-600 dark:text-stone-300'
                  }`}>
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
