import React from 'react';
import { 
  Sparkles, 
  BookOpen, 
  FileText, 
  Compass, 
  ArrowRight, 
  CheckCircle2, 
  ChevronRight,
  PhoneCall
} from 'lucide-react';
import { LEGAL_TOPICS } from '../data/legalTopics';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface HomeViewProps {
  language: Language;
  onNavigate: (tab: string, topicId?: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ language, onNavigate }) => {
  const t = TRANSLATIONS[language].home;
  const tHelpline = TRANSLATIONS[language].helplines;

  return (
    <div className="space-y-20 pb-20">
      
      {/* Helpline Bar */}
      <div className="bg-slate-100/90 border-b border-slate-200/80 py-2.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-700 font-semibold">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span>{tHelpline.banner_title}</span>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
            <a href="tel:15100" className="flex items-center gap-1.5 text-navy-900 hover:text-teal-700">
              <span className="font-bold text-teal-700">15100</span> {tHelpline.nalsa}
            </a>
            <span className="text-slate-300">|</span>
            <a href="tel:1930" className="flex items-center gap-1.5 text-navy-900 hover:text-teal-700">
              <span className="font-bold text-amber-600">1930</span> {tHelpline.cyber}
            </a>
            <span className="text-slate-300">|</span>
            <a href="tel:1915" className="flex items-center gap-1.5 text-navy-900 hover:text-teal-700">
              <span className="font-bold text-blue-600">1915</span> {tHelpline.consumer}
            </a>
            <span className="text-slate-300">|</span>
            <a href="tel:181" className="flex items-center gap-1.5 text-navy-900 hover:text-teal-700">
              <span className="font-bold text-purple-600">181</span> {tHelpline.women}
            </a>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headlines & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50 border border-teal-200/60 text-teal-800 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-teal-600" />
              <span>{t.hero_badge}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-navy-950 tracking-tight leading-[1.15]">
              {t.hero_title_1} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-teal-700 to-navy-800">
                {t.hero_title_2}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
              {t.hero_desc}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => onNavigate('ai-assistant')}
                className="px-6 py-3.5 rounded-xl bg-navy-950 hover:bg-navy-900 text-white font-semibold text-sm sm:text-base shadow-lg shadow-navy-950/15 hover:shadow-xl transition-all flex items-center gap-2 group"
              >
                <Sparkles className="w-4 h-4 text-teal-400 group-hover:scale-110 transition-transform" />
                <span>{t.hero_cta_ai}</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => onNavigate('know-rights')}
                className="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-navy-950 font-semibold text-sm sm:text-base border border-slate-300/80 shadow-sm hover:shadow transition-all flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4 text-teal-600" />
                <span>{t.hero_cta_rights}</span>
              </button>
            </div>

            {/* Micro Trust Points */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-200/80 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span className="font-medium">{t.trust_verified}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span className="font-medium">{t.trust_free}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span className="font-medium">{t.trust_nalsa}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive AI Assistant Mockup */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              <div className="absolute -top-6 -left-6 w-64 h-64 bg-teal-200/40 rounded-full blur-3xl -z-10"></div>
              <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-blue-200/40 rounded-full blur-3xl -z-10"></div>

              {/* Mockup Card */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-elevated overflow-hidden">
                
                {/* Window Header */}
                <div className="bg-navy-950 px-4 py-3 flex items-center justify-between text-white border-b border-navy-900">
                  <div className="flex items-center gap-2.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-rose-500"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                    <span className="text-xs font-semibold text-slate-300 ml-1">{t.mockup_title}</span>
                  </div>
                  <span className="text-[10px] font-mono bg-teal-900/60 text-teal-300 px-2 py-0.5 rounded border border-teal-700/50">
                    {t.mockup_live}
                  </span>
                </div>

                {/* Chat Preview Body */}
                <div className="p-4 sm:p-5 space-y-4 bg-slate-50/70 text-xs">
                  
                  {/* User Message */}
                  <div className="flex items-start justify-end gap-2">
                    <div className="bg-navy-900 text-white p-3 rounded-2xl rounded-tr-none max-w-[85%] shadow-sm">
                      <p className="font-medium">{t.mockup_user_msg}</p>
                      <span className="text-[9px] text-slate-300 block text-right mt-1">Today 10:14 AM</span>
                    </div>
                  </div>

                  {/* Assistant Message */}
                  <div className="flex items-start gap-2">
                    <div className="w-7 h-7 rounded-lg bg-teal-600 text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-sm">
                      NM
                    </div>
                    <div className="bg-white border border-slate-200 p-3.5 rounded-2xl rounded-tl-none max-w-[90%] shadow-card space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2 py-0.5 rounded">
                          {t.mockup_tag}
                        </span>
                        <span className="text-[10px] text-slate-400">Verified Citation</span>
                      </div>

                      <p className="text-slate-800 font-semibold">
                        {t.mockup_understanding}
                      </p>
                      <p className="text-slate-600 text-[11px] leading-relaxed">
                        {t.mockup_desc}
                      </p>

                      <div className="bg-slate-50 p-2 rounded-lg border border-slate-100 text-[10px] space-y-1">
                        <div className="text-navy-900 font-bold">{t.mockup_provisions}</div>
                        <div className="text-slate-600">{t.mockup_prov1}</div>
                        <div className="text-slate-600">{t.mockup_prov2}</div>
                      </div>

                      <div className="pt-1 flex items-center justify-between">
                        <span className="text-[10px] font-semibold text-teal-700 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-teal-600" />
                          {t.mockup_checklist_ready}
                        </span>
                        <button
                          onClick={() => onNavigate('ai-assistant')}
                          className="text-[11px] font-bold text-teal-700 hover:text-navy-900 flex items-center gap-1 underline underline-offset-2"
                        >
                          {t.mockup_full_brief} <ChevronRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Suggested Quick Prompt Pill */}
                  <div className="flex items-center gap-2 pt-1 overflow-x-auto no-scrollbar">
                    <button
                      onClick={() => onNavigate('ai-assistant')}
                      className="text-[10px] bg-white border border-teal-200 text-teal-800 hover:bg-teal-50 px-2.5 py-1 rounded-full whitespace-nowrap shadow-xs transition-colors"
                    >
                      {t.mockup_prompt_pill}
                    </button>
                  </div>

                </div>

                {/* Input Simulation Bar */}
                <div 
                  onClick={() => onNavigate('ai-assistant')}
                  className="p-3 bg-white border-t border-slate-200 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors"
                >
                  <span className="text-xs text-slate-400 pl-2">{t.mockup_placeholder}</span>
                  <div className="w-7 h-7 rounded-lg bg-teal-600 text-white flex items-center justify-center">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Quick Access Section: 4 Interactive Service Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold text-teal-700 uppercase tracking-widest">
            {t.services_badge}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950 mt-1">
            {t.services_title}
          </h2>
          <p className="text-slate-600 text-sm mt-2">
            {t.services_desc}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1 */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-card hover:shadow-elevated transition-all flex flex-col justify-between group hover:-translate-y-1">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center group-hover:bg-teal-600 group-hover:text-white transition-colors">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-navy-950 group-hover:text-teal-700 transition-colors">
                {t.s1_title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t.s1_desc}
              </p>
            </div>
            <button
              onClick={() => onNavigate('ai-assistant')}
              className="mt-6 w-full py-2.5 px-3 rounded-xl bg-slate-50 hover:bg-teal-50 text-navy-900 hover:text-teal-800 text-xs font-bold border border-slate-200/80 flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>{t.s1_btn}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-card hover:shadow-elevated transition-all flex flex-col justify-between group hover:-translate-y-1">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-navy-950 group-hover:text-blue-700 transition-colors">
                {t.s2_title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t.s2_desc}
              </p>
            </div>
            <button
              onClick={() => onNavigate('document-assistant')}
              className="mt-6 w-full py-2.5 px-3 rounded-xl bg-slate-50 hover:bg-blue-50 text-navy-900 hover:text-blue-800 text-xs font-bold border border-slate-200/80 flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>{t.s2_btn}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-card hover:shadow-elevated transition-all flex flex-col justify-between group hover:-translate-y-1">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center group-hover:bg-amber-600 group-hover:text-white transition-colors">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-navy-950 group-hover:text-amber-700 transition-colors">
                {t.s3_title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t.s3_desc}
              </p>
            </div>
            <button
              onClick={() => onNavigate('know-rights')}
              className="mt-6 w-full py-2.5 px-3 rounded-xl bg-slate-50 hover:bg-amber-50 text-navy-900 hover:text-amber-800 text-xs font-bold border border-slate-200/80 flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>{t.s3_btn}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Card 4 */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-card hover:shadow-elevated transition-all flex flex-col justify-between group hover:-translate-y-1">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center group-hover:bg-purple-600 group-hover:text-white transition-colors">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-navy-950 group-hover:text-purple-700 transition-colors">
                {t.s4_title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t.s4_desc}
              </p>
            </div>
            <button
              onClick={() => onNavigate('find-help')}
              className="mt-6 w-full py-2.5 px-3 rounded-xl bg-slate-50 hover:bg-purple-50 text-navy-900 hover:text-purple-800 text-xs font-bold border border-slate-200/80 flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>{t.s4_btn}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </section>

      {/* How It Works: 4-Step Process */}
      <section className="bg-navy-950 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold text-teal-400 uppercase tracking-widest">
              {t.how_badge}
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight mt-1">
              {t.how_title}
            </h2>
            <p className="text-slate-300 text-sm mt-2">
              {t.how_desc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            
            <div className="bg-navy-900/80 border border-navy-800 p-6 rounded-2xl relative space-y-3">
              <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 border border-teal-500/30 flex items-center justify-center font-bold text-sm">
                01
              </div>
              <h3 className="text-base font-bold text-white">{t.step1_title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {t.step1_desc}
              </p>
            </div>

            <div className="bg-navy-900/80 border border-navy-800 p-6 rounded-2xl relative space-y-3">
              <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 border border-teal-500/30 flex items-center justify-center font-bold text-sm">
                02
              </div>
              <h3 className="text-base font-bold text-white">{t.step2_title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {t.step2_desc}
              </p>
            </div>

            <div className="bg-navy-900/80 border border-navy-800 p-6 rounded-2xl relative space-y-3">
              <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 border border-teal-500/30 flex items-center justify-center font-bold text-sm">
                03
              </div>
              <h3 className="text-base font-bold text-white">{t.step3_title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {t.step3_desc}
              </p>
            </div>

            <div className="bg-navy-900/80 border border-navy-800 p-6 rounded-2xl relative space-y-3">
              <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 border border-teal-500/30 flex items-center justify-center font-bold text-sm">
                04
              </div>
              <h3 className="text-base font-bold text-white">{t.step4_title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {t.step4_desc}
              </p>
            </div>

          </div>

          <div className="mt-12 text-center">
            <button
              onClick={() => onNavigate('ai-assistant')}
              className="px-6 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-navy-950 font-bold text-sm shadow-md transition-all inline-flex items-center gap-2"
            >
              <span>{t.step_try_btn}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

      {/* Popular Legal Topics Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-bold text-teal-700 uppercase tracking-widest">
              {t.topics_badge}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950 mt-1">
              {t.topics_title}
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              {t.topics_desc}
            </p>
          </div>

          <button
            onClick={() => onNavigate('know-rights')}
            className="text-xs font-bold text-teal-700 hover:text-navy-900 flex items-center gap-1.5 py-2 px-3 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <span>{t.view_all_topics}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {LEGAL_TOPICS.map((topic) => (
            <div
              key={topic.id}
              onClick={() => onNavigate('know-rights', topic.id)}
              className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-subtle hover:shadow-card hover:border-teal-300 transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 group-hover:bg-teal-50 group-hover:text-teal-700 px-2.5 py-1 rounded-md transition-colors">
                    {topic.badge}
                  </span>
                  <span className="text-[10px] text-slate-400">
                    Updated {topic.lastUpdated}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-navy-950 group-hover:text-teal-700 transition-colors line-clamp-2">
                  {topic.title}
                </h3>

                <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
                  {topic.shortSummary}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between text-xs font-semibold text-teal-700 group-hover:text-navy-900">
                <span>{t.read_rights}</span>
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why NyayaMitra? */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-slate-100 via-white to-teal-50/50 rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-card">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-bold text-teal-700 uppercase tracking-widest">
                {t.why_badge}
              </span>
              <h2 className="text-3xl font-extrabold text-navy-950 tracking-tight">
                {t.why_title}
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                {t.why_desc}
              </p>

              <div className="pt-2">
                <button
                  onClick={() => onNavigate('about')}
                  className="text-xs font-bold text-teal-700 hover:text-navy-900 flex items-center gap-1.5"
                >
                  <span>{t.why_learn_more}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-subtle space-y-2">
                <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center font-bold">
                  <CheckCircle2 className="w-4 h-4 text-teal-600" />
                </div>
                <h4 className="text-sm font-bold text-navy-950">{t.why_simple_title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {t.why_simple_desc}
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-subtle space-y-2">
                <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center font-bold">
                  <Sparkles className="w-4 h-4 text-teal-600" />
                </div>
                <h4 className="text-sm font-bold text-navy-950">{t.why_ai_title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {t.why_ai_desc}
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-subtle space-y-2">
                <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center font-bold">
                  <CheckCircle2 className="w-4 h-4 text-teal-600" />
                </div>
                <h4 className="text-sm font-bold text-navy-950">{t.why_multi_title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {t.why_multi_desc}
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-subtle space-y-2">
                <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center font-bold">
                  <FileText className="w-4 h-4 text-teal-600" />
                </div>
                <h4 className="text-sm font-bold text-navy-950">{t.why_doc_title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {t.why_doc_desc}
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Official Legal Aid Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border border-slate-200 rounded-3xl p-8 bg-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-subtle">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-navy-950">
                {t.eligibility_title}
              </h3>
              <p className="text-xs text-slate-600 mt-1 max-w-xl">
                {t.eligibility_desc}
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('find-help')}
            className="px-5 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-xs whitespace-nowrap shadow-sm hover:shadow transition-all shrink-0"
          >
            {t.eligibility_btn}
          </button>
        </div>
      </section>

    </div>
  );
};
