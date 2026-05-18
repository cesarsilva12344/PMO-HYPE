import { Process, Processor } from '@nestjs/bull';
import { Logger } from '@nestjs/common';
import { Job } from 'bull';
import { ProjectEvent } from '@pmo/common';

@Processor('project-events')
export class EventsProcessor {
  private readonly logger = new Logger(EventsProcessor.name);

  @Process('document_uploaded')
  async handleDocumentUpload(job: Job<ProjectEvent>) {
    this.logger.log(`Processando upload de documento: ${job.data.id}`);
    // Aqui entrará a lógica de chamar o DocumentAuditEngine
  }

  @Process('project_updated')
  async handleProjectUpdate(job: Job<ProjectEvent>) {
    this.logger.log(`Processando atualização de projeto: ${job.data.id}`);
    // Aqui entrará a lógica de atualizar a timeline operacional
  }
}
