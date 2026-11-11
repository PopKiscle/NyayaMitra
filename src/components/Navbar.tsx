import React, { useState } from 'react';
import { 
  Scale, 
  Menu, 
  X, 
  Sparkles, 
  BookOpen, 
  FileText, 
  Compass, 
  Info, 
  Globe, 
  ArrowRight,
  LogOut,
  LayoutDashboard
} from 'lucide-react';
import { Language, UserProfile } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  user: UserProfile;
  onOpenAuth: () => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setCurrentTab,
  language,
  setLanguage,
  user,
  onOpenAuth,
  onLogout
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const t = TRANSLATIONS[language].nav;

  const navLinks = [
    { id: 'home', label: t.home, icon: Scale },
    { id: 'ai-assistant', label: t.ai_assistant, icon: Sparkles, badge: 'AI' },
    { id: 'know-rights', label: t.know_rights, icon: BookOpen },
    { id: 'document-assistant', label: t.doc_assistant, icon: FileText },
    { id: 'find-help', label: t.find_help, icon: Compass },
    { id: 'dashboard', label: t.dashboard, icon: LayoutDashboard },
    { id: 'about', label: t.about, icon: Info },
  ];

  const languages: { code: Language; label: string; native: string }[] = [
    { code: 'en', label: 'English', native: 'English' },
    { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
    { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ' },
    { code: 'pa', label: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
  ];

  const handleNavClick = (tabId: string) => {
    setCurrentTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo & Brand */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-tr from-navy-900 via-navy-800 to-teal-700 flex items-center justify-center shadow-md shadow-navy-900/10 group-hover:scale-105 transition-transform">
              <Scale className="w-5 h-5 sm:w-6 sm:h-6 text-teal-300" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl sm:text-2xl font-bold tracking-tight text-navy-950 font-sans">
                  Nyaya<span className="text-teal-600">Mitra</span>
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider bg-teal-50 text-teal-700 border border-teal-200/70 px-1.5 py-0.5 rounded">
                  India
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium tracking-normal hidden sm:block">
                {t.logo_tagline}
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = currentTab === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${
                    isActive
                      ? 'text-navy-900 bg-slate-100/90 font-semibold shadow-xs'
                      : 'text-slate-600 hover:text-navy-900 hover:bg-slate-50'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-teal-600' : 'text-slate-400'}`} />
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="text-[10px] font-bold bg-teal-500 text-white px-1.5 py-0.2 rounded-full leading-tight">
                      {link.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Actions: Language Selector, Auth & CTA */}
          <div className="hidden lg:flex items-center gap-3">
            
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-800 bg-teal-50 hover:bg-teal-100 border border-teal-300 rounded-xl transition-colors shadow-xs"
                title="Select Language"
              >
                <Globe className="w-3.5 h-3.5 text-teal-700" />
                <span className="font-bold text-teal-900">{languages.find(l => l.code === language)?.native || 'English'}</span>
              </button>

              {langDropdownOpen && (
                <div 
                  className="absolute right-0 mt-2 w-40 bg-white rounded-xl shadow-elevated border border-slate-200 py-1.5 z-50 text-xs"
                  onMouseLeave={() => setLangDropdownOpen(false)}
                >
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-teal-50 transition-colors ${
                        language === lang.code ? 'font-bold text-teal-800 bg-teal-50/70' : 'text-slate-700'
                      }`}
                    >
                      <span>{lang.native}</span>
                      <span className="text-[10px] text-slate-400">{lang.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* User Profile / Auth Button */}
            {user.isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 p-1.5 pr-3 rounded-full hover:bg-slate-100 border border-slate-200 text-xs font-medium text-navy-950 transition-colors"
                >
                  <div className="w-7 h-7 rounded-full bg-teal-600 text-white flex items-center justify-center font-bold text-xs">
                    {user.name.charAt(0)}
                  </div>
                  <span className="max-w-[100px] truncate">{user.name.split(' ')[0]}</span>
                </button>

                {userDropdownOpen && (
                  <div 
                    className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-card border border-slate-200 py-2 z-50 text-xs"
                    onMouseLeave={() => setUserDropdownOpen(false)}
                  >
                    <div className="px-3 py-1.5 border-b border-slate-100 mb-1">
                      <p className="font-semibold text-navy-950">{user.name}</p>
                      <p className="text-[11px] text-slate-400 truncate">{user.email}</p>
                      <span className="inline-block mt-1 uppercase text-[9px] font-bold px-1.5 py-0.5 bg-teal-50 text-teal-700 rounded">
                        {user.role}
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        handleNavClick('dashboard');
                        setUserDropdownOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 flex items-center gap-2 hover:bg-slate-50 text-slate-700"
                    >
                      <LayoutDashboard className="w-3.5 h-3.5 text-slate-400" />
                      <span>{t.dashboard}</span>
                    </button>
                    <button
                      onClick={() => {
                        onLogout();
                        setUserDropdownOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 flex items-center gap-2 hover:bg-rose-50 text-rose-600 transition-colors"
                    >
                      <LogOut className="w-3.5 h-3.5 text-rose-500" />
                      <span>{t.sign_out}</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="text-xs font-semibold text-slate-700 hover:text-navy-900 px-3 py-2 rounded-lg hover:bg-slate-50 transition-colors"
              >
                {t.login_signup}
              </button>
            )}

            {/* Prominent CTA Button */}
            <button
              onClick={() => handleNavClick('ai-assistant')}
              className="bg-gradient-to-r from-navy-900 to-navy-800 hover:from-teal-700 hover:to-teal-800 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-sm hover:shadow-md transition-all flex items-center gap-1.5 group"
            >
              <span>{t.get_help_cta}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="p-2 text-slate-600 rounded-lg hover:bg-slate-100"
              title="Language"
            >
              <Globe className="w-5 h-5 text-teal-600" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-2 animate-in slide-in-from-top duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Navigation</span>
            <div className="flex gap-2">
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLanguage(l.code)}
                  className={`text-xs px-2 py-1 rounded font-semibold ${language === l.code ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-700'}`}
                >
                  {l.native}
                </button>
              ))}
            </div>
          </div>

          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = currentTab === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between ${
                  isActive
                    ? 'bg-teal-50 text-teal-800 font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-teal-600' : 'text-slate-400'}`} />
                  <span>{link.label}</span>
                </div>
                {link.badge && (
                  <span className="text-[10px] font-bold bg-teal-500 text-white px-2 py-0.5 rounded-full">
                    {link.badge}
                  </span>
                )}
              </button>
            );
          })}

          <div className="pt-4 border-t border-slate-100 space-y-2">
            {user.isAuthenticated ? (
              <div className="flex items-center justify-between px-3 py-2 bg-slate-50 rounded-xl">
                <div>
                  <p className="text-xs font-semibold text-navy-950">{user.name}</p>
                  <p className="text-[10px] text-slate-400">{user.email}</p>
                </div>
                <button
                  onClick={onLogout}
                  className="text-xs text-rose-600 font-medium hover:underline"
                >
                  {t.sign_out}
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth();
                }}
                className="w-full py-2.5 text-center text-sm font-semibold text-navy-950 bg-slate-100 rounded-xl hover:bg-slate-200"
              >
                {t.login_signup}
              </button>
            )}

            <button
              onClick={() => handleNavClick('ai-assistant')}
              className="w-full py-3 text-center text-sm font-semibold text-white bg-gradient-to-r from-navy-900 to-teal-700 rounded-xl shadow-md flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-teal-300" />
              <span>{t.get_help_cta}</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
