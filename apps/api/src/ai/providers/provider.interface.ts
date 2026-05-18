export interface AIResponse {
  score: number;
  warnings: string[];
  risks: string[];
  recommendations: string[];
  summary: string;
  rawJson: any;
}

export interface IAIProvider {
  name: string;
  analyzeDocument(content: string, context: any): Promise<AIResponse>;
  generateOperationalTimeline(events: any[]): Promise<any>;
}
