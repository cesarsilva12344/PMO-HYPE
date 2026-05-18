import * as z from 'zod';

export const formSchema = z.object({
  documentType: z.enum(['status_report', 'change_request', 'kick_off']),
  templateVersion: z.string().optional(),
  clientName: z.string().min(2, "Obrigatório"),
  projectName: z.string().min(2, "Obrigatório"),
  reportDate: z.string(),
  currentMarkerDate: z.string().optional(),
  // Status Report specific
  scopeObjective: z.string().optional(),
  scopeBenefits: z.array(z.string()).optional(),
  kpiPrevisto: z.number().optional(),
  kpiRealizado: z.number().optional(),
  kpiDesvio: z.number().optional(),
  lastActivities: z.array(z.string()).optional(),
  mainMonthActivities: z.array(z.string()).optional(),
  issuesAndRisks: z.string().optional(),
  nextSteps: z.array(z.string()).optional(),
  stakeholders: z.array(z.object({
    name: z.string(),
    role: z.string(),
    contact: z.string().optional()
  })).optional(),
  tasks: z.array(z.object({
    id: z.string(),
    name: z.string(),
    start: z.string(),
    end: z.string(),
    progress: z.number(),
    status: z.enum(['on_track', 'delayed', 'completed']),
    isMilestone: z.boolean().optional(),
    responsible: z.string().optional()
  })).optional(),
  detailedRisks: z.array(z.object({
    id: z.string(),
    description: z.string(),
    type: z.enum(['Escopo', 'Cronograma', 'Custos', 'Recursos', 'Comunicação', 'Técnicos', 'Externos', 'Integrações', 'Usuários Finais', 'Qualidade', 'Governança']).optional(),
    impact: z.enum(['low', 'medium', 'high']),
    probability: z.enum(['low', 'medium', 'high']).optional(),
    mitigation: z.string(),
    openDate: z.string().optional()
  })).optional(),
  detailedIssues: z.array(z.object({
    id: z.string(),
    description: z.string(),
    type: z.enum(['Escopo', 'Cronograma', 'Custos', 'Recursos', 'Comunicação', 'Técnicos', 'Externos', 'Integrações', 'Usuários Finais', 'Qualidade', 'Governança']).optional(),
    impact: z.enum(['low', 'medium', 'high']),
    probability: z.enum(['low', 'medium', 'high']).optional(),
    mitigation: z.string(),
    openDate: z.string().optional()
  })).optional(),
  issuesAndRisksSummary: z.string().optional(),
  // Change Request specific
  changeName: z.string().optional(),
  changeDescription: z.string().optional(),
  changeJustification: z.string().optional(),
  changeImpactScope: z.string().optional(),
  changeImpactSchedule: z.string().optional(),
  changeImpactCost: z.string().optional(),
  changeRejectionReason: z.string().optional(),
  changeComments: z.string().optional(),
  changeSignatures: z.string().optional(),
  changeType: z.enum(['Custo', 'Recurso', 'Tempo', 'Escopo']).optional(),
  changeNumber: z.string().optional(),
  preparedBy: z.string().optional()
});

export type StatusReportPayload = z.infer<typeof formSchema>;

export const kickOffSchema = z.object({
  documentType: z.literal("kick_off"),
  templateVersion: z.string(),
  clientName: z.string().min(2, "Obrigatório"),
  projectName: z.string().min(2, "Obrigatório"),
  reportDate: z.string(),
  currentMarkerDate: z.string().optional(),
  markerPosition: z.number().optional(),
  pmName: z.string().min(2, "Obrigatório"),
  objective: z.string(),
  benefits: z.array(z.string()).optional(),
  scopeIncluded: z.array(z.string()),
  scopeExcluded: z.array(z.string()),
  governance: z.array(z.object({
    id: z.number(),
    role: z.string(),
    responsibility: z.string(),
    name: z.string(),
    icon: z.string().optional()
  })),
  milestones: z.array(z.object({
    name: z.string(),
    date: z.string(),
    side: z.enum(['up', 'down']).optional(),
    progress: z.number().optional()
  })),
  communicationPlan: z.array(z.object({
    ritual: z.string(),
    frequency: z.string(),
    participants: z.string(),
    icon: z.string().optional()
  })),
  risks: z.array(z.object({
    category: z.string(),
    description: z.string(),
    impact: z.enum(['low', 'medium', 'high']),
    probability: z.enum(['low', 'medium', 'high']),
    mitigation: z.string()
  })),
  assumptions: z.array(z.string()),
  nextSteps: z.array(z.object({
    task: z.string(),
    owner: z.string(),
    deadline: z.string()
  })).optional()
});

export type KickOffPayload = z.infer<typeof kickOffSchema>;

export interface Project {
  id: string;
  name: string;
  clientName: string;
  manager: string;
  status: 'active' | 'on_hold' | 'completed';
}
