import express from "express";
import path from "path";
import "dotenv/config";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware
  app.use(express.json({ limit: '50mb' }));

  // AI Extraction Logic (Server-side)
  app.post("/api/extract", async (req, res) => {
    try {
      const { base64Data, text, mimeType } = req.body;
      const apiKey = process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY2;

      if (!apiKey) {
        console.error("CRITICAL: GEMINI_API_KEY is missing.");
        return res.status(500).json({ error: "Configuração de API ausente no servidor." });
      }

      console.log(`[AI] Request received. Text present: ${!!text}, Base64 size: ${base64Data?.length || 0}`);
      
      const { GoogleGenerativeAI } = await import("@google/generative-ai");
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ 
        model: "gemini-1.5-flash",
        generationConfig: { 
          responseMimeType: "application/json",
          temperature: 0.1
        }
      });

      const prompt = `
        Analise este documento de PMO e retorne um JSON válido seguindo estritamente este esquema:
        {
          "tasks": [{ "name": "string", "start": "YYYY-MM-DD", "end": "YYYY-MM-DD", "progress": number, "status": "on_track" | "delayed" | "completed", "isMilestone": boolean, "responsible": "string" }],
          "lastActivities": ["string"],
          "nextSteps": ["string"],
          "kpiPrevisto": number,
          "kpiRealizado": number,
          "detailedRisks": [{ "description": "string", "impact": "low"|"medium"|"high", "probability": "low"|"medium"|"high" }],
          "warnings": ["string"]
        }
        
        Ignore rodapés, nomes de arquivos, ou textos sem sentido. Se não encontrar um dado, use [] ou 0.
      `;

      let result;
      if (text) {
        console.log("[AI] Analyzing text content...");
        result = await model.generateContent([prompt, text]);
      } else if (base64Data) {
        console.log("[AI] Analyzing file blob...");
        const cleanedBase64 = base64Data.includes("base64,") 
          ? base64Data.split("base64,")[1] 
          : base64Data;
          
        result = await model.generateContent([
          { text: prompt },
          { 
            inlineData: { 
              data: cleanedBase64, 
              mimeType: mimeType || "application/pdf" 
            } 
          }
        ]);
      } else {
        return res.status(400).json({ error: "Nenhum dado fornecido para análise." });
      }

      const textResponse = result.response.text();
      console.log("[AI] Gemini Response received.");
      
      const cleanedJson = textResponse
        .replace(/```json\n?/g, "")
        .replace(/```\n?/g, "")
        .trim();
      
      try {
        const parsedData = JSON.parse(cleanedJson);
        res.json(parsedData);
      } catch (parseError) {
        console.error("[AI] JSON Parse Error. Response:", textResponse);
        res.status(500).json({ 
          error: "Erro ao processar JSON da IA.", 
          debug: textResponse.substring(0, 200)
        });
      }
    } catch (error: any) {
      console.error("[AI] Fatal Error:", error);
      res.status(500).json({ 
        error: "Falha na extração de dados.", 
        details: error?.message || "Erro desconhecido."
      });
    }
  });

  // API Logic
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Vite integration
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`PMO Hype running at http://localhost:${PORT}`);
  });
}

startServer();
