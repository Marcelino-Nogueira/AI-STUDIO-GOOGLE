
import React, { useState } from 'react';
import { Language, translations } from '../translations';
import { HistoricalImage } from '../types';

interface Props {
  lang: Language;
  history: HistoricalImage[];
  onToggleFavorite: (id: string) => void;
  onUseAsTemplate: (image: HistoricalImage) => void;
}

const HistoryView: React.FC<Props> = ({ lang, history, onToggleFavorite, onUseAsTemplate }) => {
  const t = translations[lang].history;
  const tGen = translations[lang].generator;
  const [filter, setFilter] = useState<'all' | 'favorites'>('all');

  const filteredHistory = filter === 'all' 
    ? history 
    : history.filter(item => item.isFavorite);

  return (
    <div className="space-y-10 animate-in slide-in-from-top-4 duration-700">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-black mb-2">{t.title}</h2>
          <p className="text-gray-400">{t.subtitle}</p>
        </div>
        <div className="flex bg-gray-900 border border-white/5 rounded-2xl p-1">
          <button 
            onClick={() => setFilter('all')}
            className={`px-6 py-2 rounded-xl text-xs font-bold transition-all ${filter === 'all' ? 'bg-indigo-600 text-white' : 'text-gray-500 hover:text-gray-300'}`}
          >
            {t.allImages}
          </button>
          <button 
            onClick={() => setFilter('favorites')}
            className={`px-6 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${filter === 'favorites' ? 'bg-pink-600 text-white' : 'text-gray-500 hover:text-gray-300'}`}
          >
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" /></svg>
            {t.favoritesOnly}
          </button>
        </div>
      </header>

      {filteredHistory.length === 0 ? (
        <div className="glass-card rounded-[3rem] p-20 flex flex-col items-center justify-center text-center space-y-6">
          <div className="w-24 h-24 bg-gray-900 rounded-3xl flex items-center justify-center border border-white/5 shadow-inner">
             <svg className="w-12 h-12 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
          </div>
          <p className="text-gray-500 max-w-xs">{t.emptyState}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredHistory.map((item) => (
            <div key={item.id} className="glass-card rounded-3xl overflow-hidden group border border-white/5 hover:border-indigo-500/30 transition-all flex flex-col shadow-lg">
              <div className="relative aspect-square overflow-hidden bg-gray-900">
                <img src={item.url} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute top-4 right-4 flex gap-2">
                   <button 
                    onClick={() => onToggleFavorite(item.id)}
                    className={`p-2.5 rounded-xl shadow-xl transition-all ${item.isFavorite ? 'bg-pink-600 text-white' : 'bg-gray-950/80 text-gray-400 hover:text-pink-400'}`}
                   >
                     <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" /></svg>
                   </button>
                </div>
                <div className="absolute bottom-4 left-4">
                   <span className="bg-gray-950/80 backdrop-blur-md px-3 py-1.5 rounded-lg text-[10px] font-black text-gray-400 uppercase tracking-widest border border-white/5">
                    {new Date(item.timestamp).toLocaleDateString()}
                   </span>
                </div>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-black text-indigo-400 uppercase tracking-[0.2em] mb-3">Model DNA Details</h4>
                  <div className="grid grid-cols-2 gap-2">
                     <div className="px-3 py-2 bg-gray-950/50 rounded-xl border border-white/5">
                        <p className="text-[9px] text-gray-600 font-black uppercase">Angle</p>
                        <p className="text-[10px] text-gray-300 font-bold truncate">{item.dna.cameraAngle}</p>
                     </div>
                     <div className="px-3 py-2 bg-gray-950/50 rounded-xl border border-white/5">
                        <p className="text-[9px] text-gray-600 font-black uppercase">Mood</p>
                        <p className="text-[10px] text-gray-300 font-bold truncate">{item.dna.emotionalMood}</p>
                     </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/5">
                   <button 
                    onClick={() => onUseAsTemplate(item)}
                    className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-indigo-600/20 transition-all flex items-center justify-center gap-2"
                   >
                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                     {tGen.useAsTemplate}
                   </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HistoryView;
