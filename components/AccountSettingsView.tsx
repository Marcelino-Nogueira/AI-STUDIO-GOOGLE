
import React, { useState } from 'react';
import { Language, translations } from '../translations';
import { User } from '../types';

interface Props {
  lang: Language;
  user: User;
  onUpdateUser: (updatedUser: User) => void;
  onLogout: () => void;
}

const AccountSettingsView: React.FC<Props> = ({ lang, user, onUpdateUser, onLogout }) => {
  const t = translations[lang].account;
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email
  });
  const [isSaved, setIsSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({ ...user, ...formData });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="space-y-2">
        <h2 className="text-4xl font-black tracking-tight">{t.title}</h2>
        <p className="text-gray-400 font-medium">{t.subtitle}</p>
      </header>

      <div className="glass-card p-10 rounded-[2.5rem] border border-white/5 space-y-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-black text-gray-500 uppercase tracking-widest">{t.nameLabel}</label>
            <input 
              type="text" 
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-gray-950 border border-gray-800 rounded-2xl px-6 py-4 focus:outline-none focus:border-indigo-600 text-sm font-medium transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black text-gray-500 uppercase tracking-widest">{t.emailLabel}</label>
            <input 
              type="email" 
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-gray-950 border border-gray-800 rounded-2xl px-6 py-4 focus:outline-none focus:border-indigo-600 text-sm font-medium transition-all"
            />
          </div>

          <div className="pt-4">
            <button 
              type="submit"
              className={`w-full py-5 rounded-2xl font-black text-sm uppercase tracking-widest transition-all transform active:scale-95 ${isSaved ? 'bg-emerald-600 text-white' : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-2xl shadow-indigo-600/20'}`}
            >
              {isSaved ? t.successMsg : t.saveBtn}
            </button>
          </div>
        </form>

        <div className="pt-8 border-t border-white/5">
          <button 
            onClick={onLogout}
            className="w-full py-4 rounded-2xl border border-red-500/20 text-red-400 hover:bg-red-500/10 font-bold text-sm uppercase tracking-widest transition-all"
          >
            {t.logoutBtn}
          </button>
        </div>
      </div>

      <div className="p-8 bg-indigo-600/5 rounded-3xl border border-indigo-500/10 flex items-center justify-between">
        <div>
          <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Status do Plano</p>
          <p className="text-lg font-bold text-indigo-400">{user.plan} Active</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Créditos</p>
          <p className="text-2xl font-black">{user.credits}</p>
        </div>
      </div>
    </div>
  );
};

export default AccountSettingsView;
