import React from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Briefcase, 
  FileText, 
  ShieldCheck, 
  History, 
  Settings,
  LogOut,
  ChevronRight,
  Search,
  Bell,
  User
} from 'lucide-react';
import { NavLink, Outlet } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';

const SidebarItem = ({ to, icon: Icon, label }: { to: string, icon: any, label: string }) => (
  <NavLink
    to={to}
    className={({ isActive }) => `
      flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group
      ${isActive 
        ? 'bg-accent-blue/10 text-accent-blue border border-accent-blue/20 shadow-[0_0_15px_rgba(59,130,246,0.1)]' 
        : 'text-text-secondary hover:bg-white/5 hover:text-text-primary'
      }
    `}
  >
    <Icon size={20} className="shrink-0" />
    <span className="font-medium text-sm">{label}</span>
    <ChevronRight size={14} className="ml-auto opacity-0 group-hover:opacity-40 transition-opacity" />
  </NavLink>
);

export const PremiumLayout: React.FC = () => {
  const { user } = useAuthStore();

  return (
    <div className="flex h-screen bg-background overflow-hidden font-sans selection:bg-accent-blue/30">
      {/* Sidebar */}
      <motion.aside 
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="w-64 border-r border-border/50 bg-surface/30 backdrop-blur-md flex flex-col p-4"
      >
        <div className="flex items-center gap-3 px-2 mb-8 mt-2">
          <div className="w-8 h-8 bg-gradient-to-br from-accent-blue to-accent-purple rounded-lg flex items-center justify-center shadow-lg shadow-accent-blue/20">
            <span className="text-white font-bold text-lg">H</span>
          </div>
          <span className="font-bold text-xl tracking-tight premium-gradient-text">PMO Hub AI</span>
        </div>

        <nav className="flex-1 space-y-1">
          <div className="px-2 mb-2">
            <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Geral</span>
          </div>
          <SidebarItem to="/dashboard" icon={LayoutDashboard} label="Dashboard" />
          <SidebarItem to="/projects" icon={Briefcase} label="Projetos" />
          
          <div className="px-2 mb-2 mt-6">
            <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Documentação</span>
          </div>
          <SidebarItem to="/reports" icon={FileText} label="Status Reports" />
          <SidebarItem to="/templates" icon={Layers} label="Hall de Documentos" />
          <SidebarItem to="/audit" icon={ShieldCheck} label="Auditoria" />
          <SidebarItem to="/history" icon={History} label="Histórico" />

          <div className="px-2 mb-2 mt-6">
            <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Sistema</span>
          </div>
          <SidebarItem to="/settings" icon={Settings} label="Configurações" />
        </nav>

        {/* User Profile */}
        <div className="mt-auto pt-4 border-t border-border/50">
          <div className="flex items-center gap-3 px-2 py-3 rounded-xl bg-white/5 border border-white/5">
            <div className="w-8 h-8 rounded-full overflow-hidden border border-accent-blue/20">
              <img src={user?.avatar} alt={user?.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-text-primary truncate">{user?.name}</p>
              <p className="text-[10px] text-text-muted capitalize">{user?.role}</p>
            </div>
            <button className="text-text-muted hover:text-status-error transition-colors">
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-border/50 bg-surface/20 backdrop-blur-md flex items-center justify-between px-8 z-10">
          <div className="flex items-center gap-4 flex-1 max-w-xl">
            <div className="relative w-full group">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-accent-blue transition-colors" />
              <input 
                type="text" 
                placeholder="Buscar projetos, documentos..."
                className="w-full bg-white/5 border border-white/5 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-accent-blue/50 focus:bg-white/10 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-text-muted hover:text-text-primary hover:bg-white/5 rounded-lg transition-all relative">
              <Bell size={18} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-accent-blue rounded-full border-2 border-background"></span>
            </button>
            <div className="w-px h-6 bg-border/50 mx-2"></div>
            <div className="flex items-center gap-2">
              <div className="text-right">
                <p className="text-[10px] text-text-muted font-medium">Enterprise Hub</p>
                <p className="text-xs font-bold text-accent-cyan">v5.2.0</p>
              </div>
            </div>
          </div>
        </header>

        {/* Viewport */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar relative">
          {/* Subtle Background Glows */}
          <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent-blue/5 blur-[120px] pointer-events-none rounded-full"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[30%] h-[30%] bg-accent-purple/5 blur-[100px] pointer-events-none rounded-full"></div>
          
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <Outlet />
          </motion.div>
        </div>
      </main>
    </div>
  );
};
