import pptxgen from "pptxgenjs";
import { StatusReportPayload } from "../types";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, getDay, getDate, addMonths } from "date-fns";

// --- Design Constants ---
const COLORS = {
  PRIMARY: "0055FF", // Template Blue
  NAVY: "0A192F",    // Deep Navy
  WHITE: "FFFFFF",
  GRAY_BG: "F8FAFC",
  TEXT_SECONDARY: "64748B",
  SUCCESS: "00C853",
  DANGER: "D50000",
  WARNING: "FFD600",
  BORDER: "E2E8F0"
};

const FONTS = {
  TITLE: 28, // Adjusted for cleaner look
  SUBTITLE: 16,
  BODY: 10,
  TINY: 8,
  MONO: "Courier New"
};

// --- Utilities ---
const getSafeString = (str: string, maxLen: number) => {
  if (!str) return "";
  return str.length > maxLen ? str.slice(0, maxLen) + "..." : str;
};

// Returns a font size based on text length to "auto-fit"
const getAutoFontSize = (text: string, baseSize: number, maxLength: number, minSize: number = 8) => {
  if (!text) return baseSize;
  if (text.length > maxLength) {
    const factor = maxLength / text.length;
    return Math.max(Math.floor(baseSize * factor * 1.2), minSize);
  }
  return baseSize;
};

// --- Slide Factory ---
class ReportGenerator {
  private pptx: pptxgen;
  private data: StatusReportPayload;

  constructor(data: StatusReportPayload) {
    this.pptx = new pptxgen();
    this.pptx.layout = "LAYOUT_WIDE";
    this.data = data;
  }

  // Common UI Elements for internal slides - Sidebar Design
  private applyBaseTemplate(slide: pptxgen.Slide, title: string) {
    // Left Rounded Sidebar (as seen in template)
    slide.addShape(this.pptx.ShapeType.roundRect, { 
      x: 0.2, y: 0.2, w: 2.8, h: 7.1, 
      fill: { color: COLORS.PRIMARY },
      rectRadius: 0.2
    });
    
    // Sidebar Project Label (Vertical)
    const sidebarText = `${this.data.clientName} – ${this.data.projectName}`;
    const sidebarFontSize = getAutoFontSize(sidebarText, 10, 40, 7);
    
    slide.addText(sidebarText, { 
      x: -1.0, y: 3.2, w: 5.2, h: 1, 
      fontSize: sidebarFontSize, color: COLORS.WHITE, 
      rotate: 270, align: "center", valign: "middle"
    });
    
    // Content Header Title
    const titleFontSize = getAutoFontSize(title, 20, 25, 16);
    slide.addText(title, { 
      x: 3.5, y: 0.5, w: 6, h: 0.6,
      fontSize: titleFontSize, color: COLORS.PRIMARY, 
      bold: true, valign: "middle"
    });

    // Logo corner (Top Right)
    slide.addText("neohype.co", { 
      x: 10.8, y: 0.4, fontSize: 16, color: COLORS.PRIMARY, bold: true 
    });
    
    // Footer Detail
    slide.addText("www.neobpo.com.br | 2023", { 
      x: 3.5, y: 6.8, w: 3, fontSize: 8, color: COLORS.TEXT_SECONDARY 
    });
    
    slide.addText(`${this.data.clientName} – ${this.data.projectName}`, { 
      x: 10.0, y: 6.8, w: 2.8, fontSize: 8, color: COLORS.TEXT_SECONDARY, align: "right" 
    });
  }

  // 1. Cover Slide - Following the specific branding curves
  public addCoverSlide(titlePrefix: string = "Status Report") {
    const slide = this.pptx.addSlide();
    slide.background = { color: COLORS.PRIMARY };
    
    // Branding Curves (Approximated with Shapes)
    slide.addShape(this.pptx.ShapeType.ellipse, { 
      x: -5, y: -5, w: 10, h: 10, 
      line: { color: "CCCCCC", width: 0.5 }
    });
    
    slide.addShape(this.pptx.ShapeType.ellipse, { 
      x: 5, y: -5, w: 12, h: 12, 
      line: { color: "DDDDDD", width: 0.5 }
    });

    // Logo
    slide.addText("neohype.co", { x: 3, y: 4.8, fontSize: 32, color: COLORS.WHITE, bold: true });
    
    // Main Title Section (Right Aligned as per screenshot)
    slide.addText(titlePrefix, { 
      x: 7, y: 3.2, w: 5.5,
      fontSize: 54, color: COLORS.WHITE, bold: true, align: "right"
    });
    
    slide.addText(`[${this.data.clientName} e ${this.data.projectName}]`, { 
      x: 7, y: 4.5, w: 5.5,
      fontSize: 22, color: COLORS.WHITE, align: "right"
    });
    
    slide.addText(`[${format(new Date(this.data.reportDate), "dd/MM/yyyy")}]`, { 
      x: 7, y: 5.0, w: 5.5,
      fontSize: 18, color: COLORS.WHITE, align: "right" 
    });
  }

