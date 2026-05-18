'use client';

import React from 'react';
import { 
  Activity, 
  FileText, 
  Play, 
  Plus, 
  Search, 
  Bell, 
  Zap,
  ChevronRight
} from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '../../hooks/useAuth';
import { useRouter } from 'next/navigation';

const templates = [
  {
    id: 'status-report',
    title: 'Status Report',
    subtitle: 'RELATÓRIO DE GESTÃO',
    description: 'Acompanhe o progresso, comunique riscos e métricas de saúde com este template estruturado para governança premium.',
    version: 'v2.4',
    icon: Activity,
    color: 'bg-[#3b82f6]',
    iconColor: 'text-[#3b82f6]',
  },
  {
    id: 'change-request',
    title: 'Change Request',
    subtitle: 'GESTÃO DE MUDANÇAS',
    description: 'Formalize solicitações de alteração de escopo, prazo ou custo com este fluxo de aprovação padronizado.',
    version: 'v1.2',
    icon: FileText,
    color: 'bg-cyan-400',
    iconColor: 'text-cyan-400',
  },
  {
    id: 'kick-off',
    title: 'Kick Off Meeting',
    subtitle: 'INÍCIO DE PROJETO',
    description: 'Alinhe expectativas, defina governança e apresente o cronograma macro para todos os stakeholders no início do projeto.',
    version: 'v1.0',
    icon: Play,
    color: 'bg-[#8b5cf6]',
    iconColor: 'text-[#8b5cf6]',
  }
];

export default function PortfolioPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  if (loading) return null;
  if (!user) {
    router.push('/login');
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col p-8 space-y-8 select-none relative overflow-x-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-[#3b82f6]/10 rounded-full blur-[160px] pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#8b5cf6]/10 rounded-full blur-[140px] pointer-events-none z-0" />

      {/* Top Header */}
      <header className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-900 pb-6">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-widest">
          <span>INÍCIO</span>
          <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
          <span className="text-white">PORTFÓLIO DE DOCUMENTOS</span>
        </div>

        <div className="flex items-center gap-6">
          <div className="relative group">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-[#3b82f6] transition-colors" />
            <input 
              type="text" 
              placeholder="BUSCA GLOBAL..." 
              className="pl-10 pr-4 py-2.5 bg-[rgba(10,15,30,0.55)] backdrop-blur-[18px] border border-white/10 rounded-full text-xs font-bold text-slate-200 placeholder-slate-500 focus:outline-none focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/20 transition-all w-64"
            />
          </div>
          
          <button className="relative p-2.5 bg-white/5 hover:bg-white/10 border border-white/5 rounded-full transition-colors">
            <Bell className="w-5 h-5 text-slate-300" />
            <div className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-slate-950" />
          </button>

          <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 rounded-full border border-emerald-500/20">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">IA ENGINE ATIVA</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 py-4 max-w-7xl w-full mx-auto">
        <div className="mb-12">
          <h1 className="text-5xl font-extrabold tracking-tight text-white mb-4">
            Templates de <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6]">documentos de projeto</span>
          </h1>
          <p className="text-xl text-slate-400 font-medium">
            Documentos operacionais otimizados por IA para gerenciamento ágil e governança de alta performance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {templates.map((template) => (
            <div 
              key={template.id} 
              className="bg-[rgba(10,15,30,0.55)] backdrop-blur-[18px] border border-white/6 shadow-[0_10px_40px_rgba(0,0,0,0.45)] rounded-[32px] p-8 flex flex-col items-start relative group hover:scale-[1.02] hover:border-[#3b82f6]/30 transition-all duration-300"
            >
              <div className="absolute top-8 right-8 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                {template.version}
              </div>

              <div className={`w-16 h-16 ${template.color}/10 rounded-2xl flex items-center justify-center mb-8 border border-white/5 shadow-inner`}>
                <template.icon className={`w-8 h-8 ${template.iconColor}`} />
              </div>

              <h2 className="text-3xl font-extrabold text-white mb-1 tracking-tight">{template.title}</h2>
              <p className={`text-[10px] font-black uppercase tracking-[0.2em] ${template.iconColor} mb-8`}>
                {template.subtitle}
              </p>

              <p className="text-slate-400 leading-relaxed font-medium mb-12 text-sm">
                {template.description}
              </p>

              <Link 
                href={`/reports/${template.id}`}
                className="mt-auto w-full py-4.5 bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] hover:from-[#2563eb] hover:to-[#7c3aed] text-white rounded-2xl font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-all shadow-[0_4px_20px_rgba(59,130,246,0.35)] hover:shadow-[0_4px_25px_rgba(139,92,246,0.5)] transform active:scale-95"
              >
                COMEÇAR AGORA <Plus className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </main>

      {/* Floating AI Bubble */}
      <button className="fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-tr from-[#3b82f6] to-[#8b5cf6] rounded-full flex items-center justify-center shadow-[0_0_24px_rgba(139,92,246,0.4)] group border border-white/10 hover:scale-110 transition-transform z-50">
        <div className="absolute inset-0 bg-[#8b5cf6]/20 rounded-full animate-ping group-hover:hidden" />
        <span className="font-black text-white text-sm tracking-tighter">H.AI</span>
      </button>
    </div>
  );
}
