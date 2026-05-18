import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class GraphService {
  private readonly logger = new Logger(GraphService.name);

  constructor(private configService: ConfigService) {}

  async getProjectDocuments(siteId: string, folderPath: string) {
    this.logger.log(`Buscando documentos no SharePoint: ${siteId}/${folderPath}`);
    // Aqui entrará a integração real com @microsoft/microsoft-graph-client
    return [];
  }

  async sendTeamsNotification(channelId: string, message: string) {
    this.logger.log(`Enviando notificação para o Teams: ${channelId}`);
    return true;
  }

  async getCalendarEvents(userId: string) {
    this.logger.log(`Buscando eventos de calendário para: ${userId}`);
    return [];
  }
}
