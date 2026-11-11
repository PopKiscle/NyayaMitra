import React, { useState } from 'react';
import { 
  Scale, 
  ShieldCheck, 
  Mail, 
  Send, 
  CheckCircle2, 
  Heart, 
  Building2, 
  Award
} from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface AboutViewProps {
  language: Language;
}

export const AboutView: React.FC<AboutViewProps> = ({ language }) => {
  const t = TRANSLATIONS[language].about;

  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactSubject, setContactSubject] = useState('Feedback & Suggestions');
  const [contactMessage, setContactMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMessage) return;
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Hero Mission */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-semibold">
          <Scale className="w-3.5 h-3.5 text-teal-600" />
          <span>{t.badge}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
          {t.title}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          {t.desc}
        </p>
      </div>

      {/* Core Principles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card space-y-3">
          <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center font-bold">
            <Heart className="w-6 h-6 text-teal-600" />
          </div>
          <h3 className="text-base font-bold text-navy-950">{t.p1_title}</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            {t.p1_desc}
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card space-y-3">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold">
            <Building2 className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="text-base font-bold text-navy-950">{t.p2_title}</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            {t.p2_desc}
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card space-y-3">
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center font-bold">
            <ShieldCheck className="w-6 h-6 text-purple-600" />
          </div>
          <h3 className="text-base font-bold text-navy-950">{t.p3_title}</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            {t.p3_desc}
          </p>
        </div>

      </div>

      {/* Bar Council Compliance & Ethics */}
      <div className="bg-slate-100/80 rounded-3xl p-6 sm:p-8 border border-slate-200 space-y-4">
        <div className="flex items-center gap-3">
          <Award className="w-6 h-6 text-teal-700 shrink-0" />
          <h2 className="text-base sm:text-lg font-bold text-navy-950">
            {t.ethics_title}
          </h2>
        </div>

        <div className="text-xs text-slate-600 leading-relaxed space-y-2">
          <p>{t.ethics_desc}</p>
        </div>
      </div>

      {/* Contact Form & Office Info */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-card space-y-5">
          <h3 className="text-lg font-bold text-navy-950">{t.contact_title}</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            {t.contact_desc}
          </p>

          <div className="space-y-3 text-xs text-slate-600 pt-2">
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-teal-600 shrink-0" />
              <span>contact@nyayamitra.org.in</span>
            </div>
            <div className="flex items-center gap-3">
              <Building2 className="w-4 h-4 text-teal-600 shrink-0" />
              <span>NyayaMitra Legal-Tech Research Foundation, Bengaluru, Karnataka, India</span>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-4 h-4 text-teal-600 shrink-0" />
              <span>Open-Source Civic Access Initiative</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-card">
          {submitted ? (
            <div className="text-center py-10 space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h3 className="text-base font-bold text-navy-950">{t.thank_you_title}</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                {t.thank_you_desc}
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-4 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-xs font-semibold rounded-xl text-slate-700"
              >
                {t.send_another_btn}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <h3 className="text-base font-bold text-navy-950">{t.send_msg_title}</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">{t.your_name}</label>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">{t.email}</label>
                  <input
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="e.g. rahul@example.com"
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">{t.subject}</label>
                <select
                  value={contactSubject}
                  onChange={(e) => setContactSubject(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option value="Feedback & Suggestions">General Feedback & Suggestions</option>
                  <option value="Legal Provision Update">Report Statutory / Act Citation Update</option>
                  <option value="DLSA Information">Update District Legal Services Info</option>
                  <option value="Partnership">College Legal Clinic / NGO Collaboration</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">{t.message}</label>
                <textarea
                  required
                  rows={4}
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder="Share your thoughts, suggestions, or feedback..."
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-navy-950 hover:bg-teal-700 text-white font-semibold rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
              >
                <Send className="w-4 h-4 text-teal-400" />
                <span>{t.submit_btn}</span>
              </button>
            </form>
          )}
        </div>

      </div>

    </div>
  );
};
