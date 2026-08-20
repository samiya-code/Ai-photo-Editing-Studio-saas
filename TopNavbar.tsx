import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { downloadProjectZip } from '../../lib/exportZip';
import {
  Search,
  PlusCircle,
  Bell,
  Menu,
  Coins,
  ChevronDown,
  User as UserIcon,
  LogOut,
  Sparkles,
  CreditCard,
  FolderKanban,
  Home,
  DownloadCloud,
} from 'lucide-react';

interface TopNavbarProps {
  onOpenMobileSidebar: () => void;
}

export const TopNavbar: React.FC<TopNavbarProps> = ({ onOpenMobileSidebar }) => {
  const { user, signOut, setCurrentView, searchQuery, setSearchQuery, setSelectedTool } = useAuth();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [downloadingZip, setDownloadingZip] = useState(false);

  const handleNewProject = () => {
    // Open the default beauty/skin tool workspace to upload
    setSelectedTool(null);
    setCurrentView('dashboard');
  };

  const handleExportZip = async () => {
    try {
      setDownloadingZip(true);
      await downloadProjectZip();
    } catch (e) {
      console.error(e);
    } finally {
      setTimeout(() => setDownloadingZip(false), 1000);
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-20 w-full items-center justify-between border-b border-white/10 bg-slate-950/80 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
      {/* Left: Mobile Menu & Search */}
      <div className="flex flex-1 items-center gap-4">
        <button
          onClick={onOpenMobileSidebar}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 md:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Global Search Bar */}
        <div className="relative w-full max-w-md hidden sm:block">
          <Search className="absolute top-3 left-3.5 h-4 w-4 text-slate-500" />
          <input
            id="dashboard-search-input"
            type="text"
            placeholder="Search AI tools (Skin analysis, Beauty, Fashion, Beard...)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-slate-900/60 py-2.5 pr-4 pl-10 text-xs text-white placeholder-slate-500 outline-none transition focus:border-pink-500 focus:bg-slate-900 focus:ring-1 focus:ring-pink-500"
          />
        </div>
      </div>

      {/* Right: Actions, Credits & Profile Dropdown */}
      <div className="flex items-center gap-3 sm:gap-4">
        {/* Export ZIP Button */}
        <button
          id="btn-top-export-zip"
          onClick={handleExportZip}
          disabled={downloadingZip}
          className="hidden sm:flex items-center gap-1.5 rounded-xl border border-pink-500/30 bg-pink-500/10 px-3 py-2 text-xs font-semibold text-pink-300 hover:bg-pink-500/20 transition active:scale-95"
          title="Export complete codebase ZIP for GitHub"
        >
          <DownloadCloud className="h-3.5 w-3.5 text-pink-400" />
          <span>{downloadingZip ? 'Packaging...' : 'Export ZIP'}</span>
        </button>

        {/* Quick New Project Button */}
        <button
          id="btn-top-new-project"
          onClick={handleNewProject}
          className="hidden md:flex items-center gap-2 rounded-xl bg-gradient-to-r from-pink-600 to-rose-500 px-3.5 py-2 text-xs font-semibold text-white shadow-md shadow-pink-500/20 transition hover:from-pink-500 hover:to-rose-400 active:scale-[0.98]"
        >
          <PlusCircle className="h-4 w-4" />
          <span>New Studio Project</span>
        </button>

        {/* Credits Counter Pill */}
        <div
          onClick={() => setCurrentView('billing')}
          className="flex cursor-pointer items-center gap-1.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:bg-amber-500/20"
        >
          <Coins className="h-3.5 w-3.5 text-amber-400" />
          <span>{user ? user.credits : 50}</span>
          <span className="hidden sm:inline text-amber-400/70 font-normal">Credits</span>
        </div>

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-slate-900/80 text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-pink-500 animate-pulse" />
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-white/10 bg-slate-900 p-4 shadow-2xl backdrop-blur-xl z-50 animate-in fade-in zoom-in-95">
              <div className="flex items-center justify-between border-b border-white/5 pb-2 text-xs font-bold text-white">
                <span>Studio Activity</span>
                <span className="text-[10px] text-pink-400">InsForge Live</span>
              </div>
              <div className="mt-3 space-y-2 text-xs">
                <div className="rounded-xl bg-white/5 p-2.5 text-slate-300">
                  <div className="font-semibold text-white">50 Free Credits Active</div>
                  <div className="text-[11px] text-slate-400">Welcome to Lumina AI Studio Saas platform!</div>
                </div>
                <div className="rounded-xl bg-white/5 p-2.5 text-slate-300">
                  <div className="font-semibold text-white">4K Neural Upscale Available</div>
                  <div className="text-[11px] text-slate-400">Try our new 8K master restoration engine.</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* User Profile Avatar with Menu */}
        <div className="relative">
          <button
            id="btn-user-avatar-menu"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-2 rounded-2xl border border-white/10 bg-slate-900/80 p-1.5 transition hover:border-pink-500/40"
          >
            <img
              src={
                user?.avatar_url ||
                'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80'
              }
              alt={user?.name || 'User'}
              className="h-8 w-8 rounded-xl object-cover ring-1 ring-pink-500/40"
            />
            <div className="hidden text-left xl:block pr-1">
              <div className="text-xs font-bold text-white max-w-[100px] truncate">{user?.name || 'Creator'}</div>
              <div className="text-[10px] text-pink-300">Pro Studio</div>
            </div>
            <ChevronDown className="h-3.5 w-3.5 text-slate-400 hidden xl:block" />
          </button>

          {/* Profile Dropdown */}
          {isDropdownOpen && (
            <div
              className="absolute right-0 mt-2 w-56 rounded-2xl border border-white/10 bg-slate-900/95 p-2 shadow-2xl backdrop-blur-xl z-50 animate-in fade-in zoom-in-95"
              onClick={() => setIsDropdownOpen(false)}
            >
              <div className="border-b border-white/10 px-3 py-2 text-xs">
                <div className="font-bold text-white">{user?.name}</div>
                <div className="truncate text-slate-400 text-[11px]">{user?.email}</div>
              </div>

              <div className="py-1">
                <button
                  onClick={() => setCurrentView('landing')}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-300 hover:bg-white/5 hover:text-white"
                >
                  <Home className="h-4 w-4 text-pink-400" />
                  <span>Landing Page</span>
                </button>

                <button
                  onClick={() => setCurrentView('projects')}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-300 hover:bg-white/5 hover:text-white"
                >
                  <FolderKanban className="h-4 w-4 text-rose-400" />
                  <span>My Projects</span>
                </button>

                <button
                  onClick={() => setCurrentView('billing')}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-300 hover:bg-white/5 hover:text-white"
                >
                  <CreditCard className="h-4 w-4 text-emerald-400" />
                  <span>Billing & Credits</span>
                </button>

                <button
                  onClick={handleExportZip}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-pink-300 hover:bg-pink-500/10"
                >
                  <DownloadCloud className="h-4 w-4 text-pink-400" />
                  <span>Export Project ZIP</span>
                </button>
              </div>

              <div className="border-t border-white/10 pt-1">
                <button
                  onClick={signOut}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-red-400 hover:bg-red-500/10"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
