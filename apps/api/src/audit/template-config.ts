import { ProjectStatus } from '@pmo/common';

export interface TemplateDefinition {
  name: string;
  fileName: string;
  description: string;
  requiredInPhase: ProjectStatus;
  criticality: 'HIGH' | 'MEDIUM' | 'LOW';
}

export const TEMPLATE_CONFIG: TemplateDefinition[] = [
  {
    name: 'Ata de Kick-off',
    fileName: 'Kick off.pptx',
    description: 'Documento inicial de alinhamento do projeto.',
    requiredInPhase: ProjectStatus.PLANEJAMENTO,
    criticality: 'HIGH',
  },
  {
    name: 'Cronograma Mestre',
    fileName: 'Modelo de Cronograma (Modelo Usado Comgas).mpp',
    description: 'Cronograma detalhado em MS Project.',
    requiredInPhase: ProjectStatus.PLANEJAMENTO,
    criticality: 'HIGH',
  },
  {
    name: 'Solicitação de Mudança',
    fileName: 'PRD-FOR-001-001 - Change Request.doc',
    description: 'Formalização de alterações de escopo ou prazo.',
    requiredInPhase: ProjectStatus.EXECUCAO,
    criticality: 'MEDIUM',
  },
  {
    name: 'Aceite de Homologação',
    fileName: 'PRD-FOR-001-002 - Aceite de Homologação.docx',
    description: 'Validação técnica das entregas.',
    requiredInPhase: ProjectStatus.EXECUCAO,
    criticality: 'MEDIUM',
  },
  {
    name: 'Status Report Mensal',
    fileName: 'Status_Report v2.pptx',
    description: 'Report executivo de progresso mensal.',
    requiredInPhase: ProjectStatus.EXECUCAO,
    criticality: 'HIGH',
  },
  {
    name: 'Termo de Encerramento',
    fileName: 'PRD-FOR-001-002 - Termo de Encerramento.docx',
    description: 'Formalização do encerramento do projeto.',
    requiredInPhase: ProjectStatus.CONCLUIDO,
    criticality: 'HIGH',
  },
  {
    name: 'Comunicado de Implantação',
    fileName: 'PRD-FOR-001-008 - Comunicado de Implantação.pptx',
    description: 'Comunicação oficial de go-live.',
    requiredInPhase: ProjectStatus.CONCLUIDO,
    criticality: 'MEDIUM',
  },
];
