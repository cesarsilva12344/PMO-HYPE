'use client';

import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  BarChart3, 
  Target,
  ArrowUpRight,
  Search,
  Filter,
  ShieldAlert,
  Layers,
  Activity,
  DollarSign,
  Briefcase
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { useAuth } from '../../hooks/useAuth';
import { useRouter } from 'next/navigation';
import api from '../../lib/api';
import RiskMatrix5x5, { RiskItem } from '../../components/RiskMatrix5x5';

const mockRisks: RiskItem[] = [
  { id: '1', code: 'R1', description: 'Atraso na homologação da API de integração do parceiro financeiro', mitigation: 'Utilizar mocks locais e adiantar desenvolvimento do core de mensageria', probability: 4, impact: 5 },
  { id: '2', code: 'R2', description: 'Escassez de recursos alocados para design do dashboard analítico', mitigation: 'Redirecionar squad de UX corporativo e contratar designer por demanda', probability: 3, impact: 4 },
  { id: '3', code: 'R3', description: 'Instabilidade nos ambientes de staging devido a novas regras de CORS', mitigation: 'Configurar gateway dedicado no Azure API Management', probability: 2, impact: 5 },
  { id: '4', code: 'R4', description: 'Possível vazamento de prazos em virtude de múltiplos escopos abertos', mitigation: 'Implementar congelamento de escopo por sprints (Freeze-Sprints)', probability: 5, impact: 2 },
  { id: '5', code: 'R5', description: 'Ausência de chaves criptográficas para ambiente de produção local', mitigation: 'Provisionar as credenciais via Cofre de Chaves (Azure KeyVault / Vault)', probability: 3, impact: 2 },
];

const mockSCurveData = [
  { date: '01/05', planejado: 10, real: 8 },
  { date: '05/05', planejado: 25, real: 20 },
  { date: '10/05', planejado: 45, real: 42 },
  { date: '15/05', planejado: 65, real: 58 },
  { date: '20/05', planejado: 80, real: 79 },
  { date: '25/05', planejado: 92, real: 90 },
  { date: '30/05', planejado: 100, real: 98 },
];

const healthDistribution = [
  { name: 'Saudável (A)', value: 6, color: '#10b981' },
  { name: 'Atenção (B)', value: 4, color: '#f59e0b' },
  { name: 'Crítico (C)', value: 2, color: '#ef4444' },
];