  // 2. Agenda / Summary Slide
  public addSummarySlide() {
    const slide = this.pptx.addSlide();
    this.applyBaseTemplate(slide, "Agenda");
    
    const agendaItems = [
      "Escopo",
      "Macro Cronograma (Janela de 3 meses)",
      "One Page",
      "Riscos",
      "Issues"
    ];

    agendaItems.forEach((item, idx) => {
      const yPos = 2.0 + (idx * 0.7);
      const fontSize = 12; // Reduced font size as requested
      
      slide.addShape(this.pptx.ShapeType.rect, { 
        x: 3.5, y: yPos + 0.1, w: 0.12, h: 0.12, 
        fill: { color: COLORS.PRIMARY }, rotate: 45 
      });
      slide.addText(`${idx + 1}. ${item}`, { 
        x: 3.8, y: yPos, fontSize, color: COLORS.NAVY, bold: true 
      });
    });
  }

  // 3. Scope Slide
  public addScopeSlide() {
    const slide = this.pptx.addSlide();
    this.applyBaseTemplate(slide, "Escopo");

    const contentX = 3.4;

    // Objective Section
    slide.addShape(this.pptx.ShapeType.rect, { 
      x: contentX, y: 1.2, w: 9.1, h: 2.5, fill: { color: COLORS.GRAY_BG }, rectRadius: 0.1 
    });
    slide.addText("OBJETIVO DO PROJETO", { 
      x: contentX + 0.2, y: 1.4, fontSize: 12, color: COLORS.PRIMARY, bold: true 
    });
    
    const objFontSize = getAutoFontSize(this.data.scopeObjective, 14, 500);
    slide.addText(this.data.scopeObjective, { 
      x: contentX + 0.2, y: 1.8, w: 8.6, h: 1.7,
      fontSize: objFontSize, color: COLORS.NAVY, bold: true, valign: "top", lineSpacing: 18
    });
    
    // Benefits Section
    slide.addText("LISTE OS BENEFÍCIOS ABAIXO:", { 
      x: contentX, y: 4.2, fontSize: 10, color: COLORS.PRIMARY, bold: true 
    });
    
    this.data.scopeBenefits.slice(0, 5).forEach((benefit, idx) => {
      const yPos = 4.6 + (idx * 0.4);
      slide.addShape(this.pptx.ShapeType.rect, { x: contentX, y: yPos + 0.1, w: 0.08, h: 0.08, fill: { color: COLORS.PRIMARY } });
      slide.addText(benefit, { 
        x: contentX + 0.3, y: yPos, w: 8.6, fontSize: 12, color: COLORS.NAVY, bold: true
      });
    });
  }

