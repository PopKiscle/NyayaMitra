import React, { useState } from 'react';
import { 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  FolderPlus, 
  Compass, 
  ChevronRight,
  UserCheck
} from 'lucide-react';
import { UserProfile, CaseWorkspace, ChatSession, Language } from '../types';
import { LEGAL_TOPICS } from '../data/legalTopics';
import { TRANSLATIONS } from '../data/translations';

interface DashboardViewProps {
  language: Language;
  user: UserProfile;
  workspaces: CaseWorkspace[];
  activeWorkspaceId: string;
  setActiveWorkspaceId: (id: string) => void;
  bookmarkedIds: string[];
  chatSessions: ChatSession[];
  onNavigate: (tab: string, param?: string) => void;
  onCreateNewWorkspace: (title: string, category: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  language,
  user,
  workspaces,
  activeWorkspaceId,
  setActiveWorkspaceId,
  bookmarkedIds,
  chatSessions,
  onNavigate,
  onCreateNewWorkspace
}) => {
  const t = TRANSLATIONS[language].dashboard;

  const [personalTasks, setPersonalTasks] = useState([
    { id: 'task-1', title: 'Issue 15-day Pre-Litigation Notice to Landlord via RPAD', dueDate: '18 Nov 2026', done: false, priority: 'High' },
    { id: 'task-2', title: 'Call 1930 Cyber Fraud Helpline to verify mule account freeze', dueDate: 'Immediate', done: true, priority: 'Critical' },
    { id: 'task-3', title: 'Collect certified bank statement showing ₹1,50,000 security deposit transfer', dueDate: '15 Nov 2026', done: true, priority: 'Normal' },
    { id: 'task-4', title: 'Schedule consultation with DLSA Bengaluru Urban Legal Clinic', dueDate: '22 Nov 2026', done: false, priority: 'High' }
  ]);

  const toggleTask = (id: string) => {
    setPersonalTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const totalDocuments = workspaces.reduce((acc, w) => acc + w.documents.length, 0);
  const totalTimelineEvents = workspaces.reduce((acc, w) => acc + w.timeline.length, 0);
  const savedTopicsList = LEGAL_TOPICS.filter(t => bookmarkedIds.includes(t.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-navy-950 via-navy-900 to-teal-900 rounded-3xl p-6 sm:p-8 text-white shadow-elevated relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-semibold border border-teal-500/30">
              <UserCheck className="w-3.5 h-3.5" />
              <span>{t.citizen_portal} • {user.city}, {user.state}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {t.welcome_back}, {user.name}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              {t.welcome_desc}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigate('ai-assistant')}
              className="px-4 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-navy-950 font-bold text-xs shadow-md transition-all flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-navy-950" />
              <span>{t.new_ai_btn}</span>
            </button>
            <button
              onClick={() => {
                const title = prompt('Enter Case Workspace Name:', 'Cyber Fraud UPI Chargeback');
                if (title) onCreateNewWorkspace(title, 'Cybercrime');
              }}
              className="px-4 py-2.5 rounded-xl bg-navy-800 hover:bg-navy-700 text-white font-semibold text-xs border border-navy-700 transition-all flex items-center gap-1.5"
            >
              <FolderPlus className="w-4 h-4 text-teal-300" />
              <span>{t.new_ws_btn}</span>
            </button>
          </div>
        </div>

        <div className="absolute right-0 top-0 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl -z-0"></div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-subtle space-y-1">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            {t.stat_disputes}
          </span>
          <div className="text-2xl font-extrabold text-navy-950 font-mono">
            {workspaces.length}
          </div>
          <span className="text-[10px] text-teal-700 font-semibold">Organized Workspaces</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-subtle space-y-1">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            {t.stat_docs}
          </span>
          <div className="text-2xl font-extrabold text-navy-950 font-mono">
            {totalDocuments}
          </div>
          <span className="text-[10px] text-teal-700 font-semibold">OCR Analyzed</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-subtle space-y-1">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            {t.stat_timeline}
          </span>
          <div className="text-2xl font-extrabold text-navy-950 font-mono">
            {totalTimelineEvents}
          </div>
          <span className="text-[10px] text-teal-700 font-semibold">Chronological Order</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-subtle space-y-1">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            {t.stat_aid_status}
          </span>
          <div className="text-base font-extrabold text-emerald-700 flex items-center gap-1.5 pt-1">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>Eligible</span>
          </div>
          <span className="text-[10px] text-slate-400 font-medium">Sec 12 LSA Act (DLSA)</span>
        </div>

      </div>

      {/* Main Grid: Workspaces & Action Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        <div className="lg:col-span-8 space-y-6">
          
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-navy-950">
              {t.active_workspaces}
            </h2>
            <button
              onClick={() => onNavigate('document-assistant')}
              className="text-xs font-bold text-teal-700 hover:text-navy-950 flex items-center gap-1"
            >
              <span>Open Document Assistant</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-4">
            {workspaces.map((ws) => (
              <div
                key={ws.id}
                onClick={() => {
                  setActiveWorkspaceId(ws.id);
                  onNavigate('document-assistant');
                }}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-subtle hover:shadow-card hover:border-teal-300 transition-all cursor-pointer space-y-4 group"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-teal-50 text-teal-800 border border-teal-200 px-2.5 py-0.5 rounded">
                    {ws.category}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    Last active: {ws.lastUpdated}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-navy-950 group-hover:text-teal-700 transition-colors">
                    {ws.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                    {ws.description}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100 text-xs">
                  <div className="text-slate-600">
                    <span className="font-bold text-navy-950">{ws.documents.length}</span> Documents
                  </div>
                  <div className="text-slate-600">
                    <span className="font-bold text-navy-950">{ws.timeline.length}</span> Timeline Events
                  </div>
                  <div className="text-slate-600 text-right font-semibold text-teal-700">
                    Ready to Export →
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Saved Legal Guides */}
          <div className="pt-4 space-y-3">
            <h3 className="text-base font-bold text-navy-950">
              {t.saved_guides} ({savedTopicsList.length})
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {savedTopicsList.map((top) => (
                <div
                  key={top.id}
                  onClick={() => onNavigate('know-rights', top.id)}
                  className="bg-white p-4 rounded-xl border border-slate-200 hover:border-teal-300 transition-all cursor-pointer flex items-center justify-between"
                >
                  <div className="truncate pr-2">
                    <span className="text-[9px] font-bold text-teal-700 uppercase block">{top.badge}</span>
                    <h4 className="text-xs font-bold text-navy-950 truncate">{top.title}</h4>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Personal Tasks & Reminders */}
        <div className="lg:col-span-4 space-y-6">
          
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-card space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="text-sm font-bold text-navy-950">
                {t.personal_tasks}
              </h3>
            </div>

            <div className="space-y-2.5">
              {personalTasks.map((task) => (
                <div
                  key={task.id}
                  onClick={() => toggleTask(task.id)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer flex items-start gap-2.5 ${
                    task.done ? 'bg-slate-50 border-slate-200 opacity-60' : 'bg-white border-slate-200 hover:border-teal-300'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={task.done}
                    onChange={() => {}}
                    className="mt-0.5 rounded text-teal-600 focus:ring-teal-500"
                  />
                  <div className="text-xs space-y-1">
                    <p className={`font-semibold ${task.done ? 'line-through text-slate-500' : 'text-slate-800'}`}>
                      {task.title}
                    </p>
                    <div className="flex items-center gap-2 text-[10px]">
                      <span className="text-slate-400 flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-400" />
                        {task.dueDate}
                      </span>
                      <span className={`px-1.5 py-0.2 rounded font-bold ${
                        task.priority === 'Critical' ? 'bg-rose-50 text-rose-700' : 'bg-slate-100 text-slate-700'
                      }`}>
                        {task.priority}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                const text = prompt('Enter new task:');
                if (text) {
                  setPersonalTasks(prev => [
                    ...prev,
                    { id: `t-${Date.now()}`, title: text, dueDate: 'Pending', done: false, priority: 'Normal' }
                  ]);
                }
              }}
              className="w-full py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold text-xs rounded-xl border border-slate-200"
            >
              {t.add_task_btn}
            </button>
          </div>

          {/* Quick DLSA Help Box */}
          <div className="bg-teal-50/70 border border-teal-200 rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-teal-900 font-bold text-xs uppercase tracking-wide">
              <Compass className="w-4 h-4 text-teal-700" />
              <span>{t.nearest_dlsa}</span>
            </div>
            <div>
              <h4 className="text-xs font-bold text-navy-950">DLSA Bengaluru Urban</h4>
              <p className="text-[11px] text-slate-600 mt-0.5">
                City Civil Court Complex, K.G. Road, Bengaluru - 560009
              </p>
              <p className="text-xs font-mono font-bold text-teal-800 mt-1">
                Helpline: 080-22111730 / 15100
              </p>
            </div>
            <button
              onClick={() => onNavigate('find-help')}
              className="w-full py-2 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-xs font-semibold shadow-sm transition-colors"
            >
              {t.view_contact_btn}
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
