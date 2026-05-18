import { Controller, Get, Post, Param, Body, Res, Header } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { Response } from 'express';

@Controller('reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get('project/:id/homologacao')
  @Header('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document')
  async downloadHomologacao(@Param('id') id: string, @Res() res: Response) {
    const buffer = await this.reportsService.generateProjectReport(
      id, 
      'PRD-FOR-001-002 - Aceite de Homologação.docx'
    );
    
    res.set({
      'Content-Disposition': `attachment; filename="Aceite_Homologacao_${id}.docx"`,
      'Content-Length': buffer.length,
    });
    
    res.end(buffer);
  }

  @Post('project/:id/generate/:template')
  async generateDynamic(
    @Param('id') id: string,
    @Param('template') template: string,
    @Body() formData: any,
    @Res() res: Response
  ) {
    // Mapear nome do template amigável para o arquivo real
    const templateMap: Record<string, string> = {
      'status-report': 'PRD-FOR-001-002 - Termo de Encerramento.docx', // Exemplo
      'change-request': 'PRD-FOR-001-001 - Change Request.doc', // Note: docxtemplater may need docx
      'homologacao': 'PRD-FOR-001-002 - Aceite de Homologação.docx',
    };

    const fileName = templateMap[template] || template;
    const buffer = await this.reportsService.generateDynamicReport(id, fileName, formData);
    
    res.set({
      'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'Content-Disposition': `attachment; filename="${template}_${id}.docx"`,
      'Content-Length': buffer.length,
    });
    
    res.end(buffer);
  }

  @Get('project/:id/status-report')
  async downloadStatusReport(@Param('id') id: string, @Res() res: Response) {
    // Por enquanto usando o mesmo motor de DOCX, se for PPTX no futuro, mudamos o Content-Type
    const buffer = await this.reportsService.generateProjectReport(
      id, 
      'PRD-FOR-001-002 - Termo de Encerramento.docx' // Usando outro docx como exemplo
    );
    
    res.set({
      'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'Content-Disposition': `attachment; filename="Status_Report_${id}.docx"`,
      'Content-Length': buffer.length,
    });
    
    res.end(buffer);
  }
}
