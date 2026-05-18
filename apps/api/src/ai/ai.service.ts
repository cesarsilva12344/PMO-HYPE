import { Injectable, Logger } from '@nestjs/common';
import { NEOHYPE_BRAND_CONFIG, applyBrandingGuardrail } from './neohype-brand.config';

@Injectable()
export class AIService {
  private readonly logger = new Logger(AIService.name);

  async analyzeDocumentCompliance(documentName: string, context: any): Promise<{ score: number; feedback: string; compliant: boolean }> {
    this.logger.log(`Analisando conformidade do documento: ${documentName}`);
    
    // Simulação de processamento de IA
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Validar conformidade de marca e termos proibidos
    const textToCheck = `${documentName} ${JSON.stringify(context || {})}`;
    const brandingResult = applyBrandingGuardrail(textToCheck);

    let score = 0.88 + Math.random() * 0.12;
    let feedback = 'Documento em conformidade com as diretrizes do PMO Neohype.';

    if (documentName.toLowerCase().includes('cronograma')) {
      feedback = 'Cronograma validado com sucesso. Datas e marcos estão alinhados com o planejado da BU correspondente.';
    } else if (documentName.toLowerCase().includes('kick off')) {
      feedback = 'Ata de Kick-off completa. Stakeholders principais e alinhamentos de entrega bem definidos.';
    }

    if (!brandingResult.compliant) {
      score = 0.45; // Penalização por violação de branding
      feedback = `[FALHA DE CONFORMIDADE DE BRANDING] 
O documento viola as regras de marca corporativa da Neohype. 
Detectamos menções a nomes legados desatualizados (como "Neobpo" ou "Hypeone"). 
Por favor, atualize o documento substituindo estes termos por "Neohype" em conformidade com nosso posicionamento e slogan oficial: "${NEOHYPE_BRAND_CONFIG.slogan}".
As nossas três Unidades de Negócio (BUs) são: Customer Experience (CX), Innovations e Shield.
Consulte o guia oficial: ${NEOHYPE_BRAND_CONFIG.links.rebranding}`;
    }

    return {
      score: parseFloat(score.toFixed(2)),
      feedback,
      compliant: brandingResult.compliant
    };
  }

  async generateProjectSummary(history: any[]): Promise<string> {
    // Mock de sumário gerado por IA
    return 'O projeto apresenta um desempenho estável, com aderência de 95% ao planejado na fase atual, sob a governança e metodologias oficiais Neohype.';
  }

