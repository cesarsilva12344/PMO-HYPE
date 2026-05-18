'use client';

import React from 'react';
import { Calendar, User, Clock, CheckCircle2, AlertTriangle } from 'lucide-react';

// Interfaces
export interface GanttTask {
  name: string;
  start: string; // ISO date string e.g. '2026-05-01'
  end: string;   // ISO date string e.g. '2026-05-20'
  progress: number; // 0 to 100
  status: 'active' | 'completed' | 'delayed';
  isMilestone?: boolean;
  responsible?: string; // e.g. 'LV'
}

interface GanttTimelineProps {
  tasks: GanttTask[];
  projectName?: string;
  startDateStr?: string;
}

// Utilitários nativos resilientes de Data para evitar dependências extras
const startOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1);
const endOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth() + 1, 0);
const addMonths = (date: Date, months: number) => {
  const d = new Date(date);
  d.setMonth(d.getMonth() + months);
  return d;
};
const differenceInDays = (dateLeft: Date, dateRight: Date) => {
  const timeDiff = dateLeft.getTime() - dateRight.getTime();
  return Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
};
const formatMonthYear = (date: Date) => {
  const monthsShort = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];
  const month = monthsShort[date.getMonth()];
  const year = date.getFullYear().toString().slice(-2);
  return `${month}/${year}`;
};

