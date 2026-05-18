import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { AIService } from './ai.service';

@Controller('ai')
export class AIController {
  constructor(private readonly aiService: AIService) {}

  @Post('chat')
  @HttpCode(HttpStatus.OK)
  async chat(
    @Body('message') message: string,
    @Body('history') history: { role: string; content: string }[]
  ) {
    const response = await this.aiService.chatWithAI(message, history || []);
    return { response };
  }

  @Post('compliance')
  @HttpCode(HttpStatus.OK)
  async checkCompliance(
    @Body('documentName') documentName: string,
    @Body('context') context: any
  ) {
    return this.aiService.analyzeDocumentCompliance(documentName, context || {});
  }

  @Post('process-transcript')
  @HttpCode(HttpStatus.OK)
  async processTranscript(
    @Body('transcript') transcript: string,
    @Body('type') type: string
  ) {
    return this.aiService.processTranscript(transcript, type);
  }
}
