'use client';

import React, { useState } from 'react';
import { ArrowRight, Loader2 } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export default function LoginPage() {
  const [email, setEmail] = useState('admin@empresa.com');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);
    
    try {
      await login(email, password);
    } catch (err) {
      setError('Credenciais inválidas ou erro de conexão.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#030712] relative overflow-hidden font-sans">
      
      {/* Estilos inline de alta fidelidade para micro-interações de luxo */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-8px) rotate(0.5deg); }
        }
        @keyframes luxuryReveal {
          0% {
            opacity: 0;
            transform: translateY(30px) scale(0.97);
            filter: blur(12px);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
            filter: blur(0);
          }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .luxury-card {
          animation: luxuryReveal 1.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          background: rgba(10, 15, 30, 0.55);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid rgba(255, 255, 255, 0.06);
          box-shadow: 
            0 20px 50px rgba(0, 0, 0, 0.55),
            inset 0 0 30px rgba(255, 255, 255, 0.015);
        }
        .custom-input {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.08);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .custom-input:hover {
          background: rgba(255, 255, 255, 0.04);
          border-color: rgba(255, 255, 255, 0.15);
        }
        .custom-input:focus {
          background: rgba(255, 255, 255, 0.05);
          border-color: rgba(59, 130, 246, 0.6);
          box-shadow: 0 0 20px rgba(59, 130, 246, 0.25);
        }
        .btn-premium {
          background: linear-gradient(135deg, #2563EB 0%, #3B82F6 50%, #1D4ED8 100%);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .btn-premium:hover:not(:disabled) {
          box-shadow: 0 0 25px rgba(59, 130, 246, 0.5);
          transform: translateY(-2px);
        }
        .btn-premium:active:not(:disabled) {
          transform: translateY(0);
        }
      `}} />

      {/* Camadas de Fundo com Profundidade (Depth & Luxury) */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Glow Superior Esquerdo */}
        <div 
          className="absolute w-[70vw] h-[70vw] rounded-full opacity-35 mix-blend-screen animate-pulse" 
          style={{
            top: '-20%',
            left: '-20%',
            backgroundImage: 'radial-gradient(circle, rgba(37,99,235,0.18) 0%, rgba(99,102,241,0.05) 50%, transparent 70%)',
            filter: 'blur(120px)',
            animationDuration: '10s'
          }}
        ></div>
        
        {/* Glow Inferior Direito */}
        <div 
          className="absolute w-[70vw] h-[70vw] rounded-full opacity-30 mix-blend-screen animate-pulse" 
          style={{
            bottom: '-20%',
            right: '-20%',
            backgroundImage: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, rgba(37,99,235,0.04) 50%, transparent 70%)',
            filter: 'blur(120px)',
            animationDuration: '12s',
            animationDelay: '2s'
          }}
        ></div>

        {/* Linhas de Grade de Luxo Translucidas */}
        <div className="absolute inset-0 z-0 opacity-[0.015]" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '48px 48px' }}></div>
      </div>

      {/* Card de Autenticação */}
      <div className="z-10 w-full max-w-[440px] p-11 rounded-3xl luxury-card opacity-0">
        
        {/* Header da Marca */}
        <div className="flex flex-col items-center mb-9">
          
          {/* Logo Neohype com Efeito Floating e Glow */}
          <div className="relative flex items-center justify-center w-32 h-32 mb-4 animate-float">
            {/* Radial Glow atrás do logo */}
            <div 
              className="absolute w-44 h-44 rounded-full blur-2xl -z-10"
              style={{
                backgroundImage: 'radial-gradient(circle, rgba(37,99,235,0.22) 0%, rgba(99,102,241,0.06) 50%, transparent 70%)',
              }}
            ></div>
            
            {/* SVG de alta precisão do Logo Neohype 'nh' */}
            <svg 
              viewBox="0 0 200 160" 
              className="w-24 h-20 text-blue-500 drop-shadow-[0_0_20px_rgba(59,130,246,0.45)]"
              fill="none" 
              stroke="currentColor" 
              strokeWidth="19" 
              strokeLinecap="butt" 
              strokeLinejoin="miter"
            >
              {/* Letra 'n' */}
              <path d="M 42 120 L 42 75 C 42 48, 82 48, 82 75 L 82 120" />
              {/* Letra 'h' */}
              <path d="M 112 35 L 112 120 M 112 75 C 112 48, 152 48, 152 75 L 152 120" />
            </svg>
          </div>
          
          {/* PMO HYPE como Elemento Principal */}
          <div className="flex flex-col items-center gap-1 select-none">
            <div className="flex items-center gap-3">
              <span className="text-4xl font-medium tracking-[0.25em] text-white pl-[0.25em]">PMO</span>
              <span className="text-4xl font-black tracking-[0.25em] text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-blue-500 drop-shadow-[0_0_25px_rgba(59,130,246,0.35)]">HYPE</span>
            </div>
            <p className="text-slate-400/70 text-[10px] font-semibold uppercase tracking-[0.32em] text-center mt-3">
              Governança Inteligente de Projetos
            </p>
          </div>
        </div>

        {/* Formulário */}
        <form className="space-y-6" onSubmit={handleSubmit}>
          
          <div className="space-y-2">
            <label className="block text-[10px] font-bold text-slate-400/80 uppercase tracking-[0.22em] ml-1">
              E-mail Corporativo
            </label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full custom-input rounded-xl px-4.5 py-4 text-[14px] text-white placeholder:text-slate-600 outline-none"
              placeholder="seu.email@neohype.com.br"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="block text-[10px] font-bold text-slate-400/80 uppercase tracking-[0.22em] ml-1">
              Senha de Acesso
            </label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full custom-input rounded-xl px-4.5 py-4 text-[14px] text-white placeholder:text-slate-600 outline-none"
              placeholder="••••••••"
              required
            />
          </div>

          {error && (
            <p className="text-rose-500 text-xs text-center font-medium animate-pulse mt-2">
              {error}
            </p>
          )}
          
          <button 
            type="submit"
            disabled={isSubmitting}
            className="w-full btn-premium disabled:opacity-50 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-3 shadow-lg shadow-blue-900/10 active:scale-[0.98] mt-8 text-[14px] uppercase tracking-wider"
          >
            {isSubmitting ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                Entrar no PMO HYPE 
                <ArrowRight className="w-4 h-4 ml-1" />
              </>
            )}
          </button>
        </form>

        {/* Perfis de Acesso Rápido */}
        <div className="mt-8 pt-6 border-t border-white/5 space-y-3">
          <p className="text-[9px] font-bold text-slate-500 uppercase tracking-[0.22em] text-center mb-1">
            Acesso Rápido - Demonstração
          </p>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => {
                setEmail('admin@empresa.com');
                setPassword('admin123');
              }}
              className="py-2.5 px-3 bg-white/[0.015] hover:bg-blue-600/[0.08] border border-white/5 hover:border-blue-500/30 rounded-xl text-[11px] font-bold text-slate-400 hover:text-blue-400 transition-all duration-300 text-center uppercase tracking-wider"
            >
              💼 Admin PMO
            </button>
            <button
              onClick={() => {
                setEmail('gp@empresa.com');
                setPassword('gp123');
              }}
              className="py-2.5 px-3 bg-white/[0.015] hover:bg-indigo-600/[0.08] border border-white/5 hover:border-indigo-500/30 rounded-xl text-[11px] font-bold text-slate-400 hover:text-indigo-400 transition-all duration-300 text-center uppercase tracking-wider"
            >
              📋 Gerente (GP)
            </button>
          </div>
        </div>

        {/* Microsoft Sign In */}
        <div className="mt-5 pt-3">
          <button className="text-[11px] font-bold uppercase tracking-wider text-slate-400 hover:text-white transition-all duration-300 flex items-center justify-center gap-3 w-full py-4 bg-white/[0.02] hover:bg-white/[0.06] border border-white/5 rounded-xl">
            <img src="https://authjs.dev/img/providers/microsoft.svg" className="w-4.5 h-4.5" alt="MS Logo" />
            Entrar com Microsoft 365
          </button>
        </div>
      </div>

      {/* Footer da Plataforma */}
      <div className="absolute bottom-8 flex flex-col items-center gap-2">
        <div className="h-[1px] w-12 bg-gradient-to-r from-transparent via-slate-800/80 to-transparent"></div>
        <p className="text-slate-600 text-[9px] uppercase tracking-[0.32em] font-light select-none">
          © 2026 Neohype AI Governance
        </p>
      </div>
    </div>
  );
}
