import React, { useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface DisclaimerBannerProps {
  language: Language;
}

export const DisclaimerBanner: React.FC<DisclaimerBannerProps> = ({ language }) => {
  const [dismissed, setDismissed] = useState(false);
  const t = TRANSLATIONS[language].disclaimer;

  if (dismissed) return null;

  return (
    <div className="bg-navy-950 text-slate-300 border-b border-navy-800 text-xs px-4 py-2.5 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0" />
          <p className="leading-tight">
            <strong className="text-white font-medium">{t.banner_bold}</strong> {t.banner_text} <strong className="text-teal-300">{t.nalsa_bold}</strong>.
          </p>
        </div>
        <button
          onClick={() => setDismissed(true)}
          className="text-slate-400 hover:text-white p-1 rounded-md transition-colors shrink-0"
          title="Dismiss disclaimer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
