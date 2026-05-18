import { Injectable, NotFoundException } from '@nestjs/common';
import { ProjectsService } from '../projects/projects.service';
import { AuditService } from '../audit/audit.service';
import * as fs from 'fs';
import * as path from 'path';
import PizZip from 'pizzip';
import Docxtemplater from 'docxtemplater';

@Injectable()
export class ReportsService {
  private readonly templatesPath = path.join(process.cwd(), 'templates');

  constructor(
    private readonly projectsService: ProjectsService,
    private readonly auditService: AuditService,
  ) {}

  async generateDynamicReport(projectId: string, templateName: string, formData: any): Promise<Buffer> {
    const project = await this.projectsService.findOne(projectId);
    
    const templatePath = path.join(process.cwd(), 'templates', templateName);
    let finalPath = templatePath;
    if (!fs.existsSync(finalPath)) {
      finalPath = path.join('c:', 'Users', 'Administrador', 'Documents', 'pmo-hub-ai', 'templates', templateName);
    }

    if (!fs.existsSync(finalPath)) {
      throw new NotFoundException(`Template ${templateName} não encontrado`);
    }

    const content = fs.readFileSync(finalPath, 'binary');
    const zip = new PizZip(content);
    const doc = new Docxtemplater(zip, { paragraphLoop: true, linebreaks: true });

    // Mapear dados do formulário + dados do projeto
    const data = {
      ...formData,
      projectTitle: project?.title || formData.projectName,
      manager: project?.managerName || 'N/A',
      generationDate: new Date().toLocaleDateString('pt-BR'),
      // Garantir que as listas existam para o template
      hasActivitiesDone: formData.activitiesDone?.length > 0,
      hasActivitiesNext: formData.activitiesNext?.length > 0,
      hasRisks: formData.risks?.length > 0,
    };

    doc.render(data);

    return doc.getZip().generate({ type: 'nodebuffer', compression: 'DEFLATE' });
  }

  async generateProjectReport(projectId: string, templateName: string): Promise<Buffer> {
    const project = await this.projectsService.findOne(projectId);
    if (!project) {
      throw new NotFoundException('Projeto não encontrado');
    }

    // Buscar logs de auditoria recentes para incluir no relatório
    const auditLogs = await this.auditService.getLogs(projectId);
    const lastAudit = auditLogs.length > 0 ? auditLogs[0] : null;

    const templatePath = path.join(process.cwd(), 'templates', templateName);
    
    // Tentar caminho absoluto se o relativo falhar (dependendo de onde o processo está rodando)
    let finalPath = templatePath;
    if (!fs.existsSync(finalPath)) {
      finalPath = path.join('c:', 'Users', 'Administrador', 'Documents', 'pmo-hub-ai', 'templates', templateName);
    }

    if (!fs.existsSync(finalPath)) {
      throw new NotFoundException(`Template ${templateName} não encontrado em ${finalPath}`);
    }

    const content = fs.readFileSync(finalPath, 'binary');
    const zip = new PizZip(content);
    
    const doc = new Docxtemplater(zip, {
      paragraphLoop: true,
      linebreaks: true,
    });

    // Dados para preenchimento do template
    const data = {
      title: project.title,
      description: project.description,
      manager: project.managerName || 'N/A',
      status: project.status,
      progress: project.progress || 0,
      startDate: project.startDate ? new Date(project.startDate).toLocaleDateString('pt-BR') : 'N/A',
      endDate: project.endDate ? new Date(project.endDate).toLocaleDateString('pt-BR') : 'N/A',
      complianceScore: lastAudit ? lastAudit.aiScore : 'N/A',
      auditFeedback: lastAudit ? lastAudit.aiFeedback : 'Sem auditoria recente',
      generationDate: new Date().toLocaleDateString('pt-BR'),
    };

    doc.render(data);

    const buf = doc.getZip().generate({
      type: 'nodebuffer',
      compression: 'DEFLATE',
    });

    return buf;
  }
}
