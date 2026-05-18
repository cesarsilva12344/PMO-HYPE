'use client';

import { useState, useEffect } from 'react';
import PageTemplate from '../../components/PageTemplate';
import {
  Zap,
  Copy,
  Search,
  Sparkles,
  FileText,
  ShieldCheck,
  AlertCircle,
  Heart,
  X,
  Check,
  Play,
  Bookmark,
  ExternalLink
} from 'lucide-react';

interface Prompt {
  id: string;
  category: 'GOVERNANÇA' | 'PLANEJAMENTO' | 'RISCOS' | 'DOCUMENTAÇÃO';
  title: string;
  description: string;
  template: string;
  tags: string[];
  icon: any;
  color: string;
  bg: string;
  glow: string;
}

const promptCards: Prompt[] = [
  {
    id: 'audit_project',
    category: 'GOVERNANÇA',
    title: 'Auditoria de Conformidade',
    description: 'Analisa o alinhamento de um projeto com padrões regulatórios corporativos (SOX, LGPD).',
    template: 'Por favor, atue como Auditor de Governança da Neohype. Analise a conformidade do projeto {project_name} com a norma {compliance_standard}. Identifique potenciais desvios e sugira ações corretivas.',
    tags: ['SOX', 'LGPD', 'Compliance'],
    icon: ShieldCheck,
    color: 'text-emerald-400 border-emerald-500/20',
    bg: 'bg-emerald-400/10',
    glow: 'from-emerald-500/10 to-transparent'
  },
  {
    id: 'sprint_structure',
    category: 'PLANEJAMENTO',
    title: 'Planejamento de Sprint H.AI',
    description: 'Estrutura metas e entregáveis de sprints a partir de um grande objetivo de projeto.',
    template: 'Como Gerente de Projetos Neohype, ajude-me a estruturar o planejamento de sprints para alcançar o objetivo: {project_goal}. A duração das sprints será de {sprint_duration}. Forneça uma lista de histórias de usuário e critérios de aceitação.',
    tags: ['Scrum', 'Agile', 'Sprint'],
    icon: Sparkles,
    color: 'text-purple-400 border-purple-500/20',
    bg: 'bg-purple-400/10',
    glow: 'from-purple-500/10 to-transparent'
  },
  {
    id: 'risk_matrix',
    category: 'RISCOS',
    title: 'Plano de Mitigação de Riscos',
    description: 'Desenvolve 3 estratégias de mitigação baseadas em diretrizes organizacionais com responsáveis.',
    template: 'Dado o risco identificado no projeto Neohype: \'{risk_description}\' com nível de impacto avaliado como {impact_level}. Desenvolva 3 estratégias de mitigação baseadas em diretrizes organizacionais e indique quem deve ser o stakeholder responsável.',
    tags: ['PMI', 'Riscos', 'Mitigação'],
    icon: AlertCircle,
    color: 'text-red-400 border-red-500/20',
    bg: 'bg-red-400/10',
    glow: 'from-red-500/10 to-transparent'
  },
  {
    id: 'status_report',
    category: 'DOCUMENTAÇÃO',
    title: 'Status Report Executivo',
    description: 'Transforma tópicos soltos de avanço em um e-mail refinado para diretores e stakeholders.',
    template: 'Gere um Status Report executivo premium para o projeto {project_name}. Realizações desta semana: {accomplishments}. Próximos passos planejados: {next_steps}. Mantenha um tom executivo, formal e focado nos pilares de excelência da Neohype.',
    tags: ['Executivo', 'Report', 'Comunicação'],
    icon: FileText,
    color: 'text-blue-400 border-blue-500/20',
    bg: 'bg-blue-400/10',
    glow: 'from-blue-500/10 to-transparent'
  },
  {
    id: 'sla_alignment',
    category: 'GOVERNANÇA',
    title: 'Auditoria de SLA de Projeto',
    description: 'Avalia métricas operacionais reais e as confronta com as metas do SLA organizacional.',
    template: 'Analise os tempos de resposta de atendimento do projeto {project_name}. Os tempos atuais são: {response_times}. Avalie se estamos dentro do SLA corporativo de {sla_target} e proponha melhorias se necessário.',
    tags: ['SLA', 'KPI', 'Métricas'],
    icon: ShieldCheck,
    color: 'text-amber-400 border-amber-500/20',
    bg: 'bg-amber-400/10',
    glow: 'from-amber-500/10 to-transparent'
  },
  {
    id: 'resource_estimation',
    category: 'PLANEJAMENTO',
    title: 'Dimensionamento de Recursos',
    description: 'Estima a alocação de especialistas ideal baseada no domínio e prazos de entrega.',
    template: 'Monte uma planilha conceitual de recursos humanos necessária para um projeto Neohype focado em {project_domain}. Considere o prazo total de {project_deadline} meses e sugira perfis ideais de equipe.',
    tags: ['Alocação', 'RH', 'Escopo'],
    icon: Zap,
    color: 'text-pink-400 border-pink-500/20',
    bg: 'bg-pink-400/10',
    glow: 'from-pink-500/10 to-transparent'
  }
];

