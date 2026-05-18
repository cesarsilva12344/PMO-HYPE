import { Injectable, Logger } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull';
import { ProjectEvent } from '@pmo/common';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class EventsService {
  private readonly logger = new Logger(EventsService.name);

  constructor(@InjectQueue('project-events') private readonly eventQueue: Queue) {}

  async emit(type: string, payload: any, userId: string, userName: string) {
    const event: ProjectEvent = {
      id: uuidv4(),
      type,
      timestamp: new Date(),
      userId,
      userName,
      payload,
      correlationId: uuidv4(), // Simplificado para exemplo
    };

    this.logger.log(`Emitindo evento: ${type} - CorrelationId: ${event.correlationId}`);
    
    await this.eventQueue.add(type, event, {
      attempts: 3,
      backoff: 5000,
    });

    return event;
  }
}
