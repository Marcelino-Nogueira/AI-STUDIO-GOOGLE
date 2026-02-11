
import React, { useState, useEffect } from 'react';
import { AppSection, User, HistoricalImage, AIConfig, GenerationLevel } from './types';
import { Language, translations } from './translations';
import Dashboard from './components/Dashboard';
import VisualAnalysisView from './components/VisualAnalysisView';
import GenerationView from './components/GenerationView';
import HistoryView from './components/HistoryView';
import SystemSettingsView from './components/SystemSettingsView';
import ArchitectureView from './components/ArchitectureView';
import MonetizationView from './components/MonetizationView';
import RoadmapView from './components/RoadmapView';
import LoginView from './components/LoginView';
import AdminView from './components/AdminView';
import AccountSettingsView from './components/AccountSettingsView';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<AppSection>(AppSection.Dashboard);
  const [lang, setLang] = useState<Language>('pt');
  const [user, setUser] = useState<User | null>(null);
  const [history, setHistory] = useState<HistoricalImage[]>([]);
  
  // Novo estado simplificado (Removido BYO API)
  const [aiConfig, setAIConfig] = useState<AIConfig>(() => {
    const saved = localStorage.getItem('visualclone_aiconfig');
    return saved ? JSON.parse(saved) : {
      selectedLevel: 'flash',
      autoOptimize: true
    };
  });

  const t = translations[lang];

  useEffect(() => {
    localStorage.setItem('visualclone_aiconfig', JSON.stringify(aiConfig));
  }, [aiConfig]);

  useEffect(() => {
    const savedHistory = localStorage.getItem('visualclone_history');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Failed to load history", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('visualclone_history', JSON.stringify(history));
  }, [history]);

  const addToHistory = (item: HistoricalImage) => {
    if (user) {
      const costs: Record<GenerationLevel, number> = { 'flash': 1, 'pro': 5, 'ultra': 12, 'smart': 3 };
      const cost = costs[item.request.level] || 1;
      
      if (user.credits < cost) {
        alert("Créditos insuficientes! Faça um upgrade para continuar criando.");
        return;
      }
      setUser({...user, credits: user.credits - cost});
    }
    setHistory(prev => [item, ...prev]);
  };

  const handleLogout = () => {
    setUser(null);
    setActiveSection(AppSection.Dashboard);
  };

  if (!user) return <LoginView lang={lang} onLogin={setUser} />;

  return (
    <div className="flex min-h-screen bg-gray-950 text-white selection:bg-indigo-500/30">
      <aside className="w-72 border-r border-white/5 flex flex-col fixed h-full bg-gray-950 z-20">
        <div className="p-8 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-pink-600 flex items-center justify-center font-black text-2xl shadow-xl">V</div>
          <span className="font-black text-xl">VisualClone</span>
        </div>
        <nav className="flex-1 px-5 py-4 space-y-2 overflow-y-auto">
          {translations[lang].nav && Object.entries(translations[lang].nav).map(([key, label]) => {
            const section = key === 'vision' ? AppSection.Dashboard : 
                          key === 'dna' ? AppSection.Analysis :
                          key === 'generator' ? AppSection.Generation :
                          key === 'history' ? AppSection.History :
                          key === 'settings' ? AppSection.SystemSettings : 
                          key === 'account' ? AppSection.Account : null;
            
            if (!section) return null;

            return (
              <button
                key={section}
                onClick={() => setActiveSection(section)}
                className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all ${activeSection === section ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-600/20' : 'text-gray-500 hover:text-gray-200'}`}
              >
                <span className="font-bold text-sm">{label as string}</span>
              </button>
            );
          })}
        </nav>
        
        <div className="p-6 border-t border-white/5">
          <div className="p-4 bg-gray-900 rounded-2xl border border-white/5 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center">
              <span className="text-[9px] font-black uppercase text-gray-500 tracking-widest">Neural Engine</span>
              <span className="text-[9px] font-black px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400">
                {aiConfig.autoOptimize ? 'SMART' : aiConfig.selectedLevel.toUpperCase()}
              </span>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-sm font-bold shadow-lg shadow-indigo-600/20">
                {user.name[0]}
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="text-[11px] font-bold truncate text-gray-200">{user.name}</p>
                <p className="text-[9px] text-gray-500 font-black">{user.credits} CRÉDITOS</p>
              </div>
            </div>

            {/* Ações Rápidas do Usuário */}
            <div className="flex gap-2 pt-2 border-t border-white/5">
              <button 
                onClick={() => setActiveSection(AppSection.Account)}
                title={translations[lang].account.title}
                className={`flex-1 p-2 rounded-lg border border-white/5 transition-all flex items-center justify-center gap-2 ${activeSection === AppSection.Account ? 'bg-indigo-600/20 text-indigo-400' : 'bg-gray-950 text-gray-500 hover:text-white'}`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /></svg>
              </button>
              <button 
                onClick={handleLogout}
                title={translations[lang].account.logoutBtn}
                className="flex-1 p-2 rounded-lg border border-red-500/10 bg-gray-950 text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-all flex items-center justify-center"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
              </button>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 ml-72 p-10 overflow-y-auto min-h-screen">
        <div className="max-w-7xl mx-auto pb-20">
          {activeSection === AppSection.Dashboard && <Dashboard lang={lang} />}
          {activeSection === AppSection.Analysis && <VisualAnalysisView lang={lang} aiConfig={aiConfig} />}
          {activeSection === AppSection.Generation && (
            <GenerationView 
              lang={lang} 
              onSaveToHistory={addToHistory} 
              history={history}
              aiConfig={aiConfig}
            />
          )}
          {activeSection === AppSection.History && (
            <HistoryView 
              lang={lang} 
              history={history} 
              onToggleFavorite={id => setHistory(h => h.map(i => i.id === id ? {...i, isFavorite: !i.isFavorite} : i))}
              onUseAsTemplate={item => { setActiveSection(AppSection.Generation); sessionStorage.setItem('current_template_dna', JSON.stringify(item.dna)); }}
            />
          )}
          {activeSection === AppSection.SystemSettings && (
            <SystemSettingsView 
              lang={lang} 
              config={aiConfig} 
              user={user}
              onUpdateConfig={setAIConfig} 
            />
          )}
          {activeSection === AppSection.Account && (
            <AccountSettingsView 
              lang={lang} 
              user={user} 
              onUpdateUser={setUser}
              onLogout={handleLogout}
            />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