  // 4. Macro Gantt Slide
  public addGanttSlide() {
    const slide = this.pptx.addSlide();
    this.applyBaseTemplate(slide, "Macro cronograma (Janela de 3 meses)");
    
    // KPI box
    slide.addShape(this.pptx.ShapeType.rect, { x: 10.5, y: 0.8, w: 2.3, h: 0.8, fill: { color: COLORS.GRAY_BG }, rectRadius: 0.1 });
    // Performance Text Logic
    const desvio = this.data.kpiDesvio;
    let perfLabel = "NO PRAZO";
    let desvioColor = COLORS.PRIMARY;

    if (desvio > 0) {
      perfLabel = "À FRENTE";
      desvioColor = COLORS.SUCCESS;
    } else if (desvio < 0) {
      perfLabel = "ATRASADO";
      desvioColor = desvio < -3 ? COLORS.DANGER : COLORS.WARNING;
    }

    slide.addText(`STATUS: ${perfLabel}`, { x: 10.6, y: 0.9, w: 2.1, fontSize: 7, color: COLORS.TEXT_SECONDARY, bold: true });
    slide.addText(`${desvio}%`, { x: 10.6, y: 1.1, w: 2.1, fontSize: 24, color: desvioColor, bold: true });
    const chartX = 0.4;
    const sidebarW = 3.2; 
    const timelineW = 9.5;

    const reportDate = new Date(this.data.reportDate);
    const startDate = startOfMonth(addMonths(reportDate, -1));
    const monthsToShow = 12;
    const endDate = addMonths(startDate, monthsToShow);
    const totalDays = (endDate.getTime() - startDate.getTime()) / 86400000;
    const dayWidth = timelineW / totalDays;

    // Timeline Header (Months) - Grey Bar
    slide.addShape(this.pptx.ShapeType.rect, {
      x: chartX + sidebarW, y: 1.8, w: timelineW, h: 0.4,
      fill: { color: "CCCCCC" }
    });

    for (let i = 0; i < monthsToShow; i++) {
        const monthStart = addMonths(startDate, i);
        const startOffset = (monthStart.getTime() - startDate.getTime()) / 86400000;
        const xPos = chartX + sidebarW + (startOffset * dayWidth);
        const mDays = (addMonths(monthStart, 1).getTime() - monthStart.getTime()) / 86400000;
        const mWidth = mDays * dayWidth;

        // Vertical Grid line
        slide.addShape(this.pptx.ShapeType.line, {
          x: xPos, y: 2.2, w: 0, h: 4.8,
          line: { color: "E2E8F0", width: 0.5 }
        });

        const ptMonths = ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"];
        const monthLabel = ptMonths[monthStart.getMonth()];
        
        slide.addText(monthLabel, { 
            x: xPos, y: 1.8, w: mWidth, h: 0.4,
            fontSize: 7, align: "center", valign: "middle", 
            color: "000000", bold: true 
        });
    }

    // Filter tasks
    const filteredTasks = this.data.tasks.filter(t => {
      const tStart = new Date(t.start);
      const tEnd = new Date(t.end || t.start);
      return (tStart <= endDate && tEnd >= startDate);
    }).slice(0, 9);

    // Tasks
    filteredTasks.forEach((task, idx) => {
      const yPos = 2.4 + (idx * 0.5);
      
      // Sidebar Box (Blue)
      slide.addShape(this.pptx.ShapeType.rect, {
        x: chartX, y: yPos + 0.1, w: sidebarW - 0.2, h: 0.35,
        fill: { color: COLORS.PRIMARY }, rectRadius: 0.1
      });
      
      slide.addText(getSafeString(task.name, 35), { 
        x: chartX + 0.1, y: yPos + 0.1, w: sidebarW - 0.4, h: 0.35, 
        fontSize: 7, color: "FFFFFF", valign: "middle", align: "left"
      });
      
      const tStart = new Date(task.start);
      const tEnd = new Date(task.end || task.start);
      const startOffset = (tStart.getTime() - startDate.getTime()) / 86400000;
      const barX = chartX + sidebarW + Math.max(0, startOffset * dayWidth);
      const duration = (tEnd.getTime() - tStart.getTime()) / 86400000;
      let barW = duration * dayWidth;
      
      if (startOffset < 0) barW += (startOffset * dayWidth);
      barW = Math.max(0.2, Math.min(barW, timelineW - Math.max(0, startOffset * dayWidth)));

      if (barW > 0) {
        const isLate = task.status === "delayed";
        slide.addShape(this.pptx.ShapeType.rect, { 
          x: barX, y: yPos + 0.15, w: barW, h: 0.25, 
          fill: { color: isLate ? "FFCCCC" : "CCCCCC" } 
        });

        // Date text inside bar
        slide.addText(`${format(tStart, "dd/MM")} a ${format(tEnd, "dd/MM")}`, {
          x: barX, y: yPos + 0.15, w: barW, h: 0.25,
          fontSize: 5, color: "333333", align: "center", valign: "middle"
        });

        // Black circle milestone at end
        slide.addShape(this.pptx.ShapeType.ellipse, {
          x: barX + barW - 0.05, y: yPos + 0.23, w: 0.12, h: 0.12,
          fill: { color: "000000" }
        });
      }
    });

    // "Estamos Aqui" Marker
    const markerDateStr = this.data.currentMarkerDate || this.data.reportDate;
    const markerDate = new Date(markerDateStr);
    if (markerDate >= startDate && markerDate <= endDate) {
      const markerOffset = (markerDate.getTime() - startDate.getTime()) / 86400000;
      const tx = chartX + sidebarW + (markerOffset * dayWidth);
      
      slide.addShape(this.pptx.ShapeType.line, {
        x: tx, y: 1.8, w: 0, h: 5.2,
        line: { color: "000000", width: 1, dashType: "dash" }
      });

      slide.addShape(this.pptx.ShapeType.rect, {
        x: tx - 0.5, y: 1.6, w: 1.0, h: 0.2,
        fill: { color: COLORS.PRIMARY }, rectRadius: 0.05
      });
      slide.addText("Estamos aqui", {
        x: tx - 0.5, y: 1.6, w: 1.0, h: 0.2,
        fontSize: 6, color: "FFFFFF", align: "center", valign: "middle"
      });
    }

    // Legend (Boxed at bottom)
    const legY = 7.0;
    const legX = chartX + sidebarW;
    slide.addShape(this.pptx.ShapeType.rect, {
      x: legX, y: legY - 0.1, w: 3.5, h: 0.4,
      fill: { color: "FFFFFF" }, line: { color: "CCCCCC", width: 0.5 }, rectRadius: 0.05
    });

    slide.addText("Legenda", { x: legX + 0.1, y: legY, w: 0.6, fontSize: 7, bold: true });
    
    slide.addShape(this.pptx.ShapeType.rect, { x: legX + 0.8, y: legY + 0.05, w: 0.3, h: 0.15, fill: { color: "CCCCCC" } });
    slide.addText("Em andamento", { x: legX + 1.15, y: legY, w: 1.2, fontSize: 6 });

    slide.addShape(this.pptx.ShapeType.rect, { x: legX + 2.3, y: legY + 0.05, w: 0.3, h: 0.15, fill: { color: "FFCCCC" } });
    slide.addText("Em atraso", { x: legX + 2.65, y: legY, w: 1.0, fontSize: 6 });
  }

