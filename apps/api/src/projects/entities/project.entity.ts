import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { ProjectStatus } from '@pmo/common';

@Entity('projects')
export class ProjectEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column()
  managerId: string;

  @Column()
  managerName: string;

  @Column({
    type: 'enum',
    enum: ProjectStatus,
    default: ProjectStatus.PLANEJAMENTO,
  })
  status: ProjectStatus;

  @Column({ type: 'timestamp' })
  startDate: Date;

  @Column({ type: 'timestamp', nullable: true })
  endDate: Date;

  @Column({ type: 'float', default: 0 })
  progress: number;

  @Column({ type: 'jsonb', default: {} })
  metadata: any;

  @Column({ type: 'jsonb', default: [] })
  history: any[];

  @Column({ type: 'jsonb', default: [] })
  events: any[];

  @Column({ type: 'jsonb', default: [] })
  milestones: any[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
