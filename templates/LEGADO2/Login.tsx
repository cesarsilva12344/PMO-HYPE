import React, { useState } from 'react';
import { User } from '../types';
import { ShieldCheck, Lock, Mail, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface LoginProps {
  onLogin: (user: User) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mock login logic
    if (email === 'diretoria@hype.com' && password === 'admin123') {
      onLogin({
        id: '1',
        name: 'Carlos Oliveira',
        email: 'diretoria@hype.com',
        role: 'DIRECTORIA'
      });
    } else if (email === 'gp@hype.com' && password === 'gp123') {
      onLogin({
        id: '2',
        name: 'Mariana Silva',
        email: 'gp@hype.com',
        role: 'GP'
      });
    } else {
      setError('Credenciais inválidas. Tente diretoria@hype.com ou gp@hype.com');
    }
  };

  return (
    <div className="min-h-screen bg-brand-navy flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-brand-cyan/20 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-brand-blue/10 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-[40px] p-10 shadow-2xl relative z-10"
      >
        <div className="flex flex-col items-center mb-8">
          <img 
            src="https://raw.githubusercontent.com/stackblitz/stackblitz-icons/main/icons/github.svg" 
            alt="NeoHype Logo" 
            className="w-16 h-16 rounded-3xl mb-6 shadow-xl shadow-brand-navy/20 object-cover"
            referrerPolicy="no-referrer"
          />
          <h1 className="text-2xl font-black text-brand-navy uppercase tracking-tight">Login Portal</h1>
          <p className="text-xs text-brand-navy/40 font-bold uppercase tracking-widest mt-2 text-center">Acesse sua central de governança</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest ml-4">E-mail Corporativo</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-navy/20 w-4 h-4" />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nome@hype.com" 
                className="w-full pl-12 pr-4 py-4 bg-brand-navy/5 border-none rounded-2xl focus:ring-2 focus:ring-brand-cyan outline-none transition-all text-sm font-medium"
                required
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest ml-4">Senha</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-navy/20 w-4 h-4" />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••" 
                className="w-full pl-12 pr-4 py-4 bg-brand-navy/5 border-none rounded-2xl focus:ring-2 focus:ring-brand-cyan outline-none transition-all text-sm font-medium"
                required
              />
            </div>
          </div>

          {error && (
            <p className="text-[10px] font-bold text-brand-red uppercase tracking-wide text-center bg-brand-red/5 p-3 rounded-xl border border-brand-red/10">
              {error}
            </p>
          )}

          <button 
            type="submit" 
            className="w-full bg-brand-navy text-white font-bold py-4 rounded-2xl shadow-xl shadow-brand-navy/20 flex items-center justify-center gap-3 group hover:bg-brand-navy/90 transition-all active:scale-[0.98]"
          >
            Acessar Sistema
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-brand-navy/5 flex flex-col items-center gap-4">
          <div className="flex items-center gap-2 text-[8px] font-black text-brand-navy/20 uppercase tracking-[0.2em]">
            <ShieldCheck className="w-3 h-3" />
            Acesso Restrito & Criptografado
          </div>
          <div className="flex gap-4">
             <div className="text-[9px] font-bold text-brand-navy/30">Diretoria: admin123</div>
             <div className="text-[9px] font-bold text-brand-navy/30">GP: gp123</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