  // 4. One Page Slide
  public addOnePageSlide() {
    const slide = this.pptx.addSlide();
    this.applyBaseTemplate(slide, "One Page");
    
    const contentX = 3.4;
    const topY = 1.0;
    const colW = 3.0;
    const gap = 0.2;

    // --- TOP ROW: 3 COLUMNS ---

    // Column 1: Status & KPIs
    const statusBoxX = contentX;
    slide.addShape(this.pptx.ShapeType.rect, { 
      x: statusBoxX, y: topY, w: colW, h: 2.2, 
      fill: { color: COLORS.PRIMARY }, 
      rectRadius: 0.2 
    });

    const desvio = this.data.kpiDesvio || 0;
    let statusColor = "00FF00"; // Green hex for drawing
    
    if (desvio <= -4) {
      statusColor = "FF0000"; // Red
    } else if (desvio < 0) {
      statusColor = "FFCC00"; // Yellow
    }

    // Status Icon
    slide.addText("Status", { x: statusBoxX + 0.2, y: topY + 0.2, fontSize: 9, color: "FFFFFF", bold: true });
    slide.addShape(this.pptx.ShapeType.rect, { x: statusBoxX + 0.2, y: topY + 0.45, w: 0.25, h: 0.25, fill: { color: statusColor }, rectRadius: 0.05 });
    
    slide.addText("Go Live", { x: statusBoxX + 2.0, y: topY + 0.2, fontSize: 9, color: "FFFFFF", bold: true, align: "right" });
    slide.addText("0%", { x: statusBoxX + 2.0, y: topY + 0.45, fontSize: 10, color: "FFFFFF", bold: true, align: "right" });

    // KPIs Row
    const kpiY = topY + 1.2;
    const kpiW = colW / 3;
    slide.addText("Previsto", { x: statusBoxX + 0.2, y: kpiY, w: kpiW, fontSize: 8, color: "FFFFFF", bold: true });
    slide.addText(`${this.data.kpiPrevisto}%`, { x: statusBoxX + 0.2, y: kpiY + 0.25, w: kpiW, fontSize: 11, color: "FFFFFF", bold: true });

    slide.addText("Realizado", { x: statusBoxX + 1.1, y: kpiY, w: kpiW, fontSize: 8, color: "FFFFFF", bold: true });
    slide.addText(`${this.data.kpiRealizado}%`, { x: statusBoxX + 1.1, y: kpiY + 0.25, w: kpiW, fontSize: 11, color: "FFFFFF", bold: true });

    slide.addText("Desvio", { x: statusBoxX + 2.1, y: kpiY, w: kpiW, fontSize: 8, color: "FFFFFF", bold: true });
    slide.addText(`${desvio}%`, { x: statusBoxX + 2.1, y: kpiY + 0.25, w: kpiW, fontSize: 11, color: "FFFFFF", bold: true });

    // Column 2: Últimas Atividades
    const lastAtivX = statusBoxX + colW + gap;
    slide.addShape(this.pptx.ShapeType.rect, { x: lastAtivX, y: topY, w: colW, h: 2.2, fill: { color: COLORS.WHITE }, line: { color: COLORS.PRIMARY, width: 1 }, rectRadius: 0.2 });
    slide.addText("Últimas atividades", { x: lastAtivX + 0.1, y: topY + 0.15, fontSize: 11, color: COLORS.NAVY, bold: true });
    const lastList = (this.data.lastActivities || []).filter(a => a && a.trim() !== "").slice(0, 3);
    if (lastList.length === 0) lastList.push("[Inserir Últimas atividades]");
    lastList.forEach((item, i) => {
      slide.addText(`• ${getSafeString(item, 45)}`, { x: lastAtivX + 0.15, y: topY + 0.5 + (i * 0.4), w: colW - 0.3, fontSize: 9, color: COLORS.NAVY });
    });

    // Column 3: Próximos Passos
    const nextStepsX = lastAtivX + colW + gap;
    slide.addShape(this.pptx.ShapeType.rect, { x: nextStepsX, y: topY, w: colW, h: 2.2, fill: { color: COLORS.WHITE }, line: { color: COLORS.PRIMARY, width: 1 }, rectRadius: 0.2 });
    slide.addText("Próximos Passos", { x: nextStepsX + 0.1, y: topY + 0.15, fontSize: 11, color: COLORS.NAVY, bold: true });
    const nextList = (this.data.nextSteps || []).filter(n => n && n.trim() !== "").slice(0, 3);
    if (nextList.length === 0) nextList.push("[Inserir Próximos Passos]");
    nextList.forEach((item, i) => {
      slide.addText(`• ${getSafeString(item, 45)}`, { x: nextStepsX + 0.15, y: topY + 0.5 + (i * 0.4), w: colW - 0.3, fontSize: 9, color: COLORS.NAVY });
    });

    // --- MIDDLE SECTION ---

    // Legends Area - MOVED TO FOOTER
    const bottomY = 6.8;
    const legendX = 3.4;
    slide.addText("Legenda:", { x: legendX, y: bottomY, fontSize: 8, color: COLORS.NAVY, bold: true });
    
    const defsLegend = [
      { t: "Problema:", d: "ocorrido - mitigação", c: COLORS.DANGER },
      { t: "Risco:", d: "evitado - preventiva", c: COLORS.WARNING },
      { t: "Atenção:", d: "menor impacto", c: "AAAAAA" }
    ];

    defsLegend.forEach((def, i) => {
      const lx = legendX + 0.8 + (i * 2.0);
      slide.addShape(this.pptx.ShapeType.triangle, { x: lx, y: bottomY + 0.05, w: 0.15, h: 0.15, fill: { color: def.c } });
      slide.addText(def.t, { x: lx + 0.2, y: bottomY, fontSize: 7, color: COLORS.NAVY, bold: true });
      slide.addText(def.d, { x: lx + 0.2, y: bottomY + 0.15, fontSize: 6, color: COLORS.TEXT_SECONDARY });
    });

    const statusLegY = 7.1;
    slide.addText("Status do projeto:", { x: legendX, y: statusLegY, fontSize: 7, color: COLORS.NAVY, bold: true });
    
    const statusMap = [
      { c: COLORS.SUCCESS, l: "No Prazo" },
      { c: COLORS.DANGER, l: "Crítico (>4%)" },
      { c: COLORS.WARNING, l: "Atenção (<3%)" },
      { c: COLORS.PRIMARY, l: "À Frente" }
    ];

    statusMap.forEach((st, i) => {
      const sx = legendX + 1.2 + (i * 1.6);
      slide.addShape(this.pptx.ShapeType.rect, { x: sx, y: statusLegY + 0.05, w: 0.1, h: 0.1, fill: { color: st.c }, rectRadius: 0.03 });
      slide.addText(st.l, { x: sx + 0.15, y: statusLegY, w: 1.2, fontSize: 6, color: COLORS.NAVY });
    });

    // --- CURVA S (GRAPHICAL COMPONENT) ---
    const curveBoxX = 3.4;
    const curveBoxY = 3.4;
    const curveW = 9.4;
    const curveH = 3.2; // Increased to fill space after removing table
    
    slide.addShape(this.pptx.ShapeType.rect, { x: curveBoxX, y: curveBoxY, w: curveW, h: curveH, fill: { color: "F8FAFC" }, line: { color: "CBD5E1", width: 1 }, rectRadius: 0.1 });
    slide.addText("CURVA S - EVOLUÇÃO DO PROJETO", { x: curveBoxX + 0.15, y: curveBoxY + 0.1, fontSize: 9, color: COLORS.PRIMARY, bold: true });

    // S-curve drawing
    const gX = curveBoxX + 1.0;
    const gY = curveBoxY + 0.5;
    const gW = curveW - 1.5;
    const gH = curveH - 0.8;
    
    // Grid lines (vertical)
    for(let i=0; i<=4; i++) {
        const lx = gX + (i * (gW/4));
        slide.addShape(this.pptx.ShapeType.line, { x: lx, y: gY, w: 0, h: gH, line: { color: "E2E8F0", width: 0.5, dashType: "dash" } });
    }

    // Planned Line (S-shape curve)
    const points = [{ x: 0, y: 0 }, { x: 0.25, y: 0.15 }, { x: 0.5, y: 0.5 }, { x: 0.75, y: 0.85 }, { x: 1, y: 1 }];
    for(let i=0; i<points.length-1; i++) {
        slide.addShape(this.pptx.ShapeType.line, { 
            x: gX + (points[i].x * gW), y: gY + gH - (points[i].y * gH), 
            w: (points[i+1].x - points[i].x) * gW, h: -(points[i+1].y - points[i].y) * gH,
            line: { color: COLORS.PRIMARY, width: 2 } 
        });
    }

    // Actual Line (If progress exists)
    const progVal = (this.data.kpiRealizado || 0) / 100;
    if (progVal > 0) {
      slide.addShape(this.pptx.ShapeType.line, { 
        x: gX, y: gY + gH, 
        w: gW * 0.5 * progVal * 2, h: -gH * 0.5 * progVal * 2,
        line: { color: statusColor, width: 3 } 
      });
    }

    // --- REMOVED RISKS TABLE FROM ONE PAGE ---
  }

