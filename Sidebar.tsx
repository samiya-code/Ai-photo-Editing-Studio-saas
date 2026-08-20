import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { AIToolCategory } from '../../types';
import { downloadProjectZip } from '../../lib/exportZip';
import {
  Sparkles,
  LayoutDashboard,
  ScanFace,
  Wand2,
  Shirt,
  Scissors,
  SunMedium,
  FolderKanban,
  LayoutTemplate,
  CreditCard,
  Coins,
  LogOut,
  ChevronRight,
  Home,
  User as UserIcon,
  DownloadCloud,
} from 'lucide-react';

interface SidebarProps {
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpenMobile, onCloseMobile }) => {
  const {
    user,
    currentView,
    setCurrentView,
    activeCategory,
    setActiveCategory,
    signOut,
    openAuthModal,
  } = useAuth();
  const [downloading, setDownloading] = useState(false);

  const handleExportZip = async () => {
    try {
      setDownloading(true);
      await downloadProjectZip();
    } finally {
      setTimeout(() => setDownloading(false), 1000);
    }
  };

  const handleNavClick = (view: 'dashboard' | 'projects' | 'templates' | 'billing') => {
    setCurrentView(view);
    if (view === 'dashboard') {
      setActiveCategory('all');
    }
    if (onCloseMobile) onCloseMobile();
  };

  const handleCategoryClick = (category: AIToolCategory) => {
    setCurrentView('dashboard');
    setActiveCategory(category);
    if (onCloseMobile) onCloseMobile();
  };

  const aiToolCategories: { id: AIToolCategory; label: string; icon: React.ReactNode }[] = [
    {
      id: 'skin-face',
      label: 'AI Skin & Face Analysis',
      icon: <ScanFace className="h-4 w-4 text-pink-400" />,
    },
    {
      id: 'beauty',
      label: 'Beauty',
      icon: <Wand2 className="h-4 w-4 text-rose-400" />,
    },
    {
      id: 'fashion',
      label: 'Fashion',
      icon: <Shirt className="h-4 w-4 text-fuchsia-400" />,
    },
    {
      id: 'hair-beard',
      label: 'Hair and Beard',
      icon: <Scissors className="h-4 w-4 text-amber-400" />,
    },
    {
      id: 'extras',
      label: 'AI Extras',
      icon: <SunMedium className="h-4 w-4 text-emerald-400" />,
    },
  ];

  return (
    <aside
      id="dashboard-sidebar"
      className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-white/10 bg-slate-950/95 backdrop-blur-2xl transition-transform duration-300 md:static md:translate-x-0 ${
        isOpenMobile ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      {/* Header: Logo & App Name */}
      <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
        <div
          id="sidebar-logo"
          className="flex cursor-pointer items-center gap-3"
          onClick={() => handleNavClick('dashboard')}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-pink-600 via-rose-500 to-fuchsia-400 text-white shadow-lg shadow-pink-500/25">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tight text-white">
              Lumina<span className="text-pink-400 font-normal ml-1">Studio</span>
            </span>
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-medium -mt-1">
              AI Photo Platform
            </span>
          </div>
        </div>

        {/* Back to landing quick home button */}
        <button
          onClick={() => setCurrentView('landing')}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-white/5 hover:text-white"
          title="Back to Landing Page"
        >
          <Home className="h-4 w-4" />
        </button>
      </div>

      {/* Navigation Scrollable Body */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
        {/* Main Section */}
        <div>
          <div className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Navigation
          </div>
          <button
            id="nav-opt-dashboard"
            onClick={() => handleNavClick('dashboard')}
            className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
              currentView === 'dashboard' && activeCategory === 'all'
                ? 'bg-pink-600 text-white shadow-md shadow-pink-500/20'
                : 'text-slate-300 hover:bg-white/5 hover:text-white'
            }`}
          >
            <LayoutDashboard className="h-4 w-4 text-pink-400" />
            <span>Dashboard</span>
          </button>
        </div>

        {/* AI Tools Section */}
        <div>
          <div className="mb-2 flex items-center justify-between px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            <span>AI Tools</span>
            <span className="rounded-md bg-pink-500/10 px-1.5 py-0.5 text-[9px] text-pink-300">
              5 Categories
            </span>
          </div>
          <div className="space-y-1">
            {aiToolCategories.map((cat) => {
              const isActive = currentView === 'dashboard' && activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  id={`nav-cat-${cat.id}`}
                  onClick={() => handleCategoryClick(cat.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-pink-600/90 text-white shadow-md font-semibold'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {cat.icon}
                    <span>{cat.label}</span>
                  </div>
                  {isActive && <ChevronRight className="h-3.5 w-3.5 text-white" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Workspace Management */}
        <div>
          <div className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Studio Library
          </div>
          <div className="space-y-1">
            <button
              id="nav-opt-projects"
              onClick={() => handleNavClick('projects')}
              className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                currentView === 'projects'
                  ? 'bg-pink-600 text-white shadow-md shadow-pink-500/20'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <FolderKanban className="h-4 w-4 text-pink-400" />
              <span>My Projects</span>
            </button>

            <button
              id="nav-opt-templates"
              onClick={() => handleNavClick('templates')}
              className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                currentView === 'templates'
                  ? 'bg-pink-600 text-white shadow-md shadow-pink-500/20'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <LayoutTemplate className="h-4 w-4 text-rose-400" />
              <span>Templates</span>
            </button>

            <button
              id="nav-opt-billings"
              onClick={() => handleNavClick('billing')}
              className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                currentView === 'billing'
                  ? 'bg-pink-600 text-white shadow-md shadow-pink-500/20'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <CreditCard className="h-4 w-4 text-emerald-400" />
              <span>Billings & Credits</span>
            </button>
          </div>
        </div>

        {/* Export for GitHub Button in sidebar */}
        <div className="pt-2">
          <button
            id="btn-sidebar-export-zip"
            onClick={handleExportZip}
            disabled={downloading}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-pink-500/30 bg-pink-500/10 py-2.5 text-xs font-semibold text-pink-300 hover:bg-pink-500/20 transition active:scale-95"
          >
            <DownloadCloud className="h-4 w-4 text-pink-400" />
            <span>{downloading ? 'Creating ZIP...' : 'Export Code for GitHub'}</span>
          </button>
        </div>
      </div>

      {/* Bottom of Sidebar: Credits & Profile */}
      <div className="border-t border-white/10 bg-slate-950 p-4 space-y-3">
        {/* Remaining Credits Card */}
        <div className="rounded-2xl border border-white/10 bg-slate-900/90 p-3.5 shadow-inner">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-1.5 font-semibold text-amber-300">
              <Coins className="h-4 w-4 text-amber-400" />
              <span>Remaining Credits</span>
            </div>
            <button
              onClick={() => handleNavClick('billing')}
              className="text-[10px] font-bold text-pink-400 hover:underline"
            >
              + Top Up
            </button>
          </div>

          <div className="mt-2.5 flex items-baseline justify-between">
            <span className="text-lg font-black text-white">
              {user ? user.credits : 50}
            </span>
            <span className="text-xs text-slate-400">
              / {user ? user.max_credits : 50} credits
            </span>
          </div>

          {/* Progress Bar */}
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-400 to-pink-500"
              style={{
                width: `${Math.min(
                  100,
                  ((user ? user.credits : 50) / (user ? user.max_credits : 50)) * 100
                )}%`,
              }}
            />
          </div>
        </div>

        {/* User Profile Card */}
        {user ? (
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/60 p-2.5">
            <div className="flex items-center gap-3 overflow-hidden">
              <img
                src={
                  user.avatar_url ||
                  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80'
                }
                alt={user.name}
                className="h-9 w-9 rounded-xl object-cover ring-1 ring-pink-500/40 shrink-0"
              />
              <div className="overflow-hidden">
                <div className="truncate text-xs font-bold text-white">{user.name}</div>
                <div className="truncate text-[10px] text-pink-300 font-medium">
                  {user.role || 'Creator Pro'}
                </div>
              </div>
            </div>

            <button
              id="btn-sidebar-signout"
              onClick={signOut}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-red-400 transition"
              title="Sign Out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <button
            onClick={() => openAuthModal('signin')}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-pink-600 py-2.5 text-xs font-semibold text-white shadow-md"
          >
            <UserIcon className="h-4 w-4" />
            <span>Sign In to Studio</span>
          </button>
        )}
      </div>
    </aside>
  );
};
