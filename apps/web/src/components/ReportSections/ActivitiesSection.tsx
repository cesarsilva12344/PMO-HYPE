import React from 'react';
import { useFormContext, useFieldArray } from 'react-hook-form';
import { Activity, Plus, Trash2 } from 'lucide-react';

interface ActivitiesSectionProps {
  getSectionLabel: (id: string) => { title: string; sub: string };
}

export const ActivitiesSection: React.FC<ActivitiesSectionProps> = ({ getSectionLabel }) => {
  const { register, control } = useFormContext();
  const label = getSectionLabel('atividades');

  const { fields: doneFields, append: appendDone, remove: removeDone } = useFieldArray({
    control,
    name: "activitiesDone"
  });

  const { fields: nextFields, append: appendNext, remove: removeNext } = useFieldArray({
    control,
    name: "activitiesNext"
  });

  return (
    <section className="bg-white p-8 rounded-3xl border border-brand-navy/5 shadow-sm space-y-8">
      <div className="flex items-center gap-3">
        <div className="p-3 bg-blue-500/10 rounded-2xl text-blue-500">
          <Activity className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-[13px] font-bold text-brand-navy uppercase tracking-tight">{label.title}</h2>
          <p className="text-[10px] text-brand-navy/30 font-bold uppercase tracking-wider">{label.sub}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Realizado */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Atividades Realizadas</h3>
            <button 
              type="button"
              onClick={() => appendDone({ description: '' })}
              className="p-1.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-2">
            {doneFields.map((field, index) => (
              <div key={field.id} className="flex gap-2">
                <input 
                  {...register(`activitiesDone.${index}.description` as const)}
                  className="flex-1 px-4 py-2 bg-slate-50 border-none rounded-xl text-xs font-medium outline-none focus:ring-1 focus:ring-blue-500/20"
                  placeholder="Descreva a atividade realizada..."
                />
                <button 
                  type="button"
                  onClick={() => removeDone(index)}
                  className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
            {doneFields.length === 0 && (
              <p className="text-[10px] text-slate-400 italic">Nenhuma atividade adicionada.</p>
            )}
          </div>
        </div>

        {/* Planejado */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Próximos Passos</h3>
            <button 
              type="button"
              onClick={() => appendNext({ description: '' })}
              className="p-1.5 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-2">
            {nextFields.map((field, index) => (
              <div key={field.id} className="flex gap-2">
                <input 
                  {...register(`activitiesNext.${index}.description` as const)}
                  className="flex-1 px-4 py-2 bg-slate-50 border-none rounded-xl text-xs font-medium outline-none focus:ring-1 focus:ring-green-500/20"
                  placeholder="O que será feito em seguida?"
                />
                <button 
                  type="button"
                  onClick={() => removeNext(index)}
                  className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
            {nextFields.length === 0 && (
              <p className="text-[10px] text-slate-400 italic">Nenhuma atividade planejada.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