  // 6. Risks Slide
  public addRisksSlide() {
    const slide = this.pptx.addSlide();
    this.applyBaseTemplate(slide, "Riscos");
    
    const contentX = 3.4;

    // Headers: ID | Tipo | Riscos | Prob/Imp | Mitigação | Abertura
    slide.addText("ID", { x: contentX, y: 1.0, w: 0.4, fontSize: 9, color: COLORS.NAVY, bold: true, align: "center" });
    slide.addText("Tipo", { x: contentX + 0.5, y: 1.0, w: 1.0, fontSize: 9, color: COLORS.NAVY, bold: true });
    slide.addText("Riscos", { x: contentX + 1.6, y: 1.0, w: 2.5, fontSize: 9, color: COLORS.NAVY, bold: true });
    slide.addText("P / I", { x: contentX + 4.2, y: 1.0, w: 0.8, fontSize: 9, color: COLORS.NAVY, bold: true, align: "center" });
    slide.addText("Plano de Mitigação", { x: contentX + 5.1, y: 1.0, w: 3.2, fontSize: 9, color: COLORS.NAVY, bold: true });
    slide.addText("Abertura", { x: contentX + 8.4, y: 1.0, w: 1.0, fontSize: 9, color: COLORS.NAVY, bold: true, align: "center" });
    
    slide.addShape(this.pptx.ShapeType.line, { x: contentX, y: 1.25, w: 9.4, h: 0, line: { color: COLORS.NAVY, width: 1.2 } });

    const risks = (this.data.detailedRisks && this.data.detailedRisks.length > 0) 
      ? this.data.detailedRisks 
      : [{ id: "R1", type: "Cronograma", description: "[INSERIR: Risco principal]", impact: "medium", probability: "low", mitigation: "[INSERIR: Plano de ação]", openDate: "2024-01-01" }];

    risks.slice(0, 10).forEach((risk, idx) => {
      const yPos = 1.4 + (idx * 0.5);
      slide.addShape(this.pptx.ShapeType.rect, { 
        x: contentX, y: yPos, w: 9.4, h: 0.45, 
        fill: { color: idx % 2 === 0 ? "FFFFFF" : "F8FAFC" } 
      });

      slide.addText(risk.id || `R${idx + 1}`, { x: contentX, y: yPos, w: 0.4, h: 0.45, fontSize: 8, color: COLORS.NAVY, align: "center", valign: "middle" });
      slide.addText(risk.type || "N/A", { x: contentX + 0.5, y: yPos, w: 1.0, h: 0.45, fontSize: 8, color: COLORS.PRIMARY, bold: true, valign: "middle" });
      slide.addText(getSafeString(risk.description, 60), { x: contentX + 1.6, y: yPos, w: 2.5, h: 0.45, fontSize: 8, color: COLORS.NAVY, valign: "middle" });
      
      const impactColor = risk.impact === 'high' ? COLORS.DANGER : risk.impact === 'medium' ? COLORS.WARNING : COLORS.SUCCESS;
      const probLabel = risk.probability ? risk.probability.charAt(0).toUpperCase() : "-";
      const impLabel = risk.impact ? risk.impact.charAt(0).toUpperCase() : "-";

      slide.addText(`${probLabel} / ${impLabel}`, { 
        x: contentX + 4.2, y: yPos, w: 0.8, h: 0.45, 
        fontSize: 8, color: impactColor, bold: true, align: "center", valign: "middle" 
      });
      
      slide.addText(getSafeString(risk.mitigation, 70), { x: contentX + 5.1, y: yPos, w: 3.2, h: 0.45, fontSize: 8, color: COLORS.NAVY, valign: "middle" });
      slide.addText(risk.openDate || "-", { x: contentX + 8.4, y: yPos, w: 1.0, h: 0.45, fontSize: 7, color: COLORS.TEXT_SECONDARY, align: "center", valign: "middle" });
    });
  }

