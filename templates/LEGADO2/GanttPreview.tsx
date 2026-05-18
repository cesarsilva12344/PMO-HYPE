import React from 'react';
import { motion } from 'motion/react';
import { format, startOfMonth, endOfMonth, addMonths, differenceInDays } from 'date-fns';
import { Eye, Activity } from 'lucide-react';
import { StatusReportPayload } from '../types';
import { RiskMatrix } from './RiskMatrix';

interface GanttPreviewProps {
  data: StatusReportPayload;
}

export const GanttPreview: React.FC<GanttPreviewProps> = ({ data }) => {
  const startDate = startOfMonth(new Date(data.reportDate || new Date()));
  const months = Array.from({ length: 12 }, (_, i) => addMonths(startDate, i));
  const totalDays = differenceInDays(endOfMonth(months[11]), startDate);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden sticky top-24">
      <div className="bg-brand-navy p-4 text-white border-b border-white/10">
        <h3 className="text-sm font-bold uppercase tracking-tight flex items-center gap-2">
          <Eye className="w-4 h-4 text-brand-cyan" /> LIVE PREVIEW: CRONOGRAMA
        </h3>
      </div>
      <div className="p-6 bg-slate-50/50">
        <div className="flex mb-4 border-b border-slate-200 pb-2">
          <div className="w-40 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Atividade</div>
          <div className="flex-1 flex">
            {months.slice(0, 8).map((m, i) => (
              <div key={i} className="flex-1 text-[8px] font-black text-slate-300 text-center border-l border-slate-100">
                {format(m, 'MMM/yy').toUpperCase()}
              </div>
            ))}
          </div>
        </div>
        
        <div className="space-y-4 min-h-[300px]">
          {data.tasks.map((task, idx) => {
            const taskStart = new Date(task.start);
            const taskEnd = new Date(task.end);
            const startOffset = Math.max(0, differenceInDays(taskStart, startDate));
            const duration = Math.max(1, differenceInDays(taskEnd, taskStart));
            
            const leftPercent = (startOffset / totalDays) * 100;
            const widthPercent = (duration / totalDays) * 100;

            const barColor = task.status === 'delayed' ? 'bg-brand-red' : task.status === 'completed' ? 'bg-brand-green' : 'bg-brand-cyan';

            return (
              <div key={idx} className="flex items-center group py-0.5 animate-in fade-in slide-in-from-right-2" style={{ animationDelay: `${idx * 50}ms` }}>
                <div className="w-40 text-[9px] text-brand-navy font-bold break-words pr-4 line-clamp-2 leading-tight uppercase tracking-tighter" title={task.name}>
                  {task.isMilestone && <span className="mr-1 text-brand-cyan font-black">◆</span>}
                  {task.name || `Tarefa ${idx + 1}`}
                </div>
                <div className="flex-1 h-5 bg-white/50 rounded-full relative overflow-hidden shadow-inner border border-slate-100 flex items-center">
                  {!task.isMilestone ? (
                    <motion.div 
                      initial={false}
                      animate={{ left: `${leftPercent}%`, width: `${widthPercent}%` }}
                      className={`absolute h-full ${barColor} rounded-full flex items-center justify-end px-1 shadow-sm transition-colors`}
                    >
                      {task.progress > 0 && (
                         <div 
                           className="absolute left-0 top-0 h-full bg-white/20" 
                           style={{ width: `${task.progress}%` }}
                         />
                      )}
                    </motion.div>
                  ) : (
                    <motion.div
                       initial={false}
                       animate={{ left: `${leftPercent}%` }}
                       className="absolute w-3.5 h-3.5 bg-brand-navy rotate-45 border-2 border-white shadow-md flex items-center justify-center -ml-1.5"
                    />
                  )}
                </div>
                <div className="w-8 flex justify-end">
                   {task.responsible && (
                     <div className="w-5 h-5 rounded-full bg-brand-navy text-white border border-white/20 flex items-center justify-center text-[7px] font-black shadow-sm">
                        {task.responsible}
                     </div>
                   )}
                </div>
              </div>
            );
          })}
          {data.tasks.length === 0 && (
             <div className="h-full flex flex-col items-center justify-center text-slate-300 py-20">
                <Activity className="w-12 h-12 mb-2 opacity-20" />
                <p className="text-xs font-medium uppercase tracking-widest">Nenhuma tarefa listada</p>
             </div>
          )}
        </div>

        <div className="mt-8 space-y-6">
          <div className="pt-6 border-t border-slate-100 grid grid-cols-3 gap-4">
             <div className="text-center">
                <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Previsto</p>
                <p className="text-xl font-mono font-bold text-slate-900">{data.kpiPrevisto.toFixed(2)}%</p>
             </div>
             <div className="text-center">
                <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">
                  {data.kpiRealizado > data.kpiPrevisto ? 'À Frente' : (data.kpiPrevisto > data.kpiRealizado ? 'Atenção' : 'No Prazo')}
                </p>
                <p className={`text-xl font-mono font-bold ${data.kpiRealizado >= data.kpiPrevisto ? 'text-brand-green' : 'text-brand-red'}`}>{data.kpiRealizado.toFixed(2)}%</p>
             </div>
             <div className="text-center">
                <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Projeto</p>
                <p className="text-[10px] font-bold text-brand-cyan bg-brand-cyan/5 py-1 rounded mt-2 px-1 truncate">{data.projectName || '---'}</p>
             </div>
          </div>
          
          <RiskMatrix risks={data.detailedRisks} />
        </div>
      </div>
    </div>
  );
};
