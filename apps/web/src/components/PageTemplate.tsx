'use client';

import { useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useRouter } from 'next/navigation';

interface PageTemplateProps {
  title: string;
  children?: React.ReactNode;
}

export default function PageTemplate({ title, children }: PageTemplateProps) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">{title}</h1>
        <p className="text-slate-400">Gerenciamento e monitoramento do PMO HUB AI.</p>
      </header>

      <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-12 flex flex-col items-center justify-center text-center min-h-[400px]">
        {children || (
          <>
            <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mb-6">
              <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
            <h2 className="text-xl font-semibold text-white mb-2">Módulo em Desenvolvimento</h2>
            <p className="text-slate-400 max-w-md">
              Estamos preparando uma experiência incrível para esta seção. Em breve você terá acesso a todas as funcionalidades de {title.toLowerCase()}.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
