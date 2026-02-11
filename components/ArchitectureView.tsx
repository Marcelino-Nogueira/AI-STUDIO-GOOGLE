
import React from 'react';
import { Language, translations } from '../translations';

interface Props {
  lang: Language;
}

const ArchitectureView: React.FC<Props> = ({ lang }) => {
  const t = translations[lang].architecture;

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <header className="flex justify-between items-start">
        <div>
          <h2 className="text-3xl font-bold mb-2">{t.title}</h2>
          <p className="text-gray-400">{t.subtitle}</p>
        </div>
        <div className="px-4 py-2 bg-emerald-500/10 text-emerald-400 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-500/20">
          Tier: Flash Efficiency Optimized
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {t.tiers.map((tier, i) => (
          <div key={i} className="glass-card p-6 rounded-3xl border-t-2 border-indigo-600/30 group hover:neon-border transition-all">
            <h4 className="text-xl font-bold mb-4 group-hover:text-indigo-400 transition-colors">{tier.title}</h4>
            <ul className="space-y-3">
              {tier.items.map((item, j) => (
                <li key={j} className="flex items-center gap-2 text-sm text-gray-400">
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="glass-card p-10 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
           <svg className="w-32 h-32 text-indigo-500" fill="currentColor" viewBox="0 0 20 20"><path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 10-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1a1 1 0 112 0v1a1 1 0 11-2 0zM13.536 14.95a1 1 0 011.414 1.414l-.707.707a1 1 0 01-1.414-1.414l.707-.707zM6.464 18.95a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414l-.707.707z" /></svg>
        </div>
        <h3 className="text-2xl font-bold mb-6 relative z-10">{t.pipelineTitle}</h3>
        <div className="space-y-8 relative z-10">
          {t.steps.map((step, i) => (
            <Step key={i} num={`0${i+1}`} title={step.title} desc={step.desc} />
          ))}
        </div>
      </div>
    </div>
  );
};

const Step: React.FC<{ num: string, title: string, desc: string }> = ({ num, title, desc }) => (
  <div className="flex gap-6 items-start group">
    <div className="text-3xl font-black text-indigo-600/20 group-hover:text-indigo-600/40 transition-colors">{num}</div>
    <div>
      <h5 className="text-lg font-bold group-hover:text-indigo-400 transition-colors">{title}</h5>
      <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
    </div>
  </div>
);

export default ArchitectureView;
