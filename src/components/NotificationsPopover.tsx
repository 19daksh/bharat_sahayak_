import React, { useState, useRef, useEffect } from 'react';
import { 
  Bell, 
  Check, 
  CheckCheck, 
  X, 
  Info, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  ArrowRight,
  Inbox,
  ShieldAlert
} from 'lucide-react';
import { NotificationItem } from '../types';
import { useTranslation } from '../lib/i18n';

interface NotificationsPopoverProps {
  notifications: NotificationItem[];
  unreadCount: number;
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
  onNavigateTab: (tab: 'discover' | 'verify' | 'prepare' | 'apply' | 'track' | 'assistant') => void;
  isLoading?: boolean;
}

export const NotificationsPopover: React.FC<NotificationsPopoverProps> = ({
  notifications,
  unreadCount,
  onMarkRead,
  onMarkAllRead,
  onNavigateTab,
  isLoading = false
}) => {
  const { language, t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<'all' | 'unread'>('all');
  const containerRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside on desktop
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Handle ESC key to dismiss
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const displayedNotifications = notifications.filter(n => {
    if (activeFilter === 'unread') return !n.is_read;
    return true;
  });

  const handleNotificationClick = (item: NotificationItem) => {
    if (!item.is_read) {
      onMarkRead(item.id);
    }
    if (item.link) {
      // If link matches known tabs
      const validTabs = ['discover', 'verify', 'prepare', 'apply', 'track', 'assistant'];
      const targetTab = validTabs.find(tab => item.link?.includes(tab));
      if (targetTab) {
        onNavigateTab(targetTab as any);
        setIsOpen(false);
      }
    }
  };

  const getNotificationIcon = (type: NotificationItem['type']) => {
    switch (type) {
      case 'success':
        return <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />;
      case 'reminder':
        return <Clock className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0 mt-0.5" />;
      case 'info':
      default:
        return <Info className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />;
    }
  };

  const formatRelativeTime = (isoString: string) => {
    try {
      const date = new Date(isoString);
      const now = new Date();
      const diffMs = now.getTime() - date.getTime();
      const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
      const diffDays = Math.floor(diffHours / 24);

      if (diffHours < 1) {
        return language === 'hi' ? 'अभी-अभी' : 'Just now';
      }
      if (diffHours < 24) {
        return language === 'hi' ? `${diffHours} घंटे पहले` : `${diffHours}h ago`;
      }
      if (diffDays < 7) {
        return language === 'hi' ? `${diffDays} दिन पहले` : `${diffDays}d ago`;
      }
      return date.toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-IN', {
        month: 'short',
        day: 'numeric'
      });
    } catch {
      return '';
    }
  };

  const isDemoNotification = (item: NotificationItem) => {
    return (
      item.title_en?.startsWith('[Demo]') || 
      item.title_hi?.startsWith('[डेमो]') ||
      item.id?.includes('user-demo') ||
      item.id?.startsWith('notif-')
    );
  };

  return (
    <div className="relative" ref={containerRef}>
      {/* Bell Trigger Button */}
      <button
        id="btn-notifications-bell"
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label={`${t.notificationsTitle}, ${unreadCount} ${t.notificationsUnreadCount}`}
        className="relative flex items-center justify-center w-8 h-8 rounded-lg border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 hover:bg-stone-100 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-200 transition-colors cursor-pointer shrink-0"
        title={t.notificationsTitle}
      >
        <Bell className="w-4 h-4" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-4.5 h-4.5 px-1 rounded-full bg-amber-500 text-stone-950 font-bold text-[10px] ring-2 ring-white dark:ring-stone-900 shadow-xs">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {/* Popover / Drawer Dropdown */}
      {isOpen && (
        <>
          {/* Mobile Backdrop */}
          <div 
            className="fixed inset-0 bg-stone-900/40 backdrop-blur-xs z-40 sm:hidden"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />

          {/* Panel Container: Responsive sheet on mobile, popover on desktop */}
          <div 
            id="notifications-panel"
            className="fixed inset-x-2 top-16 max-h-[85vh] sm:absolute sm:inset-auto sm:right-0 sm:top-full sm:mt-2 sm:w-96 sm:max-h-[520px] bg-white dark:bg-stone-900 rounded-xl shadow-2xl border border-stone-200 dark:border-stone-800 z-50 flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150"
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-950/50 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-md bg-stone-200/70 dark:bg-stone-800 text-stone-800 dark:text-stone-200">
                  <Bell className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-xs font-bold text-stone-900 dark:text-stone-100">
                      {t.notificationsTitle}
                    </h3>
                    {unreadCount > 0 && (
                      <span className="px-1.5 py-0.2 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 text-[10px] font-semibold">
                        {unreadCount} {t.notificationsUnreadCount}
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-stone-500 dark:text-stone-400">
                    {t.notificationsSubtitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {unreadCount > 0 && (
                  <button
                    id="btn-mark-all-read"
                    type="button"
                    onClick={onMarkAllRead}
                    className="flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white hover:bg-stone-200/60 dark:hover:bg-stone-800 rounded transition-colors cursor-pointer"
                    title={t.markAllAsRead}
                  >
                    <CheckCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span className="hidden xs:inline">{t.markAllAsRead}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 hover:bg-stone-200/50 dark:hover:bg-stone-800 transition-colors cursor-pointer"
                  aria-label="Close notifications"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-2 px-4 py-2 border-b border-stone-100 dark:border-stone-800 text-xs bg-white dark:bg-stone-900 shrink-0">
              <button
                type="button"
                onClick={() => setActiveFilter('all')}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  activeFilter === 'all'
                    ? 'bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900'
                    : 'text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
                }`}
              >
                {t.notificationsAll} ({notifications.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveFilter('unread')}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  activeFilter === 'unread'
                    ? 'bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900'
                    : 'text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
                }`}
              >
                {t.notificationsUnread} ({unreadCount})
              </button>
            </div>

            {/* Notification List Body */}
            <div className="flex-1 overflow-y-auto divide-y divide-stone-100 dark:divide-stone-800 overscroll-contain">
              {isLoading ? (
                <div className="p-6 text-center text-xs text-stone-500 animate-pulse">
                  {t.loading}
                </div>
              ) : displayedNotifications.length === 0 ? (
                <div className="p-8 text-center flex flex-col items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-stone-100 dark:bg-stone-800 flex items-center justify-center text-stone-400 mb-3">
                    <Inbox className="w-6 h-6" />
                  </div>
                  <p className="text-xs font-semibold text-stone-800 dark:text-stone-200 mb-1">
                    {t.notificationsEmpty}
                  </p>
                  <p className="text-[11px] text-stone-500 dark:text-stone-400 max-w-xs leading-relaxed">
                    {t.notificationsEmptyDesc}
                  </p>
                </div>
              ) : (
                displayedNotifications.map((item) => {
                  const isUnread = !item.is_read;
                  const title = language === 'hi' && item.title_hi ? item.title_hi : item.title_en;
                  const message = language === 'hi' && item.message_hi ? item.message_hi : item.message_en;
                  const isDemo = isDemoNotification(item);

                  return (
                    <div
                      key={item.id}
                      className={`p-3.5 transition-colors flex items-start gap-3 group relative cursor-pointer ${
                        isUnread
                          ? 'bg-amber-50/40 dark:bg-amber-950/15 hover:bg-amber-50/80 dark:hover:bg-amber-950/25'
                          : 'hover:bg-stone-50 dark:hover:bg-stone-800/50'
                      }`}
                      onClick={() => handleNotificationClick(item)}
                    >
                      {/* Unread indicator bar/dot */}
                      {isUnread && (
                        <div className="absolute left-1 top-4 w-1 h-8 rounded-r bg-amber-500" />
                      )}

                      {/* Icon */}
                      <div className="shrink-0 mt-0.5">
                        {getNotificationIcon(item.type)}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <h4 className={`text-xs leading-snug line-clamp-1 ${
                              isUnread ? 'font-bold text-stone-900 dark:text-white' : 'font-medium text-stone-700 dark:text-stone-300'
                            }`}>
                              {title.replace(/^\[Demo\]\s*|^\[डेमो\]\s*/, '')}
                            </h4>
                            {isDemo && (
                              <span className="inline-flex items-center px-1.5 py-0.2 rounded text-[9px] font-semibold bg-stone-200/80 dark:bg-stone-700 text-stone-700 dark:text-stone-300">
                                {t.demoNoticeTag}
                              </span>
                            )}
                          </div>
                          <span className="text-[10px] text-stone-600 dark:text-stone-400 shrink-0 font-mono">
                            {formatRelativeTime(item.created_at)}
                          </span>
                        </div>

                        <p className="text-[11px] text-stone-600 dark:text-stone-400 line-clamp-2 leading-relaxed mb-1.5">
                          {message}
                        </p>

                        <div className="flex items-center justify-between text-[10px] text-stone-500 dark:text-stone-400 pt-0.5">
                          {item.link ? (
                            <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-400 font-semibold group-hover:underline">
                              <span>{language === 'hi' ? 'संबंधित अनुभाग खोलें' : 'Open related step'}</span>
                              <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                            </span>
                          ) : (
                            <span></span>
                          )}

                          {isUnread && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onMarkRead(item.id);
                              }}
                              className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium text-stone-600 dark:text-stone-300 hover:bg-stone-200/70 dark:hover:bg-stone-700 transition-colors cursor-pointer"
                              title={t.markAsRead}
                            >
                              <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                              <span>{t.markAsRead}</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Disclaimer & Transparency Footer */}
            <div className="p-2.5 bg-stone-50 dark:bg-stone-950/80 border-t border-stone-200 dark:border-stone-800 text-[10px] text-stone-500 dark:text-stone-400 flex items-start gap-1.5 shrink-0">
              <ShieldAlert className="w-3.5 h-3.5 text-stone-400 shrink-0 mt-0.5" />
              <p className="leading-tight">
                {t.notificationsDisclaimer}
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
