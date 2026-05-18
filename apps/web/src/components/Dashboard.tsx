'use client';

import React, { useState, useEffect } from 'react';
import SCurveChart from './SCurveChart';
import ProjectList from './ProjectList';
import AuditPanel from './AuditPanel';
import CreateProjectModal from './CreateProjectModal';
import OperationalTimeline from './OperationalTimeline';
import api from '../lib/api';
import { useAuth } from '../hooks/useAuth';
import { 
  TrendingUp, 
  CheckCircle, 
  Clock, 
  AlertTriangle,
  Search,
  Plus
} from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [sCurveData, setSCurveData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (user) {
      fetchProjects();
    }
  }, [user]);

  const fetchProjects = async () => {
    try {
      const isManager = !user.roles?.includes('admin');
      const url = isManager ? `/projects?managerId=${user.id}` : '/projects';
      const response = await api.get(url);
      setProjects(response.data);
      if (response.data.length > 0 && !selectedProject) {
        setSelectedProject(response.data[0]);
      }
    } catch (error) {
      console.error('Erro ao buscar projetos:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selectedProject) {
      fetchSCurve(selectedProject.id);
    }
  }, [selectedProject]);

  const fetchSCurve = async (projectId: string) => {
    try {
      const response = await api.get(`/projects/${projectId}/scurve`);
      setSCurveData(response.data);
    } catch (error) {
      console.error('Erro ao buscar curva S:', error);
    }
  };

  const stats = [
    { label: 'Projetos Ativos', value: projects.length, icon: TrendingUp, color: 'text-blue-500' },
    { label: 'Concluídos', value: projects.filter(p => p.status === 'CONCLUIDO').length, icon: CheckCircle, color: 'text-emerald-500' },
    { label: 'Em Atraso', value: 0, icon: AlertTriangle, color: 'text-rose-500' },
    { label: 'Aguardando Auditoria', value: projects.length > 0 ? 1 : 0, icon: Clock, color: 'text-amber-500' },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full text-slate-400">
        Carregando dashboard...
      </div>
    );
  }

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Dashboard de Governança</h1>
          <p className="text-slate-400">Visão geral do portfólio e conformidade operacional.</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder="Buscar projetos..." 
              className="bg-slate-900 border border-slate-800 rounded-lg pl-10 pr-4 py-2 text-sm text-slate-300 focus:outline-none focus:border-blue-500 transition-colors w-64"
            />
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            <Plus className="w-4 h-4" />
            Novo Projeto
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 flex items-start justify-between group hover:border-slate-700 transition-all">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">{stat.label}</p>
              <h3 className="text-2xl font-bold text-white">{stat.value}</h3>
            </div>
            <div className={`p-3 rounded-xl bg-slate-800 group-hover:bg-slate-700 transition-colors`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-8">
          {/* Timeline Section */}
          {selectedProject && (
            <OperationalTimeline projectId={selectedProject.id} />
          )}

          {/* Curva S Section */}
          <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-white">Monitoramento de Execução (Curva S)</h2>
              <div className="flex gap-2">
                <button className="px-3 py-1 bg-slate-800 text-xs font-medium text-slate-400 rounded-md hover:text-white transition-colors">Semanal</button>
                <button className="px-3 py-1 bg-blue-600/10 text-xs font-medium text-blue-400 rounded-md border border-blue-500/20">Mensal</button>
              </div>
            </div>
            {selectedProject ? (
              <SCurveChart 
                data={sCurveData} 
                title={selectedProject.title} 
              />
            ) : (
              <div className="h-[300px] flex items-center justify-center text-slate-500 border border-dashed border-slate-800 rounded-xl">
                Selecione um projeto para ver a curva S
              </div>
            )}
          </div>

          <ProjectList projects={projects} onSelect={setSelectedProject} />
        </div>

        {/* Sidebar / Feed */}
        <div className="space-y-6">
          {selectedProject && (
            <AuditPanel 
              projectId={selectedProject.id} 
              projectStatus={selectedProject.status} 
              onAuditComplete={fetchProjects}
            />
          )}

          <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 h-fit">
            <h3 className="text-lg font-bold text-white mb-6">Atividades Recentes</h3>
            <div className="space-y-6">
              {projects.length > 0 && projects[0].history?.slice(0, 5).map((evt, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="relative">
                    <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center z-10 relative">
                      <Clock className="w-4 h-4 text-blue-400" />
                    </div>
                    {idx < 4 && <div className="absolute top-8 left-1/2 -translate-x-1/2 w-0.5 h-full bg-slate-800"></div>}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{evt.action}</p>
                    <p className="text-xs text-slate-500 mt-1">{new Date(evt.timestamp).toLocaleString('pt-BR')}</p>
                    {evt.value && <p className="text-xs text-blue-400 mt-1">Novo progresso: {evt.value}%</p>}
                  </div>
                </div>
              ))}
              {(!projects.length || !projects[0].history?.length) && (
                <p className="text-sm text-slate-500 text-center py-8">Nenhuma atividade registrada.</p>
              )}
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-2xl text-white shadow-lg shadow-blue-500/20 overflow-hidden relative">
            <div className="relative z-10">
              <h3 className="font-bold text-lg mb-2">Visão do Power Automate</h3>
              <p className="text-sm text-blue-100 mb-4 opacity-90">
                Detectamos que o projeto "{selectedProject?.title || '...'}" tem documentos pendentes no SharePoint.
              </p>
              <button className="w-full bg-white text-blue-600 font-bold py-2 rounded-lg text-sm hover:bg-blue-50 transition-colors">
                Resolver Agora
              </button>
            </div>
            <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
          </div>
        </div>
      </div>

      <CreateProjectModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={fetchProjects}
      />
    </div>
  );
}
