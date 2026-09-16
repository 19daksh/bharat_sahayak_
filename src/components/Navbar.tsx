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
  Database
} from 'lucide-react';
import { useTranslation, Language } from '../lib/i18n';
import { isSupabaseConfigured } from '../lib/supabase';
import { Profile } from '../types';

interface NavbarProps {
  activeTab: 'discover' | 'verify' | 'prepare' | 'apply' | 'track' | 'assistant';
  setActiveTab: (tab: 'discover' | 'verify' | 'prepare' | 'apply' | 'track' | 'assistant') => void;
  profile: Profile | null;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, profile }) => {
  const { language, setLanguage, t } = useTranslation();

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
    <header className="sticky top-0 z-40 w-full border-b border-stone-200 bg-white/95 backdrop-blur-md">
      {/* Top micro-bar with official disclaimer & language */}
      <div className="bg-stone-900 text-stone-300 text-xs px-4 py-1.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400"></span>
          <p className="line-clamp-1">
            <strong className="text-white font-medium">Bharat Sahayak</strong> — {t.tagline}
          </p>
        </div>

        <div className="flex items-center gap-4 text-[11px]">
          <div className="flex items-center gap-1.5 text-stone-400">
            <Database className="w-3.5 h-3.5 text-emerald-400" />
            <span>{isSupabaseConfigured ? 'Supabase Cloud (PostgreSQL)' : 'Local Engine (Cloud Ready)'}</span>
          </div>

          <div className="h-3 w-px bg-stone-700"></div>

          <button
            id="btn-language-toggle"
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
        <div className="flex items-center justify-between h-16">
          {/* Brand Identity */}
          <div 
            id="brand-logo-container"
            onClick={() => setActiveTab('discover')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 via-amber-500 to-emerald-600 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-lg font-bold tracking-tight text-stone-900 font-serif">
                  {t.appName}
                </span>
                <span className="text-[10px] uppercase font-semibold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Civic-Tech
                </span>
              </div>
              <p className="text-[11px] text-stone-500 hidden sm:block">
                National Welfare Delivery Companion
              </p>
            </div>
          </div>

          {/* Core 5-Stage Journey Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item, idx) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-tab-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                    isActive
                      ? item.highlight 
                        ? 'bg-amber-100 text-amber-950 shadow-xs ring-1 ring-amber-300' 
                        : 'bg-stone-900 text-white shadow-xs'
                      : item.highlight
                        ? 'text-amber-700 hover:bg-amber-50'
                        : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                  }`}
                >
                  <span className="text-[10px] opacity-70 font-mono">0{idx + 1}.</span>
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                  {item.count !== undefined && (
                    <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                      isActive ? 'bg-stone-700 text-white' : 'bg-stone-200 text-stone-700'
                    }`}>
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* User profile quick trigger */}
          <div className="flex items-center gap-2">
            <button
              id="btn-user-profile-header"
              onClick={() => setActiveTab('verify')}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-stone-200 bg-stone-50 hover:bg-stone-100 text-xs text-stone-800 transition-colors cursor-pointer"
            >
              <div className="w-6 h-6 rounded-full bg-stone-200 flex items-center justify-center text-stone-600">
                <User className="w-3.5 h-3.5" />
              </div>
              <div className="text-left hidden lg:block">
                <p className="font-semibold line-clamp-1">{profile?.full_name || 'Citizen'}</p>
                <p className="text-[10px] text-stone-500">{profile?.occupation || 'Registered Profile'}</p>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sub-Navigation Bar */}
      <div className="md:hidden flex items-center justify-between overflow-x-auto px-4 py-2 bg-stone-50 border-t border-stone-200 scrollbar-none gap-2">
        {navItems.map((item, idx) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              id={`nav-mobile-${item.id}`}
              onClick={() => setActiveTab(item.id)}
              className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                isActive
                  ? 'bg-stone-900 text-white'
                  : 'bg-white border border-stone-200 text-stone-700'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
