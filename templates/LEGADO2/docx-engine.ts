import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, Table, TableRow, TableCell, WidthType, BorderStyle } from "docx";
import { saveAs } from "file-saver";
import { StatusReportPayload } from "../types";
import { format } from "date-fns";

export async function generateDocx(data: StatusReportPayload, templateId: string) {
  const doc = new Document({
    sections: [
      {
        properties: {},
        children: templateId === 'homologacao' ? createHomologacao(data) : createEncerramento(data),
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const fileName = `${data.projectName.replace(/\s/g, "_")}_${templateId}_${format(new Date(), "yyyyMMdd")}.docx`;
  saveAs(blob, fileName);
}

function createHomologacao(data: StatusReportPayload) {
  return [
    new Paragraph({
      text: "TERMO DE HOMOLOGAÇÃO",
      heading: HeadingLevel.HEADING_1,
      alignment: AlignmentType.CENTER,
      spacing: { after: 400 },
    }),
    new Paragraph({
      children: [
        new TextRun({ text: "Cliente: ", bold: true }),
        new TextRun(data.clientName),
      ],
      spacing: { after: 200 },
    }),
    new Paragraph({
      children: [
        new TextRun({ text: "Projeto: ", bold: true }),
        new TextRun(data.projectName),
      ],
      spacing: { after: 200 },
    }),
    new Paragraph({
      children: [
        new TextRun({ text: "Data de Referência: ", bold: true }),
        new TextRun(format(new Date(data.reportDate), "dd/MM/yyyy")),
      ],
      spacing: { after: 400 },
    }),

    new Paragraph({
      text: "1. CRITÉRIOS DE ACEITE",
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 400, after: 200 },
    }),
    ...data.scopeBenefits.map(benefit => new Paragraph({
      text: `• ${benefit}`,
      bullet: { level: 0 },
    })),

    new Paragraph({
      text: "2. RESULTADOS DOS TESTES",
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 400, after: 200 },
    }),
    new Paragraph({
      text: "As funcionalidades descritas nos critérios de aceite acima foram testadas no ambiente de homologação e apresentam os seguintes resultados:",
      spacing: { after: 200 },
    }),
    ...data.lastActivities.map(activity => new Paragraph({
      text: `• ${activity}`,
      bullet: { level: 0 },
    })),

    new Paragraph({
      text: "3. DECLARAÇÃO DE ACEITE",
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 400, after: 200 },
    }),
    new Paragraph({
      text: "Eu, como responsável pelo aceite, declaro que as funcionalidades especificadas no escopo deste ciclo foram validadas e estão em conformidade com as expectativas do negócio, sendo consideradas APTAS para promoção ao ambiente produtivo.",
      alignment: AlignmentType.JUSTIFIED,
      spacing: { after: 800 },
    }),

    new Paragraph({
      text: "__________________________________________",
      alignment: AlignmentType.CENTER,
    }),
    new Paragraph({
      text: "Assinatura do Stakeholder Responsável",
      alignment: AlignmentType.CENTER,
      spacing: { after: 400 },
    }),
    new Paragraph({
      text: `Data: ${format(new Date(), "dd/MM/yyyy")}`,
      alignment: AlignmentType.CENTER,
    }),
  ];
}

function createEncerramento(data: StatusReportPayload) {
  return [
    new Paragraph({
      text: "TERMO DE ENCERRAMENTO DE PROJETO",
      heading: HeadingLevel.HEADING_1,
      alignment: AlignmentType.CENTER,
      spacing: { after: 400 },
    }),
    new Paragraph({
      children: [
        new TextRun({ text: "Cliente: ", bold: true }),
        new TextRun(data.clientName),
      ],
      spacing: { after: 200 },
    }),
    new Paragraph({
      children: [
        new TextRun({ text: "Projeto: ", bold: true }),
        new TextRun(data.projectName),
      ],
      spacing: { after: 400 },
    }),

    new Paragraph({
      text: "1. RESUMO DAS ENTREGAS",
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 400, after: 200 },
    }),
    ...data.scopeBenefits.map(benefit => new Paragraph({
      text: `• ${benefit}`,
      bullet: { level: 0 },
    })),

    new Paragraph({
      text: "2. KPIs DE SUCESSO",
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 400, after: 200 },
    }),
    new Paragraph({
      children: [
        new TextRun({ text: "Aderência ao Prazo: ", bold: true }),
        new TextRun(`${100 - data.kpiDesvio}%`),
      ],
    }),
    new Paragraph({
      children: [
        new TextRun({ text: "Status de Qualidade: ", bold: true }),
        new TextRun("100% das Funcionalidades Críticas Entregues"),
      ],
    }),

    new Paragraph({
      text: "3. LIÇÕES APRENDIDAS",
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 400, after: 200 },
    }),
    ...data.lastActivities.map(activity => new Paragraph({
      text: `• ${activity}`,
      bullet: { level: 0 },
    })),

    new Paragraph({
      text: "4. FORMALIZAÇÃO",
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 400, after: 200 },
    }),
    new Paragraph({
      text: "Com a assinatura deste documento, as partes confirmam a entrega final do projeto e o cumprimento das obrigações contratuais e técnicas pactuadas no início da operação.",
      alignment: AlignmentType.JUSTIFIED,
      spacing: { after: 800 },
    }),

    new Paragraph({
      text: "__________________________________________",
      alignment: AlignmentType.CENTER,
    }),
    new Paragraph({
      text: "Assinatura do Sponsor / Cliente",
      alignment: AlignmentType.CENTER,
    }),
    new Paragraph({
      text: `Data: ${format(new Date(), "dd/MM/yyyy")}`,
      alignment: AlignmentType.CENTER,
    }),
  ];
}
