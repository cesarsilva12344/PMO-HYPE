import React, { useEffect, useState } from 'react';
import { historyService, DocumentHistoryEntry } from '../services/historyService';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, Download, RefreshCw, X, FileText, ChevronRight } from 'lucide-react';
import { format } from 'date-fns';

interface HistoryPanelProps {
  documentType: 'status_report' | 'change_request';
  onLoad: (payload: any) => void;
  onClose: () => void;
}

export default function HistoryPanel({ documentType, onLoad, onClose }: HistoryPanelProps) {
  const [history, setHistory] = useState<DocumentHistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHistory();
  }, [documentType]);

  const loadHistory = async () => {
    setLoading(true);
    try {
      const data = await historyService.getHistory(documentType);
      setHistory(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      className="fixed right-0 top-0 h-full w-96 bg-white shadow-2xl z-50 border-l border-brand-navy/5 flex flex-col"
    >
      <div className="p-6 border-b border-brand-navy/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-brand-cyan/10 text-brand-cyan rounded-lg">
            <Clock className="w-5 h-5" />
          </div>
          <h2 className="font-bold text-brand-navy uppercase tracking-tight text-sm">Histórico de Versões</h2>
        </div>
        <button onClick={onClose} className="text-brand-navy/20 hover:text-brand-navy transition-colors">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
        {loading ? (
          <div className="flex flex-col items-center justify-center h-40 space-y-3 opacity-30">
            <RefreshCw className="w-6 h-6 animate-spin" />
            <p className="text-[10px] font-bold uppercase tracking-widest">Carregando histórico...</p>
          </div>
        ) : history.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-40 space-y-3 opacity-30">
            <FileText className="w-10 h-10" />
            <p className="text-[10px] font-bold uppercase tracking-widest text-center px-10">Nenhum documento gerado anteriormente</p>
          </div>
        ) : (
          history.map((entry) => (
            <div 
              key={entry.id}
              className="p-4 bg-brand-neutral rounded-2xl border border-transparent hover:border-brand-cyan/20 cursor-pointer group transition-all"
              onClick={() => onLoad(entry.payload)}
            >
              <div className="flex justify-between items-start mb-2">
                <span className="text-[9px] font-bold text-brand-cyan uppercase tracking-widest">
                  {entry.createdAt?.toDate ? format(entry.createdAt.toDate(), "dd MMM, HH:mm") : "---"}
                </span>
                <ChevronRight className="w-4 h-4 text-brand-navy/10 group-hover:text-brand-cyan group-hover:translate-x-1 transition-all" />
              </div>
              <h4 className="text-xs font-bold text-brand-navy mb-1 line-clamp-1">{entry.payload.projectName}</h4>
              <p className="text-[10px] text-brand-navy/40 truncate">{entry.fileName}.pdf</p>
              
              <div className="mt-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  className="text-[10px] font-bold text-brand-cyan bg-brand-cyan/10 px-3 py-1.5 rounded-lg flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3 h-3" /> Restaurar Dados
                </button>
              </div>
            </div>
          ))
        )}
      </div>
      
      <div className="p-6 bg-brand-neutral/30 border-t border-brand-navy/5">
        <p className="text-[9px] text-brand-navy/40 font-medium leading-relaxed italic text-center">
          Clique em "Restaurar Dados" para carregar as informações deste documento de volta no formulário e gerar novas revisões.
        </p>
      </div>
    </motion.div>
  );
}
