import React, { useState } from 'react';
import { 
  FileText, 
  Upload, 
  Calendar, 
  CheckCircle2, 
  Trash2, 
  Download, 
  Printer, 
  Eye, 
  Sparkles, 
  Plus, 
  FileCode, 
  Send, 
  ShieldCheck,
  Copy,
  Check
} from 'lucide-react';
import { CaseWorkspace, DocumentItem, TimelineEvent, Language } from '../types';
import { simulateOcrProcessing, generateTimelineFromDocuments, generateCaseSummary } from '../services/ocrSimulator';
import { NOTICE_TEMPLATES } from '../data/noticeTemplates';
import { TRANSLATIONS } from '../data/translations';

interface DocumentAssistantViewProps {
  language: Language;
  workspaces: CaseWorkspace[];
  activeWorkspaceId: string;
  setActiveWorkspaceId: (id: string) => void;
  onUpdateWorkspace: (ws: CaseWorkspace) => void;
  onCreateNewWorkspace: (title: string, category: string) => void;
}

export const DocumentAssistantView: React.FC<DocumentAssistantViewProps> = ({
  language,
  workspaces,
  activeWorkspaceId,
  setActiveWorkspaceId,
  onUpdateWorkspace,
  onCreateNewWorkspace
}) => {
  const t = TRANSLATIONS[language].document_assistant;

  const currentWorkspace = workspaces.find(w => w.id === activeWorkspaceId) || workspaces[0];

  const [activeTab, setActiveTab] = useState<'documents' | 'timeline' | 'summary' | 'notices'>('documents');
  const [selectedDocPreview, setSelectedDocPreview] = useState<DocumentItem | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadCategory, setUploadCategory] = useState<DocumentItem['category']>('Agreement');
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [copiedNotice, setCopiedNotice] = useState(false);

  // New Event Modal State
  const [showEventModal, setShowEventModal] = useState(false);
  const [newEventDate, setNewEventDate] = useState('');
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventDesc, setNewEventDesc] = useState('');

  // Notice Generator State
  const [selectedNoticeId, setSelectedNoticeId] = useState<string>(NOTICE_TEMPLATES[0].id);
  const [noticeFormValues, setNoticeFormValues] = useState<Record<string, string>>({
    tenantName: 'Ananya Deshmukh',
    tenantAddress: 'Flat 304, Palm Springs, Indiranagar, Bengaluru - 560038',
    landlordName: 'K. V. Rao',
    landlordAddress: 'Villa 12, Indiranagar 1st Stage, Bengaluru - 560038',
    propertyAddress: 'Flat 304, Palm Springs Apartments, Indiranagar, Bengaluru',
    agreementDate: '2025-05-01',
    vacatingDate: '2026-03-30',
    depositAmount: '150000',
    unlawfulDeduction: '150000'
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    setIsUploading(true);

    setTimeout(() => {
      const ocrResult = simulateOcrProcessing(file.name, uploadCategory);
      const newDoc: DocumentItem = {
        id: `doc-${Date.now()}`,
        fileName: file.name,
        fileSize: `${(file.size / (1024 * 1024)).toFixed(1)} MB` || '1.2 MB',
        fileType: file.name.endsWith('.pdf') ? 'pdf' : file.name.endsWith('.docx') ? 'docx' : 'image',
        category: uploadCategory,
        uploadDate: new Date().toLocaleDateString('en-IN'),
        status: 'analyzed',
        extractedText: ocrResult.extractedText,
        extractedKeyDetails: ocrResult.extractedKeyDetails
      };

      const updatedDocs = [newDoc, ...currentWorkspace.documents];
      const updatedTimeline = generateTimelineFromDocuments(updatedDocs);
      const updatedSummary = generateCaseSummary(
        currentWorkspace.title,
        currentWorkspace.category,
        updatedDocs,
        updatedTimeline
      );

      const updatedWorkspace: CaseWorkspace = {
        ...currentWorkspace,
        documents: updatedDocs,
        timeline: updatedTimeline,
        caseSummary: updatedSummary,
        lastUpdated: new Date().toLocaleDateString('en-IN')
      };

      onUpdateWorkspace(updatedWorkspace);
      setIsUploading(false);
      setSelectedDocPreview(newDoc);
    }, 1200);
  };

  const handleDeleteDoc = (docId: string) => {
    if (!confirm('Remove this document from the workspace?')) return;
    const updatedDocs = currentWorkspace.documents.filter(d => d.id !== docId);
    const updatedTimeline = generateTimelineFromDocuments(updatedDocs);
    const updatedSummary = generateCaseSummary(
      currentWorkspace.title,
      currentWorkspace.category,
      updatedDocs,
      updatedTimeline
    );

    const updatedWorkspace: CaseWorkspace = {
      ...currentWorkspace,
      documents: updatedDocs,
      timeline: updatedTimeline,
      caseSummary: updatedSummary,
      lastUpdated: new Date().toLocaleDateString('en-IN')
    };
    onUpdateWorkspace(updatedWorkspace);
    if (selectedDocPreview?.id === docId) {
      setSelectedDocPreview(null);
    }
  };

  const handleAddEvent = () => {
    if (!newEventDate || !newEventTitle) return;
    const newEvent: TimelineEvent = {
      id: `ev-${Date.now()}`,
      date: newEventDate,
      title: newEventTitle,
      description: newEventDesc || 'Event recorded in timeline.',
      category: 'incident'
    };

    const updatedTimeline = [...currentWorkspace.timeline, newEvent].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    const updatedWorkspace: CaseWorkspace = {
      ...currentWorkspace,
      timeline: updatedTimeline,
      caseSummary: generateCaseSummary(
        currentWorkspace.title,
        currentWorkspace.category,
        currentWorkspace.documents,
        updatedTimeline
      ),
      lastUpdated: new Date().toLocaleDateString('en-IN')
    };

    onUpdateWorkspace(updatedWorkspace);
    setShowEventModal(false);
    setNewEventTitle('');
    setNewEventDate('');
    setNewEventDesc('');
  };

  const handleToggleChecklist = (itemId: string) => {
    const updatedChecklist = currentWorkspace.checklistItems.map(item =>
      item.id === itemId ? { ...item, completed: !item.completed } : item
    );
    onUpdateWorkspace({
      ...currentWorkspace,
      checklistItems: updatedChecklist
    });
  };

  const handleDownloadSummary = () => {
    const text = currentWorkspace.caseSummary || 'No summary generated yet.';
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentWorkspace.title.replace(/\s+/g, '_')}_Case_Summary.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePrintSummary = () => {
    window.print();
  };

  const selectedTemplate = NOTICE_TEMPLATES.find(t => t.id === selectedNoticeId) || NOTICE_TEMPLATES[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Workspace Header & Selector */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-card">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-bold uppercase tracking-wider bg-teal-50 text-teal-800 border border-teal-200 px-2 py-0.5 rounded">
              {t.active_workspace}
            </span>
            <span className="text-xs text-slate-400">Created: {currentWorkspace.createdAt}</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-navy-950">
            {currentWorkspace.title}
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl">
            {currentWorkspace.description}
          </p>
        </div>

        {/* Switch Workspace */}
        <div className="flex items-center gap-2 shrink-0">
          <select
            value={activeWorkspaceId}
            onChange={(e) => setActiveWorkspaceId(e.target.value)}
            className="text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500"
          >
            {workspaces.map(w => (
              <option key={w.id} value={w.id}>
                {w.title.length > 30 ? w.title.substring(0, 30) + '...' : w.title}
              </option>
            ))}
          </select>

          <button
            onClick={() => {
              const title = prompt('Enter new dispute title:', 'Rental Dispute Indiranagar');
              if (title) onCreateNewWorkspace(title, 'General Dispute');
            }}
            className="p-2 bg-navy-950 hover:bg-navy-900 text-white rounded-xl text-xs flex items-center gap-1 shadow-sm transition-colors"
            title="Create new workspace"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">{t.new_case_btn}</span>
          </button>
        </div>
      </div>

      {/* Feature Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 overflow-x-auto pb-2 no-scrollbar text-xs font-semibold">
        <button
          onClick={() => setActiveTab('documents')}
          className={`px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all whitespace-nowrap ${
            activeTab === 'documents'
              ? 'bg-navy-950 text-white shadow-sm'
              : 'text-slate-600 hover:text-navy-950 hover:bg-slate-100'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>{t.tab_docs} ({currentWorkspace.documents.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('timeline')}
          className={`px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all whitespace-nowrap ${
            activeTab === 'timeline'
              ? 'bg-navy-950 text-white shadow-sm'
              : 'text-slate-600 hover:text-navy-950 hover:bg-slate-100'
          }`}
        >
          <Calendar className="w-4 h-4" />
          <span>{t.tab_timeline} ({currentWorkspace.timeline.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('summary')}
          className={`px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all whitespace-nowrap ${
            activeTab === 'summary'
              ? 'bg-navy-950 text-white shadow-sm'
              : 'text-slate-600 hover:text-navy-950 hover:bg-slate-100'
          }`}
        >
          <Sparkles className="w-4 h-4 text-teal-400" />
          <span>{t.tab_summary}</span>
        </button>

        <button
          onClick={() => setActiveTab('notices')}
          className={`px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all whitespace-nowrap ${
            activeTab === 'notices'
              ? 'bg-navy-950 text-white shadow-sm'
              : 'text-slate-600 hover:text-navy-950 hover:bg-slate-100'
          }`}
        >
          <Send className="w-4 h-4" />
          <span>{t.tab_notices}</span>
        </button>
      </div>

      {/* TAB 1: Documents & Evidence Upload + OCR */}
      {activeTab === 'documents' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <div className="lg:col-span-7 space-y-6">
            
            <div className="bg-white rounded-2xl p-6 border-2 border-dashed border-teal-300/80 bg-teal-50/20 shadow-subtle hover:border-teal-500 transition-colors">
              <div className="flex flex-col items-center justify-center text-center space-y-3">
                <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center">
                  <Upload className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-navy-950">{t.upload_title}</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    {t.upload_desc}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <span className="text-[11px] font-semibold text-slate-600">{t.doc_type}</span>
                  <select
                    value={uploadCategory}
                    onChange={(e) => setUploadCategory(e.target.value as any)}
                    className="text-xs bg-white border border-slate-300 rounded-lg px-2.5 py-1 text-slate-700 focus:outline-none focus:ring-1 focus:ring-teal-500"
                  >
                    <option value="Agreement">Agreement / Contract</option>
                    <option value="Payment Proof">Bank Receipt / Payment Proof</option>
                    <option value="Communication">WhatsApp / Email Chat</option>
                    <option value="Notice">Legal Notice / Eviction Letter</option>
                    <option value="Other">Other Supporting Evidence</option>
                  </select>
                </div>

                <label className="cursor-pointer px-4 py-2 bg-navy-950 hover:bg-navy-900 text-white rounded-xl text-xs font-semibold shadow-sm transition-all flex items-center gap-2 mt-2">
                  <span>{isUploading ? t.extracting_ocr : t.select_file_btn}</span>
                  <input
                    type="file"
                    accept=".pdf,.docx,.doc,.jpg,.jpeg,.png"
                    onChange={handleFileUpload}
                    disabled={isUploading}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {/* Document List */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-navy-950">
                  {t.preserved_docs} ({currentWorkspace.documents.length})
                </h3>
              </div>

              {currentWorkspace.documents.map((doc) => (
                <div
                  key={doc.id}
                  onClick={() => setSelectedDocPreview(doc)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                    selectedDocPreview?.id === doc.id
                      ? 'bg-teal-50/60 border-teal-400 shadow-sm'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3 truncate">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                      <FileText className="w-5 h-5 text-teal-600" />
                    </div>
                    <div className="truncate">
                      <h4 className="text-xs font-bold text-navy-950 truncate">{doc.fileName}</h4>
                      <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-0.5">
                        <span className="font-semibold text-teal-700">{doc.category}</span>
                        <span>•</span>
                        <span>{doc.fileSize}</span>
                        <span>•</span>
                        <span>Uploaded {doc.uploadDate}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[10px] font-bold uppercase bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded">
                      OCR Ready
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteDoc(doc.id);
                      }}
                      className="p-1.5 text-slate-400 hover:text-rose-600 transition-colors"
                      title="Delete document"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Evidence Checklist Progress */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-subtle space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-navy-950 uppercase tracking-wide">
                  {t.evidence_checklist_title}
                </h4>
                <span className="text-xs font-bold text-teal-700">
                  {currentWorkspace.checklistItems.filter(c => c.completed).length} / {currentWorkspace.checklistItems.length}
                </span>
              </div>

              <div className="space-y-2">
                {currentWorkspace.checklistItems.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => handleToggleChecklist(item.id)}
                    className="flex items-start gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-100 hover:bg-slate-100/70 transition-colors cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={item.completed}
                      onChange={() => {}}
                      className="mt-0.5 rounded text-teal-600 focus:ring-teal-500"
                    />
                    <div className="text-xs">
                      <p className={`font-semibold ${item.completed ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                        {item.title}
                      </p>
                      <p className="text-[11px] text-slate-500">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: OCR Text Viewer */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 bg-white rounded-2xl border border-slate-200 p-5 shadow-card space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-teal-600" />
                  <h3 className="text-xs font-bold text-navy-950 uppercase tracking-wide">
                    {t.ocr_inspector}
                  </h3>
                </div>
                {selectedDocPreview && (
                  <span className="text-[10px] text-teal-700 font-mono font-bold bg-teal-50 px-2 py-0.5 rounded">
                    {selectedDocPreview.category}
                  </span>
                )}
              </div>

              {selectedDocPreview ? (
                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs font-bold text-navy-950">{selectedDocPreview.fileName}</h4>
                    <span className="text-[10px] text-slate-400">Processed via NyayaMitra OCR Engine</span>
                  </div>

                  {selectedDocPreview.extractedKeyDetails && (
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-2 text-xs">
                      <span className="text-[10px] uppercase font-bold text-slate-500 block">
                        {t.extracted_entities}
                      </span>
                      
                      {selectedDocPreview.extractedKeyDetails.datesFound && (
                        <div>
                          <strong className="text-navy-950 text-[11px]">{t.dates_detected}</strong>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {selectedDocPreview.extractedKeyDetails.datesFound.map((d, i) => (
                              <span key={i} className="text-[10px] bg-white border border-slate-200 px-2 py-0.5 rounded text-slate-700">
                                {d}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {selectedDocPreview.extractedKeyDetails.monetaryAmounts && (
                        <div>
                          <strong className="text-navy-950 text-[11px]">{t.monetary_amounts}</strong>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {selectedDocPreview.extractedKeyDetails.monetaryAmounts.map((m, i) => (
                              <span key={i} className="text-[10px] bg-emerald-50 text-emerald-800 font-bold border border-emerald-200 px-2 py-0.5 rounded">
                                {m}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {selectedDocPreview.extractedKeyDetails.partiesInvolved && (
                        <div>
                          <strong className="text-navy-950 text-[11px]">{t.parties_identified}</strong>
                          <p className="text-[11px] text-slate-600 mt-0.5">
                            {selectedDocPreview.extractedKeyDetails.partiesInvolved.join(', ')}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-500 block mb-1">
                      {t.extracted_text}
                    </span>
                    <div className="bg-slate-900 text-slate-200 p-3 rounded-xl font-mono text-[11px] max-h-60 overflow-y-auto whitespace-pre-wrap leading-relaxed">
                      {selectedDocPreview.extractedText || 'No text extracted.'}
                    </div>
                  </div>

                </div>
              ) : (
                <div className="text-center py-16 text-slate-400 space-y-2">
                  <Eye className="w-8 h-8 text-slate-300 mx-auto" />
                  <p className="text-xs">Click any document on the left to inspect extracted facts and text.</p>
                </div>
              )}
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: Chronological Timeline */}
      {activeTab === 'timeline' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-card space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <h3 className="text-lg font-bold text-navy-950">
                {t.timeline_title}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                {t.timeline_desc}
              </p>
            </div>
            <button
              onClick={() => setShowEventModal(true)}
              className="px-4 py-2 bg-navy-950 hover:bg-teal-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>{t.add_custom_event}</span>
            </button>
          </div>

          <div className="relative border-l-2 border-teal-500/30 ml-4 sm:ml-6 space-y-8 py-2">
            {currentWorkspace.timeline.map((event) => (
              <div key={event.id} className="relative pl-6 sm:pl-8 group">
                <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-teal-600 border-4 border-white shadow-sm"></div>

                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 group-hover:border-teal-300 transition-colors space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-teal-700 font-mono">
                      {event.date}
                    </span>
                    {event.linkedDocumentName && (
                      <span className="text-[10px] bg-white border border-slate-200 text-slate-600 px-2 py-0.5 rounded flex items-center gap-1">
                        <FileText className="w-3 h-3 text-teal-600" />
                        {event.linkedDocumentName}
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm font-bold text-navy-950">{event.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{event.description}</p>
                </div>
              </div>
            ))}
          </div>

          {showEventModal && (
            <div className="fixed inset-0 z-50 bg-navy-950/60 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-elevated">
                <h4 className="text-sm font-bold text-navy-950">Record New Timeline Milestone</h4>
                <div className="space-y-3 text-xs">
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Date</label>
                    <input
                      type="date"
                      value={newEventDate}
                      onChange={(e) => setNewEventDate(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Title</label>
                    <input
                      type="text"
                      placeholder="e.g. Sent written demand email to landlord"
                      value={newEventTitle}
                      onChange={(e) => setNewEventTitle(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Description</label>
                    <textarea
                      rows={3}
                      value={newEventDesc}
                      onChange={(e) => setNewEventDesc(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    onClick={() => setShowEventModal(false)}
                    className="px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddEvent}
                    className="px-4 py-2 text-xs font-semibold bg-teal-600 hover:bg-teal-700 text-white rounded-xl shadow-sm"
                  >
                    Add Milestone
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      )}

      {/* TAB 3: Factual Case Summary */}
      {activeTab === 'summary' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-card space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <h3 className="text-lg font-bold text-navy-950">
                {t.summary_title}
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(currentWorkspace.caseSummary || '');
                  setCopiedSummary(true);
                  setTimeout(() => setCopiedSummary(false), 2000);
                }}
                className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                {copiedSummary ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSummary ? t.copied : t.copy}</span>
              </button>

              <button
                onClick={handlePrintSummary}
                className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>{t.print}</span>
              </button>

              <button
                onClick={handleDownloadSummary}
                className="px-4 py-2 bg-navy-950 hover:bg-navy-900 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-teal-400" />
                <span>{t.download_brief}</span>
              </button>
            </div>
          </div>

          <div className="bg-slate-50 p-6 sm:p-8 rounded-2xl border border-slate-200 text-slate-800 text-xs sm:text-sm font-sans leading-relaxed whitespace-pre-wrap font-mono shadow-inner max-h-[600px] overflow-y-auto">
            {currentWorkspace.caseSummary || 'Upload documents and record events to generate a factual case summary.'}
          </div>

          <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200 text-xs text-teal-900 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
            <div>
              <strong className="font-semibold">Notice:</strong> {t.how_to_use_brief}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: Legal Notice Drafts */}
      {activeTab === 'notices' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-card space-y-5">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700 block mb-1">
                Pre-Litigation Generator
              </span>
              <h3 className="text-base font-bold text-navy-950">
                {t.notice_title}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {t.notice_desc}
              </p>
            </div>

            <div className="space-y-1 text-xs">
              <label className="font-semibold text-slate-700">{t.notice_type}</label>
              <select
                value={selectedNoticeId}
                onChange={(e) => setSelectedNoticeId(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-800"
              >
                {NOTICE_TEMPLATES.map((tmpl) => (
                  <option key={tmpl.id} value={tmpl.id}>
                    {tmpl.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1 text-xs">
              {selectedTemplate.fields.map((field) => (
                <div key={field.key} className="space-y-1">
                  <label className="font-semibold text-slate-700 block">
                    {field.label} {field.required && <span className="text-rose-500">*</span>}
                  </label>
                  {field.type === 'textarea' ? (
                    <textarea
                      rows={3}
                      value={noticeFormValues[field.key] || ''}
                      onChange={(e) => setNoticeFormValues({ ...noticeFormValues, [field.key]: e.target.value })}
                      placeholder={field.placeholder}
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                    />
                  ) : (
                    <input
                      type={field.type}
                      value={noticeFormValues[field.key] || ''}
                      onChange={(e) => setNoticeFormValues({ ...noticeFormValues, [field.key]: e.target.value })}
                      placeholder={field.placeholder}
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                    />
                  )}
                </div>
              ))}
            </div>

          </div>

          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-card space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <FileCode className="w-4 h-4 text-teal-600" />
                <h3 className="text-xs font-bold text-navy-950 uppercase tracking-wide">
                  {t.formatted_preview}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    const noticeText = selectedTemplate.generateText(noticeFormValues);
                    navigator.clipboard.writeText(noticeText);
                    setCopiedNotice(true);
                    setTimeout(() => setCopiedNotice(false), 2000);
                  }}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1"
                >
                  {copiedNotice ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedNotice ? t.copied : t.copy}</span>
                </button>

                <button
                  onClick={() => {
                    const noticeText = selectedTemplate.generateText(noticeFormValues);
                    const blob = new Blob([noticeText], { type: 'text/plain;charset=utf-8' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `Legal_Notice_${selectedTemplate.id}.txt`;
                    a.click();
                    URL.revokeObjectURL(url);
                  }}
                  className="px-3 py-1.5 bg-navy-950 hover:bg-navy-900 text-white rounded-lg text-xs font-semibold flex items-center gap-1 shadow-sm"
                >
                  <Download className="w-3.5 h-3.5 text-teal-400" />
                  <span>{t.download_draft}</span>
                </button>
              </div>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 text-slate-800 text-xs font-mono whitespace-pre-wrap leading-relaxed max-h-[500px] overflow-y-auto">
              {selectedTemplate.generateText(noticeFormValues)}
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
