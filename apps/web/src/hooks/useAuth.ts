import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export function useAuth() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const storedUser = localStorage.getItem('pmo_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    // Simulação de login mockado
    if (email === 'admin@empresa.com' && password === 'admin123') {
      const mockUser = {
        id: '1',
        email: 'admin@empresa.com',
        name: 'Administrador PMO',
        roles: ['admin'],
        token: 'mock-jwt-token'
      };
      localStorage.setItem('pmo_user', JSON.stringify(mockUser));
      setUser(mockUser);
      router.push('/');
      return true;
    } else if (email === 'gp@empresa.com' && password === 'gp123') {
      const mockUser = {
        id: '2',
        email: 'gp@empresa.com',
        name: 'João Silva',
        roles: ['gp'],
        token: 'mock-jwt-token-gp'
      };
      localStorage.setItem('pmo_user', JSON.stringify(mockUser));
      setUser(mockUser);
      router.push('/');
      return true;
    }
    throw new Error('Credenciais inválidas');
  };

  const logout = () => {
    localStorage.removeItem('pmo_user');
    setUser(null);
    router.push('/login');
  };

  return { user, loading, login, logout };
}
