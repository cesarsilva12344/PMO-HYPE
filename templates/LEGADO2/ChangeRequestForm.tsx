import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ChevronLeft, FileDown, Layout, FileText, Activity, FileSignature, History as HistoryIcon, Clock } from 'lucide-react';
import { StatusReportPayload, formSchema } from '../types';
import { generateChangeRequestPDF } from '../lib/cr-engine';
import { historyService } from '../services/historyService';
import HistoryPanel from './HistoryPanel';
import { motion, AnimatePresence } from 'motion/react';
import TextareaAutosize from 'react-textarea-autosize';

interface ChangeRequestFormProps {
  onCancel: () => void;
}

export default function ChangeRequestForm({ onCancel }: ChangeRequestFormProps) {
  const [showHistory, setShowHistory] = useState(false);
  const { register, handleSubmit, watch, reset } = useForm<StatusReportPayload>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      documentType: "change_request",
      templateVersion: "v2.5",
      clientName: "",
      projectName: "",
      reportDate: new Date().toISOString().split('T')[0],
      kpiPrevisto: 0,
      kpiRealizado: 0,
      kpiDesvio: 0,
      changeName: "",
      changeDescription: "",
      changeJustification: "",
      changeImpactScope: "",
      changeImpactSchedule: "",
      changeImpactCost: "",
      changeRejectionReason: "",
      changeComments: "",
      changeSignatures: "",
      changeType: undefined,
      changeNumber: "",
      preparedBy: ""
    }
  });

  const formData = watch();

  const onSubmit = async (data: StatusReportPayload) => {
    const fileName = `CR_${data.projectName.replace(/\s/g, "_")}_${new Date().toISOString().split('T')[0]}`;
    generateChangeRequestPDF(data);
    try {
      await historyService.saveDocument(data, fileName);
    } catch (e) {
      console.warn("Failed to save to history, but PDF was generated", e);
    }
  };

  const handleLoadHistory = (payload: any) => {
    reset(payload);
    setShowHistory(false);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-[1000px] mx-auto py-8 px-6"
    >
      <div className="flex items-center justify-between mb-10">
        <div className="flex flex-col">
          <button onClick={onCancel} className="flex items-center text-xs font-bold text-brand-navy/40 hover:text-brand-navy transition-colors uppercase tracking-widest mb-1 group">
            <ChevronLeft className="w-4 h-4 mr-1.5 transition-transform group-hover:-translate-x-1" />
            Voltar ao Dashboard
          </button>
          <h1 className="text-xl font-bold text-brand-navy flex items-center gap-2">
            <div className="w-2 h-6 bg-[#7030A0] rounded-full"></div>
            Novo <span className="text-[#7030A0]">CHANGE REQUEST</span>
          </h1>
        </div>
        <div className="flex space-x-3">
          <button 
            type="button"
            onClick={() => setShowHistory(true)}
            className="flex items-center px-6 py-2.5 bg-white border border-brand-navy/5 text-brand-navy/60 rounded-full text-xs font-bold hover:bg-brand-navy/5 transition-all shadow-sm"
          >
            <HistoryIcon className="w-3.5 h-3.5 mr-2" />
            Recuperar Histórico
          </button>

          <button 
            form="cr-form"
            type="submit"
            className="flex items-center px-6 py-2.5 bg-[#7030A0] text-white rounded-full text-xs font-bold hover:opacity-90 transition-all shadow-lg"
          >
            <FileSignature className="w-3.5 h-3.5 mr-2" />
            Gerar PDF de Aceite
          </button>
        </div>
      </div>

      <form id="cr-form" onSubmit={handleSubmit(onSubmit)} className="space-y-10 pb-20">
        {/* Identificação */}
        <section className="bg-white p-8 rounded-3xl border border-brand-navy/5 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-[#7030A0]/10 rounded-2xl text-[#7030A0]">
              <Layout className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-brand-navy uppercase tracking-tight">Identificação da Solicitação</h2>
              <p className="text-[10px] text-brand-navy/30 font-bold uppercase tracking-wider">Dados Gerais da Mudança</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-1.5">Entidade / Cliente</label>
              <input {...register("clientName")} className="w-full px-4 py-2.5 bg-brand-navy/5 border-none rounded-xl focus:ring-1 focus:ring-[#7030A0] focus:bg-white outline-none text-sm transition-all text-brand-navy font-medium" placeholder="ex: Globex Corp" />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-1.5">Operação / Projeto</label>
              <input {...register("projectName")} className="w-full px-4 py-2.5 bg-brand-navy/5 border-none rounded-xl focus:ring-1 focus:ring-[#7030A0] focus:bg-white outline-none text-sm transition-all text-brand-navy font-medium" placeholder="ex: Reestruturação Digital" />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-1.5">Preparado por</label>
              <input {...register("preparedBy")} className="w-full px-4 py-2.5 bg-brand-navy/5 border-none rounded-xl focus:ring-1 focus:ring-[#7030A0] focus:bg-white outline-none text-sm transition-all text-brand-navy font-medium" placeholder="Nome do Analista/Gerente" />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-1.5">Data da Solicitação</label>
              <input type="date" {...register("reportDate")} className="w-full px-4 py-2.5 bg-brand-navy/5 border-none rounded-xl focus:ring-1 focus:ring-[#7030A0] focus:bg-white outline-none text-sm transition-all text-brand-navy font-medium" />
            </div>
          </div>
        </section>

        {/* Detalhes Area */}
        <section className="bg-white p-8 rounded-3xl border border-brand-navy/5 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-[#7030A0]/10 rounded-2xl text-[#7030A0]">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-brand-navy uppercase tracking-tight">Descrição & Justificativa</h2>
              <p className="text-[10px] text-brand-navy/30 font-bold uppercase tracking-wider">Motivação da Mudança</p>
            </div>
          </div>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-1.5">Nº da Change (ID)</label>
                <input 
                  {...register("changeNumber")} 
                  className="w-full px-4 py-2.5 bg-brand-navy/5 border-none rounded-xl focus:ring-1 focus:ring-[#7030A0] focus:bg-white outline-none text-sm transition-all text-brand-navy font-medium" 
                  placeholder="ex: CR-2024-001" 
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-1.5">Tipo de Mudança (Change Type)</label>
                <select 
                  {...register("changeType")} 
                  className="w-full px-4 py-2.5 bg-brand-navy/5 border-none rounded-xl focus:ring-1 focus:ring-[#7030A0] focus:bg-white outline-none text-sm transition-all text-brand-navy font-medium appearance-none cursor-pointer"
                >
                  <option value="">Selecione o tipo...</option>
                  <option value="Escopo">Escopo</option>
                  <option value="Tempo">Tempo</option>
                  <option value="Custo">Custo</option>
                  <option value="Recurso">Recurso</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-1.5">Descrição da Change</label>
              <TextareaAutosize 
                {...register("changeDescription")} 
                minRows={3}
                className="w-full px-4 py-4 bg-brand-navy/5 border-none rounded-xl focus:ring-1 focus:ring-[#7030A0] focus:bg-white outline-none text-sm transition-all text-brand-navy leading-relaxed resize-none" 
                placeholder="Descreva o que está sendo alterado..." 
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-1.5">Justificativa da Solicitação</label>
              <TextareaAutosize 
                {...register("changeJustification")} 
                minRows={3}
                className="w-full px-4 py-4 bg-brand-navy/5 border-none rounded-xl focus:ring-1 focus:ring-[#7030A0] focus:bg-white outline-none text-sm transition-all text-brand-navy leading-relaxed resize-none" 
                placeholder="Por que essa mudança é necessária?" 
              />
            </div>
          </div>
        </section>

        {/* Impactos */}
        <section className="bg-brand-navy p-10 rounded-3xl text-white shadow-2xl">
          <div className="flex items-center gap-3 mb-10">
            <div className="p-3 bg-white/10 rounded-2xl text-white">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white uppercase tracking-tight">Avaliação de Impactos</h2>
              <p className="text-[10px] text-white/40 font-bold uppercase tracking-wider">Scope, Schedule & Cost</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
              <label className="block text-[9px] font-bold text-white/30 uppercase tracking-widest mb-2">Impacto no Escopo</label>
              <TextareaAutosize {...register("changeImpactScope")} className="w-full bg-transparent border-none text-white text-xs outline-none" placeholder="Novas features? Removidas?" />
            </div>
            <div className="p-6 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
              <label className="block text-[9px] font-bold text-white/30 uppercase tracking-widest mb-2">Impacto no Cronograma</label>
              <TextareaAutosize {...register("changeImpactSchedule")} className="w-full bg-transparent border-none text-white text-xs outline-none" placeholder="Novas datas? Atraso?" />
            </div>
            <div className="p-6 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
              <label className="block text-[9px] font-bold text-white/30 uppercase tracking-widest mb-2">Impacto no Custo</label>
              <TextareaAutosize {...register("changeImpactCost")} className="w-full bg-transparent border-none text-white text-xs outline-none" placeholder="Aumento de budget? HH?" />
            </div>
          </div>
        </section>

        {/* Novos Campos Template */}
        <section className="bg-white p-8 rounded-3xl border border-brand-navy/5 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-[#7030A0]/10 rounded-2xl text-[#7030A0]">
              <FileSignature className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-brand-navy uppercase tracking-tight">Aprovação & Rejeição</h2>
              <p className="text-[10px] text-brand-navy/30 font-bold uppercase tracking-wider">Fluxo de Aceite</p>
            </div>
          </div>
          <div className="space-y-6">
            <div>
              <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-1.5">Razão da Rejeição (se aplicável)</label>
              <TextareaAutosize 
                {...register("changeRejectionReason")} 
                minRows={2}
                className="w-full px-4 py-4 bg-brand-navy/5 border-none rounded-xl focus:ring-1 focus:ring-[#7030A0] focus:bg-white outline-none text-sm transition-all text-brand-navy leading-relaxed resize-none" 
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-1.5">Comentários (Insenções/Ressalvas)</label>
              <TextareaAutosize 
                {...register("changeComments")} 
                minRows={2}
                className="w-full px-4 py-4 bg-brand-navy/5 border-none rounded-xl focus:ring-1 focus:ring-[#7030A0] focus:bg-white outline-none text-sm transition-all text-brand-navy leading-relaxed resize-none" 
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-1.5">Assinaturas / E-mail de Evidência</label>
              <TextareaAutosize 
                {...register("changeSignatures")} 
                minRows={2}
                className="w-full px-4 py-4 bg-brand-navy/5 border-none rounded-xl focus:ring-1 focus:ring-[#7030A0] focus:bg-white outline-none text-sm transition-all text-brand-navy leading-relaxed resize-none" 
                placeholder="Indique os e-mails ou nomes de quem aprovou..."
              />
            </div>
          </div>
        </section>
      </form>

      <AnimatePresence>
        {showHistory && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowHistory(false)}
              className="fixed inset-0 bg-brand-navy/40 backdrop-blur-sm z-40"
            />
            <HistoryPanel 
              documentType="change_request" 
              onLoad={handleLoadHistory} 
              onClose={() => setShowHistory(false)} 
            />
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
