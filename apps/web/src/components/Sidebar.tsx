'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '../hooks/useAuth';
import { 
  LayoutDashboard, 
  FileCheck, 
  Users, 
  MessageSquare, 
  Settings, 
  ShieldCheck,
  Activity,
  FileStack,
  Zap,
  ChevronRight,
  LogOut,
  Calendar
} from 'lucide-react';

const navItems = [
  { icon: LayoutDashboard, label: 'Início', href: '/' },
  { icon: Activity, label: 'Dashboard PMO', href: '/dashboard' },
  { icon: Calendar, label: 'Cronograma', href: '/timeline' },
  { icon: FileCheck, label: 'Controle de Auditoria', href: '/auditoria' },
  { icon: FileStack, label: 'Portfólio de Documentos', href: '/portfolio' },
  { icon: Zap, label: 'Prompts IA', href: '/prompts' },
  { icon: MessageSquare, label: 'Comunicação', href: '/comunicacao' },
  { icon: Settings, label: 'Configurações', href: '/settings' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const getInitials = (name?: string) => {
    if (!name) return 'U';
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  const displayName = user?.name || 'Carregando...';
  const roleName = user?.roles?.includes('admin') ? 'Administrador PMO' : 'Gerente GP';
  const initials = getInitials(user?.name);

  return (
    <aside className="w-72 h-screen bg-[#1e293b] border-r border-slate-700/50 flex flex-col transition-all duration-300">
      {/* Header / Logo */}
      <div className="p-6 flex items-center justify-between border-b border-slate-700/30 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <span className="font-black text-white text-xs">NEO</span>
          </div>
          <span className="font-bold text-xl text-white tracking-tight">PMO HYPE</span>
        </div>
        <button className="p-1 hover:bg-slate-700 rounded-md transition-colors">
          <ChevronRight className="w-5 h-5 text-slate-500 rotate-180" />
        </button>
      </div>

      <div className="px-4 mb-4">
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-4 mb-2">Navegação Principal</p>
        <nav className="space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                  isActive 
                    ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <item.icon className={`w-5 h-5 transition-colors ${
                  isActive ? 'text-blue-400' : 'group-hover:text-blue-400'
                }`} />
                <span className="font-medium text-sm">{item.label}</span>
                {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]" />}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Profile Section */}
      <div className="mt-auto p-4 border-t border-slate-700/30">
        <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-800/40 border border-slate-700/30 group">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-blue-500 flex items-center justify-center font-bold text-white text-sm ring-2 ring-blue-500/20">
              {initials}
            </div>
            <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 border-2 border-[#1e293b] rounded-full" />
          </div>
          <div className="flex-1 overflow-hidden text-left">
            <p className="text-sm font-bold text-white truncate" title={displayName}>{displayName}</p>
            <p className="text-[10px] text-slate-500 font-medium">{roleName}</p>
          </div>
          <button 
            onClick={logout}
            className="p-2 hover:bg-slate-700 rounded-lg text-slate-500 hover:text-white transition-colors"
            title="Sair"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}

