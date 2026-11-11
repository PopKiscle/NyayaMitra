import React from 'react';
import { Scale, ExternalLink, ShieldCheck } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface FooterProps {
  language: Language;
  onNavigate: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ language, onNavigate }) => {
  const t = TRANSLATIONS[language].footer;
  const tNav = TRANSLATIONS[language].nav;

  return (
    <footer className="bg-navy-950 text-slate-400 text-sm border-t border-navy-900 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-navy-800/80">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-teal-600 flex items-center justify-center text-white shadow-md">
                <Scale className="w-5 h-5 text-teal-100" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white font-sans">
                Nyaya<span className="text-teal-400">Mitra</span>
              </span>
            </div>
            
            <p className="text-slate-300 text-xs sm:text-sm font-medium">
              {t.tagline}
            </p>
            
            <p className="text-xs text-slate-400 leading-relaxed pr-6">
              {t.desc}
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs text-teal-400 font-medium">
              <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0" />
              <span>{t.independent}</span>
            </div>
          </div>

          {/* Core Modules */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              {t.features_title}
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button 
                  onClick={() => onNavigate('ai-assistant')} 
                  className="hover:text-teal-300 transition-colors"
                >
                  {tNav.ai_assistant}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('know-rights')} 
                  className="hover:text-teal-300 transition-colors"
                >
                  {tNav.know_rights}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('document-assistant')} 
                  className="hover:text-teal-300 transition-colors"
                >
                  {tNav.doc_assistant}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('find-help')} 
                  className="hover:text-teal-300 transition-colors"
                >
                  {tNav.find_help}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('dashboard')} 
                  className="hover:text-teal-300 transition-colors"
                >
                  {tNav.dashboard}
                </button>
              </li>
            </ul>
          </div>

          {/* Official Indian Legal Portals */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              {t.portals_title}
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a 
                  href="https://nalsa.gov.in" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-teal-300 transition-colors"
                >
                  <span>NALSA Portal</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <a 
                  href="https://ecourts.gov.in" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-teal-300 transition-colors"
                >
                  <span>eCourts Services</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <a 
                  href="https://cybercrime.gov.in" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-teal-300 transition-colors"
                >
                  <span>Cyber Crime Portal</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <a 
                  href="https://edaakhil.nic.in" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-teal-300 transition-colors"
                >
                  <span>e-Daakhil Consumer Forum</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <a 
                  href="https://tele-law.in" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-teal-300 transition-colors"
                >
                  <span>Tele-Law India</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Helplines */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              {t.helplines_title}
            </h4>
            <div className="space-y-2 text-xs">
              <div className="bg-navy-900/80 p-2.5 rounded-lg border border-navy-800">
                <span className="text-[10px] uppercase text-teal-400 font-bold block">Free Legal Aid</span>
                <span className="text-white font-mono text-sm font-bold">15100</span> (24x7 Toll-Free)
              </div>
              <div className="bg-navy-900/80 p-2.5 rounded-lg border border-navy-800">
                <span className="text-[10px] uppercase text-amber-400 font-bold block">Cyber Fraud (MHA)</span>
                <span className="text-white font-mono text-sm font-bold">1930</span> (Golden Hour)
              </div>
              <div className="bg-navy-900/80 p-2.5 rounded-lg border border-navy-800">
                <span className="text-[10px] uppercase text-blue-400 font-bold block">Consumer Helpline</span>
                <span className="text-white font-mono text-sm font-bold">1915</span> (National NCH)
              </div>
            </div>
          </div>

        </div>

        {/* Legal Disclaimer Box */}
        <div className="my-8 p-4 rounded-xl bg-navy-900/70 border border-navy-800 text-xs text-slate-400 leading-relaxed">
          <p className="font-semibold text-slate-300 mb-1">
            {t.disclaimer_title}
          </p>
          <p>
            {t.disclaimer_text}
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4 pt-4">
          <p>© {new Date().getFullYear()} NyayaMitra. {t.rights_reserved}</p>
          <div className="flex items-center gap-6">
            <button onClick={() => onNavigate('about')} className="hover:text-slate-300 transition-colors">Privacy Policy</button>
            <button onClick={() => onNavigate('about')} className="hover:text-slate-300 transition-colors">Terms of Use</button>
            <button onClick={() => onNavigate('about')} className="hover:text-slate-300 transition-colors">Disclaimer</button>
            <button onClick={() => onNavigate('about')} className="hover:text-slate-300 transition-colors">{tNav.about}</button>
          </div>
        </div>

      </div>
    </footer>
  );
};
