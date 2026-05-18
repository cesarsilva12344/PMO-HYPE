import React from 'react';
import { useFormContext } from 'react-hook-form';
import { Layout } from 'lucide-react';

interface IdentificationSectionProps {
  templateId: string;
  getSectionLabel: (id: string) => { title: string; sub: string };
}

export const IdentificationSection: React.FC<IdentificationSectionProps> = ({ templateId, getSectionLabel }) => {
  const { register } = useFormContext();
  const label = getSectionLabel('identificacao');

  return (
    <section className="bg-white p-8 rounded-3xl border border-brand-navy/5 shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-brand-cyan/10 rounded-2xl text-brand-cyan">
          <Layout className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-[13px] font-bold text-brand-navy uppercase tracking-tight">{label.title}</h2>
          <p className="text-[10px] text-brand-navy/30 font-bold uppercase tracking-wider">{label.sub}</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-1.5">Entidade / Cliente</label>
          <input 
            {...register("clientName")} 
            className="w-full px-4 py-2.5 bg-brand-navy/5 border-none rounded-xl focus:ring-1 focus:ring-brand-cyan focus:bg-white outline-none text-sm transition-all text-brand-navy font-medium" 
            placeholder="ex: Globex Corp" 
          />
        </div>
        <div>
          <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-1.5">Operação / Projeto</label>
          <input 
            {...register("projectName")} 
            className="w-full px-4 py-2.5 bg-brand-navy/5 border-none rounded-xl focus:ring-1 focus:ring-brand-cyan focus:bg-white outline-none text-sm transition-all text-brand-navy font-medium" 
            placeholder="ex: Reestruturação Digital" 
          />
        </div>
        <div>
          <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-1.5">Data de Referência</label>
          <input 
            type="date" 
            {...register("reportDate")} 
            className="w-full px-4 py-2.5 bg-brand-navy/5 border-none rounded-xl focus:ring-1 focus:ring-brand-cyan focus:bg-white outline-none text-sm transition-all text-brand-navy font-medium" 
          />
        </div>
        <div>
          <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-1.5">Marcador "Estamos Aqui"</label>
          <input 
            type="date" 
            {...register("currentMarkerDate")} 
            className="w-full px-4 py-2.5 bg-brand-navy/5 border-none rounded-xl focus:ring-1 focus:ring-brand-cyan focus:bg-white outline-none text-sm transition-all text-brand-navy font-medium" 
          />
        </div>
        <div>
          <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-1.5">
            {templateId === 'change-request' ? 'N°. Change Request' : 'Versão do Template'}
          </label>
          <input 
            {...register(templateId === 'change-request' ? "changeNumber" : "templateVersion")} 
            className="w-full px-4 py-2.5 bg-brand-navy/5 border-none rounded-xl focus:ring-1 focus:ring-brand-cyan focus:bg-white outline-none text-sm transition-all text-brand-navy font-medium" 
            placeholder={templateId === 'change-request' ? "ex: 001/2026" : "v2.4"} 
          />
        </div>
      </div>
    </section>
  );
};