export default function PromptsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [selectedPrompt, setSelectedPrompt] = useState<Prompt | null>(null);
  const [variablesValues, setVariablesValues] = useState<Record<string, string>>({});
  const [copiedPromptId, setCopiedPromptId] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const storedFavorites = localStorage.getItem('pmo-prompts-favorites');
    if (storedFavorites) {
      try {
        setFavorites(JSON.parse(storedFavorites));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const newFavorites = { ...favorites, [id]: !favorites[id] };
    setFavorites(newFavorites);
    localStorage.setItem('pmo-prompts-favorites', JSON.stringify(newFavorites));
  };

  const getVariables = (template: string) => {
    const regex = /\{([^}]+)\}/g;
    const matches: string[] = [];
    let match;
    while ((match = regex.exec(template)) !== null) {
      if (!matches.includes(match[1])) {
        matches.push(match[1]);
      }
    }
    return matches;
  };

  const handleSelectPrompt = (prompt: Prompt) => {
    setSelectedPrompt(prompt);
    const vars = getVariables(prompt.template);
    const initialValues: Record<string, string> = {};
    vars.forEach(v => {
      initialValues[v] = '';
    });
    setVariablesValues(initialValues);
  };

  const handleInputChange = (variable: string, val: string) => {
    setVariablesValues(prev => ({ ...prev, [variable]: val }));
  };

  const getCompiledText = (template: string, values: Record<string, string>) => {
    let result = template;
    Object.entries(values).forEach(([key, val]) => {
      result = result.replaceAll(`{${key}}`, val || `{${key}}`);
    });
    return result;
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedPromptId(id);
    setTimeout(() => setCopiedPromptId(null), 2000);
  };

  const handleSimulate = (text: string) => {
    setSelectedPrompt(null);
    const event = new CustomEvent('hai-assistant-send', { detail: { text } });
    window.dispatchEvent(event);
  };

  const getFriendlyLabel = (key: string) => {
    return key
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const isTextarea = (key: string) => {
    const longFields = ['accomplishments', 'risk_description', 'project_goal', 'response_times'];
    return longFields.includes(key);
  };

  const renderPreviewText = (template: string, values: Record<string, string>) => {
    const parts = [];
    const regex = /\{([^}]+)\}/g;
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(template)) !== null) {
      const varName = match[1];
      const textBefore = template.substring(lastIndex, match.index);
      if (textBefore) parts.push(<span key={`text-${lastIndex}`}>{textBefore}</span>);

      const value = values[varName];
      if (value) {
        parts.push(
          <strong key={`var-${match.index}`} className="text-white bg-blue-600/30 px-2 py-0.5 rounded border border-blue-500/25 font-bold transition-all mx-0.5">
            {value}
          </strong>
        );
      } else {
        parts.push(
          <strong key={`placeholder-${match.index}`} className="text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/25 font-black uppercase tracking-wider text-[10px] animate-pulse mx-0.5">
            {`{${varName}}`}
          </strong>
        );
      }

      lastIndex = regex.lastIndex;
    }

    if (lastIndex < template.length) {
      parts.push(<span key={`text-end`}>{template.substring(lastIndex)}</span>);
    }

    return <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap text-left">{parts}</p>;
  };

  const filteredPrompts = promptCards.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = activeCategory === 'ALL' || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const totalPrompts = promptCards.length;
  const activeCount = promptCards.length; // Simulação
  const popularPrompt = "Status Report Executivo";
  const favoritesCount = Object.values(favorites).filter(Boolean).length;

  return (
    <PageTemplate title="Central de Prompts">
      <div className="w-full flex flex-col items-stretch text-left space-y-8">
        
        {/* Contadores e Métricas Premium Neohype */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {/* Card 1 */}
          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 p-6 rounded-3xl relative overflow-hidden group hover:border-slate-700 transition-all duration-300">
            <div className="absolute -right-8 -top-8 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-colors" />
            <span className="text-xs font-bold text-slate-500 tracking-wider block uppercase mb-1">Total de Prompts</span>
            <div className="text-3xl font-black text-white flex items-baseline gap-1.5">
              <span>{totalPrompts}</span>
              <span className="text-xs font-semibold text-slate-400">Engenharias</span>
            </div>
            <p className="text-xs text-slate-500 mt-2">Biblioteca corporativa ativa</p>
          </div>

          {/* Card 2 */}
          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 p-6 rounded-3xl relative overflow-hidden group hover:border-slate-700 transition-all duration-300">
            <div className="absolute -right-8 -top-8 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-colors" />
            <span className="text-xs font-bold text-slate-500 tracking-wider block uppercase mb-1">Status do Motor</span>
            <div className="text-3xl font-black text-emerald-400 flex items-baseline gap-1.5">
              <span>{activeCount}/{totalPrompts}</span>
              <span className="text-xs font-semibold text-emerald-500/80">Ativos</span>
            </div>
            <p className="text-xs text-slate-500 mt-2">100% dos modelos integrados</p>
          </div>

          {/* Card 3 */}
          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 p-6 rounded-3xl relative overflow-hidden group hover:border-slate-700 transition-all duration-300">
            <div className="absolute -right-8 -top-8 w-24 h-24 bg-purple-500/5 rounded-full blur-2xl group-hover:bg-purple-500/10 transition-colors" />
            <span className="text-xs font-bold text-slate-500 tracking-wider block uppercase mb-1">Mais Utilizado</span>
            <div className="text-lg font-black text-white truncate mt-1.5" title={popularPrompt}>
              {popularPrompt}
            </div>
            <p className="text-xs text-slate-500 mt-2">Frequência diária elevada</p>
          </div>

          {/* Card 4 */}
          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 p-6 rounded-3xl relative overflow-hidden group hover:border-slate-700 transition-all duration-300">
            <div className="absolute -right-8 -top-8 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl group-hover:bg-amber-500/10 transition-colors" />
            <span className="text-xs font-bold text-slate-500 tracking-wider block uppercase mb-1">Favoritos Salvos</span>
            <div className="text-3xl font-black text-amber-400 flex items-baseline gap-1.5">
              <span>{favoritesCount}</span>
              <span className="text-xs font-semibold text-slate-400">Salvos</span>
            </div>
            <p className="text-xs text-slate-500 mt-2">Acesso rápido parametrizado</p>
          </div>
        </div>

        {/* Barra de Busca e Filtros Dinâmicos */}
        <div className="bg-slate-900/35 border border-slate-800/80 p-6 rounded-3xl flex flex-col lg:flex-row gap-6 items-stretch lg:items-center justify-between w-full">
          {/* Campo de Busca */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Buscar por título, descrição ou tags..."
              className="w-full pl-12 pr-4 py-3 bg-slate-950 border border-slate-800 rounded-2xl text-sm text-white focus:border-blue-500/60 outline-none transition-all duration-200"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Abas de Categorias */}
          <div className="flex flex-wrap gap-1.5 p-1 bg-slate-950 border border-slate-800/80 rounded-2xl">
            {[
              { id: 'ALL', label: 'Todos' },
              { id: 'GOVERNANÇA', label: 'Governança' },
              { id: 'PLANEJAMENTO', label: 'Planejamento' },
              { id: 'RISCOS', label: 'Riscos' },
              { id: 'DOCUMENTAÇÃO', label: 'Documentação' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 ${
                  activeCategory === tab.id
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/15'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid de Cards de Prompts */}
        {filteredPrompts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
            {filteredPrompts.map(prompt => {
              const IconComp = prompt.icon;
              const isFav = !!favorites[prompt.id];
              return (
                <div
                  key={prompt.id}
                  onClick={() => handleSelectPrompt(prompt)}
                  className="group bg-slate-900/40 border border-slate-800/60 p-6 rounded-[28px] hover:border-blue-500/40 transition-all duration-300 relative overflow-hidden flex flex-col items-start cursor-pointer hover:shadow-xl hover:shadow-blue-500/[0.02]"
                >
                  {/* Decorative Glow */}
                  <div className={`absolute -bottom-16 -right-16 w-32 h-32 bg-gradient-to-br ${prompt.glow} blur-[45px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                  {/* Header do Card */}
                  <div className="flex items-center justify-between w-full mb-5">
                    <div className={`p-3.5 ${prompt.bg} ${prompt.color} rounded-2xl`}>
                      <IconComp className="w-5 h-5" />
                    </div>
                    <button
                      onClick={(e) => toggleFavorite(prompt.id, e)}
                      className={`p-2.5 rounded-xl border border-slate-800 hover:border-slate-700/80 transition-all duration-200 ${
                        isFav 
                          ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' 
                          : 'text-slate-500 hover:text-slate-300'
                      }`}
                      title={isFav ? "Remover dos favoritos" : "Adicionar aos favoritos"}
                    >
                      <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  {/* Categoria */}
                  <span className="text-[10px] font-black tracking-widest text-slate-500 uppercase mb-2">
                    {prompt.category}
                  </span>

                  {/* Título */}
                  <h3 className="text-base font-bold text-white mb-2.5 group-hover:text-blue-400 transition-colors">
                    {prompt.title}
                  </h3>

                  {/* Descrição */}
                  <p className="text-slate-400 text-xs leading-relaxed mb-6 flex-grow">
                    {prompt.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {prompt.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="text-[9px] font-bold bg-slate-950 text-slate-400 px-2.5 py-1 rounded-lg border border-slate-800/80">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Footer Actions */}
                  <div className="flex gap-2.5 w-full mt-auto pt-4 border-t border-slate-800/40">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCopy(prompt.template, prompt.id);
                      }}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-xl text-[10px] font-bold text-slate-300 uppercase tracking-wider transition-all"
                    >
                      {copiedPromptId === prompt.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400">Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => handleSelectPrompt(prompt)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-blue-600 hover:bg-blue-500 rounded-xl text-[10px] font-bold text-white uppercase tracking-wider transition-all shadow-md shadow-blue-600/10 hover:shadow-blue-500/20"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Parametrizar</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-slate-900/20 border border-slate-800/60 rounded-[32px] p-16 flex flex-col items-center justify-center text-center w-full">
            <div className="w-16 h-16 bg-slate-800/50 rounded-2xl flex items-center justify-center mb-6 text-slate-500">
              <Bookmark className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Nenhum prompt encontrado</h3>
            <p className="text-slate-400 text-xs max-w-sm leading-relaxed">
              Não encontramos nenhum prompt correspondente aos filtros atuais. Tente alterar os termos de busca ou selecionar outra categoria.
            </p>
          </div>
        )}

        {/* Caixa Informativa Neohype */}
        <div className="bg-blue-600/5 border border-blue-500/15 p-8 rounded-[36px] flex flex-col md:flex-row items-center gap-6 w-full text-left">
          <div className="w-16 h-16 bg-blue-600/10 border border-blue-500/30 rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-blue-600/5">
            <Zap className="w-7 h-7 text-blue-400" />
          </div>
          <div className="flex-1">
            <h4 className="text-lg font-bold text-white mb-1.5 flex items-center gap-2">
              H.AI Command Center 
              <span className="text-[10px] font-black uppercase bg-blue-600 text-white px-2 py-0.5 rounded-full tracking-wider">Premium</span>
            </h4>
            <p className="text-slate-400 text-xs leading-relaxed max-w-3xl">
              Estes templates de prompt são otimizados para a governança e auditoria da **Neohype**. Você pode preencher os parâmetros na barra lateral para copiar o comando estruturado ou simular a resposta imediata do **H.AI** integrado ao seu ecossistema.
            </p>
          </div>
        </div>

        {/* Drawer Lateral de Parametrização Interativo */}
        {selectedPrompt && (
          <>
            {/* Backdrop */}
            <div
              onClick={() => setSelectedPrompt(null)}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 transition-opacity duration-300 animate-in fade-in"
            />

            {/* Content Drawer Box */}
            <div className="fixed right-0 top-0 bottom-0 w-full max-w-lg bg-slate-900 border-l border-slate-800/80 p-8 shadow-2xl z-50 flex flex-col justify-between overflow-hidden animate-in slide-in-from-right duration-300 text-left">
              {/* Header */}
              <div>
                <button
                  onClick={() => setSelectedPrompt(null)}
                  className="absolute top-6 right-6 p-2.5 rounded-xl bg-slate-800/60 hover:bg-slate-700/80 text-slate-400 hover:text-white transition-all border border-slate-700/40"
                >
                  <X className="w-4.5 h-4.5" />
                </button>

                <div className="flex items-center gap-2.5 mb-2">
                  <span className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-lg bg-slate-950 text-slate-400 border border-slate-850`}>
                    {selectedPrompt.category}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-white leading-tight">
                  {selectedPrompt.title}
                </h2>
                <p className="text-slate-400 text-xs mt-1.5">
                  Preencha as variáveis abaixo para gerar e simular o prompt corporativo.
                </p>
              </div>

              {/* Formulário de Variáveis Dinâmicas */}
              <div className="flex-1 my-6 space-y-5 overflow-y-auto pr-2 custom-scrollbar">
                {getVariables(selectedPrompt.template).map(variable => (
                  <div key={variable} className="flex flex-col space-y-1.5">
                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-wider flex items-center justify-between">
                      <span>{getFriendlyLabel(variable)}</span>
                      <span className="text-[9px] text-slate-500 font-bold lowercase">@{variable}</span>
                    </label>
                    {isTextarea(variable) ? (
                      <textarea
                        value={variablesValues[variable] || ''}
                        onChange={e => handleInputChange(variable, e.target.value)}
                        placeholder={`Descreva ou insira os dados de ${getFriendlyLabel(variable).toLowerCase()}...`}
                        rows={3}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-655 focus:border-blue-500/60 outline-none transition-all resize-none"
                      />
                    ) : (
                      <input
                        type="text"
                        value={variablesValues[variable] || ''}
                        onChange={e => handleInputChange(variable, e.target.value)}
                        placeholder={`Digite ${getFriendlyLabel(variable).toLowerCase()}...`}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-655 focus:border-blue-500/60 outline-none transition-all"
                      />
                    )}
                  </div>
                ))}

                {/* Seção Live Preview Premium */}
                <div className="flex flex-col space-y-2 mt-2">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Visualização em Tempo Real</span>
                  <div className="bg-slate-950/70 border border-slate-800/80 rounded-2xl p-5 relative min-h-[100px] flex items-start justify-start">
                    {renderPreviewText(selectedPrompt.template, variablesValues)}
                  </div>
                </div>
              </div>

              {/* Botões de Ações do Drawer */}
              <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-slate-800/80 mt-auto">
                <button
                  onClick={() => handleCopy(getCompiledText(selectedPrompt.template, variablesValues), selectedPrompt.id)}
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-xl text-xs font-bold text-white uppercase tracking-wider transition-all"
                >
                  {copiedPromptId === selectedPrompt.id ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span className="text-emerald-400">Prompt Copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copiar Parametrizado</span>
                    </>
                  )}
                </button>
                <button
                  onClick={() => handleSimulate(getCompiledText(selectedPrompt.template, variablesValues))}
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-lg shadow-blue-600/20 hover:shadow-blue-500/35"
                >
                  <Play className="w-4 h-4 fill-current animate-pulse" />
                  <span>Simular no H.AI</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60 ml-0.5" />
                </button>
              </div>
            </div>
          </>
        )}

      </div>
    </PageTemplate>
  );
}
