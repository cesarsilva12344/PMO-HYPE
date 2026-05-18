import { create } from 'zustand';

export type UserRole = 'auditor' | 'gestor' | 'usuario';

export interface AuditEntry {
  id: string;
  date: string;
  action: string;
  user: string;
  details?: string;
}

export interface Project {
  id: string;
  name: string;
  client: string;
  managerId: string;
  managerName: string;
  status: 'active' | 'on_hold' | 'completed';
  progress: number;
  startDate: string;
  endDate: string;
  health: 'green' | 'yellow' | 'red';
  history: AuditEntry[];
  createdAt: string;
  updatedAt: string;
}

interface ProjectState {
  projects: Project[];
  addProject: (project: Omit<Project, 'id' | 'history' | 'createdAt' | 'updatedAt'>, userName: string) => void;
  updateProject: (id: string, updates: Partial<Project>, userName: string) => void;
  getProjectsByUser: (userId: string, role: UserRole) => Project[];
}

export const useProjectStore = create<ProjectState>((set, get) => ({
  projects: [
    {
      id: 'p1',
      name: 'Transformação Digital V3',
      client: 'Globex Corp',
      managerId: '1',
      managerName: 'Neo Admin',
      status: 'active',
      progress: 75,
      startDate: '2026-01-10',
      endDate: '2026-12-20',
      health: 'green',
      createdAt: '2026-01-01T10:00:00Z',
      updatedAt: '2026-05-12T15:30:00Z',
      history: [
        { id: 'h1', date: '2026-05-10T09:00:00Z', action: 'Atualização de Status Report', user: 'Neo Admin' },
        { id: 'h2', date: '2026-05-12T15:30:00Z', action: 'Change Request Aprovada', user: 'Diretoria' }
      ]
    },
    {
      id: 'p2',
      name: 'Migração Cloud Azure',
      client: 'Nexus Info',
      managerId: '2',
      managerName: 'Consultor Junior',
      status: 'active',
      progress: 45,
      startDate: '2026-03-01',
      endDate: '2026-08-15',
      health: 'yellow',
      createdAt: '2026-03-01T08:00:00Z',
      updatedAt: '2026-05-01T11:00:00Z',
      history: [
        { id: 'h3', date: '2026-05-01T11:00:00Z', action: 'Início da Fase de Execução', user: 'Consultor Junior' }
      ]
    }
  ],
  addProject: (project, userName) => set((state) => {
    const newId = Math.random().toString(36).substr(2, 9);
    const now = new Date().toISOString();
    return {
      projects: [...state.projects, {
        ...project,
        id: newId,
        createdAt: now,
        updatedAt: now,
        history: [{ 
          id: Math.random().toString(36).substr(2, 9), 
          date: now, 
          action: 'Projeto Criado', 
          user: userName 
        }]
      }]
    };
  }),
  updateProject: (id, updates, userName) => set((state) => {
    const now = new Date().toISOString();
    return {
      projects: state.projects.map(p => {
        if (p.id === id) {
          const changedFields = Object.keys(updates).filter(key => (updates as any)[key] !== (p as any)[key]);
          if (changedFields.length === 0) return p;

          const auditEntry: AuditEntry = {
            id: Math.random().toString(36).substr(2, 9),
            date: now,
            action: 'Alteração no Projeto',
            user: userName,
            details: `Campos alterados: ${changedFields.join(', ')}`
          };

          return { 
            ...p, 
            ...updates, 
            updatedAt: now,
            history: [auditEntry, ...p.history]
          };
        }
        return p;
      })
    };
  }),
  getProjectsByUser: (userId, role) => {
    const { projects } = get();
    // Gestores e Auditores vêem tudo. Usuários vêem apenas seus próprios projetos.
    if (role === 'gestor' || role === 'auditor') return projects;
    return projects.filter(p => p.managerId === userId);
  }
}));