  async chatWithAI(message: string, history: { role: string; content: string }[]): Promise<string> {
    this.logger.log(`Processando mensagem do H.AI Assistant: "${message}"`);
    
    await new Promise(resolve => setTimeout(resolve, 800));

    const lowerMsg = message.toLowerCase();

    // Guardrail de Naming Legado no chat
    const brandCheck = applyBrandingGuardrail(message);
    if (!brandCheck.compliant) {
      return `Olá! Percebi que você mencionou um termo legado desatualizado do grupo ("Neobpo" or "Hypeone").

Como assistente de Governança H.AI da Neohype, gostaria de lembrá-lo que agora somos unificados sob a marca **Neohype**! Nosso slogan oficial é: **"${NEOHYPE_BRAND_CONFIG.slogan}"**.

Por favor, atualize sua nomenclatura operacional nas comunicações e documentos do PMO. Nossas três divisões de negócio (BUs) são:
1. **Customer Experience (CX)**: Relações humanas com eficiência operacional.
2. **Innovations**: Onde a inovação, desenvolvimento e IA Generativa acontecem.
3. **Shield**: Nosso escudo de segurança digital, LGPD e compliance SOX.

Saiba mais no material institucional da Neohype: ${NEOHYPE_BRAND_CONFIG.links.institutional}`;
    }

    // Perguntas frequentes sobre a Neohype / BUs
    if (lowerMsg.includes('bu') || lowerMsg.includes('unidade de negocio') || lowerMsg.includes('divisão') || lowerMsg.includes('divisoes')) {
      return `A **Neohype** é estruturada estrategicamente em três principais Unidades de Negócio (BUs):

1. **Customer Experience (CX)**: Foco em prover operações eficientes e conexões humanas valiosas de atendimento.
2. **Innovations**: Nosso motor de inovação digital, inteligência artificial generativa e desenvolvimento de softwares e produtos modernos.
3. **Shield**: Unidade dedicada a segurança da informação, conformidade legal com a LGPD e auditorias de governança e controles internos (SOX).

Tudo isso impulsionado pelo nosso slogan: **"${NEOHYPE_BRAND_CONFIG.slogan}"**!`;
    }

    if (lowerMsg.includes('slogan') || lowerMsg.includes('posicionamento') || lowerMsg.includes('marca')) {
      return `O slogan institucional da **Neohype** é: **"${NEOHYPE_BRAND_CONFIG.slogan}"**.

Nosso tom de voz corporativo baseia-se em três pilares fundamentais:
* **Visionário**: Inspirar e pavimentar o futuro digital.
* **Humano**: Colocar as pessoas sempre no centro de tudo o que criamos.
* **Especialista**: Entregar com rigor técnico, profundidade analítica e excelência impecável.

Para entender todos os detalhes da nossa identidade visual e estratégica, acesse o guia de Rebranding: ${NEOHYPE_BRAND_CONFIG.links.rebranding}`;
    }

    if (lowerMsg.includes('link') || lowerMsg.includes('documento') || lowerMsg.includes('material')) {
      return `Aqui estão os documentos de referência oficiais da **Neohype**:
* **Manual de Rebranding & Naming**: ${NEOHYPE_BRAND_CONFIG.links.rebranding}
* **Material Institucional Oficial**: ${NEOHYPE_BRAND_CONFIG.links.institutional}

Use estes links para garantir conformidade completa em todas as suas propostas e auditorias!`;
    }

    if (lowerMsg.includes('auditoria') || lowerMsg.includes('compliance') || lowerMsg.includes('sox') || lowerMsg.includes('regulamento')) {
      return `A governança e auditoria no ecossistema do **PMO HYPE** são guiadas pela BU **Shield**.
Apoiamos os Gerentes de Projeto na validação de conformidade de documentos para auditorias de conformidade com SOX (Sarbanes-Oxley), LGPD e boas práticas de PMO.

Você pode enviar documentos no módulo de **Controle de Auditoria** para analisar o nível de conformidade de forma totalmente automatizada por nossa IA de governança!`;
    }

    if (lowerMsg.includes('projeto') || lowerMsg.includes('gerente') || lowerMsg.includes('gp')) {
      return `No **PMO HYPE**, os Gerentes de Projetos (GPs) têm acesso restrito e focado apenas nos projetos e auditorias de seus respectivos escopos de liderança.
Já os administradores do PMO visualizam de forma consolidada todo o portfólio corporativo e relatórios macro.

Dessa forma, garantimos a privacidade dos dados, isolamento de riscos e agilidade operacional em toda a organização Neohype.`;
    }

    // Resposta geral de governança
    return `Olá! Sou o **H.AI**, seu assistente virtual de inteligência de governança e controle do PMO da **Neohype**. 

Como posso ajudar você hoje nas auditorias de projetos, criação de documentos ou verificação de conformidade de marca com as diretrizes do grupo? Lembre-se: **"Com digital, tudo acontece"**!`;
  }

  /**
   * Corrige termos legados de marca em uma string de forma insensível a maiúsculas e minúsculas
   * e adiciona o log de correção se houver substituição.
   */
  private correctBranding(text: string, fieldName: string, corrections: { original: string; corrected: string; field: string }[]): string {
    if (!text) return text;
    let newText = text;
    const legacyNames = ['neobpo', 'hypeone', 'neo bpo', 'hype one'];
    
    for (const legacy of legacyNames) {
      const regex = new RegExp(legacy, 'gi');
      if (regex.test(newText)) {
        const matches = newText.match(regex);
        if (matches) {
          matches.forEach(match => {
            // Evita duplicar logs para o mesmo campo e mesmo termo
            if (!corrections.some(c => c.field === fieldName && c.original === match)) {
              corrections.push({
                original: match,
                corrected: 'Neohype',
                field: fieldName
              });
            }
          });
        }
        newText = newText.replace(regex, 'Neohype');
      }
    }
    return newText;
  }

