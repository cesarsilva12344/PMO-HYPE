import { Controller, Get, Post, Body, Param, Query } from '@nestjs/common';
import { AuditService } from './audit.service';
import { ProjectStatus } from '@pmo/common';

@Controller('audit')
export class AuditController {
  constructor(private readonly auditService: AuditService) {}

  @Post(':projectId/run')
  async runAudit(
    @Param('projectId') projectId: string,
    @Body() body: { status: ProjectStatus; docs: string[]; userId: string; userName: string },
  ) {
    return this.auditService.runProjectAudit(
      projectId,
      body.status,
      body.docs,
      body.userId,
      body.userName,
    );
  }

  @Get(':projectId/logs')
  async getLogs(@Param('projectId') projectId: string) {
    return this.auditService.getLogs(projectId);
  }
}
