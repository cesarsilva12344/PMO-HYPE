import { 
  Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, 
  Table, TableRow, TableCell, WidthType, BorderStyle, Header, Footer, 
  PageNumber
} from "docx";
import { saveAs } from "file-saver";
import { StatusReportPayload } from "../types";
import { format } from "date-fns";

class DocxGenerator {
  private createHeader(title: string, code: string) {
    return new Header({
      children: [
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: [
            new TableRow({
              children: [
                new TableCell({
                  width: { size: 20, type: WidthType.PERCENTAGE },
                  children: [
                    new Paragraph({
                      children: [
                        new TextRun({ text: "NEO", bold: true, color: "0055FF", size: 24 }),
                        new TextRun({ text: "HYPE", bold: true, color: "0A192F", size: 24 }),
                      ],
                      alignment: AlignmentType.CENTER,
                    }),
                  ],
                  verticalAlign: AlignmentType.CENTER,
                }),
                new TableCell({
                  width: { size: 50, type: WidthType.PERCENTAGE },
                  children: [
                    new Paragraph({
                      text: "FORMULÁRIO",
                      alignment: AlignmentType.CENTER,
                      spacing: { after: 100 },
                    }),
                    new Paragraph({
                      text: title.toUpperCase(),
                      alignment: AlignmentType.CENTER,
                      heading: HeadingLevel.HEADING_2,
                    }),
                  ],
                  verticalAlign: AlignmentType.CENTER,
                }),
                new TableCell({
                  width: { size: 30, type: WidthType.PERCENTAGE },
                  children: [
                    new Paragraph({
                      children: [
                        new TextRun({ text: "Código: ", bold: true, size: 16 }),
                        new TextRun({ text: code, size: 16 }),
                      ],
                    }),
                    new Paragraph({
                      children: [
                        new TextRun({ text: "Classif: ", bold: true, size: 16 }),
                        new TextRun({ text: "Setorial", size: 16 }),
                      ],
                    }),
                    new Paragraph({
                      children: [
                        new TextRun({ text: "Página: ", bold: true, size: 16 }),
                        new TextRun({ children: [PageNumber.CURRENT], size: 16 }),
                        new TextRun({ text: " de ", size: 16 }),
                        new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 16 }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    });
  }

  private createFooter() {
    return new Footer({
      children: [
        new Paragraph({
          border: { top: { style: BorderStyle.SINGLE, size: 1, color: "E2E8F0" } },
          children: [
            new TextRun({ text: "www.neohype.co | Documento Confidencial", size: 16, color: "64748B" }),
          ],
          alignment: AlignmentType.CENTER,
          spacing: { before: 200 },
        }),
      ],
    });
  }

  private createProjectInfoTable(data: StatusReportPayload) {
    return new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph({ text: "CLIENTE", bold: true })], width: { size: 20, type: WidthType.PERCENTAGE } }),
            new TableCell({ children: [new Paragraph({ text: data.clientName.toUpperCase() })], width: { size: 80, type: WidthType.PERCENTAGE } }),
          ],
        }),
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph({ text: "PROJETO", bold: true })] }),
            new TableCell({ children: [new Paragraph({ text: data.projectName.toUpperCase() })] }),
          ],
        }),
      ],
    });
  }

  public async generateHomologacao(data: StatusReportPayload) {
    const doc = new Document({
      sections: [{
        properties: { page: { margin: { top: 720, bottom: 720, left: 720, right: 720 } } },
        headers: { default: this.createHeader("Aceite de Homologação", "PRD-FOR-001-002") },
        footers: { default: this.createFooter() },
        children: [
          this.createProjectInfoTable(data),
          new Paragraph({ text: "", spacing: { before: 400 } }),
          new Paragraph({ text: "1. OBJETIVO DA HOMOLOGAÇÃO", heading: HeadingLevel.HEADING_2, spacing: { after: 200 } }),
          new Paragraph({ text: "O propósito deste documento é formalizar o aceite das entregas realizadas, garantindo que as funcionalidades atendam aos requisitos de negócio e técnicos definidos.", alignment: AlignmentType.JUSTIFIED }),
          new Paragraph({ text: "", spacing: { before: 400 } }),
          new Paragraph({ text: "2. RESULTADOS E EVIDÊNCIAS", heading: HeadingLevel.HEADING_2, spacing: { after: 200 } }),
          ...data.lastActivities.map(activity => new Paragraph({ text: activity, bullet: { level: 0 } })),
          new Paragraph({ text: "", spacing: { before: 400 } }),
          new Paragraph({ text: "3. DECLARAÇÃO DE ACEITE", heading: HeadingLevel.HEADING_2, spacing: { after: 200 } }),
          new Paragraph({ 
            text: "Eu, como responsável pelo aceite, declaro que as funcionalidades especificadas no escopo deste ciclo foram validadas e estão em conformidade com as expectativas do negócio, sendo consideradas APTAS para promoção ao ambiente produtivo.",
            alignment: AlignmentType.JUSTIFIED,
            spacing: { after: 800 }
          }),
          new Paragraph({ text: "__________________________________________", alignment: AlignmentType.CENTER }),
          new Paragraph({ text: "Assinatura do Stakeholder Responsável", alignment: AlignmentType.CENTER }),
          new Paragraph({ text: `Data: ${format(new Date(), "dd/MM/yyyy")}`, alignment: AlignmentType.CENTER }),
        ],
      }],
    });

    const blob = await Packer.toBlob(doc);
    saveAs(blob, `Homologacao_${data.projectName.replace(/\s/g, "_")}.docx`);
  }

  public async generateEncerramento(data: StatusReportPayload) {
    const doc = new Document({
      sections: [{
        properties: { page: { margin: { top: 720, bottom: 720, left: 720, right: 720 } } },
        headers: { default: this.createHeader("Termo de Encerramento de Projeto", "PRD-FOR-001-002") },
        footers: { default: this.createFooter() },
        children: [
          this.createProjectInfoTable(data),
          new Paragraph({ text: "", spacing: { before: 400 } }),
          new Paragraph({ text: "1. RESUMO DAS ENTREGAS", heading: HeadingLevel.HEADING_2, spacing: { after: 200 } }),
          ...data.scopeBenefits.map(benefit => new Paragraph({ text: benefit, bullet: { level: 0 } })),
          new Paragraph({ text: "", spacing: { before: 400 } }),
          new Paragraph({ text: "2. LIÇÕES APRENDIDAS", heading: HeadingLevel.HEADING_2, spacing: { after: 200 } }),
          ...data.lastActivities.map(activity => new Paragraph({ text: activity, bullet: { level: 0 } })),
          new Paragraph({ text: "", spacing: { before: 400 } }),
          new Paragraph({ text: "3. FORMALIZAÇÃO DO ENCERRAMENTO", heading: HeadingLevel.HEADING_2, spacing: { after: 200 } }),
          new Paragraph({ 
            text: "Com a assinatura deste documento, as partes confirmam a conclusão formal do projeto, o cumprimento das obrigações contratuais e a transferência de conhecimento necessária para a operação.",
            alignment: AlignmentType.JUSTIFIED,
            spacing: { after: 800 }
          }),
          new Paragraph({ text: "__________________________________________", alignment: AlignmentType.CENTER }),
          new Paragraph({ text: "Assinatura do Sponsor / Cliente", alignment: AlignmentType.CENTER }),
          new Paragraph({ text: `Data: ${format(new Date(), "dd/MM/yyyy")}`, alignment: AlignmentType.CENTER }),
        ],
      }],
    });

    const blob = await Packer.toBlob(doc);
    saveAs(blob, `Encerramento_${data.projectName.replace(/\s/g, "_")}.docx`);
  }

  public async generateChangeRequest(data: StatusReportPayload) {
    const doc = new Document({
      sections: [{
        properties: { page: { margin: { top: 720, bottom: 720, left: 720, right: 720 } } },
        headers: { default: this.createHeader("Solicitação de Mudança (CR)", "PRD-FOR-001-001") },
        footers: { default: this.createFooter() },
        children: [
          this.createProjectInfoTable(data),
          new Paragraph({ text: "", spacing: { before: 400 } }),
          new Paragraph({ text: "DESCRIÇÃO DA MUDANÇA", bold: true }),
          new Paragraph({ text: data.changeDescription || "Não informado.", border: { bottom: { style: BorderStyle.SINGLE, size: 1, color: "E2E8F0" } } }),
          new Paragraph({ text: "", spacing: { before: 400 } }),
          new Paragraph({ text: "JUSTIFICATIVA", bold: true }),
          new Paragraph({ text: data.changeJustification || "Não informado.", border: { bottom: { style: BorderStyle.SINGLE, size: 1, color: "E2E8F0" } } }),
          new Paragraph({ text: "", spacing: { before: 400 } }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({ children: [new TableCell({ children: [new Paragraph({ text: "IMPACTO ESCOPO", bold: true })] }), new TableCell({ children: [new Paragraph({ text: data.changeImpactScope || "---" })] })] }),
              new TableRow({ children: [new TableCell({ children: [new Paragraph({ text: "IMPACTO PRAZO", bold: true })] }), new TableCell({ children: [new Paragraph({ text: data.changeImpactSchedule || "---" })] })] }),
              new TableRow({ children: [new TableCell({ children: [new TableCell({ children: [new Paragraph({ text: "IMPACTO CUSTO", bold: true })] }), new TableCell({ children: [new Paragraph({ text: data.changeImpactCost || "---" })] })] })] as any }).rows[0] // Correction for the typo in the previous version if any
            ],
          }),
          new Paragraph({ text: "", spacing: { before: 800 } }),
          new Paragraph({ text: "__________________________________________", alignment: AlignmentType.CENTER }),
          new Paragraph({ text: "Assinatura para Aprovação", alignment: AlignmentType.CENTER }),
        ],
      }],
    });
    // Fix the table rows above (it had a nested array issue)
    
    const blob = await Packer.toBlob(doc);
    saveAs(blob, `CR_${data.projectName.replace(/\s/g, "_")}.docx`);
  }
}

export const docxEngine = new DocxGenerator();

export async function generateDocx(data: StatusReportPayload, templateId: string) {
  switch(templateId) {
    case 'homologacao': return await docxEngine.generateHomologacao(data);
    case 'encerramento': return await docxEngine.generateEncerramento(data);
    case 'change-request': return await docxEngine.generateChangeRequest(data);
    default: return await docxEngine.generateHomologacao(data);
  }
}
