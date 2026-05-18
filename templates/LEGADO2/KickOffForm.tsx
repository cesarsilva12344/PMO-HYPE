import React from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Plus, Trash2, FileDown, ChevronLeft, Layout, FileText, Settings, Info, AlertTriangle, Rocket } from 'lucide-react';
import { KickOffPayload, kickOffSchema } from '../types';
import { generateKickOffPDF } from '../lib/kickoff-engine';
import { motion } from 'motion/react';
import TextareaAutosize from 'react-textarea-autosize';

interface KickOffFormProps {
  onCancel: () => void;
  initialData?: any;
}

export default function KickOffForm({ onCancel, initialData }: KickOffFormProps) {
  const { register, control, handleSubmit, watch, reset, formState: { errors } } = useForm<KickOffPayload>({
    resolver: zodResolver(kickOffSchema),
    defaultValues: {
      documentType: "kick_off",
      templateVersion: "v1.0",
      clientName: initialData?.clientName || "",
      projectName: initialData?.projectName || "",
      reportDate: new Date().toISOString().split('T')[0],
      pmName: initialData?.pmName || "",
      objective: initialData?.objective || "",
      benefits: [""],
      scopeIncluded: [""],
      scopeExcluded: [""],
      governance: [
        { id: 1, role: "Cliente", responsibility: "Definir claramente os objetivos, escopo...", name: "Silvia" },
        { id: 2, role: "Projeto", responsibility: "Planejar, coordenar e acompanhar...", name: initialData?.pmName || "Bruno" }
      ],
      milestones: [
        { name: "Kick OFF", date: "16/04", side: "up", progress: 100 },
        { name: "Documento de Requisito", date: "17/04", side: "up" },
        { name: "GO LIVE", date: "Setembro", side: "down" }
      ],
      communicationPlan: [
        { ritual: "Daily", frequency: "Diariamente", participants: "Time de Projeto" },
        { ritual: "Status Report", frequency: "Semanal", participants: "Stakeholders" }
      ],
      risks: [
        { category: "Escopo", description: "Variação de escopo inicial", impact: "medium", probability: "low", mitigation: "Gestão rígida de CR" }
      ],
      assumptions: [""],
      nextSteps: [
        { task: "Início das atividades", owner: "TI", deadline: "Amanhã" }
      ]
    }
  });

  const { fields: scopeInFields, append: appendIn, remove: removeIn } = useFieldArray({ control, name: "scopeIncluded" as any });
  const { fields: scopeOutFields, append: appendOut, remove: removeOut } = useFieldArray({ control, name: "scopeExcluded" as any });
  const { fields: govFields, append: appendGov, remove: removeGov } = useFieldArray({ control, name: "governance" as any });
  const { fields: milestoneFields, append: appendMilestone, remove: removeMilestone } = useFieldArray({ control, name: "milestones" as any });
  const { fields: commFields, append: appendComm, remove: removeComm } = useFieldArray({ control, name: "communicationPlan" as any });
  const { fields: riskFields, append: appendRisk, remove: removeRisk } = useFieldArray({ control, name: "risks" as any });
  const { fields: assumptionFields, append: appendAssumption, remove: removeAssumption } = useFieldArray({ control, name: "assumptions" as any });
  const { fields: benefitFields, append: appendBenefit, remove: removeBenefit } = useFieldArray({ control, name: "benefits" as any });
  const { fields: nextStepFields, append: appendNextStep, remove: removeNextStep } = useFieldArray({ control, name: "nextSteps" as any });

  const onSubmit = async (data: KickOffPayload) => {
    try {
      await generateKickOffPDF(data);
    } catch (error) {
      console.error("Erro ao gerar Kick Off:", error);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-[1200px] mx-auto py-8 px-6"
    >
      <div className="flex items-center justify-between mb-10">
        <div className="flex flex-col">
          <button onClick={onCancel} className="flex items-center text-xs font-bold text-brand-navy/40 hover:text-brand-navy transition-colors uppercase tracking-widest mb-1 group">
            <ChevronLeft className="w-4 h-4 mr-1.5 transition-transform group-hover:-translate-x-1" />
            Voltar ao Portfólio
          </button>
          <h1 className="text-xl font-bold text-brand-navy flex items-center gap-2">
            <div className="w-2 h-6 bg-brand-cyan rounded-full"></div>
            Configuração: <span className="text-brand-cyan">KICK OFF MEETING</span>
          </h1>
        </div>
        <div className="flex space-x-3">
          <button 
            form="kickoff-form"
            type="submit"
            className="flex items-center px-8 py-3 bg-brand-cyan text-white rounded-full text-xs font-bold hover:opacity-90 transition-all shadow-lg shadow-brand-cyan/20"
          >
            <FileDown className="w-4 h-4 mr-2" />
            Gerar Kick Off (PDF)
          </button>
        </div>
      </div>

      <form id="kickoff-form" onSubmit={handleSubmit(onSubmit)} className="space-y-10 pb-20">
        {/* IDENTIFICAÇÃO */}
        <section className="bg-white p-8 rounded-3xl border border-brand-navy/5 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-brand-cyan/10 rounded-2xl text-brand-cyan"><Layout className="w-5 h-5" /></div>
            <div>
              <h2 className="text-[13px] font-bold text-brand-navy uppercase tracking-tight">Identificação do Projeto</h2>
              <p className="text-[10px] text-brand-navy/30 font-bold uppercase tracking-wider">Metadados Iniciais</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-1.5">Cliente</label>
              <input {...register("clientName")} className="w-full px-4 py-2.5 bg-brand-navy/5 border-none rounded-xl text-sm" placeholder="ex: CNH Industrial" />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-1.5">Nome do Projeto</label>
              <input {...register("projectName")} className="w-full px-4 py-2.5 bg-brand-navy/5 border-none rounded-xl text-sm" placeholder="ex: Transformação Digital v2" />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-1.5">Data do Kick Off</label>
              <input type="date" {...register("reportDate")} className="w-full px-4 py-2.5 bg-brand-navy/5 border-none rounded-xl text-sm" />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-1.5">Gerente do Projeto (PM)</label>
              <input {...register("pmName")} className="w-full px-4 py-2.5 bg-brand-navy/5 border-none rounded-xl text-sm" placeholder="Nome Completo" />
            </div>
          </div>
        </section>

        {/* OBJETIVO E BENEFÍCIOS */}
        <section className="bg-white p-8 rounded-3xl border border-brand-navy/5 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-brand-cyan/10 rounded-2xl text-brand-cyan"><FileText className="w-5 h-5" /></div>
            <div>
              <h2 className="text-[13px] font-bold text-brand-navy uppercase tracking-tight">Objetivo & Benefícios</h2>
              <p className="text-[10px] text-brand-navy/30 font-bold uppercase tracking-wider">Missão e Valor do Projeto</p>
            </div>
          </div>
          <div className="space-y-6">
            <div>
                <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-1.5">Objetivo</label>
                <TextareaAutosize 
                    {...register("objective")} 
                    minRows={3}
                    className="w-full px-4 py-4 bg-brand-navy/5 border-none rounded-xl text-sm leading-relaxed" 
                    placeholder="Descreva o propósito principal..." 
                />
            </div>
            <div>
                <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-1.5">Benefícios Esperados</label>
                <div className="space-y-2">
                    {benefitFields.map((field, i) => (
                        <div key={field.id} className="flex gap-2">
                            <input {...register(`benefits.${i}`)} className="flex-1 px-4 py-2 bg-brand-navy/5 border-none rounded-xl text-sm" placeholder="ex: Redução de 20% no tempo de resposta" />
                            <button type="button" onClick={() => removeBenefit(i)} className="text-brand-navy/20 hover:text-brand-red"><Trash2 className="w-4 h-4" /></button>
                        </div>
                    ))}
                    <button type="button" onClick={() => appendBenefit("" as any)} className="text-[10px] font-bold text-brand-cyan uppercase">+ Adicionar Benefício</button>
                </div>
            </div>
          </div>
        </section>

        {/* ESCOPO */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <div className="bg-white p-8 rounded-3xl border border-brand-navy/5 shadow-sm">
              <h3 className="text-xs font-bold text-brand-navy uppercase tracking-widest mb-4 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-green"></div> Escopo IN (Incluído)
              </h3>
              <div className="space-y-3">
                {scopeInFields.map((field, i) => (
                  <div key={field.id} className="flex gap-2">
                    <input {...register(`scopeIncluded.${i}`)} className="flex-1 px-4 py-2 bg-brand-navy/5 border-none rounded-xl text-sm" />
                    <button type="button" onClick={() => removeIn(i)} className="text-brand-navy/20 hover:text-brand-red"><Trash2 className="w-4 h-4" /></button>
                  </div>
                ))}
                <button type="button" onClick={() => appendIn("" as any)} className="text-[10px] font-bold text-brand-cyan uppercase">+ Adicionar Escopo</button>
              </div>
           </div>
           <div className="bg-white p-8 rounded-3xl border border-brand-navy/5 shadow-sm">
              <h3 className="text-xs font-bold text-brand-navy uppercase tracking-widest mb-4 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-red"></div> Escopo OUT (Excluído)
              </h3>
              <div className="space-y-3">
                {scopeOutFields.map((field, i) => (
                  <div key={field.id} className="flex gap-2">
                    <input {...register(`scopeExcluded.${i}`)} className="flex-1 px-4 py-2 bg-brand-navy/5 border-none rounded-xl text-sm" />
                    <button type="button" onClick={() => removeOut(i)} className="text-brand-navy/20 hover:text-brand-red"><Trash2 className="w-4 h-4" /></button>
                  </div>
                ))}
                <button type="button" onClick={() => appendOut("" as any)} className="text-[10px] font-bold text-brand-cyan uppercase">+ Adicionar Exclusão</button>
              </div>
           </div>
        </section>

        {/* GOVERNANÇA */}
        <section className="bg-brand-navy p-10 rounded-3xl text-white shadow-xl shadow-brand-navy/20">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 bg-brand-cyan/20 rounded-2xl text-brand-cyan"><Settings className="w-5 h-5" /></div>
            <div>
              <h2 className="text-[13px] font-bold text-white uppercase tracking-tight">Estrutura de Governança</h2>
              <p className="text-[10px] text-brand-cyan/60 font-bold uppercase tracking-wider">Papéis e Responsabilidades</p>
            </div>
          </div>
          <div className="space-y-4">
            {govFields.map((field, i) => (
              <div key={field.id} className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-white/5 rounded-2xl border border-white/10 relative group">
                <button type="button" onClick={() => removeGov(i)} className="absolute top-2 right-2 text-white/10 hover:text-brand-red opacity-0 group-hover:opacity-100"><Trash2 className="w-3.5 h-3.5" /></button>
                <div className="col-span-1">
                  <label className="text-[9px] font-bold text-white/30 uppercase mb-1 block">Papel</label>
                  <input {...register(`governance.${i}.role`)} className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white" />
                </div>
                <div className="md:col-span-1">
                  <label className="text-[9px] font-bold text-white/30 uppercase mb-1 block">Nome</label>
                  <input {...register(`governance.${i}.name`)} className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white" />
                </div>
                <div className="md:col-span-2">
                  <label className="text-[9px] font-bold text-white/30 uppercase mb-1 block">Responsabilidade</label>
                  <input {...register(`governance.${i}.responsibility`)} className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white" />
                </div>
              </div>
            ))}
            <button type="button" onClick={() => appendGov({ id: govFields.length + 1, role: "", responsibility: "", name: "" })} className="text-[10px] font-bold text-brand-cyan uppercase">+ Adicionar Papel</button>
          </div>
        </section>

        {/* CRONOGRAMA MACRO */}
        <section className="bg-white p-8 rounded-3xl border border-brand-navy/5 shadow-sm">
          <h2 className="text-[13px] font-bold text-brand-navy uppercase tracking-tight mb-6">Macro Cronograma (Milestones)</h2>
          <div className="space-y-4">
            {milestoneFields.map((field, i) => (
              <div key={field.id} className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-brand-neutral/30 rounded-2xl border border-brand-navy/5 relative group">
                <button type="button" onClick={() => removeMilestone(i)} className="absolute top-2 right-2 text-brand-navy/10 hover:text-brand-red opacity-0 group-hover:opacity-100"><Trash2 className="w-3.5 h-3.5" /></button>
                <div className="md:col-span-1">
                  <label className="text-[9px] font-bold text-brand-navy/30 uppercase mb-1 block">Fase / Marco</label>
                  <input {...register(`milestones.${i}.name`)} className="w-full bg-white border-none rounded-lg px-3 py-1.5 text-xs text-brand-navy" />
                </div>
                <div>
                  <label className="text-[9px] font-bold text-brand-navy/30 uppercase mb-1 block">Data / Mês</label>
                  <input {...register(`milestones.${i}.date`)} className="w-full bg-white border-none rounded-lg px-3 py-1.5 text-xs text-brand-navy" placeholder="ex: 12/04 ou Setembro" />
                </div>
                <div>
                  <label className="text-[9px] font-bold text-brand-navy/30 uppercase mb-1 block">Lado (Layout)</label>
                  <select {...register(`milestones.${i}.side`)} className="w-full bg-white border-none rounded-lg px-3 py-1.5 text-xs text-brand-navy">
                    <option value="up">Cima (Up)</option>
                    <option value="down">Baixo (Down)</option>
                  </select>
                </div>
                <div>
                  <label className="text-[9px] font-bold text-brand-navy/30 uppercase mb-1 block">Progresso (%)</label>
                  <input type="number" {...register(`milestones.${i}.progress`, { valueAsNumber: true })} className="w-full bg-white border-none rounded-lg px-3 py-1.5 text-xs text-brand-navy" />
                </div>
              </div>
            ))}
            <button type="button" onClick={() => appendMilestone({ name: "", date: "", side: "up", progress: 0 })} className="text-[10px] font-bold text-brand-cyan uppercase">+ Adicionar Marco</button>
          </div>
        </section>

        {/* RISCOS (Tabela) */}
        <section className="bg-white p-8 rounded-3xl border border-brand-navy/5 shadow-sm overflow-hidden">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-brand-red/10 rounded-2xl text-brand-red"><AlertTriangle className="w-5 h-5" /></div>
            <div>
              <h2 className="text-[13px] font-bold text-brand-navy uppercase tracking-tight">Análise de Riscos</h2>
              <p className="text-[10px] text-brand-navy/30 font-bold uppercase tracking-wider">Identificação e Mitigação</p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="border-b border-brand-navy/5">
                        <th className="pb-4 text-[9px] font-bold text-brand-navy/30 uppercase tracking-widest px-2 w-32">Categoria</th>
                        <th className="pb-4 text-[9px] font-bold text-brand-navy/30 uppercase tracking-widest px-2">Risco</th>
                        <th className="pb-4 text-[9px] font-bold text-brand-navy/30 uppercase tracking-widest px-2 w-32">Impacto</th>
                        <th className="pb-4 text-[9px] font-bold text-brand-navy/30 uppercase tracking-widest px-2 w-32">Probab.</th>
                        <th className="pb-4 text-[9px] font-bold text-brand-navy/30 uppercase tracking-widest px-2">Mitigação</th>
                        <th className="pb-4 w-10"></th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-brand-navy/5">
                    {riskFields.map((field, i) => (
                        <tr key={field.id} className="group">
                            <td className="py-3 px-2">
                                <select {...register(`risks.${i}.category`)} className="w-full bg-brand-navy/5 border-none rounded-lg text-xs py-1 px-2">
                                    <option value="Escopo">Escopo</option>
                                    <option value="Prazo">Prazo</option>
                                    <option value="Recursos">Recursos</option>
                                    <option value="Financeiro">Financeiro</option>
                                    <option value="Técnico">Técnico</option>
                                    <option value="Qualidade">Qualidade</option>
                                    <option value="Cliente">Cliente</option>
                                </select>
                            </td>
                            <td className="py-3 px-2">
                                <input {...register(`risks.${i}.description`)} className="w-full bg-transparent border-none text-xs focus:ring-0" placeholder="Descrição do risco" />
                            </td>
                            <td className="py-3 px-2">
                                <select {...register(`risks.${i}.impact`)} className="bg-brand-navy/5 border-none rounded-lg text-[10px] font-bold uppercase py-1 px-2">
                                    <option value="low">Baixo</option>
                                    <option value="medium">Médio</option>
                                    <option value="high">Alto</option>
                                </select>
                            </td>
                            <td className="py-3 px-2">
                                <select {...register(`risks.${i}.probability`)} className="bg-brand-navy/5 border-none rounded-lg text-[10px] font-bold uppercase py-1 px-2">
                                    <option value="low">Baixa</option>
                                    <option value="medium">Média</option>
                                    <option value="high">Alta</option>
                                </select>
                            </td>
                            <td className="py-3 px-2">
                                <input {...register(`risks.${i}.mitigation`)} className="w-full bg-transparent border-none text-xs focus:ring-0" placeholder="Plano de mitigação" />
                            </td>
                            <td className="py-3 px-2 text-right">
                                <button type="button" onClick={() => removeRisk(i)} className="text-brand-navy/10 hover:text-brand-red"><Trash2 className="w-4 h-4" /></button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
          </div>
          <button type="button" onClick={() => appendRisk({ description: "", impact: "low", probability: "low", mitigation: "" })} className="mt-4 text-[10px] font-bold text-brand-cyan uppercase">+ Adicionar Risco</button>
        </section>

        {/* PREMISSAS */}
        <section className="bg-white p-8 rounded-3xl border border-brand-navy/5 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-brand-cyan/10 rounded-2xl text-brand-cyan"><Info className="w-5 h-5" /></div>
              <div>
                  <h2 className="text-[13px] font-bold text-brand-navy uppercase tracking-tight">Premissas</h2>
                  <p className="text-[10px] text-brand-navy/30 font-bold uppercase tracking-wider">Considerações Iniciais</p>
              </div>
          </div>
          <div className="space-y-3">
              {assumptionFields.map((field, i) => (
                  <div key={field.id} className="flex gap-2">
                      <input {...register(`assumptions.${i}`)} className="flex-1 px-4 py-2 bg-brand-navy/5 border-none rounded-xl text-sm" />
                      <button type="button" onClick={() => removeAssumption(i)} className="text-brand-navy/20 hover:text-brand-red"><Trash2 className="w-4 h-4" /></button>
                  </div>
              ))}
              <button type="button" onClick={() => appendAssumption("" as any)} className="text-[10px] font-bold text-brand-cyan uppercase">+ Adicionar Premissa</button>
          </div>
        </section>

        {/* PRÓXIMOS PASSOS */}
        <section className="bg-white p-8 rounded-3xl border border-brand-navy/5 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-brand-green/10 rounded-2xl text-brand-green"><Rocket className="w-5 h-5" /></div>
              <div>
                  <h2 className="text-[13px] font-bold text-brand-navy uppercase tracking-tight">Próximos Passos</h2>
                  <p className="text-[10px] text-brand-navy/30 font-bold uppercase tracking-wider">Pós-Kick Off</p>
              </div>
          </div>
          <div className="space-y-4">
              {nextStepFields.map((field, i) => (
                  <div key={field.id} className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-brand-navy/5 rounded-2xl border border-brand-navy/5 relative group">
                      <button type="button" onClick={() => removeNextStep(i)} className="absolute top-2 right-2 text-brand-navy/10 hover:text-brand-red opacity-0 group-hover:opacity-100"><Trash2 className="w-3.5 h-3.5" /></button>
                      <div>
                          <label className="text-[9px] font-bold text-brand-navy/30 uppercase mb-1 block">Atividade</label>
                          <input {...register(`nextSteps.${i}.task`)} className="w-full bg-white border-none rounded-lg px-3 py-1.5 text-xs text-brand-navy" />
                      </div>
                      <div>
                          <label className="text-[9px] font-bold text-brand-navy/30 uppercase mb-1 block">Responsável</label>
                          <input {...register(`nextSteps.${i}.owner`)} className="w-full bg-white border-none rounded-lg px-3 py-1.5 text-xs text-brand-navy" />
                      </div>
                      <div>
                          <label className="text-[9px] font-bold text-brand-navy/30 uppercase mb-1 block">Prazo</label>
                          <input {...register(`nextSteps.${i}.deadline`)} className="w-full bg-white border-none rounded-lg px-3 py-1.5 text-xs text-brand-navy" />
                      </div>
                  </div>
              ))}
              <button type="button" onClick={() => appendNextStep({ task: "", owner: "", deadline: "" })} className="text-[10px] font-bold text-brand-cyan uppercase">+ Adicionar Passo</button>
          </div>
        </section>
      </form>
      
      <div className="mt-10 p-8 bg-brand-cyan/5 rounded-3xl border border-brand-cyan/10 flex items-center gap-6">
        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-xl shadow-sm italic">i</div>
        <div className="text-xs text-brand-navy/60 leading-relaxed">
          <span className="font-bold text-brand-navy uppercase block mb-1">Dica de Kickoff</span>
          Este documento estabelece o alinhamento inicial. Verifique se todos os stakeholders-chave foram incluídos na governança para garantir o selo de qualidade Neohype.
        </div>
      </div>
    </motion.div>
  );
}
