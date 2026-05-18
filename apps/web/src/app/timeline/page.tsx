'use client';

import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Layers, 
  Target, 
  Activity, 
  ShieldAlert, 
  ArrowUpRight, 
  Users, 
  Info,
  Calendar,
  Briefcase,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useRouter } from 'next/navigation';
import api from '../../lib/api';
import { GanttTimeline, GanttTask } from '../../components/GanttTimeline';
import RiskMatrix5x5, { RiskItem } from '../../components/RiskMatrix5x5';

// Banco de dados simulado de Alta Fidelidade (Premium Fallback)
const richMockProjects = [
  {
    id: 'proj-1',
    title: 'Projeto Hype-Core Platform',
    client: 'Neohype Inc.',
    status: 'EM_ANDAMENTO',
    managerName: 'Laura Vasconcelos',
    progress: 78,
    health: 'SAUDAVEL',
    kpiPrevisto: 82.00,
    kpiRealizado: 78.00,
    tasks: [
      { name: 'Levantamento de Requisitos e Escopo', start: '2026-05-01', end: '2026-05-08', progress: 100, status: 'completed', responsible: 'LV' },
      { name: 'Arquitetura e Modelagem de Dados', start: '2026-05-08', end: '2026-05-18', progress: 100, status: 'completed', responsible: 'RL' },
      { name: 'Desenvolvimento da API Gateway', start: '2026-05-18', end: '2026-06-10', progress: 85, status: 'active', responsible: 'CD' },
      { name: 'Homologação das Chaves de Produção', start: '2026-06-01', end: '2026-06-08', progress: 10, status: 'delayed', isMilestone: true, responsible: 'GS' },
      { name: 'Implantação Staging e Testes QA', start: '2026-06-10', end: '2026-06-25', progress: 0, status: 'active', responsible: 'LV' }
    ] as GanttTask[],
    risks: [
      { id: 'r1', code: 'R1', description: 'Atraso na homologação da API de integração do parceiro financeiro', mitigation: 'Utilizar mocks locais e adiantar desenvolvimento do core de mensageria', probability: 4, impact: 5 },
      { id: 'r2', code: 'R2', description: 'Escassez de recursos alocados para design do dashboard analítico', mitigation: 'Redirecionar squad de UX corporativo e contratar designer por demanda', probability: 3, impact: 4 }
    ] as RiskItem[]
  },
  {
    id: 'proj-2',
    title: 'Migração de Cloud Corporativa',
    client: 'Alpha Retail',
    status: 'EM_ANDAMENTO',
    managerName: 'Rodrigo Lima',
    progress: 42,
    health: 'ATENCAO',
    kpiPrevisto: 45.00,
    kpiRealizado: 42.00,
    tasks: [
      { name: 'Mapeamento e Inventário On-Premise', start: '2026-05-01', end: '2026-05-15', progress: 100, status: 'completed', responsible: 'RL' },
      { name: 'Infraestrutura como Código (Terraform)', start: '2026-05-15', end: '2026-06-05', progress: 60, status: 'active', responsible: 'GS' },
      { name: 'Homologação de Performance & Carga', start: '2026-06-01', end: '2026-06-05', progress: 10, status: 'active', isMilestone: true, responsible: 'LV' },
      { name: 'Migração dos Bancos de Dados Prod', start: '2026-06-05', end: '2026-06-20', progress: 0, status: 'active', responsible: 'CD' },
      { name: 'Virada de Chave Completa (Cutover)', start: '2026-06-20', end: '2026-06-25', progress: 0, status: 'active', isMilestone: true, responsible: 'RL' }
    ] as GanttTask[],
    risks: [
      { id: 'r3', code: 'R3', description: 'Instabilidade nos ambientes de staging devido a novas regras de CORS', mitigation: 'Configurar gateway dedicado no Azure API Management', probability: 2, impact: 5 },
      { id: 'r4', code: 'R4', description: 'Possível vazamento de prazos em virtude de múltiplos escopos abertos', mitigation: 'Implementar congelamento de escopo por sprints (Freeze-Sprints)', probability: 5, impact: 2 }
    ] as RiskItem[]
  },
  {
    id: 'proj-3',
    title: 'Implementação de IA no Atendimento',
    client: 'OmniChannel SA',
    status: 'INICIADO',
    managerName: 'Carla Dias',
    progress: 15,
    health: 'SAUDAVEL',
    kpiPrevisto: 12.00,
    kpiRealizado: 15.00,
    tasks: [
      { name: 'Curadoria da Base de Conhecimento', start: '2026-05-01', end: '2026-05-12', progress: 100, status: 'completed', responsible: 'CD' },
      { name: 'Ingestão e Treinamento do Modelo LLM', start: '2026-05-12', end: '2026-05-25', progress: 30, status: 'active', responsible: 'LV' },
      { name: 'Testes E2E de Conversação e Mocks', start: '2026-05-25', end: '2026-06-10', progress: 0, status: 'active', responsible: 'RL' },
      { name: 'Homologação e Auditoria de Segurança', start: '2026-06-08', end: '2026-06-12', progress: 0, status: 'active', isMilestone: true, responsible: 'GS' }
    ] as GanttTask[],
    risks: [
      { id: 'r5', code: 'R5', description: 'Ausência de chaves criptográficas para ambiente de produção local', mitigation: 'Provisionar as credenciais via Cofre de Chaves (Azure KeyVault / Vault)', probability: 3, impact: 2 }
    ] as RiskItem[]
  },
  {
    id: 'proj-4',
    title: 'Auditoria de Processos SAP',
    client: 'Delta Logística',
    status: 'ATRAZADO',
    managerName: 'Gustavo Santos',
    progress: 90,
    health: 'CRITICO',
    kpiPrevisto: 95.00,
    kpiRealizado: 90.00,
    tasks: [
      { name: 'Mapeamento de Processos de Compra/Venda', start: '2026-05-01', end: '2026-05-15', progress: 100, status: 'completed', responsible: 'GS' },
      { name: 'Análise de Gargalos Logísticos', start: '2026-05-15', end: '2026-05-28', progress: 100, status: 'completed', responsible: 'CD' },
      { name: 'Homologação das Novas Regras SAP', start: '2026-05-25', end: '2026-06-05', progress: 70, status: 'delayed', responsible: 'RL' },
      { name: 'Entrega do Relatório Final de Conformidade', start: '2026-06-03', end: '2026-06-05', progress: 0, status: 'delayed', isMilestone: true, responsible: 'LV' }
    ] as GanttTask[],
    risks: [
      { id: 'r6', code: 'R6', description: 'Inconsistência na carga de dados históricos do módulo SAP MM', mitigation: 'Executar scripts de pré-validação antes da carga oficial no sandbox', probability: 4, impact: 4 }
    ] as RiskItem[]
  },
  {
    id: 'proj-5',
    title: 'Redesenho App Mobile v3',
    client: 'Neohype Inc.',
    status: 'CONCLUIDO',
    managerName: 'Laura Vasconcelos',
    progress: 100,
    health: 'SAUDAVEL',
    kpiPrevisto: 100.00,
    kpiRealizado: 100.00,
    tasks: [
      { name: 'Redesenho das Telas de Checkout (UX)', start: '2026-05-01', end: '2026-05-10', progress: 100, status: 'completed', responsible: 'LV' },
      { name: 'Desenvolvimento Frontend (React Native)', start: '2026-05-10', end: '2026-05-25', progress: 100, status: 'completed', responsible: 'RL' },
      { name: 'Lançamento Oficial nas Lojas (App/Play Store)', start: '2026-05-25', end: '2026-05-26', progress: 100, status: 'completed', isMilestone: true, responsible: 'CD' }
    ] as GanttTask[],
    risks: [] as RiskItem[]
  }
];

