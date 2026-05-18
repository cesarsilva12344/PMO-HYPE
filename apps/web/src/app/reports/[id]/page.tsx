'use client';

import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, 
  Eye, 
  ChevronRight,
  Plus,
  Trash2,
  CheckCircle2,
  Printer,
  AlertTriangle,
  Check,
  X,
  TrendingUp,
  FileText,
  ShieldAlert,
  Info,
  Calendar,
  User,
  Users,
  Clock,
  ArrowRight
} from 'lucide-react';
import { useRouter, useParams } from 'next/navigation';
import { useAuth } from '../../../hooks/useAuth';

// Definição dos tipos dos relatórios corporativos
type ReportType = 
  | 'change-request' 
  | 'kickoff-meeting' 
  | 'status-report' 
  | 'go-live-announcement' 
  | 'closure-term' 
  | 'homologation-acceptance' 
  | 'change-log'
  | string;

export default function ReportGeneratorPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const params = useParams();
  const reportType = params.id as ReportType;

  // Estado para Live Preview e Abas
  const [showPreview, setShowPreview] = useState(true);
  const [previewTab, setPreviewTab] = useState<'DOCUMENTO' | 'PREVIEW_FINAL'>('DOCUMENTO');

  // ==========================================
  // ESTADOS DOS FORMULÁRIOS DE ALTA FIDELIDADE
  // ==========================================

  // 1. Change Request State
  const [crData, setCrData] = useState({
    client: 'Neohype Inc.',
    project: 'Plataforma Hype-Core',
    preparedBy: user?.name || 'Laura Vasconcelos',
    requestDate: new Date().toISOString().split('T')[0],
    changeNumber: 'CR-2026-003',
    changeType: 'ESCOPO',
    description: 'Implementação de novo gateway de segurança para o chat e validação inteligente de guardrails adicionais solicitada pela diretoria de governança.',
    justification: 'Garantir conformidade total com os termos da LGPD e evitar vazamento de dados corporativos confidenciais.',
  });

  // 2. Kickoff Meeting State
  const [koData, setKoData] = useState({
    client: 'OmniChannel SA',
    projectName: 'IA Corporativa 2026',
    kickoffDate: new Date().toISOString().split('T')[0],
    gpName: user?.name || 'Laura Vasconcelos',
    location: 'Microsoft Teams - Canal Geral de Innovations',
    deadlineReview: '',
    participants: [{ name: 'Lívia Andrade', company: 'OmniChannel SA' }],
    objective: 'Estabelecer os fundamentos de governança e integrar o motor H.AI da Neohype à infraestrutura legada do cliente.',
    benefits: 'Aumento de 35% na eficiência do processamento de auditoria e automação de alertas de conformidade.',
    inclusions: [
      { text: 'Integração de 12 bases relacionais no Azure SQL' },
      { text: 'Configuração da Matriz de Riscos 5x5 em tempo real' },
      { text: 'Painéis analíticos customizados via Recharts' }
    ],
    exclusions: [
      { text: 'Suporte a infraestruturas locais fora do escopo Cloud' },
      { text: 'Treinamento presencial de equipe fora de São Paulo' }
    ],
    governance: [
      { role: 'Patrocinador Executivo', name: 'Lívia Andrade', responsibility: 'Aprovação de orçamentos e validação de escopos macro' },
      { role: 'Gerente de Projeto (PMO)', name: 'Laura Vasconcelos', responsibility: 'Gestão diária, entrega de milestones e governança de riscos' },
    ],
    milestones: [
      { event: 'Aprovação do Plano Inicial', date: '10/06/2026', weight: 15 },
      { event: 'Configuração do Ambiente de Staging', date: '25/06/2026', weight: 25 },
      { event: 'Entrega da Primeira Sincronização IA', date: '15/07/2026', weight: 40 },
      { event: 'Homologação e Rollout Final', date: '10/08/2026', weight: 20 },
    ],
    risks: [
      { category: 'TECNOLOGIA', risk: 'Instabilidade na API legado', impact: 'ALTO', probability: 'MÉDIA', mitigation: 'Criar barreira de mock local' },
      { category: 'PESSOAS', risk: 'Atraso na liberação de acessos', impact: 'ALTO', probability: 'ALTA', mitigation: 'Solicitar credenciais antecipadamente' }
    ],
    premises: [
      { text: 'Disponibilidade de APIs de testes operacionais estáveis' },
      { text: 'Acesso total aos logs de conformidade do SharePoint' }
    ],
    nextSteps: [
      { action: 'Configuração de chaves de API', owner: 'Laura Vasconcelos', deadline: '05/06/2026' },
      { action: 'Alocação de time técnico', owner: 'Rodrigo Lima', deadline: '08/06/2026' }
    ]
  });

  const [isDeadlineCustomized, setIsDeadlineCustomized] = useState(false);

  // 3. Status Report State (NeoHype Curva S)
  const [srData, setSrData] = useState({
    projectName: 'Plataforma Hype-Core',
    clientName: 'Neohype Inc.',
    gpName: user?.name || 'Laura Vasconcelos',
    date: new Date().toISOString().split('T')[0],
    ragGeneral: 'GREEN',
    ragScope: 'GREEN',
    ragSchedule: 'GREEN',
    ragCost: 'GREEN',
    ragPeople: 'GREEN',
    physicalPlanned: 60,
    physicalActual: 58,
    highlights: [
      { text: 'Conclusão da arquitetura do módulo de auditoria inteligente.' },
      { text: 'Integração inicial dos dashboards de governança e metadados reativos.' }
    ],
    impediments: [
      { text: 'Indisponibilidade temporária de licenças de testes para o Azure DevOps.', severity: 'MEDIUM' }
    ],
    nextSteps: [
      { text: 'Iniciar homologação com a diretoria técnica da OmniChannel.', deadline: '25/06/2026' }
    ],
    milestones: [
      { name: 'Entrega da Arquitetura Core', deadline: '10/06/2026', status: 'COMPLETED' },
      { name: 'Sincronização com Power Automate', deadline: '25/06/2026', status: 'PLANNED' }
    ]
  });

  // 4. Go-Live Announcement State (Timeline)
  const [glData, setGlData] = useState({
    projectName: 'IA Corporativa 2026',
    clientName: 'OmniChannel SA',
    preparedBy: user?.name || 'Laura Vasconcelos',
    goLiveDate: new Date().toISOString().split('T')[0],
    homologationDate: new Date().toISOString().split('T')[0],
    activeStep: 'DESENVOLVIMENTO',
    stepsStatus: {
      desenv: 'COMPLETED',
      homolog: 'IN_PROGRESS',
      gmud: 'PENDING',
      golive: 'PENDING'
    },
    hypercarePeriod: '15 dias',
    contingencyPlan: 'Em caso de instabilidade na inicialização do serviço, os pods do Kubernetes serão revertidos para a imagem anterior estável (v1.4.2) em menos de 5 minutos, e a API legada do SharePoint reassumirá os logs.',
    supportTeam: [
      { name: 'Rodrigo Lima', role: 'DevOps / Infraestrutura', contact: '(11) 98765-4321' },
      { name: 'Laura Vasconcelos', role: 'GP / Escalonamento', contact: '(11) 99887-7665' }
    ]
  });

  // 5. Closure Term State
  const [ctData, setCtData] = useState({
    projectName: 'IA Corporativa 2026',
    clientName: 'OmniChannel SA',
    gpName: user?.name || 'Laura Vasconcelos',
    closureDate: new Date().toISOString().split('T')[0],
    status: 'APROVADO_SEM_RESSALVAS',
    objectives: [
      { text: 'Aumentar a velocidade das auditorias em 30%', status: 'ALCANCADO' },
      { text: 'Reduzir falsos positivos do Compliance Engine', status: 'ALCANCADO' },
      { text: 'Integração completa com logs legados', status: 'PARCIAL' }
    ],
    lessonsLearned: [
      { text: 'A liberação de acessos cloud deve ser solicitada com pelo menos 15 dias de antecedência no Kick-off.' },
      { text: 'Gráficos SVG puros reativos são muito mais leves do que bibliotecas complexas externas no Preview.' }
    ],
    pendingIssues: [
      { text: 'Ajuste fino de performance da consulta no Azure SQL', owner: 'Rodrigo Lima', deadline: '30/06/2026' }
    ],
    approvers: [
      { name: 'Lívia Andrade', role: 'Sponsor Executivo OmniChannel SA', status: 'APROVADO' },
      { name: 'Laura Vasconcelos', role: 'GP Neohype', status: 'APROVADO' }
    ]
  });

  // 6. Homologation Acceptance State
  const [haData, setHaData] = useState({
    projectName: 'Plataforma Hype-Core',
    clientName: 'Neohype Inc.',
    gpName: user?.name || 'Laura Vasconcelos',
    homologationDate: new Date().toISOString().split('T')[0],
    version: 'v1.5.0',
    testers: 'Beatriz Costa, Thiago Ramos',
    totalTestCases: 120,
    passedCases: 116,
    failedCases: 4,
    bugCritical: 0,
    bugGrave: 2,
    bugLeve: 2,
    aptitudeStatus: 'APTO',
    qaDeclaration: 'Certificamos que todas as rotas críticas de geração de relatórios corporativos foram testadas com sucesso no ambiente de Staging. Os bugs identificados estão mapeados para correção em Hotfix sem bloqueio de Go-Live.'
  });

  // 7. Change Log State
  const [clData, setClData] = useState({
    projectName: 'Plataforma Hype-Core',
    clientName: 'Neohype Inc.',
    gpName: user?.name || 'Laura Vasconcelos',
    history: [
      { version: 'v1.0.0', date: '10/04/2026', description: 'Lançamento oficial da infraestrutura PMO Hub AI com core dashboard.', author: 'Laura Vasconcelos', impact: 'NENHUM', approved: true },
      { version: 'v1.1.0', date: '25/04/2026', description: 'Migração do motor de templates DOCX/PPTX e correção da API Key do Firebase.', author: 'Rodrigo Lima', impact: 'BAIXO', approved: true },
      { version: 'v1.2.0', date: '12/05/2026', description: 'Correção de bug da tela em branco do Dashboard e preenchimento de variáveis nulas.', author: 'Laura Vasconcelos', impact: 'BAIXO', approved: true },
      { version: 'v1.3.0', date: '18/05/2026', description: 'Implementação do H.AI Compliance Engine e folhas de visualização NeoHype.', author: 'Laura Vasconcelos', impact: 'MÉDIO', approved: true }
    ]
  });

  // 8. Generic / Ad-Hoc Report State
  const [genericData, setGenericData] = useState({
    title: 'RELATÓRIO OPERACIONAL AD-HOC',
    preparedBy: user?.name || 'Laura Vasconcelos',
    date: new Date().toISOString().split('T')[0],
    content: 'Este é um relatório genérico configurado de forma inteligente para capturar metadados do projeto ativo. Todos os campos foram importados com sucesso.',
    details: [
      { label: 'Versão da Matriz', value: '5x5 Standard' },
      { label: 'Ambiente', value: 'Produção Azure' },
      { label: 'Compliance Index', value: 'A+ (98%)' }
    ]
  });

  // ==========================================
  // CARREGAMENTO E SINCRONIZAÇÃO LOCALSTORAGE
  // ==========================================

  // 1. Carregamento inicial de todos os estados
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedSr = localStorage.getItem('pmo_hype_srData');
      if (savedSr) setSrData(JSON.parse(savedSr));
      
      const savedGl = localStorage.getItem('pmo_hype_glData');
      if (savedGl) setGlData(JSON.parse(savedGl));

      const savedCt = localStorage.getItem('pmo_hype_ctData');
      if (savedCt) setCtData(JSON.parse(savedCt));

      const savedHa = localStorage.getItem('pmo_hype_haData');
      if (savedHa) setHaData(JSON.parse(savedHa));

      const savedCl = localStorage.getItem('pmo_hype_clData');
      if (savedCl) setClData(JSON.parse(savedCl));

      const savedCr = localStorage.getItem('pmo_hype_crData');
      if (savedCr) setCrData(JSON.parse(savedCr));

      const savedKo = localStorage.getItem('pmo_hype_koData');
      if (savedKo) setKoData(JSON.parse(savedKo));

      const savedGen = localStorage.getItem('pmo_hype_genericData');
      if (savedGen) setGenericData(JSON.parse(savedGen));
    }
  }, []);

  // 2. Efeitos de persistência automática (autosave) para cada alteração de estado
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('pmo_hype_srData', JSON.stringify(srData));
    }
  }, [srData]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('pmo_hype_glData', JSON.stringify(glData));
    }
  }, [glData]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('pmo_hype_ctData', JSON.stringify(ctData));
    }
  }, [ctData]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('pmo_hype_haData', JSON.stringify(haData));
    }
  }, [haData]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('pmo_hype_clData', JSON.stringify(clData));
    }
  }, [clData]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('pmo_hype_crData', JSON.stringify(crData));
    }
  }, [crData]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('pmo_hype_koData', JSON.stringify(koData));
    }
  }, [koData]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('pmo_hype_genericData', JSON.stringify(genericData));
    }
  }, [genericData]);

  // Efeito reativo para calcular o prazo de revisão do Kick-Off (kickoffDate + 5 dias)
  useEffect(() => {
    if (koData.kickoffDate && !isDeadlineCustomized) {
      try {
        const date = new Date(koData.kickoffDate + 'T00:00:00');
        if (!isNaN(date.getTime())) {
          date.setDate(date.getDate() + 5);
          const deadlineStr = date.toISOString().split('T')[0];
          setKoData(prev => ({
            ...prev,
            deadlineReview: deadlineStr
          }));
        }
      } catch (e) {
        console.error('Erro ao calcular prazo de revisão reativo:', e);
      }
    }
  }, [koData.kickoffDate, isDeadlineCustomized]);

  // ==========================================
  // H.AI COMPLIANCE ENGINE (REACTIVE AUDITOR)
  // ==========================================
  const getAiComplianceAlerts = () => {
    let score = 100;
    const alerts: string[] = [];

    if (reportType === 'status-report') {
      // Regra 1: Incoerência de semáforo de prazo
      const delay = srData.physicalPlanned - srData.physicalActual;
      if (delay > 15 && srData.ragSchedule === 'GREEN') {
        alerts.push('Incoerência de Cronograma: Avanço físico real com atraso superior a 15% em relação ao planejado, mas o semáforo de prazo está classificado como VERDE. Altere o semáforo para Amarelo ou Vermelho para precisão de governança.');
        score -= 25;
      }
      // Regra 2: Semáforo Geral vs Individuais
      if (srData.ragGeneral === 'GREEN' && (srData.ragScope === 'RED' || srData.ragSchedule === 'RED' || srData.ragCost === 'RED')) {
        alerts.push('Inconsistência de RAG: O status de saúde geral do projeto está marcado como VERDE, mas existem áreas críticas (Escopo, Custo ou Prazo) sinalizadas como VERMELHO.');
        score -= 20;
      }
      // Regra 3: Impedimentos sem RAG impactado
      if (srData.impediments.length > 0 && srData.ragGeneral === 'GREEN') {
        alerts.push('Atenção Operacional: Há impedimentos ativos cadastrados, mas a saúde geral permanece classificada como VERDE.');
        score -= 10;
      }
      // Regra 4: Sem destaques
      if (srData.highlights.length === 0) {
        alerts.push('Qualidade de Documento: Nenhum destaque (Highlight) positivo foi registrado para este período.');
        score -= 10;
      }
    }

    if (reportType === 'go-live-announcement') {
      // Regra 1: Inconsistência temporal
      if (glData.goLiveDate && glData.homologationDate) {
        const gl = new Date(glData.goLiveDate);
        const hom = new Date(glData.homologationDate);
        if (gl < hom) {
          alerts.push('Inconsistência Cronológica: A data programada de implantação em produção (Go-Live) é anterior à data de homologação técnica de QA.');
          score -= 40;
        }
      }
      // Regra 2: Plano de contingência fraco
      if (!glData.contingencyPlan || glData.contingencyPlan.length < 30) {
        alerts.push('Plano de Rollback Insuficiente: O plano de contingência ou rollback em produção está ausente ou possui descrição técnica inadequada (< 30 caracteres).');
        score -= 25;
      }
      // Regra 3: Sem equipe de suporte
      if (glData.supportTeam.length === 0 || glData.supportTeam.every(t => !t.name)) {
        alerts.push('Risco de Hipercuidados: Nenhuma equipe ou escala de suporte de plantão foi atribuída para monitoramento da implantação.');
        score -= 20;
      }
    }

    if (reportType === 'homologation-acceptance') {
      // Regra 1: Bugs Críticos com Aceite Aprovado
      if (haData.bugCritical > 0 && haData.aptitudeStatus === 'APTO') {
        alerts.push('Violação Crítica de Governança: O parecer técnico foi emitido como APTO, porém há bugs de criticidade CRÍTICA ativos em aberto no ambiente.');
        score = 0; // zerado
      } else if (haData.bugGrave > 1 && haData.aptitudeStatus === 'APTO') {
        alerts.push('Risco de Estabilidade: O parecer técnico foi emitido como APTO, mas há múltiplos bugs GRAVES ativos em aberto.');
        score -= 30;
      }
      // Regra 2: Cases de teste falhos superiores a 10%
      const failRatio = haData.totalTestCases > 0 ? (haData.failedCases / haData.totalTestCases) * 100 : 0;
      if (failRatio > 10 && haData.aptitudeStatus === 'APTO') {
        alerts.push(`Taxa de Erro de QA Elevada: A taxa de falha nos testes é de ${failRatio.toFixed(1)}% (limite aceitável para homologação sem restrições é de 10%).`);
        score -= 20;
      }
      // Regra 3: Sem testes
      if (haData.totalTestCases === 0) {
        alerts.push('Métrica de QA Ausente: Nenhuma execução de caso de teste foi registrada para este aceite técnico.');
        score -= 30;
      }
    }

    if (reportType === 'closure-term') {
      // Regra 1: Objetivos não alcançados com termo aprovado sem ressalvas
      const hasUnachieved = ctData.objectives.some(o => o.status === 'NAO_ALCANCADO');
      if (hasUnachieved && ctData.status === 'APROVADO_SEM_RESSALVAS') {
        alerts.push('Inconsistência de Encerramento: O encerramento do projeto está classificado como Aprovado sem ressalvas, embora existam objetivos principais definidos como NÃO ALCANÇADOS.');
        score -= 30;
      }
      // Regra 2: Pendências sem responsável ou data
      const badPendings = ctData.pendingIssues.some(p => !p.owner || !p.deadline);
      if (badPendings) {
        alerts.push('Saneamento de Pendências Fraco: Existem pendências residuais registradas sem responsável ou sem prazo de entrega atribuído.');
        score -= 20;
      }
      // Regra 3: Menos de 2 aprovadores
      if (ctData.approvers.length < 2) {
        alerts.push('Garantia de Governança Fraca: O termo de encerramento corporativo exige ao menos duas assinaturas de aprovadores formais.');
        score -= 20;
      }
    }

    if (reportType === 'change-request') {
      if (!crData.justification || crData.justification.length < 20) {
        alerts.push('Justificativa Técnica Ausente: A justificativa para a solicitação de mudança de escopo está muito curta ou superficial.');
        score -= 30;
      }
      if (!crData.description || crData.description.length < 30) {
        alerts.push('Especificação de Mudança Insuficiente: O detalhamento técnico e a descrição do novo escopo estão inadequados.');
        score -= 30;
      }
    }

    if (reportType === 'kickoff-meeting') {
      if (koData.governance.length < 2) {
        alerts.push('Estrutura de Governança Fraca: A matriz de governança (RACI) possui menos de dois integrantes mapeados.');
        score -= 20;
      }
      if (koData.risks.length === 0) {
        alerts.push('Mitigação Inexistente: Nenhum risco preliminar ou de tecnologia foi documentado para esta fase inicial.');
        score -= 20;
      }
      if (koData.milestones.length === 0) {
        alerts.push('Macro Cronograma Vazio: Nenhum marco de entrega de milestone operacional foi cadastrado.');
        score -= 20;
      }
      const totalWeight = koData.milestones.reduce((acc, curr) => acc + curr.weight, 0);
      if (koData.milestones.length > 0 && totalWeight !== 100) {
        alerts.push(`Inconsistência de Peso: A soma dos pesos percentuais dos marcos de cronograma totaliza ${totalWeight}% (deve somar exatamente 100%).`);
        score -= 15;
      }
    }

    if (score < 0) score = 0;
    return { score, alerts };
  };

  const aiCompliance = getAiComplianceAlerts();

  if (loading) return null;
  if (!user) {
    router.push('/login');
    return null;
  }

  // ==========================================
  // FUNÇÕES AUXILIARES DE ELEMENTOS DINÂMICOS
  // ==========================================

  // Ata de Kickoff
  const addKoInclusion = () => setKoData({ ...koData, inclusions: [...koData.inclusions, { text: '' }] });
  const removeKoInclusion = (index: number) => setKoData({ ...koData, inclusions: koData.inclusions.filter((_, i) => i !== index) });
  
  const addKoExclusion = () => setKoData({ ...koData, exclusions: [...koData.exclusions, { text: '' }] });
  const removeKoExclusion = (index: number) => setKoData({ ...koData, exclusions: koData.exclusions.filter((_, i) => i !== index) });

  const addKoGovernance = () => setKoData({ ...koData, governance: [...koData.governance, { role: '', name: '', responsibility: '' }] });
  const removeKoGovernance = (index: number) => setKoData({ ...koData, governance: koData.governance.filter((_, i) => i !== index) });

  const addKoParticipant = () => setKoData({ ...koData, participants: [...koData.participants, { name: '', company: '' }] });
  const removeKoParticipant = (index: number) => setKoData({ ...koData, participants: koData.participants.filter((_, i) => i !== index) });

  const addKoMilestone = () => setKoData({ ...koData, milestones: [...koData.milestones, { event: '', date: '', weight: 0 }] });
  const removeKoMilestone = (index: number) => setKoData({ ...koData, milestones: koData.milestones.filter((_, i) => i !== index) });

  const addKoRisk = () => setKoData({ ...koData, risks: [...koData.risks, { category: '', risk: '', impact: 'MÉDIO', probability: 'MÉDIA', mitigation: '' }] });
  const removeKoRisk = (index: number) => setKoData({ ...koData, risks: koData.risks.filter((_, i) => i !== index) });

  // Status Report
  const addSrHighlight = () => setSrData({ ...srData, highlights: [...srData.highlights, { text: '' }] });
  const removeSrHighlight = (index: number) => setSrData({ ...srData, highlights: srData.highlights.filter((_, i) => i !== index) });

  const addSrImpediment = () => setSrData({ ...srData, impediments: [...srData.impediments, { text: '', severity: 'MEDIUM' }] });
  const removeSrImpediment = (index: number) => setSrData({ ...srData, impediments: srData.impediments.filter((_, i) => i !== index) });

  const addSrNextStep = () => setSrData({ ...srData, nextSteps: [...srData.nextSteps, { text: '', deadline: '' }] });
  const removeSrNextStep = (index: number) => setSrData({ ...srData, nextSteps: srData.nextSteps.filter((_, i) => i !== index) });

  const addSrMilestone = () => setSrData({ ...srData, milestones: [...srData.milestones, { name: '', deadline: '', status: 'PLANNED' }] });
  const removeSrMilestone = (index: number) => setSrData({ ...srData, milestones: srData.milestones.filter((_, i) => i !== index) });

  // Go-Live Announcement
  const addGlSupport = () => setGlData({ ...glData, supportTeam: [...glData.supportTeam, { name: '', role: '', contact: '' }] });
  const removeGlSupport = (index: number) => setGlData({ ...glData, supportTeam: glData.supportTeam.filter((_, i) => i !== index) });

  // Closure Term
  const addCtObjective = () => setCtData({ ...ctData, objectives: [...ctData.objectives, { text: '', status: 'ALCANCADO' }] });
  const removeCtObjective = (index: number) => setCtData({ ...ctData, objectives: ctData.objectives.filter((_, i) => i !== index) });

  const addCtLesson = () => setCtData({ ...ctData, lessonsLearned: [...ctData.lessonsLearned, { text: '' }] });
  const removeCtLesson = (index: number) => setCtData({ ...ctData, lessonsLearned: ctData.lessonsLearned.filter((_, i) => i !== index) });

  const addCtPending = () => setCtData({ ...ctData, pendingIssues: [...ctData.pendingIssues, { text: '', owner: '', deadline: '' }] });
  const removeCtPending = (index: number) => setCtData({ ...ctData, pendingIssues: ctData.pendingIssues.filter((_, i) => i !== index) });

  const addCtApprover = () => setCtData({ ...ctData, approvers: [...ctData.approvers, { name: '', role: '', status: 'PENDING' }] });
  const removeCtApprover = (index: number) => setCtData({ ...ctData, approvers: ctData.approvers.filter((_, i) => i !== index) });

  // Change Log
  const addClHistory = () => setClData({ ...clData, history: [...clData.history, { version: '', date: '', description: '', author: '', impact: 'BAIXO', approved: false }] });
  const removeClHistory = (index: number) => setClData({ ...clData, history: clData.history.filter((_, i) => i !== index) });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex flex-col relative">
      
      {/* Estilos Globais Customizados para Impressão */}
      <style>{`
        @media print {
          body {
            background: white !important;
            color: black !important;
          }
          header, aside, .no-print, button, nav, .floating-chat {
            display: none !important;
            height: 0 !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          .print-area-wrapper {
            display: block !important;
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            background: white !important;
            color: black !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          .print-card {
            box-shadow: none !important;
            border: none !important;
            border-radius: 0 !important;
            padding: 0 !important;
            background: white !important;
            color: black !important;
          }
        }
      `}</style>

      {/* Header Corporativo */}
      <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10 no-print">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
          <span>RELATÓRIOS</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-900 uppercase">EDITOR CORPORATIVO NEOHYPE</span>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 rounded-full border border-green-100">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-[10px] font-bold text-green-700 uppercase tracking-tighter">MOTOR H.AI ACTIVE</span>
          </div>
        </div>
      </header>

      {/* Grid Principal */}
      <main className="flex-1 p-8 flex flex-col gap-8 max-w-[1600px] mx-auto w-full no-print">
        
        {/* Barra superior de ações */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200 pb-6">
          <div className="flex flex-col gap-2 text-left">
            <button 
              onClick={() => router.push('/dashboard')}
              className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-blue-500 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" /> Voltar ao Painel Analítico
            </button>
            <div className="flex items-center gap-3 mt-1">
              <div className="w-1.5 h-8 bg-blue-500 rounded-full" />
              <h1 className="text-2xl font-black tracking-tight uppercase">
                Edição de {reportType.replace(/-/g, ' ')}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <button 
              onClick={() => setShowPreview(!showPreview)}
              className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-full text-xs font-bold text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm"
            >
              <Eye className="w-4 h-4" /> {showPreview ? 'Ocultar Preview Lateral' : 'Mostrar Preview Lateral'}
            </button>
            
            <button 
              onClick={handlePrint}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full text-xs font-bold hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg shadow-blue-500/20"
            >
              <Printer className="w-4 h-4" /> Imprimir / Salvar PDF
            </button>
          </div>
        </div>

        {/* Divisão lateral Formulário vs Live Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Coluna 1: Formulários Customizados de Alta Fidelidade */}
          <div className={`${showPreview ? 'lg:col-span-6' : 'lg:col-span-12'} space-y-8 transition-all duration-300 text-left`}>
            
            {/* 1. SEÇÃO DE IDENTIFICAÇÃO DO FORMULÁRIO */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
              <h2 className="text-xs font-black tracking-widest text-slate-400 uppercase border-b border-slate-100 pb-3">
                0. Identificação Corporativa
              </h2>
              
              {/* Identificação baseada no tipo de relatório */}
              {reportType === 'status-report' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Nome do Projeto</label>
                    <input 
                      type="text" 
                      value={srData.projectName}
                      onChange={(e) => setSrData({ ...srData, projectName: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Entidade / Cliente</label>
                    <input 
                      type="text" 
                      value={srData.clientName}
                      onChange={(e) => setSrData({ ...srData, clientName: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                    />
                  </div>
                </div>
              ) : reportType === 'go-live-announcement' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Nome do Projeto</label>
                    <input 
                      type="text" 
                      value={glData.projectName}
                      onChange={(e) => setGlData({ ...glData, projectName: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Cliente Principal</label>
                    <input 
                      type="text" 
                      value={glData.clientName}
                      onChange={(e) => setGlData({ ...glData, clientName: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                    />
                  </div>
                </div>
              ) : reportType === 'closure-term' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Nome do Projeto</label>
                    <input 
                      type="text" 
                      value={ctData.projectName}
                      onChange={(e) => setCtData({ ...ctData, projectName: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Cliente Principal</label>
                    <input 
                      type="text" 
                      value={ctData.clientName}
                      onChange={(e) => setCtData({ ...ctData, clientName: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                    />
                  </div>
                </div>
              ) : reportType === 'homologation-acceptance' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Nome do Projeto</label>
                    <input 
                      type="text" 
                      value={haData.projectName}
                      onChange={(e) => setHaData({ ...haData, projectName: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Cliente Principal</label>
                    <input 
                      type="text" 
                      value={haData.clientName}
                      onChange={(e) => setHaData({ ...haData, clientName: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                    />
                  </div>
                </div>
              ) : reportType === 'change-log' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Nome do Projeto</label>
                    <input 
                      type="text" 
                      value={clData.projectName}
                      onChange={(e) => setClData({ ...clData, projectName: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Cliente Principal</label>
                    <input 
                      type="text" 
                      value={clData.clientName}
                      onChange={(e) => setClData({ ...clData, clientName: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                    />
                  </div>
                </div>
              ) : reportType === 'kickoff-meeting' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Cliente Principal</label>
                    <input 
                      type="text" 
                      value={koData.client}
                      onChange={(e) => setKoData({ ...koData, client: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Nome do Projeto</label>
                    <input 
                      type="text" 
                      value={koData.projectName}
                      onChange={(e) => setKoData({ ...koData, projectName: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                    />
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Cliente / Entidade</label>
                    <input 
                      type="text" 
                      value={crData.client}
                      onChange={(e) => setCrData({ ...crData, client: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Projeto / Operação</label>
                    <input 
                      type="text" 
                      value={crData.project}
                      onChange={(e) => setCrData({ ...crData, project: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* ==========================================
                CAMPOS ESPECÍFICOS DE CADA TIPO DE RELATÓRIO
               ========================================== */}

            {/* FORM: STATUS REPORT */}
            {reportType === 'status-report' && (
              <div className="space-y-8">
                {/* A. Status de Saúde RAG */}
                <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
                  <h2 className="text-xs font-black tracking-widest text-slate-400 uppercase border-b border-slate-100 pb-3">
                    1. Semáforos de Saúde (RAG)
                  </h2>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                    {[
                      { label: 'Geral', field: 'ragGeneral' },
                      { label: 'Escopo', field: 'ragScope' },
                      { label: 'Prazo', field: 'ragSchedule' },
                      { label: 'Custo', field: 'ragCost' },
                      { label: 'Pessoas', field: 'ragPeople' }
                    ].map((item) => (
                      <div key={item.field} className="flex flex-col">
                        <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest block mb-2 text-center">{item.label}</label>
                        <select
                          value={(srData as any)[item.field]}
                          onChange={(e) => setSrData({ ...srData, [item.field]: e.target.value })}
                          className={`w-full border rounded-xl px-2 py-2 text-xs font-bold text-center focus:outline-none focus:ring-4 transition-all ${
                            (srData as any)[item.field] === 'GREEN' 
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-700 focus:ring-emerald-500/10' 
                              : (srData as any)[item.field] === 'YELLOW' 
                              ? 'bg-amber-50 border-amber-200 text-amber-700 focus:ring-amber-500/10'
                              : 'bg-rose-50 border-rose-200 text-rose-700 focus:ring-rose-500/10'
                          }`}
                        >
                          <option value="GREEN">🟢 VERDE</option>
                          <option value="YELLOW">🟡 AMARELO</option>
                          <option value="RED">🔴 VERMELHO</option>
                        </select>
                      </div>
                    ))}
                  </div>
                </div>

                {/* B. Avanço Físico (Curva S) */}
                <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
                  <h2 className="text-xs font-black tracking-widest text-slate-400 uppercase border-b border-slate-100 pb-3">
                    2. Avanço Físico do Projeto (Curva S)
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Progresso Planejado (%)</label>
                      <input 
                        type="number"
                        min="0"
                        max="100"
                        value={srData.physicalPlanned}
                        onChange={(e) => setSrData({ ...srData, physicalPlanned: Math.min(100, Math.max(0, parseInt(e.target.value) || 0)) })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Progresso Realizado (%)</label>
                      <input 
                        type="number"
                        min="0"
                        max="100"
                        value={srData.physicalActual}
                        onChange={(e) => setSrData({ ...srData, physicalActual: Math.min(100, Math.max(0, parseInt(e.target.value) || 0)) })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* C. Destaques (Highlights) */}
                <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                    <h2 className="text-xs font-black tracking-widest text-slate-400 uppercase">
                      3. Destaques do Período
                    </h2>
                    <button 
                      onClick={addSrHighlight}
                      className="flex items-center gap-1 text-[10px] font-black text-blue-600 hover:text-blue-800 uppercase tracking-widest"
                    >
                      <Plus className="w-3.5 h-3.5" /> Adicionar Destaque
                    </button>
                  </div>
                  <div className="space-y-3">
                    {srData.highlights.map((h, idx) => (
                      <div key={idx} className="flex gap-3">
                        <input 
                          type="text" 
                          value={h.text}
                          placeholder={`Destaque #${idx + 1}`}
                          onChange={(e) => {
                            const updated = [...srData.highlights];
                            updated[idx].text = e.target.value;
                            setSrData({ ...srData, highlights: updated });
                          }}
                          className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                        />
                        <button 
                          onClick={() => removeSrHighlight(idx)}
                          className="p-2.5 text-slate-400 hover:text-rose-600 rounded-xl hover:bg-slate-50 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* D. Impedimentos com Severidade */}
                <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                    <h2 className="text-xs font-black tracking-widest text-slate-400 uppercase">
                      4. Impedimentos & Riscos Ativos
                    </h2>
                    <button 
                      onClick={addSrImpediment}
                      className="flex items-center gap-1 text-[10px] font-black text-blue-600 hover:text-blue-800 uppercase tracking-widest"
                    >
                      <Plus className="w-3.5 h-3.5" /> Adicionar Impedimento
                    </button>
                  </div>
                  <div className="space-y-3">
                    {srData.impediments.map((imp, idx) => (
                      <div key={idx} className="flex gap-3 items-center">
                        <input 
                          type="text" 
                          value={imp.text}
                          placeholder={`Impedimento #${idx + 1}`}
                          onChange={(e) => {
                            const updated = [...srData.impediments];
                            updated[idx].text = e.target.value;
                            setSrData({ ...srData, impediments: updated });
                          }}
                          className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                        />
                        <select
                          value={imp.severity}
                          onChange={(e) => {
                            const updated = [...srData.impediments];
                            updated[idx].severity = e.target.value;
                            setSrData({ ...srData, impediments: updated });
                          }}
                          className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 focus:outline-none focus:border-blue-500"
                        >
                          <option value="LOW">BAIXA</option>
                          <option value="MEDIUM">MÉDIA</option>
                          <option value="HIGH">ALTA</option>
                        </select>
                        <button 
                          onClick={() => removeSrImpediment(idx)}
                          className="p-2.5 text-slate-400 hover:text-rose-600 rounded-xl hover:bg-slate-50 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* E. Próximos Passos */}
                <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                    <h2 className="text-xs font-black tracking-widest text-slate-400 uppercase">
                      5. Ações Planejadas (Próximos Passos)
                    </h2>
                    <button 
                      onClick={addSrNextStep}
                      className="flex items-center gap-1 text-[10px] font-black text-blue-600 hover:text-blue-800 uppercase tracking-widest"
                    >
                      <Plus className="w-3.5 h-3.5" /> Adicionar Ação
                    </button>
                  </div>
                  <div className="space-y-3">
                    {srData.nextSteps.map((ns, idx) => (
                      <div key={idx} className="flex gap-3 items-center">
                        <input 
                          type="text" 
                          value={ns.text}
                          placeholder={`Ação #${idx + 1}`}
                          onChange={(e) => {
                            const updated = [...srData.nextSteps];
                            updated[idx].text = e.target.value;
                            setSrData({ ...srData, nextSteps: updated });
                          }}
                          className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                        />
                        <input 
                          type="text" 
                          value={ns.deadline}
                          placeholder="Prazo (Ex: 25/06/2026)"
                          onChange={(e) => {
                            const updated = [...srData.nextSteps];
                            updated[idx].deadline = e.target.value;
                            setSrData({ ...srData, nextSteps: updated });
                          }}
                          className="w-36 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500"
                        />
                        <button 
                          onClick={() => removeSrNextStep(idx)}
                          className="p-2.5 text-slate-400 hover:text-rose-600 rounded-xl hover:bg-slate-50 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* FORM: GO-LIVE ANNOUNCEMENT */}
            {reportType === 'go-live-announcement' && (
              <div className="space-y-8">
                {/* A. Datas e Etapa Atual */}
                <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
                  <h2 className="text-xs font-black tracking-widest text-slate-400 uppercase border-b border-slate-100 pb-3">
                    1. Etapas e Cronograma de Implantação
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div>
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Conclusão Homologação</label>
                      <input 
                        type="date"
                        value={glData.homologationDate}
                        onChange={(e) => setGlData({ ...glData, homologationDate: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Data do Go-Live</label>
                      <input 
                        type="date"
                        value={glData.goLiveDate}
                        onChange={(e) => setGlData({ ...glData, goLiveDate: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Etapa Atual Ativa</label>
                      <select
                        value={glData.activeStep}
                        onChange={(e) => setGlData({ ...glData, activeStep: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                      >
                        <option value="DESENVOLVIMENTO">DESENVOLVIMENTO</option>
                        <option value="HOMOLOGACAO">HOMOLOGAÇÃO QA</option>
                        <option value="GMUD">APROVAÇÃO GMUD</option>
                        <option value="GOLIVE">GO-LIVE IMPLANTAÇÃO</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-100">
                    {[
                      { key: 'desenv', label: 'Desenvolvimento' },
                      { key: 'homolog', label: 'Homologação' },
                      { key: 'gmud', label: 'Aprovação GMUD' },
                      { key: 'golive', label: 'Go-Live' }
                    ].map((step) => (
                      <div key={step.key} className="flex flex-col">
                        <label className="text-[8px] font-black text-slate-500 uppercase tracking-widest block mb-2">{step.label}</label>
                        <select
                          value={(glData.stepsStatus as any)[step.key]}
                          onChange={(e) => setGlData({
                            ...glData,
                            stepsStatus: { ...glData.stepsStatus, [step.key]: e.target.value }
                          })}
                          className="bg-slate-50 border border-slate-200 rounded-xl px-2 py-2 text-xs font-bold focus:outline-none focus:border-blue-500"
                        >
                          <option value="COMPLETED">✅ CONCLUÍDO</option>
                          <option value="IN_PROGRESS">🔄 EM CURSO</option>
                          <option value="PENDING">⏳ PENDENTE</option>
                        </select>
                      </div>
                    ))}
                  </div>
                </div>

                {/* B. Sustentação e Rollback */}
                <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
                  <h2 className="text-xs font-black tracking-widest text-slate-400 uppercase border-b border-slate-100 pb-3">
                    2. Período de Sustentação & Plano de Rollback
                  </h2>
                  <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Período de Hipercuidados (Ex: 15 dias)</label>
                    <input 
                      type="text"
                      value={glData.hypercarePeriod}
                      onChange={(e) => setGlData({ ...glData, hypercarePeriod: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Plano de Contingência (Rollback)</label>
                    <textarea 
                      rows={4}
                      value={glData.contingencyPlan}
                      onChange={(e) => setGlData({ ...glData, contingencyPlan: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                    />
                  </div>
                </div>

                {/* C. Plantão de Suporte */}
                <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                    <h2 className="text-xs font-black tracking-widest text-slate-400 uppercase">
                      3. Equipe de Plantão e Escalonamento
                    </h2>
                    <button 
                      onClick={addGlSupport}
                      className="flex items-center gap-1 text-[10px] font-black text-blue-600 hover:text-blue-800 uppercase tracking-widest"
                    >
                      <Plus className="w-3.5 h-3.5" /> Adicionar Contato
                    </button>
                  </div>
                  <div className="space-y-4">
                    {glData.supportTeam.map((member, idx) => (
                      <div key={idx} className="p-4 bg-slate-50 border border-slate-200/50 rounded-2xl space-y-3 relative">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <input 
                            type="text" 
                            placeholder="Nome Completo"
                            value={member.name}
                            onChange={(e) => {
                              const updated = [...glData.supportTeam];
                              updated[idx].name = e.target.value;
                              setGlData({ ...glData, supportTeam: updated });
                            }}
                            className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold"
                          />
                          <input 
                            type="text" 
                            placeholder="Papel no Plantão"
                            value={member.role}
                            onChange={(e) => {
                              const updated = [...glData.supportTeam];
                              updated[idx].role = e.target.value;
                              setGlData({ ...glData, supportTeam: updated });
                            }}
                            className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs"
                          />
                          <input 
                            type="text" 
                            placeholder="Contato (Telefone / Slack)"
                            value={member.contact}
                            onChange={(e) => {
                              const updated = [...glData.supportTeam];
                              updated[idx].contact = e.target.value;
                              setGlData({ ...glData, supportTeam: updated });
                            }}
                            className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs"
                          />
                        </div>
                        <button 
                          onClick={() => removeGlSupport(idx)}
                          className="absolute right-3 top-3 p-1 text-slate-400 hover:text-rose-600"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* FORM: CLOSURE TERM */}
            {reportType === 'closure-term' && (
              <div className="space-y-8">
                {/* A. Status Geral */}
                <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
                  <h2 className="text-xs font-black tracking-widest text-slate-400 uppercase border-b border-slate-100 pb-3">
                    1. Fechamento e Data de Referência
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Data de Encerramento</label>
                      <input 
                        type="date"
                        value={ctData.closureDate}
                        onChange={(e) => setCtData({ ...ctData, closureDate: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Status de Homologação Executiva</label>
                      <select
                        value={ctData.status}
                        onChange={(e) => setCtData({ ...ctData, status: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                      >
                        <option value="APROVADO_SEM_RESSALVAS">APROVADO SEM RESSALVAS</option>
                        <option value="APROVADO_COM_RESSALVAS">APROVADO COM RESSALVAS OPERACIONAIS</option>
                        <option value="REJEITADO">DOCUMENTO REJEITADO / REPLANEJAMENTO</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* B. Objetivos e Entregáveis */}
                <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                    <h2 className="text-xs font-black tracking-widest text-slate-400 uppercase">
                      2. Validação de Objetivos do Projeto
                    </h2>
                    <button 
                      onClick={addCtObjective}
                      className="flex items-center gap-1 text-[10px] font-black text-blue-600 hover:text-blue-800 uppercase tracking-widest"
                    >
                      <Plus className="w-3.5 h-3.5" /> Adicionar Objetivo
                    </button>
                  </div>
                  <div className="space-y-3">
                    {ctData.objectives.map((obj, idx) => (
                      <div key={idx} className="flex gap-3 items-center">
                        <input 
                          type="text" 
                          value={obj.text}
                          placeholder={`Objetivo #${idx + 1}`}
                          onChange={(e) => {
                            const updated = [...ctData.objectives];
                            updated[idx].text = e.target.value;
                            setCtData({ ...ctData, objectives: updated });
                          }}
                          className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                        />
                        <select
                          value={obj.status}
                          onChange={(e) => {
                            const updated = [...ctData.objectives];
                            updated[idx].status = e.target.value;
                            setCtData({ ...ctData, objectives: updated });
                          }}
                          className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-700"
                        >
                          <option value="ALCANCADO">ALCANÇADO</option>
                          <option value="PARCIAL">PARCIAL</option>
                          <option value="NAO_ALCANCADO">NÃO ALCANÇADO</option>
                        </select>
                        <button 
                          onClick={() => removeCtObjective(idx)}
                          className="p-2.5 text-slate-400 hover:text-rose-600 rounded-xl hover:bg-slate-50 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* C. Lições Aprendidas */}
                <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                    <h2 className="text-xs font-black tracking-widest text-slate-400 uppercase">
                      3. Lições Aprendidas Mapeadas
                    </h2>
                    <button 
                      onClick={addCtLesson}
                      className="flex items-center gap-1 text-[10px] font-black text-blue-600 hover:text-blue-800 uppercase tracking-widest"
                    >
                      <Plus className="w-3.5 h-3.5" /> Adicionar Lição
                    </button>
                  </div>
                  <div className="space-y-3">
                    {ctData.lessonsLearned.map((lesson, idx) => (
                      <div key={idx} className="flex gap-3">
                        <input 
                          type="text" 
                          value={lesson.text}
                          placeholder={`Lição #${idx + 1}`}
                          onChange={(e) => {
                            const updated = [...ctData.lessonsLearned];
                            updated[idx].text = e.target.value;
                            setCtData({ ...ctData, lessonsLearned: updated });
                          }}
                          className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                        />
                        <button 
                          onClick={() => removeCtLesson(idx)}
                          className="p-2.5 text-slate-400 hover:text-rose-600 rounded-xl hover:bg-slate-50 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* D. Pendências Residuais */}
                <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                    <h2 className="text-xs font-black tracking-widest text-slate-400 uppercase">
                      4. Ações e Pendências Residuais
                    </h2>
                    <button 
                      onClick={addCtPending}
                      className="flex items-center gap-1 text-[10px] font-black text-blue-600 hover:text-blue-800 uppercase tracking-widest"
                    >
                      <Plus className="w-3.5 h-3.5" /> Adicionar Pendência
                    </button>
                  </div>
                  <div className="space-y-3">
                    {ctData.pendingIssues.map((item, idx) => (
                      <div key={idx} className="flex gap-3 items-center">
                        <input 
                          type="text" 
                          value={item.text}
                          placeholder="Ação Residual"
                          onChange={(e) => {
                            const updated = [...ctData.pendingIssues];
                            updated[idx].text = e.target.value;
                            setCtData({ ...ctData, pendingIssues: updated });
                          }}
                          className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                        />
                        <input 
                          type="text" 
                          value={item.owner}
                          placeholder="Responsável"
                          onChange={(e) => {
                            const updated = [...ctData.pendingIssues];
                            updated[idx].owner = e.target.value;
                            setCtData({ ...ctData, pendingIssues: updated });
                          }}
                          className="w-32 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800"
                        />
                        <input 
                          type="text" 
                          value={item.deadline}
                          placeholder="Prazo"
                          onChange={(e) => {
                            const updated = [...ctData.pendingIssues];
                            updated[idx].deadline = e.target.value;
                            setCtData({ ...ctData, pendingIssues: updated });
                          }}
                          className="w-28 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800"
                        />
                        <button 
                          onClick={() => removeCtPending(idx)}
                          className="p-2.5 text-slate-400 hover:text-rose-600 rounded-xl hover:bg-slate-50 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* E. Quadro de Aprovadores */}
                <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                    <h2 className="text-xs font-black tracking-widest text-slate-400 uppercase">
                      5. Aprovadores Governança (Assinaturas)
                    </h2>
                    <button 
                      onClick={addCtApprover}
                      className="flex items-center gap-1 text-[10px] font-black text-blue-600 hover:text-blue-800 uppercase tracking-widest"
                    >
                      <Plus className="w-3.5 h-3.5" /> Adicionar Aprovador
                    </button>
                  </div>
                  <div className="space-y-4">
                    {ctData.approvers.map((app, idx) => (
                      <div key={idx} className="p-4 bg-slate-50 border border-slate-200/50 rounded-2xl space-y-3 relative">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <input 
                            type="text" 
                            placeholder="Nome Completo"
                            value={app.name}
                            onChange={(e) => {
                              const updated = [...ctData.approvers];
                              updated[idx].name = e.target.value;
                              setCtData({ ...ctData, approvers: updated });
                            }}
                            className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold"
                          />
                          <input 
                            type="text" 
                            placeholder="Cargo / Entidade"
                            value={app.role}
                            onChange={(e) => {
                              const updated = [...ctData.approvers];
                              updated[idx].role = e.target.value;
                              setCtData({ ...ctData, approvers: updated });
                            }}
                            className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs"
                          />
                          <select
                            value={app.status}
                            onChange={(e) => {
                              const updated = [...ctData.approvers];
                              updated[idx].status = e.target.value;
                              setCtData({ ...ctData, approvers: updated });
                            }}
                            className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-700"
                          >
                            <option value="PENDING">⏳ PENDENTE</option>
                            <option value="APROVADO">✔️ APROVADO</option>
                            <option value="REJEITADO">❌ REJEITADO</option>
                          </select>
                        </div>
                        <button 
                          onClick={() => removeCtApprover(idx)}
                          className="absolute right-3 top-3 p-1 text-slate-400 hover:text-rose-600"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* FORM: HOMOLOGATION ACCEPTANCE */}
            {reportType === 'homologation-acceptance' && (
              <div className="space-y-8">
                {/* A. Dados Básicos QA */}
                <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
                  <h2 className="text-xs font-black tracking-widest text-slate-400 uppercase border-b border-slate-100 pb-3">
                    1. Dados do Parecer Técnico de Homologação
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div>
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Data Homologação</label>
                      <input 
                        type="date"
                        value={haData.homologationDate}
                        onChange={(e) => setHaData({ ...haData, homologationDate: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Versão Homologada (Tag)</label>
                      <input 
                        type="text"
                        value={haData.version}
                        placeholder="Ex: v1.5.0"
                        onChange={(e) => setHaData({ ...haData, version: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Aptidão Técnica da Versão</label>
                      <select
                        value={haData.aptitudeStatus}
                        onChange={(e) => setHaData({ ...haData, aptitudeStatus: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                      >
                        <option value="APTO">APTO PARA DEPLOY</option>
                        <option value="APTO_COM_RESSALVAS">APTO COM RESSALVAS LEVES</option>
                        <option value="INAPTO">INAPTO / BLOQUEADO EM STAGING</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Testadores / QA Team</label>
                    <input 
                      type="text"
                      value={haData.testers}
                      onChange={(e) => setHaData({ ...haData, testers: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800"
                    />
                  </div>
                </div>

                {/* B. Métricas de Teste */}
                <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
                  <h2 className="text-xs font-black tracking-widest text-slate-400 uppercase border-b border-slate-100 pb-3">
                    2. Métricas de Cobertura de Testes
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div>
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Total Casos Planejados</label>
                      <input 
                        type="number"
                        value={haData.totalTestCases}
                        onChange={(e) => {
                          const val = parseInt(e.target.value) || 0;
                          setHaData({ ...haData, totalTestCases: val, passedCases: Math.min(val, haData.passedCases) });
                        }}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Casos com Sucesso (Passed)</label>
                      <input 
                        type="number"
                        value={haData.passedCases}
                        onChange={(e) => {
                          const val = Math.min(haData.totalTestCases, parseInt(e.target.value) || 0);
                          setHaData({ ...haData, passedCases: val, failedCases: haData.totalTestCases - val });
                        }}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Casos com Falha (Failed)</label>
                      <input 
                        type="number"
                        value={haData.failedCases}
                        disabled
                        className="w-full bg-slate-100 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-500"
                      />
                    </div>
                  </div>
                </div>

                {/* C. Bugs Identificados e Pendentes */}
                <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
                  <h2 className="text-xs font-black tracking-widest text-slate-400 uppercase border-b border-slate-100 pb-3">
                    3. Bugs Identificados por Severidade
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div>
                      <label className="text-[10px] font-black text-rose-600 uppercase tracking-widest block mb-2">🔥 Crítico (Bloqueante)</label>
                      <input 
                        type="number"
                        value={haData.bugCritical}
                        onChange={(e) => setHaData({ ...haData, bugCritical: Math.max(0, parseInt(e.target.value) || 0) })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-black text-amber-600 uppercase tracking-widest block mb-2">⚠️ Grave (Paliativo)</label>
                      <input 
                        type="number"
                        value={haData.bugGrave}
                        onChange={(e) => setHaData({ ...haData, bugGrave: Math.max(0, parseInt(e.target.value) || 0) })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest block mb-2">💬 Leve (Cosmético)</label>
                      <input 
                        type="number"
                        value={haData.bugLeve}
                        onChange={(e) => setHaData({ ...haData, bugLeve: Math.max(0, parseInt(e.target.value) || 0) })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800"
                      />
                    </div>
                  </div>
                </div>

                {/* D. Declaração Formal */}
                <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
                  <h2 className="text-xs font-black tracking-widest text-slate-400 uppercase border-b border-slate-100 pb-3">
                    4. Parecer Geral Escrito
                  </h2>
                  <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Texto da Declaração Formal de Homologação</label>
                    <textarea 
                      rows={4}
                      value={haData.qaDeclaration}
                      onChange={(e) => setHaData({ ...haData, qaDeclaration: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* FORM: CHANGE LOG */}
            {reportType === 'change-log' && (
              <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h2 className="text-xs font-black tracking-widest text-slate-400 uppercase">
                    1. Histórico de Alterações (Change Log)
                  </h2>
                  <button 
                    onClick={addClHistory}
                    className="flex items-center gap-1 text-[10px] font-black text-blue-600 hover:text-blue-800 uppercase tracking-widest"
                  >
                    <Plus className="w-3.5 h-3.5" /> Adicionar Versão
                  </button>
                </div>
                <div className="space-y-6">
                  {clData.history.map((item, idx) => (
                    <div key={idx} className="p-4 bg-slate-50 border border-slate-200/60 rounded-2xl space-y-3 relative">
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        <input 
                          type="text" 
                          placeholder="Versão (Ex: v1.4.0)"
                          value={item.version}
                          onChange={(e) => {
                            const updated = [...clData.history];
                            updated[idx].version = e.target.value;
                            setClData({ ...clData, history: updated });
                          }}
                          className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800"
                        />
                        <input 
                          type="text" 
                          placeholder="Data Aplicação"
                          value={item.date}
                          onChange={(e) => {
                            const updated = [...clData.history];
                            updated[idx].date = e.target.value;
                            setClData({ ...clData, history: updated });
                          }}
                          className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800"
                        />
                        <input 
                          type="text" 
                          placeholder="Autor"
                          value={item.author}
                          onChange={(e) => {
                            const updated = [...clData.history];
                            updated[idx].author = e.target.value;
                            setClData({ ...clData, history: updated });
                          }}
                          className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800"
                        />
                        <select
                          value={item.impact}
                          onChange={(e) => {
                            const updated = [...clData.history];
                            updated[idx].impact = e.target.value;
                            setClData({ ...clData, history: updated });
                          }}
                          className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-700"
                        >
                          <option value="NENHUM">NENHUM IMPACTO</option>
                          <option value="BAIXO">BAIXO IMPACTO</option>
                          <option value="MÉDIO">MÉDIO IMPACTO</option>
                          <option value="ALTO">ALTO IMPACTO</option>
                        </select>
                      </div>
                      <input 
                        type="text" 
                        placeholder="Descrição da Alteração Realizada"
                        value={item.description}
                        onChange={(e) => {
                          const updated = [...clData.history];
                          updated[idx].description = e.target.value;
                          setClData({ ...clData, history: updated });
                        }}
                        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800"
                      />
                      <div className="flex items-center gap-2">
                        <input 
                          type="checkbox" 
                          checked={item.approved}
                          id={`approved-${idx}`}
                          onChange={(e) => {
                            const updated = [...clData.history];
                            updated[idx].approved = e.target.checked;
                            setClData({ ...clData, history: updated });
                          }}
                          className="rounded text-blue-600 focus:ring-blue-500/20"
                        />
                        <label htmlFor={`approved-${idx}`} className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                          Aprovado pela Governança PMO
                        </label>
                      </div>
                      <button 
                        onClick={() => removeClHistory(idx)}
                        className="absolute right-3 top-3 p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-white transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* FORM: CHANGE REQUEST */}
            {reportType === 'change-request' && (
              <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
                <h2 className="text-xs font-black tracking-widest text-slate-400 uppercase border-b border-slate-100 pb-3">
                  1. Detalhes da Solicitação de Mudança
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Nº da Change (CR)</label>
                    <input 
                      type="text" 
                      value={crData.changeNumber}
                      onChange={(e) => setCrData({ ...crData, changeNumber: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Tipo de Mudança</label>
                    <select 
                      value={crData.changeType}
                      onChange={(e) => setCrData({ ...crData, changeType: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                    >
                      <option value="ESCOPO">MUDANÇA DE ESCOPO</option>
                      <option value="PRAZO">MUDANÇA DE PRAZO</option>
                      <option value="FINANCEIRO">MUDANÇA DE CUSTO / VALOR</option>
                      <option value="RECURSOS">MUDANÇA DE RECURSO / TIME</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Descrição Detalhada do Escopo Novo</label>
                  <textarea 
                    rows={4}
                    value={crData.description}
                    onChange={(e) => setCrData({ ...crData, description: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Justificativa da Solicitação</label>
                  <textarea 
                    rows={4}
                    value={crData.justification}
                    onChange={(e) => setCrData({ ...crData, justification: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                  />
                </div>
              </div>
            )}

            {/* FORM: KICKOFF MEETING */}
            {reportType === 'kickoff-meeting' && (
              <div className="space-y-8">
                {/* A. Objetivo & Benefícios */}
                <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
                  <h2 className="text-xs font-black tracking-widest text-slate-400 uppercase border-b border-slate-100 pb-3">
                    1. Objetivo Principal & Benefícios
                  </h2>
                  <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Objetivo Geral do Projeto</label>
                    <textarea 
                      rows={3}
                      value={koData.objective}
                      onChange={(e) => setKoData({ ...koData, objective: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Benefícios Esperados</label>
                    <textarea 
                      rows={3}
                      value={koData.benefits}
                      onChange={(e) => setKoData({ ...koData, benefits: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                    />
                  </div>
                </div>

                {/* B. Escopos (Inclusões e Exclusões) */}
                <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                    <h2 className="text-xs font-black tracking-widest text-slate-400 uppercase">
                      2. Definição de Escopo (Inclusões)
                    </h2>
                    <button 
                      onClick={addKoInclusion}
                      className="flex items-center gap-1 text-[10px] font-black text-blue-600 hover:text-blue-800 uppercase tracking-widest"
                    >
                      <Plus className="w-3.5 h-3.5" /> Adicionar Inclusão
                    </button>
                  </div>
                  <div className="space-y-3">
                    {koData.inclusions.map((inc, i) => (
                      <div key={i} className="flex gap-3">
                        <input 
                          type="text" 
                          value={inc.text}
                          placeholder={`Inclusão #${i + 1}`}
                          onChange={(e) => {
                            const newInc = [...koData.inclusions];
                            newInc[i].text = e.target.value;
                            setKoData({ ...koData, inclusions: newInc });
                          }}
                          className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                        />
                        <button 
                          onClick={() => removeKoInclusion(i)}
                          className="p-2.5 text-slate-400 hover:text-rose-600 rounded-xl hover:bg-slate-50 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center border-b border-slate-100 pt-4 pb-3">
                    <h2 className="text-xs font-black tracking-widest text-slate-400 uppercase">
                      Exclusões de Escopo (Não Escopo)
                    </h2>
                    <button 
                      onClick={addKoExclusion}
                      className="flex items-center gap-1 text-[10px] font-black text-blue-600 hover:text-blue-800 uppercase tracking-widest"
                    >
                      <Plus className="w-3.5 h-3.5" /> Adicionar Exclusão
                    </button>
                  </div>
                  <div className="space-y-3">
                    {koData.exclusions.map((exc, i) => (
                      <div key={i} className="flex gap-3">
                        <input 
                          type="text" 
                          value={exc.text}
                          placeholder={`Exclusão #${i + 1}`}
                          onChange={(e) => {
                            const newExc = [...koData.exclusions];
                            newExc[i].text = e.target.value;
                            setKoData({ ...koData, exclusions: newExc });
                          }}
                          className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                        />
                        <button 
                          onClick={() => removeKoExclusion(i)}
                          className="p-2.5 text-slate-400 hover:text-rose-600 rounded-xl hover:bg-slate-50 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* C. Governança e RACI */}
                <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                    <h2 className="text-xs font-black tracking-widest text-slate-400 uppercase">
                      3. Estrutura de Governança (RACI)
                    </h2>
                    <button 
                      onClick={addKoGovernance}
                      className="flex items-center gap-1 text-[10px] font-black text-blue-600 hover:text-blue-800 uppercase tracking-widest"
                    >
                      <Plus className="w-3.5 h-3.5" /> Adicionar Integrante
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    {koData.governance.map((member, i) => (
                      <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-200/50 space-y-3 relative group">
                        <div className="grid grid-cols-2 gap-3">
                          <input 
                            type="text" 
                            placeholder="Papel (Ex: Sponsor)" 
                            value={member.role}
                            onChange={(e) => {
                              const newGov = [...koData.governance];
                              newGov[i].role = e.target.value;
                              setKoData({ ...koData, governance: newGov });
                            }}
                            className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800"
                          />
                          <input 
                            type="text" 
                            placeholder="Nome Completo" 
                            value={member.name}
                            onChange={(e) => {
                              const newGov = [...koData.governance];
                              newGov[i].name = e.target.value;
                              setKoData({ ...koData, governance: newGov });
                            }}
                            className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800"
                          />
                        </div>
                        <input 
                          type="text" 
                          placeholder="Responsabilidade Geral" 
                          value={member.responsibility}
                          onChange={(e) => {
                            const newGov = [...koData.governance];
                            newGov[i].responsibility = e.target.value;
                            setKoData({ ...koData, governance: newGov });
                          }}
                          className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800"
                        />
                        <button 
                          onClick={() => removeKoGovernance(i)}
                          className="absolute right-3 top-3 p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-white transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* D. Marcos de Cronograma */}
                <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                    <h2 className="text-xs font-black tracking-widest text-slate-400 uppercase">
                      4. Macro Cronograma (Milestones)
                    </h2>
                    <button 
                      onClick={addKoMilestone}
                      className="flex items-center gap-1 text-[10px] font-black text-blue-600 hover:text-blue-800 uppercase tracking-widest"
                    >
                      <Plus className="w-3.5 h-3.5" /> Adicionar Marco
                    </button>
                  </div>
                  
                  <div className="space-y-3">
                    {koData.milestones.map((ms, i) => (
                      <div key={i} className="grid grid-cols-12 gap-3 items-center">
                        <input 
                          type="text" 
                          placeholder="Marco / Entregável"
                          value={ms.event}
                          onChange={(e) => {
                            const newMs = [...koData.milestones];
                            newMs[i].event = e.target.value;
                            setKoData({ ...koData, milestones: newMs });
                          }}
                          className="col-span-5 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800"
                        />
                        <input 
                          type="text" 
                          placeholder="Previsto"
                          value={ms.date}
                          onChange={(e) => {
                            const newMs = [...koData.milestones];
                            newMs[i].date = e.target.value;
                            setKoData({ ...koData, milestones: newMs });
                          }}
                          className="col-span-4 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800"
                        />
                        <input 
                          type="number" 
                          placeholder="Peso %"
                          value={ms.weight || ''}
                          onChange={(e) => {
                            const newMs = [...koData.milestones];
                            newMs[i].weight = parseInt(e.target.value) || 0;
                            setKoData({ ...koData, milestones: newMs });
                          }}
                          className="col-span-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800"
                        />
                        <button 
                          onClick={() => removeKoMilestone(i)}
                          className="col-span-1 p-2 text-slate-400 hover:text-rose-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* E. Riscos Preliminares */}
                <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                    <h2 className="text-xs font-black tracking-widest text-slate-400 uppercase">
                      5. Riscos Preliminares
                    </h2>
                    <button 
                      onClick={addKoRisk}
                      className="flex items-center gap-1 text-[10px] font-black text-blue-600 hover:text-blue-800 uppercase tracking-widest"
                    >
                      <Plus className="w-3.5 h-3.5" /> Adicionar Risco
                    </button>
                  </div>

                  <div className="space-y-4">
                    {koData.risks.map((risk, i) => (
                      <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-200/50 space-y-3 relative">
                        <div className="grid grid-cols-3 gap-2">
                          <input 
                            type="text" 
                            placeholder="Categoria"
                            value={risk.category}
                            onChange={(e) => {
                              const newRisks = [...koData.risks];
                              newRisks[i].category = e.target.value;
                              setKoData({ ...koData, risks: newRisks });
                            }}
                            className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800"
                          />
                          <select 
                            value={risk.impact}
                            onChange={(e) => {
                              const newRisks = [...koData.risks];
                              newRisks[i].impact = e.target.value;
                              setKoData({ ...koData, risks: newRisks });
                            }}
                            className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800"
                          >
                            <option value="BAIXO">BAIXO</option>
                            <option value="MÉDIO">MÉDIO</option>
                            <option value="ALTO">ALTO</option>
                          </select>
                          <select 
                            value={risk.probability}
                            onChange={(e) => {
                              const newRisks = [...koData.risks];
                              newRisks[i].probability = e.target.value;
                              setKoData({ ...koData, risks: newRisks });
                            }}
                            className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800"
                          >
                            <option value="BAIXA">BAIXA</option>
                            <option value="MÉDIA">MÉDIA</option>
                            <option value="ALTA">ALTA</option>
                          </select>
                        </div>
                        <input 
                          type="text" 
                          placeholder="Descrição do Risco"
                          value={risk.risk}
                          onChange={(e) => {
                            const newRisks = [...koData.risks];
                            newRisks[i].risk = e.target.value;
                            setKoData({ ...koData, risks: newRisks });
                          }}
                          className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800"
                        />
                        <input 
                          type="text" 
                          placeholder="Plano de Mitigação Inicial"
                          value={risk.mitigation}
                          onChange={(e) => {
                            const newRisks = [...koData.risks];
                            newRisks[i].mitigation = e.target.value;
                            setKoData({ ...koData, risks: newRisks });
                          }}
                          className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800"
                        />
                        <button 
                          onClick={() => removeKoRisk(i)}
                          className="absolute right-3 top-3 p-1 text-slate-400 hover:text-rose-600"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* FORM: GENÉRICO */}
            {reportType !== 'change-request' && 
             reportType !== 'kickoff-meeting' && 
             reportType !== 'status-report' && 
             reportType !== 'go-live-announcement' && 
             reportType !== 'closure-term' && 
             reportType !== 'homologation-acceptance' && 
             reportType !== 'change-log' && (
              <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
                <h2 className="text-xs font-black tracking-widest text-slate-400 uppercase border-b border-slate-100 pb-3">
                  1. Dados do Documento Ad-Hoc
                </h2>
                <div>
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Título do Documento</label>
                  <input 
                    type="text" 
                    value={genericData.title}
                    onChange={(e) => setGenericData({ ...genericData, title: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Descrição / Conteúdo Principal</label>
                  <textarea 
                    rows={6}
                    value={genericData.content}
                    onChange={(e) => setGenericData({ ...genericData, content: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Coluna 2: Live Preview (Folha Timbrada Premium & Compliance) */}
          {showPreview && (
            <div className="lg:col-span-6 flex flex-col gap-6 sticky top-24">
              <div className="bg-[#0f172a] rounded-[32px] border border-slate-800 shadow-2xl flex flex-col overflow-hidden min-h-[700px] max-h-[85vh]">
                
                {/* Abas Superiores do Preview */}
                <div className="p-5 border-b border-slate-800 flex items-center justify-between no-print">
                  <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" />
                    <h2 className="text-[10px] font-black text-white uppercase tracking-widest">Live Preview Timbrado</h2>
                  </div>
                  <div className="flex gap-2 bg-slate-900 border border-slate-800 p-1 rounded-xl">
                    <button 
                      onClick={() => setPreviewTab('DOCUMENTO')}
                      className={`px-3 py-1.5 text-[9px] font-black uppercase tracking-widest rounded-lg transition-all ${
                        previewTab === 'DOCUMENTO' 
                          ? 'bg-blue-600 text-white shadow-md' 
                          : 'text-slate-500 hover:text-white'
                      }`}
                    >
                      Documento
                    </button>
                    <button 
                      onClick={() => setPreviewTab('PREVIEW_FINAL')}
                      className={`px-3 py-1.5 text-[9px] font-black uppercase tracking-widest rounded-lg transition-all ${
                        previewTab === 'PREVIEW_FINAL' 
                          ? 'bg-blue-600 text-white shadow-md' 
                          : 'text-slate-500 hover:text-white'
                      }`}
                    >
                      H.AI Compliance
                    </button>
                  </div>
                </div>

                {/* Conteúdo Dinâmico do Preview */}
                <div className="flex-1 overflow-y-auto p-8 bg-slate-900/40">
                  {previewTab === 'DOCUMENTO' ? (
                    
                    /* A FOLHA TIMBRADA VETORIAL DA NEOHYPE */
                    <div className="bg-white text-slate-800 rounded-2xl shadow-lg border border-slate-200 p-10 max-w-[800px] mx-auto min-h-[842px] font-sans flex flex-col justify-between select-text text-left">
                      <div>
                        {/* Header Oficial Timbrado */}
                        <div className="flex justify-between items-center border-b-2 border-blue-600 pb-4 mb-8">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center font-bold text-white text-sm">
                              NEO
                            </div>
                            <div>
                              <h3 className="font-extrabold text-lg text-slate-900 tracking-tight leading-none">NEOHYPE CORPORATE</h3>
                              <p className="text-[9px] font-bold text-slate-400 tracking-widest uppercase mt-0.5">PMO & IA GOVERNANÇA</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-[10px] font-bold text-slate-500">DOCUMENTO OFICIAL TIMBRADO</p>
                            <p className="text-[8px] font-bold text-blue-500 uppercase tracking-widest mt-0.5">CONFIDENCIAL</p>
                          </div>
                        </div>

                        {/* ==========================================
                            RENDERIZADORES DOS DOCUMENTOS NO PREVIEW
                           ========================================== */}

                        {/* 1. STATUS REPORT */}
                        {reportType === 'status-report' && (
                          <div className="space-y-6">
                            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex flex-col gap-1">
                              <span className="text-[9px] font-black text-blue-600 tracking-widest uppercase">STATUS REPORT EXECUTIVO</span>
                              <h2 className="text-xl font-extrabold text-slate-900">{srData.projectName}</h2>
                            </div>

                            {/* Semáforos RAG em Badges Brilhantes (Glassmorphism) */}
                            <div className="grid grid-cols-5 gap-2">
                              {[
                                { name: 'SAÚDE GERAL', value: srData.ragGeneral },
                                { name: 'ESCOPO', value: srData.ragScope },
                                { name: 'PRAZO', value: srData.ragSchedule },
                                { name: 'CUSTO', value: srData.ragCost },
                                { name: 'PESSOAS', value: srData.ragPeople }
                              ].map((rag) => (
                                <div key={rag.name} className={`rounded-xl p-3 border text-center flex flex-col justify-center items-center ${
                                  rag.value === 'GREEN' 
                                    ? 'bg-emerald-50/50 border-emerald-100 text-emerald-800' 
                                    : rag.value === 'YELLOW' 
                                    ? 'bg-amber-50/50 border-amber-100 text-amber-800' 
                                    : 'bg-rose-50/50 border-rose-100 text-rose-800'
                                }`}>
                                  <span className="text-[7px] font-black tracking-tighter uppercase mb-1">{rag.name}</span>
                                  <div className="flex items-center gap-1">
                                    <span className="text-xs">{rag.value === 'GREEN' ? '🟢' : rag.value === 'YELLOW' ? '🟡' : '🔴'}</span>
                                    <span className="text-[9px] font-extrabold">{rag.value}</span>
                                  </div>
                                </div>
                              ))}
                            </div>

                            {/* Avanço Físico e Gráfico da Curva S Vetorial */}
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center bg-slate-50 p-4 rounded-xl border border-slate-100">
                              <div className="md:col-span-4 space-y-4">
                                <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-widest text-left">Avanço Físico</h4>
                                <div className="space-y-2 text-left">
                                  <div>
                                    <span className="text-[10px] text-slate-500 font-bold block">Planejado</span>
                                    <span className="text-2xl font-black text-blue-600">{srData.physicalPlanned}%</span>
                                  </div>
                                  <div>
                                    <span className="text-[10px] text-slate-500 font-bold block">Realizado</span>
                                    <span className={`text-2xl font-black ${srData.physicalActual >= srData.physicalPlanned ? 'text-emerald-600' : 'text-rose-600'}`}>
                                      {srData.physicalActual}%
                                    </span>
                                  </div>
                                </div>
                              </div>
                              <div className="md:col-span-8 flex justify-center">
                                {/* CURVA S VETORIAL EM SVG PURO REATIVO */}
                                <div className="w-full max-w-[280px]">
                                  <svg viewBox="0 0 300 150" className="w-full h-auto overflow-visible">
                                    {/* Linhas de Grade de Fundo */}
                                    <line x1="30" y1="10" x2="290" y2="10" stroke="#f1f5f9" strokeWidth="1" />
                                    <line x1="30" y1="70" x2="290" y2="70" stroke="#f1f5f9" strokeWidth="1" />
                                    <line x1="30" y1="130" x2="290" y2="130" stroke="#e2e8f0" strokeWidth="1.5" />
                                    <line x1="30" y1="10" x2="30" y2="130" stroke="#e2e8f0" strokeWidth="1.5" />
                                    
                                    {/* Eixos Textos */}
                                    <text x="15" y="15" className="text-[8px] font-bold fill-slate-400">100%</text>
                                    <text x="15" y="75" className="text-[8px] font-bold fill-slate-400">50%</text>
                                    <text x="15" y="133" className="text-[8px] font-bold fill-slate-400">0%</text>
                                    <text x="30" y="143" className="text-[8px] font-bold fill-slate-400">Início</text>
                                    <text x="275" y="143" className="text-[8px] font-bold fill-slate-400">Fim</text>
                                    
                                    {/* Curva S Planejada (Suave Sigmoide) */}
                                    {/* Traçado fixo da Curva S executiva planejada de 0 a 100 */}
                                    <path 
                                      d="M 30,130 C 110,130 180,10 290,10" 
                                      fill="none" 
                                      stroke="#3b82f6" 
                                      strokeWidth="2.5" 
                                      strokeDasharray="4"
                                    />
                                    
                                    {/* Ponto Planejado Atual */}
                                    {(() => {
                                      const pPlanned = srData.physicalPlanned;
                                      const xPlanned = 30 + (pPlanned / 100) * 260;
                                      // Sigmoide simples aproximada para achar o Y planejado
                                      const t = (pPlanned - 50) / 15;
                                      const sigy = 1 / (1 + Math.exp(-t));
                                      const yPlanned = 130 - sigy * 120;
                                      
                                      return (
                                        <>
                                          <circle cx={xPlanned} cy={yPlanned} r="4" className="fill-blue-600 shadow" />
                                          <line x1={xPlanned} y1="10" x2={xPlanned} y2="130" stroke="#3b82f6" strokeWidth="0.5" strokeDasharray="2" />
                                        </>
                                      );
                                    })()}

                                    {/* Curva S Realizada (Interativa e Reativa) */}
                                    {(() => {
                                      const pPlanned = srData.physicalPlanned;
                                      const pActual = srData.physicalActual;
                                      const xReal = 30 + (pPlanned / 100) * 260;
                                      const yReal = 130 - (pActual / 100) * 120;
                                      const isBehind = pActual < pPlanned;
                                      
                                      return (
                                        <>
                                          {/* Curva de avanço real quadrática simples */}
                                          <path 
                                            d={`M 30,130 Q ${(30 + xReal)/2},130 ${xReal},${yReal}`} 
                                            fill="none" 
                                            stroke={isBehind ? '#f43f5e' : '#10b981'} 
                                            strokeWidth="3" 
                                          />
                                          {/* Marcador Real */}
                                          <circle cx={xReal} cy={yReal} r="5" fill={isBehind ? '#f43f5e' : '#10b981'} />
                                          <circle cx={xReal} cy={yReal} r="8" fill="none" stroke={isBehind ? '#f43f5e' : '#10b981'} strokeWidth="1.5" className="animate-ping" style={{ transformOrigin: `${xReal}px ${yReal}px` }} />
                                        </>
                                      );
                                    })()}
                                  </svg>
                                  <div className="flex justify-between items-center text-[8px] font-black text-slate-400 uppercase tracking-wide mt-1">
                                    <span className="text-blue-500">--- Planejado</span>
                                    <span className={srData.physicalActual >= srData.physicalPlanned ? 'text-emerald-500' : 'text-rose-500'}>
                                      — Real ({srData.physicalActual}%)
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Destaques e Impedimentos */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-2 text-left">
                                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-1">Destaques do Período</h4>
                                <ul className="space-y-1.5">
                                  {srData.highlights.map((h, i) => h.text && (
                                    <li key={i} className="text-xs text-slate-600 leading-relaxed flex items-start gap-1.5">
                                      <span className="text-emerald-500 font-extrabold mt-0.5">✓</span> {h.text}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <div className="space-y-2 text-left">
                                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-1">Impedimentos ativos</h4>
                                <ul className="space-y-1.5">
                                  {srData.impediments.map((imp, i) => imp.text && (
                                    <li key={i} className="text-xs text-slate-600 leading-relaxed flex items-start gap-1.5">
                                      <span className={`font-extrabold mt-0.5 ${imp.severity === 'HIGH' ? 'text-rose-500' : imp.severity === 'MEDIUM' ? 'text-amber-500' : 'text-slate-400'}`}>
                                        ⚠
                                      </span>
                                      <span>
                                        {imp.text} 
                                        <span className={`text-[8px] font-black px-1.5 py-0.5 rounded ml-1.5 ${
                                          imp.severity === 'HIGH' ? 'bg-rose-50 text-rose-600' : imp.severity === 'MEDIUM' ? 'bg-amber-50 text-amber-600' : 'bg-slate-50 text-slate-600'
                                        }`}>
                                          {imp.severity}
                                        </span>
                                      </span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>

                            {/* Próximos Passos */}
                            {srData.nextSteps.length > 0 && srData.nextSteps.some(n => n.text) && (
                              <div className="space-y-2 text-left pt-2">
                                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-1">Próximos Passos</h4>
                                <div className="grid grid-cols-1 gap-2">
                                  {srData.nextSteps.map((ns, i) => ns.text && (
                                    <div key={i} className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg border border-slate-100 text-xs">
                                      <span className="text-slate-700 font-medium">{ns.text}</span>
                                      {ns.deadline && <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tight">Prazo: {ns.deadline}</span>}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                        {/* 2. GO-LIVE ANNOUNCEMENT */}
                        {reportType === 'go-live-announcement' && (
                          <div className="space-y-6">
                            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex flex-col gap-1">
                              <span className="text-[9px] font-black text-blue-600 tracking-widest uppercase">COMUNICADO DE GO-LIVE</span>
                              <h2 className="text-xl font-extrabold text-slate-900">{glData.projectName}</h2>
                            </div>

                            {/* Timeline Horizontal em Setas Conectadas */}
                            <div className="space-y-2 text-left">
                              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Timeline de Implantação</h4>
                              
                              <div className="grid grid-cols-4 gap-1 pt-2">
                                {[
                                  { key: 'desenv', label: '1. Desenv. Concluído', activeVal: 'DESENVOLVIMENTO' },
                                  { key: 'homolog', label: '2. Homologado QA', activeVal: 'HOMOLOGACAO' },
                                  { key: 'gmud', label: '3. Aprovado GMUD', activeVal: 'GMUD' },
                                  { key: 'golive', label: '4. Go-Live Produção', activeVal: 'GOLIVE' }
                                ].map((step) => {
                                  const status = (glData.stepsStatus as any)[step.key];
                                  const isActive = glData.activeStep === step.activeVal;
                                  
                                  return (
                                    <div 
                                      key={step.key} 
                                      className={`p-2.5 rounded-lg border text-center flex flex-col justify-between items-center relative transition-all ${
                                        status === 'COMPLETED' 
                                          ? 'bg-emerald-500 border-emerald-600 text-white shadow-sm' 
                                          : isActive 
                                          ? 'bg-blue-600 border-blue-700 text-white ring-4 ring-blue-500/20 font-black animate-pulse'
                                          : 'bg-slate-50 border-slate-200 text-slate-400'
                                      }`}
                                    >
                                      <span className="text-[9px] font-bold uppercase leading-tight tracking-tighter">{step.label}</span>
                                      <span className="text-[8px] font-black uppercase mt-1">
                                        {status === 'COMPLETED' ? '✓ OK' : isActive ? '⏳ ATIVO' : 'PENDENTE'}
                                      </span>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 text-xs bg-slate-50 p-4 rounded-xl border border-slate-100 text-left">
                              <div><span className="font-bold text-slate-400 uppercase">Cliente:</span> <span className="font-extrabold text-slate-800">{glData.clientName}</span></div>
                              <div><span className="font-bold text-slate-400 uppercase">Autor:</span> <span className="font-extrabold text-slate-800">{glData.preparedBy}</span></div>
                              <div><span className="font-bold text-slate-400 uppercase">Homologação QA:</span> <span className="font-bold text-slate-800">{glData.homologationDate ? new Date(glData.homologationDate + 'T00:00:00').toLocaleDateString('pt-BR') : 'Não informada'}</span></div>
                              <div><span className="font-bold text-slate-400 uppercase">Data do Go-Live:</span> <span className="font-bold text-slate-800">{glData.goLiveDate ? new Date(glData.goLiveDate + 'T00:00:00').toLocaleDateString('pt-BR') : 'Não informada'}</span></div>
                            </div>

                            {/* Sustentação Hipercuidados */}
                            <div className="space-y-1 text-left">
                              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Período de Hipercuidados (Sustentação)</h4>
                              <p className="text-xs text-slate-700 font-extrabold bg-blue-50/50 p-3 rounded-lg border border-blue-100 flex items-center gap-2">
                                <span>⏱</span> {glData.hypercarePeriod || 'Não especificado'} de suporte dedicado pós-implantação.
                              </p>
                            </div>

                            {/* Plano de Contingência */}
                            <div className="space-y-2 text-left">
                              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Plano de Contingência e Reversão (Rollback)</h4>
                              <p className="text-xs text-slate-600 leading-relaxed bg-rose-50/40 p-4 rounded-xl border border-rose-100 italic">
                                "{glData.contingencyPlan || 'Nenhum plano de rollback cadastrado.'}"
                              </p>
                            </div>

                            {/* Equipe de Suporte de Plantão */}
                            {glData.supportTeam.length > 0 && glData.supportTeam.some(s => s.name) && (
                              <div className="pt-2 text-left">
                                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Escala de Plantão / Acionamento</h4>
                                <table className="w-full text-[10px] text-left border-collapse border border-slate-100 rounded-lg overflow-hidden">
                                  <thead>
                                    <tr className="bg-slate-50 border-b border-slate-100">
                                      <th className="p-2 font-bold text-slate-500">Nome do Integrante</th>
                                      <th className="p-2 font-bold text-slate-500">Função no Plantão</th>
                                      <th className="p-2 font-bold text-slate-500">Contato Direto</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {glData.supportTeam.map((gov, i) => gov.name && (
                                      <tr key={i} className="border-b border-slate-100">
                                        <td className="p-2 font-extrabold text-slate-800">{gov.name}</td>
                                        <td className="p-2 font-bold text-slate-700">{gov.role}</td>
                                        <td className="p-2 text-slate-500 font-mono">{gov.contact}</td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            )}
                          </div>
                        )}

                        {/* 3. CLOSURE TERM */}
                        {reportType === 'closure-term' && (
                          <div className="space-y-6">
                            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex flex-col gap-1">
                              <span className="text-[9px] font-black text-blue-600 tracking-widest uppercase">TERMO DE ENCERRAMENTO DE PROJETO</span>
                              <h2 className="text-xl font-extrabold text-slate-900">{ctData.projectName}</h2>
                            </div>

                            <div className="grid grid-cols-2 gap-4 text-xs bg-slate-50 p-4 rounded-xl border border-slate-100 text-left">
                              <div><span className="font-bold text-slate-400 uppercase">Cliente:</span> <span className="font-extrabold text-slate-800">{ctData.clientName}</span></div>
                              <div><span className="font-bold text-slate-400 uppercase">Gerente de Projeto:</span> <span className="font-extrabold text-slate-800">{ctData.gpName}</span></div>
                              <div><span className="font-bold text-slate-400 uppercase">Data Encerramento:</span> <span className="font-bold text-slate-800">{ctData.closureDate ? new Date(ctData.closureDate + 'T00:00:00').toLocaleDateString('pt-BR') : 'Não informada'}</span></div>
                              <div><span className="font-bold text-slate-400 uppercase">Status Homologação:</span> <span className="font-black text-blue-600 uppercase">{ctData.status.replace(/_/g, ' ')}</span></div>
                            </div>

                            {/* Objetivos */}
                            <div className="space-y-2 text-left">
                              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-1">Validação dos Objetivos Principais</h4>
                              <div className="space-y-2">
                                {ctData.objectives.map((obj, i) => obj.text && (
                                  <div key={i} className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg border border-slate-100 text-xs">
                                    <span className="text-slate-700 font-medium">{obj.text}</span>
                                    <span className={`text-[8px] font-black px-2 py-0.5 rounded uppercase tracking-wider ${
                                      obj.status === 'ALCANCADO' 
                                        ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' 
                                        : obj.status === 'PARCIAL' 
                                        ? 'bg-amber-50 text-amber-600 border border-amber-100' 
                                        : 'bg-rose-50 text-rose-600 border border-rose-100'
                                    }`}>
                                      {obj.status}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Lições Aprendidas */}
                            {ctData.lessonsLearned.length > 0 && ctData.lessonsLearned.some(l => l.text) && (
                              <div className="space-y-2 text-left">
                                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-1">Lições Aprendidas</h4>
                                <ul className="space-y-1.5 list-disc list-inside text-xs text-slate-600 italic">
                                  {ctData.lessonsLearned.map((lesson, i) => lesson.text && (
                                    <li key={i} className="leading-relaxed">"{lesson.text}"</li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {/* Pendências Residuais */}
                            {ctData.pendingIssues.length > 0 && ctData.pendingIssues.some(p => p.text) && (
                              <div className="pt-2 text-left">
                                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Entregas / Pendências Residuais</h4>
                                <table className="w-full text-[10px] text-left border-collapse border border-slate-100 rounded-lg overflow-hidden">
                                  <thead>
                                    <tr className="bg-slate-50 border-b border-slate-100">
                                      <th className="p-2 font-bold text-slate-500">Pendência Residual</th>
                                      <th className="p-2 font-bold text-slate-500">Responsável</th>
                                      <th className="p-2 font-bold text-slate-500">Prazo Saneamento</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {ctData.pendingIssues.map((p, i) => p.text && (
                                      <tr key={i} className="border-b border-slate-100">
                                        <td className="p-2 font-medium text-slate-800">{p.text}</td>
                                        <td className="p-2 font-bold text-slate-700">{p.owner || 'Sem responsável'}</td>
                                        <td className="p-2 text-slate-500">{p.deadline || 'Sem prazo'}</td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            )}

                            {/* Bloco de Assinaturas Corporativas */}
                            <div className="pt-6 border-t border-slate-100 mt-6 text-left">
                              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">Assinaturas e Aprovações Executivas</h4>
                              <div className="grid grid-cols-2 gap-8">
                                {ctData.approvers.map((app, i) => app.name && (
                                  <div key={i} className="flex flex-col items-center text-center">
                                    <div className="w-full border-b border-slate-300 border-dashed mb-2 h-8 flex items-end justify-center">
                                      {app.status === 'APROVADO' ? (
                                        <span className="text-[10px] font-mono text-emerald-600 font-extrabold uppercase tracking-widest">APROVADO ELETRONICAMENTE H.AI</span>
                                      ) : app.status === 'REJEITADO' ? (
                                        <span className="text-[10px] font-mono text-rose-600 font-extrabold uppercase tracking-widest">REJEITADO / REPROVADO</span>
                                      ) : (
                                        <span className="text-[10px] font-mono text-slate-300 italic">Assinatura Pendente</span>
                                      )}
                                    </div>
                                    <span className="text-xs font-black text-slate-800">{app.name}</span>
                                    <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">{app.role}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}

                        {/* 4. HOMOLOGATION ACCEPTANCE */}
                        {reportType === 'homologation-acceptance' && (
                          <div className="space-y-6">
                            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex flex-col gap-1">
                              <span className="text-[9px] font-black text-blue-600 tracking-widest uppercase">ACEITE DE HOMOLOGAÇÃO TÉCNICA</span>
                              <h2 className="text-xl font-extrabold text-slate-900">{haData.projectName}</h2>
                            </div>

                            <div className="grid grid-cols-2 gap-4 text-xs bg-slate-50 p-4 rounded-xl border border-slate-100 text-left">
                              <div><span className="font-bold text-slate-400 uppercase">Cliente:</span> <span className="font-extrabold text-slate-800">{haData.clientName}</span></div>
                              <div><span className="font-bold text-slate-400 uppercase">GP:</span> <span className="font-extrabold text-slate-800">{haData.gpName}</span></div>
                              <div><span className="font-bold text-slate-400 uppercase">Data Homologação:</span> <span className="font-bold text-slate-800">{haData.homologationDate ? new Date(haData.homologationDate + 'T00:00:00').toLocaleDateString('pt-BR') : 'Não informada'}</span></div>
                              <div><span className="font-bold text-slate-400 uppercase">Versão Release:</span> <span className="font-black text-blue-600 uppercase">{haData.version}</span></div>
                            </div>

                            {/* Selo de Aptidão Técnica */}
                            <div className={`p-4 rounded-xl border flex items-center justify-between shadow-sm ${
                              haData.aptitudeStatus === 'APTO' 
                                ? 'bg-emerald-50 border-emerald-200 text-emerald-900' 
                                : haData.aptitudeStatus === 'APTO_COM_RESSALVAS' 
                                ? 'bg-amber-50 border-amber-200 text-amber-900' 
                                : 'bg-rose-50 border-rose-200 text-rose-900'
                            }`}>
                              <div className="flex items-center gap-3 text-left">
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-white text-xs ${
                                  haData.aptitudeStatus === 'APTO' ? 'bg-emerald-500' : haData.aptitudeStatus === 'APTO_COM_RESSALVAS' ? 'bg-amber-500' : 'bg-rose-500'
                                }`}>
                                  QA
                                </div>
                                <div className="flex flex-col">
                                  <span className="text-[8px] font-black uppercase tracking-wider">STATUS DE DEPLOY</span>
                                  <span className="text-xs font-black">{haData.aptitudeStatus.replace(/_/g, ' ')}</span>
                                </div>
                              </div>
                              <span className="text-xl">{haData.aptitudeStatus === 'APTO' ? '🟢' : haData.aptitudeStatus === 'APTO_COM_RESSALVAS' ? '🟡' : '🔴'}</span>
                            </div>

                            {/* Métricas de QA Casos de Teste */}
                            <div className="grid grid-cols-3 gap-2">
                              {[
                                { name: 'CASOS EXECUTADOS', val: haData.totalTestCases, color: 'text-slate-800 bg-slate-50' },
                                { name: 'TESTES PASSADOS', val: haData.passedCases, color: 'text-emerald-600 bg-emerald-50/50' },
                                { name: 'TESTES FALHOS', val: haData.failedCases, color: `text-rose-600 ${haData.failedCases > 0 ? 'bg-rose-50' : 'bg-slate-50/50'}` }
                              ].map((met) => (
                                <div key={met.name} className={`p-3 rounded-xl border border-slate-100 text-center ${met.color}`}>
                                  <span className="text-[7px] font-black tracking-tight text-slate-400 block mb-1">{met.name}</span>
                                  <span className="text-lg font-black">{met.val}</span>
                                </div>
                              ))}
                            </div>

                            {/* Severidade de Bugs */}
                            <div className="space-y-2 text-left">
                              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-1">Bugs Pendentes por Criticidade</h4>
                              <div className="grid grid-cols-3 gap-3">
                                <div className="bg-rose-50/40 p-2.5 rounded-lg border border-rose-100 text-center">
                                  <span className="text-[8px] font-black text-rose-700 block uppercase mb-1">🔥 CRÍTICO</span>
                                  <span className="text-sm font-black text-rose-600">{haData.bugCritical}</span>
                                </div>
                                <div className="bg-amber-50/40 p-2.5 rounded-lg border border-amber-100 text-center">
                                  <span className="text-[8px] font-black text-amber-700 block uppercase mb-1">⚠️ GRAVE</span>
                                  <span className="text-sm font-black text-amber-600">{haData.bugGrave}</span>
                                </div>
                                <div className="bg-blue-50/40 p-2.5 rounded-lg border border-blue-100 text-center">
                                  <span className="text-[8px] font-black text-blue-700 block uppercase mb-1">💬 LEVE</span>
                                  <span className="text-sm font-black text-blue-600">{haData.bugLeve}</span>
                                </div>
                              </div>
                            </div>

                            {/* Declaração Técnico Formal */}
                            <div className="space-y-1 text-left">
                              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Declaração de QA e Testes</h4>
                              <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100 italic">
                                "{haData.qaDeclaration || 'Sem declaração cadastrada.'}"
                              </p>
                            </div>
                          </div>
                        )}

                        {/* 5. CHANGE LOG */}
                        {reportType === 'change-log' && (
                          <div className="space-y-6">
                            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex flex-col gap-1">
                              <span className="text-[9px] font-black text-blue-600 tracking-widest uppercase">REGISTRO HISTÓRICO DE MUDANÇAS (CHANGE LOG)</span>
                              <h2 className="text-xl font-extrabold text-slate-900">{clData.projectName}</h2>
                            </div>

                            <div className="grid grid-cols-2 gap-4 text-xs bg-slate-50 p-4 rounded-xl border border-slate-100 text-left">
                              <div><span className="font-bold text-slate-400 uppercase">Cliente:</span> <span className="font-extrabold text-slate-800">{clData.clientName}</span></div>
                              <div><span className="font-bold text-slate-400 uppercase">Gerente de Projeto:</span> <span className="font-extrabold text-slate-800">{clData.gpName}</span></div>
                            </div>

                            {/* Tabela de Versões */}
                            <div className="pt-2 text-left">
                              <table className="w-full text-[10px] text-left border-collapse border border-slate-100 rounded-lg overflow-hidden">
                                <thead>
                                  <tr className="bg-slate-50 border-b border-slate-100">
                                    <th className="p-2.5 font-bold text-slate-500 w-16">Versão</th>
                                    <th className="p-2.5 font-bold text-slate-500 w-20">Data</th>
                                    <th className="p-2.5 font-bold text-slate-500">Descrição Escopo</th>
                                    <th className="p-2.5 font-bold text-slate-500 w-16">Impacto</th>
                                    <th className="p-2.5 font-bold text-slate-500 w-12 text-center">Status</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {clData.history.map((h, i) => (
                                    <tr key={i} className="border-b border-slate-100">
                                      <td className="p-2.5 font-black text-blue-600">{h.version || 'vX.X'}</td>
                                      <td className="p-2.5 font-bold text-slate-700">{h.date}</td>
                                      <td className="p-2.5 text-slate-600 leading-normal">{h.description}</td>
                                      <td className="p-2.5">
                                        <span className={`text-[7px] font-black px-1.5 py-0.5 rounded ${
                                          h.impact === 'ALTO' ? 'bg-rose-50 text-rose-600' : h.impact === 'MÉDIO' ? 'bg-amber-50 text-amber-600' : 'bg-slate-50 text-slate-600'
                                        }`}>
                                          {h.impact}
                                        </span>
                                      </td>
                                      <td className="p-2.5 text-center">
                                        <span className="text-xs">{h.approved ? '✔️' : '⏳'}</span>
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        )}

                        {/* 6. CHANGE REQUEST (MUDANÇA) */}
                        {reportType === 'change-request' && (
                          <div className="space-y-6">
                            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex flex-col gap-1">
                              <span className="text-[9px] font-black text-blue-600 tracking-widest uppercase">SOLICITAÇÃO DE MUDANÇA (CHANGE REQUEST)</span>
                              <h2 className="text-xl font-extrabold text-slate-900">{crData.changeNumber}</h2>
                            </div>
                            
                            <table className="w-full text-xs border-collapse">
                              <tbody>
                                <tr className="border-b border-slate-100">
                                  <td className="py-2.5 font-bold text-slate-400 uppercase w-1/3">Cliente:</td>
                                  <td className="py-2.5 font-extrabold text-slate-800">{crData.client}</td>
                                </tr>
                                <tr className="border-b border-slate-100">
                                  <td className="py-2.5 font-bold text-slate-400 uppercase">Projeto:</td>
                                  <td className="py-2.5 font-extrabold text-slate-800">{crData.project}</td>
                                </tr>
                                <tr className="border-b border-slate-100">
                                  <td className="py-2.5 font-bold text-slate-400 uppercase">Preparador Por:</td>
                                  <td className="py-2.5 font-bold text-slate-700">{crData.preparedBy}</td>
                                </tr>
                                <tr className="border-b border-slate-100">
                                  <td className="py-2.5 font-bold text-slate-400 uppercase">Data da Mudança:</td>
                                  <td className="py-2.5 font-bold text-slate-700">{new Date(crData.requestDate).toLocaleDateString('pt-BR')}</td>
                                </tr>
                                <tr className="border-b border-slate-100">
                                  <td className="py-2.5 font-bold text-slate-400 uppercase">Tipo:</td>
                                  <td className="py-2.5 font-black text-indigo-600 uppercase">{crData.changeType}</td>
                                </tr>
                              </tbody>
                            </table>

                            <div className="space-y-2 mt-4 text-left">
                              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Descrição do Novo Escopo</h4>
                              <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100 italic">
                                "{crData.description || 'Sem descrição.'}"
                              </p>
                            </div>

                            <div className="space-y-2 mt-4 text-left">
                              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Justificativa e Impacto Comercial</h4>
                              <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100 italic">
                                "{crData.justification || 'Sem justificativa.'}"
                              </p>
                            </div>
                          </div>
                        )}

                        {/* 7. KICKOFF MEETING */}
                        {reportType === 'kickoff-meeting' && (
                          <div className="space-y-6">
                            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex flex-col gap-1">
                              <span className="text-[9px] font-black text-blue-600 tracking-widest uppercase">ATA DE ALINHAMENTO INICIAL (KICKOFF MEETING)</span>
                              <h2 className="text-xl font-extrabold text-slate-900">{koData.projectName}</h2>
                            </div>

                            {/* Banner de Governança Premium */}
                            {koData.deadlineReview && (
                              <div className="bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-transparent border-l-4 border-amber-500 rounded-r-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm text-left">
                                <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center font-bold text-white text-xs shadow-sm flex-shrink-0">
                                    GOV
                                  </div>
                                  <div className="flex flex-col text-left">
                                    <span className="text-[10px] font-black text-amber-800 tracking-wider uppercase">Controle de Governança H.AI</span>
                                    <p className="text-[11px] text-slate-600 font-medium">Revisão obrigatória de conformidade e integridade operacional.</p>
                                  </div>
                                </div>
                                <div className="text-left sm:text-right">
                                  <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest block leading-none mb-1">Prazo de Revisão</span>
                                  <span className="text-xs font-black text-amber-700">
                                    {new Date(koData.deadlineReview + 'T00:00:00').toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
                                  </span>
                                </div>
                              </div>
                            )}

                            <div className="grid grid-cols-2 gap-4 text-xs bg-slate-50 p-4 rounded-xl border border-slate-100 text-left">
                              <div><span className="font-bold text-slate-400 uppercase">Cliente:</span> <span className="font-extrabold text-slate-800">{koData.client}</span></div>
                              <div><span className="font-bold text-slate-400 uppercase">GP Responsável:</span> <span className="font-extrabold text-slate-800">{koData.gpName}</span></div>
                              <div><span className="font-bold text-slate-400 uppercase">Data de Alinhamento:</span> <span className="font-bold text-slate-800">{new Date(koData.kickoffDate + 'T00:00:00').toLocaleDateString('pt-BR')}</span></div>
                              <div><span className="font-bold text-slate-400 uppercase">Local da Reunião:</span> <span className="font-bold text-slate-800">{koData.location || 'Não informado'}</span></div>
                            </div>

                            {/* Participantes Presentes */}
                            {koData.participants && koData.participants.length > 0 && koData.participants.some(p => p.name) && (
                              <div className="space-y-2 text-left">
                                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Participantes presentes</h4>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                  {koData.participants.map((p, idx) => p.name && (
                                    <div key={idx} className="flex items-center gap-2 bg-slate-50 border border-slate-100 rounded-lg p-2">
                                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                                      <span className="text-[11px] font-bold text-slate-700">{p.name}</span>
                                      {p.company && (
                                        <span className="text-[9px] font-bold text-slate-400 uppercase">({p.company})</span>
                                      )}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            <div className="space-y-1 text-left">
                              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Objetivo Geral do Escopo</h4>
                              <p className="text-xs text-slate-700 leading-relaxed italic">"{koData.objective}"</p>
                            </div>

                            <div className="space-y-1 text-left">
                              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Benefícios Operacionais</h4>
                              <p className="text-xs text-slate-700 leading-relaxed italic">"{koData.benefits}"</p>
                            </div>

                            {/* Escopo */}
                            <div className="grid grid-cols-2 gap-6 pt-2 text-left">
                              <div>
                                <h4 className="text-[10px] font-black text-emerald-600 uppercase tracking-widest border-b border-slate-100 pb-1 mb-2">Atividades Inclusas</h4>
                                <ul className="list-disc list-inside text-[11px] text-slate-600 space-y-1">
                                  {koData.inclusions.map((inc, i) => inc.text && <li key={i}>{inc.text}</li>)}
                                </ul>
                              </div>
                              <div>
                                <h4 className="text-[10px] font-black text-rose-600 uppercase tracking-widest border-b border-slate-100 pb-1 mb-2">Exclusões de Projeto</h4>
                                <ul className="list-disc list-inside text-[11px] text-slate-600 space-y-1">
                                  {koData.exclusions.map((exc, i) => exc.text && <li key={i}>{exc.text}</li>)}
                                </ul>
                              </div>
                            </div>

                            {/* Governança */}
                            <div className="pt-2 text-left">
                              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Estrutura de Governança e Aprovadores</h4>
                              <table className="w-full text-[10px] text-left border-collapse border border-slate-100 rounded-lg overflow-hidden">
                                <thead>
                                  <tr className="bg-slate-50 border-b border-slate-100">
                                    <th className="p-2 font-bold text-slate-500">Papel / Função</th>
                                    <th className="p-2 font-bold text-slate-500">Nome do Integrante</th>
                                    <th className="p-2 font-bold text-slate-500">Responsabilidade Principal</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {koData.governance.map((gov, i) => (
                                    <tr key={i} className="border-b border-slate-100">
                                      <td className="p-2 font-extrabold text-slate-800">{gov.role}</td>
                                      <td className="p-2 font-bold text-slate-700">{gov.name}</td>
                                      <td className="p-2 text-slate-500">{gov.responsibility}</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>

                            {/* Milestones */}
                            <div className="pt-2 text-left">
                              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Milestones Macro e Entregáveis</h4>
                              <table className="w-full text-[10px] text-left border-collapse border border-slate-100">
                                <thead>
                                  <tr className="bg-slate-50 border-b border-slate-100">
                                    <th className="p-2 font-bold text-slate-500">Entregável Macro</th>
                                    <th className="p-2 font-bold text-slate-500">Previsão Entrega</th>
                                    <th className="p-2 font-bold text-slate-500 text-right">Peso Operacional</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {koData.milestones.map((ms, i) => (
                                    <tr key={i} className="border-b border-slate-100">
                                      <td className="p-2 font-bold text-slate-800">{ms.event}</td>
                                      <td className="p-2 text-slate-600">{ms.date}</td>
                                      <td className="p-2 font-black text-blue-600 text-right">{ms.weight}%</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        )}

                        {/* 8. AD-HOC GENÉRICO */}
                        {reportType !== 'change-request' && 
                         reportType !== 'kickoff-meeting' && 
                         reportType !== 'status-report' && 
                         reportType !== 'go-live-announcement' && 
                         reportType !== 'closure-term' && 
                         reportType !== 'homologation-acceptance' && 
                         reportType !== 'change-log' && (
                          <div className="space-y-6">
                            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex flex-col gap-1">
                              <span className="text-[9px] font-black text-blue-600 tracking-widest uppercase">RELATÓRIO OPERACIONAL CORPORATIVO</span>
                              <h2 className="text-xl font-extrabold text-slate-900">{genericData.title}</h2>
                            </div>

                            <table className="w-full text-xs border-collapse">
                              <tbody>
                                <tr className="border-b border-slate-100">
                                  <td className="py-2.5 font-bold text-slate-400 uppercase w-1/3">Data Relatório:</td>
                                  <td className="py-2.5 font-bold text-slate-700">{new Date(genericData.date).toLocaleDateString('pt-BR')}</td>
                                </tr>
                                <tr className="border-b border-slate-100">
                                  <td className="py-2.5 font-bold text-slate-400 uppercase">Preparador Por:</td>
                                  <td className="py-2.5 font-extrabold text-slate-800">{genericData.preparedBy}</td>
                                </tr>
                              </tbody>
                            </table>

                            <div className="space-y-2 mt-4 text-left">
                              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Resumo Operacional</h4>
                              <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
                                {genericData.content}
                              </p>
                            </div>

                            <div className="space-y-3 mt-6 text-left">
                              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-1">Metadados Técnicos Adicionais</h4>
                              {genericData.details.map((det, idx) => (
                                <div key={idx} className="flex justify-between items-center text-xs">
                                  <span className="font-bold text-slate-500 uppercase">{det.label}:</span>
                                  <span className="font-extrabold text-slate-800">{det.value}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Footer Timbrado Oficial */}
                      <div className="border-t border-slate-200 pt-4 mt-12 flex justify-between items-center text-[8px] font-bold text-slate-400 uppercase tracking-widest no-print">
                        <span>NEOHYPE CORP. © 2026 • TODOS OS DIREITOS RESERVADOS</span>
                        <span>PÁGINA 1 DE 1</span>
                      </div>
                    </div>
                  ) : (
                    
                    /* TELA SECUNDÁRIA: H.AI COMPLIANCE INTEGRATION ENGINE */
                    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 text-left shadow-2xl relative">
                      
                      {/* Cabeçalho da Aba H.AI */}
                      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center">
                            <ShieldAlert className="w-5 h-5 text-blue-500" />
                          </div>
                          <div>
                            <h4 className="text-xs font-black text-white uppercase tracking-widest">H.AI Compliance Auditor</h4>
                            <p className="text-[8px] font-black text-slate-500 uppercase tracking-wider mt-0.5">Motor Reativo de Governança Corporativa</p>
                          </div>
                        </div>

                        {/* Score Circular em Gauge Animado */}
                        <div className="relative w-16 h-16">
                          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                            <path
                              className="text-slate-800"
                              strokeWidth="3.5"
                              stroke="currentColor"
                              fill="none"
                              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                            />
                            <path
                              className={`transition-all duration-500 ${
                                aiCompliance.score >= 80 
                                  ? 'text-emerald-500' 
                                  : aiCompliance.score >= 50 
                                  ? 'text-amber-500' 
                                  : 'text-rose-500'
                              }`}
                              strokeDasharray={`${aiCompliance.score}, 100`}
                              strokeWidth="3.5"
                              strokeLinecap="round"
                              stroke="currentColor"
                              fill="none"
                              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                            />
                          </svg>
                          <div className="absolute inset-0 flex items-center justify-center flex-col leading-none">
                            <span className="text-sm font-black text-white">{aiCompliance.score}</span>
                            <span className="text-[6px] font-black text-slate-400 mt-0.5">SCORE</span>
                          </div>
                        </div>
                      </div>

                      {/* Alertas Reativos Glassmorphic */}
                      <div className="space-y-4">
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">Alertas de Governança Ativos</span>
                        
                        {aiCompliance.alerts.length > 0 ? (
                          <div className="space-y-3">
                            {aiCompliance.alerts.map((alert, idx) => (
                              <div 
                                key={idx} 
                                className="bg-slate-950/60 border border-slate-800 p-4 rounded-2xl flex items-start gap-3 shadow-inner"
                              >
                                <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                                <div className="space-y-1">
                                  <span className="text-[8px] font-black text-amber-500 uppercase tracking-widest">ALERTA OPERACIONAL</span>
                                  <p className="text-xs text-slate-300 leading-normal font-medium">{alert}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="bg-emerald-950/20 border border-emerald-900/30 p-5 rounded-2xl flex flex-col items-center justify-center text-center gap-3 py-8">
                            <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                              <Check className="w-5 h-5 text-emerald-400" />
                            </div>
                            <div className="space-y-1">
                              <span className="text-[9px] font-black text-emerald-400 uppercase tracking-widest">CONFORMIDADE TOTAL</span>
                              <p className="text-xs text-slate-400 max-w-xs leading-normal">Excelente! Nenhuma inconsistência técnica ou violação de governança foi identificada no documento.</p>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Metadados Estáticos Oficiais */}
                      <div className="border-t border-slate-800 pt-6 space-y-4">
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">Metadados de Sincronização</span>
                        
                        <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                          <div>
                            <span className="text-[8px] font-bold text-slate-500 uppercase tracking-wide block mb-1">Status Sincronismo</span>
                            <span className="text-slate-300 flex items-center gap-1.5">
                              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> Power Automate Ok
                            </span>
                          </div>
                          <div>
                            <span className="text-[8px] font-bold text-slate-500 uppercase tracking-wide block mb-1">Nível de Rigor</span>
                            <span className="text-blue-400 font-extrabold uppercase">Guardrails Ativos</span>
                          </div>
                          <div className="col-span-2">
                            <span className="text-[8px] font-bold text-slate-500 uppercase tracking-wide block mb-1">Assinatura Digital Hash</span>
                            <code className="text-[9px] bg-slate-950 px-2 py-1 rounded text-slate-400 block truncate">
                              SHA256-NEOHYPE-8893-XJ9A-K29B
                            </code>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* ==========================================
          ÁREA DE IMPRESSÃO (window.print())
         ========================================== */}
      <div className="print-area-wrapper hidden">
        <div className="print-card bg-white text-slate-800 p-10 max-w-[800px] mx-auto min-h-[842px] font-sans flex flex-col justify-between text-left">
          <div>
            {/* Header Timbrado */}
            <div className="flex justify-between items-center border-b-2 border-blue-600 pb-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center font-bold text-white text-sm">
                  NEO
                </div>
                <div>
                  <h3 className="font-extrabold text-lg text-slate-900 tracking-tight leading-none">NEOHYPE CORPORATE</h3>
                  <p className="text-[9px] font-bold text-slate-400 tracking-widest uppercase mt-0.5">PMO & IA GOVERNANÇA</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold text-slate-500">DOCUMENTO OFICIAL TIMBRADO</p>
                <p className="text-[8px] font-bold text-blue-500 uppercase tracking-widest mt-0.5">CONFIDENCIAL</p>
              </div>
            </div>

            {/* Conteúdo Impresso Dinâmico por Tipo de Relatório */}
            
            {/* 1. STATUS REPORT (IMPRESSÃO) */}
            {reportType === 'status-report' && (
              <div className="space-y-6">
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex flex-col gap-1">
                  <span className="text-[9px] font-black text-blue-600 tracking-widest uppercase">STATUS REPORT EXECUTIVO</span>
                  <h2 className="text-xl font-extrabold text-slate-900">{srData.projectName}</h2>
                </div>

                <table className="w-full text-xs border-collapse">
                  <tbody>
                    <tr className="border-b border-slate-100">
                      <td className="py-2 font-bold text-slate-400 uppercase w-1/3">Cliente:</td>
                      <td className="py-2 font-extrabold text-slate-800">{srData.clientName}</td>
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="py-2 font-bold text-slate-400 uppercase">GP Responsável:</td>
                      <td className="py-2 font-extrabold text-slate-800">{srData.gpName}</td>
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="py-2 font-bold text-slate-400 uppercase">Avanço Físico Planejado:</td>
                      <td className="py-2 font-black text-blue-600">{srData.physicalPlanned}%</td>
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="py-2 font-bold text-slate-400 uppercase">Avanço Físico Realizado:</td>
                      <td className="py-2 font-black text-slate-800">{srData.physicalActual}%</td>
                    </tr>
                  </tbody>
                </table>

                {/* Semáforos */}
                <div className="grid grid-cols-5 gap-2 pt-2">
                  {[
                    { name: 'SAÚDE GERAL', value: srData.ragGeneral },
                    { name: 'ESCOPO', value: srData.ragScope },
                    { name: 'PRAZO', value: srData.ragSchedule },
                    { name: 'CUSTO', value: srData.ragCost },
                    { name: 'PESSOAS', value: srData.ragPeople }
                  ].map((rag) => (
                    <div key={rag.name} className="border border-slate-200 rounded-lg p-2 text-center bg-slate-50">
                      <span className="text-[6px] font-black text-slate-400 block mb-1">{rag.name}</span>
                      <span className="text-[10px] font-extrabold text-slate-800">{rag.value}</span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-6 pt-4 border-t border-slate-100">
                  <div className="space-y-2">
                    <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-1">Destaques do Período</h4>
                    <ul className="space-y-1 list-disc list-inside text-xs text-slate-600">
                      {srData.highlights.map((h, i) => h.text && <li key={i}>{h.text}</li>)}
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-1">Impedimentos Ativos</h4>
                    <ul className="space-y-1 list-disc list-inside text-xs text-slate-600">
                      {srData.impediments.map((imp, i) => imp.text && <li key={i}>{imp.text} ({imp.severity})</li>)}
                    </ul>
                  </div>
                </div>

                {srData.nextSteps.length > 0 && srData.nextSteps.some(n => n.text) && (
                  <div className="space-y-2 pt-4 border-t border-slate-100">
                    <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Ações Planejadas</h4>
                    <table className="w-full text-[10px] text-left border-collapse border border-slate-100">
                      <tbody>
                        {srData.nextSteps.map((ns, i) => ns.text && (
                          <tr key={i} className="border-b border-slate-100">
                            <td className="p-2 font-medium text-slate-700">{ns.text}</td>
                            <td className="p-2 text-slate-500 w-28 text-right">Prazo: {ns.deadline}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* 2. GO-LIVE ANNOUNCEMENT (IMPRESSÃO) */}
            {reportType === 'go-live-announcement' && (
              <div className="space-y-6">
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex flex-col gap-1">
                  <span className="text-[9px] font-black text-blue-600 tracking-widest uppercase">COMUNICADO DE GO-LIVE</span>
                  <h2 className="text-xl font-extrabold text-slate-900">{glData.projectName}</h2>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <div><span className="font-bold text-slate-400 uppercase">Cliente:</span> <span className="font-extrabold text-slate-800">{glData.clientName}</span></div>
                  <div><span className="font-bold text-slate-400 uppercase">GP:</span> <span className="font-extrabold text-slate-800">{glData.preparedBy}</span></div>
                  <div><span className="font-bold text-slate-400 uppercase">Homologação QA:</span> <span className="font-bold text-slate-800">{glData.homologationDate ? new Date(glData.homologationDate + 'T00:00:00').toLocaleDateString('pt-BR') : 'Não'}</span></div>
                  <div><span className="font-bold text-slate-400 uppercase">Data do Go-Live:</span> <span className="font-bold text-slate-800">{glData.goLiveDate ? new Date(glData.goLiveDate + 'T00:00:00').toLocaleDateString('pt-BR') : 'Não'}</span></div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-1">Cronograma e Etapas</h4>
                  <table className="w-full text-[10px] border-collapse border border-slate-100 text-left">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-100">
                        <th className="p-2 font-bold text-slate-500">Etapa de Implantação</th>
                        <th className="p-2 font-bold text-slate-500">Status Executivo</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { label: '1. Desenvolvimento de Funcionalidades', key: 'desenv' },
                        { label: '2. Homologação Técnica QA', key: 'homolog' },
                        { label: '3. Processo de Aprovação GMUD', key: 'gmud' },
                        { label: '4. Go-Live Produção', key: 'golive' }
                      ].map((step) => (
                        <tr key={step.key} className="border-b border-slate-100">
                          <td className="p-2 font-medium text-slate-800">{step.label}</td>
                          <td className="p-2 font-bold text-slate-700">{(glData.stepsStatus as any)[step.key]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="space-y-2">
                  <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-1">Plano de Contingência e Reversão (Rollback)</h4>
                  <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100 italic">
                    "{glData.contingencyPlan}"
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-1">Equipe de Suporte e Escalonamento</h4>
                  <table className="w-full text-[10px] text-left border-collapse border border-slate-100">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-100">
                        <th className="p-2 font-bold text-slate-500">Integrante de Plantão</th>
                        <th className="p-2 font-bold text-slate-500">Papel no Suporte</th>
                        <th className="p-2 font-bold text-slate-500">Contato Direto</th>
                      </tr>
                    </thead>
                    <tbody>
                      {glData.supportTeam.map((gov, i) => gov.name && (
                        <tr key={i} className="border-b border-slate-100">
                          <td className="p-2 font-bold text-slate-800">{gov.name}</td>
                          <td className="p-2 font-medium text-slate-700">{gov.role}</td>
                          <td className="p-2 text-slate-500 font-mono">{gov.contact}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* 3. CLOSURE TERM (IMPRESSÃO) */}
            {reportType === 'closure-term' && (
              <div className="space-y-6">
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex flex-col gap-1">
                  <span className="text-[9px] font-black text-blue-600 tracking-widest uppercase">TERMO DE ENCERRAMENTO DE PROJETO</span>
                  <h2 className="text-xl font-extrabold text-slate-900">{ctData.projectName}</h2>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <div><span className="font-bold text-slate-400 uppercase">Cliente:</span> <span className="font-extrabold text-slate-800">{ctData.clientName}</span></div>
                  <div><span className="font-bold text-slate-400 uppercase">GP:</span> <span className="font-extrabold text-slate-800">{ctData.gpName}</span></div>
                  <div><span className="font-bold text-slate-400 uppercase">Encerramento:</span> <span className="font-bold text-slate-800">{ctData.closureDate ? new Date(ctData.closureDate + 'T00:00:00').toLocaleDateString('pt-BR') : 'Não'}</span></div>
                  <div><span className="font-bold text-slate-400 uppercase">Parecer:</span> <span className="font-black text-blue-600 uppercase">{ctData.status.replace(/_/g, ' ')}</span></div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-1">Resultados e Metas Alcançadas</h4>
                  <table className="w-full text-[10px] text-left border-collapse border border-slate-100">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-100">
                        <th className="p-2 font-bold text-slate-500">Objetivo Inicial do Projeto</th>
                        <th className="p-2 font-bold text-slate-500 w-28">Status Atingido</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ctData.objectives.map((obj, i) => obj.text && (
                        <tr key={i} className="border-b border-slate-100">
                          <td className="p-2 text-slate-700 font-medium">{obj.text}</td>
                          <td className="p-2 font-bold text-slate-600">{obj.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="space-y-2">
                  <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-1">Lições Aprendidas Mapeadas</h4>
                  <ul className="space-y-1 list-disc list-inside text-xs text-slate-600 italic">
                    {ctData.lessonsLearned.map((lesson, i) => lesson.text && <li key={i}>"{lesson.text}"</li>)}
                  </ul>
                </div>

                {ctData.pendingIssues.length > 0 && ctData.pendingIssues.some(p => p.text) && (
                  <div className="space-y-2">
                    <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-1">Ações Residuais</h4>
                    <table className="w-full text-[10px] text-left border-collapse border border-slate-100">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-100">
                          <th className="p-2 font-bold text-slate-500">Pendência</th>
                          <th className="p-2 font-bold text-slate-500 w-32">Responsável</th>
                          <th className="p-2 font-bold text-slate-500 w-28">Prazo</th>
                        </tr>
                      </thead>
                      <tbody>
                        {ctData.pendingIssues.map((p, i) => p.text && (
                          <tr key={i} className="border-b border-slate-100">
                            <td className="p-2 text-slate-800">{p.text}</td>
                            <td className="p-2 font-bold text-slate-700">{p.owner}</td>
                            <td className="p-2 text-slate-500">{p.deadline}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                <div className="pt-8 text-center">
                  <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-6">Assinaturas e Homologações Governança</h4>
                  <div className="grid grid-cols-2 gap-8">
                    {ctData.approvers.map((app, i) => app.name && (
                      <div key={i} className="flex flex-col items-center">
                        <div className="w-full border-b border-slate-300 border-dashed mb-2 h-6 flex items-end justify-center">
                          {app.status === 'APROVADO' ? (
                            <span className="text-[8px] font-mono text-emerald-600 font-extrabold">APROVADO VIA H.AI</span>
                          ) : (
                            <span className="text-[8px] font-mono text-slate-300 italic">Pendente</span>
                          )}
                        </div>
                        <span className="text-xs font-black text-slate-800">{app.name}</span>
                        <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">{app.role}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 4. HOMOLOGATION ACCEPTANCE (IMPRESSÃO) */}
            {reportType === 'homologation-acceptance' && (
              <div className="space-y-6">
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex flex-col gap-1">
                  <span className="text-[9px] font-black text-blue-600 tracking-widest uppercase">ACEITE DE HOMOLOGAÇÃO TÉCNICA</span>
                  <h2 className="text-xl font-extrabold text-slate-900">{haData.projectName}</h2>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <div><span className="font-bold text-slate-400 uppercase">Cliente:</span> <span className="font-extrabold text-slate-800">{haData.clientName}</span></div>
                  <div><span className="font-bold text-slate-400 uppercase">Parecer Geral:</span> <span className="font-extrabold text-slate-800">{haData.aptitudeStatus}</span></div>
                  <div><span className="font-bold text-slate-400 uppercase">Data Homologação:</span> <span className="font-bold text-slate-800">{haData.homologationDate ? new Date(haData.homologationDate + 'T00:00:00').toLocaleDateString('pt-BR') : 'Não'}</span></div>
                  <div><span className="font-bold text-slate-400 uppercase">Versão Release:</span> <span className="font-black text-blue-600 uppercase">{haData.version}</span></div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-1">Métricas de Cobertura de QA</h4>
                  <table className="w-full text-[10px] text-left border-collapse border border-slate-100">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-100">
                        <th className="p-2 font-bold text-slate-500">Métrica QA</th>
                        <th className="p-2 font-bold text-slate-500 w-32 text-right">Resultado</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="p-2 font-medium text-slate-700">Total de Casos de Testes Planejados</td>
                        <td className="p-2 font-bold text-slate-800 text-right">{haData.totalTestCases}</td>
                      </tr>
                      <tr>
                        <td className="p-2 font-medium text-slate-700">Total de Casos de Testes Passados</td>
                        <td className="p-2 font-bold text-emerald-600 text-right">{haData.passedCases}</td>
                      </tr>
                      <tr>
                        <td className="p-2 font-medium text-slate-700">Total de Casos de Testes Falhos</td>
                        <td className="p-2 font-bold text-rose-600 text-right">{haData.failedCases}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="space-y-2">
                  <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-1">Bugs Pendentes de Correção</h4>
                  <table className="w-full text-[10px] text-left border-collapse border border-slate-100">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-100">
                        <th className="p-2 font-bold text-slate-500">Criticidade de Bugs</th>
                        <th className="p-2 font-bold text-slate-500 w-32 text-right">Quantidade</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="p-2 font-bold text-rose-600">🔥 CRÍTICO (Impossibilita Go-Live)</td>
                        <td className="p-2 font-black text-rose-600 text-right">{haData.bugCritical}</td>
                      </tr>
                      <tr>
                        <td className="p-2 font-bold text-amber-600">⚠️ GRAVE (Possui Paliativo)</td>
                        <td className="p-2 font-black text-amber-600 text-right">{haData.bugGrave}</td>
                      </tr>
                      <tr>
                        <td className="p-2 font-bold text-blue-600">💬 LEVE (Apenas Cosmético)</td>
                        <td className="p-2 font-black text-blue-600 text-right">{haData.bugLeve}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="space-y-2">
                  <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-1">Declaração Escrita de Validação</h4>
                  <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100 italic">
                    "{haData.qaDeclaration}"
                  </p>
                </div>
              </div>
            )}

            {/* 5. CHANGE LOG (IMPRESSÃO) */}
            {reportType === 'change-log' && (
              <div className="space-y-6">
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex flex-col gap-1">
                  <span className="text-[9px] font-black text-blue-600 tracking-widest uppercase">REGISTRO HISTÓRICO DE MUDANÇAS (CHANGE LOG)</span>
                  <h2 className="text-xl font-extrabold text-slate-900">{clData.projectName}</h2>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <div><span className="font-bold text-slate-400 uppercase">Cliente:</span> <span className="font-extrabold text-slate-800">{clData.clientName}</span></div>
                  <div><span className="font-bold text-slate-400 uppercase">GP:</span> <span className="font-extrabold text-slate-800">{clData.gpName}</span></div>
                </div>

                <div className="space-y-2 pt-2">
                  <table className="w-full text-[10px] text-left border-collapse border border-slate-100 rounded-lg overflow-hidden">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-100">
                        <th className="p-2.5 font-bold text-slate-500 w-16">Versão</th>
                        <th className="p-2.5 font-bold text-slate-500 w-20">Data</th>
                        <th className="p-2.5 font-bold text-slate-500">Descrição Escopo</th>
                        <th className="p-2.5 font-bold text-slate-500 w-16">Impacto</th>
                        <th className="p-2.5 font-bold text-slate-500 w-12 text-center">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {clData.history.map((h, i) => (
                        <tr key={i} className="border-b border-slate-100">
                          <td className="p-2.5 font-black text-blue-600">{h.version}</td>
                          <td className="p-2.5 font-bold text-slate-700">{h.date}</td>
                          <td className="p-2.5 text-slate-600 leading-normal">{h.description}</td>
                          <td className="p-2.5 text-slate-600 font-bold">{h.impact}</td>
                          <td className="p-2.5 text-center">{h.approved ? 'Aprovado' : 'Pendente'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* 6. CHANGE REQUEST (IMPRESSÃO) */}
            {reportType === 'change-request' && (
              <div className="space-y-6">
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex flex-col gap-2">
                  <span className="text-[9px] font-black text-blue-600 tracking-widest uppercase">SOLICITAÇÃO DE MUDANÇA (CHANGE REQUEST)</span>
                  <h2 className="text-xl font-extrabold text-slate-900">{crData.changeNumber}</h2>
                </div>
                
                <table className="w-full text-xs border-collapse">
                  <tbody>
                    <tr className="border-b border-slate-100">
                      <td className="py-2.5 font-bold text-slate-400 uppercase w-1/3">Cliente:</td>
                      <td className="py-2.5 font-extrabold text-slate-800">{crData.client}</td>
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="py-2.5 font-bold text-slate-400 uppercase">Projeto:</td>
                      <td className="py-2.5 font-extrabold text-slate-800">{crData.project}</td>
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="py-2.5 font-bold text-slate-400 uppercase">Preparador Por:</td>
                      <td className="py-2.5 font-bold text-slate-700">{crData.preparedBy}</td>
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="py-2.5 font-bold text-slate-400 uppercase">Data da Mudança:</td>
                      <td className="py-2.5 font-bold text-slate-700">{new Date(crData.requestDate).toLocaleDateString('pt-BR')}</td>
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="py-2.5 font-bold text-slate-400 uppercase">Tipo:</td>
                      <td className="py-2.5 font-black text-indigo-600 uppercase">{crData.changeType}</td>
                    </tr>
                  </tbody>
                </table>

                <div className="space-y-2 mt-4 text-left">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Descrição do Novo Escopo</h4>
                  <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100 italic">
                    "{crData.description || 'Sem descrição.'}"
                  </p>
                </div>

                <div className="space-y-2 mt-4 text-left">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Justificativa e Impacto Comercial</h4>
                  <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100 italic">
                    "{crData.justification || 'Sem justificativa.'}"
                  </p>
                </div>
              </div>
            )}

            {/* 7. KICKOFF MEETING (IMPRESSÃO) */}
            {reportType === 'kickoff-meeting' && (
              <div className="space-y-6">
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex flex-col gap-2">
                  <span className="text-[9px] font-black text-blue-600 tracking-widest uppercase">ATA DE ALINHAMENTO INICIAL (KICKOFF MEETING)</span>
                  <h2 className="text-xl font-extrabold text-slate-900">{koData.projectName}</h2>
                </div>

                {/* Banner de Governança Premium */}
                {koData.deadlineReview && (
                  <div className="bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-transparent border-l-4 border-amber-500 rounded-r-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm text-left">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center font-bold text-white text-xs shadow-sm flex-shrink-0">
                        GOV
                      </div>
                      <div className="flex flex-col text-left">
                        <span className="text-[10px] font-black text-amber-800 tracking-wider uppercase">Controle de Governança H.AI</span>
                        <p className="text-[11px] text-slate-600 font-medium">Revisão obrigatória de conformidade e integridade operacional.</p>
                      </div>
                    </div>
                    <div className="text-left sm:text-right">
                      <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest block leading-none mb-1">Prazo de Revisão</span>
                      <span className="text-xs font-black text-amber-700">
                        {new Date(koData.deadlineReview + 'T00:00:00').toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
                      </span>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4 text-xs bg-slate-50 p-4 rounded-xl border border-slate-100 text-left">
                  <div><span className="font-bold text-slate-400 uppercase">Cliente:</span> <span className="font-extrabold text-slate-800">{koData.client}</span></div>
                  <div><span className="font-bold text-slate-400 uppercase">GP Responsável:</span> <span className="font-extrabold text-slate-800">{koData.gpName}</span></div>
                  <div><span className="font-bold text-slate-400 uppercase">Data de Alinhamento:</span> <span className="font-bold text-slate-800">{new Date(koData.kickoffDate + 'T00:00:00').toLocaleDateString('pt-BR')}</span></div>
                  <div><span className="font-bold text-slate-400 uppercase">Local da Reunião:</span> <span className="font-bold text-slate-800">{koData.location || 'Não informado'}</span></div>
                </div>

                {/* Participantes Presentes */}
                {koData.participants && koData.participants.length > 0 && koData.participants.some(p => p.name) && (
                  <div className="space-y-2 text-left">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Participantes presentes</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {koData.participants.map((p, idx) => p.name && (
                        <div key={idx} className="flex items-center gap-2 bg-slate-50 border border-slate-100 rounded-lg p-2">
                          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                          <span className="text-[11px] font-bold text-slate-700">{p.name}</span>
                          {p.company && (
                            <span className="text-[9px] font-bold text-slate-400 uppercase">({p.company})</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="space-y-1 text-left">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Objetivo Geral do Escopo</h4>
                  <p className="text-xs text-slate-700 leading-relaxed italic">"{koData.objective}"</p>
                </div>

                <div className="space-y-1 text-left">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Benefícios Operacionais</h4>
                  <p className="text-xs text-slate-700 leading-relaxed italic">"{koData.benefits}"</p>
                </div>

                {/* Escopo */}
                <div className="grid grid-cols-2 gap-6 pt-2 text-left">
                  <div>
                    <h4 className="text-[10px] font-black text-emerald-600 uppercase tracking-widest border-b border-slate-100 pb-1 mb-2">Atividades Inclusas</h4>
                    <ul className="list-disc list-inside text-[11px] text-slate-600 space-y-1">
                      {koData.inclusions.map((inc, i) => inc.text && <li key={i}>{inc.text}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black text-rose-600 uppercase tracking-widest border-b border-slate-100 pb-1 mb-2">Exclusões de Projeto</h4>
                    <ul className="list-disc list-inside text-[11px] text-slate-600 space-y-1">
                      {koData.exclusions.map((exc, i) => exc.text && <li key={i}>{exc.text}</li>)}
                    </ul>
                  </div>
                </div>

                {/* Governança */}
                <div className="pt-2 text-left">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Estrutura de Governança e Aprovadores</h4>
                  <table className="w-full text-[10px] text-left border-collapse border border-slate-100 rounded-lg overflow-hidden">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-100">
                        <th className="p-2 font-bold text-slate-500">Papel / Função</th>
                        <th className="p-2 font-bold text-slate-500">Nome do Integrante</th>
                        <th className="p-2 font-bold text-slate-500">Responsabilidade Principal</th>
                      </tr>
                    </thead>
                    <tbody>
                      {koData.governance.map((gov, i) => (
                        <tr key={i} className="border-b border-slate-100">
                          <td className="p-2 font-extrabold text-slate-800">{gov.role}</td>
                          <td className="p-2 font-bold text-slate-700">{gov.name}</td>
                          <td className="p-2 text-slate-500">{gov.responsibility}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Milestones */}
                <div className="pt-2 text-left">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Milestones Macro e Entregáveis</h4>
                  <table className="w-full text-[10px] text-left border-collapse border border-slate-100">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-100">
                        <th className="p-2 font-bold text-slate-500">Entregável Macro</th>
                        <th className="p-2 font-bold text-slate-500">Previsão Entrega</th>
                        <th className="p-2 font-bold text-slate-500 text-right">Peso Operacional</th>
                      </tr>
                    </thead>
                    <tbody>
                      {koData.milestones.map((ms, i) => (
                        <tr key={i} className="border-b border-slate-100">
                          <td className="p-2 font-bold text-slate-800">{ms.event}</td>
                          <td className="p-2 text-slate-600">{ms.date}</td>
                          <td className="p-2 font-black text-blue-600 text-right">{ms.weight}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* 8. AD-HOC GENÉRICO (IMPRESSÃO) */}
            {reportType !== 'change-request' && 
             reportType !== 'kickoff-meeting' && 
             reportType !== 'status-report' && 
             reportType !== 'go-live-announcement' && 
             reportType !== 'closure-term' && 
             reportType !== 'homologation-acceptance' && 
             reportType !== 'change-log' && (
              <div className="space-y-6">
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex flex-col gap-1">
                  <span className="text-[9px] font-black text-blue-600 tracking-widest uppercase">RELATÓRIO OPERACIONAL CORPORATIVO</span>
                  <h2 className="text-xl font-extrabold text-slate-900">{genericData.title}</h2>
                </div>

                <table className="w-full text-xs border-collapse">
                  <tbody>
                    <tr className="border-b border-slate-100">
                      <td className="py-2.5 font-bold text-slate-400 uppercase w-1/3">Data Relatório:</td>
                      <td className="py-2.5 font-bold text-slate-700">{new Date(genericData.date).toLocaleDateString('pt-BR')}</td>
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="py-2.5 font-bold text-slate-400 uppercase">Preparador Por:</td>
                      <td className="py-2.5 font-extrabold text-slate-800">{genericData.preparedBy}</td>
                    </tr>
                  </tbody>
                </table>

                <div className="space-y-2 mt-4 text-left">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Resumo Operacional</h4>
                  <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
                    {genericData.content}
                  </p>
                </div>

                <div className="space-y-3 mt-6 text-left">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-1">Metadados Técnicos Adicionais</h4>
                  {genericData.details.map((det, idx) => (
                    <div key={idx} className="flex justify-between items-center text-xs">
                      <span className="font-bold text-slate-500 uppercase">{det.label}:</span>
                      <span className="font-extrabold text-slate-800">{det.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer Timbrado Oficial */}
          <div className="border-t border-slate-200 pt-4 mt-12 flex justify-between items-center text-[8px] font-bold text-slate-400 uppercase tracking-widest">
            <span>NEOHYPE CORP. © 2026 • TODOS OS DIREITOS RESERVADOS</span>
            <span>PÁGINA 1 DE 1</span>
          </div>
        </div>
      </div>
    </div>
  );
}
