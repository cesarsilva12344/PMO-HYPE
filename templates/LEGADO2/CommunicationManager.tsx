import React, { useState } from 'react';
import { CommunicationTemplate } from '../types';
import { Send, Plus, Users, Calendar, Mail, MessageSquare, Video, Filter } from 'lucide-react';
import { motion } from 'motion/react';

const INITIAL_TEMPLATES: CommunicationTemplate[] = [
  {
    id: '1',
    type: 'Status Report',
    channel: 'E-mail',
    frequency: 'Semanal',
    audience: 'Stakeholders Executivos',
    template: 'Olá {clientName}, segue o resumo do projeto {projectName} para a semana {week}...'
  },
  {
    id: '2',
    type: 'Alinhamento Técnico',
    channel: 'Microsoft Teams',
    frequency: 'Quinat-feira',
    audience: 'Time de Desenvolvimento',
    template: 'Time, conferência técnica iniciando. Pauta: {agenda}'
  },
  {
    id: '3',
    type: 'Comitê de Crise',
    channel: 'Presencial / Vídeo',
    frequency: 'Ad-hoc',
    audience: 'Diretoria Hype & Cliente',
    template: 'Convocação urgente para tratar de {criticalIssue} no projeto {projectName}.'
  }
];

export default function CommunicationManager() {
  const [templates] = useState<CommunicationTemplate[]>(INITIAL_TEMPLATES);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-brand-navy flex items-center gap-2">
            <Send className="text-brand-cyan w-6 h-6" />
            PLANO DE <span className="text-brand-cyan">COMUNICAÇÃO</span>
          </h2>
          <p className="text-xs text-brand-navy/40 font-bold uppercase tracking-widest mt-1">Gestão de Canais e Templates de Engajamento</p>
        </div>
        <div className="flex items-center gap-3">
           <button className="p-2.5 bg-white border border-brand-navy/10 text-brand-navy rounded-xl hover:bg-brand-navy/5 transition-all">
            <Filter size={20} />
          </button>
          <button className="bg-brand-navy text-white px-6 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-brand-navy/90 transition-all shadow-xl shadow-brand-navy/10">
            <Plus size={18} /> Novo Template
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map((tpl) => (
          <motion.div 
            key={tpl.id}
            whileHover={{ y: -5 }}
            className="bg-white p-6 rounded-3xl border border-brand-navy/5 shadow-sm space-y-4 group transition-all hover:shadow-xl hover:border-brand-cyan/30"
          >
            <div className="flex items-center justify-between">
              <div className={cn(
                "p-3 rounded-2xl",
                tpl.channel === 'E-mail' ? "bg-blue-50 text-blue-500" :
                tpl.channel === 'Microsoft Teams' ? "bg-indigo-50 text-indigo-500" :
                "bg-brand-red/5 text-brand-red"
              )}>
                {tpl.channel === 'E-mail' ? <Mail size={20} /> :
                 tpl.channel === 'Microsoft Teams' ? <MessageSquare size={20} /> :
                 <Video size={20} />}
              </div>
              <span className="text-[10px] font-black text-brand-navy/20 uppercase tracking-widest">{tpl.frequency}</span>
            </div>

            <div>
              <h3 className="font-bold text-brand-navy text-lg">{tpl.type}</h3>
              <div className="flex items-center gap-2 text-xs text-brand-navy/40 mt-1">
                <Users size={12} />
                <span>{tpl.audience}</span>
              </div>
            </div>

            <div className="p-4 bg-brand-navy/[0.02] border border-brand-navy/5 rounded-2xl">
              <p className="text-[11px] text-brand-navy/60 italic leading-relaxed line-clamp-3">
                "{tpl.template}"
              </p>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex -space-x-2">
                {[1,2,3].map(i => (
                   <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-slate-200" />
                ))}
              </div>
              <button className="text-xs font-bold text-brand-cyan hover:underline">Configurar Envio</button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-brand-navy p-8 rounded-[40px] text-white flex flex-col md:flex-row items-center gap-8 overflow-hidden relative">
         <div className="absolute top-0 right-0 w-64 h-64 bg-brand-cyan/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
         <div className="w-16 h-16 bg-brand-cyan/20 rounded-2xl flex items-center justify-center shrink-0">
            <Calendar className="text-brand-cyan" size={32} />
         </div>
         <div className="flex-1 space-y-1">
            <h4 className="text-xl font-bold uppercase">Dashboard de Frequência</h4>
            <p className="text-sm text-white/50">Mantenha a rítmica dos seus projetos sincronizada automaticamente com o time e o cliente.</p>
         </div>
         <button className="bg-brand-cyan text-brand-navy px-8 py-3 rounded-2xl font-bold text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-xl shadow-brand-cyan/10">
            Gerar Calendário Hype
         </button>
      </div>
    </div>
  );
}

// Local helper specifically for this component if needed, though cn is global
function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}
