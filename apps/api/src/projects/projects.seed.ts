import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { ProjectStatus } from '@pmo/common';

@Injectable()
export class ProjectsSeedService implements OnModuleInit {
  private readonly logger = new Logger(ProjectsSeedService.name);

  constructor(private readonly projectsService: ProjectsService) {}

  async onModuleInit() {
    const projects = await this.projectsService.findAll();
    if (projects.length === 0) {
      this.logger.log('Semeando dados iniciais de projetos...');
      await this.seed();
    }
  }

  private async seed() {
    const mockProjects = [
      {
        title: 'Implementação de IA Generativa - Neohype',
        description: 'Projeto estratégico para integração de modelos LLM nos workflows operacionais.',
        managerId: '1',
        managerName: 'Administrador PMO',
        status: ProjectStatus.EXECUCAO,
        startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 dias atrás
        progress: 45,
      },
      {
        title: 'Migração Cloud Azure 2026',
        description: 'Migração completa do datacenter legado para infraestrutura Azure.',
        managerId: '1',
        managerName: 'Administrador PMO',
        status: ProjectStatus.PLANEJAMENTO,
        startDate: new Date(),
        progress: 5,
      },
      {
        title: 'Auditoria de Compliance Financeiro',
        description: 'Revisão de todos os processos financeiros para conformidade SOX.',
        managerId: '2',
        managerName: 'João Silva',
        status: ProjectStatus.CONCLUIDO,
        startDate: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000),
        endDate: new Date(),
        progress: 100,
      }
    ];

    for (const projectData of mockProjects) {
      const project = await this.projectsService.create(projectData);
      
      // Criar alguns snapshots históricos para a Curva S do primeiro projeto
      if (project.title.includes('IA Generativa')) {
        for (let i = 1; i <= 4; i++) {
          const snapshotDate = new Date(project.startDate);
          snapshotDate.setDate(snapshotDate.getDate() + (i * 7));
          
          // Simular snapshots retroativos
          // @ts-ignore - Acessando método privado para seed
          await this.projectsService.snapshotRepository.save({
            projectId: project.id,
            actualProgress: i * 10,
            plannedProgress: i * 12,
            recordedAt: snapshotDate,
          });
        }
      }
    }

    this.logger.log('Dados semeados com sucesso.');
  }
}
