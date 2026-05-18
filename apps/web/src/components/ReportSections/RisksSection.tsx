import React from 'react';
import { useFormContext, useFieldArray } from 'react-hook-form';
import { ShieldAlert, Plus, Trash2 } from 'lucide-react';

interface RisksSectionProps {
  getSectionLabel: (id: string) => { title: string; sub: string };
}

export const RisksSection: React.FC<RisksSectionProps> = ({ getSectionLabel }) => {
  const { register, control } = useFormContext();
  const label = getSectionLabel('riscos');

  const { fields, append, remove } = useFieldArray({
    control,
    name: "risks"
  });

  return (
    <section className="bg-white p-8 rounded-3xl border border-brand-navy/5 shadow-sm space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-3 bg-red-500/10 rounded-2xl text-red-500">
          <ShieldAlert className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-[13px] font-bold text-brand-navy uppercase tracking-tight">{label.title}</h2>
          <p className="text-[10px] text-brand-navy/30 font-bold uppercase tracking-wider">{label.sub}</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Matriz de Riscos Ativos</h3>
          <button 
            type="button"
            onClick={() => append({ impact: 'MÉDIO', description: '', mitigation: '' })}
            className="p-1.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors flex items-center gap-1.5 text-[10px] font-bold uppercase"
          >
            <Plus className="w-3.5 h-3.5" /> Adicionar Risco
          </button>
        </div>

        <div className="space-y-3">
          {fields.map((field, index) => (
            <div key={field.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col gap-3 group relative">
              <button 
                type="button"
                onClick={() => remove(index)}
                className="absolute top-4 right-4 p-1.5 text-slate-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
              >
                <Trash2 className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="md:col-span-1">
                  <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Impacto</label>
                  <select 
                    {...register(`risks.${index}.impact` as const)}
                    className="w-full px-3 py-2 bg-white border-none rounded-lg text-[10px] font-bold outline-none focus:ring-1 focus:ring-red-500/20"
                  >
                    <option value="BAIXO">🟢 BAIXO</option>
                    <option value="MÉDIO">🟡 MÉDIO</option>
                    <option value="ALTO">🔴 ALTO</option>
                  </select>
                </div>
                <div className="md:col-span-3">
                  <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Descrição do Risco</label>
                  <input 
                    {...register(`risks.${index}.description` as const)}
                    className="w-full px-3 py-2 bg-white border-none rounded-lg text-xs font-medium outline-none focus:ring-1 focus:ring-red-500/20"
                    placeholder="ex: Atraso na entrega de hardware crítico"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Plano de Mitigação / Ação</label>
                <input 
                  {...register(`risks.${index}.mitigation` as const)}
                  className="w-full px-3 py-2 bg-white border-none rounded-lg text-xs font-medium outline-none focus:ring-1 focus:ring-red-500/20"
                  placeholder="ex: Acionar fornecedor reserva e revisar cronograma"
                />
              </div>
            </div>
          ))}
          {fields.length === 0 && (
            <div className="py-8 text-center border-2 border-dashed border-slate-100 rounded-3xl">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Nenhum risco mapeado no momento</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
