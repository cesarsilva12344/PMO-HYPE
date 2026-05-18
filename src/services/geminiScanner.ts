import { historyService } from './historyService';
import * as pdfjs from 'pdfjs-dist';

// Configure worker
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

export interface ExtractedTask {
  name: string;
  start: string;
  end: string;
  progress: number;
  status: 'on_track' | 'delayed' | 'completed';
  isMilestone: boolean;
  responsible?: string;
}

export interface ExtractionResult {
  tasks: ExtractedTask[];
  lastActivities: string[];
  nextSteps: string[];
  kpiPrevisto?: number;
  kpiRealizado?: number;
  detailedRisks?: Array<{
    id: string;
    type: string;
    description: string;
    impact: 'low' | 'medium' | 'high';
    probability: 'low' | 'medium' | 'high';
    mitigation: string;
    openDate?: string;
  }>;
  detailedIssues?: Array<{
    id: string;
    type: string;
    description: string;
    impact: 'low' | 'medium' | 'high';
    probability: 'low' | 'medium' | 'high';
    mitigation: string;
    openDate?: string;
  }>;
  warnings: string[];
}

async function extractTextFromPDF(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;
  let fullText = "";
  
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const strings = content.items.map((item: any) => item.str);
    fullText += strings.join(" ") + "\n";
    // Limit text size to avoid huge payloads (roughly 30k chars is enough for most reports)
    if (fullText.length > 50000) break;
  }
  
  return fullText;
}

export async function extractTasksFromPDF(file: File): Promise<ExtractionResult> {
  try {
    console.log("[Scanner] Iniciando extração de:", file.name);
    
    let payload: any = {
      mimeType: file.type
    };

    // If it's a PDF, we try to extract text first to avoid huge base64 blobs
    if (file.type === "application/pdf") {
      try {
        console.log("[Scanner] Extraindo texto do PDF...");
        const text = await extractTextFromPDF(file);
        payload.text = text;
        console.log("[Scanner] Texto extraído com sucesso. Tamanho:", text.length);
      } catch (pdfErr) {
        console.warn("[Scanner] Falha na extração de texto, enviando base64 como fallback:", pdfErr);
        const base64Data = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
          reader.readAsDataURL(file);
        });
        payload.base64Data = base64Data;
      }
    } else {
      const base64Data = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
        reader.readAsDataURL(file);
      });
      payload.base64Data = base64Data;
    }

    const response = await fetch("/api/extract", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("API ERROR SERVER RESPONSE:", errorText);
      throw new Error(`Erro do Servidor: ${errorText}`);
    }

    const result = await response.json();
    console.log("[Scanner] Extração concluída com sucesso.");
    return result;

  } catch (error) {
    console.error("ERRO COMPLETO NA EXTRAÇÃO:", error);
    
    const errorMessage = error instanceof Error ? error.message : "Erro desconhecido na extração.";
    
    return {
      tasks: [],
      lastActivities: [],
      nextSteps: [],
      warnings: [`[Extração] ${errorMessage}`]
    };
  }
}
