import React from 'react';
import { useFormContext, useFieldArray } from 'react-hook-form';
import { Clock, Plus, Trash2, Bot, FileCode, FileSpreadsheet } from 'lucide-react';

interface TimelineSectionProps {
  getSectionLabel: (id: string) => { title: string; sub: string };
  handleAIImport: () => void;
  handleXMLImport: () => void;
  handleXLSXImport: () => void;
  isImporting: boolean;
}

export const TimelineSection: React.FC<TimelineSectionProps> = ({ 
  getSectionLabel, 
  handleAIImport, 
  handleXMLImport, 
  handleXLSXImport,
  isImporting 
}) => {
  const { register, control } = useFormContext();
  const label = getSectionLabel('cronograma');

  const { fields, append, remove } = useFieldArray({
    control,
    name: "tasks"
  });

  return (
    <section className="bg-white p-8 rounded-3xl border border-brand-navy/5 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-brand-cyan/10 rounded-2xl text-brand-cyan">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-[13px] font-bold text-brand-navy uppercase tracking-tight">{label.title}</h2>
            <p className="text-[10px] text-brand-navy/30 font-bold uppercase tracking-wider">{label.sub}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleAIImport}
            disabled={isImporting}
            className="px-4 py-2 bg-brand-navy text-white rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-brand-navy/90 transition-all disabled:opacity-50 group shadow-lg shadow-brand-navy/10"
          >
            <Bot className="w-3.5 h-3.5 text-brand-cyan group-hover:scale-110 transition-transform" /> 
            {isImporting ? 'Processando...' : 'Importar com IA'}
          </button>
          <button
            type="button"
            onClick={handleXMLImport}
            className="px-4 py-2 bg-brand-navy/5 text-brand-navy rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-brand-navy/10 transition-all"
          >
            <FileCode className="w-3.5 h-3.5" /> MS Project (XML)
          </button>
          <button
            type="button"
            onClick={handleXLSXImport}
            className="px-4 py-2 bg-brand-navy/5 text-brand-navy rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-brand-navy/10 transition-all"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" /> Excel (XLSX)
          </button>
        </div>
      </div>
      <div className="overflow-x-auto -mx-8 px-8">
        <table className="w-full border-separate border-spacing-y-3">
          <thead>
            <tr className="text-left">
              <th className="px-4 py-2 text-[9px] font-black text-brand-navy/30 uppercase tracking-widest">Tarefa / Milestone</th>
              <th className="px-4 py-2 text-[9px] font-black text-brand-navy/30 uppercase tracking-widest w-[140px]">Início</th>
              <th className="px-4 py-2 text-[9px] font-black text-brand-navy/30 uppercase tracking-widest w-[140px]">Término</th>
              <th className="px-4 py-2 text-[9px] font-black text-brand-navy/30 uppercase tracking-widest w-[100px]">Progresso</th>
              <th className="w-10"></th>
            </tr>
          </thead>
          <tbody>
            {fields.map((field, index) => (
              <tr key={field.id} className="group animate-in slide-in-from-bottom-2 duration-300">
                <td className="bg-brand-navy/5 p-1 rounded-l-xl first:rounded-l-xl last:rounded-r-xl">
                  <input 
                    {...register(`tasks.${index}.name`)} 
                    className="w-full bg-transparent px-4 py-2 text-sm font-bold text-brand-navy border-none focus:ring-0" 
                    placeholder="Nome da atividade..." 
                  />
                </td>
                <td className="bg-brand-navy/5 p-1">
                  <input 
                    type="date" 
                    {...register(`tasks.${index}.start`)} 
                    className="w-full bg-transparent px-4 py-2 text-xs font-medium text-brand-navy border-none focus:ring-0" 
                  />
                </td>
                <td className="bg-brand-navy/5 p-1">
                  <input 
                    type="date" 
                    {...register(`tasks.${index}.end`)} 
                    className="w-full bg-transparent px-4 py-2 text-xs font-medium text-brand-navy border-none focus:ring-0" 
                  />
                </td>
                <td className="bg-brand-navy/5 p-1">
                  <div className="flex items-center px-4">
                    <input 
                      type="number" 
                      {...register(`tasks.${index}.progress`)} 
                      className="w-full bg-transparent py-2 text-xs font-black text-brand-cyan border-none focus:ring-0" 
                    />
                    <span className="text-[10px] font-black text-brand-cyan">%</span>
                  </div>
                </td>
                <td className="px-2">
                  <button 
                    type="button" 
                    onClick={() => remove(index)} 
                    className="text-brand-navy/10 hover:text-brand-red p-2 opacity-0 group-hover:opacity-100 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <button 
          type="button" 
          onClick={() => append({ name: "", start: "", end: "", progress: 0 })} 
          className="mt-4 text-[10px] font-black text-brand-cyan hover:bg-brand-cyan/5 px-4 py-2.5 rounded-xl flex items-center uppercase tracking-widest transition-all border-2 border-dashed border-brand-cyan/20 w-full justify-center"
        >
          <Plus className="w-4 h-4 mr-2" /> Nova Linha de Cronograma
        </button>
      </div>
    </section>
  );
};
