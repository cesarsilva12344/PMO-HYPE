import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { PremiumLayout } from '../components/layout/PremiumLayout';
import { DashboardPage } from '../pages/DashboardPage';
import { TemplatesPage } from '../pages/TemplatesPage';
import { LoginPage } from '../pages/LoginPage';
import { useAuthStore } from '../store/useAuthStore';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

// Temporary components for pages
const Placeholder = ({ title }: { title: string }) => (
  <div className="space-y-6">
    <div className="flex flex-col gap-2">
      <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
      <p className="text-text-secondary">Explore as métricas e ferramentas operacionais do seu projeto.</p>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[1, 2, 3].map((i) => (
        <div key={i} className="glass-card p-6 h-48 flex flex-col justify-center items-center gap-4 text-center">
          <div className="w-12 h-12 rounded-full bg-accent-blue/10 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-accent-blue animate-pulse"></div>
          </div>
          <p className="text-sm font-medium text-text-primary">Módulo {title} em Desenvolvimento</p>
          <p className="text-xs text-text-muted">A arquitetura Clean está preparando este componente.</p>
        </div>
      ))}
    </div>
  </div>
);

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={<ProtectedRoute><PremiumLayout /></ProtectedRoute>}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="projects" element={<Placeholder title="Projetos" />} />
        <Route path="reports" element={<Placeholder title="Status Reports" />} />
        <Route path="templates" element={<TemplatesPage />} />
        <Route path="audit" element={<Placeholder title="Auditoria Inteligente" />} />
        <Route path="history" element={<Placeholder title="Histórico" />} />
        <Route path="settings" element={<Placeholder title="Configurações" />} />
        <Route path="*" element={<Placeholder title="Página Não Encontrada" />} />
      </Route>
    </Routes>
  );
};
