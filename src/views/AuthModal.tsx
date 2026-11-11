import React, { useState } from 'react';
import { Scale, X, Lock, Mail, User, CheckCircle2 } from 'lucide-react';
import { UserProfile, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface AuthModalProps {
  language: Language;
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: UserProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ language, isOpen, onClose, onLoginSuccess }) => {
  const t = TRANSLATIONS[language].auth;

  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState<UserProfile['role']>('citizen');
  const [state, setState] = useState('Karnataka');
  const [city, setCity] = useState('Bengaluru');
  const [forgotSent, setForgotSent] = useState(false);

  if (!isOpen) return null;

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (mode === 'forgot') {
      setForgotSent(true);
      return;
    }

    const authenticatedUser: UserProfile = {
      id: `usr-${Date.now()}`,
      name: name.trim() || (email.split('@')[0].toUpperCase() || 'Citizen User'),
      email: email || 'citizen@example.in',
      phone: phone || '+91 98765 43210',
      role: role,
      state: state,
      city: city,
      isAuthenticated: true
    };

    onLoginSuccess(authenticatedUser);
    onClose();
  };

  const handleQuickDemoLogin = (demoRole: UserProfile['role'], demoName: string, demoEmail: string) => {
    const demoUser: UserProfile = {
      id: `demo-${demoRole}`,
      name: demoName,
      email: demoEmail,
      phone: '+91 98450 12345',
      role: demoRole,
      state: 'Karnataka',
      city: 'Bengaluru',
      pinCode: '560038',
      isAuthenticated: true
    };
    onLoginSuccess(demoUser);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-navy-950/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-6 shadow-elevated border border-slate-200 relative">
        
        <button
          onClick={onClose}
          className="absolute right-4 top-4 p-1 rounded-xl text-slate-400 hover:text-navy-950 hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-2">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-navy-900 to-teal-700 text-white flex items-center justify-center mx-auto shadow-md">
            <Scale className="w-6 h-6 text-teal-300" />
          </div>
          <h2 className="text-xl font-bold text-navy-950">
            {mode === 'login' ? t.signin_title : mode === 'signup' ? t.signup_title : t.reset_title}
          </h2>
          <p className="text-xs text-slate-500">
            {mode === 'login' 
              ? t.signin_desc
              : mode === 'signup'
              ? t.signup_desc
              : t.reset_desc}
          </p>
        </div>

        {/* Quick Demo Logins */}
        <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200/80 space-y-2">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block text-center">
            {t.demo_profiles}
          </span>
          <div className="grid grid-cols-3 gap-1.5 text-[10px]">
            <button
              type="button"
              onClick={() => handleQuickDemoLogin('tenant', 'Ananya Deshmukh', 'ananya.tenant@example.in')}
              className="p-1.5 bg-white hover:bg-teal-50 border border-slate-200 rounded-lg font-semibold text-navy-950 hover:text-teal-700 transition-colors truncate"
            >
              {t.tenant}
            </button>
            <button
              type="button"
              onClick={() => handleQuickDemoLogin('student', 'Rohan Verma', 'rohan.student@example.in')}
              className="p-1.5 bg-white hover:bg-teal-50 border border-slate-200 rounded-lg font-semibold text-navy-950 hover:text-teal-700 transition-colors truncate"
            >
              {t.student}
            </button>
            <button
              type="button"
              onClick={() => handleQuickDemoLogin('employee', 'Vikram Sen', 'vikram.work@example.in')}
              className="p-1.5 bg-white hover:bg-teal-50 border border-slate-200 rounded-lg font-semibold text-navy-950 hover:text-teal-700 transition-colors truncate"
            >
              {t.employee}
            </button>
          </div>
        </div>

        {forgotSent ? (
          <div className="text-center py-6 space-y-3">
            <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
            <h4 className="text-sm font-bold text-navy-950">Password Reset Email Dispatched</h4>
            <p className="text-xs text-slate-500">
              Check your inbox for a secure password reset link.
            </p>
            <button
              onClick={() => { setForgotSent(false); setMode('login'); }}
              className="text-xs font-semibold text-teal-700 underline"
            >
              Back to Sign In
            </button>
          </div>
        ) : (
          <form onSubmit={handleAuthSubmit} className="space-y-3.5 text-xs">
            {mode === 'signup' && (
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">{t.full_name}</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ananya Deshmukh"
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1">
              <label className="font-semibold text-slate-700 block">{t.email}</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@domain.com"
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
            </div>

            {mode !== 'forgot' && (
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label className="font-semibold text-slate-700">{t.password}</label>
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={() => setMode('forgot')}
                      className="text-[11px] text-teal-700 hover:underline"
                    >
                      {t.forgot_password}
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>
            )}

            {mode === 'signup' && (
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">{t.primary_profile}</label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as any)}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  >
                    <option value="tenant">{t.tenant}</option>
                    <option value="student">{t.student}</option>
                    <option value="employee">{t.employee}</option>
                    <option value="citizen">Citizen</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">{t.city}</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Bengaluru"
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 bg-navy-950 hover:bg-teal-700 text-white font-semibold rounded-xl text-xs shadow-sm transition-all"
            >
              {mode === 'login' ? t.signin_btn : mode === 'signup' ? t.signup_btn : t.reset_btn}
            </button>
          </form>
        )}

        <div className="text-center pt-2 border-t border-slate-100 text-xs text-slate-500">
          {mode === 'login' ? (
            <p>
              {t.no_account}{' '}
              <button
                type="button"
                onClick={() => setMode('signup')}
                className="font-bold text-teal-700 hover:underline"
              >
                Sign Up
              </button>
            </p>
          ) : (
            <p>
              {t.have_account}{' '}
              <button
                type="button"
                onClick={() => setMode('login')}
                className="font-bold text-teal-700 hover:underline"
              >
                Sign In
              </button>
            </p>
          )}
        </div>

      </div>
    </div>
  );
};
