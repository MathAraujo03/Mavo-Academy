import React, { createContext, useContext, useState, useEffect } from 'react';

export type Role = 'admin' | 'secretary' | 'media' | 'teacher' | 'student';

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
  phone?: string;
  cpf?: string;
  photo_url?: string;
  polo?: 'I' | 'II';
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<{ success: boolean; message?: string }>;
  register: (userData: Partial<User> & { password?: string }) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
  isLoading: boolean;
  setUser: (user: User | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    console.log('AuthContext: Initializing...');
    const initAuth = () => {
      try {
        const savedUser = localStorage.getItem('mavo_user');
        if (savedUser) {
          const parsed = JSON.parse(savedUser);
          console.log('AuthContext: Found saved user', parsed.email);
          setUser(parsed);
        }
      } catch (e) {
        console.error('AuthContext: Error parsing saved user', e);
        localStorage.removeItem('mavo_user');
      } finally {
        setIsLoading(false);
        console.log('AuthContext: Initialization complete');
      }
    };

    initAuth();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (data.success) {
        setUser(data.user);
        localStorage.setItem('mavo_user', JSON.stringify(data.user));
        return { success: true };
      }
      return { success: false, message: data.message || 'Erro ao entrar' };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, message: 'Erro de conexão' };
    }
  };

  const register = async (userData: Partial<User> & { password?: string }) => {
    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      });
      const data = await response.json();
      if (data.success) {
        setUser(data.user);
        localStorage.setItem('mavo_user', JSON.stringify(data.user));
        return { success: true };
      }
      return { success: false, message: data.message || 'Erro ao cadastrar' };
    } catch (error) {
      console.error('Register error:', error);
      return { success: false, message: 'Erro de conexão' };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('mavo_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isLoading, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
