import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  LayoutGrid, 
  List,
  Calendar,
  User as UserIcon,
  Activity
} from 'lucide-react';
import { useProjectStore, Project } from '../store/useProjectStore';
import { useAuthStore } from '../store/useAuthStore';

export const ProjectsPage: React.FC = () => {
  const { user } = useAuthStore();
  const { getProjectsByUser, addProject } = useProjectStore();
  const projects = getProjectsByUser(user?.id || '', (user?.role as any) || 'usuario');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  // Modal State
  const [newProject, setNewProject] = useState({
    name: '',
    client: '',
    progress: 0,
    health: 'green' as const,
    startDate: '',
    endDate: ''
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    addProject({
      ...newProject,
      managerId: user?.id || '1',
      managerName: user?.name || 'Anonymous',
      status: 'active'
    }, user?.name || 'Anonymous');
    setIsModalOpen(false);
    setNewProject({ name: '', client: '', progress: 0, health: 'green', startDate: '', endDate: '' });
  };

  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.client.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Meus Projetos</h1>
          <p className="text-text-secondary mt-1">Gerencie seu portfólio de execuções e acompanhe o progresso em tempo real.</p>
        </div>
        <div className="flex gap-3">
          <div className="flex bg-white/5 border border-white/5 rounded-lg p-1">
            <button 
              onClick={() => setView('grid')}
              className={`p-1.5 rounded ${view === 'grid' ? 'bg-accent-blue text-white shadow-lg' : 'text-text-muted hover:text-text-primary'}`}
            >
              <LayoutGrid size={18} />
            </button>
            <button 
              onClick={() => setView('list')}
              className={`p-1.5 rounded ${view === 'list' ? 'bg-accent-blue text-white shadow-lg' : 'text-text-muted hover:text-text-primary'}`}
            >
              <List size={18} />
            </button>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-accent-blue text-white rounded-lg text-sm font-bold hover:bg-accent-blue/90 transition-all shadow-lg shadow-accent-blue/20"
          >
            <Plus size={18} />
            Novo Projeto
          </button>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1 group">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-accent-blue transition-colors" />
          <input 
            type="text" 
            placeholder="Buscar por nome ou cliente..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-white/5 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-accent-blue/50 focus:bg-white/10 transition-all"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/5 rounded-xl text-sm font-medium hover:bg-white/10 transition-all">
          <Filter size={18} />
          Filtros Avançados
        </button>
      </div>

      {/* Projects Display */}
      {view === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <motion.div 
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card p-6 flex flex-col gap-6 group hover:border-accent-blue/40"
            >
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <h3 className="font-bold text-lg text-text-primary group-hover:text-accent-blue transition-colors">{project.name}</h3>
                  <p className="text-xs text-text-muted font-medium uppercase tracking-wider">{project.client}</p>
                </div>
                <div className={`w-3 h-3 rounded-full bg-status-${project.health} neon-glow`}></div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-text-muted">
                  <span>Progresso</span>
                  <span className="text-text-primary">{project.progress}%</span>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${project.progress}%` }}
                    className={`h-full rounded-full bg-gradient-to-r ${project.health === 'red' ? 'from-status-error to-red-400' : 'from-accent-blue to-accent-cyan'}`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
                <div className="flex items-center gap-2 text-xs text-text-secondary">
                  <Calendar size={14} className="text-text-muted" />
                  {new Date(project.endDate).toLocaleDateString()}
                </div>
                <div className="flex items-center gap-2 text-xs text-text-secondary">
                  <UserIcon size={14} className="text-text-muted" />
                  {project.managerName}
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 py-2 bg-white/5 border border-white/5 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-accent-blue hover:text-white transition-all">
                  Ver Dashboard
                </button>
                <button 
                  onClick={() => { setSelectedProject(project); setIsHistoryOpen(true); }}
                  className="p-2 bg-white/5 border border-white/5 rounded-lg text-text-muted hover:text-text-primary transition-all flex items-center gap-1 text-[10px] uppercase font-bold"
                >
                  <Activity size={14} />
                  Histórico
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="glass-card overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] uppercase tracking-widest text-text-muted border-b border-border/50">
                <th className="px-6 py-4 font-bold">Projeto / Cliente</th>
                <th className="px-6 py-4 font-bold">Progresso</th>
                <th className="px-6 py-4 font-bold">Data Entrega</th>
                <th className="px-6 py-4 font-bold">Gerente</th>
                <th className="px-6 py-4 font-bold">Saúde</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {filteredProjects.map((project) => (
                <tr key={project.id} className="border-b border-border/50 hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4">
                    <p className="font-bold text-text-primary group-hover:text-accent-blue transition-colors">{project.name}</p>
                    <p className="text-[10px] text-text-muted uppercase font-bold tracking-wider">{project.client}</p>
                  </td>
                  <td className="px-6 py-4 w-48">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-accent-blue rounded-full" style={{ width: `${project.progress}%` }}></div>
                      </div>
                      <span className="text-xs font-bold">{project.progress}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-text-secondary text-xs">{new Date(project.endDate).toLocaleDateString()}</td>
                  <td className="px-6 py-4 text-text-secondary text-xs">{project.managerName}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border border-status-${project.health}/20 bg-status-${project.health}/5 text-status-${project.health}`}>
                      {project.health}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-text-muted hover:text-text-primary transition-colors">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Create Project Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="glass-card w-full max-w-lg p-8 z-10 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent-blue to-accent-cyan"></div>
              <h2 className="text-2xl font-bold mb-6">Novo Projeto</h2>
              
              <form onSubmit={handleCreate} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-widest text-text-muted">Nome do Projeto</label>
                  <input 
                    type="text" 
                    required
                    value={newProject.name}
                    onChange={(e) => setNewProject({...newProject, name: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-sm focus:outline-none focus:border-accent-blue/50"
                  />
                </div>
                
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-widest text-text-muted">Cliente</label>
                  <input 
                    type="text" 
                    required
                    value={newProject.client}
                    onChange={(e) => setNewProject({...newProject, client: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-sm focus:outline-none focus:border-accent-blue/50"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-widest text-text-muted">Data Início</label>
                    <input 
                      type="date" 
                      required
                      value={newProject.startDate}
                      onChange={(e) => setNewProject({...newProject, startDate: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-sm focus:outline-none focus:border-accent-blue/50"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-widest text-text-muted">Data Fim</label>
                    <input 
                      type="date" 
                      required
                      value={newProject.endDate}
                      onChange={(e) => setNewProject({...newProject, endDate: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-sm focus:outline-none focus:border-accent-blue/50"
                    />
                  </div>
                </div>

                <div className="pt-6 flex gap-3">
                  <button 
                    type="button" 
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 py-3 bg-white/5 border border-white/10 rounded-xl text-sm font-bold uppercase tracking-widest hover:bg-white/10 transition-all"
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 py-3 bg-accent-blue text-white rounded-xl text-sm font-bold uppercase tracking-widest hover:bg-accent-blue/90 transition-all shadow-lg shadow-accent-blue/20"
                  >
                    Criar Projeto
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
