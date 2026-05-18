import React, { useState } from 'react';
import { Prompt } from '../types';
import { Search, Plus, Edit2, Trash2, Copy, Check, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

const INITIAL_PROMPTS: Prompt[] = [
  {
    id: '1',
    category: 'Análise de Risco',
    name: 'Validação de Mitigação',
    text: 'Analise o plano de mitigação para o risco de variação de escopo. Verifique se as ações são preventivas ou apenas reativas.',
    lastUpdated: '2024-05-10'
  },
  {
    id: '2',
    category: 'Status Report',
    name: 'Resumo Executivo',
    text: 'Gere um resumo executivo de 3 parágrafos focando em KPIs financeiros e principais bloqueios do mês.',
    lastUpdated: '2024-05-12'
  },
  {
    id: '3',
    category: 'Governança',
    name: 'Avaliação de Stakeholders',
    text: 'Identifique possíveis conflitos de interesse entre os stakeholders listados no plano de comunicação.',
    lastUpdated: '2024-05-14'
  }
];

export default function PromptsManager() {
  const [prompts] = useState<Prompt[]>(INITIAL_PROMPTS);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-brand-navy flex items-center gap-2">
            <Sparkles className="text-brand-cyan w-6 h-6" />
            BIBLIOTECA DE <span className="text-brand-cyan">PROMPTS</span>
          </h2>
          <p className="text-xs text-brand-navy/40 font-bold uppercase tracking-widest mt-1">Configuração de Inteligência e Validações</p>
        </div>
        <button className="bg-brand-navy text-white px-6 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-brand-navy/90 transition-all shadow-xl shadow-brand-navy/10">
          <Plus size={18} /> Novo Prompt
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-brand-navy/5 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-brand-navy/5 bg-brand-navy/[0.02] flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-navy/30 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Buscar por categoria ou nome..." 
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-brand-navy/10 rounded-xl text-sm focus:ring-2 focus:ring-brand-cyan outline-none transition-all"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-brand-navy/5">
                <th className="px-6 py-4 text-[10px] font-black text-brand-navy/40 uppercase tracking-widest">Categoria</th>
                <th className="px-6 py-4 text-[10px] font-black text-brand-navy/40 uppercase tracking-widest">Nome do Prompt</th>
                <th className="px-6 py-4 text-[10px] font-black text-brand-navy/40 uppercase tracking-widest">Trecho do Conteúdo</th>
                <th className="px-6 py-4 text-[10px] font-black text-brand-navy/40 uppercase tracking-widest text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-navy/5">
              {prompts.map((prompt) => (
                <motion.tr 
                  key={prompt.id} 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }}
                  className="hover:bg-brand-navy/[0.01] transition-colors group"
                >
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 bg-brand-cyan/10 text-brand-cyan text-[10px] font-black rounded-lg uppercase">
                      {prompt.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-brand-navy">{prompt.name}</p>
                    <p className="text-[10px] text-brand-navy/30 font-bold uppercase tracking-tight">Atualizado em: {prompt.lastUpdated}</p>
                  </td>
                  <td className="px-6 py-4 max-w-md">
                    <p className="text-xs text-brand-navy/60 line-clamp-2 italic">"{prompt.text}"</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                       <button 
                        onClick={() => copyToClipboard(prompt.text, prompt.id)}
                        className="p-2 hover:bg-brand-navy/5 rounded-lg text-brand-navy/40 hover:text-brand-navy transition-colors"
                        title="Copiar texto"
                      >
                        {copiedId === prompt.id ? <Check size={16} className="text-brand-green" /> : <Copy size={16} />}
                      </button>
                      <button className="p-2 hover:bg-brand-navy/5 rounded-lg text-brand-navy/40 hover:text-brand-navy transition-colors">
                        <Edit2 size={16} />
                      </button>
                      <button className="p-2 hover:bg-brand-red/5 rounded-lg text-brand-navy/40 hover:text-brand-red transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-brand-navy rounded-3xl text-white space-y-2 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
            <Sparkles size={64} />
          </div>
          <h4 className="text-sm font-bold uppercase tracking-widest text-brand-cyan">Dica de Performance</h4>
          <p className="text-xs text-white/60 leading-relaxed">Prompts mais específicos geram validações mais rápidas. Use variáveis como {"{projectName}"} para melhores resultados.</p>
        </div>
        <div className="md:col-span-2 p-6 bg-brand-cyan/10 border border-brand-cyan/20 rounded-3xl space-y-3">
          <h4 className="text-sm font-bold uppercase tracking-widest text-brand-cyan">Padrões de Validação</h4>
          <div className="flex flex-wrap gap-2">
            {['Escopo', 'Financeiro', 'Qualidade', 'Riscos', 'Stakeholders', 'Prazos'].map(tag => (
              <span key={tag} className="px-3 py-1.5 bg-white border border-brand-cyan/20 text-brand-navy text-[10px] font-bold rounded-xl">{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
