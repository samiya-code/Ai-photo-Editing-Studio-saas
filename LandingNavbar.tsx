import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Sparkles, ArrowRight, User as UserIcon, Coins, LayoutDashboard, DownloadCloud, Github } from 'lucide-react';
import { downloadProjectZip } from '../../lib/exportZip';

export const LandingNavbar: React.FC = () => {
  const { user, isAuthenticated, openAuthModal, enterStudio } = useAuth();
  const [downloadingZip, setDownloadingZip] = useState(false);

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
    <nav
      id="landing-navbar"
      className="sticky top-0 z-40 w-full border-b border-white/10 bg-slate-950/80 backdrop-blur-xl transition-all"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <div
          id="nav-logo"
          className="flex cursor-pointer items-center gap-3"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-pink-600 via-rose-500 to-fuchsia-400 text-white shadow-lg shadow-pink-500/25">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tight text-white">
              Lumina<span className="text-pink-400 font-normal ml-1">Studio</span>
            </span>
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-medium -mt-1">
              AI Photo & Fashion
            </span>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="hidden items-center gap-8 md:flex">
          <a
            href="#ai-tools"
            className="text-sm font-medium text-slate-300 transition hover:text-white"
          >
            AI Tools
          </a>
          <a
            href="#before-after"
            className="text-sm font-medium text-slate-300 transition hover:text-white"
          >
            Showcase
          </a>
          <a
            href="#features"
            className="text-sm font-medium text-slate-300 transition hover:text-white"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            className="text-sm font-medium text-slate-300 transition hover:text-white"
          >
            How it Works
          </a>
          <a
            href="#pricing"
            className="text-sm font-medium text-slate-300 transition hover:text-white"
          >
            Pricing
          </a>
        </div>

        {/* Auth / Studio Actions */}
        <div className="flex items-center gap-3">
          {/* Download ZIP button */}
          <button
            id="btn-export-zip-nav"
            onClick={handleExportZip}
            disabled={downloadingZip}
            className="hidden sm:flex items-center gap-1.5 rounded-xl border border-pink-500/30 bg-pink-500/10 px-3 py-2 text-xs font-semibold text-pink-300 hover:bg-pink-500/20 transition active:scale-95"
            title="Download complete codebase ZIP to push to GitHub"
          >
            <DownloadCloud className="h-3.5 w-3.5 text-pink-400" />
            <span>{downloadingZip ? 'Packaging...' : 'Export Code ZIP'}</span>
          </button>

          {isAuthenticated && user ? (
            <div className="flex items-center gap-3">
              {/* Credits Pill */}
              <div className="hidden sm:flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300">
                <Coins className="h-3.5 w-3.5 text-amber-400" />
                <span>{user.credits} Credits</span>
              </div>

              {/* Enter Studio Button */}
              <button
                id="btn-nav-studio"
                onClick={enterStudio}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-pink-600 via-rose-500 to-fuchsia-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-pink-500/25 transition hover:from-pink-500 hover:to-rose-400 active:scale-[0.98]"
              >
                <LayoutDashboard className="h-4 w-4" />
                <span>Studio</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>

              {/* User Avatar */}
              <div
                onClick={enterStudio}
                className="flex h-9 w-9 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-pink-500/50 bg-slate-800 ring-2 ring-pink-500/20"
                title={user.name}
              >
                {user.avatar_url ? (
                  <img src={user.avatar_url} alt={user.name} className="h-full w-full object-cover" />
                ) : (
                  <UserIcon className="h-4 w-4 text-slate-300" />
                )}
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                id="btn-nav-signin"
                onClick={() => openAuthModal('signin')}
                className="rounded-xl px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
              >
                Sign In
              </button>

              <button
                id="btn-nav-getstarted"
                onClick={() => openAuthModal('signup')}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-pink-600 to-rose-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-pink-500/25 transition hover:from-pink-500 hover:to-rose-400 active:scale-[0.98]"
              >
                <span>Get Started</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};
