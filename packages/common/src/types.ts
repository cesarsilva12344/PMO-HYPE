export enum UserRole {
  ADMIN = 'ADMIN',
  AUDITOR = 'AUDITOR',
  GESTOR = 'GESTOR',
  USUARIO = 'USUARIO',
}

export enum ProjectStatus {
  PLANEJAMENTO = 'PLANEJAMENTO',
  EXECUCAO = 'EXECUCAO',
  SUSPENSO = 'SUSPENSO',
  CONCLUIDO = 'CONCLUIDO',
  ATRASADO = 'ATRASADO',
}

export interface ProjectMetadata {
  segmento?: string;
  prioridade?: 'ALTA' | 'MEDIA' | 'BAIXA';
  orcamento?: number;
  tags?: string[];
}

export interface ProjectEvent {
  id: string;
  type: string;
  timestamp: Date;
  userId: string;
  userName: string;
  payload: any;
  correlationId: string;
}

export interface AuditEntry {
  id: string;
  action: string;
  timestamp: Date;
  userId: string;
  userName: string;
  changes: {
    field: string;
    oldValue: any;
    newValue: any;
  }[];
  aiScore?: number;
  aiFeedback?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  managerId: string;
  managerName: string;
  status: ProjectStatus;
  startDate: Date;
  endDate?: Date;
  progress: number;
  metadata: ProjectMetadata;
  history: AuditEntry[];
  events: ProjectEvent[];
}
