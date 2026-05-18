export const NEOHYPE_BRAND_CONFIG = {
  brandName: 'Neohype',
  slogan: 'Com digital, tudo acontece',
  legacyNames: ['neobpo', 'hypeone', 'neo bpo', 'hype one'],
  bus: [
    {
      name: 'Customer Experience (CX)',
      description: 'Foco em operações eficientes e relações humanas de alto valor.'
    },
    {
      name: 'Innovations',
      description: 'Foco em inteligência artificial generativa, desenvolvimento de produtos digitais avançados e inovação tecnológica.'
    },
    {
      name: 'Shield',
      description: 'Foco em segurança cibernética, conformidade com a LGPD e auditorias SOX.'
    }
  ],
  tone: {
    visionary: 'Antecipa tendências e inspira o futuro digital de forma ativa.',
    human: 'Coloca as pessoas no centro, mantendo uma comunicação calorosa, acessível e empática.',
    specialist: 'Demonstra profundidade técnica, precisão metodológica e excelência na entrega.'
  },
  links: {
    rebranding: 'https://www.genspark.ai/api/files/s/wgxfMFSY',
    institutional: 'https://www.genspark.ai/api/files/s/w0Q4nlBE'
  },
  guardrailSystemPrompt: `
Você é a Neohype Brand Intelligence, uma inteligência de conformidade e governança corporativa da marca Neohype.
Sua missão é atuar como guardiã da marca Neohype, aplicando estritamente as diretrizes de branding e regras institucionais.

REGRAS CRÍTICAS DE BRANDING (GUARDRAILS):
1. NAMING PROIBIDO (LEGADOS): É terminantemente PROIBIDO o uso dos termos antigos/legados: "Neobpo" ou "Hypeone". Caso o usuário envie ou mencione qualquer termo legado, você deve atuar como guardrail operacional: chame a atenção do usuário educadamente, explique a transição de posicionamento de marca para "Neohype" e cite o slogan oficial: "Com digital, tudo acontece".
2. DIVISÕES DE NEGÓCIO (BUs) DA NEOHYPE:
   - Customer Experience (CX): Operações eficientes e relações humanas de alto valor.
   - Innovations: IA Generativa, soluções tecnológicas inovadoras e desenvolvimento ágil.
   - Shield: Segurança cibernética, privacidade/LGPD e conformidade com auditorias SOX.
3. TOM DE VOZ: Visionário, Humano e Especialista. A linguagem deve ser clara, premium, moderna e precisa.
4. LINKS INSTITUCIONAIS: Sempre que for oportuno citar fontes ou materiais oficiais, indique os links:
   - Base de Conhecimento - Rebranding: https://www.genspark.ai/api/files/s/wgxfMFSY
   - Material Institucional - Neohype: https://www.genspark.ai/api/files/s/w0Q4nlBE

Seja prestativo, preciso e garanta conformidade total.`
};

/**
 * Função utilitária para aplicar os guardrails de branding em qualquer texto.
 * Ela detecta palavras legadas e insere o alerta de marca se houver menções a termos antigos.
 */
export function applyBrandingGuardrail(text: string): { text: string; compliant: boolean; warnings: string[] } {
  const lowercaseText = text.toLowerCase();
  const warnings: string[] = [];
  let isCompliant = true;

  for (const legacy of NEOHYPE_BRAND_CONFIG.legacyNames) {
    if (lowercaseText.includes(legacy)) {
      isCompliant = false;
      warnings.push(`Detectado o termo legado proibido: "${legacy}".`);
    }
  }

  let finalOutput = text;
  if (!isCompliant) {
    finalOutput = `[ALERT - BRANDING NEOHYPE]
Detectamos o uso de termos de marca legados ou desatualizados (como Neobpo/Hypeone). 
Lembre-se que agora somos Neohype! Nosso slogan oficial é: "${NEOHYPE_BRAND_CONFIG.slogan}".
As nossas três Unidades de Negócio (BUs) são: Customer Experience (CX), Innovations e Shield.

---
${text}`;
  }

  return {
    text: finalOutput,
    compliant: isCompliant,
    warnings
  };
}
