
import React, { useState } from 'react';
import { Language, translations } from '../translations';
import { User, UserRole } from '../types';

interface Props {
  lang: Language;
  onLogin: (user: User) => void;
}

const LoginView: React.FC<Props> = ({ lang, onLogin }) => {
  const t = translations[lang].login;
  const [selectedRole, setSelectedRole] = useState<UserRole>('user');
  const [loading, setLoading] = useState(false);
  const [isRecovering, setIsRecovering] = useState(false);
  const [recoveryEmail, setRecoveryEmail] = useState('');
  const [recoverySuccess, setRecoverySuccess] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulating authentication delay for realistic UX
    setTimeout(() => {
      const profiles: Record<UserRole, User> = {
        admin: { id: 'admin-1', name: 'Dr. Visual Admin', email: 'admin@visualclone.ai', role: 'admin', plan: 'Enterprise', credits: 999999 },
        agency: { id: 'agency-1', name: 'Ogilvy Digital Clone', email: 'creative@ogilvy.clone', role: 'agency', plan: 'Enterprise', credits: 1500 },
        user: { id: 'user-1', name: 'Lucas Creator', email: 'lucas@gmail.com', role: 'user', plan: 'Pro', credits: 45 },
      };

      onLogin(profiles[selectedRole]);
      setLoading(false);
    }, 1200);
  };

  const handleRecovery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recoveryEmail) return;
    setLoading(true);

    // Simulated email service call
    setTimeout(() => {
      setLoading(false);
      setRecoverySuccess(true);
    }, 1500);
  };

  const resetRecoveryFlow = () => {
    setIsRecovering(false);
    setRecoverySuccess(false);
    setRecoveryEmail('');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 p-4 md:p-8 selection:bg-indigo-500 selection:text-white">
      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 glass-card rounded-[3rem] overflow-hidden shadow-[0_0_100px_rgba(99,102,241,0.15)] border-white/5 animate-in zoom-in-95 duration-700">
        
        {/* Branding & Quote Side */}
        <div className="hidden lg:flex p-16 flex-col justify-between bg-gradient-to-br from-indigo-900/40 via-gray-900/60 to-pink-900/20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
             <div className="absolute top-10 left-10 w-64 h-64 bg-indigo-500 blur-[120px] rounded-full"></div>
             <div className="absolute bottom-10 right-10 w-64 h-64 bg-pink-500 blur-[120px] rounded-full"></div>
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-16">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-600 to-pink-600 flex items-center justify-center font-black text-3xl shadow-2xl shadow-indigo-600/40">V</div>
              <span className="text-3xl font-black tracking-tighter">VisualClone <span className="text-indigo-400">AI</span></span>
            </div>
            
            <div className="space-y-6">
              <h2 className="text-5xl font-black leading-[1.1] tracking-tight text-white">
                "Onde a <span className="gradient-text">física da luz</span> encontra a velocidade do código."
              </h2>
              <p className="text-xl text-gray-400 font-medium leading-relaxed max-w-md">
                A primeira infraestrutura mundial de engenharia reversa criativa para conteúdo de alta performance.
              </p>
            </div>
          </div>

          <div className="relative z-10 pt-12 border-t border-white/10 flex items-center gap-6">
             <div className="flex -space-x-4">
                {[1,2,3,4].map(i => <div key={i} className={`w-10 h-10 rounded-full border-2 border-gray-950 bg-gray-800 flex items-center justify-center text-[10px] font-bold`}>U{i}</div>)}
             </div>
             <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Utilizado por 2.4k+ agências</p>
          </div>
        </div>

        {/* Login Form Side */}
        <div className="p-10 md:p-16 bg-gray-900/20 flex flex-col justify-center space-y-10 min-h-[600px]">
          
          {!isRecovering ? (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500 space-y-10">
              <div className="space-y-2">
                <h1 className="text-3xl font-black">{t.title}</h1>
                <p className="text-gray-400 text-sm">{t.subtitle}</p>
              </div>

              <form onSubmit={handleLogin} className="space-y-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">{t.roleSelect}</label>
                  <div className="grid grid-cols-3 gap-3">
                    {(['user', 'agency', 'admin'] as UserRole[]).map(r => (
                      <button
                        key={r}
                        type="button"
                        disabled={loading}
                        onClick={() => setSelectedRole(r)}
                        className={`py-3 rounded-2xl text-[10px] font-black border transition-all uppercase tracking-widest flex items-center justify-center ${selectedRole === r ? 'bg-indigo-600 border-indigo-500 text-white shadow-xl shadow-indigo-600/20 scale-[1.05]' : 'bg-gray-950 border-gray-800 text-gray-500 hover:border-gray-700 hover:text-gray-300'}`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400">{t.email}</label>
                    <input readOnly value={`${selectedRole}@demo.visualclone.ai`} className="w-full bg-gray-950 border border-gray-800 rounded-2xl px-5 py-4 focus:outline-none focus:border-indigo-600 text-sm font-medium transition-all" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                       <label className="text-xs font-bold text-gray-400">{t.password}</label>
                       <button 
                        type="button"
                        onClick={() => setIsRecovering(true)}
                        className="text-[10px] text-indigo-400 font-bold uppercase cursor-pointer hover:underline"
                       >
                        {t.forgotPassword}
                       </button>
                    </div>
                    <input type="password" value="••••••••" readOnly className="w-full bg-gray-950 border border-gray-800 rounded-2xl px-5 py-4 focus:outline-none focus:border-indigo-600 text-sm transition-all" />
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  className={`w-full py-5 rounded-2xl font-black text-sm uppercase tracking-widest transition-all transform flex items-center justify-center gap-3 ${loading ? 'bg-gray-800 cursor-not-allowed text-gray-500' : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-2xl shadow-indigo-600/40 active:scale-95'}`}
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                      <span>Autenticando...</span>
                    </>
                  ) : t.loginBtn}
                </button>
              </form>
            </div>
          ) : (
            <div className="animate-in fade-in slide-in-from-left-4 duration-500 space-y-8">
              {!recoverySuccess ? (
                <>
                  <div className="space-y-2">
                    <h1 className="text-3xl font-black">{t.recoveryTitle}</h1>
                    <p className="text-gray-400 text-sm">{t.recoverySubtitle}</p>
                  </div>

                  <form onSubmit={handleRecovery} className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400">{t.email}</label>
                      <input 
                        type="email"
                        required
                        value={recoveryEmail}
                        onChange={(e) => setRecoveryEmail(e.target.value)}
                        placeholder="seu-email@dominio.com"
                        className="w-full bg-gray-950 border border-gray-800 rounded-2xl px-5 py-4 focus:outline-none focus:border-indigo-600 text-sm font-medium transition-all" 
                      />
                    </div>

                    <button 
                      type="submit" 
                      disabled={loading}
                      className={`w-full py-5 rounded-2xl font-black text-sm uppercase tracking-widest transition-all transform flex items-center justify-center gap-3 ${loading ? 'bg-gray-800 cursor-not-allowed text-gray-500' : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-2xl shadow-indigo-600/40 active:scale-95'}`}
                    >
                      {loading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                          <span>Enviando...</span>
                        </>
                      ) : t.sendRecoveryBtn}
                    </button>
                  </form>

                  <button 
                    onClick={resetRecoveryFlow}
                    className="w-full text-xs font-black text-gray-500 hover:text-indigo-400 uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                    {t.backToLogin}
                  </button>
                </>
              ) : (
                <div className="text-center space-y-8 animate-in zoom-in-95 duration-500">
                  <div className="w-20 h-20 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center mx-auto">
                    <svg className="w-10 h-10 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <div className="space-y-3">
                    <h2 className="text-2xl font-black text-white">Pronto!</h2>
                    <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto">
                      {t.recoverySuccess}
                    </p>
                  </div>
                  <button 
                    onClick={resetRecoveryFlow}
                    className="px-8 py-4 bg-gray-900 border border-gray-800 hover:border-indigo-500 rounded-2xl text-xs font-black uppercase tracking-widest text-gray-300 transition-all hover:text-indigo-400"
                  >
                    {t.backToLogin}
                  </button>
                </div>
              )}
            </div>
          )}

          <div className="text-center space-y-4">
             <p className="text-[10px] text-gray-600 font-medium leading-relaxed uppercase tracking-tighter">{t.demoNotice}</p>
             <div className="pt-4 border-t border-white/5">
                <p className="text-xs text-gray-500">Não tem conta? <span className="text-indigo-400 font-bold cursor-pointer hover:underline">Cadastre sua Agência</span></p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginView;