export const GanttTimeline: React.FC<GanttTimelineProps> = ({ 
  tasks, 
  projectName = 'Projeto Hype', 
  startDateStr 
}) => {
  // Define data de início do cronograma (data informada ou menor data de início das tarefas, ou data atual)
  let initialDate = new Date();
  if (startDateStr) {
    initialDate = new Date(startDateStr);
  } else if (tasks.length > 0) {
    const startDates = tasks.map(t => new Date(t.start).getTime());
    initialDate = new Date(Math.min(...startDates));
  }

  const startDate = startOfMonth(initialDate);
  const months = Array.from({ length: 12 }, (_, i) => addMonths(startDate, i));
  const totalDays = differenceInDays(endOfMonth(months[11]), startDate);

  return (
    <div className="bg-[rgba(10,15,30,0.55)] backdrop-blur-[18px] border border-white/6 shadow-[0_10px_40px_rgba(0,0,0,0.45)] rounded-3xl overflow-hidden flex flex-col w-full">
      {/* Cabeçalho do Gantt */}
      <div className="bg-slate-900/60 px-6 py-4 border-b border-white/5 flex justify-between items-center">
        <h3 className="text-xs font-black uppercase tracking-widest text-[#3b82f6] flex items-center gap-2">
          <Calendar className="w-4 h-4" /> CRONOGRAMA INTEGRADO: {projectName}
        </h3>
        <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-1.5 bg-slate-950/40 px-3 py-1 rounded-full border border-white/5">
          LIVE <div className="w-1.5 h-1.5 bg-[#10b981] rounded-full animate-pulse" />
        </span>
      </div>

      <div className="p-6 overflow-x-auto">
        <div className="min-w-[650px]">
          {/* Header dos Meses */}
          <div className="flex mb-6 border-b border-slate-900 pb-3">
            <div className="w-48 text-[9px] font-black text-slate-500 uppercase tracking-widest">Atividade</div>
            <div className="flex-1 flex">
              {months.slice(0, 8).map((m, i) => (
                <div key={i} className="flex-1 text-[9px] font-black text-slate-400 text-center border-l border-slate-900">
                  {formatMonthYear(m)}
                </div>
              ))}
            </div>
          </div>

          {/* Listagem de Tarefas */}
          <div className="space-y-4">
            {tasks.map((task, idx) => {
              const taskStart = new Date(task.start);
              const taskEnd = new Date(task.end);
              const startOffset = Math.max(0, differenceInDays(taskStart, startDate));
              const duration = Math.max(1, differenceInDays(taskEnd, taskStart));
              
              const leftPercent = Math.min(100, Math.max(0, (startOffset / totalDays) * 100));
              const widthPercent = Math.min(100 - leftPercent, Math.max(1.5, (duration / totalDays) * 100));

              // Definição de Cores Premium por Status
              let barColor = 'from-[#3b82f6] to-[#8b5cf6]'; // active (azul/roxo)
              let shadowGlow = 'shadow-[#3b82f6]/20';
              let statusText = 'Em Andamento';
              let StatusIcon = Clock;
              let statusClass = 'text-blue-400 bg-blue-500/10 border-blue-500/20';

              if (task.status === 'completed') {
                barColor = 'from-[#10b981] to-[#059669]';
                shadowGlow = 'shadow-[#10b981]/20';
                statusText = 'Concluído';
                StatusIcon = CheckCircle2;
                statusClass = 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
              } else if (task.status === 'delayed') {
                barColor = 'from-[#ef4444] to-[#dc2626]';
                shadowGlow = 'shadow-[#ef4444]/20';
                statusText = 'Atrasado';
                StatusIcon = AlertTriangle;
                statusClass = 'text-rose-400 bg-rose-500/10 border-rose-500/20';
              }

              return (
                <div key={idx} className="flex items-center group/item hover:bg-white/[0.02] py-2 px-1.5 rounded-xl transition-all duration-200">
                  {/* Nome da Tarefa */}
                  <div className="w-48 text-[11px] text-slate-200 font-bold break-words pr-4 line-clamp-2 leading-snug uppercase tracking-tight" title={task.name}>
                    {task.isMilestone && <span className="mr-1.5 text-amber-400 font-black">◆</span>}
                    {task.name || `Tarefa ${idx + 1}`}
                  </div>

                  {/* Canal/Trilho da Barra de Gantt */}
                  <div className="flex-1 h-6 bg-slate-900/60 rounded-full relative overflow-hidden shadow-inner border border-white/5 flex items-center">
                    {!task.isMilestone ? (
                      <div 
                        style={{ left: `${leftPercent}%`, width: `${widthPercent}%` }}
                        className={`absolute h-4 bg-gradient-to-r ${barColor} rounded-full flex items-center justify-end px-1 shadow-[0_0_8px_rgba(0,0,0,0.5)] ${shadowGlow} transition-all duration-500 ease-out`}
                      >
                        {/* Sub-barra de progresso real preenchido */}
                        {task.progress > 0 && (
                          <div 
                            className="absolute left-0 top-0 h-full bg-white/20 rounded-full" 
                            style={{ width: `${task.progress}%` }}
                          />
                        )}
                        {/* Texto de porcentagem flutuante no hover */}
                        <span className="opacity-0 group-hover/item:opacity-100 transition-opacity duration-200 text-[8px] font-black text-white px-1 relative z-10">
                          {task.progress}%
                        </span>
                      </div>
                    ) : (
                      // Milestone (losango 45º)
                      <div
                        style={{ left: `${leftPercent}%` }}
                        className="absolute w-3.5 h-3.5 bg-gradient-to-tr from-amber-500 to-yellow-400 rotate-45 border-2 border-white shadow-[0_0_10px_rgba(245,158,11,0.6)] flex items-center justify-center -ml-1.5 transition-all duration-500 ease-out"
                        title={`Milestone: ${task.name}`}
                      />
                    )}
                  </div>

                  {/* Informações Auxiliares (Status e Responsável) */}
                  <div className="flex items-center gap-3 pl-4">
                    {/* Badge de Status */}
                    <div className={`hidden sm:flex items-center gap-1 text-[9px] font-black px-2 py-0.5 rounded-full border uppercase tracking-wider ${statusClass}`}>
                      <StatusIcon className="w-2.5 h-2.5" />
                      {statusText}
                    </div>

                    {/* Avatar do Responsável */}
                    <div className="w-8 flex justify-end">
                      {task.responsible ? (
                        <div 
                          className="w-5 h-5 rounded-full bg-slate-800 text-slate-200 border border-white/10 flex items-center justify-center text-[8px] font-extrabold shadow-sm hover:border-[#3b82f6] hover:text-[#3b82f6] transition-colors"
                          title={`Responsável: ${task.responsible}`}
                        >
                          {task.responsible}
                        </div>
                      ) : (
                        <div className="w-5 h-5 rounded-full bg-slate-900 border border-white/5 flex items-center justify-center text-slate-600 text-[8px]">
                          <User className="w-2.5 h-2.5" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

            {tasks.length === 0 && (
              <div className="py-20 flex flex-col items-center justify-center text-slate-500">
                <Calendar className="w-10 h-10 mb-3 opacity-20 text-[#3b82f6]" />
                <p className="text-xs font-bold uppercase tracking-widest">Nenhuma tarefa no cronograma</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