  /**
   * Sanitiza recursivamente qualquer objeto ou array de dados estruturados para garantir
   * conformidade de marca com a Neohype.
   */
  private sanitizeObjectBranding(obj: any, corrections: { original: string; corrected: string; field: string }[]): any {
    if (typeof obj === 'string') {
      return this.correctBranding(obj, 'Texto Geral', corrections);
    }
    if (Array.isArray(obj)) {
      return obj.map((item, idx) => {
        if (typeof item === 'string') {
          return this.correctBranding(item, `Item [${idx}]`, corrections);
        } else if (typeof item === 'object' && item !== null) {
          return this.sanitizeObjectBranding(item, corrections);
        }
        return item;
      });
    }
    if (typeof obj === 'object' && obj !== null) {
      const newObj = { ...obj };
      for (const key in newObj) {
        if (typeof newObj[key] === 'string') {
          newObj[key] = this.correctBranding(newObj[key], key, corrections);
        } else if (typeof newObj[key] === 'object' && newObj[key] !== null) {
          newObj[key] = this.sanitizeObjectBranding(newObj[key], corrections);
        }
      }
      return newObj;
    }
    return obj;
  }

  /**
   * Processa transcrições do Teams, extrai as informações estruturadas dependendo do tipo
   * de documento e aplica o guardrail de compliance de marca da Neohype.
   */
  async processTranscript(transcript: string, type: string): Promise<any> {
    this.logger.log(`Processando transcrição do Teams para tipo: ${type}`);

    // Simulação do tempo de processamento da IA
    await new Promise(resolve => setTimeout(resolve, 1800));

    const lowerTranscript = transcript.toLowerCase();
    const corrections: { original: string; corrected: string; field: string }[] = [];

    let structuredData: any = {};

    // Função interna para extrair valores baseados em regex simples ou devolver defaults
    const extractRegex = (regexList: RegExp[], defaultValue: string): string => {
      for (const regex of regexList) {
        const match = transcript.match(regex);
        if (match && match[1]) {
          return match[1].trim();
        }
      }
      return defaultValue;
    };

    if (type === 'kickoff-meeting') {
      // Extrair Cliente
      const client = extractRegex(
        [/cliente:\s*([^\n\r]+)/i, /cliente\s+([^\n\r,]+)/i, /client:\s*([^\n\r]+)/i],
        'OmniChannel SA'
      );

      // Extrair Projeto
      const projectName = extractRegex(
        [/projeto:\s*([^\n\r]+)/i, /projeto\s+([^\n\r,]+)/i, /project:\s*([^\n\r]+)/i],
        'IA Corporativa 2026'
      );

      // Extrair Data
      const kickoffDate = extractRegex(
        [/data:\s*([^\n\r]+)/i, /date:\s*([^\n\r]+)/i],
        new Date().toISOString().split('T')[0]
      );

      // Extrair GP
      const gpName = extractRegex(
        [/gp:\s*([^\n\r]+)/i, /gerente de projeto:\s*([^\n\r]+)/i, /gerente:\s*([^\n\r]+)/i, /responsável:\s*([^\n\r]+)/i],
        'Laura Vasconcelos'
      );

      // Objetivo
      const objective = extractRegex(
        [/objetivo:\s*([^\n\r]+)/i, /objective:\s*([^\n\r]+)/i],
        'Estabelecer os fundamentos de governança e integrar o motor H.AI da Neohype à infraestrutura legada do cliente.'
      );

      // Inclusões/Exclusões do escopo
      let inclusions = [
        { text: 'Integração de 12 bases relacionais no Azure SQL' },
        { text: 'Configuração da Matriz de Riscos 5x5 em tempo real' },
        { text: 'Painéis analíticos customizados via Recharts' }
      ];
      let exclusions = [
        { text: 'Suporte a infraestruturas locais fora do escopo Cloud' },
        { text: 'Treinamento presencial de equipe fora de São Paulo' }
      ];

      // Tentar inferir inclusões se listadas na transcrição
      if (lowerTranscript.includes('inclui') || lowerTranscript.includes('inclus') || lowerTranscript.includes('inclusões')) {
        const lines = transcript.split('\n');
        const foundInc: { text: string }[] = [];
        for (const line of lines) {
          const l = line.toLowerCase();
          if ((l.includes('-') || l.includes('*') || l.includes('1.') || l.includes('2.') || l.includes('3.')) && 
              (l.includes('integra') || l.includes('configura') || l.includes('desenvolv') || l.includes('implementa') || l.includes('painel') || l.includes('escopo'))) {
            const cleanText = line.replace(/^[\s\-\*0-9\.\:]+/, '').trim();
            if (cleanText.length > 5 && cleanText.length < 100 && !l.includes('não')) {
              foundInc.push({ text: cleanText });
            }
          }
        }
        if (foundInc.length > 0) inclusions = foundInc.slice(0, 4);
      }

      // Tentar inferir exclusões
      if (lowerTranscript.includes('exclui') || lowerTranscript.includes('exclus') || lowerTranscript.includes('exclusões') || lowerTranscript.includes('fora do escopo')) {
        const lines = transcript.split('\n');
        const foundExc: { text: string }[] = [];
        for (const line of lines) {
          const l = line.toLowerCase();
          if ((l.includes('-') || l.includes('*') || l.includes('1.') || l.includes('2.')) && 
              (l.includes('fora') || l.includes('não inclui') || l.includes('exclui') || l.includes('suporte local') || l.includes('treinamento'))) {
            const cleanText = line.replace(/^[\s\-\*0-9\.\:]+/, '').trim();
            if (cleanText.length > 5 && cleanText.length < 100) {
              foundExc.push({ text: cleanText });
            }
          }
        }
        if (foundExc.length > 0) exclusions = foundExc.slice(0, 3);
      }

      // Next Steps
      let nextSteps = [
        { action: 'Configuração de chaves de API', owner: 'Laura Vasconcelos', deadline: '05/06/2026' },
        { action: 'Alocação de time técnico', owner: 'Rodrigo Lima', deadline: '08/06/2026' }
      ];

      // Tentar inferir próximos passos
      if (lowerTranscript.includes('próximos passos') || lowerTranscript.includes('próximo passo') || lowerTranscript.includes('ação') || lowerTranscript.includes('prazo')) {
        const lines = transcript.split('\n');
        const foundSteps: { action: string; owner: string; deadline: string }[] = [];
        for (const line of lines) {
          const l = line.toLowerCase();
          if ((l.includes('-') || l.includes('*') || l.includes('resp:') || l.includes('prazo:')) && 
              (l.includes('configura') || l.includes('envia') || l.includes('aloca') || l.includes('reunião') || l.includes('desenvolve'))) {
            const respMatch = line.match(/(?:resp|responsável|dono):\s*([^\s,]+)/i);
            const prazoMatch = line.match(/(?:prazo|data|deadline):\s*([0-9\/]+)/i);
            const actionClean = line.replace(/(?:resp|responsável|dono|prazo|data|deadline)[\s\:\,0-9\/]*/gi, '')
                                     .replace(/^[\s\-\*0-9\.\:]+/, '')
                                     .trim();
            if (actionClean.length > 5) {
              foundSteps.push({
                action: actionClean,
                owner: respMatch ? respMatch[1] : 'Laura Vasconcelos',
                deadline: prazoMatch ? prazoMatch[1] : '17/05/2026'
              });
            }
          }
        }
        if (foundSteps.length > 0) nextSteps = foundSteps.slice(0, 4);
      }

      structuredData = {
        client,
        projectName,
        kickoffDate,
        gpName,
        objective,
        benefits: 'Aumento de 35% na eficiência do processamento de auditoria e automação de alertas de conformidade.',
        inclusions,
        exclusions,
        governance: [
          { role: 'Patrocinador Executivo', name: 'Lívia Andrade', responsibility: 'Aprovação de orçamentos e validação de escopos macro' },
          { role: 'Gerente de Projeto (PMO)', name: 'Laura Vasconcelos', responsibility: 'Gestão diária, entrega de milestones e governança de riscos' }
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
        nextSteps
      };
    } else if (type === 'change-request') {
      const client = extractRegex(
        [/cliente:\s*([^\n\r]+)/i, /cliente\s+([^\n\r,]+)/i, /client:\s*([^\n\r]+)/i],
        'Neohype Inc.'
      );

      const project = extractRegex(
        [/projeto:\s*([^\n\r]+)/i, /projeto\s+([^\n\r,]+)/i, /project:\s*([^\n\r]+)/i],
        'Plataforma Hype-Core'
      );

      const preparedBy = extractRegex(
        [/gp:\s*([^\n\r]+)/i, /preparado por:\s*([^\n\r]+)/i, /responsável:\s*([^\n\r]+)/i],
        'Laura Vasconcelos'
      );

      const requestDate = extractRegex(
        [/data:\s*([^\n\r]+)/i, /date:\s*([^\n\r]+)/i],
        new Date().toISOString().split('T')[0]
      );

      let changeType = 'ESCOPO';
      if (lowerTranscript.includes('prazo') || lowerTranscript.includes('cronograma') || lowerTranscript.includes('data')) {
        changeType = 'PRAZO';
      } else if (lowerTranscript.includes('custo') || lowerTranscript.includes('orçamento') || lowerTranscript.includes('preço') || lowerTranscript.includes('valor')) {
        changeType = 'CUSTO';
      } else if (lowerTranscript.includes('qualidade') || lowerTranscript.includes('teste') || lowerTranscript.includes('bugs')) {
        changeType = 'QUALIDADE';
      }

      const description = extractRegex(
        [/descrição:\s*([^\n\r]+)/i, /mudança:\s*([^\n\r]+)/i, /description:\s*([^\n\r]+)/i],
        'Implementação de novo gateway de segurança para o chat e validação inteligente de guardrails adicionais solicitada pela diretoria de governança.'
      );

      const justification = extractRegex(
        [/justificativa:\s*([^\n\r]+)/i, /motivo:\s*([^\n\r]+)/i, /justification:\s*([^\n\r]+)/i],
        'Garantir conformidade total com os termos da LGPD e evitar vazamento de dados corporativos confidenciais.'
      );

      structuredData = {
        client,
        project,
        preparedBy,
        requestDate,
        changeNumber: `CR-2026-${Math.floor(100 + Math.random() * 900)}`,
        changeType,
        description,
        justification
      };
    } else {
      const title = extractRegex(
        [/titulo:\s*([^\n\r]+)/i, /título:\s*([^\n\r]+)/i, /title:\s*([^\n\r]+)/i],
        'RELATÓRIO OPERACIONAL AD-HOC'
      );

      const preparedBy = extractRegex(
        [/preparado por:\s*([^\n\r]+)/i, /gp:\s*([^\n\r]+)/i],
        'Laura Vasconcelos'
      );

      structuredData = {
        title,
        preparedBy,
        date: new Date().toISOString().split('T')[0],
        content: transcript.length > 200 ? transcript.slice(0, 200) + '...' : transcript,
        details: [
          { label: 'Versão da Matriz', value: '5x5 Standard' },
          { label: 'Ambiente', value: 'Produção Azure' },
          { label: 'Compliance Index', value: 'A+ (98%)' }
        ]
      };
    }

    // Aplicar guardrails e higienização automática recursiva nos campos estruturados
    const sanitizedData = this.sanitizeObjectBranding(structuredData, corrections);

    // Também verificar se a transcrição bruta viola branding geral
    const brandingResult = applyBrandingGuardrail(transcript);

    return {
      success: true,
      data: sanitizedData,
      compliant: brandingResult.compliant && corrections.length === 0,
      correctionsLog: corrections,
      warnings: corrections.map(c => `Campo "${c.field}": Substituído termo legado desatualizado "${c.original}" por "${c.corrected}" em conformidade com as diretrizes de branding da Neohype.`)
    };
  }
}
