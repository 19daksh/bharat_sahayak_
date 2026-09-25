import React, { useState, useEffect } from 'react';
import { 
  History, 
  Eye, 
  FileCheck, 
  UserCheck, 
  ArrowUpRight, 
  FileText, 
  Sparkles,
  ArrowRight,
  Clock,
  RotateCcw
} from 'lucide-react';
import { RecentActivity, ActivityActionType } from '../types';
import { 
  getRecentActivities, 
  ACTIVITY_EVENT_NAME, 
  formatRelativeTime,
  resetToDefaultActivities 
} from '../lib/activity';
import { useTranslation } from '../lib/i18n';

interface RecentActivityWidgetProps {
  onNavigateTab?: (tab: 'discover' | 'verify' | 'prepare' | 'apply' | 'track' | 'assistant') => void;
  onOpenSchemeByCode?: (schemeCode: string) => void;
}

export const RecentActivityWidget: React.FC<RecentActivityWidgetProps> = ({
  onNavigateTab,
  onOpenSchemeByCode
}) => {
  const { language } = useTranslation();
  const [activities, setActivities] = useState<RecentActivity[]>(() => getRecentActivities(3));

  // Sync state whenever an activity is logged or updated
  useEffect(() => {
    const handleUpdate = () => {
      setActivities(getRecentActivities(3));
    };

    window.addEventListener(ACTIVITY_EVENT_NAME, handleUpdate);
    window.addEventListener('storage', handleUpdate);

    return () => {
      window.removeEventListener(ACTIVITY_EVENT_NAME, handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  const getActionIcon = (type: ActivityActionType) => {
    switch (type) {
      case 'view_scheme':
        return <Eye className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />;
      case 'upload_document':
        return <FileCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />;
      case 'update_profile':
        return <UserCheck className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />;
      case 'action_plan':
        return <ArrowUpRight className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />;
      case 'application':
        return <FileText className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />;
      case 'ask_ai':
        return <Sparkles className="w-3.5 h-3.5 text-amber-500" />;
      default:
        return <Clock className="w-3.5 h-3.5 text-stone-500" />;
    }
  };

  const getBadgeStyle = (type: ActivityActionType) => {
    switch (type) {
      case 'view_scheme':
        return 'bg-blue-50 dark:bg-blue-950/50 border-blue-200 dark:border-blue-900 text-blue-800 dark:text-blue-300';
      case 'upload_document':
        return 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-300';
      case 'update_profile':
        return 'bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-900 text-amber-800 dark:text-amber-300';
      case 'action_plan':
        return 'bg-purple-50 dark:bg-purple-950/50 border-purple-200 dark:border-purple-900 text-purple-800 dark:text-purple-300';
      case 'application':
        return 'bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-900 text-rose-800 dark:text-rose-300';
      case 'ask_ai':
        return 'bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-900 text-amber-800 dark:text-amber-300';
      default:
        return 'bg-stone-50 dark:bg-stone-800 border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300';
    }
  };

  const handleClickItem = (item: RecentActivity) => {
    if (item.scheme_code && onOpenSchemeByCode) {
      onOpenSchemeByCode(item.scheme_code);
      return;
    }
    if (item.link_tab && onNavigateTab) {
      onNavigateTab(item.link_tab);
    }
  };

  const handleReset = (e: React.MouseEvent) => {
    e.stopPropagation();
    resetToDefaultActivities();
  };

  const lastThree = activities.slice(0, 3);

  return (
    <div 
      id="widget-recent-activity" 
      className="bg-white dark:bg-stone-900/90 border border-stone-200 dark:border-stone-800 rounded-xl p-4 mb-6 shadow-xs transition-colors"
    >
      {/* Widget Header */}
      <div className="flex items-center justify-between gap-3 mb-3.5 pb-2.5 border-b border-stone-100 dark:border-stone-800/80">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-md bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300">
            <History className="w-3.5 h-3.5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-900 dark:text-stone-100">
                {language === 'en' ? 'Recent Activity' : 'हाल की गतिविधियां'}
              </h3>
              <span className="text-[10px] font-medium text-stone-500 dark:text-stone-400 bg-stone-100 dark:bg-stone-800/80 px-2 py-0.5 rounded-full border border-stone-200 dark:border-stone-700/60">
                {language === 'en' ? 'Last 3 actions' : 'अंतिम 3 कार्य'}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="btn-reset-recent-activity"
            onClick={handleReset}
            title={language === 'en' ? 'Reset sample activities' : 'नमूना गतिविधियां रीसेट करें'}
            className="text-[11px] text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 inline-flex items-center gap-1 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span className="hidden sm:inline">{language === 'en' ? 'Reset' : 'रीसेट'}</span>
          </button>
        </div>
      </div>

      {/* Last 3 Actions List / Grid */}
      {lastThree.length === 0 ? (
        <div className="py-4 text-center text-xs text-stone-500 dark:text-stone-400">
          {language === 'en' 
            ? 'No recent actions recorded. Explore schemes or self-certify documents to build activity history.' 
            : 'कोई हाल की गतिविधि दर्ज नहीं है। योजनाएं देखें या दस्तावेज तैयार करें।'}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {lastThree.map((item, index) => {
            const title = language === 'en' ? item.title_en : item.title_hi;
            const description = language === 'en' ? item.description_en : item.description_hi;
            const timeAgo = formatRelativeTime(item.timestamp, language);

            return (
              <div
                key={item.id || `act-${index}`}
                id={`recent-activity-item-${index}`}
                onClick={() => handleClickItem(item)}
                className="group relative flex flex-col justify-between p-3 rounded-lg border border-stone-100 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-950/40 hover:bg-stone-50 dark:hover:bg-stone-800/60 hover:border-amber-300 dark:hover:border-amber-700/60 transition-all cursor-pointer h-full min-h-[96px]"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleClickItem(item);
                  }
                }}
              >
                <div className="min-w-0">
                  {/* Top row: Icon + Type badge + Time */}
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-1.5 shrink-0">
                      <div className={`p-1 rounded border ${getBadgeStyle(item.action_type)}`}>
                        {getActionIcon(item.action_type)}
                      </div>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                        #{index + 1}
                      </span>
                    </div>
                    <span className="text-[10px] font-medium text-stone-400 dark:text-stone-500 whitespace-nowrap shrink-0">
                      {timeAgo}
                    </span>
                  </div>

                  {/* Title */}
                  <h4 className="text-xs font-semibold text-stone-900 dark:text-stone-100 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors line-clamp-1">
                    {title}
                  </h4>

                  {/* Optional short description */}
                  {description && (
                    <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-1 line-clamp-1 leading-relaxed">
                      {description}
                    </p>
                  )}
                </div>

                {/* Bottom interactive link hint */}
                <div className="mt-2.5 pt-2 border-t border-stone-200/60 dark:border-stone-800/80 flex items-center justify-between text-[10px] text-stone-400 group-hover:text-amber-600 dark:group-hover:text-amber-400 font-medium">
                  <span>
                    {language === 'en' ? 'Resume context' : 'विवरण पर जाएं'}
                  </span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