  // 6.b Issues Slide
  public addIssuesSlide() {
    const slide = this.pptx.addSlide();
    this.applyBaseTemplate(slide, "Issues");
    
    const contentX = 3.4;

    // Headers: ID | Tipo | Issues | Prob/Imp | Plano de Ação | Abertura
    slide.addText("ID", { x: contentX, y: 1.0, w: 0.4, fontSize: 9, color: COLORS.NAVY, bold: true, align: "center" });
    slide.addText("Tipo", { x: contentX + 0.5, y: 1.0, w: 1.0, fontSize: 9, color: COLORS.NAVY, bold: true });
    slide.addText("Issue / Problema", { x: contentX + 1.6, y: 1.0, w: 2.5, fontSize: 9, color: COLORS.NAVY, bold: true });
    slide.addText("P / I", { x: contentX + 4.2, y: 1.0, w: 0.8, fontSize: 9, color: COLORS.NAVY, bold: true, align: "center" });
    slide.addText("Plano de Ação", { x: contentX + 5.1, y: 1.0, w: 3.2, fontSize: 9, color: COLORS.NAVY, bold: true });
    slide.addText("Abertura", { x: contentX + 8.4, y: 1.0, w: 1.0, fontSize: 9, color: COLORS.NAVY, bold: true, align: "center" });
    
    slide.addShape(this.pptx.ShapeType.line, { x: contentX, y: 1.25, w: 9.4, h: 0, line: { color: "FF8800", width: 1.2 } });

    const issues = (this.data.detailedIssues && this.data.detailedIssues.length > 0) 
      ? this.data.detailedIssues 
      : [{ id: "I1", type: "Técnicos", description: "[INSERIR: Problema principal]", impact: "medium", probability: "high", mitigation: "[INSERIR: Plano de ação]", openDate: "2024-01-01" }];

    issues.slice(0, 10).forEach((issue, idx) => {
      const yPos = 1.4 + (idx * 0.5);
      slide.addShape(this.pptx.ShapeType.rect, { 
        x: contentX, y: yPos, w: 9.4, h: 0.45, 
        fill: { color: idx % 2 === 0 ? "FFFFFF" : "FFF8F0" } 
      });

      slide.addText(issue.id || `I${idx + 1}`, { x: contentX, y: yPos, w: 0.4, h: 0.45, fontSize: 8, color: COLORS.NAVY, align: "center", valign: "middle" });
      slide.addText(issue.type || "N/A", { x: contentX + 0.5, y: yPos, w: 1.0, h: 0.45, fontSize: 8, color: "FF8800", bold: true, valign: "middle" });
      slide.addText(getSafeString(issue.description, 60), { x: contentX + 1.6, y: yPos, w: 2.5, h: 0.45, fontSize: 8, color: COLORS.NAVY, valign: "middle" });
      
      const impactColor = issue.impact === 'high' ? COLORS.DANGER : issue.impact === 'medium' ? COLORS.WARNING : COLORS.SUCCESS;
      const probLabel = issue.probability ? issue.probability.charAt(0).toUpperCase() : "-";
      const impLabel = issue.impact ? issue.impact.charAt(0).toUpperCase() : "-";

      slide.addText(`${probLabel} / ${impLabel}`, { 
        x: contentX + 4.2, y: yPos, w: 0.8, h: 0.45, 
        fontSize: 8, color: impactColor, bold: true, align: "center", valign: "middle" 
      });
      
      slide.addText(getSafeString(issue.mitigation, 70), { x: contentX + 5.1, y: yPos, w: 3.2, h: 0.45, fontSize: 8, color: COLORS.NAVY, valign: "middle" });
      slide.addText(issue.openDate || "-", { x: contentX + 8.4, y: yPos, w: 1.0, h: 0.45, fontSize: 7, color: COLORS.TEXT_SECONDARY, align: "center", valign: "middle" });
    });
  }

