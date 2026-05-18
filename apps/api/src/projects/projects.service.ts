import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProjectEntity } from './entities/project.entity';
import { ProjectSnapshotEntity } from './entities/project-snapshot.entity';
import { ProjectStatus } from '@pmo/common';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(ProjectEntity)
    private projectRepository: Repository<ProjectEntity>,
    @InjectRepository(ProjectSnapshotEntity)
    private snapshotRepository: Repository<ProjectSnapshotEntity>,
  ) {}

  async create(data: Partial<ProjectEntity>): Promise<ProjectEntity> {
    const project = this.projectRepository.create({
      ...data,
      status: ProjectStatus.PLANEJAMENTO,
      progress: 0,
      history: [{ action: 'CREATE', timestamp: new Date(), user: data.managerName }],
      events: [],
    });
    return this.projectRepository.save(project);
  }

  async findAll(managerId?: string): Promise<ProjectEntity[]> {
    const where = managerId ? { managerId } : {};
    return this.projectRepository.find({ 
      where,
      order: { updatedAt: 'DESC' } 
    });
  }

  async findOne(id: string): Promise<ProjectEntity> {
    const project = await this.projectRepository.findOne({ where: { id } });
    if (!project) {
      throw new NotFoundException(`Projeto com ID ${id} não encontrado`);
    }
    return project;
  }

  async update(id: string, data: Partial<ProjectEntity>): Promise<ProjectEntity> {
    const project = await this.findOne(id);
    
    // Registrar no histórico se houver mudança significativa
    if (data.status && data.status !== project.status) {
      project.history.push({
        action: 'STATUS_CHANGE',
        from: project.status,
        to: data.status,
        timestamp: new Date()
      });
    }

    if (data.progress !== undefined && data.progress !== project.progress) {
      project.history.push({
        action: 'PROGRESS_UPDATE',
        value: data.progress,
        timestamp: new Date()
      });
      // Criar snapshot para curva S quando o progresso muda
      await this.createSnapshot(id, data.progress);
    }

    await this.projectRepository.save({ ...project, ...data });
    return this.findOne(id);
  }

  async getTimeline(id: string) {
    const project = await this.findOne(id);
    
    // Se não houver marcos, criar marcos padrão para demonstração
    if (!project.milestones || project.milestones.length === 0) {
      project.milestones = [
        { id: 'm1', label: 'Início do Projeto', date: project.startDate, status: 'DONE' },
        { id: 'm2', label: 'Kick-off Meeting', date: new Date(project.startDate.getTime() + 7 * 24 * 60 * 60 * 1000), status: 'DONE' },
        { id: 'm3', label: 'Definição de Escopo', date: new Date(project.startDate.getTime() + 15 * 24 * 60 * 60 * 1000), status: 'IN_PROGRESS' },
        { id: 'm4', label: 'Homologação', date: new Date(project.startDate.getTime() + 45 * 24 * 60 * 60 * 1000), status: 'TODO' },
        { id: 'm5', label: 'Go-Live', date: project.endDate || new Date(project.startDate.getTime() + 60 * 24 * 60 * 60 * 1000), status: 'TODO' },
      ];
      await this.projectRepository.save(project);
    }

    return project.milestones;
  }

  async createSnapshot(projectId: string, actualProgress: number): Promise<ProjectSnapshotEntity> {
    const project = await this.findOne(projectId);
    
    // Lógica simplificada de progresso planejado: linear entre start e end date
    const now = new Date();
    const start = new Date(project.startDate);
    const end = project.endDate ? new Date(project.endDate) : new Date(start.getTime() + 90 * 24 * 60 * 60 * 1000); // Default 90 dias
    
    const totalDuration = end.getTime() - start.getTime();
    const elapsed = now.getTime() - start.getTime();
    const plannedProgress = Math.min(100, Math.max(0, (elapsed / totalDuration) * 100));

    const snapshot = this.snapshotRepository.create({
      projectId,
      actualProgress,
      plannedProgress,
      recordedAt: now,
    });

    return this.snapshotRepository.save(snapshot);
  }

  async getSCurve(projectId: string): Promise<ProjectSnapshotEntity[]> {
    return this.snapshotRepository.find({
      where: { projectId },
      order: { recordedAt: 'ASC' }
    });
  }
}
