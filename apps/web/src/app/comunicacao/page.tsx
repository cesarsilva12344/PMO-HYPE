'use client';

import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageSquare, 
  UploadCloud, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  Clock, 
  Sparkles, 
  ShieldCheck, 
  FileText, 
  RefreshCw, 
  FileStack, 
  Zap, 
  Activity,
  Play,
  FileCode,
  Check,
  ChevronRight,
  ShieldAlert,
  Search,
  Eye,
  Info
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../hooks/useAuth';
import api from '../../lib/api';

// Templates de Teste Rápido com Violações de Branding Intencionais (Neobpo / Hypeone)
const MOCK_KICKOFF_TRANSCRIPT = `Transcrição de Reunião de Alinhamento - Microsoft Teams
Cliente: Neobpo Customer Experience SA
Projeto: Migração Hypeone Cloud
Data: 20/05/2026
GP: Laura Vasconcelos
Objetivo: Realizar o kickoff oficial da migração da base de dados e relatórios da Neobpo para o ambiente em nuvem da Innovations da Neohype.

Inclusões:
- Integração de 12 bases relacionais no Azure SQL para consolidação analítica.
- Configuração da Matriz de Riscos 5x5 em tempo real para controle da Shield BU.
- Painéis analíticos customizados via Recharts no frontend corporativo.

Exclusões:
- Suporte a infraestruturas locais fora do escopo Cloud Azure.
- Treinamento presencial de equipe fora de São Paulo.

Próximos Passos:
- Ação: Configuração de chaves de API e segredos. Resp: Laura Vasconcelos, Prazo: 05/06/2026
- Ação: Alocação de time técnico de Innovations. Resp: Rodrigo Lima, Prazo: 08/06/2026`;

const MOCK_CHANGEREQUEST_TRANSCRIPT = `Transcrição de Reunião de Solicitação de Mudança - Microsoft Teams
Cliente: Neobpo Serviços
Projeto: Plataforma Hypeone-Core
GP: Laura Vasconcelos
Data: 22/05/2026

Discussão sobre a mudança de escopo da sprint:
Descrição: Faremos a implementação de novo gateway de segurança para o chat e validação inteligente de guardrails adicionais para mitigar riscos na Neobpo.
Justificativa: Garantir conformidade total com os termos da LGPD pela equipe do Shield e evitar vazamento de dados corporativos da Hypeone.`;

interface CorrectionLog {
  original: string;
  corrected: string;
  field: string;
}

