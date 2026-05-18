import { jsPDF } from 'jspdf';
import { format } from 'date-fns';
import { KickOffPayload } from '../types';

const COLORS = {
  PRIMARY: [0, 85, 255], // Template Blue
  NAVY: [10, 25, 47],
  CYAN: [0, 176, 255],
  WHITE: [255, 255, 255],
  GRAY: [248, 250, 252],
  TEXT: [10, 25, 47],
  SECONDARY: [100, 116, 139],
  SUCCESS: [0, 200, 83],
  DANGER: [213, 0, 0],
  WARNING: [255, 214, 0]
};

const getSafeString = (str: any, maxLen: number) => {
  if (!str) return "";
  const s = String(str);
  return s.length > maxLen ? s.slice(0, maxLen) + "..." : s;
};

export const generateKickOffPDF = async (data: KickOffPayload) => {
  const doc = new jsPDF({
    orientation: 'l',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = 297;
  const pageHeight = 210;
  const margin = 15;
  const contentWidth = pageWidth - (margin * 2);

  const applyBaseTemplate = (title: string, pageNum: number) => {
    // Background
    doc.setFillColor(255, 255, 255);
    doc.rect(0, 0, pageWidth, pageHeight, 'F');
    
    // Decorative Blue Rectangles on the right
    doc.setFillColor(0, 85, 255);
    doc.roundedRect(pageWidth - 25, 10, 15, 60, 2, 2, 'F');
    doc.roundedRect(pageWidth - 30, pageHeight - 40, 20, 50, 2, 2, 'F');

    // Left vertical text
    doc.setTextColor(150, 150, 150);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(6);
    doc.text(`${data.clientName.toUpperCase()} - ${data.projectName.toUpperCase()}`, 10, pageHeight / 2, { angle: 90 });

    // Title box (Transparent/White with blue text)
    doc.setFillColor(252, 252, 255);
    doc.roundedRect(15, 15, pageWidth - 60, 25, 4, 4, 'F');
    
    doc.setTextColor(COLORS.PRIMARY[0], COLORS.PRIMARY[1], COLORS.PRIMARY[2]);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text(title, 25, 32);

    // Footer - small logo placeholder
    doc.setTextColor(COLORS.PRIMARY[0], COLORS.PRIMARY[1], COLORS.PRIMARY[2]);
    doc.setFontSize(14);
    doc.text("nh", pageWidth - 15, pageHeight - 10, { align: "right" });
  };

  // 1. Capa
  doc.setFillColor(COLORS.PRIMARY[0], COLORS.PRIMARY[1], COLORS.PRIMARY[2]);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');
  
  // Decorative circles like in the template
  doc.setDrawColor(255, 255, 255, 0.1);
  doc.setLineWidth(0.5);
  doc.circle(0, 0, 80, 'S');
  doc.circle(0, 0, 100, 'S');
  
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Com digital tudo acontece.", 20, 30);
  
  doc.setFontSize(48);
  doc.text("Kick Off", 20, 100);
  
  doc.setFontSize(18);
  doc.text(`${format(new Date(data.reportDate), "MMM.yy").toUpperCase()}  ${data.clientName.toUpperCase()} - ${data.projectName.toUpperCase()}`, 20, 115);

  // 2. Sumário
  doc.addPage();
  // Sumário has special layout, not base template usually
  doc.setFillColor(255, 255, 255);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');
  
  // Circles in top left
  doc.setDrawColor(0, 85, 255, 0.3);
  doc.circle(0, 0, 60, 'S');
  doc.circle(0, 0, 80, 'S');

  doc.setTextColor(COLORS.NAVY[0], COLORS.NAVY[1], COLORS.NAVY[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(24);
  doc.text("Sumário", 45, 35);
  doc.setDrawColor(COLORS.PRIMARY[0], COLORS.PRIMARY[1], COLORS.PRIMARY[2]);
  doc.setLineWidth(0.5);
  doc.line(45, 42, 130, 42);

  const summaryItems = [
    { n: "01.", t: "Objetivo" },
    { n: "05.", t: "Premissas" },
    { n: "02.", t: "Escopo" },
    { n: "06.", t: "Riscos" },
    { n: "03.", t: "Itens Fora do Escopo" },
    { n: "07.", t: "Governança do Projeto" },
    { n: "04.", t: "Milestones" },
    { n: "08.", t: "Plano de Comunicação" },
  ];

  summaryItems.forEach((item, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 45 + (col * 110);
    const y = 60 + (row * 30);
    
    doc.setDrawColor(COLORS.NAVY[0], COLORS.NAVY[1], COLORS.NAVY[2]);
    doc.roundedRect(x, y, 100, 25, 4, 4, 'S');
    
    doc.setTextColor(COLORS.PRIMARY[0], COLORS.PRIMARY[1], COLORS.PRIMARY[2]);
    doc.setFontSize(24);
    doc.text(item.n, x + 5, y + 17);
    
    doc.setDrawColor(200, 200, 200);
    doc.line(x + 25, y+5, x+25, y+20);
    
    doc.setTextColor(COLORS.NAVY[0], COLORS.NAVY[1], COLORS.NAVY[2]);
    doc.setFontSize(10);
    doc.text(item.t, x + 30, y + 15);
  });

  // 3. Objetivo
  doc.addPage();
  applyBaseTemplate("Objetivo", 3);
  doc.setTextColor(COLORS.NAVY[0], COLORS.NAVY[1], COLORS.NAVY[2]);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(18); // Size 18 as requested
  const objLines = doc.splitTextToSize(data.objective, contentWidth - 40);
  doc.text(objLines, 25, 60);
  
  if (data.benefits && data.benefits.length > 0) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("Benefícios do Projeto:", 25, 120);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(14);
    data.benefits.forEach((b, i) => {
      doc.text(`• ${b}`, 30, 135 + (i * 12));
    });
  }

  // 4. Escopo
  doc.addPage();
  applyBaseTemplate("Escopo", 4);
  doc.setTextColor(COLORS.NAVY[0], COLORS.NAVY[1], COLORS.NAVY[2]);
  doc.setFontSize(18); // Size 18 as requested
  data.scopeIncluded.forEach((item, i) => {
    doc.text(`• ${item}`, 25, 60 + (i * 15));
  });

  // 5. Itens Fora do Escopo
  doc.addPage();
  applyBaseTemplate("Itens Fora de Escopo", 5);
  doc.setDrawColor(COLORS.DANGER[0], COLORS.DANGER[1], COLORS.DANGER[2]);
  doc.setLineWidth(1);
  doc.line(25, 45, 100, 45);

  doc.setTextColor(COLORS.NAVY[0], COLORS.NAVY[1], COLORS.NAVY[2]);
  doc.setFontSize(18); // Size 18 as requested
  data.scopeExcluded.forEach((item, i) => {
    doc.text(`• ${item}`, 25, 65 + (i * 15));
  });

  // 6. Milestones (Gantt Style)
  doc.addPage();
  applyBaseTemplate("Milestones", 6);
  
  const midY = 110;
  // Main Gradient Line (Simulated with multiple segments)
  for(let i=0; i<100; i++) {
    const r = 0 + (i * 0.5);
    const g = 85 + (i * 0.5);
    const b = 255 - (i * 0.5);
    doc.setDrawColor(r, g, b);
    doc.setLineWidth(6);
    doc.line(30 + (i * 2.2), midY, 30 + ((i+1) * 2.2), midY);
  }
  
  // Circles at start and end
  doc.setFillColor(0, 85, 255);
  doc.circle(30, midY, 8, 'F'); // Left circle
  doc.setFillColor(40, 60, 100);
  doc.circle(250, midY, 8, 'F'); // Right circle
  
  // Icon placeholder in left circle
  doc.setDrawColor(255, 255, 255);
  doc.setLineWidth(0.5);
  doc.rect(26, midY - 4, 8, 8, 'S');

  data.milestones.forEach((m, i) => {
    const x = 50 + (i * 45);
    const isUp = m.side === 'up' || i % 2 === 0;
    const lineY = isUp ? midY - 3 : midY + 3;
    const targetY = isUp ? midY - 30 : midY + 30;
    
    // Connector
    doc.setDrawColor(200, 200, 200);
    doc.setLineWidth(0.3);
    doc.line(x, lineY, x, targetY);
    doc.circle(x, lineY, 1, 'F');
    doc.setFillColor(255, 255, 255);
    doc.circle(x, targetY, 3, 'FD');
    
    // Box
    doc.setDrawColor(COLORS.NAVY[0], COLORS.NAVY[1], COLORS.NAVY[2]);
    const boxY = isUp ? targetY - 25 : targetY + 5;
    doc.roundedRect(x - 20, boxY, 40, 18, 2, 2, 'S');
    
    doc.setTextColor(COLORS.NAVY[0], COLORS.NAVY[1], COLORS.NAVY[2]);
    doc.setFontSize(7);
    doc.setFont("helvetica", "normal");
    const labelLines = doc.splitTextToSize(m.name, 35);
    doc.text(labelLines, x, boxY + 6, { align: "center" });
    
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.text(m.date, x, boxY + 14, { align: "center" });
    
    if (m.name.toLowerCase().includes("go live")) {
        // Flag icon
        doc.setFillColor(20, 40, 70);
        doc.roundedRect(x - 15, boxY, 30, 18, 2, 2, 'F');
        doc.setTextColor(255, 255, 255);
        doc.text("GO LIVE", x - 5, boxY + 8);
        doc.text(m.date, x, boxY + 15, { align: "center" });
    }
  });

  // 7. Premissas
  doc.addPage();
  applyBaseTemplate("Premissas", 7);
  doc.setTextColor(COLORS.NAVY[0], COLORS.NAVY[1], COLORS.NAVY[2]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("Responsabilidades Cliente:", 25, 50);
  doc.setFont("helvetica", "normal");
  data.assumptions.forEach((a, i) => {
    doc.text(`• ${a}`, 30, 60 + (i * 10));
  });

  // 8. Riscos (Table)
  doc.addPage();
  applyBaseTemplate("Riscos", 8);
  
  const riskHeads = ["Categoria", "Risco", "Impacto", "Plano de Mitigação"];
  const riskCols = [20, 50, 160, 190];
  doc.setFillColor(180, 180, 180);
  doc.rect(15, 45, contentWidth, 10, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(10);
  riskHeads.forEach((h, i) => doc.text(h, riskCols[i], 51.5));

  doc.setTextColor(COLORS.NAVY[0], COLORS.NAVY[1], COLORS.NAVY[2]);
  data.risks.forEach((r, i) => {
    const y = 65 + (i * 12);
    doc.text(r.category || "-", riskCols[0], y);
    doc.text(getSafeString(r.description, 60), riskCols[1], y);
    doc.text(r.impact, riskCols[2], y);
    doc.text(getSafeString(r.mitigation, 50), riskCols[3], y);
    doc.setDrawColor(230, 230, 230);
    doc.line(15, y + 4, pageWidth - 15, y + 4);
  });

  // 9. Governança
  doc.addPage();
  applyBaseTemplate("Governança do Projeto", 9);
  
  const tiers = [
    { label: "01. Executivo", icon: "E" },
    { label: "02. Estratégico", icon: "S" },
    { label: "03. Tático", icon: "T" },
    { label: "04. Operacional", icon: "O" },
    { label: "05. Apoio", icon: "A" }
  ];

  data.governance.forEach((g, i) => {
    if (i >= 5) return; // Limit to 5 tiers for layout consistency
    const y = 50 + (i * 28);
    const tier = tiers[i];

    // Tier Icon Circle
    doc.setFillColor(0, 85, 255);
    doc.circle(35, y + 10, 8, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(10);
    doc.text(tier.icon, 35, y + 13.5, { align: "center" });

    // Label and Role
    doc.setTextColor(150, 150, 150);
    doc.setFontSize(8);
    doc.text(tier.label, 50, y + 5);
    
    doc.setTextColor(COLORS.NAVY[0], COLORS.NAVY[1], COLORS.NAVY[2]);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text(g.role, 50, y + 12);
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text(g.name, 50, y + 18);

    // Responsibility Box (Glassmorphism effect placeholder)
    doc.setFillColor(248, 250, 255);
    doc.roundedRect(125, y, 145, 22, 3, 3, 'F');
    doc.setTextColor(COLORS.NAVY[0], COLORS.NAVY[1], COLORS.NAVY[2]);
    doc.setFontSize(7.5);
    const respLines = doc.splitTextToSize(g.responsibility, 135);
    doc.text(respLines, 130, y + 8);
  });

  // 10. Plano de Comunicação
  doc.addPage();
  applyBaseTemplate("Plano de Comunicação", 10);
  
  const timelineX = 50;
  doc.setDrawColor(0, 85, 255, 0.3);
  doc.setLineWidth(1.5);
  doc.line(timelineX, 60, timelineX, 170);

  data.communicationPlan.forEach((c, i) => {
    const y = 65 + (i * 25);
    
    // Circle on line
    doc.setFillColor(0, 85, 255);
    doc.circle(timelineX, y, 3, 'F');
    
    // Box
    doc.setFillColor(252, 252, 255);
    doc.roundedRect(timelineX + 15, y - 8, 200, 20, 2, 2, 'F');
    
    doc.setTextColor(0, 85, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text(c.frequency || "Frequência", timelineX + 25, y + 2);
    
    doc.setTextColor(COLORS.NAVY[0], COLORS.NAVY[1], COLORS.NAVY[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text(`${c.ritual} - ${c.participants}`, timelineX + 25, y + 8);
  });

  // 11. Próximos Passos
  doc.addPage();
  applyBaseTemplate("Próximos Passos", 11);
  
  // Image placeholder (light gray box) on right
  doc.setFillColor(240, 240, 240);
  doc.rect(200, 0, 97, pageHeight, 'F');
  
  if (data.nextSteps) {
    data.nextSteps.forEach((step, i) => {
        const y = 60 + (i * 40);
        // Step icon placeholder
        doc.setFillColor(245, 235, 230);
        doc.roundedRect(45, y, 12, 12, 2, 2, 'F');
        
        // Timeline vertical line
        if (i < data.nextSteps!.length - 1) {
            doc.setDrawColor(200, 200, 200);
            doc.line(51, y + 12, 51, y + 40);
        }

        doc.setTextColor(COLORS.NAVY[0], COLORS.NAVY[1], COLORS.NAVY[2]);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(10);
        doc.text(step.task, 75, y + 4);
        
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8);
        doc.setTextColor(COLORS.SECONDARY[0], COLORS.SECONDARY[1], COLORS.SECONDARY[2]);
        doc.text(`Responsável: ${step.owner}`, 75, y + 12);
        doc.text(`Prazo: ${step.deadline}`, 75, y + 18);
    });
  }

  // Save
  doc.save(`KICKOFF_${data.projectName.replace(/\s/g, "_")}_${format(new Date(), "yyyyMMdd")}.pdf`);
};
