
import React, { useState } from 'react';
import { Language, translations } from '../translations';

interface Props {
  lang: Language;
}

const AdminView: React.FC<Props> = ({ lang }) => {
  const t = translations[lang].admin;
  const [editingSaaS, setEditingSaaS] = useState(false);
  
  const mockUsers = [
    { id: '1', name: 'Alice Creative', email: 'alice@agency.com', role: 'agency', plan: 'Agency', status: 'Active', usage: '85%' },
    { id: '2', name: 'Bob Smith', email: 'bob@gmail.com', role: 'user', plan: 'Pro', status: 'Active', usage: '42%' },
    { id: '3', name: 'Charlie Dev', email: 'admin@visualclone.ai', role: 'admin', plan: 'Enterprise', status: 'Active', usage: '0%' },
    { id: '4', name: 'Social Brand X', email: 'contact@brandx.co', role: 'user', plan: 'Free', status: 'Suspended', usage: '100%' },
    { id: '5', name: 'Marketing Pro', email: 'pro@mkt.com', role: 'agency', plan: 'Agency', status: 'Active', usage: '12%' },
  ];

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-top-4 duration-700">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-black mb-2 flex items-center gap-3">
            {t.title}
            <span className="text-[10px] bg-red-500 text-white px-2 py-0.5 rounded-full uppercase tracking-tighter animate-pulse">Live Control</span>
          </h2>
          <p className="text-gray-400">{t.subtitle}</p>
        </div>
        <div className="flex gap-3">
          <button className="px-6 py-2.5 bg-indigo-600 rounded-xl text-sm font-bold hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-600/20">
            {t.systemConfig}
          </button>
        </div>
      </header>

      {/* Admin Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard label={t.stats.users} value="1,284" change="+12%" icon="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" color="indigo" />
        <StatCard label={t.stats.credits} value="45.2k" change="+5.4k" icon="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" color="emerald" />
        <StatCard label={t.stats.revenue} value="$12,400" change="+$1.2k" icon="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" color="pink" />
        <StatCard label={t.stats.uptime} value="99.98%" change="Stable" icon="M13 10V3L4 14h7v7l9-11h-7z" color="blue" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* User Directory Table */}
        <div className="lg:col-span-2 glass-card rounded-3xl overflow-hidden border border-white/5">
          <div className="p-6 border-b border-gray-800 flex justify-between items-center bg-gray-900/30">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
              Master User Directory
            </h3>
            <div className="relative">
              <input type="text" placeholder="Search by name or email..." className="bg-gray-950 border border-gray-800 rounded-xl px-4 py-2 text-xs focus:outline-none focus:border-indigo-600 w-64" />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="text-[10px] text-gray-500 uppercase font-black border-b border-gray-800 bg-gray-900/20">
                <tr>
                  <th className="px-6 py-4">{t.userTable.name}</th>
                  <th className="px-6 py-4">{t.userTable.role}</th>
                  <th className="px-6 py-4">{t.userTable.plan}</th>
                  <th className="px-6 py-4">{t.userTable.status}</th>
                  <th className="px-6 py-4 text-right">Quota</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800/50">
                {mockUsers.map(user => (
                  <tr key={user.id} className="hover:bg-indigo-600/5 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-bold text-sm text-gray-200">{user.name}</span>
                        <span className="text-[10px] text-gray-500">{user.email}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest ${
                        user.role === 'admin' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                        user.role === 'agency' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' :
                        'bg-gray-500/10 text-gray-400 border border-gray-500/20'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs font-medium text-gray-400">{user.plan}</td>
                    <td className="px-6 py-4">
                      <span className={`flex items-center gap-1.5 text-xs font-bold ${user.status === 'Active' ? 'text-emerald-400' : 'text-red-400'}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${user.status === 'Active' ? 'bg-emerald-400 animate-pulse' : 'bg-red-400'}`}></span>
                        {user.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="w-24 h-1.5 bg-gray-800 rounded-full overflow-hidden ml-auto">
                        <div className={`h-full rounded-full ${parseInt(user.usage) > 80 ? 'bg-red-500' : 'bg-indigo-500'}`} style={{ width: user.usage }}></div>
                      </div>
                      <span className="text-[10px] text-gray-500 mt-1 block">{user.usage} used</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Edit SaaS Controls */}
        <div className="space-y-6">
          <div className="glass-card p-8 rounded-3xl border border-indigo-500/10 bg-gradient-to-br from-gray-900 to-indigo-900/10">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /></svg>
              {t.editSaaS}
            </h3>
            <p className="text-xs text-gray-400 mb-6 leading-relaxed">
              Global override: Adjust pricing tiers, credit logic, or modify the public roadmap for all users instantly.
            </p>
            
            <div className="space-y-4">
              <AdminActionBtn 
                title="Update Public Roadmap" 
                desc="Push new milestones to users." 
                icon="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" 
                color="indigo"
              />
              <AdminActionBtn 
                title="Tier & Pricing Editor" 
                desc="Adjust credit packages and costs." 
                icon="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" 
                color="pink"
              />
              <AdminActionBtn 
                title="AI Model Weights" 
                desc="Fine-tune DNA extraction sensitivity." 
                icon="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.673.337a4 4 0 01-2.586.344l-2.387-.477a2 2 0 00-1.022.547l-1.162 1.162a2 2 0 01-1.139.544l-1.69.21a2 2 0 00-1.726 1.726l-.21 1.69a2 2 0 01-.544 1.139l-1.162 1.162a2 2 0 00-.547 1.022l.477 2.387a6 6 0 00.517 3.86l.337.673a4 4 0 01.344 2.586l-.477 2.387a2 2 0 00.547 1.022l1.162 1.162a2 2 0 011.139.544l1.69.21a2 2 0 001.726-1.726l.21-1.69a2 2 0 01.544-1.139l1.162-1.162" 
                color="blue"
              />
            </div>
          </div>

          <div className="p-6 bg-red-500/5 border border-red-500/10 rounded-3xl">
            <h4 className="text-red-400 font-bold text-sm mb-2">Emergency Protocols</h4>
            <button className="w-full py-2 bg-red-600/20 hover:bg-red-600/40 text-red-400 text-xs font-black uppercase rounded-xl transition-all border border-red-500/20">
              Revoke Global API Access
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const AdminActionBtn: React.FC<{ title: string, desc: string, icon: string, color: string }> = ({ title, desc, icon, color }) => (
  <button className="w-full group p-4 bg-gray-950/50 border border-gray-800 rounded-2xl hover:border-gray-600 transition-all text-left">
    <div className="flex items-center gap-4">
      <div className={`p-2 bg-${color}-600/10 rounded-lg group-hover:bg-${color}-600/20 transition-colors`}>
        <svg className={`w-5 h-5 text-${color}-400`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={icon} /></svg>
      </div>
      <div>
        <h4 className="text-sm font-bold group-hover:text-white transition-colors">{title}</h4>
        <p className="text-[10px] text-gray-500">{desc}</p>
      </div>
    </div>
  </button>
);

const StatCard: React.FC<{ label: string, value: string, change: string, icon: string, color: string }> = ({ label, value, change, icon, color }) => (
  <div className="glass-card p-6 rounded-3xl space-y-3 relative overflow-hidden group">
    <div className={`absolute -right-4 -bottom-4 w-20 h-20 bg-${color}-600/5 blur-2xl group-hover:bg-${color}-600/10 transition-all`}></div>
    <div className="flex justify-between items-start relative z-10">
      <div className={`p-2.5 bg-${color}-600/10 text-${color}-400 rounded-xl`}>
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={icon} /></svg>
      </div>
      <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${change.startsWith('+') ? 'bg-emerald-500/10 text-emerald-400' : 'bg-gray-500/10 text-gray-500'}`}>{change}</span>
    </div>
    <div className="relative z-10">
      <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest mb-1">{label}</p>
      <p className="text-3xl font-black text-white">{value}</p>
    </div>
  </div>
);

export default AdminView;
