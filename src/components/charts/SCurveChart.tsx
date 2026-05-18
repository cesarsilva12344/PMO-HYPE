import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ReferenceLine
} from 'recharts';

interface SCurveData {
  period: string;
  planned: number;
  actual: number;
}

interface SCurveChartProps {
  data: SCurveData[];
  title?: string;
}

export const SCurveChart: React.FC<SCurveChartProps> = ({ data, title = "Curva S do Projeto" }) => {
  return (
    <div className="glass-card p-6 flex flex-col h-full">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="font-bold text-lg text-text-primary">{title}</h3>
          <p className="text-xs text-text-muted">Progresso Acumulado (Planejado vs Real)</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-accent-blue"></div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted">Planejado</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-accent-purple"></div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted">Realizado</span>
          </div>
        </div>
      </div>

      <div className="flex-1 min-h-[250px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorPlanned" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-accent-blue)" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="var(--color-accent-blue)" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-accent-purple)" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="var(--color-accent-purple)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
            <XAxis 
              dataKey="period" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 10, fill: 'var(--color-text-muted)' }} 
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 10, fill: 'var(--color-text-muted)' }} 
              domain={[0, 100]}
              tickFormatter={(val) => `${val}%`}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'var(--color-surface)', 
                border: '1px solid var(--color-border)',
                borderRadius: '8px',
                fontSize: '11px',
                backdropFilter: 'blur(10px)'
              }} 
            />
            <Area 
              type="monotone" 
              dataKey="planned" 
              stroke="var(--color-accent-blue)" 
              strokeWidth={3}
              strokeDasharray="5 5"
              fillOpacity={1} 
              fill="url(#colorPlanned)" 
              name="Planejado"
            />
            <Area 
              type="monotone" 
              dataKey="actual" 
              stroke="var(--color-accent-purple)" 
              strokeWidth={4}
              fillOpacity={1} 
              fill="url(#colorActual)" 
              name="Realizado"
            />
            <ReferenceLine y={100} stroke="rgba(255,255,255,0.1)" strokeDasharray="3 3" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