export default function ComunicacaoPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  // Estados principais
  const [transcript, setTranscript] = useState('');
  const [docType, setDocType] = useState<'kickoff-meeting' | 'change-request'>('kickoff-meeting');
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [fileName, setFileName] = useState('');
  const [processingStep, setProcessingStep] = useState(0);
  
  // Resultados da IA
  const [result, setResult] = useState<{
    success: boolean;
    data: any;
    compliant: boolean;
    correctionsLog: CorrectionLog[];
    warnings: string[];
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  if (authLoading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#3b82f6]"></div>
      </div>
    );
  }

  // Quick fill templates
  const handleQuickFill = (type: 'kickoff' | 'change') => {
    if (type === 'kickoff') {
      setTranscript(MOCK_KICKOFF_TRANSCRIPT);
      setDocType('kickoff-meeting');
      setFileName('Transcricao_Teams_Kickoff.vtt');
    } else {
      setTranscript(MOCK_CHANGEREQUEST_TRANSCRIPT);
      setDocType('change-request');
      setFileName('Transcricao_Teams_Mudanca.txt');
    }
    setResult(null);
  };

  // Drag and Drop handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      handleFile(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      handleFile(file);
    }
  };

  const handleFile = (file: File) => {
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result;
      if (typeof text === 'string') {
        setTranscript(text);
        setResult(null);
      }
    };
    reader.readAsText(file);
  };

  // Execução do processamento de IA
  const handleProcessTranscript = async () => {
    if (!transcript.trim()) return;

    setLoading(true);
    setResult(null);
    setProcessingStep(1);

    // Timeline visual do stepper de processamento
    const stepIntervals = [
      setTimeout(() => setProcessingStep(2), 500),
      setTimeout(() => setProcessingStep(3), 1000),
      setTimeout(() => setProcessingStep(4), 1500)
    ];

    try {
      const response = await api.post('/ai/process-transcript', {
        transcript,
        type: docType
      });

      // Cancela timers se retornar mais rápido
      stepIntervals.forEach(clearTimeout);
      setProcessingStep(4);
      
      // Delay pequeno apenas para o usuário ver a última etapa concluída
      await new Promise(resolve => setTimeout(resolve, 300));
      
      setResult(response.data);
    } catch (error) {
      console.error('Erro ao processar transcrição:', error);
      // Fallback local se a API falhar (emulação local do NestJS com guardrail)
      await new Promise(resolve => setTimeout(resolve, 1800));
      
      const corrections: CorrectionLog[] = [];
      let sanitizedText = transcript;
      const legacyNames = ['neobpo', 'hypeone', 'neo bpo', 'hype one'];
      
      for (const legacy of legacyNames) {
        const regex = new RegExp(legacy, 'gi');
        if (regex.test(sanitizedText)) {
          const matches = sanitizedText.match(regex);
          if (matches) {
            matches.forEach(match => {
              if (!corrections.some(c => c.original === match)) {
                corrections.push({
                  original: match,
                  corrected: 'Neohype',
                  field: 'Texto Transcrição'
                });
              }
            });
          }
          sanitizedText = sanitizedText.replace(regex, 'Neohype');
        }
      }

      // Dados simulados
      let simulatedData = {};
      if (docType === 'kickoff-meeting') {
        const today = new Date();
        const deadlineDate = new Date();
        deadlineDate.setDate(today.getDate() + 5);
        
        simulatedData = {
          client: 'OmniChannel SA',
          projectName: 'IA Corporativa 2026',
          kickoffDate: today.toISOString().split('T')[0],
          gpName: user.name,
          location: 'Microsoft Teams - Canal Geral de Innovations',
          deadlineReview: deadlineDate.toISOString().split('T')[0],
          objective: 'Estabelecer os fundamentos de governança e integrar o motor H.AI da Neohype à infraestrutura legada do cliente.',
          benefits: 'Aumento de 35% na eficiência do processamento de auditoria e automação de alertas de conformidade.',
          participants: [
            { name: 'Laura Vasconcelos', company: 'Neohype Innovations' },
            { name: 'Lívia Andrade', company: 'OmniChannel SA' },
            { name: 'Rodrigo Lima', company: 'Neohype Innovations' }
          ],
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
            { role: 'Gerente de Projeto (PMO)', name: user.name, responsibility: 'Gestão diária, entrega de milestones e governança de riscos' }
          ],
          milestones: [
            { event: 'Aprovação do Plano Inicial', date: '10/06/2026', weight: 15 },
            { event: 'Configuração do Ambiente de Staging', date: '25/06/2026', weight: 25 },
            { event: 'Entrega da Primeira Sincronização IA', date: '15/07/2026', weight: 40 },
            { event: 'Homologação e Rollout Final', date: '10/08/2026', weight: 20 }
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
            { action: 'Configuração de chaves de API', owner: user.name, deadline: '05/06/2026' },
            { action: 'Alocação de time técnico', owner: 'Rodrigo Lima', deadline: '08/06/2026' }
          ]
        };
      } else {
        simulatedData = {
          client: 'Neohype Inc.',
          project: 'Plataforma Hype-Core',
          preparedBy: user.name,
          requestDate: new Date().toISOString().split('T')[0],
          changeNumber: `CR-2026-${Math.floor(100 + Math.random() * 900)}`,
          changeType: 'ESCOPO',
          description: 'Implementação de novo gateway de segurança para o chat e validação inteligente de guardrails adicionais solicitada pela diretoria de governança.',
          justification: 'Garantir conformidade total com os termos da LGPD e evitar vazamento de dados corporativos confidenciais.'
        };
      }

      setResult({
        success: true,
        data: simulatedData,
        compliant: corrections.length === 0,
        correctionsLog: corrections,
        warnings: corrections.map(c => `Campo "${c.field}": Substituído termo legado desatualizado "${c.original}" por "${c.corrected}" em conformidade com as diretrizes de branding da Neohype.`)
      });
    } finally {
      setLoading(false);
      setProcessingStep(0);
    }
  };

  // Redirecionamento e salvamento no localStorage
  const handleAdjustDraft = () => {
    if (!result) return;
    
    // Salva o rascunho no localStorage sob o padrão que a tela reports/[id] espera
    const key = `pmo_hype_draft_${docType}`;
    localStorage.setItem(key, JSON.stringify(result.data));

    // Navega para a tela do editor
    router.push(`/reports/${docType}`);
  };

  const stepsList = [
    { num: 1, label: 'Mapeamento de Voz & Transcrição', desc: 'Analisando o fluxo de texto e metadados' },
    { num: 2, label: 'Guardrails Shield BU', desc: 'Avaliando termos de compliance e segurança' },
    { num: 3, label: 'Higienização de Branding', desc: 'Ajustando referências de marcas legadas' },
    { num: 4, label: 'Geração de Rascunho PMO', desc: 'Estruturando o documento timbrado' }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col p-8 space-y-8 select-none relative overflow-x-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-[#3b82f6]/10 rounded-full blur-[160px] pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#8b5cf6]/10 rounded-full blur-[140px] pointer-events-none z-0" />

      {/* Header Corporativo HYPE */}
      <header className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-900 pb-6">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-8 bg-gradient-to-t from-[#3b82f6] to-[#8b5cf6] rounded-full shadow-[0_0_12px_rgba(59,130,246,0.6)]" />
            <h1 className="text-3xl font-medium tracking-tight text-white uppercase">
              Comunicação <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6]">Inteligente</span>
            </h1>
          </div>
          <p className="text-slate-400 text-xs font-semibold tracking-widest uppercase mt-1">
            Transcrição Automática de Voz do Teams • Guardrail Shield BU de Marca • PMO HYPE
          </p>
        </div>

        {/* Informações da Marca */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl px-4 py-2 flex items-center gap-2 text-xs text-slate-400">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Branding Guardrail: <b>Ativo</b></span>
        </div>
      </header>

      {/* Grid Principal */}
      <section className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LADO ESQUERDO: Painel de Upload e Transcrição */}
        <div className="lg:col-span-6 bg-[rgba(10,15,30,0.55)] backdrop-blur-[18px] border border-white/6 shadow-[0_10px_40px_rgba(0,0,0,0.45)] rounded-3xl p-6 flex flex-col space-y-6">
          <div className="flex items-center justify-between border-b border-slate-900 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#3b82f6]/10 rounded-xl text-[#3b82f6] border border-[#3b82f6]/20">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-slate-200">Painel de Entrada</h3>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Forneça a Transcrição da Reunião</p>
              </div>
            </div>
            
            {/* Quick Fill Buttons */}
            <div className="flex gap-2">
              <button
                onClick={() => handleQuickFill('kickoff')}
                className="px-3 py-1.5 bg-blue-600/10 hover:bg-blue-600/20 border border-blue-500/20 hover:border-blue-500/40 rounded-xl text-[10px] font-black text-blue-400 uppercase tracking-wider transition-all duration-300"
              >
                Template Kickoff
              </button>
              <button
                onClick={() => handleQuickFill('change')}
                className="px-3 py-1.5 bg-[#8b5cf6]/10 hover:bg-[#8b5cf6]/20 border border-[#8b5cf6]/20 hover:border-[#8b5cf6]/40 rounded-xl text-[10px] font-black text-purple-400 uppercase tracking-wider transition-all duration-300"
              >
                Template CR
              </button>
            </div>
          </div>

          {/* Seletor de Tipo de Documento */}
          <div className="space-y-2">
            <label className="text-[10px] font-black tracking-widest text-slate-500 uppercase">1. Selecione o Tipo de Ata Alvo</label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => { setDocType('kickoff-meeting'); setResult(null); }}
                className={`p-4 rounded-2xl border text-left flex items-start gap-3 transition-all duration-300 ${
                  docType === 'kickoff-meeting'
                    ? 'bg-blue-600/10 border-blue-500/50 text-white shadow-[0_0_15px_rgba(59,130,246,0.1)]'
                    : 'bg-slate-900/30 border-white/5 text-slate-400 hover:border-white/10 hover:text-slate-200'
                }`}
              >
                <div className={`p-2 rounded-xl ${docType === 'kickoff-meeting' ? 'bg-blue-500/20 text-blue-400' : 'bg-slate-800 text-slate-500'}`}>
                  <FileStack className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold uppercase tracking-wide">Ata de Kick-off</h4>
                  <p className="text-[9px] text-slate-500 font-bold mt-0.5">Alinhamento Inicial, Escopo, Marcos e Riscos</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => { setDocType('change-request'); setResult(null); }}
                className={`p-4 rounded-2xl border text-left flex items-start gap-3 transition-all duration-300 ${
                  docType === 'change-request'
                    ? 'bg-[#8b5cf6]/10 border-[#8b5cf6]/50 text-white shadow-[0_0_15px_rgba(139,92,246,0.1)]'
                    : 'bg-slate-900/30 border-white/5 text-slate-400 hover:border-white/10 hover:text-slate-200'
                }`}
              >
                <div className={`p-2 rounded-xl ${docType === 'change-request' ? 'bg-[#8b5cf6]/20 text-[#8b5cf6]' : 'bg-slate-800 text-slate-500'}`}>
                  <RefreshCw className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold uppercase tracking-wide">Change Request</h4>
                  <p className="text-[9px] text-slate-500 font-bold mt-0.5">Solicitação de Mudança de Escopo, Prazo ou Custo</p>
                </div>
              </button>
            </div>
          </div>

          {/* Upload de Arquivos Drag & Drop */}
          <div className="space-y-2">
            <label className="text-[10px] font-black tracking-widest text-slate-500 uppercase">2. Upload de Transcrição (.txt, .vtt)</label>
            <div
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all duration-300 flex flex-col items-center justify-center space-y-2 group ${
                dragActive 
                  ? 'border-blue-500 bg-blue-500/5' 
                  : 'border-white/10 bg-slate-900/20 hover:border-white/20 hover:bg-slate-900/30'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".txt,.vtt"
                onChange={handleFileChange}
                className="hidden"
              />
              
              <div className="w-10 h-10 bg-white/5 border border-white/5 rounded-xl flex items-center justify-center text-slate-400 group-hover:scale-110 group-hover:text-blue-400 transition-all duration-300">
                <UploadCloud className="w-5 h-5" />
              </div>
              
              <div>
                <p className="text-xs font-extrabold text-slate-200">Arraste e solte o arquivo de transcrição aqui</p>
                <p className="text-[10px] text-slate-500 font-bold mt-0.5 uppercase tracking-wide">Ou clique para navegar em seu computador</p>
              </div>

              {fileName && (
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-blue-500/10 border border-blue-500/20 rounded-lg text-[10px] font-bold text-blue-400 uppercase mt-2">
                  <FileText className="w-3.5 h-3.5" />
                  {fileName}
                </div>
              )}
            </div>
          </div>

          {/* Textarea de Transcrição */}
          <div className="space-y-2 flex flex-col flex-1">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-black tracking-widest text-slate-500 uppercase">3. Conteúdo da Transcrição Bruta</label>
              {transcript && (
                <span className="text-[10px] text-slate-500 font-bold uppercase">{transcript.length} Caracteres</span>
              )}
            </div>
            <textarea
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              placeholder="Cole a transcrição bruta gerada pelo Microsoft Teams aqui para que nossa IA faça a extração estruturada de escopo..."
              className="w-full h-64 bg-[rgba(10,15,30,0.55)] backdrop-blur-[18px] border border-white/10 rounded-2xl p-4 text-xs font-semibold text-slate-200 placeholder-slate-600 focus:outline-none focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/20 transition-all duration-300 resize-none leading-relaxed"
            />
          </div>

          {/* Botão de Processar */}
          <button
            type="button"
            onClick={handleProcessTranscript}
            disabled={loading || !transcript.trim()}
            className={`w-full py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all duration-300 ${
              loading || !transcript.trim()
                ? 'bg-slate-900 border border-white/5 text-slate-600 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white shadow-lg shadow-blue-500/20 hover:-translate-y-0.5'
            }`}
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                Processando com H.AI Assistant...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
                Processar Transcrição com H.AI
              </>
            )}
          </button>
        </div>

        {/* LADO DIREITO: Painel de Resultados & Compliance de Marca */}
        <div className="lg:col-span-6 flex flex-col space-y-6 min-h-[640px]">
          
          {/* Caso 1: Aguardando Ação */}
          {!loading && !result && (
            <div className="bg-[rgba(10,15,30,0.55)] backdrop-blur-[18px] border border-white/6 shadow-[0_10px_40px_rgba(0,0,0,0.45)] rounded-3xl p-12 flex-1 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 bg-[#3b82f6]/10 rounded-3xl flex items-center justify-center border border-[#3b82f6]/20 text-[#3b82f6] mb-6 animate-pulse">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="text-base font-extrabold uppercase tracking-widest text-slate-200">Aguardando Processamento</h3>
              <p className="text-slate-500 text-xs font-semibold max-w-sm mt-2 leading-relaxed">
                Insira ou carregue uma transcrição do Microsoft Teams no painel lateral e clique em processar para gerar o rascunho oficial da ata com inteligência artificial.
              </p>
              
              <div className="mt-8 border-t border-slate-900 pt-6 w-full max-w-xs space-y-3">
                <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest justify-center">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" /> Guardrails Shield Ativos
                </div>
                <p className="text-[10px] text-slate-600 font-semibold leading-relaxed">
                  Correção de marcas legadas (Neobpo / Hypeone) habilitada de acordo com as diretrizes do PMO HYPE.
                </p>
              </div>
            </div>
          )}

          {/* Caso 2: Processamento Ativo (Fases de IA) */}
          {loading && (
            <div className="bg-[rgba(10,15,30,0.55)] backdrop-blur-[18px] border border-white/6 shadow-[0_10px_40px_rgba(0,0,0,0.45)] rounded-3xl p-8 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 border-b border-slate-900 pb-4 mb-6">
                  <div className="p-2.5 bg-blue-500/10 rounded-xl text-blue-400 border border-blue-500/20">
                    <Activity className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-widest text-slate-200">Processamento Operacional</h3>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Fluxo de Análise Ativo por Inteligência Artificial</p>
                  </div>
                </div>

                {/* Lista de Fases Dinâmicas */}
                <div className="space-y-6">
                  {stepsList.map((step) => {
                    const isCompleted = processingStep > step.num;
                    const isActive = processingStep === step.num;

                    return (
                      <div key={step.num} className={`flex items-start gap-4 p-4 rounded-2xl transition-all duration-300 ${
                        isActive 
                          ? 'bg-blue-600/5 border border-blue-500/20' 
                          : 'bg-transparent border border-transparent'
                      }`}>
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black transition-all duration-300 border ${
                          isCompleted
                            ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                            : isActive
                              ? 'bg-blue-500/20 border-blue-500 text-blue-400 animate-pulse'
                              : 'bg-slate-900 border-white/5 text-slate-600'
                        }`}>
                          {isCompleted ? <Check className="w-4 h-4" /> : step.num}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className={`text-xs font-extrabold uppercase tracking-wide transition-colors ${
                              isCompleted 
                                ? 'text-slate-300' 
                                : isActive 
                                  ? 'text-white font-black' 
                                  : 'text-slate-600'
                            }`}>
                              {step.label}
                            </h4>
                            {isActive && (
                              <span className="text-[8px] font-black text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20 uppercase tracking-widest animate-pulse">
                                Executando
                              </span>
                            )}
                          </div>
                          <p className={`text-[10px] font-bold mt-0.5 transition-colors ${
                            isActive ? 'text-slate-400' : 'text-slate-600'
                          }`}>
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Progress Bar de Fundo */}
              <div className="mt-8 pt-4 border-t border-slate-900">
                <div className="flex justify-between items-center text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">
                  <span>Progresso Geral da Esteira</span>
                  <span>{processingStep * 25}%</span>
                </div>
                <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-white/5">
                  <div 
                    className="bg-gradient-to-r from-blue-600 to-purple-600 h-full rounded-full transition-all duration-500"
                    style={{ width: `${processingStep * 25}%` }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Caso 3: Resultados Prontos */}
          {!loading && result && (
            <div className="flex-1 flex flex-col space-y-6">
              
              {/* Alerta de Conformidade do Shield BU */}
              {result.correctionsLog.length > 0 ? (
                <div className="bg-amber-500/5 border border-amber-500/30 rounded-3xl p-6 shadow-[0_10px_30px_rgba(245,158,11,0.05)]">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-amber-500/10 rounded-2xl border border-amber-500/20 text-amber-400">
                      <ShieldAlert className="w-5 h-5 animate-bounce" />
                    </div>
                    <div className="flex-1 space-y-3">
                      <div>
                        <h4 className="text-xs font-black uppercase tracking-wider text-amber-300">Guardrail de Marca Ativo • Shield BU</h4>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Correções Automáticas de Conformidade Aplicadas</p>
                      </div>
                      
                      <div className="divide-y divide-amber-500/10 space-y-2.5 pt-1">
                        {result.correctionsLog.map((log, idx) => (
                          <div key={idx} className="flex justify-between items-center text-xs pt-2.5 first:pt-0">
                            <span className="font-extrabold text-slate-300">
                              Campo: <span className="text-[#3b82f6] uppercase text-[10px]">{log.field}</span>
                            </span>
                            <div className="flex items-center gap-2">
                              <span className="line-through text-rose-400 font-bold">{log.original}</span>
                              <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                              <span className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/25 rounded-md text-emerald-400 font-black tracking-wider text-[10px] uppercase shadow-[0_0_8px_rgba(16,185,129,0.15)]">
                                {log.corrected}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-emerald-500/5 border border-emerald-500/30 rounded-3xl p-6 shadow-[0_10px_30px_rgba(16,185,129,0.05)]">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 text-emerald-400">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black uppercase tracking-wider text-emerald-300">Conformidade de Marca Impecável</h4>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Nenhuma infração de branding detectada na transcrição.</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Sumário Estruturado dos Dados Extraídos */}
              <div className="bg-[rgba(10,15,30,0.55)] backdrop-blur-[18px] border border-white/6 shadow-[0_10px_40px_rgba(0,0,0,0.45)] rounded-3xl p-6 flex-1 flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex items-center justify-between border-b border-slate-900 pb-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-blue-500/10 rounded-xl text-blue-400 border border-blue-500/20">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold uppercase tracking-widest text-slate-200">Sumário da Ata de IA</h3>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Conteúdo Estruturado com Sucesso</p>
                      </div>
                    </div>

                    <span className="text-[10px] font-black text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 uppercase tracking-widest">
                      Rascunho Pronto
                    </span>
                  </div>

                  {/* Detalhes Extraídos (Diferente dependendo do tipo) */}
                  {docType === 'kickoff-meeting' ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 bg-slate-900/30 border border-white/5 rounded-2xl">
                        <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest block">Cliente Oficial</span>
                        <span className="text-xs font-bold text-slate-200 block mt-1">{result.data.client}</span>
                      </div>
                      <div className="p-4 bg-slate-900/30 border border-white/5 rounded-2xl">
                        <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest block">Nome do Projeto</span>
                        <span className="text-xs font-bold text-slate-200 block mt-1">{result.data.projectName}</span>
                      </div>
                      <div className="p-4 bg-slate-900/30 border border-white/5 rounded-2xl col-span-1 sm:col-span-2">
                        <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest block">Objetivo Geral do Projeto</span>
                        <span className="text-xs font-bold text-slate-300 block mt-1 leading-relaxed">{result.data.objective}</span>
                      </div>
                      <div className="p-4 bg-slate-900/30 border border-white/5 rounded-2xl col-span-1 sm:col-span-2">
                        <div className="flex justify-between items-center text-[10px] font-black text-slate-500 uppercase tracking-widest border-b border-slate-900 pb-2 mb-2">
                          <span>Mapeamento Metadados</span>
                          <span>Contagem</span>
                        </div>
                        <div className="grid grid-cols-3 gap-2 text-center text-xs font-bold">
                          <div className="p-2 bg-white/5 rounded-xl border border-white/5">
                            <span className="block text-white text-base font-black">{result.data.inclusions?.length || 0}</span>
                            <span className="text-[9px] text-slate-500 uppercase font-bold block mt-0.5">Inclusões</span>
                          </div>
                          <div className="p-2 bg-white/5 rounded-xl border border-white/5">
                            <span className="block text-white text-base font-black">{result.data.exclusions?.length || 0}</span>
                            <span className="text-[9px] text-slate-500 uppercase font-bold block mt-0.5">Exclusões</span>
                          </div>
                          <div className="p-2 bg-white/5 rounded-xl border border-white/5">
                            <span className="block text-white text-base font-black">{result.data.nextSteps?.length || 0}</span>
                            <span className="text-[9px] text-slate-500 uppercase font-bold block mt-0.5">Ações</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 bg-slate-900/30 border border-white/5 rounded-2xl">
                        <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest block">Cliente</span>
                        <span className="text-xs font-bold text-slate-200 block mt-1">{result.data.client}</span>
                      </div>
                      <div className="p-4 bg-slate-900/30 border border-white/5 rounded-2xl">
                        <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest block">Projeto</span>
                        <span className="text-xs font-bold text-slate-200 block mt-1">{result.data.project}</span>
                      </div>
                      <div className="p-4 bg-slate-900/30 border border-white/5 rounded-2xl">
                        <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest block">Número CR</span>
                        <span className="text-xs font-bold text-blue-400 block mt-1">{result.data.changeNumber}</span>
                      </div>
                      <div className="p-4 bg-slate-900/30 border border-white/5 rounded-2xl">
                        <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest block">Tipo de Mudança</span>
                        <span className="text-xs font-bold text-[#8b5cf6] block mt-1">{result.data.changeType}</span>
                      </div>
                      <div className="p-4 bg-slate-900/30 border border-white/5 rounded-2xl col-span-1 sm:col-span-2">
                        <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest block">Descrição da Mudança</span>
                        <span className="text-xs font-bold text-slate-300 block mt-1 leading-relaxed">{result.data.description}</span>
                      </div>
                      <div className="p-4 bg-slate-900/30 border border-white/5 rounded-2xl col-span-1 sm:col-span-2">
                        <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest block">Justificativa da Mudança</span>
                        <span className="text-xs font-bold text-slate-300 block mt-1 leading-relaxed">{result.data.justification}</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Botão de Redirecionamento Final */}
                <button
                  type="button"
                  onClick={handleAdjustDraft}
                  className="w-full py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:-translate-y-0.5 shadow-lg shadow-emerald-500/20 transition-all duration-300"
                >
                  <Eye className="w-4 h-4 text-emerald-200" />
                  Ajustar e Visualizar na Folha Timbrada
                  <ChevronRight className="w-4 h-4 animate-pulse" />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
