import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, 
  Send, 
  Trash2, 
  Download, 
  Plus, 
  FileText, 
  ExternalLink, 
  CheckCircle2, 
  Copy, 
  Check, 
  MessageSquare, 
  ArrowRight, 
  RefreshCw, 
  FolderPlus,
  ShieldCheck
} from 'lucide-react';
import { ChatMessage, ChatSession, Language } from '../types';
import { VoiceInputButton } from '../components/VoiceInputButton';
import { generateAssistantReply } from '../services/aiLegalEngine';
import { getSavedChatSessions, saveChatSessions } from '../services/storageService';
import { TRANSLATIONS } from '../data/translations';

interface AiAssistantViewProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  onCreateWorkspaceFromAnalysis?: (title: string, category: string, summary: string, checklist: string[]) => void;
  onNavigateToDocuments?: () => void;
}

export const AiAssistantView: React.FC<AiAssistantViewProps> = ({
  language,
  setLanguage,
  onCreateWorkspaceFromAnalysis,
  onNavigateToDocuments
}) => {
  const t = TRANSLATIONS[language].ai_assistant;

  const initialGreeting: ChatMessage = {
    id: 'msg-welcome',
    sender: 'assistant',
    content: language === 'hi'
      ? "नमस्ते! मैं न्यायमित्र हूँ, आपका कानूनी अधिकार साथी। अपनी कानूनी समस्या सरल भाषा में लिखें বা कहें, और मैं आपको भारतीय कानूनों के तहत संभावित अगले कदम समझने में मदद करूँगा।"
      : language === 'kn'
      ? "ನಮಸ್ಕಾರ! ನಾನು ನ್ಯಾಯಮಿತ್ರ, ನಿಮ್ಮ ಕಾನೂನು ಹಕ್ಕುಗಳ ಒಡನಾಡಿ. ನಿಮ್ಮ ಕಾನೂನು ಸಮಸ್ಯೆಯನ್ನು ಸರಳ ಭಾಷೆಯಲ್ಲಿ ವಿವರಿಸಿ, ಮತ್ತು ಭಾರತೀಯ ಕಾನೂನುಗಳ ಅಡಿಯಲ್ಲಿ ಮುಂದಿನ ಹಂತಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ನಾನು ನಿಮಗೆ ಸಹಾಯ ಮಾಡುತ್ತೇನೆ."
      : language === 'pa'
      ? "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਨਿਆਏਮਿੱਤਰ ਹਾਂ, ਤੁਹਾਡਾ ਕਾਨੂੰਨੀ ਅਧਿਕਾਰ ਸਾਥੀ। ਆਪਣੀ ਕਾਨੂੰਨੀ ਸਮੱਸਿਆ ਨੂੰ ਸਰਲ ਭਾਸ਼ਾ ਵਿੱਚ ਬਿਆਨ ਕਰੋ, ਅਤੇ ਮੈਂ ਭਾਰਤੀ ਕਾਨੂੰਨਾਂ ਤਹਿਤ ਅਗਲੇ ਕਦਮ ਸਮਝਣ ਵਿੱਚ ਤੁਹਾਡੀ ਮਦਦ ਕਰਾਂਗਾ।"
      : "Hello! I'm NyayaMitra, your legal rights companion. Describe your legal problem in simple language, and I'll help you understand the possible next steps under Indian laws.",
    timestamp: 'Just now'
  };

  const [messages, setMessages] = useState<ChatMessage[]>([initialGreeting]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string>('current');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [addedWorkspacePrompt, setAddedWorkspacePrompt] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Suggested prompts per language
  const getSuggestedPrompts = (lang: Language) => {
    switch (lang) {
      case 'hi':
        return [
          { text: 'मेरे मकान मालिक ने मेरी ₹1,50,000 सिक्योरिटी डिपॉजिट वापस करने से मना कर दिया है।', category: 'किरायेदार अधिकार' },
          { text: 'मैं ऑनलाइन यूपीआई वित्तीय धोखाधड़ी का शिकार हुआ हूँ।', category: 'साइबर अपराध' },
          { text: 'कॉलेज मेरे मूल प्रमाण पत्र वापस नहीं कर रहा और फीस रिफंड नहीं दे रहा।', category: 'विद्यार्थी अधिकार' },
          { text: 'मेरे नियोक्ता ने पिछले दो महीने का वेतन नहीं दिया है।', category: 'रोजगार अधिकार' },
          { text: 'कोई व्यक्ति सोशल मीडिया पर मुझे धमकियां दे रहा है।', category: 'साइबर उत्पीड़न' },
        ];
      case 'kn':
        return [
          { text: 'ನನ್ನ ಜಮೀನುದಾರನು ನನ್ನ ₹1,50,000 ಸೆಕ್ಯೂರಿಟಿ ಡೆಪಾಸಿಟ್ ಹಿಂತಿರುಗಿಸಲು ನಿರಾಕರಿಸುತ್ತಿದ್ದಾನೆ.', category: 'ಬಾಡಿಗೆದಾರರ ಹಕ್ಕುಗಳು' },
          { text: 'ನಾನು ಆನ್‌ಲೈನ್ ಯುಪಿಐ ಪಾವತಿ ವಂಚನೆಗೆ ಒಳಗಾಗಿದ್ದೇನೆ.', category: 'ಸೈಬರ್ ಅಪರಾಧ' },
          { text: 'ಕಾಲೇಜು ನನ್ನ ಮೂಲ ಅಂಕಪಟ್ಟಿಗಳು ಮತ್ತು ಶುಲ್ಕವನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತಿಲ್ಲ.', category: 'ವಿದ್ಯಾರ್ಥಿ ಹಕ್ಕುಗಳು' },
          { text: 'ನನ್ನ ಕಂಪನಿಯು ನನ್ನ 2 ತಿಂಗಳ ಸಂಬಳವನ್ನು ಪಾವತಿಸಿಲ್ಲ.', category: 'ಉದ್ಯೋಗ ಹಕ್ಕುಗಳು' },
          { text: 'ಯಾರೋ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ನನಗೆ ಬೆದರಿಕೆ ಹಾಕುತ್ತಿದ್ದಾರೆ.', category: 'ಸೈಬರ್ ಕಿರುಕುಳ' },
        ];
      case 'pa':
        return [
          { text: 'ਮੇਰੇ ਮਕਾਨ ਮਾਲਕ ਨੇ ਮੇਰੀ ₹1,50,000 ਸਕਿਓਰਿਟੀ ਡਿਪਾਜ਼ਿਟ ਵਾਪਸ ਕਰਨ ਤੋਂ ਇਨਕਾਰ ਕਰ ਦਿੱਤਾ ਹੈ।', category: 'ਕਿਰਾਏਦਾਰ ਅਧਿਕਾਰ' },
          { text: 'ਮੈਂ ਆਨਲਾਈਨ ਯੂਪੀਆਈ ਭੁਗਤਾਨ ਧੋਖਾਧੜੀ ਦਾ ਸ਼ਿਕਾਰ ਹੋਇਆ ਹਾਂ।', category: 'ਸਾਈਬਰ ਅਪਰਾਧ' },
          { text: 'ਕਾਲਜ ਮੇਰੇ ਅਸਲ ਸਰਟੀਫਿਕੇਟ ਅਤੇ ਫੀਸ ਰਿਫੰਡ ਨਹੀਂ ਦੇ ਰਿਹਾ ਹੈ।', category: 'ਵਿਦਿਆਰਥੀ ਅਧਿਕਾਰ' },
          { text: 'ਮੇਰੇ ਮਾਲਕ ਨੇ ਮੇਰੀ ਪਿਛਲੇ ਦੋ ਮਹੀਨਿਆਂ ਦੀ ਤਨਖਾਹ ਨਹੀਂ ਦਿੱਤੀ ਹੈ।', category: 'ਰੋਜ਼ਗਾਰ ਅਧਿਕਾਰ' },
          { text: 'ਕੋਈ ਵਿਅਕਤੀ ਆਨਲਾਈਨ ਮੈਨੂੰ ਧਮਕੀਆਂ ਦੇ ਰਿਹਾ ਹੈ।', category: 'ਸਾਈਬਰ ਪਰੇਸ਼ਾਨੀ' },
        ];
      default:
        return [
          { text: 'My landlord is refusing to return my security deposit.', category: 'Tenant Rights' },
          { text: 'I have been a victim of online payment fraud.', category: 'Cybercrime' },
          { text: 'My college is refusing to refund my fees.', category: 'Student Rights' },
          { text: 'My employer has not paid my salary.', category: 'Employment Rights' },
          { text: 'Someone is threatening me online.', category: 'Cyber Harassment' },
        ];
    }
  };

  const suggestedPrompts = getSuggestedPrompts(language);

  useEffect(() => {
    const saved = getSavedChatSessions();
    setSessions(saved);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = (textToSend?: string) => {
    const text = (textToSend || inputText).trim();
    if (!text || isLoading) return;

    const userMessage: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    setTimeout(() => {
      const assistantMessage = generateAssistantReply(text, language);
      setMessages(prev => [...prev, assistantMessage]);
      setIsLoading(false);

      const newSession: ChatSession = {
        id: `sess-${Date.now()}`,
        title: text.length > 35 ? text.substring(0, 35) + '...' : text,
        category: assistantMessage.category || 'Legal Query',
        createdAt: new Date().toLocaleDateString('en-IN'),
        updatedAt: 'Just now',
        messages: [...messages, userMessage, assistantMessage]
      };

      const updated = [newSession, ...sessions.slice(0, 9)];
      setSessions(updated);
      saveChatSessions(updated);
    }, 1100);
  };

  const handleStartNewChat = () => {
    setMessages([initialGreeting]);
    setActiveSessionId('current');
    setAddedWorkspacePrompt(null);
  };

  const handleClearChat = () => {
    if (confirm('Clear the current conversation?')) {
      handleStartNewChat();
    }
  };

  const handleLoadSession = (sess: ChatSession) => {
    setMessages(sess.messages);
    setActiveSessionId(sess.id);
  };

  const handleCopyMessage = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleExportChat = () => {
    const chatExport = messages.map(m => {
      let txt = `[${m.timestamp}] ${m.sender.toUpperCase()}: ${m.content}\n`;
      if (m.structuredResponse) {
        txt += `\n--- STRUCTURED LEGAL BRIEF ---\n`;
        txt += `Category: ${m.category}\n\n`;
        txt += `UNDERSTANDING YOUR PROBLEM:\n${m.structuredResponse.understanding}\n\n`;
        txt += `YOUR POSSIBLE LEGAL RIGHTS:\n${m.structuredResponse.possibleRights.map(r => `• ${r}`).join('\n')}\n\n`;
        txt += `RELEVANT LAWS AND OFFICIAL SOURCES:\n${m.structuredResponse.relevantLaws.map(l => `• ${l.name} (${l.section}) - Source: ${l.source}`).join('\n')}\n\n`;
        txt += `RECOMMENDED NEXT STEPS:\n${m.structuredResponse.nextSteps.map(s => `• [${s.importance.toUpperCase()}] ${s.step} (${s.deadlineHint || 'Immediate'})`).join('\n')}\n\n`;
        txt += `DOCUMENTS YOU SHOULD KEEP:\n${m.structuredResponse.documentsToKeep.map(d => `• ${d}`).join('\n')}\n\n`;
        txt += `WHERE YOU CAN GET HELP:\n${m.structuredResponse.officialAidResources.map(a => `• ${a.authority} (Helpline: ${a.helpline})`).join('\n')}\n`;
      }
      return txt;
    }).join('\n=========================================\n\n');

    const blob = new Blob([chatExport], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `NyayaMitra_Legal_Guidance_${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCreateCaseFromMsg = (msg: ChatMessage) => {
    if (!msg.structuredResponse || !onCreateWorkspaceFromAnalysis) return;
    const title = `${msg.category || 'Legal Dispute'} - ${new Date().toLocaleDateString('en-IN')}`;
    onCreateWorkspaceFromAnalysis(
      title,
      msg.category || 'General Dispute',
      msg.structuredResponse.understanding,
      msg.structuredResponse.documentsToKeep
    );
    setAddedWorkspacePrompt('Workspace Created! Navigate to Document Assistant to organize evidence.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      
      {/* Top Banner Notice */}
      <div className="mb-4 bg-teal-50 border border-teal-200/80 rounded-xl p-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-teal-900">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0" />
          <span>
            <strong>NyayaMitra AI:</strong> {t.notice_banner}
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[11px] text-teal-800 font-bold">{t.language_label}</span>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as Language)}
            aria-label="Language selection"
            className="bg-white border border-teal-400 text-teal-950 font-bold text-xs rounded-lg px-2.5 py-1 focus:outline-none focus:ring-2 focus:ring-teal-500 shadow-xs"
          >
            <option value="en">English</option>
            <option value="hi">हिन्दी (Hindi)</option>
            <option value="kn">ಕನ್ನಡ (Kannada)</option>
            <option value="pa">ਪੰਜਾਬੀ (Punjabi)</option>
          </select>
        </div>
      </div>

      {/* Main Grid: Sidebar + Chat Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white rounded-2xl border border-slate-200 shadow-card min-h-[750px] overflow-hidden">
        
        {/* Left Sidebar */}
        <div className="lg:col-span-4 border-r border-slate-200 p-4 bg-slate-50/60 flex flex-col justify-between">
          <div className="space-y-4">
            
            {/* New Chat Button */}
            <button
              onClick={handleStartNewChat}
              className="w-full py-2.5 px-3 rounded-xl bg-navy-950 hover:bg-navy-900 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
            >
              <Plus className="w-4 h-4 text-teal-400" />
              <span>{t.new_chat}</span>
            </button>

            {/* Suggested Prompts */}
            <div>
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-2">
                {t.frequently_asked}
              </span>
              <div className="space-y-1.5">
                {suggestedPrompts.map((p, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(p.text)}
                    className="w-full text-left p-2.5 rounded-xl text-xs bg-white hover:bg-teal-50/70 border border-slate-200/70 hover:border-teal-300 text-slate-700 transition-all group"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-1.5 py-0.2 rounded">
                        {p.category}
                      </span>
                      <ArrowRight className="w-3 h-3 text-slate-300 group-hover:text-teal-600 group-hover:translate-x-0.5 transition-all" />
                    </div>
                    <p className="font-medium text-navy-950 group-hover:text-teal-900 line-clamp-2">
                      {p.text}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Conversation History */}
            {sessions.length > 0 && (
              <div className="pt-2 border-t border-slate-200">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-2">
                  {t.past_consultations}
                </span>
                <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
                  {sessions.map((sess) => (
                    <button
                      key={sess.id}
                      onClick={() => handleLoadSession(sess)}
                      className={`w-full text-left p-2 rounded-lg text-xs flex items-center justify-between transition-colors ${
                        activeSessionId === sess.id ? 'bg-teal-100/70 text-teal-950 font-semibold' : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex items-center gap-2 truncate">
                        <MessageSquare className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate">{sess.title}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 shrink-0 ml-1">{sess.createdAt}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Sidebar Footer Controls */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
            <button
              onClick={handleClearChat}
              className="flex items-center gap-1.5 hover:text-rose-600 transition-colors p-1"
              title="Clear active chat messages"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{t.clear_chat}</span>
            </button>

            <button
              onClick={handleExportChat}
              className="flex items-center gap-1.5 hover:text-navy-950 font-medium transition-colors p-1"
              title="Download full legal brief as text"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t.export_brief}</span>
            </button>
          </div>

        </div>

        {/* Right Chat Column */}
        <div className="lg:col-span-8 flex flex-col justify-between p-4 sm:p-6 bg-slate-50/30">
          
          <div className="space-y-6 overflow-y-auto pr-2 max-h-[620px] mb-4">
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div key={msg.id} className={`flex items-start gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
                  
                  {!isUser && (
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-navy-950 to-teal-700 text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-sm mt-1">
                      <Sparkles className="w-4 h-4 text-teal-300" />
                    </div>
                  )}

                  <div className={`space-y-3 ${isUser ? 'max-w-[85%]' : 'max-w-[92%]'}`}>
                    
                    <div className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                      isUser
                        ? 'bg-navy-900 text-white rounded-tr-none shadow-sm ml-auto'
                        : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none shadow-card'
                    }`}>
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                      <span className={`text-[10px] block mt-1.5 ${isUser ? 'text-slate-300 text-right' : 'text-slate-400'}`}>
                        {msg.timestamp}
                      </span>
                    </div>

                    {msg.structuredResponse && (
                      <div className="bg-white border border-slate-200 rounded-2xl shadow-card p-5 space-y-5 text-xs text-slate-700 animate-in fade-in duration-300">
                        
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] font-bold uppercase tracking-wider bg-teal-50 text-teal-800 border border-teal-200 px-2.5 py-0.5 rounded-full">
                              {msg.category || 'Indian Legal Assessment'}
                            </span>
                            <span className="text-[10px] text-slate-400">Verified Knowledge Base</span>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleCopyMessage(msg.id, JSON.stringify(msg.structuredResponse, null, 2))}
                              className="text-slate-400 hover:text-slate-600 p-1 rounded transition-colors"
                              title="Copy structured response"
                            >
                              {copiedId === msg.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                            <button
                              onClick={() => handleCreateCaseFromMsg(msg)}
                              className="bg-teal-50 hover:bg-teal-100 text-teal-800 font-semibold text-[11px] px-2.5 py-1 rounded-lg border border-teal-200 flex items-center gap-1 transition-colors"
                            >
                              <FolderPlus className="w-3.5 h-3.5 text-teal-700" />
                              <span>{t.create_workspace_btn}</span>
                            </button>
                          </div>
                        </div>

                        {/* Section 1 */}
                        <div className="space-y-1.5">
                          <h4 className="text-xs font-bold text-navy-950 uppercase tracking-wide flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-teal-600"></span>
                            {t.s1_title}
                          </h4>
                          <p className="text-slate-600 leading-relaxed pl-3.5 bg-slate-50/60 p-2.5 rounded-xl border border-slate-100">
                            {msg.structuredResponse.understanding}
                          </p>
                        </div>

                        {/* Section 2 */}
                        <div className="space-y-1.5">
                          <h4 className="text-xs font-bold text-navy-950 uppercase tracking-wide flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-teal-600"></span>
                            {t.s2_title}
                          </h4>
                          <ul className="space-y-1 pl-3.5">
                            {msg.structuredResponse.possibleRights.map((right, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-slate-700">
                                <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                                <span>{right}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Section 3 */}
                        <div className="space-y-2">
                          <h4 className="text-xs font-bold text-navy-950 uppercase tracking-wide flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-teal-600"></span>
                            {t.s3_title}
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pl-3.5">
                            {msg.structuredResponse.relevantLaws.map((law, idx) => (
                              <div key={idx} className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/80 space-y-1">
                                <div className="font-bold text-navy-950 flex items-center justify-between">
                                  <span>{law.name}</span>
                                  {law.officialLink && (
                                    <a 
                                      href={law.officialLink} 
                                      target="_blank" 
                                      rel="noopener noreferrer"
                                      className="text-teal-600 hover:text-teal-800"
                                    >
                                      <ExternalLink className="w-3 h-3" />
                                    </a>
                                  )}
                                </div>
                                <div className="text-[11px] text-teal-700 font-semibold">{law.section}</div>
                                <div className="text-[10px] text-slate-500">Source: {law.source}</div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Section 4 */}
                        <div className="space-y-2">
                          <h4 className="text-xs font-bold text-navy-950 uppercase tracking-wide flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-teal-600"></span>
                            {t.s4_title}
                          </h4>
                          <div className="space-y-2 pl-3.5">
                            {msg.structuredResponse.nextSteps.map((step, idx) => (
                              <div key={idx} className="flex items-start justify-between gap-3 bg-white p-2.5 rounded-xl border border-slate-200">
                                <div className="flex items-start gap-2">
                                  <span className="w-4 h-4 rounded-full bg-navy-900 text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                                    {idx + 1}
                                  </span>
                                  <span className="text-slate-700">{step.step}</span>
                                </div>
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                                  step.importance === 'high' ? 'bg-rose-50 text-rose-700 border border-rose-200' : 'bg-slate-100 text-slate-700'
                                }`}>
                                  {step.deadlineHint || step.importance.toUpperCase()}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Section 5 */}
                        <div className="space-y-1.5">
                          <h4 className="text-xs font-bold text-navy-950 uppercase tracking-wide flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-teal-600"></span>
                            {t.s5_title}
                          </h4>
                          <div className="bg-slate-50/80 p-3 rounded-xl border border-slate-100 space-y-1.5 pl-3.5">
                            {msg.structuredResponse.documentsToKeep.map((doc, idx) => (
                              <div key={idx} className="flex items-center gap-2 text-slate-700">
                                <FileText className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                                <span>{doc}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Section 6 */}
                        <div className="space-y-2">
                          <h4 className="text-xs font-bold text-navy-950 uppercase tracking-wide flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-teal-600"></span>
                            {t.s6_title}
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pl-3.5">
                            {msg.structuredResponse.officialAidResources.map((res, idx) => (
                              <div key={idx} className="bg-teal-50/50 p-3 rounded-xl border border-teal-200/70 space-y-1">
                                <p className="font-bold text-navy-950">{res.authority}</p>
                                <p className="text-teal-800 font-mono font-bold text-xs">Helpline: {res.helpline}</p>
                                <p className="text-[10px] text-slate-500">{res.eligibilityNote}</p>
                                <a 
                                  href={res.portal} 
                                  target="_blank" 
                                  rel="noopener noreferrer" 
                                  className="text-[11px] font-semibold text-teal-700 hover:underline inline-flex items-center gap-1 pt-1"
                                >
                                  <span>Official Portal</span>
                                  <ExternalLink className="w-3 h-3" />
                                </a>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Follow-up Questions */}
                        {msg.followUpQuestions && (
                          <div className="pt-3 border-t border-slate-100 space-y-2">
                            <span className="text-[11px] font-semibold text-slate-500">
                              {t.suggested_followups}
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {msg.followUpQuestions.map((q, idx) => (
                                <button
                                  key={idx}
                                  onClick={() => handleSendMessage(q)}
                                  className="text-[11px] text-left bg-slate-100 hover:bg-teal-50 hover:text-teal-900 border border-slate-200/80 px-2.5 py-1.5 rounded-lg text-slate-700 transition-colors"
                                >
                                  {q}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                      </div>
                    )}

                  </div>

                </div>
              );
            })}

            {isLoading && (
              <div className="flex items-start gap-3 animate-in fade-in">
                <div className="w-8 h-8 rounded-xl bg-teal-600 text-white flex items-center justify-center text-xs shrink-0 shadow-sm animate-pulse">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div className="bg-white border border-slate-200 p-4 rounded-2xl rounded-tl-none shadow-card text-xs text-slate-600 space-y-2 max-w-sm">
                  <div className="flex items-center gap-2">
                    <RefreshCw className="w-3.5 h-3.5 text-teal-600 animate-spin" />
                    <span className="font-semibold text-navy-950">{t.analyzing_statutes}</span>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    {t.checking_codes}
                  </p>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Feedback banner if workspace created */}
          {addedWorkspacePrompt && (
            <div className="mb-3 p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{addedWorkspacePrompt}</span>
              </div>
              {onNavigateToDocuments && (
                <button
                  onClick={onNavigateToDocuments}
                  className="font-bold underline text-emerald-900"
                >
                  Go to Documents →
                </button>
              )}
            </div>
          )}

          {/* Chat Input Area */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-2.5 shadow-card focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-100 transition-all">
            <div className="flex items-end gap-2">
              
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
                rows={2}
                placeholder={t.input_placeholder}
                className="w-full resize-none border-0 bg-transparent text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none p-1.5"
              />

              <VoiceInputButton
                onTranscript={(transcript) => {
                  setInputText(transcript);
                }}
                language={language}
              />

              <button
                type="button"
                onClick={() => handleSendMessage()}
                disabled={!inputText.trim() || isLoading}
                className={`p-2.5 rounded-xl transition-all flex items-center justify-center shrink-0 ${
                  inputText.trim() && !isLoading
                    ? 'bg-navy-950 hover:bg-teal-700 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-300 cursor-not-allowed'
                }`}
                title="Send message"
              >
                <Send className="w-4 h-4" />
              </button>

            </div>

            <div className="flex items-center justify-between pt-2 px-1 text-[10px] text-slate-400">
              <span>{t.press_enter}</span>
              <span>{t.confidential}</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
