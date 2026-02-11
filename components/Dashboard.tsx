
import React from 'react';
import { Language, translations } from '../translations';

interface Props {
  lang: Language;
}

const Dashboard: React.FC<Props> = ({ lang }) => {
  const t = translations[lang].dashboard;

  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      <header className="space-y-4">
        <h1 className="text-6xl font-black tracking-tighter leading-none">
          Clonagem <span className="gradient-text">Neural</span>.
        </h1>
        <p className="text-xl text-gray-400 max-w-3xl leading-relaxed">
          O VisualClone AI utiliza infraestrutura dedicada para replicar o DNA estético de posts virais com fidelidade absoluta e segurança jurídica.
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card title="Motor Neural" desc="Três níveis de processamento para garantir o equilíbrio perfeito entre custo e qualidade." icon="M13 10V3L4 14h7v7l9-11h-7z" color="indigo" />
        <Card title="Modo Inteligente" desc="Nossa IA escolhe a configuração ideal baseada na complexidade do DNA extraído." icon="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944" color="pink" />
        <Card title="Segurança Enterprise" desc="Todos os ativos são gerados em servidores privados e protegidos por criptografia de ponta." icon="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" color="emerald" />
      </section>
      
      <section className="glass-card p-10 rounded-[3rem] relative overflow-hidden border border-white/5 bg-gradient-to-br from-gray-900 to-indigo-900/10">
         <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1 space-y-6">
               <h2 className="text-3xl font-black">Infraestrutura <span className="text-indigo-400">Dedicada</span></h2>
               <div className="space-y-4">
                  <p className="text-gray-400 text-sm">Diferente de ferramentas genéricas, o VisualClone opera sua própria camada de otimização neural. Isso garante que cada pixel gerado respeite a física da luz e a composição da referência original.</p>
                  <div className="flex gap-4">
                     <span className="text-[10px] font-black bg-white/5 px-3 py-1 rounded-full border border-white/10 uppercase text-indigo-400">Proprietary Engine</span>
                     <span className="text-[10px] font-black bg-white/5 px-3 py-1 rounded-full border border-white/10 uppercase text-pink-400">Zero Latency DNA</span>
                  </div>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
};

const Card: React.FC<{ title: string, desc: string, icon: string, color: string }> = ({ title, desc, icon, color }) => (
  <div className="glass-card p-8 rounded-3xl space-y-4 hover:border-indigo-500/50 transition-all group">
    <div className={`w-12 h-12 bg-${color}-600/20 rounded-2xl flex items-center justify-center text-${color}-400 group-hover:scale-110 transition-transform`}>
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={icon} /></svg>
    </div>
    <h3 className="text-xl font-bold">{title}</h3>
    <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
  </div>
);

export default Dashboard;
