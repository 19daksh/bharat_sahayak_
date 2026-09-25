import { RecentActivity, ActivityActionType } from '../types';

const ACTIVITY_STORAGE_KEY = 'bharat_sahayak_recent_activities';
export const ACTIVITY_EVENT_NAME = 'bharat_sahayak_activity_update';

export const INITIAL_DEFAULT_ACTIVITIES: RecentActivity[] = [
  {
    id: 'act-init-1',
    action_type: 'view_scheme',
    title_en: 'Viewed PM-KISAN',
    title_hi: 'पीएम-किसान योजना देखी',
    description_en: 'Explored eligibility and guidelines for ₹6,000/yr farmer direct benefit transfer',
    description_hi: '₹6,000/वर्ष किसान प्रत्यक्ष लाभ अंतरण के लिए पात्रता व दिशानिर्देश देखे',
    timestamp: new Date(Date.now() - 1000 * 60 * 4).toISOString(), // 4 mins ago
    link_tab: 'apply',
    scheme_code: 'PM-KISAN'
  },
  {
    id: 'act-init-2',
    action_type: 'upload_document',
    title_en: 'Uploaded Aadhaar card',
    title_hi: 'आधार कार्ड तैयार चिह्नित किया',
    description_en: 'Self-certified readiness of primary biometric identity card',
    description_hi: 'प्राथमिक बायोमेट्रिक पहचान पत्र की तैयारी स्व-प्रमाणित की',
    timestamp: new Date(Date.now() - 1000 * 60 * 22).toISOString(), // 22 mins ago
    link_tab: 'prepare'
  },
  {
    id: 'act-init-3',
    action_type: 'update_profile',
    title_en: 'Verified Eligibility',
    title_hi: 'पात्रता का सत्यापन किया',
    description_en: 'Validated profile parameters against 9 national welfare schemes',
    description_hi: '9 राष्ट्रीय कल्याणकारी योजनाओं के विरुद्ध प्रोफ़ाइल विवरण सत्यापित किए',
    timestamp: new Date(Date.now() - 1000 * 60 * 55).toISOString(), // 55 mins ago
    link_tab: 'verify'
  }
];

export function getRecentActivities(limit: number = 3): RecentActivity[] {
  try {
    const raw = localStorage.getItem(ACTIVITY_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(ACTIVITY_STORAGE_KEY, JSON.stringify(INITIAL_DEFAULT_ACTIVITIES));
      return INITIAL_DEFAULT_ACTIVITIES.slice(0, limit);
    }
    const parsed: RecentActivity[] = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(ACTIVITY_STORAGE_KEY, JSON.stringify(INITIAL_DEFAULT_ACTIVITIES));
      return INITIAL_DEFAULT_ACTIVITIES.slice(0, limit);
    }
    return parsed.slice(0, limit);
  } catch (e) {
    console.error('Error reading recent activities:', e);
    return INITIAL_DEFAULT_ACTIVITIES.slice(0, limit);
  }
}

export function addRecentActivity(
  activity: Omit<RecentActivity, 'id' | 'timestamp'> & { timestamp?: string }
): RecentActivity {
  try {
    const existing = getRecentActivities(20);
    
    // Avoid immediate duplicate back-to-back actions of the exact same title
    const isDuplicate = existing.length > 0 && 
      existing[0].title_en.toLowerCase() === activity.title_en.toLowerCase() &&
      (Date.now() - new Date(existing[0].timestamp).getTime() < 10000); // within 10s

    if (isDuplicate) {
      return existing[0];
    }

    const newActivity: RecentActivity = {
      ...activity,
      id: `act-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      timestamp: activity.timestamp || new Date().toISOString()
    };

    const updated = [newActivity, ...existing.filter(item => item.id !== newActivity.id)].slice(0, 20);
    localStorage.setItem(ACTIVITY_STORAGE_KEY, JSON.stringify(updated));

    // Notify listeners across components
    window.dispatchEvent(new CustomEvent(ACTIVITY_EVENT_NAME, { detail: newActivity }));

    return newActivity;
  } catch (e) {
    console.error('Error adding recent activity:', e);
    return {
      ...activity,
      id: `act-${Date.now()}`,
      timestamp: new Date().toISOString()
    };
  }
}

export function clearRecentActivities(): void {
  try {
    localStorage.setItem(ACTIVITY_STORAGE_KEY, JSON.stringify([]));
    window.dispatchEvent(new CustomEvent(ACTIVITY_EVENT_NAME, { detail: null }));
  } catch (e) {
    console.error('Error clearing recent activities:', e);
  }
}

export function resetToDefaultActivities(): void {
  try {
    localStorage.setItem(ACTIVITY_STORAGE_KEY, JSON.stringify(INITIAL_DEFAULT_ACTIVITIES));
    window.dispatchEvent(new CustomEvent(ACTIVITY_EVENT_NAME, { detail: INITIAL_DEFAULT_ACTIVITIES }));
  } catch (e) {
    console.error('Error resetting recent activities:', e);
  }
}

export function formatRelativeTime(timestamp: string, language: 'en' | 'hi'): string {
  try {
    const diffMs = Date.now() - new Date(timestamp).getTime();
    const diffSec = Math.floor(diffMs / 1000);
    const diffMin = Math.floor(diffSec / 60);
    const diffHr = Math.floor(diffMin / 60);
    const diffDays = Math.floor(diffHr / 24);

    if (language === 'hi') {
      if (diffSec < 45) return 'अभी-अभी';
      if (diffMin < 60) return `${Math.max(1, diffMin)} मिनट पहले`;
      if (diffHr < 24) return `${diffHr} घंटे पहले`;
      if (diffDays === 1) return 'कल';
      return `${diffDays} दिन पहले`;
    } else {
      if (diffSec < 45) return 'Just now';
      if (diffMin < 60) return `${Math.max(1, diffMin)}m ago`;
      if (diffHr < 24) return `${diffHr}h ago`;
      if (diffDays === 1) return 'Yesterday';
      return `${diffDays}d ago`;
    }
  } catch {
    return language === 'hi' ? 'हाल ही में' : 'Recently';
  }
}
