import { jsPDF } from 'jspdf';
import { format, addMonths, startOfMonth } from 'date-fns';
import { StatusReportPayload } from '../../types';

const getSafeString = (str: any, maxLen: number) => {
  if (!str) return "";
  const s = String(str);
  return s.length > maxLen ? s.slice(0, maxLen) + "..." : s;
};

export const generatePDF = (data: StatusReportPayload) => {
  const doc = new jsPDF({
    orientation: 'l',
    unit: 'mm',
    format: 'a4'
  });
  
  const colors = {
    primary: [0, 85, 255], // Template Blue
    navy: [10, 25, 47],
    cyan: [0, 176, 255],
    white: [255, 255, 255],
    gray: [248, 250, 252],
    text: [10, 25, 47],
    secondary: [100, 116, 139],
    success: [0, 200, 83],
    danger: [213, 0, 0],
    warning: [255, 214, 0]
  };

  const pageWidth = 297;
  const pageHeight = 210;
  const margin = 10;
  const contentX = 75; // Start after blue sidebar (55+5+15)
  const contentWidth = pageWidth - contentX - margin;

  const applyBaseTemplate = (title: string) => {
    // Sidebar (Rounded rectangle equivalent)
    doc.setFillColor(colors.primary[0], colors.primary[1], colors.primary[2]);
    doc.roundedRect(5, 5, 55, 200, 5, 5, 'F');
    
    // Sidebar Text (Vertical)
    doc.setTextColor(colors.white[0], colors.white[1], colors.white[2]);
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(`${data.clientName} – ${data.projectName}`, 15, 105, { angle: 90 });

    // Title
    doc.setTextColor(colors.primary[0], colors.primary[1], colors.primary[2]);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text(title, contentX, 20);
    
    // Logo corner
    doc.setFontSize(14);
    doc.text("neohype.co", pageWidth - margin, 20, { align: "right" });

    // Footer
    doc.setDrawColor(226, 232, 240);
    doc.line(contentX, pageHeight - 15, pageWidth - margin, pageHeight - 15);
    
    doc.setTextColor(colors.secondary[0], colors.secondary[1], colors.secondary[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.text("www.neobpo.com.br | 2023", contentX, pageHeight - 10);
    doc.text(`${data.clientName} – ${data.projectName}`, pageWidth - margin, pageHeight - 10, { align: "right" });
  };

  // 1. Capa
  doc.setFillColor(colors.primary[0], colors.primary[1], colors.primary[2]);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');
  
  // Decorative Curves
  doc.setDrawColor(0, 0, 0, 0.1);
  doc.circle(0, 0, 100, 'S');
  doc.circle(100, -50, 150, 'S');

  doc.setTextColor(colors.white[0], colors.white[1], colors.white[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(32);
  doc.text("neohype.co", 40, 120);
  
  doc.setFontSize(54);
  doc.text("Status Report", pageWidth - 20, 80, { align: "right" });
  
  doc.setFontSize(24);
  doc.text(`[${data.clientName} e ${data.projectName}]`, pageWidth - 20, 105, { align: "right" });
  
  doc.setFontSize(18);
  doc.text(`[${format(new Date(data.reportDate), "dd/MM/yyyy")}]`, pageWidth - 20, 120, { align: "right" });
  
  doc.setTextColor(colors.white[0], colors.white[1], colors.white[2], 0.7);
  doc.setFontSize(10);
  doc.text(`${data.clientName} – ${data.projectName}`, 20, 190);

  // 2. Agenda
  doc.addPage();
  applyBaseTemplate("Agenda");
  doc.setTextColor(colors.navy[0], colors.navy[1], colors.navy[2]);
  const agendaItems = ["Escopo", "Macro cronograma", "One Page", "Riscos", "Issues"];
  agendaItems.forEach((item, i) => {
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.setFillColor(colors.primary[0], colors.primary[1], colors.primary[2]);
    doc.rect(contentX - 10, 52 + (i * 18), 3, 3, 'F'); 
    doc.text(`${i + 1}. ${item}`, contentX, 55 + (i * 18));
  });

  // 3. Escopo
  doc.addPage();
  applyBaseTemplate("Escopo");
  doc.setTextColor(colors.cyan[0], colors.cyan[1], colors.cyan[2]);
  doc.setFontSize(10);
  doc.setFont("helvetica", "bold");
  doc.text("OBJETIVO DO PROJETO", contentX + 5, 40);
  doc.setTextColor(colors.navy[0], colors.navy[1], colors.navy[2]);
  
  const sampleText = data.scopeObjective || "";
  const objectiveLines = doc.splitTextToSize(sampleText, contentWidth - 10);
  let currentSize = 10;
  if (objectiveLines.length > 5) {
    currentSize = objectiveLines.length > 8 ? 7 : 9;
  }
  doc.setFontSize(currentSize);
  doc.setFont("helvetica", "bold"); 
  doc.text(objectiveLines, contentX + 5, 50);

  doc.setTextColor(colors.cyan[0], colors.cyan[1], colors.cyan[2]);
  doc.setFontSize(8);
  doc.setFont("helvetica", "bold");
  doc.text("LISTE OS BENEFÍCIOS ABAIXO:", contentX + 5, 105);
  doc.setTextColor(colors.navy[0], colors.navy[1], colors.navy[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  (data.scopeBenefits || []).slice(0, 5).forEach((b, i) => {
    doc.setFillColor(colors.primary[0], colors.primary[1], colors.primary[2]);
    doc.rect(contentX + 5, 112 + (i * 10), 1.2, 1.2, 'F');
    doc.text(b, contentX + 10, 114 + (i * 10));
  });

  // 4. Macro Cronograma
  doc.addPage();
  applyBaseTemplate("Macro cronograma");
  
  doc.setFillColor(241, 245, 249);
  doc.rect(240, 25, 47, 18, 'F');
  doc.setFontSize(7);
  doc.setTextColor(colors.secondary[0], colors.secondary[1], colors.secondary[2]);
  doc.text("PREVISTO X REALIZADO / DESVIO", 243, 30);
  doc.setFontSize(14);
  const kpiDiff = (data.kpiRealizado || 0) - (data.kpiPrevisto || 0);
  const isAheadMacro = kpiDiff >= 0;
  const isCriticalMacro = kpiDiff < -4;
  
  doc.setTextColor(isAheadMacro ? colors.success[0] : (isCriticalMacro ? colors.danger[0] : colors.warning[0]), 
                   isAheadMacro ? colors.success[1] : (isCriticalMacro ? colors.danger[1] : colors.warning[1]), 
                   isAheadMacro ? colors.success[2] : (isCriticalMacro ? colors.danger[2] : colors.warning[2]));
  doc.text(`${data.kpiDesvio}%`, 243, 40);
  
  doc.setFontSize(7);
  doc.text(kpiDiff > 0 ? "À FRENTE" : (kpiDiff === 0 ? "NO PRAZO" : "ATRASADO"), 265, 40);

  const chartX = contentX;
  const sidebarW = 55;
  const timelineW = contentWidth - sidebarW;
  const rowH = 10;
  const startDate = startOfMonth(addMonths(new Date(data.reportDate), -1));
  const monthsToShow = 12;
  const endDate = addMonths(startDate, monthsToShow);
  const totalDays = (endDate.getTime() - startDate.getTime()) / 86400000;
  const dayWidth = timelineW / totalDays;

  doc.setFillColor(200, 200, 200);
  doc.rect(chartX + sidebarW, 45, timelineW, 8, 'F');
  doc.setFontSize(6);
  doc.setTextColor(0, 0, 0);
  doc.setFont("helvetica", "bold");
  for (let i = 0; i < monthsToShow; i++) {
      const mDate = addMonths(startDate, i);
      const mStartOffset = (mDate.getTime() - startDate.getTime()) / 86400000;
      const mx = chartX + sidebarW + (mStartOffset * dayWidth);
      doc.text(format(mDate, "MMM").toUpperCase(), mx + (dayWidth * 30 / 2) - 2, 51);
      
      doc.setDrawColor(240, 240, 240);
      doc.line(mx, 53, mx, 175);
  }

  const filteredTasks = (data.tasks || []).filter(t => {
    const ts = new Date(t.start);
    const te = new Date(t.end || t.start);
    return ts <= endDate && te >= startDate;
  }).slice(0, 10);

  filteredTasks.forEach((t, i) => {
    const y = 55 + (i * rowH);
    doc.setFillColor(colors.primary[0], colors.primary[1], colors.primary[2]);
    doc.roundedRect(chartX, y + 1, sidebarW - 5, 7, 1.2, 1.2, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(6);
    doc.text(t.name.substring(0, 30), chartX + 2, y + 6);

    const tStart = new Date(t.start);
    const tEnd = new Date(t.end || t.start);
    const startOffset = (tStart.getTime() - startDate.getTime()) / 86400000;
    const barX = chartX + sidebarW + Math.max(0, startOffset * dayWidth);
    const duration = (tEnd.getTime() - tStart.getTime()) / 86400000;
    let barW = duration * dayWidth;

    if (barW > 0) {
      const isLate = t.status === 'delayed';
      doc.setFillColor(isLate ? 255 : 180, isLate ? 150 : 180, isLate ? 150 : 180); 
      doc.rect(barX, y + 2, barW, 4, 'F');
      doc.setTextColor(50, 50, 50);
      doc.setFontSize(4);
      doc.text(`${format(tStart, "dd/MM")} a ${format(tEnd, "dd/MM")}`, barX + 1, y + 5);
      if (t.isMilestone || t.progress >= 100) {
        doc.setFillColor(0, 0, 0);
        doc.circle(barX + barW, y + 4, 1.2, 'F');
      }
    }
  });

  const markerDateStr = data.currentMarkerDate || data.reportDate;
  const markerDate = new Date(markerDateStr);
  if (markerDate >= startDate && markerDate <= endDate) {
      const markerOffset = (markerDate.getTime() - startDate.getTime()) / 86400000;
      const mx = chartX + sidebarW + (markerOffset * dayWidth);
      doc.setDrawColor(0, 0, 0);
      doc.setLineDashPattern([2, 1], 0);
      doc.line(mx, 45, mx, 175);
      doc.setLineDashPattern([], 0); 
      doc.setFillColor(colors.primary[0], colors.primary[1], colors.primary[2]);
      doc.roundedRect(mx - 6, 42, 12, 3, 0.5, 0.5, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(5);
      doc.text("Estamos aqui", mx, 44, { align: 'center' });
  }

  // Legend for Gantt
  const legY = 185;
  const legX = contentX + sidebarW;
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(legX, legY - 5, 70, 10, 1, 1, 'F');
  doc.setDrawColor(200, 200, 200);
  doc.rect(legX, legY - 5, 70, 10, 'S');
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(6);
  doc.text("Legenda", legX + 2, legY + 1.5);
  doc.setFillColor(180, 180, 180); doc.rect(legX + 15, legY - 1, 4, 2.5, 'F');
  doc.text("Em andamento", legX + 21, legY + 1);
  doc.setFillColor(255, 150, 150); doc.rect(legX + 45, legY - 1, 4, 2.5, 'F');
  doc.text("Em atraso", legX + 51, legY + 1);

  // 5. One Page
  doc.addPage();
  applyBaseTemplate("One Page");
  const desvio = data.kpiDesvio || 0;
  const isAhead = desvio >= 0;
  const isCritical = desvio <= -4;
  const colW = (contentWidth / 3) - 3;
  const row1Y = 35;
  const statusColor = isAhead ? colors.success : (isCritical ? colors.danger : colors.warning);
  doc.setFillColor(colors.primary[0], colors.primary[1], colors.primary[2]);
  doc.roundedRect(contentX, row1Y, colW, 40, 3, 3, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(10);
  doc.setFont("helvetica", "bold");
  doc.text("Status", contentX + 5, row1Y + 8);
  doc.setFillColor(statusColor[0], statusColor[1], statusColor[2]);
  doc.roundedRect(contentX + 5, row1Y + 12, 6, 6, 1, 1, 'F');
  doc.setFontSize(10);
  doc.text("Go Live", contentX + colW - 20, row1Y + 8);
  doc.text("0%", contentX + colW - 10, row1Y + 16);
  doc.setFontSize(8);
  doc.text("Previsto", contentX + 5, row1Y + 28);
  doc.text("Realizado", contentX + (colW/3) + 5, row1Y + 28);
  doc.text("Desvio", contentX + (2*colW/3) + 5, row1Y + 28);
  doc.setFontSize(12);
  doc.text(`${data.kpiPrevisto}%`, contentX + 5, row1Y + 36);
  doc.text(`${data.kpiRealizado}%`, contentX + (colW/3) + 5, row1Y + 36);
  doc.text(`${desvio}%`, contentX + (2*colW/3) + 5, row1Y + 36);

  const box2X = contentX + colW + 5;
  doc.setDrawColor(colors.primary[0], colors.primary[1], colors.primary[2]);
  doc.setLineWidth(0.5);
  doc.roundedRect(box2X, row1Y, colW, 40, 3, 3, 'D');
  doc.setTextColor(colors.navy[0], colors.navy[1], colors.navy[2]);
  doc.setFontSize(10);
  doc.text("Últimas atividades", box2X + 5, row1Y + 8);
  doc.setFontSize(8);
  const lastAtiv = (data.lastActivities || []).filter(a => a && a.trim() !== "").slice(0, 3);
  if (lastAtiv.length === 0) lastAtiv.push("[Inserir Últimas atividades]");
  lastAtiv.forEach((a, i) => doc.text(`• ${getSafeString(a, 40)}`, box2X + 5, row1Y + 16 + (i * 8)));

  const box3X = contentX + (colW * 2) + 10;
  doc.roundedRect(box3X, row1Y, colW, 40, 3, 3, 'D');
  doc.text("Próximos Passos", box3X + 5, row1Y + 8);
  const nextAtiv = (data.nextSteps || []).filter(n => n && n.trim() !== "").slice(0, 3);
  if (nextAtiv.length === 0) nextAtiv.push("[Inserir Próximos Passos]");
  nextAtiv.forEach((a, i) => doc.text(`• ${getSafeString(a, 40)}`, box3X + 5, row1Y + 16 + (i * 8)));

  doc.setFillColor(248, 250, 252);
  doc.roundedRect(contentX, 85, contentWidth, 45, 2, 2, 'F');
  doc.setDrawColor(200, 200, 200);
  doc.roundedRect(contentX, 85, contentWidth, 45, 2, 2, 'D');
  doc.setTextColor(colors.primary[0], colors.primary[1], colors.primary[2]);
  doc.setFontSize(9);
  doc.text("CURVA S - EVOLUÇÃO ESTIMADA", contentX + 5, 91);
  const gX = contentX + 10;
  const gY = 95;
  const gW = contentWidth - 20;
  const gH = 30;
  const sigmoidFull = (x: number) => 1 / (1 + Math.exp(-6 * (x - 0.5)));
  doc.setDrawColor(colors.primary[0], colors.primary[1], colors.primary[2]);
  doc.setLineWidth(0.8);
  doc.setLineDashPattern([1, 1], 0);
  for(let i=0; i<20; i++) {
      const x1 = i / 20;
      const x2 = (i+1) / 20;
      const y1 = sigmoidFull(x1);
      const y2 = sigmoidFull(x2);
      doc.line(gX + (x1 * gW), gY + gH - (y1 * gH), gX + (x2 * gW), gY + gH - (y2 * gH));
  }
  const progVal = (data.kpiRealizado || 0) / 100;
  if (progVal > 0) {
    doc.setDrawColor(statusColor[0], statusColor[1], statusColor[2]);
    doc.setLineWidth(1.5);
    doc.setLineDashPattern([], 0);
    for(let i=0; i<10; i++) {
        const stepX = (i / 10) * progVal;
        const nextStepX = ((i+1) / 10) * progVal;
        if (stepX > 1) break;
        const sy1 = sigmoidFull(stepX);
        const sy2 = sigmoidFull(nextStepX);
        doc.line(gX + (stepX * gW), gY + gH - (sy1 * gH), gX + (nextStepX * gW), gY + gH - (sy2 * gH));
    }
  }
  doc.setLineDashPattern([], 0);
  doc.setLineWidth(0.2);

  const bottomY = 195; 
  doc.setTextColor(0, 0, 0);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(6);
  doc.text("Legenda:", contentX, bottomY);
  const onePageLegItems = [
      { t: "Problema:", d: "ocorrido - mitigação", c: colors.danger },
      { t: "Risco:", d: "evitado - preventiva", c: colors.warning },
      { t: "Atenção:", d: "menor impacto", c: [150, 150, 150] }
  ];
  onePageLegItems.forEach((l, i) => {
      const lx = contentX + 15 + (i * 40);
      doc.setFillColor(l.c[0], l.c[1], l.c[2]);
      doc.triangle(lx, bottomY + 2.5, lx+2.5, bottomY + 2.5, lx+1.25, bottomY - 1, 'F');
      doc.setTextColor(l.c[0], l.c[1], l.c[2]);
      doc.setFontSize(6);
      doc.text(l.t, lx + 4, bottomY);
      doc.setTextColor(150, 150, 150);
      doc.setFontSize(4.5); 
      doc.text(l.d, lx + 4, bottomY + 2.5);
  });

  doc.setFontSize(6);
  doc.setTextColor(0, 0, 0);
  doc.text("Status do projeto:", contentX, bottomY + 10);
  const stLeg = [
      { c: colors.success, l: "No Prazo" },
      { c: colors.danger, l: "Crítico (>4%)" },
      { c: colors.warning, l: "Atenção (<3%)" },
      { c: colors.primary, l: "À Frente" }
  ];
  stLeg.forEach((s, i) => {
      const lx = contentX + 30 + (i * 35);
      doc.setFillColor(s.c[0], s.c[1], s.c[2]);
      doc.roundedRect(lx, bottomY + 8, 2, 2, 0.5, 0.5, 'F');
      doc.setFontSize(6);
      doc.setTextColor(50, 50, 50);
      doc.text(s.l, lx + 5, bottomY + 10.5);
  });

  // 6. Riscos
  if (data.detailedRisks && data.detailedRisks.length > 0) {
    doc.addPage();
    applyBaseTemplate("Riscos");
    const heads = ["ID", "Tipo", "Riscos", "Impacto", "Mitigação"];
    const colXs = [contentX, contentX + 12, contentX + 35, contentX + 110, contentX + 140];
    doc.setFillColor(colors.primary[0], colors.primary[1], colors.primary[2]);
    doc.rect(contentX, 27, contentWidth, 8, 'F');
    doc.setFontSize(9);
    doc.setTextColor(colors.white[0], colors.white[1], colors.white[2]);
    heads.forEach((h, i) => doc.text(h, colXs[i], 32));
    data.detailedRisks.slice(0, 12).forEach((r, i) => {
      const rowY = 42 + (i * 10);
      doc.setFillColor(i % 2 === 0 ? 255 : 248, i % 2 === 0 ? 255 : 250, i % 2 === 0 ? 255 : 252);
      doc.rect(contentX, rowY - 5, contentWidth, 10, 'F');
      doc.setFontSize(8);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(colors.navy[0], colors.navy[1], colors.navy[2]);
      doc.text(r.id || `R${i+1}`, colXs[0] + 2, rowY + 2);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(colors.primary[0], colors.primary[1], colors.primary[2]);
      doc.text(r.type || "N/A", colXs[1], rowY + 2);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(colors.navy[0], colors.navy[1], colors.navy[2]);
      doc.text(getSafeString(r.description, 40), colXs[2], rowY + 2);
      const impColor = r.impact === 'high' ? colors.danger : r.impact === 'medium' ? colors.warning : colors.success;
      doc.setTextColor(impColor[0], impColor[1], impColor[2]);
      doc.setFont("helvetica", "bold");
      doc.text(r.impact.toUpperCase(), colXs[3] + 2, rowY + 2);
      doc.setTextColor(colors.navy[0], colors.navy[1], colors.navy[2]);
      doc.setFont("helvetica", "normal");
      doc.text(getSafeString(r.mitigation, 60), colXs[4], rowY + 2);
    });
  }

  // 6b. Issues
  if (data.detailedIssues && data.detailedIssues.length > 0) {
    doc.addPage();
    applyBaseTemplate("Issues");
    const headsIssue = ["ID", "Tipo", "Issue", "Impacto", "Plano de Ação"];
    const colXsIssue = [contentX, contentX + 12, contentX + 35, contentX + 110, contentX + 140];
    doc.setFillColor(255, 136, 0); 
    doc.rect(contentX, 27, contentWidth, 8, 'F');
    doc.setFontSize(9);
    doc.setTextColor(colors.white[0], colors.white[1], colors.white[2]);
    headsIssue.forEach((h, i) => doc.text(h, colXsIssue[i], 32));
    data.detailedIssues.slice(0, 12).forEach((issue, i) => {
      const rowY = 42 + (i * 10);
      doc.setFillColor(i % 2 === 0 ? 255 : 255, i % 2 === 0 ? 255 : 248, i % 2 === 0 ? 255 : 240);
      doc.rect(contentX, rowY - 5, contentWidth, 10, 'F');
      doc.setFontSize(8);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(colors.navy[0], colors.navy[1], colors.navy[2]);
      doc.text(issue.id || `I${i+1}`, colXsIssue[0] + 2, rowY + 2);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(255, 110, 0);
      doc.text(issue.type || "N/A", colXsIssue[1], rowY + 2);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(colors.navy[0], colors.navy[1], colors.navy[2]);
      doc.text(getSafeString(issue.description, 40), colXsIssue[2], rowY + 2);
      const impColor = issue.impact === 'high' ? colors.danger : issue.impact === 'medium' ? colors.warning : colors.success;
      doc.setTextColor(impColor[0], impColor[1], impColor[2]);
      doc.setFont("helvetica", "bold");
      doc.text(issue.impact.toUpperCase(), colXsIssue[3] + 2, rowY + 2);
      doc.setTextColor(colors.navy[0], colors.navy[1], colors.navy[2]);
      doc.setFont("helvetica", "normal");
      doc.text(getSafeString(issue.mitigation, 60), colXsIssue[4], rowY + 2);
    });
  }

  doc.save(`${data.projectName.replace(/\s/g, "_")}_PMO_Report_${format(new Date(), "yyyyMMdd")}.pdf`);
};
