'use client';

import React from 'react';
import { MoreHorizontal, ExternalLink, Calendar, User } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  managerName: string;
  status: string;
  progress: number;
  startDate: string;
}

interface ProjectListProps {
  projects: Project[];
  onSelect: (project: Project) => void;
}

const statusColors: Record<string, string> = {
  'PLANEJAMENTO': 'bg-blue-500/10 text-blue-500 border-blue-500/20',
  'EM_ANDAMENTO': 'bg-amber-500/10 text-amber-500 border-amber-500/20',
  'CONCLUIDO': 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  'SUSPENSO': 'bg-rose-500/10 text-rose-500 border-rose-500/20',
};

export default function ProjectList({ projects, onSelect }: ProjectListProps) {
  return (
    <div className="bg-slate-900/50 rounded-xl border border-slate-800 overflow-hidden">
      <div className="p-4 border-b border-slate-800 flex justify-between items-center">
        <h3 className="text-white font-semibold">Projetos Ativos</h3>
        <button className="text-xs text-blue-400 hover:text-blue-300 transition-colors">Ver todos</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="text-slate-500 text-xs border-b border-slate-800/50">
              <th className="px-6 py-4 font-medium uppercase tracking-wider">Projeto</th>
              <th className="px-6 py-4 font-medium uppercase tracking-wider">Gerente</th>
              <th className="px-6 py-4 font-medium uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 font-medium uppercase tracking-wider">Progresso</th>
              <th className="px-6 py-4 font-medium uppercase tracking-wider"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {projects.map((project) => (
              <tr 
                key={project.id} 
                className="hover:bg-slate-800/30 transition-colors cursor-pointer group"
                onClick={() => onSelect(project)}
              >
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-white group-hover:text-blue-400 transition-colors">{project.title}</span>
                    <div className="flex items-center gap-1 mt-1 text-[10px] text-slate-500">
                      <Calendar className="w-3 h-3" />
                      <span>{new Date(project.startDate).toLocaleDateString('pt-BR')}</span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center">
                      <User className="w-3 h-3 text-slate-400" />
                    </div>
                    <span className="text-sm text-slate-300">{project.managerName}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-[10px] font-bold border ${statusColors[project.status] || 'bg-slate-500/10 text-slate-500 border-slate-500/20'}`}>
                    {project.status.replace('_', ' ')}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="w-32">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[10px] text-slate-400">{project.progress}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-blue-500 rounded-full" 
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="p-1 text-slate-500 hover:text-white transition-colors">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
