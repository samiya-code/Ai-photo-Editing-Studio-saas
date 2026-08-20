import React, { useState } from 'react';
import { Sparkles, Github, Twitter, Instagram, DownloadCloud } from 'lucide-react';
import { downloadProjectZip } from '../../lib/exportZip';

export const LandingFooter: React.FC = () => {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    try {
      setDownloading(true);
      await downloadProjectZip();
    } finally {
      setTimeout(() => setDownloading(false), 1000);
    }
  };

  return (
    <footer className="border-t border-white/10 bg-slate-950 py-12 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          {/* Logo & Copyright */}
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-pink-600 to-rose-400 text-white">
              <Sparkles className="h-4 w-4" />
            </div>
            <div className="text-sm font-semibold text-white">
              Lumina<span className="text-pink-400 ml-0.5">Studio</span>
            </div>
            <span className="text-xs text-slate-500">
              © {new Date().getFullYear()} All rights reserved.
            </span>
          </div>

          {/* Socials & Links */}
          <div className="flex items-center gap-6 text-xs">
            <a href="#ai-tools" className="hover:text-white transition">
              AI Tools
            </a>
            <a href="#features" className="hover:text-white transition">
              Features
            </a>
            <a href="#pricing" className="hover:text-white transition">
              Pricing
            </a>
            <button
              onClick={handleDownload}
              className="flex items-center gap-1 text-pink-400 hover:text-pink-300 transition"
            >
              <DownloadCloud className="h-3 w-3" />
              <span>{downloading ? 'Exporting...' : 'Export ZIP for GitHub'}</span>
            </button>
          </div>

          <div className="flex items-center gap-3 text-slate-400">
            <div className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 hover:text-white transition">
              <Twitter className="h-4 w-4" />
            </div>
            <div className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 hover:text-white transition">
              <Instagram className="h-4 w-4" />
            </div>
            <div
              onClick={handleDownload}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-pink-500/30 bg-pink-500/10 text-pink-300 hover:bg-pink-500/20 transition"
              title="Download project ZIP for GitHub"
            >
              <Github className="h-4 w-4" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
