
import React, { useState, useEffect } from 'react';
import { Language, translations } from '../translations';
import { AIConfig, GenerationLevel, User } from '../types';

interface Props {
  lang: Language;
  config: AIConfig;
  user: User;
  onUpdateConfig: (newConfig: AIConfig) => void;
}

const SystemSettingsView: React.FC<Props> = ({ lang, config, user, onUpdateConfig }) => {
  const t = translations[lang].settings;
  const [localConfig, setLocalConfig] = useState<AIConfig>(config);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    onUpdateConfig(localConfig);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const isLocked = (level: GenerationLevel) => {
    if (level === 'ultra' && user.plan !== 'Enterprise') return true;
    if (level === 'pro' && user.plan === 'Free') return true;
    return false;
  };

  const getRequiredPlan = (level: GenerationLevel) => {
    if (level === 'ultra') return 'Enterprise';
    if (level === 'pro') return 'Pro';
    return '';
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in duration-700">
      <header className="space-y-2">
        <h2 className="text-4xl font-black tracking-tight">{t.title}</h2>
        <p className="text-gray-400 font-medium">{t.subtitle}</p>
      </header>

      {/* Smart Mode Toggle - Premium Feel */}
      <section className="glass-card p-1 rounded-[2.5rem] bg-gradient-to-r from-indigo-500/20 via-pink-500/10 to-transparent">
        <div className="bg-gray-950/80 rounded-[2.4rem] p-8 flex items-center justify-between gap-8">
          <div className="flex-1 space-y-2">
            <h3 className="text-xl font-bold flex items-center gap-3">
              <span className="flex h-3 w-3 rounded-full bg-indigo-400 animate-pulse"></span>
              {t.smartModeTitle}
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">{t.smartModeDesc}</p>
          </div>
          <button 
            onClick={() => setLocalConfig({...localConfig, autoOptimize: !localConfig.autoOptimize})}
            className={`relative w-16 h-8 rounded-full transition-all duration-300 ${localConfig.autoOptimize ? 'bg-indigo-600' : 'bg-gray-800'}`}
          >
            <div className={`absolute top-1 w-6 h-6 rounded-full bg-white transition-all shadow-xl ${localConfig.autoOptimize ? 'left-9' : 'left-1'}`} />
          </button>
        </div>
      </section>

      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h3 className="text-2xl font-black">{t.engineTitle}</h3>
            <p className="text-sm text-gray-500">{t.engineSubtitle}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {(['flash', 'pro', 'ultra'] as GenerationLevel[]).map((level) => {
            const levelData = t.levels[level];
            const locked = isLocked(level);
            const active = localConfig.selectedLevel === level && !localConfig.autoOptimize;

            return (
              <button
                key={level}
                disabled={locked || localConfig.autoOptimize}
                onClick={() => setLocalConfig({...localConfig, selectedLevel: level, autoOptimize: false})}
                className={`group relative text-left p-6 rounded-[2rem] border transition-all duration-500 overflow-hidden
                  ${active ? 'bg-indigo-600/10 border-indigo-500 shadow-2xl shadow-indigo-600/10' : 'bg-gray-950 border-gray-800 hover:border-gray-700'}
                  ${locked ? 'opacity-50 grayscale' : 'opacity-100'}
                  ${localConfig.autoOptimize ? 'opacity-30' : ''}
                `}
              >
                {/* Visual Indicators */}
                <div className="space-y-4">
                  <h4 className="font-black text-lg">{levelData.name}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed min-h-[40px]">{levelData.desc}</p>
                  
                  <div className="space-y-3 pt-4 border-t border-white/5">
                    <div className="flex justify-between text-[10px] uppercase font-black text-gray-500">
                      <span>Qualidade</span>
                      <span className="text-gray-300">{levelData.quality}</span>
                    </div>
                    <div className="flex justify-between text-[10px] uppercase font-black text-gray-500">
                      <span>Custo</span>
                      <span className="text-indigo-400">{levelData.cost}</span>
                    </div>
                  </div>
                </div>

                {locked && (
                  <div className="absolute inset-0 bg-gray-950/60 backdrop-blur-[2px] flex flex-col items-center justify-center text-center p-4">
                    <svg className="w-6 h-6 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                    <p className="text-[10px] font-black uppercase text-gray-300 tracking-tighter">
                      {t.upgradeRequired} <span className="text-indigo-400">{getRequiredPlan(level)}</span>
                    </p>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col items-center gap-6 pt-10 border-t border-white/5">
        <p className="text-[10px] font-black text-gray-600 uppercase tracking-[0.3em]">
          {t.proprietaryNotice}
        </p>
        <button 
          onClick={handleSave}
          className={`px-16 py-5 rounded-2xl font-black uppercase tracking-widest transition-all transform active:scale-95 ${isSaved ? 'bg-emerald-600 text-white' : 'bg-white text-gray-950 hover:bg-indigo-50 shadow-2xl shadow-white/10'}`}
        >
          {isSaved ? 'Configurações Salvas' : t.saveBtn}
        </button>
      </div>
    </div>
  );
};

export default SystemSettingsView;
