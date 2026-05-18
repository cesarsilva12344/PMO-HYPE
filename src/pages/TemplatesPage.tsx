import React from 'react';
import { 
  FileText, 
  Presentation, 
  FileCode, 
  Download, 
  Layers, 
  CheckCircle,
  FileCheck,
  AlertTriangle,
  ClipboardList,
  Target
} from 'lucide-react';
import { docxEngine } from '../services/engines/docxEngine';
import { generateStatusReport } from '../services/engines/pptxEngine';
import { generateChangeRequestPDF } from '../services/engines/crEngine';
import { StatusReportPayload } from '../types';

const MOCK_DATA: StatusReportPayload = {
  projectName: "Projeto de Exemplo PMO Hub",
  clientName: "Neohype Systems",
  projectManager: "Consultor Antigravity",
  reportDate: new Date().toISOString(),
  healthStatus: "green",
  scheduleStatus: "green",
  budgetStatus: "green",
  scopeStatus: "green",
  overallProgress: 65,
  lastActivities: [
    "Finalização da arquitetura de templates",
    "Integração com motores DOCX/PPTX",
    "Ajuste de identidade visual PRD-FOR"
  ],
  nextSteps: [
    "Lançamento do Hall de Documentos",
    "Testes de homologação com usuários",
    "Treinamento da equipe de operações"
  ],
  risks: [
    { description: "Atraso na validação de modelos físicos", impact: "high", mitigation: "Agendar reunião antecipada com PMO", status: "open" }
  ],
  issues: [],
  milestones: [
    { description: "Kickoff", date: "2026-05-01", status: "completed" },
    { description: "Desenvolvimento", date: "2026-06-15", status: "ongoing" }
  ],
  stakeholders: [
    { name: "Diretoria Neobpo", role: "Sponsor" },
    { name: "Gerência PMO", role: "Aprovador" }
  ],
  kpis: [
    { name: "Qualidade", target: "95%", actual: "98%" },
    { name: "Custo", target: "< 100k", actual: "85k" }
  ]
};

const TemplateCard = ({ title, description, icon: Icon, type, onDownload }: any) => (
  <div className="glass-card p-6 flex flex-col gap-4 group hover:border-accent-blue/50 transition-all">
    <div className="flex justify-between items-start">
      <div className={`p-3 rounded-xl ${type === 'docx' ? 'bg-blue-500/10 text-blue-500' : type === 'pptx' ? 'bg-orange-500/10 text-orange-500' : 'bg-red-500/10 text-red-500'}`}>
        <Icon size={24} />
      </div>
      <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded bg-white/5 border border-white/10 text-text-muted">
        {type}
      </span>
    </div>
    
    <div className="flex-1">
      <h3 className="font-bold text-lg text-text-primary group-hover:text-accent-blue transition-colors">{title}</h3>
      <p className="text-sm text-text-secondary mt-1 line-clamp-2">{description}</p>
    </div>
    
    <button 
      onClick={onDownload}
      className="flex items-center justify-center gap-2 w-full py-2.5 bg-white/5 hover:bg-accent-blue hover:text-white border border-white/5 rounded-lg text-xs font-bold uppercase tracking-widest transition-all"
    >
      <Download size={14} />
      Gerar Documento
    </button>
  </div>
);

export const TemplatesPage: React.FC = () => {
  const handleDownload = async (id: string) => {
    try {
      switch(id) {
        case 'homologacao':
          await docxEngine.generateHomologacao(MOCK_DATA);
          break;
        case 'encerramento':
          await docxEngine.generateEncerramento(MOCK_DATA);
          break;
        case 'status-report-pptx':
          await generateStatusReport(MOCK_DATA, 'relatorio-neo');
          break;
        case 'kickoff':
          await generateStatusReport(MOCK_DATA, 'kickoff-presentation');
          break;
        case 'implantacao':
          await generateStatusReport(MOCK_DATA, 'implantacao');
          break;
        case 'change-request-docx':
          await docxEngine.generateChangeRequest(MOCK_DATA);
          break;
        case 'ata':
          await generateStatusReport(MOCK_DATA, 'ata');
          break;
        default:
          console.log('Template não implementado:', id);
      }
    } catch (error) {
      console.error('Erro ao gerar documento:', error);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Hall de Documentos</h1>
        <p className="text-text-secondary">Selecione e gere documentos oficiais seguindo a identidade visual Neohype (Série PRD-FOR).</p>
      </div>

      <section className="space-y-6">
        <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-accent-purple">
          <FileText size={16} />
          Documentos Oficiais (Word / PDF)
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <TemplateCard 
            title="Aceite de Homologação" 
            description="Termo formal de aceite técnica para encerramento de fases. Padrão PRD-FOR-001-002."
            icon={FileCheck}
            type="docx"
            onDownload={() => handleDownload('homologacao')}
          />
          <TemplateCard 
            title="Termo de Encerramento" 
            description="Documento final de projeto com KPIs, lições aprendidas e aceite do sponsor."
            icon={CheckCircle}
            type="docx"
            onDownload={() => handleDownload('encerramento')}
          />
          <TemplateCard 
            title="Change Request (PDF)" 
            description="Formulário de solicitação de mudança com análise de impacto e aprovações."
            icon={AlertTriangle}
            type="pdf"
            onDownload={() => handleDownload('change-request-pdf')}
          />
          <TemplateCard 
            title="Change Request (Word)" 
            description="Versão editável do formulário de mudança para preenchimento manual estendido."
            icon={FileCode}
            type="docx"
            onDownload={() => handleDownload('change-request-docx')}
          />
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-accent-blue">
          <Presentation size={16} />
          Apresentações Executivas (PowerPoint)
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <TemplateCard 
            title="Status Report Semanal" 
            description="Deck executivo com faróis, cronograma, riscos e próximos passos."
            icon={Layers}
            type="pptx"
            onDownload={() => handleDownload('status-report-pptx')}
          />
          <TemplateCard 
            title="Apresentação de Kickoff" 
            description="Reunião inicial de projeto, alinhamento de escopo, prazos e governança."
            icon={Target}
            type="pptx"
            onDownload={() => handleDownload('kickoff')}
          />
          <TemplateCard 
            title="Comunicado de Implantação" 
            description="Aviso formal de deploy em produção, janelas e planos de rollback. PRD-FOR-001-008."
            icon={ClipboardList}
            type="pptx"
            onDownload={() => handleDownload('implantacao')}
          />
          <TemplateCard 
            title="Ata de Reunião" 
            description="Registro formal de participantes, pautas discutidas e decisões tomadas."
            icon={FileText}
            type="pptx"
            onDownload={() => handleDownload('ata')}
          />
        </div>
      </section>
    </div>
  );
};