  // 7. Calendar Slide
  public addCalendarSlide() {
    const slide = this.pptx.addSlide();
    this.applyBaseTemplate(slide, "Principais Atividades do Mês");
    
    const contentX = 3.4;
    const reportDate = new Date(this.data.reportDate);
    const monthName = format(reportDate, "MMMM yyyy").toUpperCase();
    
    slide.addText(monthName, { x: contentX, y: 0.8, fontSize: 24, color: COLORS.PRIMARY, bold: true });

    // Mini Legend / Focus
    slide.addShape(this.pptx.ShapeType.rect, { x: contentX, y: 1.4, w: 3.5, h: 4.5, fill: { color: COLORS.GRAY_BG }, rectRadius: 0.1 });
    slide.addText("FOCOS DO MÊS:", { x: contentX + 0.2, y: 1.6, fontSize: 12, color: COLORS.PRIMARY, bold: true });
    
    const monthActs = this.data.mainMonthActivities && this.data.mainMonthActivities.length > 0 ? this.data.mainMonthActivities : this.data.lastActivities;
    monthActs.slice(0, 6).forEach((act, idx) => {
      const y = 2.0 + (idx * 0.6);
      slide.addShape(this.pptx.ShapeType.ellipse, { x: contentX + 0.2, y: y + 0.1, w: 0.1, h: 0.1, fill: { color: COLORS.PRIMARY } });
      slide.addText(getSafeString(act, 40), { x: contentX + 0.4, y: y, w: 3.0, fontSize: 10, color: COLORS.NAVY });
    });

    // Calendar Grid Placeholder
    const calX = contentX + 3.7;
    const calY = 1.4;
    const calW = 5.9;
    const calH = 5.0;

    // Header (S M T W T F S)
    ["D", "S", "T", "Q", "Q", "S", "S"].forEach((day, idx) => {
      const x = calX + (idx * (calW / 7));
      slide.addText(day, { x, y: calY, w: calW/7, fontSize: 12, color: COLORS.NAVY, bold: true, align: "center" });
    });

    slide.addShape(this.pptx.ShapeType.rect, { 
      x: calX, y: calY + 0.5, w: calW, h: calH - 0.5, 
      fill: { color: COLORS.WHITE }, line: { color: COLORS.BORDER, width: 1 } 
    });

    for(let i=0; i<5; i++) {
      for(let j=0; j<7; j++) {
        const x = calX + (j * (calW/7));
        const y = calY + 0.5 + (i * (calH - 0.5)/5);
        slide.addShape(this.pptx.ShapeType.rect, { x, y, w: calW/7, h: (calH - 0.5)/5, line: { color: "F1F5F9", width: 0.5 } });
      }
    }
  }

  public async generateReport() {
    this.addCoverSlide("Status Report");
    this.addSummarySlide();
    this.addScopeSlide();
    this.addGanttSlide();
    this.addOnePageSlide();
    this.addRisksSlide();
    this.addIssuesSlide();
    
    // Only add monthly focus slide if there are activities to show
    if (this.data.mainMonthActivities && this.data.mainMonthActivities.length > 0 && this.data.mainMonthActivities[0] !== "") {
      this.addCalendarSlide();
    }
    
    return await this.export();
  }

