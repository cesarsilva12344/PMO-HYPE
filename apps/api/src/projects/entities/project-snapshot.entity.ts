import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne } from 'typeorm';
import { ProjectEntity } from './project.entity';

@Entity('project_snapshots')
export class ProjectSnapshotEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => ProjectEntity, (project) => project.id)
  project: ProjectEntity;

  @Column()
  projectId: string;

  @Column({ type: 'float' })
  plannedProgress: number; // Progresso planejado para esta data

  @Column({ type: 'float' })
  actualProgress: number; // Progresso real nesta data

  @Column({ type: 'jsonb', nullable: true })
  metrics: any; // Outras métricas (CPI, SPI, etc.)

  @CreateDateColumn()
  recordedAt: Date;
}
