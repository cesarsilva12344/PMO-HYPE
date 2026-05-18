import { jsPDF } from 'jspdf';
import { format } from 'date-fns';
import { StatusReportPayload } from '../types';

export const generateChangeRequestPDF = (data: StatusReportPayload) => {
  const doc = new jsPDF({
    orientation: 'p',
    unit: 'mm',
    format: 'a4'
  });

  const colors = {
    purple: [112, 48, 160], // #7030A0
    black: [0, 0, 0],
    white: [255, 255, 255]
  };

  const margin = 15;
  const pageWidth = 210;
  const contentWidth = pageWidth - (margin * 2);
  let y = 15;

  // --- HEADER TABLE ---
  doc.setDrawColor(0);
  doc.setLineWidth(0.4);
  
  const headerH = 24;
  doc.rect(margin, y, contentWidth, headerH);
  
  // Vertical dividers
  const c1w = 35; // Logo
  const c2w = 68; // Title
  const c3w = 40; // Metadata Labels
  const c4w = contentWidth - c1w - c2w - c3w; // Metadata Values

  doc.line(margin + c1w, y, margin + c1w, y + headerH);
  doc.line(margin + c1w + c2w, y, margin + c1w + c2w, y + headerH);
  doc.line(margin + c1w + c2w + c3w, y, margin + c1w + c2w + c3w, y + headerH);

  // Logo Column
  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(50, 80, 150); // Darkish blue for .CO
  doc.text(".CO", margin + c1w/2, y + headerH/2 + 2, { align: 'center' });

  // Title Column
  doc.setTextColor(0);
  doc.setFontSize(11);
  doc.text("FORMULÁRIO", margin + c1w + c2w/2, y + 8, { align: 'center' });
  doc.setLineWidth(0.2);
  doc.line(margin + c1w, y + 12, margin + c1w + c2w, y + 12);
  doc.setFontSize(13);
  doc.text("Change Request", margin + c1w + c2w/2, y + 19, { align: 'center' });

  // Metadata Columns (Row-based structure)
  doc.setLineWidth(0.3);
  const rowH = headerH / 4;
  for(let i=1; i<4; i++) {
    doc.line(margin + c1w + c2w, y + (i * rowH), margin + contentWidth, y + (i * rowH));
  }

  const metaXLabel = margin + c1w + c2w;
  const metaXVal = metaXLabel + c3w;
  
  doc.setFontSize(8);
  doc.setFont("helvetica", "bold");
  const labels = [
    { l: "Código", v: "PRD-FOR-001-001" },
    { l: "Classificação da Informação", v: "Setorial" },
    { l: "N° CHANGE", v: data.changeNumber || "1" },
    { l: "Página", v: "1 de 1" }
  ];

  // Specific grid as per image:
  // Row 1: Código (left) | PRD-FOR-001-001 (right)
  // Row 2: Revisão (left) | 4 (right) -- wait, the image is different
  // Image Meta Grid:
  // TOP: Código | Revisão
  // MID: Classif | Página
  // Let's match the image exactly:
  // Código: PRD-FOR-001-001 | Revisão: 4
  // Classif: Setorial | Página: 1 de 1

  // Left side of meta (c3)
  doc.setFontSize(8);
  doc.text("Código", metaXLabel + 1, y + rowH - 2, { align: 'left' });
  doc.text("Classificação da Informação", metaXLabel + 1, y + (rowH * 3) - 2, { align: 'left' });
  
  // Values for left meta
  doc.setFont("helvetica", "normal");
  doc.text("PRD-FOR-001-001", metaXLabel + c3w/2, y + (rowH * 2) - 2, { align: 'center' });
  doc.text("Setorial", metaXLabel + c3w/2, y + (rowH * 4) - 2, { align: 'center' });

  // Right side of meta (c4)
  doc.setFont("helvetica", "bold");
  doc.text("N° CHANGE", metaXVal + 1, y + rowH - 2);
  doc.text("Página", metaXVal + 1, y + (rowH * 3) - 2);
  
  doc.setFont("helvetica", "normal");
  doc.text(data.changeNumber || "1", metaXVal + c4w/2, y + (rowH * 2) - 2, { align: 'center' });
  doc.text("1 de 1", metaXVal + c4w/2, y + (rowH * 4) - 2, { align: 'center' });

  y += headerH + 10;

  // --- SUBTITLE ---
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.text("Documento de Aceite de Change Request", margin, y);
  y += 8;

  // --- CLIENT/PROJECT TABLE ---
  doc.setLineWidth(0.4);
  doc.rect(margin, y, contentWidth, 14);
  doc.line(margin + contentWidth/2, y, margin + contentWidth/2, y + 14);
  doc.line(margin, y + 7, margin + contentWidth, y + 7);
  
  doc.setFontSize(9);
  doc.text("Cliente:", margin + 2, y + 5);
  doc.setFont("helvetica", "normal");
  doc.text(data.clientName || "---", margin + 15, y + 5);
  
  doc.setFont("helvetica", "bold");
  doc.text("Projeto:", margin + contentWidth/2 + 2, y + 5);
  doc.setFont("helvetica", "normal");
  doc.text(data.projectName || "---", margin + contentWidth/2 + 15, y + 5);
  
  doc.setFont("helvetica", "bold");
  doc.text("Preparado por:", margin + 2, y + 12);
  doc.setFont("helvetica", "normal");
  doc.text(data.preparedBy || "---", margin + 25, y + 12);
  
  doc.setFont("helvetica", "bold");
  doc.text("Data:", margin + contentWidth/2 + 2, y + 12);
  doc.setFont("helvetica", "normal");
  doc.text(format(new Date(data.reportDate), "dd/MM/yyyy"), margin + contentWidth/2 + 12, y + 12);
  
  y += 22;

  // --- SECTIONS ---
  const drawSection = (title: string, content: string | undefined, minH = 20) => {
    // Header
    doc.setFillColor(colors.purple[0], colors.purple[1], colors.purple[2]);
    doc.rect(margin, y, contentWidth, 6, 'F');
    doc.setTextColor(255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text(title, margin + 2, y + 4.5);
    y += 6;
    
    // Body
    doc.setDrawColor(0);
    doc.setTextColor(0);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    
    const bodyLines = doc.splitTextToSize(content || " ", contentWidth - 4);
    const boxH = Math.max(minH, (bodyLines.length * 6) + 6);
    
    doc.rect(margin, y, contentWidth, boxH);
    bodyLines.forEach((l: string, i: number) => {
      doc.text(l, margin + 2, y + 6 + (i * 6));
    });
    
    y += boxH + 6;
    
    // Auto page break if y is too high
    if (y > 250) {
      doc.addPage();
      y = 20;
    }
  };

  const descriptionWithType = [
    data.changeNumber ? `Nº DA CHANGE: ${data.changeNumber}` : null,
    data.changeType ? `TIPO: ${data.changeType.toUpperCase()}` : null,
    data.changeDescription
  ].filter(Boolean).join('\n\n');

  drawSection("Descrição da Change", descriptionWithType, 30);
  
  const impactContent = [
    data.changeImpactScope ? `ESCOPO: ${data.changeImpactScope}` : null,
    data.changeImpactSchedule ? `CRONOGRAMA: ${data.changeImpactSchedule}` : null,
    data.changeImpactCost ? `CUSTO: ${data.changeImpactCost}` : null
  ].filter(Boolean).join('\n\n');
  
  if (impactContent) {
    drawSection("Análise de Impacto", impactContent, 20);
  }

  drawSection("Razão da Rejeição (se aplicável)", data.changeRejectionReason);
  drawSection("Comentários (incluindo isenções/ressalvas para a aceitação)", data.changeComments);
  drawSection("Assinaturas/Aprovações/Rejeições (e-mail de evidência)", data.changeSignatures);

  // Observação
  doc.setFillColor(colors.purple[0], colors.purple[1], colors.purple[2]);
  doc.rect(margin, y, contentWidth, 6, 'F');
  doc.setTextColor(255);
  doc.setFont("helvetica", "bold");
  doc.text("Observação", margin + 2, y + 4.5);
  y += 6;
  
  const obsText = "Após aprovação desse documento (por e-mail) do responsável, a demanda passa a fazer parte do projeto, e a compor todos os seus entregáveis (se aplicável escopo).";
  const obsLines = doc.splitTextToSize(obsText, contentWidth - 4);
  const obsH = (obsLines.length * 6) + 4;
  doc.setDrawColor(0);
  doc.rect(margin, y, contentWidth, obsH);
  doc.setTextColor(0);
  doc.text(obsLines, margin + 2, y + 5);

  doc.save(`CR_${data.projectName.replace(/\s/g, "_")}_${format(new Date(), "yyyyMMdd")}.pdf`);
};
