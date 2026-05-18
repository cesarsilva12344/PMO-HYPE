import React from 'react';
import { AppRoutes } from './routes';
import { Toaster } from 'sonner';

function App() {
  return (
    <>
      <AppRoutes />
      <Toaster 
        position="top-right" 
        expand={false} 
        richColors 
        theme="dark"
        toastOptions={{
          className: 'glass border-white/5 text-text-primary',
        }}
      />
    </>
  );
}

export default App;