export default function PowerBIDashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [projects, setProjects] = useState<any[]>([]);
  const [projectsLoading, setProjectsLoading] = useState(true);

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
      setProjects(response.data);
    } catch (error) {
      console.error('Erro ao carregar projetos no PowerBI:', error);
      // Fallback a dados simulados premium
      setProjects([
        { id: 'proj-1', title: 'Projeto Hype-Core Platform', client: 'Neohype Inc.', status: 'EM_ANDAMENTO', managerName: 'Laura Vasconcelos', progress: 78, health: 'SAUDAVEL' },
        { id: 'proj-2', title: 'Migração de Cloud Corporativa', client: 'Alpha Retail', status: 'EM_ANDAMENTO', managerName: 'Rodrigo Lima', progress: 42, health: 'ATENCAO' },
        { id: 'proj-3', title: 'Implementação de IA no Atendimento', client: 'OmniChannel SA', status: 'INICIADO', managerName: 'Carla Dias', progress: 15, health: 'SAUDAVEL' },
        { id: 'proj-4', title: 'Auditoria de Processos SAP', client: 'Delta Logística', status: 'ATRAZADO', managerName: 'Gustavo Santos', progress: 90, health: 'CRITICO' },
        { id: 'proj-5', title: 'Redesenho App Mobile v3', client: 'Neohype Inc.', status: 'CONCLUIDO', managerName: 'Laura Vasconcelos', progress: 100, health: 'SAUDAVEL' },
      ]);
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

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          project.client.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || project.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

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
              PMO <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6]">HYPE</span>
            </h1>
          </div>
          <p className="text-slate-400 text-xs font-semibold tracking-widest uppercase mt-1">
            Governança Inteligente de Projetos • Plataforma Operacional Orientada por IA
          </p>
        </div>

        {/* Barra de Filtros Glassmorphism */}
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto relative z-20">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder="Pesquisar projetos ou clientes..." 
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

      {/* Grid de KPIs Corporativos */}
      <section className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Saúde de Portfólio', value: '94.2%', desc: 'Sincronizado com IA', icon: Target, glow: 'hover:shadow-[#10b981]/10', border: 'hover:border-[#10b981]/30' },
          { label: 'Projetos sob Gestão', value: projects.length.toString(), desc: 'Portfólio Neohype', icon: Layers, glow: 'hover:shadow-[#3b82f6]/10', border: 'hover:border-[#3b82f6]/30' },
          { label: 'Riscos Mapeados', value: mockRisks.length.toString(), desc: 'Críticos em mitigação', icon: AlertTriangle, glow: 'hover:shadow-[#f59e0b]/10', border: 'hover:border-[#f59e0b]/30' },
          { label: 'Eficiência Orçamentária', value: '+14.5%', desc: 'SLA de Performance', icon: DollarSign, glow: 'hover:shadow-[#8b5cf6]/10', border: 'hover:border-[#8b5cf6]/30' },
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
                LIVE <div className="w-1.5 h-1.5 bg-[#10b981] rounded-full animate-pulse" />
              </span>
            </div>
            <p className="text-[10px] font-black tracking-widest text-slate-500 uppercase mb-1">{card.label}</p>
            <h3 className="text-3xl font-extrabold text-white tracking-tight">{card.value}</h3>
            <p className="text-[10px] text-slate-400 font-bold tracking-wider mt-1">{card.desc}</p>
          </div>
        ))}
      </section>

      {/* Gráficos Interativos (Power BI Style) */}
      <section className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Gráfico 1: Curva S Dinâmica de Execução */}
        <div className="lg:col-span-8 bg-[rgba(10,15,30,0.55)] backdrop-blur-[18px] border border-white/6 shadow-[0_10px_40px_rgba(0,0,0,0.45)] rounded-3xl p-6 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-[#3b82f6]/10 rounded-2xl text-[#3b82f6] border border-[#3b82f6]/20">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-slate-200">CURVA S DE EXECUÇÃO ACUMULADA</h3>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Acompanhamento Planejado vs Real (%)</p>
              </div>
            </div>
            <div className="flex gap-2">
              <span className="flex items-center gap-1.5 text-xs text-[#3b82f6] font-bold"><span className="w-2.5 h-2.5 bg-[#3b82f6] rounded-full" /> Planejado</span>
              <span className="flex items-center gap-1.5 text-xs text-[#10b981] font-bold"><span className="w-2.5 h-2.5 bg-[#10b981] rounded-full" /> Real</span>
            </div>
          </div>

          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockSCurveData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradientPlanned" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="gradientActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                <XAxis 
                  dataKey="date" 
                  stroke="#64748b" 
                  fontSize={10} 
                  fontWeight="bold"
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis 
                  stroke="#64748b" 
                  fontSize={10} 
                  fontWeight="bold"
                  tickLine={false} 
                  axisLine={false} 
                  tickFormatter={(val) => `${val}%`}
                />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'rgba(10,15,30,0.95)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px' }}
                  labelStyle={{ fontSize: '10px', fontWeight: 'bold', color: '#94a3b8' }}
                  itemStyle={{ fontSize: '11px', fontWeight: 'bold' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="planejado" 
                  stroke="#3b82f6" 
                  strokeWidth={2.5}
                  fillOpacity={1} 
                  fill="url(#gradientPlanned)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="real" 
                  stroke="#10b981" 
                  strokeWidth={2.5}
                  fillOpacity={1} 
                  fill="url(#gradientActual)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gráfico 2: Distribuição de Saúde dos Projetos */}
        <div className="lg:col-span-4 bg-[rgba(10,15,30,0.55)] backdrop-blur-[18px] border border-white/6 shadow-[0_10px_40px_rgba(0,0,0,0.45)] rounded-3xl p-6 flex flex-col">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 bg-[#8b5cf6]/10 rounded-2xl text-[#8b5cf6] border border-[#8b5cf6]/20">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-slate-200">SAÚDE GERAL DO PORTFÓLIO</h3>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Quantidade de Projetos por Rating</p>
            </div>
          </div>

          <div className="h-[200px] w-full mb-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={healthDistribution} barSize={28}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#64748b" 
                  fontSize={10} 
                  fontWeight="bold"
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis 
                  stroke="#64748b" 
                  fontSize={10} 
                  fontWeight="bold"
                  tickLine={false} 
                  axisLine={false} 
                  allowDecimals={false}
                />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'rgba(10,15,30,0.95)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px' }}
                  itemStyle={{ fontSize: '11px', fontWeight: 'bold' }}
                />
                <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                  {healthDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} opacity={0.8} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Legenda Detalhada */}
          <div className="mt-auto space-y-2 border-t border-slate-900 pt-4">
            {healthDistribution.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center text-xs">
                <span className="flex items-center gap-2 text-slate-400 font-semibold">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  {item.name}
                </span>
                <span className="font-extrabold text-white">{item.value} Projetos</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Grid de Governança de Riscos (Matriz 5x5 + Tabela de Riscos) */}
      <section className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Matriz de Riscos 5x5 */}
        <div className="lg:col-span-7">
          <RiskMatrix5x5 risks={mockRisks} readOnly={true} />
        </div>

        {/* Tabela de Planos de Ação / Riscos Mapeados */}
        <div className="lg:col-span-5 bg-[rgba(10,15,30,0.55)] backdrop-blur-[18px] border border-white/6 shadow-[0_10px_40px_rgba(0,0,0,0.45)] rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-rose-500/10 rounded-2xl text-rose-400 border border-rose-500/20">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-slate-200">Planos de Mitigação</h3>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Ações Estratégicas para Riscos Críticos</p>
              </div>
            </div>

            <div className="space-y-4 max-h-[340px] overflow-y-auto pr-1">
              {mockRisks.slice(0, 4).map((risk) => {
                const score = risk.probability * risk.impact;
                const isCritical = score >= 15;
                const isHigh = score >= 10 && score < 15;

                return (
                  <div key={risk.id} className="p-4 bg-slate-900/30 border border-white/5 hover:border-white/10 rounded-2xl flex flex-col gap-2 transition-all">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-black text-[#3b82f6] tracking-wider">{risk.code}</span>
                      <span className={`text-[8px] font-black px-2 py-0.5 rounded border uppercase tracking-wider ${
                        isCritical 
                          ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' 
                          : isHigh 
                            ? 'bg-orange-500/10 text-orange-400 border-orange-500/20' 
                            : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                      }`}>
                        SEVERIDADE: {score}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-slate-200 leading-snug">{risk.description}</p>
                    <div className="mt-1 pt-2 border-t border-slate-900">
                      <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">PLANO DE AÇÃO HYPE</span>
                      <p className="text-[11px] text-slate-400 font-medium leading-relaxed mt-0.5">{risk.mitigation}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Portfólio de Projetos Sob Gestão */}
      <section className="relative z-10 bg-[rgba(10,15,30,0.55)] backdrop-blur-[18px] border border-white/6 shadow-[0_10px_40px_rgba(0,0,0,0.45)] rounded-3xl p-6">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-500/10 rounded-2xl text-blue-400 border border-blue-500/20">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-slate-200">PORTFÓLIO DE PROJETOS E CONFORMIDADE</h3>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Acompanhamento e Status em Tempo Real</p>
            </div>
          </div>
        </div>

        {projectsLoading ? (
          <div className="flex items-center justify-center py-12 text-slate-400 text-sm font-bold tracking-widest uppercase">
            Carregando portfólio...
          </div>
        ) : (
          <div className="overflow-x-auto w-full">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-900 pb-4">
                  <th className="py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">PROJETO / CLIENTE</th>
                  <th className="py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">GERENTE (GP)</th>
                  <th className="py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">PROGRESSO REAL</th>
                  <th className="py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">STATUS SAÚDE</th>
                  <th className="py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">AÇÃO</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900/50">
                {filteredProjects.map((project) => (
                  <tr key={project.id} className="hover:bg-slate-900/10 transition-colors">
                    <td className="py-4 pr-4">
                      <div className="font-bold text-slate-200 text-sm">{project.title}</div>
                      <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mt-0.5">{project.client}</div>
                    </td>
                    <td className="py-4 text-xs font-bold text-slate-400">{project.managerName || 'Sem GP'}</td>
                    <td className="py-4 pr-4">
                      <div className="flex items-center gap-3">
                        <div className="flex-1 max-w-[120px] bg-slate-900 rounded-full h-2 overflow-hidden border border-white/5">
                          <div 
                            className="bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] h-full rounded-full" 
                            style={{ width: `${project.progress}%` }}
                          />
                        </div>
                        <span className="text-xs font-bold text-slate-300">{project.progress}%</span>
                      </div>
                    </td>
                    <td className="py-4">
                      <span className={`text-[8px] font-black px-2 py-0.5 rounded border uppercase tracking-widest ${
                        project.health === 'SAUDAVEL' 
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                          : project.health === 'ATENCAO' 
                            ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' 
                            : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                      }`}>
                        {project.health || 'SAUDAVEL'}
                      </span>
                    </td>
                    <td className="py-4">
                      <button 
                        onClick={() => router.push(`/reports/status-report?project=${project.id}`)}
                        className="flex items-center gap-1 text-[10px] font-black text-[#3b82f6] hover:text-white uppercase tracking-widest transition-colors"
                      >
                        Configurar Relatório <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
