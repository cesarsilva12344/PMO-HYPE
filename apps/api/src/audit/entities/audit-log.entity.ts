import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne } from 'typeorm';
import { ProjectEntity } from '../../projects/entities/project.entity';

@Entity('audit_logs')
export class AuditLogEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => ProjectEntity)
  project: ProjectEntity;

  @Column()
  projectId: string;

  @Column()
  action: string; // Ex: 'DOCUMENT_VALIDATION', 'STATUS_CHANGE'

  @Column({ type: 'jsonb', nullable: true })
  details: any;

  @Column({ type: 'float', nullable: true })
  aiScore: number;

  @Column({ type: 'text', nullable: true })
  aiFeedback: string;

  @Column()
  userId: string;

  @Column()
  userName: string;

  @CreateDateColumn()
  timestamp: Date;
}
