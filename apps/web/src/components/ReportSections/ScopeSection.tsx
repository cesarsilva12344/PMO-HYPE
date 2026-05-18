import React from 'react';
import { useFormContext, useFieldArray } from 'react-hook-form';
import { FileText, Plus, Trash2 } from 'lucide-react';
import TextareaAutosize from 'react-textarea-autosize';

interface ScopeSectionProps {
  getSectionLabel: (id: string) => { title: string; sub: string };
}

export const ScopeSection: React.FC<ScopeSectionProps> = ({ getSectionLabel }) => {
  const { register, control } = useFormContext();
  const label = getSectionLabel('escopo');

  const { fields, append, remove } = useFieldArray({
    control,
    name: "scopeBenefits"
  });

  return (
    <section className="bg-white p-8 rounded-3xl border border-brand-navy/5 shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-brand-cyan/10 rounded-2xl text-brand-cyan">
          <FileText className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-[13px] font-bold text-brand-navy uppercase tracking-tight">{label.title}</h2>
          <p className="text-[10px] text-brand-navy/30 font-bold uppercase tracking-wider">{label.sub}</p>
        </div>
      </div>
      <div className="space-y-6">
        <div>
          <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-1.5">Conteúdo Principal</label>
          <TextareaAutosize 
            {...register("scopeObjective")} 
            minRows={3}
            className="w-full px-4 py-4 bg-brand-navy/5 border-none rounded-xl focus:ring-1 focus:ring-brand-cyan focus:bg-white outline-none text-sm transition-all text-brand-navy leading-relaxed resize-none" 
            placeholder="Defina a pauta, missão ou objetivo..." 
          />
        </div>
        <div>
          <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-2.5">Detalhamento / Benefícios</label>
          <div className="space-y-3">
            {fields.map((field, index) => (
              <div key={field.id} className="flex gap-3 animate-in fade-in slide-in-from-left-2 transition-all">
                <input 
                  {...register(`scopeBenefits.${index}`)} 
                  className="flex-1 px-4 py-2.5 bg-brand-navy/5 border-none rounded-xl text-sm text-brand-navy font-medium" 
                  placeholder="Item detalhado..." 
                />
                <button 
                  type="button" 
                  onClick={() => remove(index)} 
                  className="text-brand-navy/20 hover:text-brand-red transition-colors p-2"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
            <button 
              type="button" 
              onClick={() => append("")} 
              className="text-[10px] font-bold text-brand-cyan hover:opacity-80 flex items-center uppercase tracking-widest mt-2 px-1"
            >
              <Plus className="w-3.5 h-3.5 mr-1.5" /> Adicionar Item
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