  // --- Utility Generators (Kickoff, Ata, etc) ---
  public async generateKickoff() {
    this.addCoverSlide("Project Kickoff");
    this.addSummarySlide(); 
    this.addScopeSlide();
    this.addGanttSlide();
    
    // Equipe do Projeto
    this.applySimpleListSlide("Equipe e Stakeholders", 
      (this.data.stakeholders || []).map(s => `${s.name} - ${s.role}`)
    );

    this.addOnePageSlide();
    this.addRisksSlide();
    this.addIssuesSlide();
    return await this.export();
  }

  public async generateAta() {
    this.addCoverSlide("Ata de Reunião");
    this.applySimpleListSlide("Participantes", (this.data.stakeholders || []).map(s => `${s.name} (${s.role})`));
    this.applySimpleListSlide("Pautas Discutidas", this.data.lastActivities.length > 0 ? this.data.lastActivities : ["Tópico 1", "Tópico 2"]);
    this.applySimpleListSlide("Decisões Tomadas", this.data.nextSteps.slice(0, 5));
    return await this.export();
  }

  public async generateCronograma() {
    this.addCoverSlide("Cronograma Detalhado");
    this.addGanttSlide();
    this.addCalendarSlide();
    return await this.export();
  }

  public async generateImplantacao() {
    this.addCoverSlide("Comunicado de Implantação\n(PRD-FOR-001-008)");
    
    this.applySimpleListSlide("Resumo da Versão", [
      `Projeto: ${this.data.projectName}`,
      `Data do Comunicado: ${format(new Date(), "dd/MM/yyyy")}`,
      `Release / Tag: ${format(new Date(), "yyyy.MM")}.01`,
      `Descrição: Implantação de novas funcionalidades e correções.`
    ]);

    this.applySimpleListSlide("Janela de Implantação", [
      "Início Previsto: 21:00h",
      "Término Previsto: 23:59h",
      "Responsável Técnico: Equipe de Engenharia",
      "Impacto aos Usuários: Indisponibilidade momentânea durante o deploy."
    ]);

    this.applySimpleListSlide("Plano de Rollback", [
      "1. Backup de Banco de Dados realizado antes do início.",
      "2. Versionamento via Git permite retorno imediato à versão anterior.",
      "3. Critério de acionamento: Falha crítica em testes de fumaça pós-deploy."
    ]);

    this.applySimpleListSlide("Plano de Comunicação", [
      "Notificação via E-mail para stakeholders (T-1h).",
      "Aviso em tela no sistema durante a janela.",
      "Relatório pós-implantação enviado em D+1."
    ]);

    return await this.export();
  }

  public async generateChangeRequest() {
    this.addCoverSlide("Change Request");
    const introItems = [
      `N° Change: ${this.data.changeNumber || "1"}`,
      `Nome da Change: ${this.data.changeName || "---"}`,
      `Tipo: ${this.data.changeType || "---"}`,
      `Preparado por: ${this.data.preparedBy || "---"}`
    ];
    this.applySimpleListSlide("Identificação", introItems);
    this.applySimpleListSlide("Descrição & Justificativa", [
      `Descrição: ${this.data.changeDescription || "---"}`,
      `Justificativa: ${this.data.changeJustification || "---"}`
    ]);
    this.applySimpleListSlide("Análise de Impacto", [
      `Escopo: ${this.data.changeImpactScope || "---"}`,
      `Cronograma: ${this.data.changeImpactSchedule || "---"}`,
      `Custo: ${this.data.changeImpactCost || "---"}`
    ]);
    return await this.export();
  }

  public async generateKT() {
    this.addCoverSlide("Capacitação (KT)");
    this.applySimpleListSlide("Tópicos", ["Frontend", "Backend", "Infraestrutura"]);
    this.applySimpleListSlide("Acessos", ["Repositórios", "Cloud", "Documentação"]);
    return await this.export();
  }

  private applySimpleListSlide(title: string, items: string[]) {
    const slide = this.pptx.addSlide();
    this.applyBaseTemplate(slide, title);
    
    items.forEach((item, idx) => {
      const yPos = 1.6 + (idx * 0.6);
      slide.addShape(this.pptx.ShapeType.rect, { x: 0.5, y: yPos + 0.1, w: 0.15, h: 0.15, fill: { color: COLORS.PRIMARY } });
      slide.addText(item, { x: 0.8, y: yPos, fontSize: 16, color: COLORS.NAVY });
    });
  }

  public async export() {
    const fileName = `${this.data.projectName.replace(/\s/g, "_")}_${format(new Date(), "yyyyMMdd")}.pptx`;
    return await this.pptx.writeFile({ fileName });
  }
}

export async function generateStatusReport(data: StatusReportPayload, templateId: string = 'relatorio-neo') {
  const gen = new ReportGenerator(data);
  
  switch(templateId) {
    case 'kickoff-presentation': return await gen.generateKickoff();
    case 'cronograma': return await gen.generateCronograma();
    case 'ata': return await gen.generateAta();
    case 'implantacao': return await gen.generateImplantacao();
    case 'change-request': return await gen.generateChangeRequest();
    case 'kt': return await gen.generateKT();
    default: return await gen.generateReport();
  }
}
