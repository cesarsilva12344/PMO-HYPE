import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Users, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  MoreVertical,
  ExternalLink,
  Filter
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';

const data = [
  { name: 'Jan', value: 400 },
  { name: 'Fev', value: 300 },
  { name: 'Mar', value: 600 },
  { name: 'Abr', value: 800 },
  { name: 'Mai', value: 500 },
  { name: 'Jun', value: 900 },
];

const StatCard = ({ label, value, icon: Icon, trend, color }: any) => (
  <div className="glass-card p-6 flex flex-col gap-4">
    <div className="flex justify-between items-start">
      <div className={`p-2 rounded-lg bg-${color}/10 text-${color}`}>
        <Icon size={20} />
      </div>
      <div className={`flex items-center gap-1 text-xs font-medium ${trend >= 0 ? 'text-status-success' : 'text-status-error'}`}>
        {trend >= 0 ? '+' : ''}{trend}%
        <TrendingUp size={12} className={trend < 0 ? 'rotate-180' : ''} />
      </div>
    </div>
    <div>
      <p className="text-text-muted text-xs font-medium uppercase tracking-wider">{label}</p>
      <h3 className="text-2xl font-bold mt-1">{value}</h3>
    </div>
  </div>
);

export const DashboardPage: React.FC = () => {
  return (
    <div className="space-y-8 pb-12">
      {/* Page Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Visão Geral</h1>
          <p className="text-text-secondary mt-1">Bem-vindo de volta. Aqui está o que está acontecendo no seu portfólio.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/5 rounded-lg text-sm font-medium hover:bg-white/10 transition-all">
            <Filter size={16} />
            Filtros
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-accent-blue text-white rounded-lg text-sm font-medium hover:bg-accent-blue/90 transition-all shadow-lg shadow-accent-blue/20">
            Exportar Dados
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Projetos Ativos" value="12" icon={Clock} trend={12} color="accent-blue" />
        <StatCard label="Colaboradores" value="48" icon={Users} trend={5} color="accent-purple" />
        <StatCard label="Entregas no Prazo" value="94%" icon={CheckCircle2} trend={2} color="status-success" />
        <StatCard label="Riscos Críticos" value="03" icon={AlertCircle} trend={-15} color="status-error" />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 glass-card p-6 flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="font-bold text-lg">Performance de Entrega</h3>
              <p className="text-xs text-text-muted">Volume de atividades concluídas por mês</p>
            </div>
            <select className="bg-white/5 border border-white/5 rounded-md px-2 py-1 text-xs focus:outline-none">
              <option>Últimos 6 meses</option>
              <option>Último ano</option>
            </select>
          </div>
          
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-accent-blue)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--color-accent-blue)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 11, fill: 'var(--color-text-muted)' }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 11, fill: 'var(--color-text-muted)' }} 
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--color-surface)', 
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px',
                    fontSize: '12px'
                  }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="var(--color-accent-blue)" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorValue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Secondary Chart/List */}
        <div className="glass-card p-6 flex flex-col">
          <h3 className="font-bold text-lg mb-6">Saúde por Cliente</h3>
          <div className="space-y-6 flex-1">
            {[
              { name: 'Globex Corp', health: 95, color: 'var(--color-status-success)' },
              { name: 'Nexus Info', health: 78, color: 'var(--color-status-warning)' },
              { name: 'CyberDyne', health: 42, color: 'var(--color-status-error)' },
              { name: 'Stark Ind', health: 88, color: 'var(--color-status-success)' },
            ].map((client) => (
              <div key={client.name} className="space-y-2">
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-text-primary">{client.name}</span>
                  <span style={{ color: client.color }}>{client.health}%</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${client.health}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: client.color }}
                  />
                </div>
              </div>
            ))}
          </div>
          <button className="mt-8 w-full py-2 bg-white/5 border border-white/5 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-all text-text-secondary hover:text-text-primary">
            Ver Detalhes do Portfólio
          </button>
        </div>
      </div>

      {/* Recent Projects Table */}
      <div className="glass-card overflow-hidden">
        <div className="p-6 border-b border-border/50 flex justify-between items-center">
          <h3 className="font-bold text-lg">Projetos Recentes</h3>
          <button className="text-accent-blue text-xs font-bold uppercase tracking-widest hover:underline flex items-center gap-1">
            Ver Todos <ExternalLink size={12} />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] uppercase tracking-widest text-text-muted border-b border-border/50">
                <th className="px-6 py-4 font-bold">Projeto</th>
                <th className="px-6 py-4 font-bold">Cliente</th>
                <th className="px-6 py-4 font-bold">Gerente</th>
                <th className="px-6 py-4 font-bold">Status</th>
                <th className="px-6 py-4 font-bold"></th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {[
                { id: 1, name: 'Transformação Digital', client: 'Globex Corp', manager: 'Alice Smith', status: 'Ativo', color: 'status-success' },
                { id: 2, name: 'Migração Cloud', client: 'Nexus Info', manager: 'John Doe', status: 'Em Pausa', color: 'status-warning' },
                { id: 3, name: 'Segurança Cibernética', client: 'CyberDyne', manager: 'Charlie B.', status: 'Concluído', color: 'accent-blue' },
              ].map((project) => (
                <tr key={project.id} className="border-b border-border/50 hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4 font-bold text-text-primary">{project.name}</td>
                  <td className="px-6 py-4 text-text-secondary">{project.client}</td>
                  <td className="px-6 py-4 text-text-secondary">{project.manager}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border border-${project.color}/20 bg-${project.color}/5 text-${project.color}`}>
                      {project.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-text-muted hover:text-text-primary transition-colors">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
