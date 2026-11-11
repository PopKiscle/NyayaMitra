import React, { useState } from 'react';
import { DisclaimerBanner } from './components/DisclaimerBanner';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './views/HomeView';
import { AiAssistantView } from './views/AiAssistantView';
import { KnowYourRightsView } from './views/KnowYourRightsView';
import { DocumentAssistantView } from './views/DocumentAssistantView';
import { FindLegalHelpView } from './views/FindLegalHelpView';
import { DashboardView } from './views/DashboardView';
import { AboutView } from './views/AboutView';
import { AuthModal } from './views/AuthModal';
import { Language, UserProfile, CaseWorkspace, ChatSession } from './types';
import { 
  getSavedUserProfile, 
  saveUserProfile, 
  getSavedWorkspaces, 
  saveWorkspaces,
  getSavedBookmarkedTopicIds,
  saveBookmarkedTopicIds,
  getSavedChatSessions
} from './services/storageService';

export const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [language, setLanguage] = useState<Language>('en');
  const [user, setUser] = useState<UserProfile>(getSavedUserProfile);
  const [workspaces, setWorkspaces] = useState<CaseWorkspace[]>(getSavedWorkspaces);
  const [activeWorkspaceId, setActiveWorkspaceId] = useState<string>(workspaces[0]?.id || 'ws-rental-01');
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(getSavedBookmarkedTopicIds);
  const [chatSessions, setChatSessions] = useState<ChatSession[]>(getSavedChatSessions);
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [selectedTopicIdForRights, setSelectedTopicIdForRights] = useState<string | undefined>(undefined);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleNavigate = (tab: string, param?: string) => {
    if (tab === 'know-rights' && param) {
      setSelectedTopicIdForRights(param);
    }
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleBookmark = (topicId: string) => {
    const updated = bookmarkedIds.includes(topicId)
      ? bookmarkedIds.filter(id => id !== topicId)
      : [...bookmarkedIds, topicId];
    setBookmarkedIds(updated);
    saveBookmarkedTopicIds(updated);
    showToast(bookmarkedIds.includes(topicId) ? 'Removed from saved guides' : 'Saved to your dashboard');
  };

  const handleUpdateWorkspace = (ws: CaseWorkspace) => {
    const updated = workspaces.map(w => w.id === ws.id ? ws : w);
    setWorkspaces(updated);
    saveWorkspaces(updated);
  };

  const handleCreateNewWorkspace = (title: string, category: string) => {
    const newWs: CaseWorkspace = {
      id: `ws-${Date.now()}`,
      title,
      category,
      description: `Active dispute representation workspace for ${title}.`,
      createdAt: new Date().toLocaleDateString('en-IN'),
      lastUpdated: new Date().toLocaleDateString('en-IN'),
      documents: [],
      timeline: [],
      checklistItems: [
        { id: 'c-new-1', title: 'Attach primary agreement or written contract', description: 'Primary foundation of the relationship', completed: false, required: true },
        { id: 'c-new-2', title: 'Bank statement / payment reference IDs', description: 'Proof of consideration or money debited', completed: false, required: true },
        { id: 'c-new-3', title: 'Written communications & refusal notice', description: 'WhatsApp / email transcripts showing breach', completed: false, required: true },
        { id: 'c-new-4', title: 'Issue 15-day pre-litigation demand notice', description: 'Mandatory pre-suit legal requirement', completed: false, required: true }
      ]
    };
    const updated = [newWs, ...workspaces];
    setWorkspaces(updated);
    setActiveWorkspaceId(newWs.id);
    saveWorkspaces(updated);
    showToast(`Workspace "${title}" created successfully!`);
    setCurrentTab('document-assistant');
  };

  const handleCreateWorkspaceFromAnalysis = (
    title: string,
    category: string,
    summary: string,
    checklist: string[]
  ) => {
    const newWs: CaseWorkspace = {
      id: `ws-${Date.now()}`,
      title,
      category,
      description: `Generated from AI Legal Assistant assessment on ${new Date().toLocaleDateString('en-IN')}`,
      createdAt: new Date().toLocaleDateString('en-IN'),
      lastUpdated: new Date().toLocaleDateString('en-IN'),
      documents: [],
      timeline: [
        {
          id: `ev-init-${Date.now()}`,
          date: new Date().toLocaleDateString('en-IN'),
          title: 'Dispute Assessment Completed on NyayaMitra',
          description: summary.substring(0, 160) + '...',
          category: 'incident'
        }
      ],
      caseSummary: `FACTUAL CASE BRIEF\nMatter: ${title}\nCategory: ${category}\n\nFacts:\n${summary}`,
      checklistItems: checklist.map((item, idx) => ({
        id: `c-ai-${idx}-${Date.now()}`,
        title: item,
        description: 'Recommended by NyayaMitra Legal Engine',
        completed: false,
        required: idx < 2
      }))
    };
    const updated = [newWs, ...workspaces];
    setWorkspaces(updated);
    setActiveWorkspaceId(newWs.id);
    saveWorkspaces(updated);
    showToast('New case workspace created with evidence checklist!');
  };

  const handleLoginSuccess = (authenticatedUser: UserProfile) => {
    setUser(authenticatedUser);
    saveUserProfile(authenticatedUser);
    showToast(`Signed in as ${authenticatedUser.name}`);
  };

  const handleLogout = () => {
    const loggedOutUser: UserProfile = {
      ...user,
      name: 'Guest Citizen',
      email: 'guest@nyayamitra.in',
      isAuthenticated: false
    };
    setUser(loggedOutUser);
    saveUserProfile(loggedOutUser);
    showToast('Signed out of session');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-teal-500 selection:text-white">
      
      {/* Statutory Disclaimer Banner */}
      <DisclaimerBanner language={language} />

      {/* Main Navigation Bar */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={handleNavigate}
        language={language}
        setLanguage={setLanguage}
        user={user}
        onOpenAuth={() => setAuthModalOpen(true)}
        onLogout={handleLogout}
      />

      {/* Notification Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-navy-950 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-elevated border border-teal-500/30 flex items-center gap-2 animate-in slide-in-from-bottom duration-200">
          <span className="w-2 h-2 rounded-full bg-teal-400"></span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Page View Switcher */}
      <main className="flex-1">
        {currentTab === 'home' && (
          <HomeView language={language} onNavigate={handleNavigate} />
        )}

        {currentTab === 'ai-assistant' && (
          <AiAssistantView
            language={language}
            setLanguage={setLanguage}
            onCreateWorkspaceFromAnalysis={handleCreateWorkspaceFromAnalysis}
            onNavigateToDocuments={() => handleNavigate('document-assistant')}
          />
        )}

        {currentTab === 'know-rights' && (
          <KnowYourRightsView
            language={language}
            selectedTopicId={selectedTopicIdForRights}
            bookmarkedIds={bookmarkedIds}
            onToggleBookmark={handleToggleBookmark}
            onNavigateToAiWithTopic={() => {
              handleNavigate('ai-assistant');
            }}
          />
        )}

        {currentTab === 'document-assistant' && (
          <DocumentAssistantView
            language={language}
            workspaces={workspaces}
            activeWorkspaceId={activeWorkspaceId}
            setActiveWorkspaceId={setActiveWorkspaceId}
            onUpdateWorkspace={handleUpdateWorkspace}
            onCreateNewWorkspace={handleCreateNewWorkspace}
          />
        )}

        {currentTab === 'find-help' && (
          <FindLegalHelpView language={language} />
        )}

        {currentTab === 'dashboard' && (
          <DashboardView
            language={language}
            user={user}
            workspaces={workspaces}
            activeWorkspaceId={activeWorkspaceId}
            setActiveWorkspaceId={setActiveWorkspaceId}
            bookmarkedIds={bookmarkedIds}
            chatSessions={chatSessions}
            onNavigate={handleNavigate}
            onCreateNewWorkspace={handleCreateNewWorkspace}
          />
        )}

        {currentTab === 'about' && (
          <AboutView language={language} />
        )}
      </main>

      {/* Comprehensive SaaS Footer */}
      <Footer language={language} onNavigate={handleNavigate} />

      {/* Auth Modal */}
      <AuthModal
        language={language}
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

    </div>
  );
};
