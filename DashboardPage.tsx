import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { AI_TOOLS } from '../../data/mockData';
import { AITool, ProjectItem } from '../../types';
import {
  Sparkles,
  ArrowRight,
  Clock,
  Coins,
  Wand2,
  FolderKanban,
  ExternalLink,
  Download,
  Trash2,
  Plus,
} from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const {
    user,
    projects,
    activeCategory,
    setActiveCategory,
    setSelectedTool,
    searchQuery,
    setCurrentView,
  } = useAuth();

  // Filter tools based on search query or active category
  const filteredTools = AI_TOOLS.filter((tool) => {
    const matchesCategory = activeCategory === 'all' || tool.category === activeCategory;
    const matchesSearch =
      !searchQuery ||
      tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }).slice(0, 6); // max 6 tools as specified

  const handleOpenTool = (tool: AITool) => {
    setSelectedTool(tool);
  };

  const handleOpenProject = (proj: ProjectItem) => {
    const matchedTool = AI_TOOLS.find((t) => t.id === proj.toolId) || AI_TOOLS[0];
    setSelectedTool(matchedTool);
  };

  return (
    <div id="dashboard-main-content" className="flex-1 space-y-8 p-4 sm:p-6 lg:p-8">
      {/* 1. Full Width Top Banner */}
      <div
        id="dashboard-hero-banner"
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-pink-950 via-slate-900 to-slate-950 p-6 shadow-2xl sm:p-8 lg:p-10"
      >
        {/* Glow ambient background circles */}
        <div className="pointer-events-none absolute -top-20 -left-20 h-64 w-64 rounded-full bg-pink-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 right-1/3 h-64 w-64 rounded-full bg-rose-500/20 blur-3xl" />

        <div className="relative grid items-center gap-8 lg:grid-cols-12">
          {/* Left Column: Text */}
          <div className="flex flex-col items-start lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-pink-400/30 bg-pink-500/10 px-3.5 py-1 text-xs font-semibold text-pink-300">
              <Sparkles className="h-3.5 w-3.5 text-pink-400" />
              <span>Lumina Studio Neural Workspace</span>
            </div>

            <h1 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl leading-tight">
              AI Photo Editing <br />
              <span className="bg-gradient-to-r from-pink-400 via-rose-300 to-white bg-clip-text text-transparent">
                Redefined For You
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm text-slate-300 sm:text-base leading-relaxed">
              Welcome back, <span className="font-semibold text-white">{user?.name || 'Creator'}</span>! Explore our full suite of AI face diagnostics, editorial beauty retouching, virtual fashion styling, and salon grooming tools.
            </p>

            {/* Quick stats & action button */}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                id="btn-banner-new-project"
                onClick={() => setSelectedTool(AI_TOOLS[0])}
                className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-pink-600 via-rose-500 to-fuchsia-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-pink-500/25 transition hover:from-pink-500 hover:to-rose-400 active:scale-[0.98]"
              >
                <Wand2 className="h-4 w-4" />
                <span>Start New AI Transformation</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-xs text-slate-300">
                <Coins className="h-4 w-4 text-amber-400" />
                <span>
                  <strong className="text-white">{user?.credits ?? 50}</strong> credits remaining
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: High Visual Impact Studio Image */}
          <div className="relative lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm overflow-hidden rounded-2xl border border-white/15 bg-slate-950 shadow-2xl ring-1 ring-white/10 group">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80"
                alt="AI Photo Editing Redefined"
                className="h-64 sm:h-72 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
              
              {/* Floating studio badge */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl border border-white/10 bg-slate-900/90 p-2.5 backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-bold text-white">4K Neural Engine Active</span>
                </div>
                <span className="text-[10px] text-pink-300 font-semibold">Sub-second GPU</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. AI Tools Grid (Max 6 Tools, 3 in one row, Image on Left & Name + 2-line description on Right) */}
      <div>
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              <span>All AI Photo Tools</span>
              {activeCategory !== 'all' && (
                <span className="rounded-lg bg-pink-500/20 px-2 py-0.5 text-xs text-pink-300 font-normal">
                  Category Filtered
                </span>
              )}
            </h2>
            <p className="text-xs text-slate-400">
              Select an AI tool below to open the interactive studio workspace
            </p>
          </div>

          {activeCategory !== 'all' && (
            <button
              onClick={() => setActiveCategory('all')}
              className="text-xs font-semibold text-pink-400 hover:underline"
            >
              View All Tools
            </button>
          )}
        </div>

        {/* 3 in one row grid */}
        <div className="grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => (
            <div
              key={tool.id}
              id={`dash-tool-card-${tool.id}`}
              onClick={() => handleOpenTool(tool)}
              className="group relative flex cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70 p-3.5 shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:border-pink-500/50 hover:bg-slate-900 hover:shadow-pink-500/10"
            >
              {/* Image on Left */}
              <div className="relative h-24 w-24 sm:h-28 sm:w-28 shrink-0 overflow-hidden rounded-xl bg-slate-950">
                <img
                  src={tool.image}
                  alt={tool.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                {/* Badge Overlay */}
                {tool.badge && (
                  <div className="absolute top-1.5 left-1.5 rounded-md bg-pink-950/90 px-1.5 py-0.5 text-[9px] font-bold text-pink-200 backdrop-blur-md border border-pink-500/30">
                    {tool.badge}
                  </div>
                )}
                {/* Credits Cost */}
                <div className="absolute bottom-1.5 right-1.5 flex items-center gap-0.5 rounded-md bg-slate-950/80 px-1.5 py-0.5 text-[9px] font-semibold text-amber-300 backdrop-blur-md border border-white/10">
                  <Coins className="h-2.5 w-2.5 text-amber-400" />
                  <span>{tool.creditsCost}c</span>
                </div>
              </div>

              {/* Tool Name & 2-Line Description on Right */}
              <div className="ml-3.5 flex flex-1 flex-col justify-between overflow-hidden py-0.5">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-pink-400">
                    {tool.categoryLabel}
                  </div>
                  <h3 className="text-sm font-bold text-white group-hover:text-pink-300 transition-colors line-clamp-1">
                    {tool.name}
                  </h3>
                  {/* 2-line smaller description */}
                  <p className="mt-1 text-xs text-slate-400 leading-snug line-clamp-2">
                    {tool.shortDesc}
                  </p>
                </div>

                <div className="mt-2 flex items-center justify-between text-[11px] font-semibold text-pink-400 group-hover:text-pink-300">
                  <span>Open Tool</span>
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-pink-500/10 group-hover:translate-x-1 group-hover:bg-pink-500/20 transition-all">
                    <ArrowRight className="h-3 w-3" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Recent Projects by User */}
      <div className="pt-2">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              <FolderKanban className="h-5 w-5 text-pink-400" />
              <span>Recent Projects</span>
            </h2>
            <p className="text-xs text-slate-400">
              Your saved AI edits and exported creations stored securely in InsForge BaaS
            </p>
          </div>

          <button
            onClick={() => setCurrentView('projects')}
            className="text-xs font-semibold text-pink-400 hover:underline flex items-center gap-1"
          >
            <span>View All ({projects.length})</span>
            <ExternalLink className="h-3 w-3" />
          </button>
        </div>

        {projects.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 bg-slate-900/40 p-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-slate-500 mb-3">
              <FolderKanban className="h-6 w-6" />
            </div>
            <h3 className="text-base font-bold text-white">No projects yet</h3>
            <p className="mt-1 text-xs text-slate-400 max-w-sm">
              Apply any AI tool above and click "Save Project" to store your photo edits here.
            </p>
            <button
              onClick={() => setSelectedTool(AI_TOOLS[0])}
              className="mt-4 flex items-center gap-1.5 rounded-xl bg-pink-600 px-4 py-2 text-xs font-semibold text-white shadow-md hover:bg-pink-500"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Create First Project</span>
            </button>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {projects.slice(0, 4).map((proj) => (
              <div
                key={proj.id}
                id={`project-card-${proj.id}`}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900/80 shadow-md transition-all hover:border-pink-500/40 hover:shadow-xl"
              >
                {/* Thumbnail */}
                <div
                  className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950 cursor-pointer"
                  onClick={() => handleOpenProject(proj)}
                >
                  <img
                    src={proj.thumbnail}
                    alt={proj.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />

                  {/* Resolution Tag */}
                  <div className="absolute top-2 left-2 rounded-md bg-slate-950/80 px-2 py-0.5 text-[10px] font-semibold text-pink-300 border border-white/10 backdrop-blur-md">
                    {proj.resolution}
                  </div>

                  {/* Date Tag */}
                  <div className="absolute top-2 right-2 flex items-center gap-1 rounded-md bg-slate-950/80 px-2 py-0.5 text-[10px] text-slate-400 border border-white/10 backdrop-blur-md">
                    <Clock className="h-2.5 w-2.5" />
                    <span>{proj.createdAt}</span>
                  </div>
                </div>

                {/* Card Info */}
                <div className="p-4 flex flex-1 flex-col justify-between">
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-pink-400">
                      {proj.toolName}
                    </div>
                    <h4
                      className="mt-1 text-sm font-bold text-white group-hover:text-pink-300 cursor-pointer line-clamp-1"
                      onClick={() => handleOpenProject(proj)}
                    >
                      {proj.title}
                    </h4>
                  </div>

                  {/* Quick Project Actions */}
                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs">
                    <button
                      onClick={() => handleOpenProject(proj)}
                      className="text-xs font-semibold text-pink-400 hover:text-pink-300 flex items-center gap-1"
                    >
                      <span>Open in Studio</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>

                    <a
                      href={proj.afterImage}
                      download={`lumina-${proj.id}.jpg`}
                      className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-white transition"
                      title="Download 4K"
                    >
                      <Download className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
