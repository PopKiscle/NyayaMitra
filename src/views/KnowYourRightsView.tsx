import React, { useState } from 'react';
import { 
  Search, 
  BookOpen, 
  Bookmark, 
  BookmarkCheck, 
  ShieldCheck, 
  ChevronRight, 
  CheckCircle2, 
  AlertCircle, 
  X,
  ExternalLink
} from 'lucide-react';
import { LEGAL_TOPICS } from '../data/legalTopics';
import { LegalTopic, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface KnowYourRightsViewProps {
  language: Language;
  selectedTopicId?: string;
  bookmarkedIds: string[];
  onToggleBookmark: (topicId: string) => void;
  onNavigateToAiWithTopic: (topicTitle: string) => void;
}

export const KnowYourRightsView: React.FC<KnowYourRightsViewProps> = ({
  language,
  selectedTopicId,
  bookmarkedIds,
  onToggleBookmark,
  onNavigateToAiWithTopic
}) => {
  const t = TRANSLATIONS[language].know_rights;

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeModalTopic, setActiveModalTopic] = useState<LegalTopic | null>(
    selectedTopicId ? LEGAL_TOPICS.find(t => t.id === selectedTopicId) || null : null
  );

  const categories = [
    { id: 'all', label: t.all_categories },
    { id: 'tenant', label: t.tenant },
    { id: 'consumer', label: t.consumer },
    { id: 'cybercrime', label: t.cybercrime },
    { id: 'student', label: t.student },
    { id: 'employment', label: t.employment },
    { id: 'women', label: t.women },
    { id: 'fundamental', label: t.fundamental },
    { id: 'family', label: t.family },
  ];

  const filteredTopics = LEGAL_TOPICS.filter((topic) => {
    const matchesCategory = activeCategory === 'all' || topic.category === activeCategory;
    const matchesSearch = 
      topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.shortSummary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.legalProvisions.some(p => p.act.toLowerCase().includes(searchQuery.toLowerCase()) || p.section.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-semibold">
          <BookOpen className="w-3.5 h-3.5 text-teal-600" />
          <span>{t.badge}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
          {t.title}
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          {t.desc}
        </p>
      </div>

      {/* Search & Filter Controls */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-card space-y-4">
        
        {/* Search Bar */}
        <div className="relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.search_placeholder}
            className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white transition-all placeholder-slate-400"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
            >
              Clear
            </button>
          )}
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                activeCategory === cat.id
                  ? 'bg-navy-950 text-white shadow-sm'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

      </div>

      {/* Topics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTopics.map((topic) => {
          const isBookmarked = bookmarkedIds.includes(topic.id);
          return (
            <div
              key={topic.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-subtle hover:shadow-card hover:border-teal-300 transition-all flex flex-col justify-between group"
            >
              <div className="space-y-4">
                
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-teal-50 text-teal-800 border border-teal-200/80 px-2.5 py-1 rounded-md">
                    {topic.badge}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleBookmark(topic.id);
                    }}
                    className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-navy-900 transition-colors"
                  >
                    {isBookmarked ? (
                      <BookmarkCheck className="w-4 h-4 text-teal-600" />
                    ) : (
                      <Bookmark className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <h3 
                  onClick={() => setActiveModalTopic(topic)}
                  className="text-base font-bold text-navy-950 group-hover:text-teal-700 transition-colors cursor-pointer line-clamp-2"
                >
                  {topic.title}
                </h3>

                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                  {topic.shortSummary}
                </p>

                <div className="space-y-1.5 pt-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
                    {t.statutory_grounds}
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {topic.legalProvisions.slice(0, 2).map((p, idx) => (
                      <span key={idx} className="text-[10px] bg-slate-50 text-slate-700 border border-slate-200 px-2 py-0.5 rounded font-mono">
                        {p.section}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

              <div className="pt-5 border-t border-slate-100 mt-5 flex items-center justify-between">
                <span className="text-[10px] text-slate-400 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-teal-600" />
                  {topic.lastUpdated}
                </span>

                <button
                  onClick={() => setActiveModalTopic(topic)}
                  className="text-xs font-bold text-teal-700 hover:text-navy-900 flex items-center gap-1 group-hover:translate-x-0.5 transition-all"
                >
                  <span>{t.explore_guide}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          );
        })}
      </div>

      {/* Detailed Topic Modal */}
      {activeModalTopic && (
        <div className="fixed inset-0 z-50 bg-navy-950/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-elevated border border-slate-200 p-6 sm:p-8 space-y-6">
            
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-teal-50 text-teal-800 border border-teal-200 px-2 py-0.5 rounded">
                    {activeModalTopic.badge}
                  </span>
                  <span className="text-xs text-slate-400">Verified Knowledge Article</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-navy-950">
                  {activeModalTopic.title}
                </h2>
              </div>
              <button
                onClick={() => setActiveModalTopic(null)}
                className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-navy-950 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Full Explanation */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                {t.overview_title}
              </h4>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200/70">
                {activeModalTopic.fullExplanation}
              </p>
            </div>

            {/* Common Real-Life Situations */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                {t.scenarios_title}
              </h4>
              <div className="space-y-2">
                {activeModalTopic.commonSituations.map((sit, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 bg-white p-3 rounded-xl border border-slate-200">
                    <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <span>{sit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Relevant Statutory Provisions */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                {t.provisions_title}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeModalTopic.legalProvisions.map((prov, idx) => (
                  <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                    <span className="text-[10px] font-bold text-navy-900 block">{prov.act}</span>
                    <span className="text-xs font-bold text-teal-700 block">{prov.section}</span>
                    <p className="text-[11px] text-slate-600 leading-relaxed">{prov.description}</p>
                    <span className="text-[9px] text-slate-400 block pt-1">{t.official_source} {prov.officialSource}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Practical What A Person Can Do */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                {t.action_title}
              </h4>
              <div className="space-y-2">
                {activeModalTopic.actionPlan.map((action, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 bg-teal-50/40 p-3 rounded-xl border border-teal-100">
                    <span className="w-4 h-4 rounded-full bg-teal-700 text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{action}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Evidence Checklist to Preserve */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                {t.evidence_title}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {activeModalTopic.evidenceChecklist.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 border border-slate-100 text-xs text-slate-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 block">
                  Source: {activeModalTopic.verifiedBy} • Verified {activeModalTopic.lastUpdated}
                </span>
                <div className="flex gap-2">
                  {activeModalTopic.officialPortals.map((portal, idx) => (
                    <a
                      key={idx}
                      href={portal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-teal-700 hover:text-navy-950 font-semibold inline-flex items-center gap-1 underline underline-offset-2"
                    >
                      <span>{portal.name}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={() => {
                    const title = activeModalTopic.title;
                    setActiveModalTopic(null);
                    onNavigateToAiWithTopic(title);
                  }}
                  className="w-full sm:w-auto px-4 py-2.5 bg-navy-950 hover:bg-teal-700 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                >
                  <span>{t.ask_ai_btn}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
