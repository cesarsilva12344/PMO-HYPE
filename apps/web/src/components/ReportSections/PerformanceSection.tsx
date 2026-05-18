import React from 'react';
import { useFormContext } from 'react-hook-form';
import { Activity } from 'lucide-react';
import TextareaAutosize from 'react-textarea-autosize';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface PerformanceSectionProps {
  getSectionLabel: (id: string) => { title: string; sub: string };
  chartData: any[];
}

export const PerformanceSection: React.FC<PerformanceSectionProps> = ({ getSectionLabel, chartData }) => {
  const { register } = useFormContext();
  const label = getSectionLabel('desempenho');

  return (
    <section className="bg-white p-8 rounded-3xl border border-brand-navy/5 shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-brand-cyan/10 rounded-2xl text-brand-cyan">
          <Activity className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-[13px] font-bold text-brand-navy uppercase tracking-tight">{label.title}</h2>
          <p className="text-[10px] text-brand-navy/30 font-bold uppercase tracking-wider">{label.sub}</p>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="space-y-6">
          <div className="grid grid-cols-3 gap-4">
            <div className="p-4 bg-brand-navy/5 rounded-2xl">
              <label className="block text-[10px] font-bold text-brand-navy/30 uppercase mb-1 tracking-wider text-center">Previsto</label>
              <input 
                {...register("kpiPrevisto")} 
                className="w-full text-center bg-transparent border-none text-brand-navy font-black text-lg outline-none" 
              />
            </div>
            <div className="p-4 bg-brand-navy/5 rounded-2xl border-l-2 border-brand-cyan">
              <label className="block text-[10px] font-bold text-brand-navy/30 uppercase mb-1 tracking-wider text-center">Realizado</label>
              <input 
                {...register("kpiRealizado")} 
                className="w-full text-center bg-transparent border-none text-brand-navy font-black text-lg outline-none" 
              />
            </div>
            <div className="p-4 bg-brand-navy/5 rounded-2xl">
              <label className="block text-[10px] font-bold text-brand-navy/30 uppercase mb-1 tracking-wider text-center">Desvio</label>
              <input 
                {...register("kpiDesvio")} 
                className="w-full text-center bg-transparent border-none text-brand-navy font-black text-lg outline-none" 
              />
            </div>
          </div>
          <div className="h-[240px] w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorPrev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1e2d4d" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#1e2d4d" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorReal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00e5ff" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#00e5ff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 9, fill: '#1e2d4d4d'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 9, fill: '#1e2d4d4d'}} />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '16px', 
                    border: 'none', 
                    boxShadow: '0 10px 30px -5px rgba(0,0,0,0.1)',
                    fontSize: '11px',
                    fontWeight: 'bold'
                  }}
                />
                <Legend iconType="circle" />
                <Area 
                  type="monotone" 
                  dataKey="previsto" 
                  stroke="#1e2d4d" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorPrev)" 
                  name="Linha Base (Prev)"
                />
                <Area 
                  type="monotone" 
                  dataKey="realizado" 
                  stroke="#00e5ff" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorReal)" 
                  name="Execução (Real)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="space-y-6">
          <div>
            <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-1.5 text-right">Panorama Crítico</label>
            <TextareaAutosize 
              {...register("issuesAndRisksSummary")} 
              minRows={2}
              className="w-full px-4 py-4 bg-brand-navy/5 border-none rounded-xl focus:ring-1 focus:ring-brand-cyan focus:bg-white outline-none text-[12px] transition-all text-brand-navy leading-relaxed resize-none font-medium" 
              placeholder="Resumo executivo de riscos e problemas..." 
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-1.5 text-right">Foco do Mês</label>
            <TextareaAutosize 
              {...register("mainMonthActivities")} 
              minRows={2}
              className="w-full px-4 py-4 bg-brand-navy/5 border-none rounded-xl focus:ring-1 focus:ring-brand-cyan focus:bg-white outline-none text-[12px] transition-all text-brand-navy leading-relaxed resize-none font-medium" 
              placeholder="Principais entregas deste ciclo..." 
            />
          </div>
        </div>
      </div>
    </section>
  );
};
