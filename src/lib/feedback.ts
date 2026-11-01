import { getAuthToken } from './supabase';

export interface SchemeInaccuracyReport {
  id: string;
  scheme_id: string;
  scheme_code: string;
  issue_type: 'outdated_rules' | 'broken_link' | 'incorrect_benefit' | 'missing_document' | 'other';
  details: string;
  reporter_email?: string;
  user_id?: string;
  created_at: string;
  status: 'pending_review' | 'verified_and_updated' | 'closed';
  admin_response?: string;
}

const STORAGE_KEY = 'bharat_sahayak_inaccuracy_reports';
const inMemoryReports: SchemeInaccuracyReport[] = [];

/**
 * Synchronous client-side storage fallback & test helper
 */
export function submitSchemeReport(
  report: Omit<SchemeInaccuracyReport, 'id' | 'created_at' | 'status'>
): SchemeInaccuracyReport {
  const newReport: SchemeInaccuracyReport = {
    ...report,
    id: `rep-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    created_at: new Date().toISOString(),
    status: 'pending_review'
  };

  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const existing: SchemeInaccuracyReport[] = raw ? JSON.parse(raw) : [];
      existing.unshift(newReport);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
    } catch (e) {
      console.error('Failed to store scheme inaccuracy report in localStorage:', e);
    }
  } else {
    inMemoryReports.unshift(newReport);
  }

  // Fire-and-forget sync to backend API if in browser with bearer token
  if (typeof window !== 'undefined' && window.fetch) {
    getAuthToken().then(token => {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (token) headers['Authorization'] = `Bearer ${token}`;
      fetch('/api/reports', {
        method: 'POST',
        headers,
        body: JSON.stringify(newReport)
      }).catch(err => {
        console.warn('Background sync of report to /api/reports failed:', err);
      });
    }).catch(() => {});
  }

  return newReport;
}

/**
 * Asynchronous submission directly targeting persistent server endpoint with verified Bearer token
 */
export async function submitSchemeReportAsync(
  report: Omit<SchemeInaccuracyReport, 'id' | 'created_at' | 'status'>
): Promise<SchemeInaccuracyReport> {
  const clientReport = submitSchemeReport(report);

  if (typeof window !== 'undefined' && window.fetch) {
    try {
      const token = await getAuthToken();
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const response = await fetch('/api/reports', {
        method: 'POST',
        headers,
        body: JSON.stringify(report)
      });
      if (response.ok) {
        const data = await response.json();
        if (data.report) {
          return data.report;
        }
      }
    } catch (e) {
      console.warn('API submission failed, using local copy:', e);
    }
  }

  return clientReport;
}

/**
 * Synchronous local retrieval of reports
 */
export function getSchemeReports(userId?: string): SchemeInaccuracyReport[] {
  let list: SchemeInaccuracyReport[] = [];
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      list = raw ? JSON.parse(raw) : [];
    } catch {
      list = [];
    }
  } else {
    list = [...inMemoryReports];
  }

  if (userId) {
    return list.filter(r => r.user_id === userId);
  }
  return list;
}

/**
 * Fetch citizen's isolated tickets from server API using authenticated Bearer token
 */
export async function fetchUserReportsAsync(
  userId?: string,
  _email?: string
): Promise<SchemeInaccuracyReport[]> {
  if (typeof window !== 'undefined' && window.fetch) {
    try {
      const token = await getAuthToken();
      const headers: Record<string, string> = {};
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const res = await fetch('/api/reports', { headers });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.reports)) {
          return data.reports;
        }
      }
    } catch (e) {
      console.warn('Failed to fetch user reports from API:', e);
    }
  }

  return getSchemeReports(userId);
}

