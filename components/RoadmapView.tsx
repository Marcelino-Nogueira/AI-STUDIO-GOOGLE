
import React from 'react';
import { Language, translations } from '../translations';

interface Props {
  lang: Language;
}

const RoadmapView: React.FC<Props> = ({ lang }) => {
  const t = translations[lang].roadmap;

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <header>
        <h2 className="text-3xl font-bold mb-2">{t.title}</h2>
        <p className="text-gray-400">{t.subtitle}</p>
      </header>

      <div className="relative border-l-2 border-gray-800 ml-4 pl-10 space-y-12 py-4">
        {t.milestones.map((m, i) => (
          <div key={i} className="relative">
            <div className="absolute -left-[51px] top-1 w-5 h-5 bg-indigo-600 rounded-full border-4 border-gray-950 shadow-[0_0_10px_rgba(79,70,229,0.5)]"></div>
            <div className="glass-card p-6 rounded-3xl hover:border-indigo-500/30 transition-all">
              <h4 className="text-xl font-bold mb-4 text-indigo-400">{m.phase}</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {m.goals.map((goal, j) => (
                  <div key={j} className="flex items-center gap-3 text-sm text-gray-300">
                    <span className="w-1 h-1 bg-gray-500 rounded-full"></span>
                    {goal}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RoadmapView;
