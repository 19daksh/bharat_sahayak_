import React, { useState } from 'react';
import { 
  FileCheck2, 
  Check, 
  X, 
  Info, 
  ShieldAlert, 
  FileText, 
  ArrowRight,
  Sparkles,
  Search
} from 'lucide-react';
import { UserDocument, Scheme } from '../types';
import { SCHEMES_DATA } from '../data/schemes';
import { toggleDocumentStatus } from '../lib/supabase';
import { useTranslation } from '../lib/i18n';
import { addRecentActivity } from '../lib/activity';

interface DocumentCenterProps {
  userId: string;
  userDocuments: UserDocument[];
  schemes?: Scheme[];
  setUserDocuments: React.Dispatch<React.SetStateAction<UserDocument[]>>;
  onOpenActionPlan: (scheme: Scheme) => void;
  onAskAi: (prompt: string) => void;
}

export const DocumentCenter: React.FC<DocumentCenterProps> = ({
  userId,
  userDocuments,
  schemes = SCHEMES_DATA,
  setUserDocuments,
  onOpenActionPlan,
  onAskAi
}) => {
  const { language, t } = useTranslation();
  const [filterStatus, setFilterStatus] = useState<'all' | 'ready' | 'missing'>('all');
  const [searchFilter, setSearchFilter] = useState('');

  // Collect all unique documents referenced across all schemes
  const allSchemeDocs = React.useMemo(() => {
    const map = new Map<string, {
      name_en: string;
      name_hi: string;
      description_en: string;
      description_hi: string;
      how_to_procure_en?: string;
      how_to_procure_hi?: string;
      schemes: Scheme[];
    }>();

    schemes.forEach(scheme => {
      scheme.documents.forEach(doc => {
        const key = doc.document_name_en.toLowerCase().trim();
        if (!map.has(key)) {
          map.set(key, {
            name_en: doc.document_name_en,
            name_hi: doc.document_name_hi,
            description_en: doc.description_en,
            description_hi: doc.description_hi,
            how_to_procure_en: doc.how_to_procure_en,
            how_to_procure_hi: doc.how_to_procure_hi,
            schemes: [scheme]
          });
        } else {
          map.get(key)!.schemes.push(scheme);
        }
      });
    });

    return Array.from(map.values());
  }, [schemes]);

  const handleToggle = async (docName: string, targetStatus: 'ready' | 'missing') => {
    try {
      const updated = await toggleDocumentStatus(userId, docName, targetStatus);
      setUserDocuments(prev => {
        const idx = prev.findIndex(d => d.document_name.toLowerCase() === docName.toLowerCase());
        if (idx >= 0) {
          const clone = [...prev];
          clone[idx] = updated;
          return clone;
        }
        return [...prev, updated];
      });

      // Track recent activity for dashboard
      if (targetStatus === 'ready') {
        addRecentActivity({
          action_type: 'upload_document',
          title_en: `Uploaded ${docName}`,
          title_hi: `${docName} तैयार किया`,
          description_en: 'Self-certified document readiness for schemes',
          description_hi: 'योजनाओं हेतु दस्तावेज तैयारी स्व-प्रमाणित की',
          link_tab: 'prepare'
        });
      } else {
        addRecentActivity({
          action_type: 'upload_document',
          title_en: `Updated ${docName}`,
          title_hi: `${docName} अपडेट किया`,
          description_en: 'Marked document as pending',
          description_hi: 'दस्तावेज बाकी चिह्नित किया',
          link_tab: 'prepare'
        });
      }
    } catch (err) {
      console.error('Error toggling document:', err);
    }
  };

  // Readiness Metrics
  const readyDocs = userDocuments.filter(d => d.status === 'ready');
  const totalMasterDocs = allSchemeDocs.length;
  const readyCount = readyDocs.length;
  const missingCount = Math.max(0, totalMasterDocs - readyCount);
  const readinessPercent = totalMasterDocs > 0 ? Math.round((readyCount / totalMasterDocs) * 100) : 0;

  // Filtered List
  const displayDocs = allSchemeDocs.filter(doc => {
    const userDoc = userDocuments.find(d => d.document_name.toLowerCase() === doc.name_en.toLowerCase());
    const isReady = userDoc?.status === 'ready';

    if (filterStatus === 'ready' && !isReady) return false;
    if (filterStatus === 'missing' && isReady) return false;

    if (searchFilter.trim()) {
      const q = searchFilter.toLowerCase();
      const matchEn = doc.name_en.toLowerCase().includes(q);
      const matchHi = doc.name_hi.toLowerCase().includes(q);
      const matchDesc = doc.description_en.toLowerCase().includes(q) || doc.description_hi.toLowerCase().includes(q);
      return matchEn || matchHi || matchDesc;
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-colors">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100 tracking-tight">
          {t.documentsTitle}
        </h2>
        <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 max-w-3xl mt-1 leading-relaxed">
          {t.documentsSubtitle}
        </p>
      </div>

      {/* Mandatory Civic Disclaimer Banner */}
      <div className="mb-6 sm:mb-8 p-3.5 sm:p-4 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-3 shadow-2xs">
        <ShieldAlert className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
        <div>
          <strong className="font-semibold">{language === 'en' ? 'Civic Self-Certification Protocol:' : 'नागरिक स्व-प्रमाणन प्रोटोकॉल:'}</strong>
          <p className="mt-0.5 leading-relaxed font-sans">
            {t.documentReadinessDisclaimer}
          </p>
        </div>
      </div>

      {/* Readiness Stats Strip - Responsive 2x2 on mobile, 4 across on desktop */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
        <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl p-3.5 sm:p-4">
          <p className="text-[11px] sm:text-xs text-stone-500 dark:text-stone-400 font-medium">{t.totalRequired}</p>
          <p className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100 mt-1">{totalMasterDocs}</p>
          <p className="text-[10px] sm:text-[11px] text-stone-500 dark:text-stone-400 mt-0.5 truncate">Across 9 national welfare schemes</p>
        </div>

        <div className="bg-white dark:bg-stone-900 border border-emerald-200 dark:border-emerald-800/80 rounded-xl p-3.5 sm:p-4">
          <p className="text-[11px] sm:text-xs text-emerald-700 dark:text-emerald-400 font-medium">{t.readyCount}</p>
          <p className="text-xl sm:text-2xl font-bold text-emerald-700 dark:text-emerald-400 mt-1">{readyCount}</p>
          <p className="text-[10px] sm:text-[11px] text-emerald-600 dark:text-emerald-500 mt-0.5 truncate">Self-certified ready for upload</p>
        </div>

        <div className="bg-white dark:bg-stone-900 border border-amber-200 dark:border-amber-800/80 rounded-xl p-3.5 sm:p-4">
          <p className="text-[11px] sm:text-xs text-amber-700 dark:text-amber-400 font-medium">{t.missingCount}</p>
          <p className="text-xl sm:text-2xl font-bold text-amber-700 dark:text-amber-400 mt-1">{missingCount}</p>
          <p className="text-[10px] sm:text-[11px] text-amber-600 dark:text-amber-500 mt-0.5 truncate">Need procurement or updates</p>
        </div>

        <div className="bg-stone-900 dark:bg-stone-800 text-white rounded-xl p-3.5 sm:p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span>Readiness Score</span>
            <span>{readinessPercent}%</span>
          </div>
          <div className="w-full h-2 bg-stone-700 dark:bg-stone-700 rounded-full overflow-hidden my-2">
            <div 
              className="h-full bg-emerald-400 rounded-full transition-all duration-300"
              style={{ width: `${readinessPercent}%` }}
            ></div>
          </div>
          <p className="text-[10px] text-stone-400 truncate">Higher readiness speeds up CSC visits</p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-1 bg-stone-100 dark:bg-stone-800 p-1 rounded-lg w-full sm:w-auto">
          <button
            id="btn-filter-all-docs"
            onClick={() => setFilterStatus('all')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
              filterStatus === 'all' 
                ? 'bg-white dark:bg-stone-700 text-stone-900 dark:text-stone-100 shadow-xs' 
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
            }`}
          >
            {language === 'en' ? 'All' : 'सभी'} ({allSchemeDocs.length})
          </button>
          <button
            id="btn-filter-ready-docs"
            onClick={() => setFilterStatus('ready')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
              filterStatus === 'ready' 
                ? 'bg-white dark:bg-stone-700 text-emerald-800 dark:text-emerald-300 shadow-xs' 
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
            }`}
          >
            ✓ {t.documentReady} ({readyCount})
          </button>
          <button
            id="btn-filter-missing-docs"
            onClick={() => setFilterStatus('missing')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
              filterStatus === 'missing' 
                ? 'bg-white dark:bg-stone-700 text-amber-800 dark:text-amber-300 shadow-xs' 
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
            }`}
          >
            ! {t.documentMissing} ({missingCount})
          </button>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            id="input-search-docs"
            type="text"
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            placeholder={language === 'en' ? 'Search documents...' : 'दस्तावेज खोजें...'}
            className="w-full pl-8 pr-3 py-1.5 bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>
      </div>

      {/* Document Items List */}
      <div className="space-y-4">
        {displayDocs.map((doc, idx) => {
          const userDoc = userDocuments.find(d => d.document_name.toLowerCase() === doc.name_en.toLowerCase());
          const isReady = userDoc?.status === 'ready';

          return (
            <div
              key={idx}
              id={`doc-card-${idx}`}
              className={`border rounded-xl p-5 transition-all ${
                isReady 
                  ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50/20 dark:bg-emerald-950/20' 
                  : 'bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-800'
              }`}
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                {/* Info Left */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                    <FileText className={`w-4 h-4 shrink-0 ${isReady ? 'text-emerald-600 dark:text-emerald-400' : 'text-stone-400'}`} />
                    <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100 tracking-tight">
                      {language === 'en' ? doc.name_en : doc.name_hi}
                    </h3>
                    <span className={`text-[10px] font-semibold px-2 py-0.2 rounded-full uppercase shrink-0 ${
                      isReady 
                        ? 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300' 
                        : 'bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300'
                    }`}>
                      {isReady ? t.documentReady : t.documentMissing}
                    </span>
                  </div>

                  <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                    {language === 'en' ? doc.description_en : doc.description_hi}
                  </p>

                  {/* Procurement guidance */}
                  {(doc.how_to_procure_en || doc.how_to_procure_hi) && (
                    <div className="mt-2 text-[11px] text-stone-600 dark:text-stone-300 flex items-start gap-1.5 bg-stone-50 dark:bg-stone-800/80 p-2 rounded-lg border border-stone-100 dark:border-stone-700">
                      <Info className="w-3.5 h-3.5 text-stone-400 shrink-0 mt-0.5" />
                      <span>
                        <strong>{t.howToProcure}:</strong>{' '}
                        {language === 'en' ? doc.how_to_procure_en : doc.how_to_procure_hi}
                      </span>
                    </div>
                  )}

                  {/* Applicable schemes list */}
                  <div className="mt-3 flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] text-stone-400 font-medium">
                      {language === 'en' ? 'Required by:' : 'आवश्यकता:'}
                    </span>
                    {doc.schemes.map(s => (
                      <button
                        key={s.id}
                        onClick={() => onOpenActionPlan(s)}
                        className="text-[10px] font-semibold px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-300 transition-colors cursor-pointer"
                      >
                        {s.code}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Status Toggle Actions Right */}
                <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0">
                  <div className="flex items-center gap-2">
                    <button
                      id={`btn-mark-ready-${idx}`}
                      onClick={() => handleToggle(doc.name_en, 'ready')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        isReady
                          ? 'bg-emerald-600 dark:bg-emerald-500 text-white shadow-xs'
                          : 'border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 hover:text-emerald-800 dark:hover:text-emerald-300'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>{t.markAsReady}</span>
                    </button>

                    <button
                      id={`btn-mark-missing-${idx}`}
                      onClick={() => handleToggle(doc.name_en, 'missing')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        !isReady
                          ? 'bg-amber-600 dark:bg-amber-500 text-white shadow-xs'
                          : 'border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-amber-50 dark:hover:bg-amber-950/30 hover:text-amber-800 dark:hover:text-amber-300'
                      }`}
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>{t.markAsMissing}</span>
                    </button>
                  </div>

                  <button
                    onClick={() => onAskAi(`How do I procure and format ${doc.name_en} for government schemes?`)}
                    className="inline-flex items-center gap-1 text-[11px] text-amber-800 dark:text-amber-400 hover:underline font-medium cursor-pointer"
                  >
                    <Sparkles className="w-3 h-3 text-amber-600 dark:text-amber-400" />
                    <span>{language === 'en' ? 'Get AI Procurement Help' : 'एआई से सहायता लें'}</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
