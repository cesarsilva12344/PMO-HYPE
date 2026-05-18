import React from 'react';
import { useFormContext, useFieldArray } from 'react-hook-form';
import { Users, Plus, Trash2 } from 'lucide-react';

interface StakeholdersSectionProps {
  getSectionLabel: (id: string) => { title: string; sub: string };
}

export const StakeholdersSection: React.FC<StakeholdersSectionProps> = ({ getSectionLabel }) => {
  const { register, control } = useFormContext();
  const label = getSectionLabel('stakeholders');

  const { fields, append, remove } = useFieldArray({
    control,
    name: "stakeholders"
  });

  return (
    <section className="bg-white p-8 rounded-3xl border border-brand-navy/5 shadow-sm">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-brand-cyan/10 rounded-2xl text-brand-cyan">
          <Users className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-[13px] font-bold text-brand-navy uppercase tracking-tight">{label.title}</h2>
          <p className="text-[10px] text-brand-navy/30 font-bold uppercase tracking-wider">{label.sub}</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {fields.map((field, index) => (
          <div key={field.id} className="p-5 bg-brand-navy/5 rounded-2xl border border-transparent hover:border-brand-cyan/20 transition-all group animate-in zoom-in-95">
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 rounded-full bg-brand-cyan/10 flex items-center justify-center text-brand-cyan font-black text-xs uppercase">
                {index + 1}
              </div>
              <button 
                type="button" 
                onClick={() => remove(index)} 
                className="text-brand-navy/10 hover:text-brand-red p-1 opacity-0 group-hover:opacity-100 transition-all"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="space-y-3">
              <input 
                {...register(`stakeholders.${index}.name`)} 
                className="w-full bg-white px-3 py-2 rounded-xl text-xs font-bold text-brand-navy border-none" 
                placeholder="Nome Completo" 
              />
              <input 
                {...register(`stakeholders.${index}.role`)} 
                className="w-full bg-white px-3 py-2 rounded-xl text-[10px] font-medium text-brand-navy/60 border-none uppercase tracking-wide" 
                placeholder="Cargo / Responsabilidade" 
              />
            </div>
          </div>
        ))}
        <button 
          type="button" 
          onClick={() => append({ name: "", role: "" })} 
          className="h-full min-h-[140px] rounded-2xl border-2 border-dashed border-brand-navy/10 text-[10px] font-black text-brand-navy/30 hover:border-brand-cyan hover:text-brand-cyan transition-all flex flex-col items-center justify-center uppercase tracking-widest gap-2"
        >
          <Plus className="w-5 h-5" /> Novo Stakeholder
        </button>
      </div>
    </section>
  );
};