export default function PortfolioTimeline() {
  const { user, loading } = useAuth();
  const router = useRouter();

  // Estados principais
  const [projects, setProjects] = useState<any[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState<string>('proj-1');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [selectedRisk, setSelectedRisk] = useState<RiskItem | null>(null);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    } else if (user) {
      fetchProjects();
    }
  }, [user, loading, router]);

  const fetchProjects = async () => {
    try {
      const response = await api.get('/projects');
      if (response.data && response.data.length > 0) {
        // Mesclar dados reais com tarefas ricas simuladas por ID
        const merged = response.data.map((p: any) => {
          const matchedMock = richMockProjects.find(m => m.id === p.id || m.title === p.title);
          return {
            ...p,
            kpiPrevisto: matchedMock ? matchedMock.kpiPrevisto : p.progress + 4,
            kpiRealizado: matchedMock ? matchedMock.kpiRealizado : p.progress,
            tasks: matchedMock ? matchedMock.tasks : ([] as GanttTask[]),
            risks: matchedMock ? matchedMock.risks : ([] as RiskItem[])
          };
        });
        setProjects(merged);
      } else {
        setProjects(richMockProjects);
      }
    } catch (error) {
      console.error('Erro ao carregar projetos via API, usando fallback simulado:', error);
      setProjects(richMockProjects);
    } finally {
      setProjectsLoading(false);
    }
  };

  if (loading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#3b82f6]"></div>
      </div>
    );
  }

  // Filtragem
  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          project.client.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || project.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const activeProject = projects.find(p => p.id === selectedProjectId) || projects[0];

  const handleSelectRisk = (risk: RiskItem) => {
    setSelectedRisk(risk);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col p-8 space-y-8 select-none relative overflow-x-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-[#3b82f6]/10 rounded-full blur-[160px] pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#8b5cf6]/10 rounded-full blur-[140px] pointer-events-none z-0" />

      {/* Header Corporativo HYPE */}
      <header className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-900 pb-6">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-8 bg-gradient-to-t from-[#3b82f6] to-[#8b5cf6] rounded-full shadow-[0_0_12px_rgba(59,130,246,0.6)]" />
            <h1 className="text-3xl font-medium tracking-tight text-white uppercase">
              PMO <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6]">HYPE</span> • TIMELINE
            </h1>
          </div>
          <p className="text-slate-400 text-xs font-semibold tracking-widest uppercase mt-1">
            Governança e Linha do Tempo Integrada • Controle Multiprojetos
          </p>
        </div>

        {/* Barra de Filtros Glassmorphism */}
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto relative z-20">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder="Pesquisar projetos..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[rgba(10,15,30,0.55)] backdrop-blur-[18px] border border-white/10 rounded-2xl pl-10 pr-4 py-2.5 text-xs font-semibold text-slate-200 placeholder-slate-500 focus:outline-none focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/20 transition-all duration-300"
            />
          </div>

          <div className="relative">
            <Filter className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="appearance-none bg-[rgba(10,15,30,0.55)] backdrop-blur-[18px] border border-white/10 rounded-2xl pl-10 pr-10 py-2.5 text-xs font-bold tracking-wider text-slate-200 uppercase focus:outline-none focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/20 transition-all duration-300 cursor-pointer"
            >
              <option value="ALL">TODOS OS STATUS</option>
              <option value="INICIADO">INICIADO</option>
              <option value="EM_ANDAMENTO">EM ANDAMENTO</option>
              <option value="ATRAZADO">EM ATRASO</option>
              <option value="CONCLUIDO">CONCLUÍDO</option>
            </select>
          </div>
        </div>
      </header>

      {/* Grid Central */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Coluna Esquerda: Listagem de Projetos */}
        <aside className="lg:col-span-4 flex flex-col gap-4">
          <div className="bg-[rgba(10,15,30,0.55)] backdrop-blur-[18px] border border-white/6 shadow-[0_10px_40px_rgba(0,0,0,0.45)] rounded-3xl p-5">
            <h3 className="text-xs font-black uppercase tracking-widest text-[#3b82f6] mb-4 flex items-center gap-2">
              <Layers className="w-4 h-4" /> Portfólio de Projetos ({filteredProjects.length})
            </h3>

            {projectsLoading ? (
              <div className="py-12 text-center text-slate-500 text-xs font-bold uppercase tracking-widest">
                Carregando projetos...
              </div>
            ) : (
              <div className="space-y-3 max-h-[640px] overflow-y-auto pr-1">
                {filteredProjects.map((project) => {
                  const isSelected = project.id === selectedProjectId;
                  return (
                    <div
                      key={project.id}
                      onClick={() => {
                        setSelectedProjectId(project.id);
                        setSelectedRisk(null);
                      }}
                      className={`p-4 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col gap-2 ${
                        isSelected 
                          ? 'bg-slate-900/60 border-[#3b82f6]/50 shadow-[0_0_15px_rgba(59,130,246,0.15)] translate-x-1' 
                          : 'bg-slate-900/20 border-white/5 hover:border-white/10 hover:bg-slate-900/30'
                      }`}
                    >
                      <div className="flex justify-between items-start gap-3">
                        <div>
                          <h4 className="font-bold text-slate-200 text-xs uppercase leading-snug">{project.title}</h4>
                          <p className="text-[10px] font-semibold text-slate-500 uppercase mt-0.5">{project.client}</p>
                        </div>
                        <span className={`text-[7px] font-black px-1.5 py-0.5 rounded border uppercase tracking-widest ${
                          project.health === 'SAUDAVEL' 
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                            : project.health === 'ATENCAO' 
                              ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' 
                              : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                        }`}>
                          {project.health}
                        </span>
                      </div>

                      {/* Progresso Rápido */}
                      <div className="flex items-center justify-between gap-3 mt-1">
                        <div className="flex-1 bg-slate-950 rounded-full h-1.5 overflow-hidden border border-white/5">
                          <div 
                            className="bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] h-full rounded-full" 
                            style={{ width: `${project.progress}%` }}
                          />
                        </div>
                        <span className="text-[10px] font-mono font-bold text-slate-400">{project.progress}%</span>
                      </div>
                    </div>
                  );
                })}

                {filteredProjects.length === 0 && (
                  <div className="py-12 text-center text-slate-600">
                    <p className="text-xs font-bold uppercase tracking-widest">Nenhum projeto encontrado</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </aside>

        {/* Coluna Direita: Detalhamento do Projeto Selecionado */}
        <main className="lg:col-span-8 flex flex-col gap-8">
          {activeProject ? (
            <>
              {/* Card de Informações Gerais & KPIs */}
              <div className="bg-[rgba(10,15,30,0.55)] backdrop-blur-[18px] border border-white/6 shadow-[0_10px_40px_rgba(0,0,0,0.45)] rounded-3xl p-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-900 pb-5 mb-5">
                  <div>
                    <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">PROJETO ATIVO</span>
                    <h2 className="text-xl font-extrabold text-white uppercase tracking-tight mt-0.5">{activeProject.title}</h2>
                    <div className="flex items-center gap-4 mt-2 text-[10px] font-bold text-slate-400">
                      <span className="flex items-center gap-1.5 uppercase tracking-wider">
                        <Briefcase className="w-3.5 h-3.5 text-[#3b82f6]" /> {activeProject.client}
                      </span>
                      <span className="flex items-center gap-1.5 uppercase tracking-wider">
                        <Users className="w-3.5 h-3.5 text-[#8b5cf6]" /> GP: {activeProject.managerName}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`text-[8px] font-black px-2.5 py-1 rounded border uppercase tracking-wider ${
                      activeProject.status === 'EM_ANDAMENTO' 
                        ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' 
                        : activeProject.status === 'CONCLUIDO' 
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                          : activeProject.status === 'ATRAZADO' 
                            ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' 
                            : 'bg-slate-500/10 text-slate-400 border-slate-500/20'
                    }`}>
                      {activeProject.status.replace('_', ' ')}
                    </span>
                  </div>
                </div>

                {/* Grid de Performance KPIs */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="p-4 bg-slate-900/30 border border-white/5 rounded-2xl text-center">
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1 flex items-center justify-center gap-1">
                      <Calendar className="w-3 h-3 text-slate-500" /> Progresso Previsto
                    </p>
                    <p className="text-xl font-mono font-black text-white">{activeProject.kpiPrevisto.toFixed(2)}%</p>
                  </div>

                  <div className="p-4 bg-slate-900/30 border border-white/5 rounded-2xl text-center">
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1 flex items-center justify-center gap-1">
                      <TrendingUp className="w-3 h-3 text-[#10b981]" /> Progresso Realizado
                    </p>
                    <p className={`text-xl font-mono font-black ${
                      activeProject.kpiRealizado >= activeProject.kpiPrevisto ? 'text-emerald-400' : 'text-rose-400'
                    }`}>{activeProject.kpiRealizado.toFixed(2)}%</p>
                  </div>

                  <div className="p-4 bg-slate-900/30 border border-white/5 rounded-2xl text-center flex flex-col justify-center items-center">
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Status de Prazo</p>
                    <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider ${
                      activeProject.kpiRealizado >= activeProject.kpiPrevisto 
                        ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20' 
                        : 'bg-rose-500/15 text-rose-400 border-rose-500/20'
                    }`}>
                      {activeProject.kpiRealizado >= activeProject.kpiPrevisto ? 'No Prazo' : 'Em Atraso'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Gantt Timeline */}
              <GanttTimeline 
                tasks={activeProject.tasks} 
                projectName={activeProject.title} 
                startDateStr="2026-05-01" 
              />

              {/* Matriz de Riscos & Plano de Mitigação */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
                
                {/* Matriz 5x5 */}
                <div className="xl:col-span-7">
                  <RiskMatrix5x5 
                    risks={activeProject.risks} 
                    readOnly={true} 
                    onSelectRisk={handleSelectRisk}
                  />
                </div>

                {/* Quadro de Mitigação Selecionado */}
                <div className="xl:col-span-5 bg-[rgba(10,15,30,0.55)] backdrop-blur-[18px] border border-white/6 shadow-[0_10px_40px_rgba(0,0,0,0.45)] rounded-3xl p-6 flex flex-col justify-between min-h-[300px]">
                  <div>
                    <h3 className="text-xs font-black uppercase tracking-widest text-[#3b82f6] mb-4 flex items-center gap-2 border-b border-slate-900 pb-3">
                      <ShieldAlert className="w-4 h-4 text-rose-400" /> Governança de Riscos
                    </h3>

                    {selectedRisk ? (
                      <div className="space-y-4 animate-in fade-in duration-300">
                        <div className="flex justify-between items-center bg-slate-900/40 p-2.5 rounded-xl border border-white/5">
                          <span className="text-xs font-black text-[#3b82f6] tracking-wider">{selectedRisk.code}</span>
                          <span className={`text-[8px] font-black px-2 py-0.5 rounded border uppercase tracking-wider ${
                            selectedRisk.probability * selectedRisk.impact >= 15
                              ? 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                              : selectedRisk.probability * selectedRisk.impact >= 10
                                ? 'bg-orange-500/10 text-orange-400 border-orange-500/20'
                                : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                          }`}>
                            Severidade: {selectedRisk.probability * selectedRisk.impact}
                          </span>
                        </div>

                        <div>
                          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Descrição do Risco</p>
                          <p className="text-xs font-bold text-slate-200 leading-snug mt-1">{selectedRisk.description}</p>
                        </div>

                        <div className="pt-3 border-t border-slate-900">
                          <p className="text-[10px] font-black text-[#3b82f6] uppercase tracking-widest">Plano de Mitigação Hype</p>
                          <p className="text-xs text-slate-300 font-medium leading-relaxed mt-1">{selectedRisk.mitigation}</p>
                        </div>
                      </div>
                    ) : (
                      <div className="py-12 flex flex-col items-center justify-center text-center text-slate-500">
                        <Info className="w-10 h-10 mb-3 opacity-20 text-[#3b82f6]" />
                        <p className="text-xs font-bold uppercase tracking-widest leading-snug">Selecione um risco na Matriz de Criticidade 5x5 para auditar seu plano de mitigação.</p>
                      </div>
                    )}
                  </div>

                  {activeProject.risks.length > 0 && !selectedRisk && (
                    <div className="mt-4 p-3 bg-[#3b82f6]/5 border border-[#3b82f6]/10 rounded-2xl flex items-start gap-2.5">
                      <AlertCircle className="w-4 h-4 text-[#3b82f6] shrink-0 mt-0.5" />
                      <p className="text-[10px] text-slate-400 font-medium leading-relaxed">
                        Este projeto possui <strong>{activeProject.risks.length} risco(s)</strong> listados. Clique nos círculos correspondentes no grid para visualizar as ações mitigadoras.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="py-20 flex flex-col items-center justify-center text-slate-500">
              <Calendar className="w-12 h-12 mb-3 opacity-20 text-[#3b82f6]" />
              <p className="text-xs font-bold uppercase tracking-widest">Nenhum projeto no portfólio</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
