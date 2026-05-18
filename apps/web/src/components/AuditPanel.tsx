'use client';

import React, { useState, useEffect } from 'react';
import { Shield, CheckCircle2, AlertCircle, FileText, Play, Download } from 'lucide-react';
import api from '../lib/api';
import { saveAs } from 'file-saver';

interface AuditPanelProps {
  projectId: string;
  projectStatus: string;
  onAuditComplete?: () => void;
}

export default function AuditPanel({ projectId, projectStatus, onAuditComplete }: AuditPanelProps) {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [running, setRunning] = useState(false);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    if (projectId) {
      fetchLogs();
    }
  }, [projectId]);

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const response = await api.get(`/audit/${projectId}/logs`);
      setLogs(response.data);
    } catch (error) {
      console.error('Erro ao buscar logs de auditoria:', error);
    } finally {
      setLoading(false);
    }
  };

  const runAudit = async () => {
    setRunning(true);
    try {
      // Mock de documentos que estariam no SharePoint
      const mockDocs = projectStatus === 'PLANEJAMENTO' 
        ? ['Kick off.pptx', 'Modelo de Cronograma.mpp'] 
        : ['Status_Report v2.pptx'];

      await api.post(`/audit/${projectId}/run`, {
        status: projectStatus,
        docs: mockDocs,
        userId: 'admin-id',
        userName: 'Administrador'
      });
      
      await fetchLogs();
      if (onAuditComplete) onAuditComplete();
    } catch (error) {
      console.error('Erro ao executar auditoria:', error);
    } finally {
      setRunning(false);
    }
  };

  const downloadReport = async (type: 'homologacao' | 'status-report') => {
    setDownloading(true);
    try {
      const response = await api.get(`/reports/project/${projectId}/${type}`, {
        responseType: 'blob'
      });
      const fileName = type === 'homologacao' ? `Aceite_Homologacao_${projectId}.docx` : `Status_Report_${projectId}.docx`;
      saveAs(response.data, fileName);
    } catch (error) {
      console.error(`Erro ao baixar relatório ${type}:`, error);
      alert('Erro ao gerar relatório. Verifique se o template existe no servidor.');
    } finally {
      setDownloading(false);
    }
  };

  const latestAudit = logs[0];
  const complianceScore = latestAudit?.aiScore ? Math.round(latestAudit.aiScore * 100) : null;

  return (
    <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-blue-400" />
          <h2 className="text-xl font-bold text-white">Auditoria Inteligente</h2>
        </div>
        <button 
          onClick={runAudit}
          disabled={running}
          className="flex items-center gap-2 bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 border border-blue-500/20 px-3 py-1.5 rounded-lg text-xs font-medium transition-all disabled:opacity-50"
        >
          {running ? 'Analisando...' : (
            <>
              <Play className="w-3 h-3 fill-current" />
              Executar Auditoria
            </>
          )}
        </button>
      </div>

      {loading && !running ? (
        <div className="py-8 text-center text-slate-500 text-sm">Carregando auditoria...</div>
      ) : logs.length > 0 ? (
        <div className="space-y-4">
          {/* Compliance Score Card */}
          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1">Índice de Conformidade IA</p>
              <div className="flex items-baseline gap-2">
                <span className={`text-3xl font-bold ${complianceScore > 80 ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {complianceScore}%
                </span>
                <span className="text-xs text-slate-400">Excelente</span>
              </div>
            </div>
            <div className="w-16 h-16 rounded-full border-4 border-slate-700 flex items-center justify-center relative">
               <div 
                 className={`absolute inset-0 rounded-full border-4 ${complianceScore > 80 ? 'border-emerald-500' : 'border-amber-500'}`}
                 style={{ clipPath: `inset(${100 - complianceScore}% 0 0 0)` }}
               ></div>
               <CheckCircle2 className={`w-6 h-6 ${complianceScore > 80 ? 'text-emerald-500' : 'text-amber-500'}`} />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => downloadReport('homologacao')}
              disabled={downloading}
              className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-3 py-2 rounded-lg text-[10px] font-bold transition-colors disabled:opacity-50"
            >
              <Download className="w-3 h-3" />
              TERMO ACEITE
            </button>
            <button 
              onClick={() => downloadReport('status-report')}
              disabled={downloading}
              className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg text-[10px] font-bold transition-colors disabled:opacity-50"
            >
              <Download className="w-3 h-3" />
              STATUS REPORT
            </button>
          </div>

          {/* Documents List */}
          <div className="space-y-2">
            <p className="text-xs text-slate-500 font-medium px-1">VALIDAÇÕES RECENTES</p>
            {logs.slice(0, 3).map((log) => (
              <div key={log.id} className="bg-slate-800/30 p-3 rounded-lg border border-slate-800 flex items-start gap-3">
                <div className="p-2 bg-slate-900 rounded-md">
                  <FileText className="w-4 h-4 text-blue-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <p className="text-sm font-medium text-slate-200 truncate">{log.details?.documentName}</p>
                    <span className="text-[10px] bg-emerald-500/10 text-emerald-500 px-1.5 py-0.5 rounded border border-emerald-500/20">VALIDADO</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-1 italic">"{log.aiFeedback}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="py-12 flex flex-col items-center text-center px-4">
          <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center mb-4">
            <AlertCircle className="w-6 h-6 text-slate-600" />
          </div>
          <h4 className="text-white font-medium mb-1">Nenhuma auditoria executada</h4>
          <p className="text-xs text-slate-500 max-w-[200px]">
            Inicie a auditoria IA para validar a conformidade dos documentos deste projeto.
          </p>
        </div>
      )}
    </div>
  );
}
