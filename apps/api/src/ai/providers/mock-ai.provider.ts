import { IAIProvider, AIResponse } from './provider.interface';

export class MockAIProvider implements IAIProvider {
  name = 'MockAI';

  async analyzeDocument(content: string, context: any): Promise<AIResponse> {
    // Simulação de análise de IA
    return {
      score: 85,
      warnings: ['Campos de data não preenchidos corretamente'],
      risks: ['Inconsistência entre o cronograma e os stakeholders'],
      recommendations: ['Validar o cronograma com o gestor do projeto'],
      summary: 'O documento está em conformidade parcial com as diretrizes do PMO.',
      rawJson: { mock: true },
    };
  }

  async generateOperationalTimeline(events: any[]): Promise<any> {
    return { timeline: [] };
  }
}
