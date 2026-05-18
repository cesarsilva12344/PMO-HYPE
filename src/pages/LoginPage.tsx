import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuthStore } from '../store/useAuthStore';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, ArrowRight } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('admin@neohype.co');
  const [password, setPassword] = useState('password');
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple mock login
    login({
      id: '1',
      name: 'Neo Admin',
      email: email,
      role: 'gestor',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=128&h=128&fit=crop&crop=faces'
    });
    navigate('/dashboard');
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#050816]">
      {/* Dynamic Background Style from Logo */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-[radial-gradient(circle_at_center,_rgba(0,51,255,0.15)_0%,_transparent_50%)]"></div>
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent-blue/10 blur-[150px] rounded-full"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-accent-purple/10 blur-[150px] rounded-full"></div>
        <div className="absolute inset-0 bg-[#050816]/60 backdrop-blur-[120px]"></div>
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 z-0 opacity-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="z-10 w-full max-w-md px-6"
      >
        <div className="glass-card p-10 relative overflow-hidden">
          {/* Logo Section */}
          <div className="flex flex-col items-center mb-10">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mb-8"
            >
              <img src="/logo-neohype.png" alt="Neohype" className="h-16 w-auto object-contain drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
            </motion.div>
            <h2 className="text-3xl font-bold tracking-tight text-white mb-2">PMO HUB <span className="text-accent-blue">AI</span></h2>
            <p className="text-text-secondary text-sm font-medium">Ecossistema Inteligente de Governança</p>
          </div>

          {/* Form Section */}
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-text-muted px-1">E-mail</label>
              <div className="relative group">
                <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-accent-blue transition-colors" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-accent-blue/50 focus:bg-white/10 transition-all"
                  placeholder="seu@email.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-text-muted px-1">Senha</label>
              <div className="relative group">
                <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-accent-blue transition-colors" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-accent-blue/50 focus:bg-white/10 transition-all"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs px-1">
              <label className="flex items-center gap-2 cursor-pointer text-text-secondary hover:text-white transition-colors">
                <input type="checkbox" className="w-4 h-4 rounded border-white/10 bg-white/5 checked:bg-accent-blue" />
                Lembrar de mim
              </label>
              <a href="#" className="text-accent-blue hover:underline font-medium">Esqueci a senha</a>
            </div>

            <button 
              type="submit"
              className="w-full bg-accent-blue hover:bg-accent-blue/90 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-xl shadow-accent-blue/20 hover:shadow-accent-blue/30 active:scale-[0.98]"
            >
              Entrar na Plataforma
              <ArrowRight size={18} />
            </button>
          </form>

          <div className="mt-10 pt-6 border-t border-white/5 text-center">
            <p className="text-xs text-text-muted">
              Não tem uma conta? <a href="#" className="text-accent-blue hover:underline font-bold">Contate o PMO</a>
            </p>
          </div>
        </div>

        {/* Footer Meta */}
        <p className="text-center mt-8 text-[10px] text-text-muted uppercase tracking-[0.2em]">
          Powered by Neohype Systems & AI
        </p>
      </motion.div>
    </div>
  );
};
