import React, { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Plus, Trash2, FileDown, ChevronLeft, Calendar, Layout, FileText, Activity, Eye, EyeOff, Upload, FileSignature, AlertTriangle, Settings, X, Info, Clock } from 'lucide-react';
import { StatusReportPayload, formSchema } from '../types';
import { generateStatusReport } from '../lib/pptx-engine';
import { generateDocx } from '../lib/docx-engine';
import { generateChangeRequestPDF } from '../lib/cr-engine';
import { extractTasksFromPDF } from '../services/geminiScanner';
import { historyService } from '../services/historyService';
import HistoryPanel from './HistoryPanel';
import { motion, AnimatePresence } from 'motion/react';
import { GanttPreview } from './GanttPreview';
import * as XLSX from 'xlsx';
import { jsPDF } from 'jspdf';
import { format, addMonths, startOfMonth } from 'date-fns';
import { parseProjectXML } from '../lib/project-parser';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, AreaChart, Area } from 'recharts';
import TextareaAutosize from 'react-textarea-autosize';

const getSafeString = (str: any, maxLen: number) => {
  if (!str) return "";
  const s = String(str);
  return s.length > maxLen ? s.slice(0, maxLen) + "..." : s;
};

interface StatusReportFormProps {
  onCancel: () => void;
  templateId?: string;
  initialData?: any;
}

