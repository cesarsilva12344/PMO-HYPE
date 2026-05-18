import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  Projector, 
  FileText, 
  Briefcase, 
  ShieldAlert,
  ArrowUpRight, 
  Plus,
  Activity
} from 'lucide-react';

// Simplified cn helper if not available globally
const cn = (...classes: (string | boolean | undefined)[]) => classes.filter(Boolean).join(' ');

const typeData = [
  { name: 'Desenvolvimento', value: 45, color: '#00f7ff' }, // brand-cyan
  { name: 'Infraestrutura', value: 25, color: '#003366' }, // brand-navy
  { name: 'Processos', value: 20, color: '#00ff9d' }, // brand-green
  { name: 'Marketing', value: 10, color: '#334155' }, // slate-700
];

const docData = [
  { name: 'Jan', docs: 12 },
  { name: 'Fev', docs: 19 },
  { name: 'Mar', docs: 15 },
  { name: 'Abr', docs: 22 },
  { name: 'Mai', docs: 30 },
  { name: 'Jun', docs: 25 },
];

export default function Dashboard() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700 max-w-[1200px] mx-auto py-8 px-6">
      <div className="flex flex-col mb-8">
        <h1 className="text-xl font-bold text-brand-navy flex items-center gap-2">
            <div className="w-2 h-6 bg-brand-cyan rounded-full"></div>
            Dashboard de <span className="text-brand-cyan">PORTFÓLIO PMO</span>
        </h1>
        <p className="text-xs text-brand-navy/40 font-bold uppercase tracking-widest mt-1 ml-4">Visão Geral de Performance</p>
      </div>

      {/* PMO Convergent Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total de Projetos" 
          value="42" 
          change="+4 este mês" 
          isPositive={true} 
          icon={Briefcase} 
        />
        <StatCard 
          title="Saúde do Portfólio" 
          value="92%" 
          change="+2%" 
          isPositive={true} 
          icon={Activity} 
        />
        <StatCard 
          title="Documentos Gerados" 
          value="158" 
          change="+24%" 
          isPositive={true} 
          icon={FileText} 
        />
        <StatCard 
          title="Governança" 
          value="8.4" 
          change="Score Ótimo" 
          isPositive={true} 
          icon={ShieldAlert}
          isScore={true}
        />
      </div>

      {/* Main Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Project Types Distribution */}
        <div className="bg-white p-8 rounded-3xl border border-brand-navy/10 shadow-sm lg:col-span-1">
          <h3 className="text-xl font-bold mb-1 text-brand-navy">Distribuição por Tipo</h3>
          <p className="text-sm text-slate-500 mb-8">Mix de categorias do portfólio</p>
          
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={typeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {typeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="space-y-3 mt-4">
            {typeData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-slate-600 font-medium">{item.name}</span>
                </div>
                <span className="font-bold text-brand-navy">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Curve / Doc Generation */}
        <div className="bg-white p-8 rounded-3xl border border-brand-navy/10 shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-bold text-brand-navy">Produção de Documentos</h3>
              <p className="text-sm text-slate-500">Volume de entregas formais via IA</p>
            </div>
            <button className="text-brand-cyan bg-brand-navy px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1 hover:opacity-90 transition-all">
              Ver todos <Plus size={14} />
            </button>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={docData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.05)' }}
                />
                <Bar dataKey="docs" fill="#003366" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Suggested PMO View: Budget vs Allocation */}
      <div className="bg-brand-navy rounded-3xl p-10 text-white shadow-xl shadow-brand-navy/10 flex flex-col md:flex-row items-center gap-8 overflow-hidden relative">
        <div className="relative z-10 space-y-5 max-w-lg">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-cyan/20 border border-brand-cyan/30 text-[10px] font-bold uppercase tracking-widest text-brand-cyan">
            Visão Sugerida por PMO
          </div>
          <h2 className="text-3xl font-black leading-tight">Saúde Financeira e Alocação de Recursos</h2>
          <p className="text-white/70 leading-relaxed">
            Identificamos que 85% do orçamento do Q2 já foi empenhado. Recomendamos revisar a alocação do Módulo de Sustentação para evitar estouro em Junho.
          </p>
          <div className="flex gap-4 pt-2">
            <button className="bg-brand-cyan text-brand-navy px-8 py-3 rounded-full font-bold text-xs uppercase tracking-widest transition-transform hover:scale-105 active:scale-95 shadow-lg shadow-brand-cyan/20">
              Analisar Detalhes
            </button>
            <button className="bg-white/5 text-white border border-white/20 px-8 py-3 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-white/10 transition-colors">
              Ignorar
            </button>
          </div>
        </div>
        <div className="hidden md:block absolute right-[-50px] top-[-50px] opacity-10 text-brand-cyan">
          <Projector size={400} />
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, change, isPositive, icon: Icon, warning, isScore }: any) {
  return (
    <div className="bg-white p-6 rounded-3xl border border-brand-navy/10 shadow-sm transition-all hover:shadow-xl hover:border-brand-cyan/30 group">
      <div className="flex items-center justify-between mb-4">
        <div className={cn(
          "p-3 rounded-2xl transition-colors shadow-sm",
          warning ? "bg-brand-red/10 text-brand-red" : 
          isScore ? "bg-amber-500/10 text-amber-500" :
          "bg-brand-navy text-brand-cyan"
        )}>
          <Icon size={24} />
        </div>
        <div className={cn(
          "flex items-center gap-1 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full",
          isPositive ? "bg-brand-green/10 text-brand-green border border-brand-green/10" : "bg-brand-red/10 text-brand-red border border-brand-red/10"
        )}>
          {change}
        </div>
      </div>
      <div>
        <p className="text-xs font-bold text-slate-400 mb-1 uppercase tracking-tight">{title}</p>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-black text-brand-navy tracking-tight">{value}</span>
          {isScore && <span className="text-slate-300 font-bold text-sm">/ 10</span>}
        </div>
      </div>
    </div>
  );
}
