
import React, { createContext, useState, useContext, useEffect, useCallback, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { Dossier } from '../types';
import { mockDossiers } from '../data/mockData';

// --- AUTH CONTEXT ---
interface AuthContextType {
  isAuthenticated: boolean;
  user: { username: string } | null;
  login: (username: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// --- DOSSIER CONTEXT ---
interface DossierContextType {
  dossiers: Dossier[];
  getDossierById: (id: string) => Dossier | undefined;
  addDossier: (dossier: Omit<Dossier, 'id'>) => void;
  updateDossier: (dossier: Dossier) => void;
  deleteDossier: (id: string) => void;
}

const DossierContext = createContext<DossierContextType | undefined>(undefined);

// --- COMBINED PROVIDER ---
export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Auth State
  const [user, setUser] = useState<{ username: string } | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (username: string) => {
    const userData = { username };
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('token', 'fake-auth-token');
    setUser(userData);
    navigate('/dashboard');
  };

  const logout = useCallback(() => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null);
    navigate('/login');
  }, [navigate]);

  // Dossier State
  const [dossiers, setDossiers] = useState<Dossier[]>(() => {
    const savedDossiers = localStorage.getItem('dossiers');
    return savedDossiers ? JSON.parse(savedDossiers) : mockDossiers;
  });

  useEffect(() => {
    localStorage.setItem('dossiers', JSON.stringify(dossiers));
  }, [dossiers]);

  const getDossierById = (id: string) => dossiers.find(d => d.id === id);

  const addDossier = (dossierData: Omit<Dossier, 'id'>) => {
    const newDossier: Dossier = {
      ...dossierData,
      id: `dossier_${Date.now()}`,
    };
    setDossiers(prev => [newDossier, ...prev]);
  };

  const updateDossier = (updatedDossier: Dossier) => {
    setDossiers(prev => prev.map(d => d.id === updatedDossier.id ? updatedDossier : d));
  };

  const deleteDossier = (id: string) => {
    setDossiers(prev => prev.filter(d => d.id !== id));
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated: !!user, user, login, logout }}>
      <DossierContext.Provider value={{ dossiers, getDossierById, addDossier, updateDossier, deleteDossier }}>
        {children}
      </DossierContext.Provider>
    </AuthContext.Provider>
  );
};

// --- HOOKS ---
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AppProvider');
  }
  return context;
};

export const useDossiers = () => {
  const context = useContext(DossierContext);
  if (context === undefined) {
    throw new Error('useDossiers must be used within an AppProvider');
  }
  return context;
};
