import React, { useState } from 'react';
import { 
  Compass, 
  Search, 
  MapPin, 
  PhoneCall, 
  Mail, 
  ExternalLink, 
  CheckCircle2, 
  ShieldCheck, 
  Clock, 
  HelpCircle,
  X
} from 'lucide-react';
import { LEGAL_AUTHORITIES, OFFICIAL_HELPLINES, FREE_LEGAL_AID_CRITERIA } from '../data/legalAuthorities';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface FindLegalHelpViewProps {
  language: Language;
}

export const FindLegalHelpView: React.FC<FindLegalHelpViewProps> = ({ language }) => {
  const t = TRANSLATIONS[language].find_help;

  const [selectedState, setSelectedState] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterType, setFilterType] = useState<string>('all');
  const [showEligibilityModal, setShowEligibilityModal] = useState<boolean>(false);
  const [eligibilityAnswers, setEligibilityAnswers] = useState<Record<string, boolean>>({});

  const states = ['All', 'Delhi', 'Karnataka', 'Maharashtra', 'Punjab', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'West Bengal'];

  const filteredAuthorities = LEGAL_AUTHORITIES.filter((auth) => {
    const matchesState = selectedState === 'All' || auth.state === selectedState || auth.state === 'All India';
    const matchesType = filterType === 'all' || 
      (filterType === 'dlsa' && auth.type === 'DLSA') ||
      (filterType === 'nalsa' && (auth.type === 'NALSA' || auth.type === 'SLSA')) ||
      (filterType === 'free' && auth.freeLegalAidEligible);
    
    const query = searchQuery.toLowerCase();
    const matchesQuery = 
      auth.name.toLowerCase().includes(query) ||
      auth.district.toLowerCase().includes(query) ||
      auth.address.toLowerCase().includes(query) ||
      auth.pinCodesServed.some(pin => pin.includes(query));

    return matchesState && matchesType && matchesQuery;
  });

  const isEligibleForFreeAid = Object.values(eligibilityAnswers).some(val => val === true);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-semibold">
          <Compass className="w-3.5 h-3.5 text-teal-600" />
          <span>{t.badge}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
          {t.title}
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          {t.desc}
        </p>

        <div className="pt-2">
          <button
            onClick={() => setShowEligibilityModal(true)}
            className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-semibold shadow-md transition-all inline-flex items-center gap-2"
          >
            <ShieldCheck className="w-4 h-4 text-teal-200" />
            <span>{t.check_eligibility_btn}</span>
          </button>
        </div>
      </div>

      {/* Official 24x7 Helplines Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            {t.helplines_title}
          </h3>
          <span className="text-[10px] text-teal-700 font-semibold">Toll-Free • Government of India</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {OFFICIAL_HELPLINES.map((hl) => (
            <div key={hl.number} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-subtle hover:shadow-card transition-all flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                    {hl.category}
                  </span>
                  <span className="text-[10px] font-bold text-teal-700">{hl.badge}</span>
                </div>
                <div className="flex items-center gap-2">
                  <PhoneCall className="w-4 h-4 text-teal-600 shrink-0" />
                  <a href={`tel:${hl.number}`} className="text-lg font-extrabold text-navy-950 hover:text-teal-600 font-mono">
                    {hl.number}
                  </a>
                </div>
                <h4 className="text-xs font-bold text-navy-900">{hl.title}</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">{hl.description}</p>
              </div>

              <div className="pt-3 border-t border-slate-100 mt-3">
                <a
                  href={hl.portal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-semibold text-teal-700 hover:text-navy-950 flex items-center gap-1"
                >
                  <span>{t.official_website}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Search & Location Filters */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-card space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          
          <div className="md:col-span-4 space-y-1">
            <label className="text-xs font-semibold text-slate-700 block">{t.select_state}</label>
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              {states.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div className="md:col-span-5 space-y-1">
            <label className="text-xs font-semibold text-slate-700 block">{t.search_district_pin}</label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="e.g. Bengaluru, Saket, Tis Hazari, 560038, 110001..."
                className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-teal-500 placeholder-slate-400"
              />
            </div>
          </div>

          <div className="md:col-span-3 space-y-1">
            <label className="text-xs font-semibold text-slate-700 block">{t.filter_authority}</label>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="all">{t.all_authorities}</option>
              <option value="dlsa">District Legal Services (DLSA)</option>
              <option value="nalsa">National / State (NALSA/SLSA)</option>
              <option value="free">{t.free_legal_aid}</option>
            </select>
          </div>

        </div>
      </div>

      {/* Authorities Directory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAuthorities.map((auth) => (
          <div
            key={auth.id}
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-subtle hover:shadow-card hover:border-teal-300 transition-all flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider bg-teal-50 text-teal-800 border border-teal-200/80 px-2.5 py-0.5 rounded">
                  {auth.type}
                </span>
                {auth.freeLegalAidEligible && (
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    {t.free_legal_aid}
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-sm font-bold text-navy-950 line-clamp-2">
                  {auth.name}
                </h3>
                <span className="text-xs font-medium text-slate-400">
                  {auth.district}, {auth.state}
                </span>
              </div>

              <div className="space-y-2 text-xs text-slate-600">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                  <span className="text-[11px] leading-relaxed">{auth.address}</span>
                </div>

                <div className="flex items-center gap-2">
                  <PhoneCall className="w-4 h-4 text-teal-600 shrink-0" />
                  <a href={`tel:${auth.helpline.split('/')[0].trim()}`} className="text-navy-950 font-semibold hover:underline">
                    {auth.helpline}
                  </a>
                </div>

                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-teal-600 shrink-0" />
                  <a href={`mailto:${auth.email}`} className="text-slate-500 hover:text-navy-950 truncate">
                    {auth.email}
                  </a>
                </div>

                <div className="flex items-center gap-2 text-[11px] text-slate-500">
                  <Clock className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>{auth.workingHours}</span>
                </div>
              </div>

            </div>

            <div className="pt-4 border-t border-slate-100 mt-5 flex items-center justify-between">
              <a
                href={auth.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-teal-700 hover:text-navy-950 flex items-center gap-1"
              >
                <span>{t.official_website}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href="https://nalsa.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold bg-navy-950 hover:bg-teal-700 text-white px-3 py-1.5 rounded-lg shadow-sm transition-colors"
              >
                {t.apply_online}
              </a>
            </div>

          </div>
        ))}
      </div>

      {filteredAuthorities.length === 0 && (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 p-8">
          <Compass className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-navy-950">{t.no_authorities_found}</h3>
        </div>
      )}

      {/* Free Legal Aid Eligibility Modal */}
      {showEligibilityModal && (
        <div className="fixed inset-0 z-50 bg-navy-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-elevated border border-slate-200 max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-start justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700">
                  Legal Services Authorities Act, 1987
                </span>
                <h3 className="text-xl font-bold text-navy-950">
                  {t.eligibility_modal_title}
                </h3>
              </div>
              <button
                onClick={() => setShowEligibilityModal(false)}
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-navy-950"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {t.eligibility_modal_desc}
            </p>

            <div className="space-y-3">
              {FREE_LEGAL_AID_CRITERIA.map((crit) => {
                const checked = !!eligibilityAnswers[crit.id];
                return (
                  <div
                    key={crit.id}
                    onClick={() => setEligibilityAnswers({ ...eligibilityAnswers, [crit.id]: !checked })}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 ${
                      checked ? 'bg-teal-50 border-teal-400' : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => {}}
                      className="mt-1 rounded text-teal-600 focus:ring-teal-500"
                    />
                    <div className="text-xs space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-navy-950">{crit.title}</span>
                        <span className="text-[10px] text-teal-700 font-mono">({crit.lawSection})</span>
                      </div>
                      <p className="text-slate-600 text-[11px]">{crit.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className={`p-4 rounded-2xl border text-xs leading-relaxed ${
              isEligibleForFreeAid 
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-slate-50 border-slate-200 text-slate-700'
            }`}>
              {isEligibleForFreeAid ? (
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-emerald-900">{t.qualify_free_aid}</h4>
                    <p className="mt-1">
                      {t.qualify_free_aid_desc}
                    </p>
                    <div className="mt-3 flex gap-3">
                      <a
                        href="https://nalsa.gov.in"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg font-semibold inline-flex items-center gap-1"
                      >
                        <span>Apply on NALSA Portal</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-start gap-3">
                  <HelpCircle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-800">Select any criteria above to see eligibility</h4>
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setShowEligibilityModal(false)}
                className="px-5 py-2.5 bg-navy-950 hover:bg-navy-900 text-white rounded-xl text-xs font-semibold"
              >
                {t.close_btn}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
