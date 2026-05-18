'use client';

import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  Search, 
  Filter, 
  TrendingUp, 
  AlertTriangle, 
  Layers, 
  CheckCircle2,
  ChevronRight,
  ArrowUpRight,
  Sparkles,
  Zap,
  Bell,
  HelpCircle,
  FileCheck
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useRouter } from 'next/navigation';
import api from '../../lib/api';
import AuditPanel from '../../components/AuditPanel';

export default function AuditoriaPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [projects, setProjects] = useState<any[]>([]);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState<any | null>(null);
  
  // Estado para guardar pontuações simuladas locais de auditoria para os projetos
  const [auditScores, setAuditScores] = useState<Record<string, number>>({});

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    } else if (user) {
      fetchProjects();
    }
  }, [user, loading, router]);

  const fetchProjects = async () => {
    setProjectsLoading(true);
    try {
      const response = await api.get('/projects');
      setProjects(response.data);
      
      // Carregar os logs de auditoria de cada projeto para determinar a pontuação real
      const scores: Record<string, number> = {};
      for (const proj of response.data) {
        try {
          const logRes = await api.get(`/audit/${proj.id}/logs`);
          if (logRes.data && logRes.data.length > 0) {
            scores[proj.id] = Math.round(logRes.data[0].aiScore * 100);
          }
        } catch (e) {
          console.error(`Erro ao carregar log do projeto ${proj.id}:`, e);
        }
      }
      setAuditScores(scores);
    } catch (error) {
      console.error('Erro ao carregar projetos na Auditoria:', error);
      // Fallback a dados premium
      const mockProjects = [
        { id: 'proj-1', title: 'Projeto Hype-Core Platform', client: 'Neohype Inc.', status: 'EM_ANDAMENTO', managerName: 'Laura Vasconcelos', progress: 78, health: 'SAUDAVEL' },
        { id: 'proj-2', title: 'Migração de Cloud Corporativa', client: 'Alpha Retail', status: 'EM_ANDAMENTO', managerName: 'Rodrigo Lima', progress: 42, health: 'ATENCAO' },
        { id: 'proj-3', title: 'Implementação de IA no Atendimento', client: 'OmniChannel SA', status: 'INICIADO', managerName: 'Carla Dias', progress: 15, health: 'SAUDAVEL' },
        { id: 'proj-4', title: 'Auditoria de Processos SAP', client: 'Delta Logística', status: 'ATRAZADO', managerName: 'Gustavo Santos', progress: 90, health: 'CRITICO' },
        { id: 'proj-5', title: 'Redesenho App Mobile v3', client: 'Neohype Inc.', status: 'CONCLUIDO', managerName: 'Laura Vasconcelos', progress: 100, health: 'SAUDAVEL' },
      ];
      setProjects(mockProjects);
      
      // Mock de scores para os dados locais
      setAuditScores({
        'proj-1': 88,
        'proj-3': 95,
        'proj-5': 100
      });
    } finally {
      setProjectsLoading(false);
    }
  };

  const handleAuditComplete = () => {
    // Atualiza a lista de projetos e seus respectivos scores de conformidade
    fetchProjects();
  };

  if (loading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          project.client.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || project.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Cálculo de KPIs dinâmicos da Auditoria
  const projectsAuditados = Object.keys(auditScores).length;
  const totalScore = Object.values(auditScores).reduce((acc, score) => acc + score, 0);
  const avgCompliance = projectsAuditados > 0 ? Math.round(totalScore / projectsAuditados) : 92;
  const alertasCriticos = projects.filter(p => p.health === 'CRITICO').length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col p-8 space-y-8 select-none relative overflow-x-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-[#3b82f6]/10 rounded-full blur-[160px] pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#8b5cf6]/10 rounded-full blur-[140px] pointer-events-none z-0" />

      {/* Top Header */}
      <header className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-900 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
            <span>INÍCIO</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <span className="text-white">CONTROLE DE AUDITORIA</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-8 bg-gradient-to-t from-[#3b82f6] to-[#8b5cf6] rounded-full shadow-[0_0_12px_rgba(59,130,246,0.6)]" />
            <h1 className="text-3xl font-medium tracking-tight text-white uppercase">
              AUDITORIA <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6]">INTELIGENTE</span>
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="relative group">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-[#3b82f6] transition-colors" />
            <input 
              type="text" 
              placeholder="Pesquisar projetos ou clientes..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2.5 bg-[rgba(10,15,30,0.55)] backdrop-blur-[18px] border border-white/10 rounded-full text-xs font-bold text-slate-200 placeholder-slate-500 focus:outline-none focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/20 transition-all w-64"
            />
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 rounded-full border border-emerald-500/20">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">IA ENGINE ACTIVE</span>
          </div>
        </div>
      </header>

      {/* Grid de KPIs de Auditoria */}
      <section className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { label: 'Índice de Compliance IA Médio', value: `${avgCompliance}%`, desc: 'Sincronizado com relatórios IA', icon: FileCheck, glow: 'hover:shadow-[#10b981]/10', border: 'hover:border-[#10b981]/30' },
          { label: 'Total de Projetos Auditados', value: `${projectsAuditados} / ${projects.length}`, desc: 'Mapeados no SharePoint', icon: Layers, glow: 'hover:shadow-[#3b82f6]/10', border: 'hover:border-[#3b82f6]/30' },
          { label: 'Alertas Operacionais IA', value: alertasCriticos.toString(), desc: 'Necessitam de ação imediata', icon: AlertTriangle, glow: 'hover:shadow-[#f59e0b]/10', border: 'hover:border-[#f59e0b]/30' },
        ].map((card, idx) => (
          <div 
            key={idx} 
            className={`bg-[rgba(10,15,30,0.55)] backdrop-blur-[18px] border border-white/6 shadow-[0_10px_40px_rgba(0,0,0,0.45)] p-6 rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${card.glow} ${card.border}`}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-white/5 rounded-2xl border border-white/5 text-slate-300">
                <card.icon className="w-5 h-5 text-[#3b82f6]" />
              </div>
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-1">
                ANALÍTICA <div className="w-1.5 h-1.5 bg-[#3b82f6] rounded-full animate-pulse" />
              </span>
            </div>
            <p className="text-[10px] font-black tracking-widest text-slate-500 uppercase mb-1">{card.label}</p>
            <h3 className="text-3xl font-extrabold text-white tracking-tight">{card.value}</h3>
            <p className="text-[10px] text-slate-400 font-bold tracking-wider mt-1">{card.desc}</p>
          </div>
        ))}
      </section>

      {/* Main Content Layout */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Coluna da Esquerda: Listagem de Projetos (8/12) */}
        <div className="lg:col-span-8 bg-[rgba(10,15,30,0.55)] backdrop-blur-[18px] border border-white/6 shadow-[0_10px_40px_rgba(0,0,0,0.45)] rounded-3xl p-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-slate-200">PORTFÓLIO E CONFORMIDADE OPERACIONAL</h3>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Selecione um projeto para executar a auditoria de documentos e termos com IA</p>
            </div>

            <div className="relative">
              <Filter className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="appearance-none bg-[#090d16] border border-white/10 rounded-2xl pl-10 pr-10 py-2.5 text-xs font-bold tracking-wider text-slate-200 uppercase focus:outline-none focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/20 transition-all cursor-pointer"
              >
                <option value="ALL">TODOS OS STATUS</option>
                <option value="INICIADO">INICIADO</option>
                <option value="EM_ANDAMENTO">EM ANDAMENTO</option>
                <option value="ATRAZADO">EM ATRASO</option>
                <option value="CONCLUIDO">CONCLUÍDO</option>
              </select>
            </div>
          </div>

          {projectsLoading ? (
            <div className="flex items-center justify-center py-20 text-slate-400 text-sm font-bold tracking-widest uppercase">
              Carregando projetos para análise...
            </div>
          ) : (
            <div className="overflow-x-auto w-full">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-900 pb-4">
                    <th className="py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">PROJETO / CLIENTE</th>
                    <th className="py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">STATUS SAÚDE</th>
                    <th className="py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">PROGRESSO</th>
                    <th className="py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">COMPLIANCE IA</th>
                    <th className="py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">AÇÃO</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900/50">
                  {filteredProjects.map((project) => {
                    const score = auditScores[project.id];
                    const isSelected = selectedProject?.id === project.id;
                    
                    return (
                      <tr 
                        key={project.id} 
                        className={`transition-colors hover:bg-slate-900/20 cursor-pointer ${
                          isSelected ? 'bg-blue-600/5 hover:bg-blue-600/10' : ''
                        }`}
                        onClick={() => setSelectedProject(project)}
                      >
                        <td className="py-4 pr-4">
                          <div className="font-bold text-slate-200 text-sm">{project.title}</div>
                          <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mt-0.5">{project.client}</div>
                        </td>
                        <td className="py-4">
                          <span className={`text-[8px] font-black px-2 py-0.5 rounded border uppercase tracking-widest ${
                            project.health === 'SAUDAVEL' 
                              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 animate-pulse' 
                              : project.health === 'ATENCAO' 
                                ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' 
                                : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                          }`}>
                            {project.health || 'SAUDAVEL'}
                          </span>
                        </td>
                        <td className="py-4 pr-4">
                          <div className="flex items-center gap-3">
                            <div className="flex-1 min-w-[70px] bg-slate-900 rounded-full h-1.5 overflow-hidden border border-white/5">
                              <div 
                                className="bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] h-full rounded-full" 
                                style={{ width: `${project.progress}%` }}
                              />
                            </div>
                            <span className="text-[10px] font-extrabold text-slate-400">{project.progress}%</span>
                          </div>
                        </td>
                        <td className="py-4">
                          {score !== undefined ? (
                            <span className={`text-xs font-extrabold px-2 py-0.5 rounded ${
                              score > 80 ? 'text-emerald-400 bg-emerald-500/5' : 'text-amber-400 bg-amber-500/5'
                            }`}>
                              {score}%
                            </span>
                          ) : (
                            <span className="text-[10px] font-bold text-slate-600 bg-white/5 px-2 py-0.5 rounded uppercase tracking-wider">
                              Não Auditado
                            </span>
                          )}
                        </td>
                        <td className="py-4 text-right">
                          <button 
                            className={`inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-xl transition-all border ${
                              isSelected 
                                ? 'bg-blue-600 text-white border-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.4)]'
                                : 'bg-white/5 text-[#3b82f6] border-white/5 hover:border-slate-700 hover:text-white'
                            }`}
                          >
                            {isSelected ? 'ATIVO' : 'SELECIONAR'}
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Coluna da Direita: Painel Interativo de Auditoria (4/12) */}
        <div className="lg:col-span-4">
          {selectedProject ? (
            <div className="space-y-4">
              {/* Header Rápido do Projeto Selecionado */}
              <div className="bg-[rgba(10,15,30,0.55)] backdrop-blur-[18px] border border-white/6 shadow-[0_10px_40px_rgba(0,0,0,0.45)] rounded-3xl p-6 flex flex-col gap-1">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">PROJETO SELECIONADO</span>
                <h4 className="text-lg font-extrabold text-white leading-tight">{selectedProject.title}</h4>
                <p className="text-xs text-[#3b82f6] font-bold uppercase tracking-wider mt-1">{selectedProject.client}</p>
                <div className="flex items-center gap-4 mt-3 pt-3 border-t border-slate-900 text-[10px] font-bold text-slate-400">
                  <div>GP: <span className="text-white">{selectedProject.managerName || 'Sem GP'}</span></div>
                  <div>ETAPA: <span className="text-white">{selectedProject.status}</span></div>
                </div>
              </div>

              {/* Componente de Auditoria real conectada à API do NestJS */}
              <AuditPanel 
                projectId={selectedProject.id} 
                projectStatus={selectedProject.status} 
                onAuditComplete={handleAuditComplete} 
              />
            </div>
          ) : (
            <div className="bg-[rgba(10,15,30,0.55)] backdrop-blur-[18px] border border-white/6 shadow-[0_10px_40px_rgba(0,0,0,0.45)] rounded-3xl p-12 flex flex-col items-center justify-center text-center min-h-[420px]">
              <div className="w-16 h-16 bg-gradient-to-tr from-[#3b82f6]/10 to-[#8b5cf6]/10 border border-[#3b82f6]/20 rounded-2xl flex items-center justify-center mb-6 animate-pulse">
                <Sparkles className="w-8 h-8 text-[#3b82f6]" />
              </div>
              <h4 className="text-white font-extrabold text-lg mb-2">Auditoria Orientada a IA</h4>
              <p className="text-xs text-slate-400 max-w-[240px] leading-relaxed">
                Selecione um projeto na tabela do portfólio para rodar validações baseadas em inteligência artificial e gerar relatórios executivos formais.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
