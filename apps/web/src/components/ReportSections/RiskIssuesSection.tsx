import React from 'react';
import { useFormContext, useFieldArray } from 'react-hook-form';
import { AlertTriangle, Plus, Trash2, Activity } from 'lucide-react';
import TextareaAutosize from 'react-textarea-autosize';

interface RiskIssuesSectionProps {
  getSectionLabel: (id: string) => { title: string; sub: string };
}

export const RiskIssuesSection: React.FC<RiskIssuesSectionProps> = ({ getSectionLabel }) => {
  const { register, control } = useFormContext();
  const labelRisk = getSectionLabel('riscos');
  const labelIssue = getSectionLabel('issues');

  const { fields: riskFields, append: appendRisk, remove: removeRisk } = useFieldArray({
    control,
    name: "detailedRisks"
  });

  const { fields: issueFields, append: appendIssue, remove: removeIssue } = useFieldArray({
    control,
    name: "detailedIssues"
  });

  const riskTypes = [
    "Escopo", "Cronograma", "Custos", "Recursos", "Comunicação", 
    "Técnicos", "Externos", "Integrações", "Usuários Finais", "Qualidade", "Governança"
  ];

  return (
    <div className="space-y-10">
      {/* Seção de Riscos */}
      <section className="bg-white p-8 rounded-3xl border border-brand-navy/5 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-brand-red/10 rounded-2xl text-brand-red">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-[13px] font-bold text-brand-navy uppercase tracking-tight">{labelRisk.title}</h2>
            <p className="text-[10px] text-brand-navy/30 font-bold uppercase tracking-wider">{labelRisk.sub}</p>
          </div>
        </div>
        
        <div className="space-y-4">
          {riskFields.map((field, index) => (
            <div key={field.id} className="p-6 bg-brand-navy/5 rounded-2xl border border-brand-navy/5 relative group">
              <button type="button" onClick={() => removeRisk(index)} className="absolute top-4 right-4 text-brand-navy/20 hover:text-brand-red transition-colors opacity-0 group-hover:opacity-100"><Trash2 className="w-4 h-4" /></button>
              <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-2">ID</label>
                  <input {...register(`detailedRisks.${index}.id`)} className="w-full px-3 py-2 bg-white border-none rounded-xl text-xs font-bold focus:ring-1 focus:ring-brand-cyan" placeholder="R1" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-2">Tipo</label>
                  <select {...register(`detailedRisks.${index}.type`)} className="w-full px-3 py-2 bg-white border-none rounded-xl text-xs font-medium focus:ring-1 focus:ring-brand-cyan">
                    {riskTypes.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-2">Descrição do Risco</label>
                  <TextareaAutosize {...register(`detailedRisks.${index}.description`)} minRows={1} className="w-full px-4 py-2 bg-white border-none rounded-xl text-sm font-medium focus:ring-1 focus:ring-brand-cyan resize-none leading-relaxed" placeholder="Descrição do risco..." />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-2">Impacto</label>
                  <select {...register(`detailedRisks.${index}.impact`)} className="w-full px-4 py-2 bg-white border-none rounded-xl text-sm font-medium focus:ring-1 focus:ring-brand-cyan">
                    <option value="low">Baixo</option>
                    <option value="medium">Médio</option>
                    <option value="high">Alto</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-2">Abertura</label>
                  <input type="date" {...register(`detailedRisks.${index}.openDate`)} className="w-full px-3 py-2 bg-white border-none rounded-xl text-xs font-medium focus:ring-1 focus:ring-brand-cyan" />
                </div>
                <div className="md:col-span-6">
                  <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-2">Plano de Mitigação</label>
                  <TextareaAutosize {...register(`detailedRisks.${index}.mitigation`)} minRows={1} className="w-full px-4 py-2 bg-white border-none rounded-xl text-sm font-medium focus:ring-1 focus:ring-brand-cyan resize-none leading-relaxed" placeholder="Ações para mitigar o risco..." />
                </div>
              </div>
            </div>
          ))}
          <button type="button" onClick={() => appendRisk({ id: `R${riskFields.length + 1}`, type: "Escopo", description: "", impact: "medium", mitigation: "", openDate: new Date().toISOString().split('T')[0] })} className="w-full py-4 border-2 border-dashed border-brand-navy/5 rounded-2xl text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest hover:border-brand-cyan hover:text-brand-cyan transition-all flex items-center justify-center">
            <Plus className="w-4 h-4 mr-2" /> Novo Risco Crítico
          </button>
        </div>
      </section>

      {/* Seção de Issues */}
      <section className="bg-white p-8 rounded-3xl border border-brand-navy/5 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-brand-orange/10 rounded-2xl text-brand-orange">
            <Activity className="w-5 h-5 text-orange-500" />
          </div>
          <div>
            <h2 className="text-[13px] font-bold text-brand-navy uppercase tracking-tight">{labelIssue.title}</h2>
            <p className="text-[10px] text-brand-navy/30 font-bold uppercase tracking-wider">{labelIssue.sub}</p>
          </div>
        </div>
        
        <div className="space-y-4">
          {issueFields.map((field, index) => (
            <div key={field.id} className="p-6 bg-brand-navy/5 rounded-2xl border border-brand-navy/5 relative group">
              <button type="button" onClick={() => removeIssue(index)} className="absolute top-4 right-4 text-brand-navy/20 hover:text-brand-red transition-colors opacity-0 group-hover:opacity-100"><Trash2 className="w-4 h-4" /></button>
              <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-2">ID</label>
                  <input {...register(`detailedIssues.${index}.id`)} className="w-full px-3 py-2 bg-white border-none rounded-xl text-xs font-bold focus:ring-1 focus:ring-brand-cyan" placeholder="I1" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-2">Tipo</label>
                  <select {...register(`detailedIssues.${index}.type`)} className="w-full px-3 py-2 bg-white border-none rounded-xl text-xs font-medium focus:ring-1 focus:ring-brand-cyan">
                    {riskTypes.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-2">Descrição da Issue</label>
                  <TextareaAutosize {...register(`detailedIssues.${index}.description`)} minRows={1} className="w-full px-4 py-2 bg-white border-none rounded-xl text-sm font-medium focus:ring-1 focus:ring-brand-cyan resize-none leading-relaxed" placeholder="Descrição do problema..." />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-2">Prob / Impacto</label>
                  <div className="flex gap-1">
                    <select {...register(`detailedIssues.${index}.probability`)} className="w-full px-2 py-2 bg-white border-none rounded-xl text-xs font-medium focus:ring-1 focus:ring-brand-cyan">
                      <option value="low">P:B</option>
                      <option value="medium">P:M</option>
                      <option value="high">P:A</option>
                    </select>
                    <select {...register(`detailedIssues.${index}.impact`)} className="w-full px-2 py-2 bg-white border-none rounded-xl text-xs font-medium focus:ring-1 focus:ring-brand-cyan">
                      <option value="low">I:B</option>
                      <option value="medium">I:M</option>
                      <option value="high">I:A</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-2">Abertura</label>
                  <input type="date" {...register(`detailedIssues.${index}.openDate`)} className="w-full px-3 py-2 bg-white border-none rounded-xl text-xs font-medium focus:ring-1 focus:ring-brand-cyan" />
                </div>
                <div className="md:col-span-6">
                  <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-2">Plano de Ação</label>
                  <TextareaAutosize {...register(`detailedIssues.${index}.mitigation`)} minRows={1} className="w-full px-4 py-2 bg-white border-none rounded-xl text-sm font-medium focus:ring-1 focus:ring-brand-cyan resize-none leading-relaxed" placeholder="Ações para resolver..." />
                </div>
              </div>
            </div>
          ))}
          <button type="button" onClick={() => appendIssue({ id: `I${issueFields.length + 1}`, type: "Escopo", description: "", probability: "medium", impact: "medium", mitigation: "", openDate: new Date().toISOString().split('T')[0] })} className="w-full py-4 border-2 border-dashed border-brand-navy/5 rounded-2xl text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest hover:border-brand-cyan hover:text-brand-cyan transition-all flex items-center justify-center">
            <Plus className="w-4 h-4 mr-2" /> Nova Issue Crítica
          </button>
        </div>
      </section>
    </div>
  );
};
