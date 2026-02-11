
import React from 'react';
import { Language, translations } from '../translations';

interface Props {
  lang: Language;
}

const MonetizationView: React.FC<Props> = ({ lang }) => {
  const t = translations[lang].monetization;
  const isBRL = lang === 'pt';
  
  // Adjusted prices for BRL vs USD
  const prices = {
    free: "0",
    pro: isBRL ? "249" : "49",
    agency: isBRL ? "999" : "199"
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <header className="text-center max-w-2xl mx-auto space-y-4">
        <h2 className="text-4xl font-bold">{t.title}</h2>
        <p className="text-gray-400">{t.subtitle}</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Plan 
          name="Free" 
          price={prices.free} 
          currency={t.currency}
          getStartedLabel={t.getStarted}
          features={t.plans.free} 
        />
        <Plan 
          name="Pro" 
          price={prices.pro} 
          currency={t.currency}
          getStartedLabel={t.getStarted}
          highlight 
          popularLabel={t.mostPopular}
          features={t.plans.pro} 
        />
        <Plan 
          name="Agency" 
          price={prices.agency} 
          currency={t.currency}
          getStartedLabel={t.getStarted}
          features={t.plans.agency} 
        />
      </div>

      <div className="glass-card p-10 rounded-3xl mt-12 bg-gradient-to-br from-indigo-900/10 to-pink-900/10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">{t.growthTitle}</h3>
            <p className="text-gray-400">{t.growthDesc}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {["PLG Focused", "Credit Roll-over", "Influencer Whitelabel", "Enterprise SSO"].map(tag => (
              <span key={tag} className="px-4 py-2 bg-gray-900 border border-gray-800 rounded-full text-xs font-bold text-gray-300">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const Plan: React.FC<{ name: string, price: string, currency: string, features: string[], highlight?: boolean, popularLabel?: string, getStartedLabel: string }> = ({ name, price, currency, features, highlight, popularLabel, getStartedLabel }) => (
  <div className={`glass-card p-8 rounded-[2rem] flex flex-col space-y-6 relative transition-all hover:scale-105 ${highlight ? 'border-2 border-indigo-600 shadow-2xl shadow-indigo-600/10' : ''}`}>
    {highlight && <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[10px] font-black px-4 py-1 rounded-full uppercase tracking-widest whitespace-nowrap">{popularLabel}</div>}
    <div className="space-y-1">
      <h4 className="text-xl font-bold text-gray-400">{name}</h4>
      <div className="flex items-baseline gap-1">
        <span className="text-gray-500 text-xl font-medium">{currency}</span>
        <span className="text-4xl font-black">{price}</span>
        <span className="text-gray-500 text-sm">/mo</span>
      </div>
    </div>
    <ul className="flex-1 space-y-4">
      {features.map((f, i) => (
        <li key={i} className="flex items-center gap-3 text-sm">
          <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          {f}
        </li>
      ))}
    </ul>
    <button className={`w-full py-4 rounded-2xl font-bold transition-all ${highlight ? 'bg-indigo-600 hover:bg-indigo-500' : 'bg-gray-800 hover:bg-gray-700'}`}>
      {getStartedLabel}
    </button>
  </div>
);

export default MonetizationView;
