import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuditLogEntity } from './entities/audit-log.entity';
import { AIService } from '../ai/ai.service';
import { ProjectStatus } from '@pmo/common';

import { TEMPLATE_CONFIG } from './template-config';

@Injectable()
export class AuditService {
  private readonly logger = new Logger(AuditService.name);

  constructor(
    @InjectRepository(AuditLogEntity)
    private readonly auditRepository: Repository<AuditLogEntity>,
    private readonly aiService: AIService,
  ) {}

  async runProjectAudit(projectId: string, currentStatus: ProjectStatus, uploadedDocs: string[], userId: string, userName: string) {
    this.logger.log(`Iniciando auditoria operacional para o projeto ${projectId}`);

    const required = TEMPLATE_CONFIG.filter(t => t.requiredInPhase === currentStatus);
    const missing = required.filter(req => !uploadedDocs.some(doc => doc.includes(req.fileName)));
    
    const results: AuditLogEntity[] = [];

    for (const doc of uploadedDocs) {
      const aiAnalysis = await this.aiService.analyzeDocumentCompliance(doc, { projectId, status: currentStatus });
      
      const log = this.auditRepository.create({
        projectId,
        action: 'DOCUMENT_VALIDATION',
        details: { documentName: doc, status: 'VALIDATED' },
        aiScore: aiAnalysis.score,
        aiFeedback: aiAnalysis.feedback,
        userId,
        userName,
      });

      results.push(await this.auditRepository.save(log));
    }

    return {
      status: missing.length === 0 ? 'COMPLIANT' : 'NON_COMPLIANT',
      missingDocuments: missing,
      auditLogs: results,
    };
  }

  async getLogs(projectId: string) {
    return this.auditRepository.find({
      where: { projectId },
      order: { timestamp: 'DESC' },
    });
  }
}
