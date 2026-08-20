import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, ProjectItem, AITool, AIToolCategory } from '../types';
import {
  getStoredCurrentUser,
  insforgeSignIn,
  insforgeSignUp,
  insforgeGoogleSignIn,
  insforgeSignOut,
  deductUserCredits,
  getStoredProjects,
  saveNewProject,
} from '../lib/insforge';

interface AuthContextType {
  user: UserProfile | null;
  isAuthenticated: boolean;
  isAuthModalOpen: boolean;
  authModalMode: 'signin' | 'signup';
  currentView: 'landing' | 'dashboard' | 'projects' | 'templates' | 'billing';
  activeCategory: AIToolCategory | 'all';
  selectedTool: AITool | null;
  projects: ProjectItem[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  openAuthModal: (mode?: 'signin' | 'signup') => void;
  closeAuthModal: () => void;
  setAuthModalMode: (mode: 'signin' | 'signup') => void;
  setCurrentView: (view: 'landing' | 'dashboard' | 'projects' | 'templates' | 'billing') => void;
  setActiveCategory: (cat: AIToolCategory | 'all') => void;
  setSelectedTool: (tool: AITool | null) => void;
  signIn: (email: string, password?: string) => Promise<void>;
  signUp: (name: string, email: string, password?: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => void;
  consumeCredits: (amount: number) => boolean;
  addProject: (proj: ProjectItem) => void;
  enterStudio: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'signin' | 'signup'>('signin');
  const [currentView, setCurrentView] = useState<'landing' | 'dashboard' | 'projects' | 'templates' | 'billing'>('landing');
  const [activeCategory, setActiveCategory] = useState<AIToolCategory | 'all'>('all');
  const [selectedTool, setSelectedTool] = useState<AITool | null>(null);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // Load initial user state if previously logged in
    const stored = getStoredCurrentUser();
    if (stored) {
      setUser(stored);
    }
    setProjects(getStoredProjects());
  }, []);

  const openAuthModal = (mode: 'signin' | 'signup' = 'signin') => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  const enterStudio = () => {
    if (!user) {
      openAuthModal('signin');
    } else {
      setCurrentView('dashboard');
    }
  };

  const signIn = async (email: string, password?: string) => {
    const loggedUser = await insforgeSignIn(email, password);
    setUser(loggedUser);
    setIsAuthModalOpen(false);
    setCurrentView('dashboard');
  };

  const signUp = async (name: string, email: string, password?: string) => {
    const newUser = await insforgeSignUp(name, email, password);
    setUser(newUser);
    setIsAuthModalOpen(false);
    setCurrentView('dashboard');
  };

  const signInWithGoogle = async () => {
    const googleUser = await insforgeGoogleSignIn();
    setUser(googleUser);
    setIsAuthModalOpen(false);
    setCurrentView('dashboard');
  };

  const signOut = () => {
    insforgeSignOut();
    setUser(null);
    setCurrentView('landing');
  };

  const consumeCredits = (amount: number): boolean => {
    if (!user || user.credits < amount) {
      return false;
    }
    const updated = deductUserCredits(amount);
    if (updated) {
      setUser(updated);
      return true;
    }
    return false;
  };

  const addProject = (proj: ProjectItem) => {
    const updated = saveNewProject(proj);
    setProjects(updated);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isAuthModalOpen,
        authModalMode,
        currentView,
        activeCategory,
        selectedTool,
        projects,
        searchQuery,
        setSearchQuery,
        openAuthModal,
        closeAuthModal,
        setAuthModalMode,
        setCurrentView,
        setActiveCategory,
        setSelectedTool,
        signIn,
        signUp,
        signInWithGoogle,
        signOut,
        consumeCredits,
        addProject,
        enterStudio,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
