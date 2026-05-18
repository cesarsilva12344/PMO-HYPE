'use client';

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Sidebar from '../components/Sidebar';
import HAIAssistant from '../components/HAIAssistant';
import { usePathname } from 'next/navigation';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/login';

  return (
    <html lang="pt-BR">
      <head>
        <link rel="icon" href="/assets/images/logo.png" type="image/png" />
        <title>PMO Hub AI - Neohype</title>
      </head>
      <body className={`${inter.className} bg-slate-950 flex`}>
        {!isLoginPage && <Sidebar />}
        <div className="flex-1 overflow-auto relative">
          {children}
        </div>
        {!isLoginPage && <HAIAssistant />}
      </body>
    </html>
  );
}
