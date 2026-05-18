import { format } from "date-fns";
import * as z from 'zod';

export interface ParsedProjectTask {
  id: string;
  name: string;
  start: string;
  end: string;
  progress: number;
  status: 'on_track' | 'delayed' | 'completed';
  isMilestone: boolean;
}

export function parseProjectXML(xmlString: string): ParsedProjectTask[] {
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(xmlString, "text/xml");
  
  const tasks: ParsedProjectTask[] = [];
  const taskElements = xmlDoc.getElementsByTagName("Task");
  
  for (let i = 0; i < taskElements.length; i++) {
    const el = taskElements[i];
    
    // Skip summary tasks (usually have OutlineNumber but can be filtered by child count or specific flags)
    const isSummary = el.getElementsByTagName("Summary")[0]?.textContent === "1";
    if (isSummary) continue;
    
    const id = el.getElementsByTagName("ID")[0]?.textContent || Math.random().toString(36).substr(2, 9);
    const name = el.getElementsByTagName("Name")[0]?.textContent || "Unnamed Task";
    const startRaw = el.getElementsByTagName("Start")[0]?.textContent;
    const finishRaw = el.getElementsByTagName("Finish")[0]?.textContent;
    
    let startStr = new Date().toISOString();
    let finishStr = new Date().toISOString();

    try {
      if (startRaw) {
        const d = new Date(startRaw);
        if (!isNaN(d.getTime())) startStr = d.toISOString();
      }
      if (finishRaw) {
        const d = new Date(finishRaw);
        if (!isNaN(d.getTime())) finishStr = d.toISOString();
      }
    } catch (e) {
      console.warn("Invalid date in XML", e);
    }

    const percentComplete = parseInt(el.getElementsByTagName("PercentComplete")[0]?.textContent || "0", 10);
    const isMilestone = el.getElementsByTagName("Milestone")[0]?.textContent === "1";
    
    tasks.push({
      id,
      name,
      start: format(new Date(startStr), "yyyy-MM-dd"),
      end: format(new Date(finishStr), "yyyy-MM-dd"),
      progress: percentComplete,
      status: percentComplete === 100 ? 'completed' : 'on_track',
      isMilestone
    });
  }
  
  // Return top 15 tasks for the report to avoid overcrowding
  return tasks.sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime()).slice(0, 15);
}