export default function StatusReportForm({ onCancel, templateId = 'relatorio-neo', initialData }: StatusReportFormProps) {
  const [showPreview, setShowPreview] = useState(true);
  const [isImporting, setIsImporting] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [warnings, setWarnings] = useState<string[]>([]);
  const [selectedPDF, setSelectedPDF] = useState<File | null>(null);

  const { register, control, handleSubmit, watch, setValue, getValues, reset } = useForm<StatusReportPayload>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      documentType: "status_report",
      templateVersion: "v2.4",
      clientName: initialData?.clientName || "",
      projectName: initialData?.projectName || "",
      reportDate: new Date().toISOString().split('T')[0],
      currentMarkerDate: new Date().toISOString().split('T')[0],
      scopeObjective: initialData?.objective || "",
      scopeBenefits: [""],
      kpiPrevisto: 0,
      kpiRealizado: 0,
      kpiDesvio: 0,
      lastActivities: [""],
      mainMonthActivities: [""],
      issuesAndRisks: "",
      nextSteps: [""],
      tasks: [],
      detailedRisks: [],
      detailedIssues: [],
      issuesAndRisksSummary: "",
      stakeholders: initialData?.pmName ? [{ name: initialData.pmName, role: "Project Manager", contact: "" }] : [{ name: "", role: "", contact: "" }]
    }
  });

  const { fields: benefitFields, append: appendBenefit, remove: removeBenefit } = useFieldArray({ control, name: "scopeBenefits" as any });
  const { fields: activityFields, append: appendActivity, remove: removeActivity } = useFieldArray({ control, name: "lastActivities" as any });
  const { fields: monthActivityFields, append: appendMonthActivity, remove: removeMonthActivity } = useFieldArray({ control, name: "mainMonthActivities" as any });
  const { fields: stepFields, append: appendStep, remove: removeStep } = useFieldArray({ control, name: "nextSteps" as any });
  const { fields: taskFields, append: appendTask, remove: removeTask } = useFieldArray({ control, name: "tasks" as any });
  const { fields: riskFields, append: appendRisk, remove: removeRisk } = useFieldArray({ control, name: "detailedRisks" as any });
  const { fields: issueFields, append: appendIssue, remove: removeIssue } = useFieldArray({ control, name: "detailedIssues" as any });
  const { fields: stakeholderFields, append: appendStakeholder, remove: removeStakeholder } = useFieldArray({ control, name: "stakeholders" as any });

  const formData = watch();

  const generatePDF = (data: StatusReportPayload) => {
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

    // Helper to auto-fit text
    const getAutoFontSize = (text: string, maxWidth: number, baseSize: number) => {
      let size = baseSize;
      doc.setFontSize(size);
      while (doc.getTextWidth(text) > maxWidth && size > 6) {
        size -= 1;
        doc.setFontSize(size);
      }
      return size;
    };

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
    
    // Decorative Curves (Simple circles for matching aesthetic)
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
      const fontSize = 14;
      doc.setFontSize(fontSize);
      doc.setFont("helvetica", "bold");
      // Bullet diamond
      doc.setFillColor(colors.primary[0], colors.primary[1], colors.primary[2]);
      doc.rect(contentX - 10, 52 + (i * 18), 3, 3, 'F'); 
      doc.text(`${i + 1}. ${item}`, contentX, 55 + (i * 18));
    });

    // 3. Escopo
    doc.addPage();
    applyBaseTemplate("Escopo");
    // Removed gray background rect
    doc.setTextColor(colors.cyan[0], colors.cyan[1], colors.cyan[2]);
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text("OBJETIVO DO PROJETO", contentX + 5, 40);
    doc.setTextColor(colors.navy[0], colors.navy[1], colors.navy[2]);
    
    // Dynamic font size for main objective
    const sampleText = data.scopeObjective || "";
    const objectiveBaseSize = 10;
    const objectiveLines = doc.splitTextToSize(sampleText, contentWidth - 10);
    let currentSize = objectiveBaseSize;
    if (objectiveLines.length > 5) {
      currentSize = objectiveLines.length > 8 ? 7 : 9;
    }
    doc.setFontSize(currentSize);
    doc.setFont("helvetica", "bold"); 
    const finalLines = doc.splitTextToSize(sampleText, contentWidth - 10);
    doc.text(finalLines, contentX + 5, 50);

    doc.setTextColor(colors.cyan[0], colors.cyan[1], colors.cyan[2]);
    doc.setFontSize(8);
    doc.setFont("helvetica", "bold");
    doc.text("LISTE OS BENEFÍCIOS ABAIXO:", contentX + 5, 105);
    doc.setTextColor(colors.navy[0], colors.navy[1], colors.navy[2]);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    data.scopeBenefits.slice(0, 5).forEach((b, i) => {
      doc.setFillColor(colors.primary[0], colors.primary[1], colors.primary[2]);
      doc.rect(contentX + 5, 112 + (i * 10), 1.2, 1.2, 'F');
      doc.text(b, contentX + 10, 114 + (i * 10));
    });

    // 4. Macro Cronograma
    doc.addPage();
    applyBaseTemplate("Macro cronograma");
    
    // KPI box top right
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

    // New Gantt Design based on Image
    const chartX = contentX;
    const sidebarW = 55;
    const timelineW = contentWidth - sidebarW;
    const rowH = 10;
    const startDate = startOfMonth(addMonths(new Date(data.reportDate), -1));
    const monthsToShow = 12;
    const endDate = addMonths(startDate, monthsToShow);
    const totalDays = (endDate.getTime() - startDate.getTime()) / 86400000;
    const dayWidth = timelineW / totalDays;

    // Header Timeline Months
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
        
        // Vertical Grid
        doc.setDrawColor(240, 240, 240);
        doc.line(mx, 53, mx, 175);
    }

    const filteredTasks = data.tasks.filter(t => {
      const ts = new Date(t.start);
      const te = new Date(t.end || t.start);
      return ts <= endDate && te >= startDate;
    }).slice(0, 10);

    filteredTasks.forEach((t, i) => {
      const y = 55 + (i * rowH);
      
      // Task Box (Blue Sidebar Style like the image)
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
        
        // Dates inside/above bar
        doc.setTextColor(50, 50, 50);
        doc.setFontSize(4);
        doc.text(`${format(tStart, "dd/MM")} a ${format(tEnd, "dd/MM")}`, barX + 1, y + 5);

        // Milestone marker
        if (t.isMilestone || t.progress >= 100) {
          doc.setFillColor(0, 0, 0);
          doc.circle(barX + barW, y + 4, 1.2, 'F');
        }
      }
    });

    // "Estamos Aqui" Marker
    const markerDateStr = data.currentMarkerDate || data.reportDate;
    const markerDate = new Date(markerDateStr);
    if (markerDate >= startDate && markerDate <= endDate) {
        const markerOffset = (markerDate.getTime() - startDate.getTime()) / 86400000;
        const mx = chartX + sidebarW + (markerOffset * dayWidth);
        
        doc.setDrawColor(0, 0, 0);
        doc.setLineDashPattern([2, 1], 0);
        doc.line(mx, 45, mx, 175);
        doc.setLineDashPattern([], 0); // reset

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
    const isWarning = desvio < 0 && !isCritical;
    
    // TOP ROW: 3 Columns
    const colW = (contentWidth / 3) - 3;
    const row1Y = 35;
    
    // Column 1: Status (Colored Box)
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

    // Column 2: Ultimas (White Box)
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

    // Column 3: Proximos (White Box)
    const box3X = contentX + (colW * 2) + 10;
    doc.roundedRect(box3X, row1Y, colW, 40, 3, 3, 'D');
    doc.text("Próximos Passos", box3X + 5, row1Y + 8);
    const nextAtiv = (data.nextSteps || []).filter(n => n && n.trim() !== "").slice(0, 3);
    if (nextAtiv.length === 0) nextAtiv.push("[Inserir Próximos Passos]");
    nextAtiv.forEach((a, i) => doc.text(`• ${getSafeString(a, 40)}`, box3X + 5, row1Y + 16 + (i * 8)));

    // CURVA S GRAPHICAL AREA
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(contentX, 85, contentWidth, 45, 2, 2, 'F');
    doc.setDrawColor(200, 200, 200);
    doc.roundedRect(contentX, 85, contentWidth, 45, 2, 2, 'D');
    doc.setTextColor(colors.primary[0], colors.primary[1], colors.primary[2]);
    doc.setFontSize(9);
    doc.text("CURVA S - EVOLUÇÃO ESTIMADA", contentX + 5, 91);
    
    // Better S-curve rendering
    const gX = contentX + 10;
    const gY = 95;
    const gW = contentWidth - 20;
    const gH = 30;

    const sigmoidFull = (x: number) => 1 / (1 + Math.exp(-6 * (x - 0.5)));
    
    // Draw Planned Curve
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
    
    // Real progress line
    const progVal = (data.kpiRealizado || 0) / 100;
    if (progVal > 0) {
      doc.setDrawColor(statusColor[0], statusColor[1], statusColor[2]);
      doc.setLineWidth(1.5);
      doc.setLineDashPattern([], 0);
      // Realized curve follows sigmoid but ends at realized progress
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

    // Removed Risks Table from One Page PDF as per request
    // Legends Area - MOVED TO FOOTER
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
      
      doc.setFillColor(255, 136, 0); // Orange for Issues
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

    // 7. Salvar
    doc.save(`${data.projectName.replace(/\s/g, "_")}_PMO_Report_${format(new Date(), "yyyyMMdd")}.pdf`);
  };

  const getSectionLabel = (section: string) => {
    switch(templateId) {
      case 'ata':
        if (section === 'identificacao') return { title: 'Identificação da Reunião', sub: 'Pauta e Contexto' };
        if (section === 'stakeholders') return { title: 'Participantes', sub: 'Governança da Reunião' };
        if (section === 'atividades') return { title: 'Pautas Discutidas', sub: 'Tópicos Abordados' };
        if (section === 'proximos') return { title: 'Decisões Tomadas', sub: 'Deliberações' };
        if (section === 'riscos') return { title: 'Plano de Ação (Actions)', sub: 'Pendências e Responsáveis' };
        break;
      case 'homologacao':
        if (section === 'escopo') return { title: 'Critérios de Aceite', sub: 'Requisitos de Validação' };
        if (section === 'atividades') return { title: 'Contexto dos Testes', sub: 'Ambiente e Versão' };
        break;
      case 'implantacao':
        if (section === 'identificacao') return { title: 'Comunicado de Implantação', sub: 'Janela e Impacto' };
        if (section === 'atividades') return { title: 'Plano de Go-Live', sub: 'Passo a Passo' };
        break;
      case 'change-request':
        if (section === 'escopo') return { title: 'Motivação da Mudança', sub: 'Contexto do Pedido' };
        if (section === 'atividades') return { title: 'Novas Funcionalidades', sub: 'Acréscimos de Escopo' };
        break;
      case 'encerramento':
        if (section === 'escopo') return { title: 'Resultados Alcançados', sub: 'Entrega de valor final' };
        if (section === 'atividades') return { title: 'Lições Aprendidas', sub: 'Retrospectiva' };
        break;
    }
    // Default
    if (section === 'identificacao') return { title: '0. Identificação da Operação', sub: 'Metadados Corporativos' };
    if (section === 'escopo') return { title: '1. Missão e Escopo', sub: 'Objetivos e Benefícios' };
    if (section === 'atividades') return { title: '2. Saúde e Performance', sub: 'Indicadores e Resumo de Atividades' };
    if (section === 'proximos') return { title: '3. Planejamento de Ciclo', sub: 'Roadmap e Próximas Metas' };
    if (section === 'riscos') return { title: '4. Matriz de Riscos', sub: 'Prevenção e Mitigação' };
    if (section === 'stakeholders') return { title: '5. Governança e Time', sub: 'Equipe e Responsabilidades' };
    if (section === 'cronograma') return { title: '6. Macro Cronograma', sub: 'Gestão de Atividades e Prazos' };
    if (section === 'issues') return { title: '7. Matriz de Issues', sub: 'Problemas Identificados e Tratamento' };
    return { title: '', sub: '' };
  };

  const isSectionVisible = (section: string) => {
    return true; // Simple for now
  };

  React.useEffect(() => {
    const p = formData.kpiPrevisto || 0;
    const r = formData.kpiRealizado || 0;
    // Desvio = Realizado - Previsto (Positive = Ahead, Negative = Behind)
    setValue('kpiDesvio', Number((r - p).toFixed(3)));
  }, [formData.kpiPrevisto, formData.kpiRealizado, setValue]);

  const validateVerbs = (list: string[], type: 'past' | 'future') => {
    return list.map(item => {
      if (!item || item.trim() === "") return item;
      const lower = item.trim().toLowerCase();
      // Simple check for verb-like start
      if (type === 'past') {
        // Just ensuring it doesn't look completely placeholder
        return item;
      }
      return item;
    });
  };

  const getCleanedData = (data: StatusReportPayload): StatusReportPayload => {
    const cleaned = { ...data };
    
    // Max 3 bullets rule
    cleaned.lastActivities = (cleaned.lastActivities || []).filter(a => a.trim() !== "").slice(0, 3);
    cleaned.nextSteps = (cleaned.nextSteps || []).filter(s => s.trim() !== "").slice(0, 3);

    // Placeholders if empty
    if (cleaned.lastActivities.length === 0) cleaned.lastActivities = ["[INSERIR: Últimas atividades]"];
    if (cleaned.nextSteps.length === 0) cleaned.nextSteps = ["[INSERIR: Próximos passos]"];

    // Ensure verb starts (Simplified logic: actually just manual checking or prompt advice)
    // Here we can auto-capitalize or prefix if missing but the user asked for it to *start* with a verb.
    
    return cleaned;
  };

  const onSubmit = async (data: StatusReportPayload) => {
    try {
      const cleaned = getCleanedData(data);
      if (templateId === 'homologacao' || templateId === 'encerramento') {
        await generateDocx(cleaned, templateId);
      } else {
        await generateStatusReport(cleaned, templateId as any);
      }
      
      const fileName = `${data.projectName.replace(/\s/g, "_")}_PMO_Report_${format(new Date(), "yyyyMMdd")}`;
      await historyService.saveDocument(data, fileName);
    } catch (error) {
      console.error("Erro ao gerar documento:", error);
    }
  };

  const handleLoadHistory = (payload: any) => {
    reset(payload);
    setShowHistory(false);
  };

  const handlePDFUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setSelectedPDF(file);
  };

  const triggerAIExtraction = async () => {
    if (!selectedPDF) return;

    setIsImporting(true);
    setWarnings([]);
    try {
      const result = await extractTasksFromPDF(selectedPDF);
      if (result.tasks && result.tasks.length > 0) {
        const mappedTasks = result.tasks.map((t, idx) => ({
          ...t,
          id: `extracted-${idx}`
        }));
        setValue('tasks', mappedTasks as any);
      }
      
      if (result.lastActivities && result.lastActivities.length > 0) {
        setValue('lastActivities', result.lastActivities);
      }
      if (result.nextSteps && result.nextSteps.length > 0) {
        setValue('nextSteps', result.nextSteps);
      }
      if (result.kpiPrevisto !== undefined && result.kpiPrevisto !== null) {
        setValue('kpiPrevisto', result.kpiPrevisto);
      }
      if (result.kpiRealizado !== undefined && result.kpiRealizado !== null) {
        setValue('kpiRealizado', result.kpiRealizado);
      }

      if (result.detailedRisks && result.detailedRisks.length > 0) {
        const mappedRisks = result.detailedRisks.map(r => ({
          ...r,
          openDate: r.openDate || new Date().toISOString().split('T')[0]
        }));
        setValue('detailedRisks', mappedRisks as any);
      }

      if (result.detailedIssues && result.detailedIssues.length > 0) {
        const mappedIssues = result.detailedIssues.map(i => ({
          ...i,
          openDate: i.openDate || new Date().toISOString().split('T')[0]
        }));
        setValue('detailedIssues', mappedIssues as any);
      }

      if (result.warnings) setWarnings(result.warnings);
      setSelectedPDF(null);
    } catch (err) {
      console.error("PDF Extraction Error:", err);
      setWarnings(["Falha na extração por IA. Verifique se o PDF está legível."]);
    } finally {
      setIsImporting(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsImporting(true);
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const bstr = evt.target?.result;
        const wb = XLSX.read(bstr, { type: 'binary', cellDates: true });
        const wsname = wb.SheetNames[0];
        const ws = wb.Sheets[wsname];
        const data = XLSX.utils.sheet_to_json(ws) as any[];

        const importedTasks = data.map((row, idx) => {
          // Normalize keys
          const normalized = Object.keys(row).reduce((acc, key) => {
            acc[key.toLowerCase()] = row[key];
            return acc;
          }, {} as any);

          const name = normalized.name || normalized.tarefa || normalized.task || normalized.atividade || normalized.label || "";
          const start = normalized.start || normalized.inicio || normalized.start_date || normalized.data_inicio || "";
          const end = normalized.end || normalized.fim || normalized.termino || normalized.end_date || normalized.data_fim || "";
          const progress = parseInt(normalized.progress || normalized.progresso || normalized['%'] || "0") || 0;
          const responsible = normalized.responsible || normalized.responsavel || normalized.quem || normalized.owner || "";
          const isMilestone = normalized.milestone || normalized.marco || normalized.is_milestone || false;

          // Date formatting
          let startStr = start;
          let endStr = end;
          if (start instanceof Date) startStr = start.toISOString().split('T')[0];
          if (end instanceof Date) endStr = end.toISOString().split('T')[0];

          return {
            id: `imported-${idx}`,
            name,
            start: startStr || new Date().toISOString().split('T')[0],
            end: endStr || new Date().toISOString().split('T')[0],
            progress: Math.min(100, Math.max(0, progress)),
            status: progress === 100 ? 'completed' : progress === 0 ? 'on_track' : 'on_track',
            responsible: String(responsible).slice(0, 2).toUpperCase(),
            isMilestone: !!isMilestone
          };
        }).filter(t => t.name);

        if (importedTasks.length > 0) {
          setValue('tasks', importedTasks as any);
        }
      } catch (err) {
        console.error("Erro ao processar arquivo:", err);
        alert("Não foi possível processar o arquivo. Verifique o formato.");
      } finally {
        setIsImporting(false);
      }
    };
    reader.readAsBinaryString(file);
  };

  const handleProjectXMLUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsImporting(true);
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const xmlString = evt.target?.result as string;
        const importedTasks = parseProjectXML(xmlString);

        if (importedTasks.length > 0) {
          setValue('tasks', importedTasks as any);
        }
      } catch (err) {
        console.error("Erro ao processar XML do MS Project:", err);
        alert("Não foi possível processar o XML do MS Project. Verifique se exportou como 'XML de Projeto'.");
      } finally {
        setIsImporting(false);
      }
    };
    reader.readAsText(file);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-[1400px] mx-auto py-8 px-6"
    >
      <div className="flex items-center justify-between mb-10">
        <div className="flex flex-col">
          <button onClick={onCancel} className="flex items-center text-xs font-bold text-brand-navy/40 hover:text-brand-navy transition-colors uppercase tracking-widest mb-1 group">
            <ChevronLeft className="w-4 h-4 mr-1.5 transition-transform group-hover:-translate-x-1" />
            Voltar ao Dashboard
          </button>
          <h1 className="text-xl font-bold text-brand-navy flex items-center gap-2">
            <div className="w-2 h-6 bg-brand-cyan rounded-full"></div>
            Configuração: <span className="text-brand-cyan">{templateId.replace(/-/g, ' ').toUpperCase()}</span>
          </h1>
        </div>
        <div className="flex space-x-3">
          <button 
            type="button"
            onClick={() => setShowPreview(!showPreview)}
            className="flex items-center px-6 py-2.5 bg-white border border-brand-navy/5 text-brand-navy/60 rounded-full text-xs font-bold hover:bg-brand-navy/5 transition-all shadow-sm"
          >
            {showPreview ? <EyeOff className="w-3.5 h-3.5 mr-2" /> : <Eye className="w-3.5 h-3.5 mr-2" />}
            {showPreview ? 'Ocultar Preview' : 'Mostrar Preview'}
          </button>
          
          <button 
            type="button"
            onClick={() => setShowHistory(true)}
            className="flex items-center px-6 py-2.5 bg-white border border-brand-navy/5 text-brand-navy/60 rounded-full text-xs font-bold hover:bg-brand-navy/5 transition-all shadow-sm"
          >
            <Clock className="w-3.5 h-3.5 mr-2" />
            Histórico
          </button>
          
          <div className="h-10 w-px bg-brand-navy/10 mx-1"></div>

          <button 
            type="button"
            onClick={() => generatePDF(formData)}
            className="flex items-center px-6 py-2.5 bg-brand-navy/5 text-brand-navy rounded-full text-xs font-bold hover:bg-brand-navy hover:text-white transition-all shadow-sm"
          >
            <FileSignature className="w-3.5 h-3.5 mr-2" />
            Exportar PDF
          </button>

          <button 
            form="report-form"
            type="submit"
            className="flex items-center px-6 py-2.5 bg-brand-cyan text-white rounded-full text-xs font-bold hover:opacity-90 transition-all shadow-lg shadow-brand-cyan/20"
          >
            <FileDown className="w-3.5 h-3.5 mr-2" />
            {templateId === 'homologacao' || templateId === 'encerramento' ? 'Word (Docx)' : 'Apresentação (PPT)'}
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1">
          <form id="report-form" onSubmit={handleSubmit(onSubmit)} className="space-y-10 pb-20">
            <div className="space-y-10">
              {/* Identificação */}
              {isSectionVisible('identificacao') && (
                <section className="bg-white p-8 rounded-3xl border border-brand-navy/5 shadow-sm">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-brand-cyan/10 rounded-2xl text-brand-cyan">
                      <Layout className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-[13px] font-bold text-brand-navy uppercase tracking-tight">{getSectionLabel('identificacao').title}</h2>
                      <p className="text-[10px] text-brand-navy/30 font-bold uppercase tracking-wider">{getSectionLabel('identificacao').sub}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-1.5">Entidade / Cliente</label>
                      <input {...register("clientName")} className="w-full px-4 py-2.5 bg-brand-navy/5 border-none rounded-xl focus:ring-1 focus:ring-brand-cyan focus:bg-white outline-none text-sm transition-all text-brand-navy font-medium" placeholder="ex: Globex Corp" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-1.5">Operação / Projeto</label>
                      <input {...register("projectName")} className="w-full px-4 py-2.5 bg-brand-navy/5 border-none rounded-xl focus:ring-1 focus:ring-brand-cyan focus:bg-white outline-none text-sm transition-all text-brand-navy font-medium" placeholder="ex: Reestruturação Digital" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-1.5">Data de Referência</label>
                      <input type="date" {...register("reportDate")} className="w-full px-4 py-2.5 bg-brand-navy/5 border-none rounded-xl focus:ring-1 focus:ring-brand-cyan focus:bg-white outline-none text-sm transition-all text-brand-navy font-medium" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-1.5">Marcador "Estamos Aqui"</label>
                      <input type="date" {...register("currentMarkerDate")} className="w-full px-4 py-2.5 bg-brand-navy/5 border-none rounded-xl focus:ring-1 focus:ring-brand-cyan focus:bg-white outline-none text-sm transition-all text-brand-navy font-medium" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-1.5">
                        {templateId === 'change-request' ? 'N°. Change Request' : 'Versão do Template'}
                      </label>
                      <input 
                        {...register(templateId === 'change-request' ? "changeNumber" : "templateVersion")} 
                        className="w-full px-4 py-2.5 bg-brand-navy/5 border-none rounded-xl focus:ring-1 focus:ring-brand-cyan focus:bg-white outline-none text-sm transition-all text-brand-navy font-medium" 
                        placeholder={templateId === 'change-request' ? "ex: 001/2026" : "v2.4"} 
                      />
                    </div>
                  </div>
                </section>
              )}

              {/* Escopo Section */}
              {isSectionVisible('escopo') && (
                <section className="bg-white p-8 rounded-3xl border border-brand-navy/5 shadow-sm">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-brand-cyan/10 rounded-2xl text-brand-cyan">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-[13px] font-bold text-brand-navy uppercase tracking-tight">{getSectionLabel('escopo').title}</h2>
                      <p className="text-[10px] text-brand-navy/30 font-bold uppercase tracking-wider">{getSectionLabel('escopo').sub}</p>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-1.5">Conteúdo Principal</label>
                      <TextareaAutosize 
                        {...register("scopeObjective")} 
                        minRows={3}
                        className="w-full px-4 py-4 bg-brand-navy/5 border-none rounded-xl focus:ring-1 focus:ring-brand-cyan focus:bg-white outline-none text-sm transition-all text-brand-navy leading-relaxed resize-none" 
                        placeholder="Defina a pauta, missão ou objetivo..." 
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-2.5">Detalhamento / Benefícios</label>
                      <div className="space-y-3">
                        {benefitFields.map((field, index) => (
                          <div key={field.id} className="flex gap-3 animate-in fade-in slide-in-from-left-2 transition-all">
                            <input {...register(`scopeBenefits.${index}`)} className="flex-1 px-4 py-2.5 bg-brand-navy/5 border-none rounded-xl text-sm text-brand-navy font-medium" placeholder="Item detalhado..." />
                            <button type="button" onClick={() => removeBenefit(index)} className="text-brand-navy/20 hover:text-brand-red transition-colors p-2"><Trash2 className="w-4 h-4" /></button>
                          </div>
                        ))}
                        <button type="button" onClick={() => appendBenefit("")} className="text-[10px] font-bold text-brand-cyan hover:opacity-80 flex items-center uppercase tracking-widest mt-2 px-1">
                          <Plus className="w-3.5 h-3.5 mr-1.5" /> Adicionar Item
                        </button>
                      </div>
                    </div>
                  </div>
                </section>
              )}

              {/* KPIs & Activities Section */}
              {isSectionVisible('atividades') && (
                <section className="bg-brand-navy p-10 rounded-3xl text-white shadow-2xl shadow-brand-navy/20 transition-transform hover:scale-[1.005]">
                  <div className="flex items-center gap-3 mb-10">
                    <div className="p-3 bg-brand-cyan/20 rounded-2xl text-brand-cyan">
                      <Activity className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-[13px] font-bold text-white uppercase tracking-tight">{getSectionLabel('atividades').title}</h2>
                      <p className="text-[10px] text-brand-cyan/60 font-bold uppercase tracking-wider">{getSectionLabel('atividades').sub}</p>
                    </div>
                  </div>
                  
                  {templateId === 'relatorio-neo' && (
                    <div className="space-y-8 mb-12">
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        <div className="p-6 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
                          <label className="block text-[9px] font-bold text-white/30 uppercase tracking-widest mb-4">Previsto %</label>
                          <input type="number" step="0.001" {...register("kpiPrevisto", { valueAsNumber: true })} className="text-lg font-mono font-bold text-white bg-transparent w-full outline-none" />
                        </div>
                        <div className="p-6 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
                          <label className="block text-[9px] font-bold text-white/30 uppercase tracking-widest mb-4">Realizado %</label>
                          <input type="number" step="0.001" {...register("kpiRealizado", { valueAsNumber: true })} className="text-lg font-mono font-bold text-white bg-transparent w-full outline-none" />
                        </div>
                        <div className="p-6 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
                          <label className="block text-[9px] font-bold text-white/30 uppercase tracking-widest mb-4">Desvio</label>
                          <div className={`text-lg font-mono font-bold ${formData.kpiRealizado > formData.kpiPrevisto ? 'text-brand-green' : (formData.kpiPrevisto > formData.kpiRealizado ? 'text-brand-red' : 'text-brand-green')}`}>
                            {formData.kpiDesvio}%
                          </div>
                        </div>
                        <div className={`p-6 rounded-2xl border backdrop-blur-sm flex flex-col justify-center ${formData.kpiDesvio >= 0 ? 'bg-brand-green/20 border-brand-green/30' : (formData.kpiDesvio < -3 ? 'bg-brand-red/20 border-brand-red/30' : 'bg-brand-yellow/20 border-brand-yellow/30')}`}>
                          <label className="block text-[9px] font-bold text-white/30 uppercase tracking-widest mb-2">Performance</label>
                          <div className={`text-sm font-bold uppercase tracking-tight ${formData.kpiDesvio >= 0 ? 'text-brand-green' : (formData.kpiDesvio < -3 ? 'text-brand-red' : 'text-brand-yellow')}`}>
                            {formData.kpiDesvio > 0 && 'À Frente'}
                            {formData.kpiDesvio === 0 && 'No prazo'}
                            {formData.kpiDesvio < 0 && (
                              <div>
                                <p>Atrasado</p>
                                <p className="text-[9px] normal-case opacity-60">
                                  {formData.kpiDesvio < -3 ? 'Crítico: Atuação imediata' : 'Atenção: Necessário plano de ação'}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* S-Curve Chart */}
                      <div className="bg-white/5 rounded-2xl border border-white/10 p-6 h-[300px] min-h-[300px] overflow-hidden flex flex-col">
                        <label className="block text-[9px] font-bold text-white/30 uppercase tracking-widest mb-4">Evolução do Projeto (Visualização Estimada)</label>
                        <div className="flex-1 w-full relative">
                          <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={Array.from({length: 11}).map((_, i) => {
                            try {
                              const sx = i/10;
                              // Basic S-Curve (Sigmoid)
                              const vp = 100 / (1 + Math.exp(-6 * (sx - 0.5)));
                              
                              const prog = (formData.kpiRealizado || 0) / 100;
                              const prev = (formData.kpiPrevisto || 0) / 100;
                              
                              // We assume the current report date is roughly at the "prog" or "prev" point of the project duration
                              // For visualization, we'll draw the realized line up to a point
                              const limit = 0.4; // assume we are 40% through for visualization purposes
                              
                              let vr = undefined;
                              if (sx <= limit) {
                                // Scale the sigmoid to end at current realized
                                const currentSig = 1 / (1 + Math.exp(-6 * (limit - 0.5)));
                                vr = (1 / (1 + Math.exp(-6 * (sx - 0.5)))) * (formData.kpiRealizado / (currentSig * 100)) * 100;
                              }

                              return {
                                name: i,
                                planned: vp,
                                realized: vr
                              };
                            } catch (e) {
                              return { name: i, planned: 0 };
                            }
                          })}>
                              <defs>
                                <linearGradient id="colorPlanned" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#64748B" stopOpacity={0.1}/>
                                  <stop offset="95%" stopColor="#64748B" stopOpacity={0}/>
                                </linearGradient>
                                <linearGradient id="colorRealized" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#0055FF" stopOpacity={0.3}/>
                                  <stop offset="95%" stopColor="#0055FF" stopOpacity={0}/>
                                </linearGradient>
                              </defs>
                              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                              <XAxis hide />
                              <YAxis hide domain={[0, 100]} />
                              <Tooltip 
                                contentStyle={{ backgroundColor: '#0A192F', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '10px' }}
                                itemStyle={{ fontSize: '10px', textTransform: 'uppercase' }}
                                labelStyle={{ display: 'none' }}
                                formatter={(value: any) => [`${Number(value).toFixed(2)}%`, '']}
                              />
                              <Area type="monotone" dataKey="planned" stroke="#64748B" strokeDasharray="5 5" fillOpacity={1} fill="url(#colorPlanned)" name="Previsto" />
                              <Area type="monotone" dataKey="realized" stroke="#0055FF" strokeWidth={3} fillOpacity={1} fill="url(#colorRealized)" name="Realizado" connectNulls />
                            </AreaChart>
                          </ResponsiveContainer>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    <div className="space-y-8">
                       <div>
                        <label className="block text-[10px] font-bold text-white/30 uppercase tracking-widest mb-4">Últimas Atividades</label>
                        <div className="space-y-3">
                          {activityFields.map((field, index) => (
                            <div key={field.id} className="flex gap-3">
                              <TextareaAutosize 
                                {...register(`lastActivities.${index}`)} 
                                minRows={1}
                                className="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white outline-none focus:border-brand-cyan transition-all font-medium resize-none leading-relaxed" 
                                placeholder="Concluído no período?" 
                              />
                              <button type="button" onClick={() => removeActivity(index)} className="text-white/20 hover:text-brand-red p-2 pt-1"><Trash2 className="w-4 h-4" /></button>
                            </div>
                          ))}
                          <button type="button" onClick={() => appendActivity("")} className="text-[10px] font-bold text-brand-cyan hover:opacity-80 flex items-center uppercase tracking-widest mt-1 transition-all"><Plus className="w-3.5 h-3.5 mr-1" /> Adicionar Linha</button>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-white/30 uppercase tracking-widest mb-4">Próximas Atividades / Próximos Passos</label>
                        <div className="space-y-3">
                          {stepFields.map((field, index) => (
                            <div key={field.id} className="flex gap-3">
                              <TextareaAutosize 
                                {...register(`nextSteps.${index}`)} 
                                minRows={1}
                                className="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white outline-none focus:border-brand-cyan transition-all font-medium resize-none leading-relaxed" 
                                placeholder="Planejado para o Próximo Período?" 
                              />
                              <button type="button" onClick={() => removeStep(index)} className="text-white/20 hover:text-brand-red p-2 pt-1"><Trash2 className="w-4 h-4" /></button>
                            </div>
                          ))}
                          <button type="button" onClick={() => appendStep("")} className="text-[10px] font-bold text-brand-cyan hover:opacity-80 flex items-center uppercase tracking-widest mt-1 transition-all"><Plus className="w-3.5 h-3.5 mr-1" /> Adicionar Linha</button>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-white/30 uppercase tracking-widest mb-4">Status & Alertas</label>
                      <div className="space-y-4">
                        <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                          <label className="block text-[9px] font-bold text-white/20 uppercase mb-2">Resumo de Issues e Riscos (Observação)</label>
                          <TextareaAutosize 
                            {...register("issuesAndRisksSummary")}
                            minRows={3}
                            className="w-full bg-transparent border-none text-white text-xs outline-none resize-none leading-relaxed"
                            placeholder="Descreva problemas críticos e status geral dos riscos aqui..."
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] font-bold text-white/20 uppercase mb-2">Principais Atividades do Mês (Destaques)</label>
                          <div className="space-y-2">
                             {monthActivityFields.map((f, i) => (
                               <div key={f.id} className="flex gap-2">
                                 <input {...register(`mainMonthActivities.${i}`)} className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white outline-none focus:border-brand-cyan" placeholder="Atividade de destaque..." />
                                 <button type="button" onClick={() => removeMonthActivity(i)} className="text-white/20 hover:text-red-400"><Trash2 className="w-4 h-4" /></button>
                               </div>
                             ))}
                             <button type="button" onClick={() => appendMonthActivity("")} className="text-[9px] font-bold text-brand-cyan uppercase tracking-widest mt-1">+ Adicionar Destaque</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              )}

              {/* Matriz de Riscos */}
              {isSectionVisible('riscos') && (
                <section className="bg-white p-8 rounded-3xl border border-brand-navy/5 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-brand-red/10 rounded-2xl text-brand-red">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-[13px] font-bold text-brand-navy uppercase tracking-tight">{getSectionLabel('riscos').title}</h2>
                    <p className="text-[10px] text-brand-navy/30 font-bold uppercase tracking-wider">{getSectionLabel('riscos').sub}</p>
                  </div>
                </div>
                
                  <div className="space-y-4">
                    {riskFields.map((field, index) => (
                      <div key={field.id} className="p-6 bg-brand-neutral/50 rounded-2xl border border-brand-navy/5 relative group">
                        <button type="button" onClick={() => removeRisk(index)} className="absolute top-4 right-4 text-brand-navy/20 hover:text-brand-red transition-colors opacity-0 group-hover:opacity-100"><Trash2 className="w-4 h-4" /></button>
                        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                          <div>
                            <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-2">ID</label>
                            <input
                              {...register(`detailedRisks.${index}.id`)} 
                              className="w-full px-3 py-2 bg-white border-none rounded-xl text-xs font-bold focus:ring-1 focus:ring-brand-cyan" 
                              placeholder="R1" 
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-2">Tipo</label>
                            <select 
                              {...register(`detailedRisks.${index}.type`)} 
                              className="w-full px-3 py-2 bg-white border-none rounded-xl text-xs font-medium focus:ring-1 focus:ring-brand-cyan"
                            >
                              <option value="Escopo">Escopo</option>
                              <option value="Cronograma">Cronograma</option>
                              <option value="Custos">Custos</option>
                              <option value="Recursos">Recursos</option>
                              <option value="Comunicação">Comunicação</option>
                              <option value="Técnicos">Técnicos</option>
                              <option value="Externos">Externos</option>
                              <option value="Integrações">Integrações</option>
                              <option value="Usuários Finais">Usuários Finais</option>
                              <option value="Qualidade">Qualidade</option>
                              <option value="Governança">Governança</option>
                            </select>
                          </div>
                          <div className="md:col-span-2">
                            <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-2">Descrição do Risco</label>
                            <TextareaAutosize 
                              {...register(`detailedRisks.${index}.description`)} 
                              minRows={1}
                              className="w-full px-4 py-2 bg-white border-none rounded-xl text-sm font-medium focus:ring-1 focus:ring-brand-cyan resize-none leading-relaxed" 
                              placeholder="Descrição do risco..." 
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-2">Impacto</label>
                            <select 
                              {...register(`detailedRisks.${index}.impact`)} 
                              className="w-full px-4 py-2 bg-white border-none rounded-xl text-sm font-medium focus:ring-1 focus:ring-brand-cyan"
                            >
                              <option value="low">Baixo</option>
                              <option value="medium">Médio</option>
                              <option value="high">Alto</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-2">Abertura</label>
                            <input
                              type="date"
                              {...register(`detailedRisks.${index}.openDate`)} 
                              className="w-full px-3 py-2 bg-white border-none rounded-xl text-xs font-medium focus:ring-1 focus:ring-brand-cyan" 
                            />
                          </div>
                          <div className="md:col-span-6">
                            <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-2">Plano de Mitigação</label>
                            <TextareaAutosize 
                              {...register(`detailedRisks.${index}.mitigation`)} 
                              minRows={1}
                              className="w-full px-4 py-2 bg-white border-none rounded-xl text-sm font-medium focus:ring-1 focus:ring-brand-cyan resize-none leading-relaxed" 
                              placeholder="Ações para mitigar o risco..." 
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                    <button type="button" onClick={() => appendRisk({ id: `R${riskFields.length + 1}`, description: "", impact: "medium", mitigation: "", openDate: new Date().toISOString().split('T')[0] })} className="w-full py-4 border-2 border-dashed border-brand-navy/5 rounded-2xl text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest hover:border-brand-cyan hover:text-brand-cyan transition-all flex items-center justify-center">
                      <Plus className="w-4 h-4 mr-2" /> Novo Risco Crítico
                    </button>
                  </div>
              </section>
            )}

            {/* Matriz de Issues */}
            {isSectionVisible('issues') && (
              <section className="bg-white p-8 rounded-3xl border border-brand-navy/5 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-brand-orange/10 rounded-2xl text-brand-orange">
                    <Activity className="w-5 h-5 text-orange-500" />
                  </div>
                  <div>
                    <h2 className="text-[13px] font-bold text-brand-navy uppercase tracking-tight">{getSectionLabel('issues').title}</h2>
                    <p className="text-[10px] text-brand-navy/30 font-bold uppercase tracking-wider">{getSectionLabel('issues').sub}</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  {issueFields.map((field, index) => (
                    <div key={field.id} className="p-6 bg-brand-neutral/50 rounded-2xl border border-brand-navy/5 relative group">
                      <button type="button" onClick={() => removeIssue(index)} className="absolute top-4 right-4 text-brand-navy/20 hover:text-brand-red transition-colors opacity-0 group-hover:opacity-100"><Trash2 className="w-4 h-4" /></button>
                      <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-2">ID</label>
                          <input
                            {...register(`detailedIssues.${index}.id`)} 
                            className="w-full px-3 py-2 bg-white border-none rounded-xl text-xs font-bold focus:ring-1 focus:ring-brand-cyan" 
                            placeholder="I1" 
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-2">Tipo</label>
                          <select 
                            {...register(`detailedIssues.${index}.type`)} 
                            className="w-full px-3 py-2 bg-white border-none rounded-xl text-xs font-medium focus:ring-1 focus:ring-brand-cyan"
                          >
                            <option value="Escopo">Escopo</option>
                            <option value="Cronograma">Cronograma</option>
                            <option value="Custos">Custos</option>
                            <option value="Recursos">Recursos</option>
                            <option value="Comunicação">Comunicação</option>
                            <option value="Técnicos">Técnicos</option>
                            <option value="Externos">Externos</option>
                            <option value="Integrações">Integrações</option>
                            <option value="Usuários Finais">Usuários Finais</option>
                            <option value="Qualidade">Qualidade</option>
                            <option value="Governança">Governança</option>
                          </select>
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-2">Descrição da Issue</label>
                          <TextareaAutosize 
                            {...register(`detailedIssues.${index}.description`)} 
                            minRows={1}
                            className="w-full px-4 py-2 bg-white border-none rounded-xl text-sm font-medium focus:ring-1 focus:ring-brand-cyan resize-none leading-relaxed" 
                            placeholder="Descrição do problema..." 
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-2">Prob / Impacto</label>
                          <div className="flex gap-1">
                            <select 
                              {...register(`detailedIssues.${index}.probability`)} 
                              className="w-full px-2 py-2 bg-white border-none rounded-xl text-xs font-medium focus:ring-1 focus:ring-brand-cyan"
                            >
                              <option value="low">P:B</option>
                              <option value="medium">P:M</option>
                              <option value="high">P:A</option>
                            </select>
                            <select 
                              {...register(`detailedIssues.${index}.impact`)} 
                              className="w-full px-2 py-2 bg-white border-none rounded-xl text-xs font-medium focus:ring-1 focus:ring-brand-cyan"
                            >
                              <option value="low">I:B</option>
                              <option value="medium">I:M</option>
                              <option value="high">I:A</option>
                            </select>
                          </div>
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-2">Abertura</label>
                          <input
                            type="date"
                            {...register(`detailedIssues.${index}.openDate`)} 
                            className="w-full px-3 py-2 bg-white border-none rounded-xl text-xs font-medium focus:ring-1 focus:ring-brand-cyan" 
                          />
                        </div>
                        <div className="md:col-span-6">
                          <label className="block text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest mb-2">Plano de Ação</label>
                          <TextareaAutosize 
                            {...register(`detailedIssues.${index}.mitigation`)} 
                            minRows={1}
                            className="w-full px-4 py-2 bg-white border-none rounded-xl text-sm font-medium focus:ring-1 focus:ring-brand-cyan resize-none leading-relaxed" 
                            placeholder="Ações para resolver..." 
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                  <button type="button" onClick={() => appendIssue({ id: `I${issueFields.length + 1}`, description: "", impact: "medium", mitigation: "", openDate: new Date().toISOString().split('T')[0] })} className="w-full py-4 border-2 border-dashed border-brand-navy/5 rounded-2xl text-[10px] font-bold text-brand-navy/30 uppercase tracking-widest hover:border-brand-cyan hover:text-brand-cyan transition-all flex items-center justify-center">
                    <Plus className="w-4 h-4 mr-2" /> Nova Issue Crítica
                  </button>
                </div>
              </section>
            )}

            {/* Stakeholders (Time) */}
            {isSectionVisible('stakeholders') && (
              <section className="bg-white p-8 rounded-3xl border border-brand-navy/5 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-brand-cyan/10 rounded-2xl text-brand-cyan">
                    <Settings className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-[13px] font-bold text-brand-navy uppercase tracking-tight">{getSectionLabel('stakeholders').title}</h2>
                    <p className="text-[10px] text-brand-navy/30 font-bold uppercase tracking-wider">{getSectionLabel('stakeholders').sub}</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  {stakeholderFields.map((field, index) => (
                    <div key={field.id} className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-brand-neutral/30 rounded-xl items-end relative group">
                       <button type="button" onClick={() => removeStakeholder(index)} className="absolute top-2 right-2 text-brand-navy/10 hover:text-brand-red opacity-0 group-hover:opacity-100 transition-all"><X className="w-3.5 h-3.5" /></button>
                       <div>
                          <label className="block text-[9px] font-bold text-brand-navy/40 uppercase tracking-widest mb-1.5 px-1">Nome</label>
                          <input {...register(`stakeholders.${index}.name`)} className="w-full px-3 py-2 bg-white border-none rounded-lg text-xs" />
                       </div>
                       <div>
                          <label className="block text-[9px] font-bold text-brand-navy/40 uppercase tracking-widest mb-1.5 px-1">Papel</label>
                          <input {...register(`stakeholders.${index}.role`)} className="w-full px-3 py-2 bg-white border-none rounded-lg text-xs" />
                       </div>
                       <div>
                          <label className="block text-[9px] font-bold text-brand-navy/40 uppercase tracking-widest mb-1.5 px-1">Contato/Email</label>
                          <input {...register(`stakeholders.${index}.contact`)} className="w-full px-3 py-2 bg-white border-none rounded-lg text-xs" />
                       </div>
                    </div>
                  ))}
                  <button type="button" onClick={() => appendStakeholder({ name: "", role: "", contact: "" })} className="text-[10px] font-bold text-brand-cyan hover:opacity-80 flex items-center uppercase tracking-widest mt-2">
                    <Plus className="w-3.5 h-3.5 mr-1" /> Adicionar Stakeholder
                  </button>
                </div>
              </section>
            )}

            {/* Macro Cronograma (Tarefas) */}
            {isSectionVisible('cronograma') && (
              <section className="bg-white p-8 rounded-3xl border border-brand-navy/5 shadow-sm overflow-hidden">
                <div className="flex justify-between items-center mb-8">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-brand-cyan/10 rounded-2xl text-brand-cyan">
                      <Activity className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-[13px] font-bold text-brand-navy uppercase tracking-tight">{getSectionLabel('cronograma').title}</h2>
                      <p className="text-[10px] text-brand-navy/30 font-bold uppercase tracking-wider">{getSectionLabel('cronograma').sub}</p>
                    </div>
                  </div>
                    <div className="flex flex-wrap gap-2">
                       {warnings.length > 0 && (
                         <div className="mr-4 flex items-center gap-2 p-2 bg-brand-yellow/10 border border-brand-yellow/20 rounded-xl text-[9px] text-brand-yellow font-bold uppercase animate-pulse">
                           <Info className="w-3.5 h-3.5" />
                           {warnings.length} Avisos de Importação
                         </div>
                       )}
                       <div className="flex flex-col items-end gap-1">
                        {selectedPDF ? (
                          <div className="flex gap-2">
                             <button
                              type="button"
                              onClick={() => setSelectedPDF(null)}
                              className="text-[10px] font-bold text-brand-red bg-brand-red/5 px-4 py-2.5 rounded-full hover:bg-brand-red hover:text-white uppercase tracking-widest transition-all"
                            >
                              Cancelar
                            </button>
                            <button
                              type="button"
                              onClick={triggerAIExtraction}
                              disabled={isImporting}
                              className="text-[10px] font-bold bg-brand-cyan text-white px-6 py-2.5 rounded-full hover:opacity-90 uppercase tracking-widest transition-all shadow-md flex items-center gap-2"
                            >
                              {isImporting ? <Activity className="w-3.5 h-3.5 animate-spin" /> : <Activity className="w-3.5 h-3.5" />}
                              {isImporting ? 'Extraindo...' : 'Fazer Extração IA'}
                            </button>
                          </div>
                        ) : (
                          <label className="cursor-pointer text-[10px] font-bold border-2 border-brand-cyan text-brand-cyan px-4 py-2.5 rounded-full hover:bg-brand-cyan hover:text-white uppercase tracking-widest transition-all shadow-sm flex items-center">
                            <Upload className="w-3.5 h-3.5 mr-1.5" /> 
                            Extrair do PDF (IA)
                            <input type="file" className="hidden" accept=".pdf" onChange={handlePDFUpload} />
                          </label>
                        )}
                        {selectedPDF && <p className="text-[9px] text-brand-cyan font-bold italic mt-1">Arquivo: {selectedPDF.name}</p>}
                      </div>
                      <div className="w-px h-10 bg-brand-navy/5 mx-1"></div>
                       <div className="flex flex-col items-end gap-1">
                        <label className="cursor-pointer text-[10px] font-bold bg-brand-cyan text-white px-4 py-2.5 rounded-full hover:opacity-90 uppercase tracking-widest transition-all shadow-sm flex items-center h-[38px]">
                          <Upload className="w-3.5 h-3.5 mr-1.5" /> 
                          {isImporting ? 'Processando...' : 'XML'}
                          <input type="file" className="hidden" accept=".xml" onChange={handleProjectXMLUpload} />
                        </label>
                      </div>
                      <label className="cursor-pointer text-[10px] font-bold bg-brand-navy/5 text-brand-navy px-4 py-2.5 rounded-full hover:bg-brand-navy hover:text-white h-[38px] uppercase tracking-widest transition-all shadow-sm flex items-center">
                        <Upload className="w-3.5 h-3.5 mr-1.5" /> 
                        XLSX
                        <input type="file" className="hidden" accept=".xlsx,.xls,.csv" onChange={handleFileUpload} />
                      </label>
                      <button 
                        type="button" 
                        onClick={() => appendTask({ id: `T${taskFields.length + 1}`, name: "", start: new Date().toISOString().split('T')[0], end: new Date().toISOString().split('T')[0], progress: 0, status: "on_track" })}
                        className="text-[10px] font-bold bg-brand-cyan text-white px-4 py-2.5 rounded-full hover:opacity-90 uppercase tracking-widest transition-all shadow-sm shadow-brand-cyan/20 flex items-center"
                      >
                        <Plus className="w-3.5 h-3.5 mr-1.5" /> Nova Atividade
                      </button>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    {taskFields.length > 0 && (
                      <div className="grid grid-cols-12 gap-3 px-4 py-2 text-[8px] font-bold text-brand-navy/30 uppercase tracking-widest border-b border-brand-navy/5">
                        <div className="col-span-12 md:col-span-5 text-left">Tarefa / Atividade</div>
                        <div className="col-span-1 text-center hidden md:block">Resp</div>
                        <div className="col-span-2 text-center hidden md:block">Início</div>
                        <div className="col-span-2 text-center hidden md:block">Fim</div>
                        <div className="col-span-1 text-center hidden md:block">Prog %</div>
                        <div className="col-span-1 text-right">Ação</div>
                      </div>
                    )}
                    {taskFields.map((field, index) => (
                      <div key={field.id} className="grid grid-cols-12 gap-3 p-3 items-center bg-brand-neutral/30 hover:bg-white hover:shadow-xl hover:shadow-brand-navy/5 rounded-2xl border border-transparent hover:border-brand-navy/5 transition-all group">
                        <div className="col-span-12 md:col-span-5 flex items-center gap-3">
                          <input type="checkbox" {...register(`tasks.${index}.isMilestone` as any)} className="w-4 h-4 rounded border-brand-navy/10 text-brand-cyan focus:ring-brand-cyan" title="Marco / Milestone" />
                          <input {...register(`tasks.${index}.name` as any)} placeholder="Nome da tarefa..." className={`w-full text-xs font-medium bg-transparent border-none outline-none focus:ring-0 text-brand-navy ${watch(`tasks.${index}.isMilestone` as any) ? 'font-bold' : ''}`} />
                        </div>
                        <div className="col-span-1 hidden md:block">
                          <input {...register(`tasks.${index}.responsible` as any)} placeholder="JN" className="w-full text-[10px] bg-white border border-brand-navy/5 rounded-lg py-1.5 text-center font-bold uppercase text-brand-navy" maxLength={2} />
                        </div>
                        <div className="col-span-2 hidden md:block">
                          <input type="date" {...register(`tasks.${index}.start` as any)} className="w-full text-[10px] bg-transparent border-none outline-none focus:ring-0 text-brand-navy/60 font-medium" />
                        </div>
                        <div className="col-span-2 hidden md:block">
                          <input type="date" {...register(`tasks.${index}.end` as any)} className="w-full text-[10px] bg-transparent border-none outline-none focus:ring-0 text-brand-navy/60 font-medium" />
                        </div>
                        <div className="col-span-1 hidden md:block">
                          <input type="number" {...register(`tasks.${index}.progress` as any, { valueAsNumber: true })} className="w-full text-[10px] font-mono font-bold text-center bg-transparent border-none outline-none focus:ring-0 text-brand-navy" />
                        </div>
                        <div className="col-span-12 md:col-span-1 flex items-center justify-end gap-2">
                          <select {...register(`tasks.${index}.status` as any)} className={`text-[9px] font-bold uppercase rounded-full px-3 py-1 appearance-none outline-none transition-all ${
                            watch(`tasks.${index}.status` as any) === 'delayed' ? 'bg-brand-red/10 text-brand-red' : 
                            watch(`tasks.${index}.status` as any) === 'completed' ? 'bg-brand-green/10 text-brand-green' : 
                            'bg-brand-navy/5 text-brand-navy/40'
                          }`}>
                            <option value="on_track">OK</option>
                            <option value="delayed">AT</option>
                            <option value="completed">FZ</option>
                          </select>
                          <button type="button" onClick={() => removeTask(index)} className="text-brand-navy/20 hover:text-brand-red transition-colors pt-0.5">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}
          </div>
        </form>
        </div>

        {/* Live Preview Sidebar */}
        <AnimatePresence>
          {showPreview && (
            <motion.div 
              initial={{ opacity: 0, x: 20, width: 0 }}
              animate={{ opacity: 1, x: 0, width: 400 }}
              exit={{ opacity: 0, x: 20, width: 0 }}
              className="hidden lg:block shrink-0"
            >
              <GanttPreview data={formData as StatusReportPayload} />
            </motion.div>
          )}
        </AnimatePresence>
        
        <AnimatePresence>
          {showHistory && (
            <>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowHistory(false)}
                className="fixed inset-0 bg-brand-navy/40 backdrop-blur-sm z-40"
              />
              <HistoryPanel 
                documentType="status_report" 
                onLoad={handleLoadHistory} 
                onClose={() => setShowHistory(false)} 
              />
            </>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
