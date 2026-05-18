export interface Prompt {
  id: string;
  category: string;
  title: string;
  description: string;
  template: string;
}

export const promptCategories = [
  "Governança & Riscos",
  "Escopo & Requisitos",
  "Prazos & Cronogramas",
  "Comunicação & Stakeholders",
  "Qualidade & Auditoria",
  "Encerramento & Lições Aprendidas"
];

export const promptsData: Prompt[] = [
  // 1. Governança & Riscos (20 Prompts)
  {
    id: "gov-1",
    category: "Governança & Riscos",
    title: "Análise de Risco Regulatório SOX",
    description: "Avalia o impacto de um risco regulatório em controles internos financeiros de acordo com as normas SOX.",
    template: "Você é um analista de governança sênior. Avalie o risco operacional [Risco] associado ao projeto [Projeto] da BU [BU]. Determine o impacto financeiro potencial, os controles internos que podem ser comprometidos de acordo com as normas SOX, e sugira 3 ações de controle compensatório para mitigar o cenário de [Cenario]."
  },
  {
    id: "gov-2",
    category: "Governança & Riscos",
    title: "Plano de Mitigação de Riscos de TI",
    description: "Cria um plano de mitigação completo para vulnerabilidades críticas de infraestrutura de TI.",
    template: "Elabore um plano de mitigação robusto para o risco [RiscoTecnico] no projeto [Projeto]. O impacto estimado na infraestrutura é [Impacto]. Forneça ações imediatas, planos de contingência em caso de falha de segurança, e defina o papel do responsável [Responsavel] no processo de escalonamento."
  },
  {
    id: "gov-3",
    category: "Governança & Riscos",
    title: "Matriz de Riscos de Negócio",
    description: "Desenvolve uma matriz de riscos detalhada com probabilidade e impacto para a gerência executiva.",
    template: "Gere uma análise para a Matriz de Riscos do projeto [Projeto]. O risco identificado é [DescricaoRisco], com probabilidade de ocorrência avaliada como [Probabilidade] e impacto classificado como [Impacto]. Detalhe as causas raízes e descreva a estratégia de resposta recomendada (Evitar, Mitigar, Transferir ou Aceitar)."
  },
  {
    id: "gov-4",
    category: "Governança & Riscos",
    title: "Fluxo de Escalonamento de Incidentes",
    description: "Estrutura as etapas de notificação e tomada de decisão diante de falhas de alta prioridade.",
    template: "Defina o fluxo de escalonamento e comunicação para o incidente [Incidente] no projeto [Projeto]. Especifique o tempo máximo de resposta para cada nível hierárquico, desde a equipe técnica sob liderança de [Responsavel] até a diretoria executiva liderada por [Diretoria]."
  },
  {
    id: "gov-5",
    category: "Governança & Riscos",
    title: "Análise Preventiva de Gargalos de Equipe",
    description: "Avalia os riscos de sobrecarga ou perda de membros-chave na equipe operacional.",
    template: "Analise o risco de capacidade e turnover da equipe no projeto [Projeto]. Considere a possível ausência do recurso crítico [RecursoChave] durante a fase de [Fase]. Desenvolva um plano de transferência de conhecimento rápido e a contratação/alocação de um recurso reserva em menos de [Dias] dias."
  },
  {
    id: "gov-6",
    category: "Governança & Riscos",
    title: "Auditoria Preventiva LGPD",
    description: "Garante a conformidade técnica e jurídica dos fluxos de dados de clientes na plataforma corporativa.",
    template: "Atue como encarregado de dados (DPO) na Neohype. Analise os fluxos de dados do projeto [Projeto] com foco na conformidade com a LGPD. Identifique possíveis vulnerabilidades na coleta e processamento de dados do tipo [TipoDados] e prescreva medidas de criptografia e anonimização necessárias."
  },
  {
    id: "gov-7",
    category: "Governança & Riscos",
    title: "Plano de Continuidade de Negócios (PCN)",
    description: "Cria diretrizes operacionais de recuperação rápida após desastres de TI ou operacionais.",
    template: "Estruture um plano de continuidade de negócios (PCN) para o sistema [Sistema] no escopo do projeto [Projeto]. Em caso de queda crítica ou indisponibilidade de [RecursoCritico], especifique o Objetivo de Tempo de Recuperação (RTO) máximo de [RTO] e as ações prioritárias para restaurar a operação."
  },
  {
    id: "gov-8",
    category: "Governança & Riscos",
    title: "Avaliação de Risco de Terceiros",
    description: "Analisa a confiabilidade, conformidade e dependência de fornecedores externos críticos.",
    template: "Avalie o risco operacional associado ao fornecedor externo [Fornecedor] contratado para fornecer [Servico] no projeto [Projeto]. Avalie os riscos de atraso de entrega na fase de [Fase] e defina as cláusulas de penalização (SLA) exigíveis contratualmente."
  },
  {
    id: "gov-9",
    category: "Governança & Riscos",
    title: "Auditoria de Governança Cloud",
    description: "Verifica a segurança, permissões e gastos excessivos na arquitetura em nuvem pública.",
    template: "Realize uma auditoria nos acessos e recursos de nuvem do projeto [Projeto]. A arquitetura atual utiliza [CloudProvider] e consome cerca de [Gasto] por mês. Proponha políticas de governança para restringir o privilégio de criação de instâncias e sugira 3 ações de otimização de custo (FinOps)."
  },
  {
    id: "gov-10",
    category: "Governança & Riscos",
    title: "Gerenciamento de Mudança e Resistência",
    description: "Desenvolve planos de engajamento para reduzir a resistência das equipes frente a novas tecnologias.",
    template: "Elabore uma estratégia de gestão de mudança organizacional (MOC) para a implantação da ferramenta [Ferramenta] no projeto [Projeto]. Aborde as dores da equipe de [Area] que atualmente resiste à mudança devido a [MotivoResistencia], planejando workshops semanais de aculturamento operados por [Facilitador]."
  },
  {
    id: "gov-11",
    category: "Governança & Riscos",
    title: "Checklist de Segurança Owasp",
    description: "Aplica regras de proteção OWASP TOP-10 na esteira de desenvolvimento de software.",
    template: "Crie um checklist de segurança pré-produção sob a ótica OWASP para o novo módulo [Modulo] no projeto [Projeto]. Exija validação de dados de entrada, proteção contra injeções SQL na tabela de [Tabela], controle de sessão robusto e proteção contra vazamento de metadados operacionais."
  },
  {
    id: "gov-12",
    category: "Governança & Riscos",
    title: "Análise de Risco Reputacional",
    description: "Analisa os impactos na imagem pública da empresa em caso de atrasos críticos ou falhas operacionais.",
    template: "Analise o risco de imagem pública da Neohype se a entrega [Entrega] falhar no projeto [Projeto] operado para o cliente [Cliente]. Desenvolva estratégias de relações públicas preventivas em conjunto com a BU [BU] e mapeie canais de contingência de suporte ao cliente."
  },
  {
    id: "gov-13",
    category: "Governança & Riscos",
    title: "Estudo de Viabilidade Financeira (CAPEX/OPEX)",
    description: "Analisa o retorno financeiro do projeto confrontando despesas de capital e operacionais.",
    template: "Desenvolva uma nota executiva de governança financeira para aprovação do orçamento do projeto [Projeto]. Detalhe o valor total em CAPEX de [CAPEX] e OPEX projetado em [OPEX] por ano. Calcule o tempo de Payback estimado em [Meses] meses e defina os limites de tolerância de variação de custos."
  },
  {
    id: "gov-14",
    category: "Governança & Riscos",
    title: "Matriz de Decisão Executiva (Trade-offs)",
    description: "Estrutura decisões complexas pesando escopo, prazo e custo sob a perspectiva do cliente.",
    template: "Crie uma matriz de decisão analítica para o projeto [Projeto]. O cliente deseja incluir um novo requisito crítico de [RequisitoNovo], mas o cronograma está no limite do prazo [PrazoOriginal]. Avalie 3 cenários alternativos balanceando impacto financeiro de [CustoAdicional] e atrasos potenciais."
  },
  {
    id: "gov-15",
    category: "Governança & Riscos",
    title: "Auditoria de Licenciamento de Software",
    description: "Previne multas e inconformidades jurídicas auditando dependências de código aberto e pagas.",
    template: "Realize um levantamento e análise de riscos de licenciamento para as bibliotecas de terceiros utilizadas no repositório [Repositorio] do projeto [Projeto]. Garanta que não existam dependências do tipo GPL em módulos comerciais e recomende alternativas corporativas seguras sob licença MIT ou Apache."
  },
  {
    id: "gov-16",
    category: "Governança & Riscos",
    title: "Definição de KRI (Key Risk Indicators)",
    description: "Estabelece métricas quantitativas de risco de alerta antecipado para controle executivo.",
    template: "Defina 5 Indicadores Chave de Risco (KRIs) quantitativos para o projeto [Projeto]. Vincule cada indicador a limites de tolerância (Verde, Amarelo e Vermelho), por exemplo, desvio de escopo medido por [MetricaEscopo] e tempo médio de correção de bugs urgentes acima de [Horas] horas."
  },
  {
    id: "gov-17",
    category: "Governança & Riscos",
    title: "Revisão de SLA e Penalidades de Contratos",
    description: "Analisa contratos vigentes para alinhar acordos de nível de serviço com as BUs operacionais.",
    template: "Analise a cláusula de SLA e o quadro de penalidades técnicas do projeto [Projeto] firmado com o parceiro [Parceiro]. Em caso de descumprimento do indicador de [Indicador], detalhe a multa diária aplicável de [Multa] e determine as providências de governança operacional."
  },
  {
    id: "gov-18",
    category: "Governança & Riscos",
    title: "Plano de Mitigação de Variação Cambial",
    description: "Cria estratégias de hedge e renegociação para projetos globais dependentes de moedas fortes.",
    template: "Elabore um plano de ação para governar os custos em dólares/euros do projeto [Projeto] de orçamento global estimado em [OrcamentoTotal]. O risco de desvalorização cambial pode estourar as margens planejadas. Proponha ações preventivas de trava cambial ou repactuação contratual com [Cliente]."
  },
  {
    id: "gov-19",
    category: "Governança & Riscos",
    title: "Controle de Acessos Privilegiados (PAM)",
    description: "Modela regras estritas de concessão de acessos à infraestrutura crítica de dados do cliente.",
    template: "Formule a política de governança de identidade e acesso privilegiado para a base de produção do projeto [Projeto]. Detalhe o processo de autenticação multifator (MFA), aprovação em dois níveis por [Aprovador] e expiração automática dos acessos temporários de consultores terceirizados após [Horas] horas."
  },
  {
    id: "gov-20",
    category: "Governança & Riscos",
    title: "Análise de Risco Geopolítico e Logístico",
    description: "Avalia a fragilidade de cadeias globais de suprimentos ou data centers fora do território nacional.",
    template: "Avalie o risco geopolítico e logístico de processar informações corporativas críticas do projeto [Projeto] no data center remoto de [Localizacao]. Proponha um plano de contingência para espelhamento e replicação em servidores locais sediados no Brasil para garantir conformidade e soberania digital nacional."
  },

  // 2. Escopo & Requisitos (20 Prompts)
  {
    id: "esc-1",
    category: "Escopo & Requisitos",
    title: "Elaboração de EAP Detalhada",
    description: "Cria a Estrutura Analítica do Projeto dividindo o escopo em pacotes de trabalho gerenciáveis.",
    template: "Atue como arquiteto de negócios. Elabore a Estrutura Analítica de Projeto (EAP/WBS) para o projeto [Projeto] da BU [BU]. Divida o escopo global em 4 fases principais e detalhe pelo menos 3 pacotes de trabalho técnicos para a fase prioritária de [FasePrioritaria]."
  },
  {
    id: "esc-2",
    category: "Escopo & Requisitos",
    title: "Especificação de Requisitos Funcionais",
    description: "Cria a descrição técnica dos comportamentos fundamentais esperados em um novo sistema.",
    template: "Escreva a especificação técnica de requisitos funcionais de alta granularidade para o novo módulo [Modulo] no projeto [Projeto]. Use o padrão clássico: 'Como usuário do tipo [TipoUsuario], desejo [Acao] para que possa [ObjetivoNegocio]' e inclua regras de validação."
  },
  {
    id: "esc-3",
    category: "Escopo & Requisitos",
    title: "Definição de Requisitos Não-Funcionais",
    description: "Especifica restrições arquiteturais como latência, desempenho, segurança e disponibilidade.",
    template: "Descreva os requisitos não-funcionais (RNFs) essenciais para a aplicação [Aplicacao] integrada no projeto [Projeto]. Foque nas metas de desempenho com tempo de resposta de APIs abaixo de [Milisegundos]ms sob carga de [UsuariosSimultaneos] conexões ativas simultâneas."
  },
  {
    id: "esc-4",
    category: "Escopo & Requisitos",
    title: "Controle de Escopo e Evitação de Scope Creep",
    description: "Desenvolve processos formais para lidar com solicitações de alteração e proteger o cronograma.",
    template: "Formule uma política de gerenciamento de escopo rígida para o projeto [Projeto] para evitar o Scope Creep. Estabeleça as regras formais para novos pedidos de alteração, a cadeia de aprovação do Comitê de Mudanças (CCB) e o impacto orçamentário mínimo aceitável de [ValorCorte] para análise prioritária."
  },
  {
    id: "esc-5",
    category: "Escopo & Requisitos",
    title: "Declaração de Escopo de Negócio (SOW)",
    description: "Redige a declaração de trabalho formal definindo entregas chaves e exclusões do projeto.",
    template: "Crie a Declaração de Escopo do Projeto (Scope Statement) para o projeto [Projeto]. Detalhe as 3 entregas tangíveis principais, os critérios de aceitação formal por parte do cliente [Cliente] e especifique explicitamente pelo menos 4 itens fora de escopo para resguardar a entrega."
  },
  {
    id: "esc-6",
    category: "Escopo & Requisitos",
    title: "Engenharia de Requisitos de Integração",
    description: "Mapeia as chamadas de API, formatos de payload JSON e autenticação entre plataformas.",
    template: "Mapeie os requisitos de integração entre o sistema [SistemaOrigem] e a plataforma [SistemaDestino] para o projeto [Projeto]. Defina a arquitetura de payloads em formato JSON, fluxo de autenticação baseado em [MetodoAuth] e a tratativa de indisponibilidade com estratégias de retentativas."
  },
  {
    id: "esc-7",
    category: "Escopo & Requisitos",
    title: "Matriz de Rastreabilidade de Requisitos (RTM)",
    description: "Conecta os requisitos de negócio aos códigos desenvolvidos e testes automatizados executados.",
    template: "Estruture uma Matriz de Rastreabilidade de Requisitos (RTM) para o projeto [Projeto]. Mapeie os requisitos estratégicos descritos em [DocumentoOrigem] com os respectivos casos de testes técnicos validados pela equipe de QA sob liderança de [QA_Lead]."
  },
  {
    id: "esc-8",
    category: "Escopo & Requisitos",
    title: "Modelagem de Casos de Uso Avançados",
    description: "Desenha fluxos de interação completos com caminhos alternativos e cenários de erro.",
    template: "Desenvolva o diagrama textual de caso de uso avançado para a funcionalidade [Funcionalidade] do projeto [Projeto]. Detalhe o ator principal [Ator], o fluxo básico de sucesso em 5 etapas, as 3 extensões de fluxos alternativos e as mensagens de erro aplicáveis."
  },
  {
    id: "esc-9",
    category: "Escopo & Requisitos",
    title: "Backlog de Produto e Histórias de Usuário",
    description: "Refina e prioriza a fila de tarefas do produto usando metodologias ágeis reconhecidas.",
    template: "Organize o Backlog de Produto inicial para o módulo de [Modulo] no projeto [Projeto]. Priorize as histórias de usuário usando a técnica MOSCOW (Must have, Should have, Could have, Won't have) e defina critérios de aceitação claros no formato BDD (Dado que, Quando, Então)."
  },
  {
    id: "esc-10",
    category: "Escopo & Requisitos",
    title: "Análise de Viabilidade Técnica de Requisito",
    description: "Analisa a complexidade, as dependências tecnológicas e os riscos de implementar uma ideia inovadora.",
    template: "Avalie a viabilidade técnica de integrar a inteligência artificial [TecnologiaIA] ao fluxo de negócios de [Fluxo] no projeto [Projeto]. Analise os custos de chamadas de API, latência média da infraestrutura de rede e a capacidade técnica atual da equipe especializada."
  },
  {
    id: "esc-11",
    category: "Escopo & Requisitos",
    title: "Mapeamento de Regras de Negócio",
    description: "Identifica e documenta as restrições e validações lógicas e comerciais imutáveis da operação.",
    template: "Extraia e documente de forma exaustiva as regras de negócio associadas ao fluxo de faturamento do projeto [Projeto]. Determine como o sistema validará impostos da BU [BU], regras para aplicação de desconto progressivo até [DescontoMaximo]% e restrições legais brasileiras."
  },
  {
    id: "esc-12",
    category: "Escopo & Requisitos",
    title: "Definição de Critérios de Pronto (DoD / DoR)",
    description: "Formaliza as diretrizes de qualidade mínimas para que uma tarefa seja considerada finalizada.",
    template: "Defina os critérios de Definition of Ready (DoR) e Definition of Done (DoD) para o time de desenvolvimento no escopo do projeto [Projeto]. Garanta cobertura mínima de testes unitários de [Cobertura]%, auditoria estática de código limpo e homologação visual do product owner."
  },
  {
    id: "esc-13",
    category: "Escopo & Requisitos",
    title: "Especificação de UI/UX e Mockups",
    description: "Mapeia as diretrizes visuais, regras de usabilidade e fluxos de navegação das telas da aplicação.",
    template: "Descreva a especificação de interface de usuário (UI) para a tela de [NomeTela] no projeto [Projeto]. Alinhe com a identidade visual da Neohype (escura, moderna e minimalista), definindo fluxos de transição de status, tratamento visual de estados vazios (empty state) e adaptabilidade mobile."
  },
  {
    id: "esc-14",
    category: "Escopo & Requisitos",
    title: "Levantamento de Requisitos de Migração de Dados",
    description: "Planeja as especificações de mapeamento, limpeza e volume de dados na transição de sistemas.",
    template: "Desenvolva o plano de requisitos de migração do banco de dados legado [BancoLegado] para a nova estrutura PostgreSQL do projeto [Projeto]. Detalhe o volume estimado de [MilhoesRegistros] milhões de registros, etapas de sanitização de CPFs/CNPJs e o plano de validação pós-migração."
  },
  {
    id: "esc-15",
    category: "Escopo & Requisitos",
    title: "Validação de Protótipo e Feedback do Usuário",
    description: "Analisa as observações e feedbacks dos usuários nos testes de protótipos de alta fidelidade.",
    template: "Analise a lista de feedbacks coletados durante os testes do protótipo do projeto [Projeto] realizados pela equipe de experiência do usuário. Classifique os 10 problemas relatados em categorias de usabilidade, impacto operacional e defina a ordem de retrabalho de escopo."
  },
  {
    id: "esc-16",
    category: "Escopo & Requisitos",
    title: "Modelagem de Fluxo de Processo (BPMN)",
    description: "Mapeia as raias de responsabilidades, gateways lógicos e eventos de processos corporativos.",
    template: "Gere a documentação de fluxo de processo de ponta a ponta (estilo BPMN) para o sistema de compras do projeto [Projeto]. Mapeie a raia do Requisitante, do Comprador e do Aprovador da BU [BU], indicando os gateways de validação de alçada de valores acima de [ValorLimite]."
  },
  {
    id: "esc-17",
    category: "Escopo & Requisitos",
    title: "Requisitos de Acessibilidade (WCAG 2.1)",
    description: "Especifica padrões visuais e comportamentais para garantir acesso pleno a portadores de necessidades.",
    template: "Elabore as especificações de acessibilidade digital de acordo com as normas WCAG 2.1 nível AA para o portal público do projeto [Projeto]. Defina requisitos de contraste de cores, suporte completo para leitura de tela por voz e navegação integral por teclado na tela de [TelaCritica]."
  },
  {
    id: "esc-18",
    category: "Escopo & Requisitos",
    title: "Alinhamento de Escopo Multidisciplinar",
    description: "Garante a convergência de expectativas entre equipes de design, engenharia e negócios.",
    template: "Estruture o alinhamento de escopo técnico entre o time de Design Gráfico, Engenharia de Software e Negócios para a entrega de [EntregaPrincipal] no projeto [Projeto]. Resolva o conflito de expectativa quanto às animações complexas em navegadores legados do cliente corporativo."
  },
  {
    id: "esc-19",
    category: "Escopo & Requisitos",
    title: "Auditoria de Restrições Arquiteturais",
    description: "Avalia se os requisitos desejados esbarram em limitações intransponíveis da infraestrutura de TI.",
    template: "Analise se a funcionalidade complexa de [Funcionalidade] solicitada no projeto [Projeto] é compatível com a arquitetura baseada em microsserviços rodando em [TecnologiaInfra]. Avalie restrições de processamento concorrente no banco de dados e custos de processamento em tempo real."
  },
  {
    id: "esc-20",
    category: "Escopo & Requisitos",
    title: "Validação do Termo de Encerramento de Escopo",
    description: "Garante o aceite formal das entregas chave e previne revisões retroativas prejudiciais ao projeto.",
    template: "Crie o rascunho executivo para o Termo de Aceite de Escopo (Sign-off) para a entrega da fase de [FaseFinal] no projeto [Projeto]. Liste as metas atingidas comprovadamente por evidências e defina o prazo máximo de [DiasAceite] dias para o cliente formalizar contestações."
  },

  // 3. Prazos & Cronogramas (20 Prompts)
  {
    id: "pra-1",
    category: "Prazos & Cronogramas",
    title: "Otimização de Caminho Crítico (CPM)",
    description: "Analisa a sequência de tarefas críticas para reduzir a duração do projeto sem alterar escopos.",
    template: "Como especialista em planejamento. Analise a lista de atividades do cronograma do projeto [Projeto]. O caminho crítico passa pelas tarefas [TarefasCriticas], totalizando [PrazoTotal] dias. Sugira estratégias de compressão (Fast-tracking/Crashing) sobre a tarefa de [TarefaGargalo] sem comprometer o custo de forma excessiva."
  },
  {
    id: "pra-2",
    category: "Prazos & Cronogramas",
    title: "Estimativa PERT de Duração",
    description: "Gera estimativas de tempo realistas baseadas em cenários otimista, pessimista e provável.",
    template: "Aplique a técnica de estimativa de três pontos (PERT) para calcular o prazo da fase de [Fase] do projeto [Projeto]. Considere a estimativa otimista de [Otimista] semanas, a provável de [Provavel] semanas e a pessimista de [Pessimista] semanas. Calcule a média ponderada e o desvio padrão de riscos."
  },
  {
    id: "pra-3",
    category: "Prazos & Cronogramas",
    title: "Cronograma de Linha de Base (Baseline)",
    description: "Fixa as datas originais aprovadas para acompanhamento de desvios operacionais reais.",
    template: "Estruture os marcos e a Linha de Base (Baseline) para o cronograma do projeto [Projeto] da BU [BU]. Agende os 5 principais milestones corporativos com prazos realistas e determine as margens de tolerância de atraso aceitáveis de até [DiasFolga] dias antes de acionar alertas."
  },
  {
    id: "pra-4",
    category: "Prazos & Cronogramas",
    title: "Análise de Desvio de Cronograma (SPI)",
    description: "Calcula o Índice de Desempenho de Prazos baseando-se no valor agregado da execução real.",
    template: "Analise o status de prazos do projeto [Projeto]. O Índice de Desempenho de Prazos (SPI) atual é de [ValorSPI] devido ao atraso de entregas na área de [AreaAtrasada]. Proponha ações de recuperação imediata para restabelecer o SPI rumo à meta ideal em até [Semanas] semanas."
  },
  {
    id: "pra-5",
    category: "Prazos & Cronogramas",
    title: "Planejamento de Cronograma Ágil (Sprints)",
    description: "Divide as grandes entregas do cronograma geral em ciclos iterativos curtos de duas semanas.",
    template: "Estruture o plano de lançamentos (Release Plan) e cronograma ágil de 4 Sprints consecutivas para o desenvolvimento do módulo [Modulo] no projeto [Projeto]. Defina a capacidade de entrega estimada em [PontosEsforco] Story Points por sprint de [DiasDuracao] dias operacionais."
  },
  {
    id: "pra-6",
    category: "Prazos & Cronogramas",
    title: "Análise de Curva S e Cronograma",
    description: "Confronta a curva de evolução planejada física e financeira com o progresso real acumulado.",
    template: "Avalie a conformidade física e financeira da Curva S no projeto [Projeto]. Atualmente temos um avanço físico de [RealFisico]% contra uma meta planejada de [PlanejadoFisico]%. Identifique a causa raiz da variação cambial/operacional e trace caminhos para convergência rápida de curvas."
  },
  {
    id: "pra-7",
    category: "Prazos & Cronogramas",
    title: "Alocação e Balanceamento de Recursos",
    description: "Evita picos excessivos de alocação de pessoal redistribuindo tarefas não críticas.",
    template: "Realize o balanceamento de carga de trabalho para a equipe de desenvolvimento no projeto [Projeto]. O recurso especialista [Especialista] está sobrecarregado com [HorasSemana] horas de alocação semanal na fase de [Fase]. Remodele os prazos secundários para aliviar a agenda em [ReducaoHoras]%."
  },
  {
    id: "pra-8",
    category: "Prazos & Cronogramas",
    title: "Análise de Dependências Inter-projetos",
    description: "Mapeia os gargalos operacionais gerados quando um projeto depende da entrega de outro time.",
    template: "Mapeie os riscos de interdependência de cronograma para o projeto [Projeto]. A sua equipe necessita que o time do projeto correlacionado [ProjetoDependente] entregue a API de [NomeAPI] até a data crucial de [DataLimite]. Elabore um plano B técnico caso ocorra descumprimento."
  },
  {
    id: "pra-9",
    category: "Prazos & Cronogramas",
    title: "Plano de Contingência de Prazo em Contratos",
    description: "Estrutura as ações a serem tomadas em caso de eventos fortuitos ou de força maior que atrasem a entrega.",
    template: "Escreva um aditivo preventivo ou termo de tolerância de prazos técnicos para o projeto [Projeto] acordado com o cliente [Cliente]. Preveja prorrogações automáticas justificadas por indisponibilidade de ambiente técnico externo operado por [ParceiroExterno]."
  },
  {
    id: "pra-10",
    category: "Prazos & Cronogramas",
    title: "Definição de Cronograma para RFI / RFP",
    description: "Estrutura os prazos de recebimento, qualificação e contratação em processos de concorrência comercial.",
    template: "Elabore a linha do tempo detalhada para o processo de concorrência técnica (RFP) no projeto [Projeto]. Agende os prazos de envio de propostas, período de qualificação de fornecedores, rodadas de negociação comercial de [Parceiros] e o anúncio de contrato até [DataFinal]."
  },
  {
    id: "pra-11",
    category: "Prazos & Cronogramas",
    title: "Controle de Prazos em Lançamentos (Go-Live)",
    description: "Mapeia as tarefas sequenciadas hora a hora para o dia oficial de lançamento em ambiente de produção.",
    template: "Crie a planilha operacional minuto-a-minuto (Cutover Plan / Runbook) para o Go-Live do projeto [Projeto]. Agende a interrupção temporária planejada do servidor [Servidor], os testes de fumaça operados por QA e a liberação total ao público planejada para [HoraLancamento]."
  },
  {
    id: "pra-12",
    category: "Prazos & Cronogramas",
    title: "Monitoramento de Gargalos de Code Review",
    description: "Otimiza os fluxos de validação de Pull Requests que travam a entrega ágil nas squads.",
    template: "Analise o tempo médio de ciclo (Cycle Time) de desenvolvimento no projeto [Projeto]. Foi identificado que as tarefas aguardam em média [DiasGargalo] dias na coluna de Revisão de Código (Code Review). Proponha regras ágeis para automatizar verificações estáticas e acelerar o fluxo."
  },
  {
    id: "pra-13",
    category: "Prazos & Cronogramas",
    title: "Redução de Escopo em Caso de Estouro de Prazo",
    description: "Cria opções estruturadas de redução do escopo sem afetar a qualidade central da entrega crítica.",
    template: "Diante do atraso acumulado no projeto [Projeto], planeje a readequação de escopo. Liste 3 funcionalidades de baixa prioridade da área de [AreaSecundaria] que podem ser adiadas para a Fase 2 pós-lançamento, garantindo a entrega do MVP central até o prazo final estipulado em [DataLimite]."
  },
  {
    id: "pra-14",
    category: "Prazos & Cronogramas",
    title: "Análise de Histórico de Cronogramas Similares",
    description: "Usa dados históricos de projetos passados para validar a consistência das estimativas atuais.",
    template: "Confronte as estimativas de prazos do projeto [Projeto] da BU [BU] com o histórico do projeto legado similar [ProjetoPassado] finalizado no ano anterior. Identifique as fases subestimadas no passado que sofreram atrasos e ajuste os prazos preventivos da fase atual de [FaseAtual]."
  },
  {
    id: "pra-15",
    category: "Prazos & Cronogramas",
    title: "Modelagem de Buffer de Cronograma",
    description: "Calcula buffers estatísticos para proteger o projeto contra incertezas e riscos desconhecidos.",
    template: "Calcule a alocação de Buffer de Cronograma para o projeto complexo [Projeto]. Use o método de Corrente Crítica (CCPM), dimensionando um buffer central de proteção de [PorcentagemBuffer]% sobre o tempo total estimado e detalhe os gatilhos de consumo desse tempo extra."
  },
  {
    id: "pra-16",
    category: "Prazos & Cronogramas",
    title: "Agendamento de Testes de Carga e Segurança",
    description: "Garante janelas de prazos exclusivas para os testes técnicos que antecedem a liberação segura.",
    template: "Defina o cronograma de homologação e testes de intrusão (Penetration Test) para o projeto [Projeto]. Estabeleça o prazo de congelamento de código (Code Freeze) em [DataFreeze] e agende os 3 dias de execuções de testes de carga sob responsabilidade do time de segurança."
  },
  {
    id: "pra-17",
    category: "Prazos & Cronogramas",
    title: "Estimativa de Esforço em Squads Remotas",
    description: "Ajusta prazos ponderando as diferenças de fuso horário, feriados locais e jornadas de squads globais.",
    template: "Planeje o cronograma de sprints da equipe multidisciplinar remota alocada no projeto [Projeto]. Equacione as diferenças de feriados locais da squad sediada em [PaisSquad] e a squad nacional. Planeje as janelas de síncronas técnicas e reuniões diárias (Dailies)."
  },
  {
    id: "pra-18",
    category: "Prazos & Cronogramas",
    title: "Gestão de Prazos de Fornecimento de Hardware",
    description: "Controla a dependência crítica de entrega física de servidores e equipamentos de redes.",
    template: "Avalie o risco de atraso na aquisição e importação dos equipamentos de rede específicos para o projeto [Projeto]. O prazo atual do fabricante [Fabricante] é de [SemanasPrazo] semanas. Planeje soluções de infraestrutura cloud alternativas e temporárias caso ocorra atraso aduaneiro."
  },
  {
    id: "pra-19",
    category: "Prazos & Cronogramas",
    title: "Análise de Desvio Físico vs Financeiro",
    description: "Mapeia situações alarmantes onde o consumo orçamentário está desalinhado com as entregas concluídas.",
    template: "Analise a conformidade do projeto [Projeto]. O orçamento consumido até o momento é de [RealGasto]% do orçamento total, mas o progresso físico auditado de entregas reais está estacionado em [RealFisico]%. Investigue desvios operacionais na equipe técnica de [Time]."
  },
  {
    id: "pra-20",
    category: "Prazos & Cronogramas",
    title: "Cronograma de Aculturamento de Novas Squads",
    description: "Planeja os prazos necessários para treinamento e rampa de produtividade (ramp-up) de novos desenvolvedores.",
    template: "Estabeleça a linha de tempo do processo de Onboarding e integração produtiva (Ramp-up) dos 4 novos engenheiros agregados à squad do projeto [Projeto]. Agende sessões técnicas, mentoria de arquitetura sob liderança de [Mentor] e a estimativa de produtividade máxima esperada até a sprint [NumeroSprint]."
  },

  // 4. Comunicação & Stakeholders (20 Prompts)
  {
    id: "com-1",
    category: "Comunicação & Stakeholders",
    title: "Matriz de Comunicação Integrada",
    description: "Estrutura os canais, frequência, audiência e responsáveis pelas atualizações do projeto.",
    template: "Você é o especialista em comunicação do PMO. Elabore a Matriz de Comunicação para o projeto [Projeto] da BU [BU]. Defina canais exclusivos para os patrocinadores executivos (Sponsors), alinhamentos técnicos semanais liderados por [Responsavel] e relatórios de status mensais."
  },
  {
    id: "com-2",
    category: "Comunicação & Stakeholders",
    title: "Draft de Status Report Executivo",
    description: "Redige relatórios de progresso em tom corporativo refinado, destacando conquistas e alertas.",
    template: "Escreva um Status Report Executivo para o projeto [Projeto]. O projeto está com status [StatusGeral] devido ao gargalo técnico de [Gargalo]. Destaque as 3 entregas importantes concluídas na semana, a data planejada para o próximo milestone crítico de [Milestone] e o plano de mitigação do desvio."
  },
  {
    id: "com-3",
    category: "Comunicação & Stakeholders",
    title: "Análise de Matriz Salience de Stakeholders",
    description: "Classifica os stakeholders cruzando poder, legitimidade e urgência para priorização.",
    template: "Mapeie os stakeholders principais do projeto [Projeto] com base no modelo clássico Salience (Poder, Legitimidade e Urgência). Classifique o patrocinador do cliente [PatrocinadorCliente] e proponha abordagens específicas de engajamento para gerenciar as suas expectativas."
  },
  {
    id: "com-4",
    category: "Comunicação & Stakeholders",
    title: "Draft de Ata de Reunião Timbrada",
    description: "Organiza notas de reuniões complexas em atas profissionais formais timbradas.",
    template: "Atue como redator de governança corporativa. Transforme as seguintes notas brutas da reunião do projeto [Projeto] em uma Ata Formal Timbrada da Neohype. Reunião de Kickoff ocorrida em [DataReuniao] na plataforma [LocalReuniao]. Liste os participantes [Participantes], decisões aprovadas e próximas ações definidas com prazos de vencimento."
  },
  {
    id: "com-5",
    category: "Comunicação & Stakeholders",
    title: "Gestão de Conflito de Expectativas",
    description: "Elabore diretrizes e abordagens de comunicação diplomática para convergir interesses divergentes.",
    template: "Formule uma estratégia de comunicação diplomática para contornar o conflito no projeto [Projeto]. O stakeholder executivo da área de [AreaNegocios] exige prioridade máxima na entrega de [RequisitoA], enquanto a equipe técnica sob coordenação de [ResponsavelTecnico] alerta para o risco de instabilidade global."
  },
  {
    id: "com-6",
    category: "Comunicação & Stakeholders",
    title: "Redação de Anúncio de Lançamento de Produto",
    description: "Cria comunicados institucionais comemorativos e informativos para toda a empresa pós Go-Live.",
    template: "Redija o e-mail de anúncio interno para toda a companhia celebrando a entrada bem-sucedida em produção do projeto [Projeto] liderado pela BU [BU]. Destaque a inovação técnica que a plataforma traz e agradeça formalmente à squad liderada por [LiderSquad]."
  },
  {
    id: "com-7",
    category: "Comunicação & Stakeholders",
    title: "Comunicação de Notificação de Atraso Crítico",
    description: "Modela mensagens transparentes e maduras para reportar desvios de prazos aos sponsors.",
    template: "Escreva uma notificação transparente, madura e focada na solução a ser enviada ao comitê patrocinador do cliente [Cliente] sobre o atraso de [Semanas] semanas no marco de [Milestone] do projeto [Projeto]. Explique as causas do atraso de forma objetiva e apresente o plano de recuperação."
  },
  {
    id: "com-8",
    category: "Comunicação & Stakeholders",
    title: "Guia de Onboarding de Stakeholders",
    description: "Estrutura as informações essenciais necessárias para contextualizar um novo patrocinador corporativo.",
    template: "Crie um documento de contextualização rápida (Briefing de Onboarding) para o novo Sponsor do projeto [Projeto], o Diretor [NomeDiretor]. Resuma em 5 tópicos o escopo principal, a governança financeira aprovada e os contatos operacionais críticos das lideranças das squads."
  },
  {
    id: "com-9",
    category: "Comunicação & Stakeholders",
    title: "Redação de FAQ Técnica de Projeto",
    description: "Desenvolve perguntas frequentes para centralizar as dúvidas técnicas comuns de clientes e times.",
    template: "Desenvolva uma lista de Perguntas Frequentes (FAQ) contendo 10 respostas claras sobre o funcionamento do novo sistema [NomeSistema] desenvolvido no projeto [Projeto]. Aborde tópicos como migração de senhas, suporte técnico da BU [BU] e horários de indisponibilidade agendados."
  },
  {
    id: "com-10",
    category: "Comunicação & Stakeholders",
    title: "Plano de Gestão de Crise de Comunicação",
    description: "Cria guias de respostas rápidas em caso de vazamento de dados ou indisponibilidades sérias.",
    template: "Desenhe o plano de crise de comunicação interna e externa em caso de vazamento potencial de informações do cliente no projeto [Projeto]. Estabeleça o papel e porta-voz oficial liderado por [DiretorRelaçoesPublicas] e as declarações iniciais para resguardar a reputação da empresa."
  },
  {
    id: "com-11",
    category: "Comunicação & Stakeholders",
    title: "Redação de Comunicado de Parceria Comercial",
    description: "Gera notas públicas informando parcerias estratégicas firmadas ao longo do ciclo do projeto.",
    template: "Redija o comunicado de imprensa oficial (Press Release) sobre a parceria tecnológica entre a Neohype e a corporação [EmpresaParceira] para acelerar o desenvolvimento do projeto [Projeto]. Alinhe o texto com o slogan oficial da Neohype: 'Com digital, tudo acontece' e destaque os benefícios gerados."
  },
  {
    id: "com-12",
    category: "Comunicação & Stakeholders",
    title: "Mapeamento de Influenciadores de Mudança",
    description: "Identifica promotores internos do projeto nas áreas de negócios para acelerar o aculturamento.",
    template: "Estruture o mapeamento de 'Campeões da Mudança' (Change Champions) nas áreas operacionais do cliente afetado pelo projeto [Projeto]. Identifique lideranças informais de [AreaOperacional] que possam atuar como multiplicadores e defina as metas de engajamento mensais."
  },
  {
    id: "com-13",
    category: "Comunicação & Stakeholders",
    title: "Draft de Boletim Mensal de Portfólio (Newsletter)",
    description: "Informativo dinâmico condensando as conquistas operacionais de múltiplos projetos sob a BU.",
    template: "Escreva a newsletter mensal de progresso técnico para o portfólio de projetos sob governança da BU [BU]. Condense os principais avanços obtidos no projeto estratégico [Projeto1] e no projeto [Projeto2] de maneira motivadora e visualmente escaneável para a diretoria."
  },
  {
    id: "com-14",
    category: "Comunicação & Stakeholders",
    title: "Convite Formoso para Comitê Diretivo",
    description: "Gera agendas formais bem estruturadas para engajar a diretoria a participar de comitês de projetos.",
    template: "Redija a convocação oficial para a Reunião Mensal do Comitê de Governança (Steering Committee) do projeto [Projeto]. Defina a pauta prioritária focando na aprovação de novos orçamentos, o balanço de riscos da BU [BU] e agende a presença do CFO [NomeCFO]."
  },
  {
    id: "com-15",
    category: "Comunicação & Stakeholders",
    title: "Estratégia de Alinhamento Multilíngue",
    description: "Modela regras e diretrizes de comunicação para projetos com equipes ou clientes internacionais.",
    template: "Desenvolva diretrizes para a governança de comunicação multilíngue no projeto global [Projeto] que envolve stakeholders no Brasil e em [PaisInternacional]. Estabeleça padrões de idiomas para documentações técnicas, atas formais e regras para traduções automáticas."
  },
  {
    id: "com-16",
    category: "Comunicação & Stakeholders",
    title: "Pesquisa de Clima de Squad e Feedback Anônimo",
    description: "Estrutura questionários para avaliar a saúde mental, motivação e clima interno do time de desenvolvimento.",
    template: "Formule um formulário de pesquisa de clima interno semestral de 8 perguntas para a squad de engenharia do projeto [Projeto]. Aborde tópicos como clareza de escopo sob a coordenação de [GerenteGP], equilíbrio de carga de trabalho e percepção de reconhecimento técnico."
  },
  {
    id: "com-17",
    category: "Comunicação & Stakeholders",
    title: "Análise de Engajamento de Stakeholders Chaves",
    description: "Mapeia a postura atual dos stakeholders (Resistente, Neutro, Apoiador, Lider) vs a postura desejada.",
    template: "Desenvolva uma tabela comparativa de Matriz de Engajamento de Stakeholders para o projeto [Projeto]. Mapeie a postura atual da liderança técnica de [Area] classificada como [PosturaAtual] contra a postura desejada de [PosturaDesejada] e planeje 3 táticas para promover o apoio."
  },
  {
    id: "com-18",
    category: "Comunicação & Stakeholders",
    title: "E-mail de Agradecimento por Conclusão de Fase",
    description: "Valoriza o esforço técnico coletivo ao finalizar etapas críticas dentro do cronograma.",
    template: "Redija um e-mail corporativo acolhedor e profissional a ser assinado pelo Gerente de Projeto [NomeGP] parabenizando toda a squad de desenvolvimento pela entrega da fase complexa de [NomeFase] no projeto [Projeto]. Destaque o esforço em resolver o gargalo de infraestrutura."
  },
  {
    id: "com-19",
    category: "Comunicação & Stakeholders",
    title: "Redação de Relato de Lições Aprendidas na Comunicação",
    description: "Avalia ruídos e falhas de comunicação passadas para otimizar fluxos de mensagens futuras.",
    template: "Analise as lições aprendidas sobre ruídos de comunicação gerados no projeto [Projeto] durante o período de [FaseCritica]. Identifique as falhas no uso excessivo de canais informais e estabeleça as novas diretrizes formais de documentação da BU [BU]."
  },
  {
    id: "com-20",
    category: "Comunicação & Stakeholders",
    title: "Roteiro Executivo para Apresentação Mensal (Kickoff)",
    description: "Modela a estrutura de slides e roteiro de fala para reuniões mensais de apresentação de resultados.",
    template: "Crie um roteiro detalhado de 15 minutos para a apresentação mensal do portfólio de projetos do Gerente GP João Silva para o comitê diretivo. Organize a abertura com os resultados consolidados de [Resultado1], os alertas críticos do projeto [ProjetoAlerta] e os próximos passos operacionais."
  },

  // 5. Qualidade & Auditoria (20 Prompts)
  {
    id: "qua-1",
    category: "Qualidade & Auditoria",
    title: "Plano de Garantia da Qualidade (QA)",
    description: "Desenvolve as diretrizes formais de cobertura de testes, automação e auditorias de código.",
    template: "Você é o Head de Qualidade da Neohype. Elabore o Plano de Garantia de Qualidade (QA) para o projeto [Projeto] da BU [BU]. Estabeleça a estratégia de testes automatizados de integração, cobertura mínima exigida em [PorcentagemCoverage]% e o fluxo de aprovação de homologações técnicos."
  },
  {
    id: "qua-2",
    category: "Qualidade & Auditoria",
    title: "Relatório de Auditoria de Processo PMO",
    description: "Audita a conformidade de um projeto em relação aos processos oficiais descritos pelo PMO Hub AI.",
    template: "Realize um Relatório de Auditoria de Processo PMO no projeto [Projeto]. O projeto é gerido sob a BU [BU]. Avalie se a documentação técnica central, matriz de riscos e atas formais atendem às diretrizes internas. Aponte 3 não-conformidades de governança e defina ações corretivas imediatas."
  },
  {
    id: "qua-3",
    category: "Qualidade & Auditoria",
    title: "Plano de Testes de Aceite do Usuário (UAT)",
    description: "Desenha a estratégia e os cenários operacionais para a fase de homologação final pelo cliente.",
    template: "Crie a estratégia de Testes de Aceite de Usuário (UAT) para o módulo [Modulo] no projeto [Projeto]. Detalhe os critérios de aceite formais que o cliente corporativo [Cliente] usará para validar o sistema e a ferramenta de controle de desvios que a equipe técnica usará para correções."
  },
  {
    id: "qua-4",
    category: "Qualidade & Auditoria",
    title: "Análise de Causa Raiz de Defeitos (Ishikawa)",
    description: "Usa o diagrama Espinha de Peixe para mapear as causas de falhas críticas repetitivas em sistemas.",
    template: "Gere uma análise de Causa Raiz (Diagrama de Ishikawa) para o problema recorrente de [ProblemaRecorrente] identificado no projeto [Projeto]. Investigue as falhas sob a ótica dos 4 Ms principais: Métodos, Mão de Obra, Meio Ambiente e Máquinas, propondo ações preventivas de longo prazo."
  },
  {
    id: "qua-5",
    category: "Qualidade & Auditoria",
    title: "Auditoria de Segurança de Código e Dependências",
    description: "Avalia a presença de vulnerabilidades conhecidas (CVEs) em pacotes de terceiros integrados.",
    template: "Escreva as especificações de conformidade de segurança de código pré-publicação no projeto [Projeto]. Analise dependências NPM/Cargo e instrua a equipe sob liderança de [ResponsavelSeguranca] a aplicar atualizações obrigatórias contra vulnerabilidades classificadas como de severidade Crítica/Alta."
  },
  {
    id: "qua-6",
    category: "Qualidade & Auditoria",
    title: "Modelagem de Métricas de Qualidade (KPIs)",
    description: "Estabelece KPIs técnicos para medir a densidade de defeitos, vazamento de bugs e retrabalhos.",
    template: "Defina 6 KPIs (Indicadores Chave de Desempenho) quantitativos de qualidade de software para o projeto [Projeto]. Inclua fórmulas de cálculo para a Densidade de Defeitos por Sprint, Tempo Médio de Resolução (MTTR) de bugs críticos e a taxa de falhas pós-publicação."
  },
  {
    id: "qua-7",
    category: "Qualidade & Auditoria",
    title: "Auditoria de Conformidade SOX em Sistemas",
    description: "Audita as regras de segregação de funções (SoD) e logs de auditoria imutáveis de sistemas de pagamentos.",
    template: "Avalie se as políticas de controle interno do sistema de pagamentos [NomeSistema] integrado no projeto [Projeto] atendem às exigências de conformidade da Lei SOX. Verifique a segregação de funções entre desenvolvedores e operadores com acesso de escrita às tabelas financeiras."
  },
  {
    id: "qua-8",
    category: "Qualidade & Auditoria",
    title: "Plano de Auditoria Interna Periódica",
    description: "Desenha a agenda e o escopo de auditorias internas para o portfólio de projetos sob a diretoria.",
    template: "Estruture o calendário e o escopo do plano anual de auditorias de qualidade para a BU [BU] do PMO da Neohype. Agende a revisão sistemática de artefatos críticos nos projetos estratégicos e especifique o método de entrevista com os gerentes de projeto sob coordenação de [LeadAuditor]."
  },
  {
    id: "qua-9",
    category: "Qualidade & Auditoria",
    title: "Auditoria de Desempenho de Banco de Dados",
    description: "Mapeia queries lentas, índices ineficientes e consumo excessivo de recursos na base PostgreSQL.",
    template: "Desenvolva o plano técnico de otimização e auditoria da base de dados PostgreSQL do projeto [Projeto]. Mapeie os gargalos gerados por consultas lentas na tabela crítica [TabelaFaturamento], regras para expurgo de dados históricos acumulados e estratégias de indexação preventiva."
  },
  {
    id: "qua-10",
    category: "Qualidade & Auditoria",
    title: "Relatório de Inconformidade Técnica (RNC)",
    description: "Documenta desvios graves de padrões arquiteturais aprovados e define prazos de readequação.",
    template: "Crie um Relatório de Não-Conformidade Técnica (RNC) formal para o repositório do projeto [Projeto]. O time de engenharia utilizou padrões de integração obsoletos que expõem APIs sem validação de tokens JWT. Estabeleça um plano de correção urgente e prazo de readequação de [Dias] dias."
  },
  {
    id: "qua-11",
    category: "Qualidade & Auditoria",
    title: "Auditoria de UX e Acessibilidade em Homologação",
    description: "Verifica visualmente e programaticamente a aderência do layout final às especificações de design.",
    template: "Realize uma auditoria visual de UX e usabilidade nas telas finais de homologação do projeto [Projeto]. Valide se as fontes, cores e contrastes estão alinhados com o manual de marca da Neohype, identificando falhas de usabilidade na navegação mobile na tela de [TelaCritica]."
  },
  {
    id: "qua-12",
    category: "Qualidade & Auditoria",
    title: "Plano de Gestão de Dívida Técnica (Tech Debt)",
    description: "Cataloga códigos obsoletos ou arquiteturas frágeis propondo sprints dedicadas à refatoração.",
    template: "Elabore um plano estratégico para mapeamento, catalogação e priorização de Dívida Técnica (Tech Debt) no projeto [Projeto]. Estipule a reserva de [PorcentagemSprint]% da capacidade das squads em cada Sprint ágil para refatoração e otimização de bibliotecas obsoletas."
  },
  {
    id: "qua-13",
    category: "Qualidade & Auditoria",
    title: "Auditoria de SLA de Atendimento de Suporte",
    description: "Avalia a consistência de resolução de chamados técnicos de clientes operados pelo suporte técnico.",
    template: "Analise a performance de suporte pós Go-Live do projeto [Projeto] operado para o cliente [Cliente]. Verifique a consistência dos tempos de atendimento de chamados do nível 1 e nível 2. Aponte se a meta de resolução de incidentes graves abaixo de [HorasSLA] horas foi cumprida."
  },
  {
    id: "qua-14",
    category: "Qualidade & Auditoria",
    title: "Auditoria de Gestão de Documentos Digitais",
    description: "Garante a rastreabilidade e integridade de artefatos de projetos arquivados no SharePoint/OneDrive.",
    template: "Audite a governança e o controle de versão das pastas compartilhadas do projeto [Projeto] no SharePoint corporativo. Garanta que todos os Status Reports aprovados e atas de Kickoff Meeting estejam devidamente assinados no formato PDF na pasta restrita sob custódia de [Responsavel]."
  },
  {
    id: "qua-15",
    category: "Qualidade & Auditoria",
    title: "Auditoria de Eficiência de Testes Manuais vs Automatizados",
    description: "Analisa o retorno financeiro do esforço técnico investido em automação na squad de qualidade.",
    template: "Gere uma nota técnica avaliando a eficiência técnica do time de QA do projeto [Projeto]. Calcule o índice de vazamento de bugs (Defect Leakage) para produção e apresente justificativas para automatizar os fluxos manuais repetitivos na fase crítica de regressão de [Funcionalidade]."
  },
  {
    id: "qua-16",
    category: "Qualidade & Auditoria",
    title: "Validação Técnica de Ambientes de Testes (Homologação)",
    description: "Verifica se os servidores de testes representam fielmente a realidade do servidor de produção real.",
    template: "Realize uma auditoria de consistência de infraestrutura nos ambientes de Staging (Homologação) do projeto [Projeto]. Valide se as versões do banco de dados, variáveis de ambiente de segurança e recursos do cluster Kubernetes correspondem rigorosamente ao cluster de produção."
  },
  {
    id: "qua-17",
    category: "Qualidade & Auditoria",
    title: "Plano de Auditoria de Custos de Infraestrutura",
    description: "Analisa desvios orçamentários excessivos na fatura de nuvem em relação às metas do projeto.",
    template: "Analise a fatura de nuvem e consumo de recursos do projeto [Projeto] rodando em [ServicoCloud]. O consumo de banco de dados e APIs superou o orçamento planejado em [PorcentagemEstouro]%. Proponha políticas para desligar servidores não utilizados nos finais de semana por equipes."
  },
  {
    id: "qua-18",
    category: "Qualidade & Auditoria",
    title: "Auditoria de Processos de Integração Contínua (CI/CD)",
    description: "Otimiza os pipelines do GitHub Actions para reduzir tempos excessivos de execução de compilação.",
    template: "Analise o pipeline de CI/CD do projeto [Projeto] no GitHub Actions. A compilação e a esteira de testes levam cerca de [Minutos] minutos para serem validadas, atrasando deploys contínuos das squads. Sugira otimizações com cacheamento de pacotes e execuções em paralelo."
  },
  {
    id: "qua-19",
    category: "Qualidade & Auditoria",
    title: "Modelagem de Planos de Testes de Estresse e Carga",
    description: "Planeja cenários críticos de acessos simultâneos massivos para avaliar a resiliência global do sistema.",
    template: "Planeje os cenários de testes de estresse de alta concorrência para a aplicação [NomeSistema] no projeto [Projeto]. Estipule a simulação de pico com aumento gradual até [UsuariosConcorrentes] conexões por segundo e mapeie os limites de tolerância de erro tolerados de até [PorcentagemErro]%."
  },
  {
    id: "qua-20",
    category: "Qualidade & Auditoria",
    title: "Checklist de Readiness para Produção (Go-Live Ready)",
    description: "Checklist final exaustivo englobando todos os critérios técnicos obrigatórios de segurança e infra.",
    template: "Estruture o checklist exaustivo de Prontidão para Produção (Production Readiness Review) do projeto [Projeto]. O comitê técnico liderado por [TechLead] deve validar as etapas de backup automatizado configurado, logs estruturados e monitoramento de saúde do cluster operacional."
  },

  // 6. Encerramento & Lições Aprendidas (20 Prompts)
  {
    id: "enc-1",
    category: "Encerramento & Lições Aprendidas",
    title: "Draft de Termo de Aceite Final (Sign-off)",
    description: "Redige o documento formal e jurídico para obter a assinatura de aceite do cliente corporativo.",
    template: "Você é o gerente do PMO da Neohype sênior. Redija o Termo de Aceite e Encerramento Formal (Sign-Off) para o projeto [Projeto] finalizado sob os cuidados da BU [BU]. Resuma as 4 entregas cruciais aceitas com distinção pelo cliente [Cliente] e oficialize a conclusão dos trabalhos técnicos."
  },
  {
    id: "enc-2",
    category: "Encerramento & Lições Aprendidas",
    title: "Facilitação de Reunião Retrospectiva Final",
    description: "Cria a pauta, dinâmicas e roteiro de encerramento e consolidação de lições aprendidas pela equipe.",
    template: "Estruture o roteiro e dinâmica de facilitação para a Reunião Retrospectiva Final (Post-Mortem) da squad alocada no projeto [Projeto]. Organize 3 blocos dinâmicos focados em 'O que funcionou perfeitamente', 'O que gerou retrabalhos e gargalos' e crie 5 metas de processos preventivos."
  },
  {
    id: "enc-3",
    category: "Encerramento & Lições Aprendidas",
    title: "Relatório Consolidado de Lições Aprendidas",
    description: "Cataloga de forma analítica e sistemática os aprendizados para aprimorar futuros projetos da BU.",
    template: "Consolide os principais aprendizados e Lições Aprendidas coletados ao longo do ciclo de vida do projeto [Projeto]. Detalhe os desvios de planejamento na fase crítica de [FaseDificil], a solução inovadora implementada pelo time sob mentoria de [Especialista] e as diretrizes preventivas corporativas."
  },
  {
    id: "enc-4",
    category: "Encerramento & Lições Aprendidas",
    title: "Draft de E-mail de Encerramento de Projeto",
    description: "Mensagem celebrativa de agradecimento enviada para a squad interna e stakeholders executivos.",
    template: "Escreva uma mensagem corporativa celebrativa e polida sobre a conclusão com sucesso total do projeto [Projeto] da BU [BU]. Agradeça nominalmente aos principais colaboradores operacionais sob coordenação de [GerenteGP] e destaque os impactos gerados na eficiência comercial de [Cliente]."
  },
  {
    id: "enc-5",
    category: "Encerramento & Lições Aprendidas",
    title: "Relatório Pós-Morte Técnico (Post-Mortem)",
    description: "Analisa incidentes operacionais graves ocorridos em produção, determinando ações preventivas de longo prazo.",
    template: "Estruture o documento técnico Post-Mortem sobre o incidente operacional grave de [NomeIncidente] que gerou indisponibilidade parcial na base de dados do projeto [Projeto] em [DataIncidente]. Mapeie a linha do tempo da resposta técnica e prescreva correções arquiteturais imediatas."
  },
  {
    id: "enc-6",
    category: "Encerramento & Lições Aprendidas",
    title: "Plano de Transição de Suporte e Operações",
    description: "Planeja a transferência formal da responsabilidade técnica do projeto para a equipe de sustentação.",
    template: "Elabore o Plano de Transição de Sistemas (Handover) do projeto [Projeto] da BU [BU] para a equipe corporativa de Operação e Sustentação (Sustec) sob liderança de [SupervisorSustentacao]. Detalhe os canais de acionamento de incidentes N3, lista de documentações de infra e APIs vigentes."
  },
  {
    id: "enc-7",
    category: "Encerramento & Lições Aprendidas",
    title: "Desmobilização e Realocação de Recursos",
    description: "Planeja a rampa de encerramento da squad alocada, programando a realocação estruturada de cada talento.",
    template: "Planeje o cronograma de desmobilização e realocação produtiva dos 6 profissionais especialistas agregados à squad do projeto [Projeto] finalizado. Garanta a transição suave de tarefas na sprint final sob supervisão técnica de [TechLead] e indique os novos projetos prioritários da BU."
  },
  {
    id: "enc-8",
    category: "Encerramento & Lições Aprendidas",
    title: "Análise de Desempenho Financeiro de Fechamento",
    description: "Consolida os custos finais auditando a margem de lucro real conquistada versus orçamento original.",
    template: "Realize a consolidação financeira de fechamento do projeto [Projeto]. O orçamento originalmente aprovado em baseline era de [OrcamentoInicial], enquanto o custo operacional final auditado somou [CustoFinal]. Calcule a margem de lucro líquida final real e aponte os desvios."
  },
  {
    id: "enc-9",
    category: "Encerramento & Lições Aprendidas",
    title: "Termo de Encerramento de Contrato de Fornecedores",
    description: "Redige notificações formais informando o encerramento contratual e o desligamento técnico de consultorias.",
    template: "Crie a notificação formal de encerramento e quitação contratual destinada à consultoria externa parceira [NomeConsultoria] prestadora de serviços no projeto [Projeto]. Liste as entregas homologadas pela BU [BU] e determine as providências de desligamento de acessos."
  },
  {
    id: "enc-10",
    category: "Encerramento & Lições Aprendidas",
    title: "Arquivamento de Repositórios e Artefatos",
    description: "Diretrizes de governança para etiquetar branches finais, arquivar código no GitHub e limpar bases de testes.",
    template: "Estruture o procedimento operacional de governança e arquivamento digital dos repositórios do projeto [Projeto]. Instrua o engenheiro responsável sob a liderança de [DevOpsLead] a criar a Tag de Release de fechamento, arquivar a base de Staging e limpar caches temporários."
  },
  {
    id: "enc-11",
    category: "Encerramento & Lições Aprendidas",
    title: "Mapeamento de Requisitos Legados Adiados",
    description: "Organiza a lista de pendências não críticas e melhorias futuras a serem encaminhadas ao Backlog Corporativo.",
    template: "Catalogue todos os requisitos e melhorias de usabilidade que foram despriorizados durante a execução do projeto [Projeto] devido a restrições de prazos corporativos. Crie a lista consolidada de Backlog Estratégico Futuro (Phase 2) a ser apresentado a [SponsorCliente]."
  },
  {
    id: "enc-12",
    category: "Encerramento & Lições Aprendidas",
    title: "Auditoria de Retorno de Ativos Físicos (Hardware)",
    description: "Planeja o recolhimento de computadores e equipamentos da Neohype fornecidos a terceirizados.",
    template: "Formule a política de governança logística para recolhimento e inventário dos ativos e computadores fornecidos em regime de comodato para a equipe externa alocada no projeto [Projeto]. Defina a cadeia de agendamento físico e prazos de devolução sob responsabilidade de [LogisticaLead]."
  },
  {
    id: "enc-13",
    category: "Encerramento & Lições Aprendidas",
    title: "Revisão de SLA e Estudo de Caso de Sucesso",
    description: "Analisa as métricas de performance do projeto transformando-o em um estudo de caso institucional.",
    template: "Crie a estrutura analítica de um Estudo de Caso de Sucesso baseado na entrega bem-sucedida do projeto [Projeto] da BU [BU]. Destaque as métricas robustas de otimização obtidas de [MetricaGanho]% e monte a narrativa para publicações institucionais da Neohype."
  },
  {
    id: "enc-14",
    category: "Encerramento & Lições Aprendidas",
    title: "Auditoria de Controles Finais SOX",
    description: "Valida a conformidade de todos os controles regulatórios exigidos antes do arquivamento do projeto.",
    template: "Realize a validação e certificação de controles internos de encerramento regulatório (SOX checklist) do projeto [Projeto]. Certifique-se de que os logs de homologação assinados e relatórios de auditorias periódicas estejam devidamente indexados no repositório de compliance."
  },
  {
    id: "enc-15",
    category: "Encerramento & Lições Aprendidas",
    title: "Planejamento de Transferência de Conhecimento",
    description: "Agenda sessões técnicas para repassar detalhes de códigos complexos desenvolvidos ao time cliente.",
    template: "Desenhe a agenda detalhada do programa de Transferência de Conhecimento (KT) técnica do projeto [Projeto] operada para o time interno do parceiro [Cliente]. Defina as 4 síncronas técnicas agendadas sobre a arquitetura de microsserviços sob facilitação do arquiteto [TechLead]."
  },
  {
    id: "enc-16",
    category: "Encerramento & Lições Aprendidas",
    title: "Encerramento de Orçamentos e Contas Gerenciais",
    description: "Instruções formais para encerrar centros de custos de projetos finalizados e evitar despesas indevidas.",
    template: "Elabore a solicitação formal de encerramento do Centro de Custo gerencial do projeto [Projeto] sediado sob a BU [BU]. Determine o cancelamento preventivo de faturamentos automáticos recorrentes e providências orçamentárias de liquidação junto ao financeiro sob a liderança de [ControladoriaLead]."
  },
  {
    id: "enc-17",
    category: "Encerramento & Lições Aprendidas",
    title: "Termo de Encerramento de Alocação de Infraestrutura Cloud",
    description: "Desativação e exclusão preventiva de instâncias cloud e bases de dados temporárias de testes.",
    template: "Escreva a ordem técnica de desativação e deleção segura de instâncias temporárias de computação cloud e bases de dados em Staging criados exclusivamente no projeto [Projeto]. Garanta backups criptografados armazenados em [BackupBucket] e a desativação de recursos para redução imediata de gastos."
  },
  {
    id: "enc-18",
    category: "Encerramento & Lições Aprendidas",
    title: "Modelagem de Auditoria de Custos de Consultorias",
    description: "Consolida as horas faturadas por consultorias externas confrontando relatórios de horas trabalhadas.",
    template: "Faça o fechamento financeiro e auditoria de faturamento de horas (Timesheets) da consultoria parceira [Consultoria] alocada no projeto [Projeto]. Mapeie as inconformidades ou desvios de horas reportados e emita o parecer de governança para aprovação final de faturamento."
  },
  {
    id: "enc-19",
    category: "Encerramento & Lições Aprendidas",
    title: "Métricas Consolidadas de Velocidade de Equipe",
    description: "Gera a análise retrospectiva sobre a velocidade e taxas de desvios da equipe ao longo de todas as sprints.",
    template: "Consolide as métricas operacionais de produtividade e velocidade da squad ágil do projeto [Projeto]. Apresente o gráfico textual de evolução de Story Points entregues por Sprint, a taxa média de retrabalhos técnicos por sprint e aponte sugestões de processos para próximos projetos."
  },
  {
    id: "enc-20",
    category: "Encerramento & Lições Aprendidas",
    title: "Termo de Consentimento de Uso de Imagem e Marca",
    description: "Redige autorizações para exibir a marca e nome do cliente em divulgações institucionais de sucesso.",
    template: "Desenvolva o Termo de Consentimento e Autorização formal de uso de imagem e divulgação de marca a ser assinado pelo patrocinador do cliente [Cliente]. Permita o uso das métricas do projeto [Projeto] em canais corporativos públicos associados à BU de Innovations da Neohype."
  }
];
