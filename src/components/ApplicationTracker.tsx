import React, { useState } from 'react';
import { 
  Plus, 
  Trash2, 
  ExternalLink, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  FileText, 
  Edit3, 
  Save, 
  X,
  ShieldCheck,
  Calendar,
  Layers
} from 'lucide-react';
import { Application, ApplicationStatus, Scheme } from '../types';
import { SCHEMES_DATA } from '../data/schemes';
import { createApplication, updateApplication, deleteApplication } from '../lib/supabase';
import { useTranslation } from '../lib/i18n';
import { addRecentActivity } from '../lib/activity';

interface ApplicationTrackerProps {
  userId: string;
  applications: Application[];
  setApplications: React.Dispatch<React.SetStateAction<Application[]>>;
  onOpenActionPlan: (scheme: Scheme) => void;
}

export const ApplicationTracker: React.FC<ApplicationTrackerProps> = ({
  userId,
  applications,
  setApplications,
  onOpenActionPlan
}) => {
  const { language, t } = useTranslation();
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingAppId, setEditingAppId] = useState<string | null>(null);
  const [appToDelete, setAppToDelete] = useState<Application | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Form states for new application
  const [newSchemeId, setNewSchemeId] = useState(SCHEMES_DATA[0].id);
  const [newRefNumber, setNewRefNumber] = useState('');
  const [newAppliedDate, setNewAppliedDate] = useState(new Date().toISOString().split('T')[0]);
  const [newStatus, setNewStatus] = useState<ApplicationStatus>('submitted');
  const [newPortalUrl, setNewPortalUrl] = useState(SCHEMES_DATA[0].official_portal_url);
  const [newNotes, setNewNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Edit states
  const [editStatus, setEditStatus] = useState<ApplicationStatus>('submitted');
  const [editNotes, setEditNotes] = useState('');

  // When scheme selection changes in new app modal, auto-populate official portal url
  const handleSchemeSelect = (schemeId: string) => {
    setNewSchemeId(schemeId);
    const matched = SCHEMES_DATA.find(s => s.id === schemeId);
    if (matched) {
      setNewPortalUrl(matched.official_portal_url);
    }
  };

  const handleCreateApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRefNumber.trim()) return;
    setIsSubmitting(true);
    try {
      const created = await createApplication(
        userId,
        newSchemeId,
        newRefNumber.trim(),
        newPortalUrl,
        newNotes.trim()
      );
      setApplications(prev => [created, ...prev]);

      // Track recent activity for dashboard
      const targetScheme = SCHEMES_DATA.find(s => s.id === newSchemeId);
      const schemeLabel = targetScheme ? targetScheme.code : 'Scheme';
      addRecentActivity({
        action_type: 'application',
        title_en: `Recorded ${schemeLabel} Application`,
        title_hi: `${schemeLabel} आवेदन दर्ज किया`,
        description_en: `Ref: ${newRefNumber.trim()}`,
        description_hi: `पावती सं: ${newRefNumber.trim()}`,
        link_tab: 'track',
        scheme_id: newSchemeId
      });

      setShowAddModal(false);
      setNewRefNumber('');
      setNewNotes('');
    } catch (err) {
      console.error('Error creating application:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStartEdit = (app: Application) => {
    setEditingAppId(app.id);
    setEditStatus(app.status);
    setEditNotes(app.notes || '');
  };

  const handleSaveEdit = async (appId: string) => {
    try {
      const updated = await updateApplication(userId, appId, {
        status: editStatus,
        notes: editNotes
      });
      setApplications(prev => prev.map(a => a.id === appId ? updated : a));
      setEditingAppId(null);
    } catch (err) {
      console.error('Error updating application:', err);
    }
  };

  const handleConfirmDelete = async () => {
    if (!appToDelete) return;
    setIsDeleting(true);
    try {
      await deleteApplication(userId, appToDelete.id);
      setApplications(prev => prev.filter(a => a.id !== appToDelete.id));
      setAppToDelete(null);
    } catch (err) {
      console.error('Error deleting application:', err);
    } finally {
      setIsDeleting(false);
    }
  };

  const statusColors: Record<ApplicationStatus, string> = {
    draft: 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border-stone-200 dark:border-stone-700',
    submitted: 'bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 border-blue-200 dark:border-blue-800',
    under_review: 'bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800',
    approved: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
    rejected: 'bg-rose-50 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300 border-rose-200 dark:border-rose-800',
    disbursed: 'bg-purple-50 dark:bg-purple-950/60 text-purple-800 dark:text-purple-300 border-purple-200 dark:border-purple-800'
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-colors">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100 tracking-tight">
            {t.applicationsTitle}
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 max-w-2xl mt-1 leading-relaxed">
            {t.applicationsSubtitle}
          </p>
        </div>

        <button
          id="btn-open-add-application"
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-stone-900 hover:bg-stone-800 dark:bg-stone-100 dark:hover:bg-white text-white dark:text-stone-900 text-xs font-semibold shadow-xs transition-colors cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{t.addApplication}</span>
        </button>
      </div>

      {/* Safety Notice */}
      <div className="mb-6 p-3 rounded-lg bg-stone-50 dark:bg-stone-800/80 border border-stone-200 dark:border-stone-700 text-xs text-stone-600 dark:text-stone-300 flex items-center gap-2">
        <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
        <span>
          <strong>Citizen Record Guarantee:</strong> Application statuses are directly recorded and updated by you. The AI and platform never fabricate government server progress.
        </span>
      </div>

      {/* Applications List */}
      {applications.length === 0 ? (
        <div className="bg-white dark:bg-stone-900 border border-dashed border-stone-300 dark:border-stone-700 rounded-2xl p-12 text-center">
          <Layers className="w-10 h-10 text-stone-400 mx-auto mb-3" />
          <p className="text-sm font-semibold text-stone-800 dark:text-stone-200">
            {t.noApplicationsYet}
          </p>
          <button
            onClick={() => setShowAddModal(true)}
            className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 text-xs font-semibold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{t.addApplication}</span>
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {applications.map((app) => {
            const scheme = SCHEMES_DATA.find(s => s.id === app.scheme_id);
            const isEditing = editingAppId === app.id;

            return (
              <div
                key={app.id}
                id={`app-card-${app.id}`}
                className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl p-5 shadow-2xs hover:shadow-xs transition-all"
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  {/* Left Details */}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2.5 mb-2">
                      <span className="text-xs font-bold font-mono px-2.5 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200 border border-stone-200 dark:border-stone-700">
                        {app.reference_number}
                      </span>

                      {/* Status Pill */}
                      {isEditing ? (
                        <select
                          value={editStatus}
                          onChange={(e) => setEditStatus(e.target.value as ApplicationStatus)}
                          className="text-xs font-semibold px-2 py-0.5 rounded border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100"
                        >
                          <option value="draft">Draft</option>
                          <option value="submitted">Submitted</option>
                          <option value="under_review">Under Review</option>
                          <option value="approved">Approved</option>
                          <option value="rejected">Rejected</option>
                          <option value="disbursed">Disbursed</option>
                        </select>
                      ) : (
                        <span className={`text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${statusColors[app.status]}`}>
                          {app.status.replace('_', ' ')}
                        </span>
                      )}

                      <span className="text-xs text-stone-500 dark:text-stone-400 flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-stone-400" />
                        <span>{language === 'en' ? 'Applied on:' : 'आवेदन तिथि:'} {app.applied_date}</span>
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-stone-900 dark:text-stone-100 tracking-tight">
                      {scheme ? (language === 'en' ? scheme.name_en : scheme.name_hi) : app.scheme_id}
                    </h3>
                    <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                      {scheme?.ministry_en}
                    </p>

                    {/* Notes */}
                    {isEditing ? (
                      <div className="mt-3">
                        <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                          {t.notes}:
                        </label>
                        <textarea
                          value={editNotes}
                          onChange={(e) => setEditNotes(e.target.value)}
                          rows={2}
                          className="w-full p-2 text-xs border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-stone-900 dark:focus:ring-amber-500"
                        />
                      </div>
                    ) : (
                      app.notes && (
                        <p className="mt-3 text-xs text-stone-600 dark:text-stone-300 bg-stone-50 dark:bg-stone-800/80 p-2.5 rounded-lg border border-stone-100 dark:border-stone-700">
                          <strong>{t.notes}:</strong> {app.notes}
                        </p>
                      )
                    )}

                    {/* Portal link */}
                    {app.portal_url && (
                      <div className="mt-3">
                        <a
                          href={app.portal_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs text-stone-700 dark:text-amber-400 hover:text-stone-900 dark:hover:text-amber-300 font-medium"
                        >
                          <span>{language === 'en' ? 'Open Official Submission Portal' : 'आधिकारिक पोर्टल खोलें'}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Actions Right */}
                  <div className="flex items-center gap-2 shrink-0">
                    {isEditing ? (
                      <>
                        <button
                          onClick={() => handleSaveEdit(app.id)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold cursor-pointer"
                        >
                          <Save className="w-3.5 h-3.5" />
                          <span>{t.save}</span>
                        </button>
                        <button
                          onClick={() => setEditingAppId(null)}
                          className="p-1.5 rounded-lg border border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </>
                    ) : (
                      <>
                        {scheme && (
                          <button
                            onClick={() => onOpenActionPlan(scheme)}
                            className="px-3 py-1.5 rounded-lg bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 text-xs font-semibold cursor-pointer transition-colors"
                          >
                            {language === 'en' ? 'View Action Plan' : 'कार्य योजना देखें'}
                          </button>
                        )}

                        <button
                          onClick={() => handleStartEdit(app)}
                          className="p-2 rounded-lg border border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800 cursor-pointer"
                          title="Edit application details"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>

                        <button
                          id={`btn-delete-app-${app.id}`}
                          onClick={() => setAppToDelete(app)}
                          className="p-2 rounded-lg border border-rose-200 dark:border-rose-800/80 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer"
                          title="Delete application record"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add Application Modal Dialog */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 dark:bg-black/70 backdrop-blur-xs">
          <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl max-w-lg w-full p-6 shadow-xl relative animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-stone-100 dark:border-stone-800 mb-4">
              <h3 className="text-base font-bold text-stone-900 dark:text-stone-100 tracking-tight">
                {t.addApplication}
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateApplication} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  Government Scheme
                </label>
                <select
                  value={newSchemeId}
                  onChange={(e) => handleSchemeSelect(e.target.value)}
                  className="w-full px-3 py-2 border border-stone-200 dark:border-stone-700 rounded-lg text-xs text-stone-900 dark:text-stone-100 bg-white dark:bg-stone-800"
                >
                  {SCHEMES_DATA.map(s => (
                    <option key={s.id} value={s.id}>
                      {s.code} - {language === 'en' ? s.name_en : s.name_hi}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  {t.referenceNumber} *
                </label>
                <input
                  type="text"
                  value={newRefNumber}
                  onChange={(e) => setNewRefNumber(e.target.value)}
                  placeholder="e.g. PMK-UP-2026-88194 or NSP/2026/00192"
                  className="w-full px-3 py-2 border border-stone-200 dark:border-stone-700 rounded-lg text-xs text-stone-900 dark:text-stone-100 bg-white dark:bg-stone-800 placeholder-stone-400 dark:placeholder-stone-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    {t.appliedDate}
                  </label>
                  <input
                    type="date"
                    value={newAppliedDate}
                    onChange={(e) => setNewAppliedDate(e.target.value)}
                    className="w-full px-3 py-2 border border-stone-200 dark:border-stone-700 rounded-lg text-xs text-stone-900 dark:text-stone-100 bg-white dark:bg-stone-800"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    Initial Status
                  </label>
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value as ApplicationStatus)}
                    className="w-full px-3 py-2 border border-stone-200 dark:border-stone-700 rounded-lg text-xs text-stone-900 dark:text-stone-100 bg-white dark:bg-stone-800"
                  >
                    <option value="draft">{t.statusDraft}</option>
                    <option value="submitted">{t.statusSubmitted}</option>
                    <option value="under_review">{t.statusUnderReview}</option>
                    <option value="approved">{t.statusApproved}</option>
                    <option value="rejected">{t.statusRejected}</option>
                    <option value="disbursed">{t.statusDisbursed}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  {t.officialPortal}
                </label>
                <input
                  type="url"
                  value={newPortalUrl}
                  onChange={(e) => setNewPortalUrl(e.target.value)}
                  className="w-full px-3 py-2 border border-stone-200 dark:border-stone-700 rounded-lg text-xs text-stone-900 dark:text-stone-100 bg-white dark:bg-stone-800 font-mono"
                />
              </div>

              <div>
                <label className="block font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  {t.notes}
                </label>
                <textarea
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  placeholder="Record CSC visit date, submission counter, or next follow-up notes..."
                  rows={2}
                  className="w-full px-3 py-2 border border-stone-200 dark:border-stone-700 rounded-lg text-xs text-stone-900 dark:text-stone-100 bg-white dark:bg-stone-800 placeholder-stone-400 dark:placeholder-stone-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-stone-100 dark:border-stone-800">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-3 py-2 rounded-lg text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-4 py-2 rounded-lg bg-stone-900 hover:bg-stone-800 dark:bg-stone-100 dark:hover:bg-white text-white dark:text-stone-900 font-semibold cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? t.loading : (language === 'en' ? 'Record Application' : 'आवेदन दर्ज करें')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Application Confirmation Modal */}
      {appToDelete && (
        <div 
          id="modal-confirm-delete"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 dark:bg-black/70 backdrop-blur-xs"
        >
          <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl max-w-md w-full p-6 shadow-xl relative animate-in fade-in zoom-in duration-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 flex items-center justify-center text-rose-600 dark:text-rose-400 shrink-0">
                <Trash2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-stone-900 dark:text-stone-100">
                  {language === 'en' ? 'Delete Application Record?' : 'आवेदन रिकॉर्ड हटाएं?'}
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 font-mono">
                  {appToDelete.reference_number}
                </p>
              </div>
            </div>

            <p className="text-xs text-stone-600 dark:text-stone-300 mb-6 leading-relaxed">
              {t.confirmDeleteApp}
            </p>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                id="btn-cancel-delete"
                onClick={() => setAppToDelete(null)}
                disabled={isDeleting}
                className="px-4 py-2 rounded-lg border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 text-xs font-semibold cursor-pointer disabled:opacity-50"
              >
                {t.cancel}
              </button>
              <button
                type="button"
                id="btn-confirm-delete"
                onClick={handleConfirmDelete}
                disabled={isDeleting}
                className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold shadow-xs cursor-pointer disabled:opacity-50"
              >
                {isDeleting 
                  ? t.loading 
                  : (language === 'en' ? 'Yes, Delete Record' : 'हाँ, रिकॉर्ड हटाएं')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
