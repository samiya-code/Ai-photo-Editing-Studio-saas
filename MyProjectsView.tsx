import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { AI_TOOLS } from '../../data/mockData';
import { ProjectItem } from '../../types';
import { InteractiveCompareSlider } from '../common/InteractiveCompareSlider';
import {
  FolderKanban,
  Download,
  Trash2,
  ExternalLink,
  Sparkles,
  Clock,
  Eye,
  X,
  Plus,
} from 'lucide-react';

export const MyProjectsView: React.FC = () => {
  const { projects, setSelectedTool, setCurrentView } = useAuth();
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(null);

  const handleOpenInEditor = (proj: ProjectItem) => {
    const matchedTool = AI_TOOLS.find((t) => t.id === proj.toolId) || AI_TOOLS[0];
    setSelectedTool(matchedTool);
  };

  return (
    <div className="flex-1 space-y-6 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <FolderKanban className="h-6 w-6 text-pink-400" />
            <span>My Projects Library</span>
          </h1>
          <p className="mt-1 text-xs text-slate-400">
            All your generated portraits, fashion swaps, and beauty edits stored in InsForge BaaS
          </p>
        </div>

        <button
          onClick={() => {
            setSelectedTool(AI_TOOLS[0]);
            setCurrentView('dashboard');
          }}
          className="flex items-center gap-2 rounded-xl bg-pink-600 px-4 py-2 text-xs font-semibold text-white shadow-md hover:bg-pink-500 transition"
        >
          <Plus className="h-4 w-4" />
          <span>New Studio Project</span>
        </button>
      </div>

      {/* Projects Grid */}
      {projects.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 bg-slate-900/40 p-16 text-center">
          <FolderKanban className="h-12 w-12 text-slate-600 mb-3" />
          <h3 className="text-base font-bold text-white">No projects saved yet</h3>
          <p className="mt-1 text-xs text-slate-400 max-w-sm">
            Launch any AI tool from the Dashboard or AI Tools sidebar to start creating and saving your photo edits.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {projects.map((proj) => (
            <div
              key={proj.id}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900/80 shadow-lg transition hover:border-pink-500/40"
            >
              {/* Thumbnail Container */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950">
                <img
                  src={proj.thumbnail}
                  alt={proj.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />

                {/* Badge Resolution */}
                <div className="absolute top-2 left-2 rounded-md bg-slate-950/80 px-2 py-0.5 text-[10px] font-semibold text-pink-300 border border-white/10 backdrop-blur-md">
                  {proj.resolution}
                </div>

                {/* Quick Preview Button */}
                <button
                  onClick={() => setPreviewProject(proj)}
                  className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-xl border border-white/10 bg-slate-900/90 px-2.5 py-1 text-[11px] font-semibold text-white opacity-0 transition group-hover:opacity-100 backdrop-blur-md"
                >
                  <Eye className="h-3 w-3 text-pink-400" />
                  <span>Compare</span>
                </button>
              </div>

              {/* Card Details */}
              <div className="p-4 flex flex-1 flex-col justify-between">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-pink-400">
                    {proj.toolName}
                  </div>
                  <h3 className="mt-1 text-sm font-bold text-white line-clamp-1">{proj.title}</h3>
                  <div className="mt-1 flex items-center gap-1 text-[10px] text-slate-400">
                    <Clock className="h-3 w-3" />
                    <span>Created {proj.createdAt}</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
                  <button
                    onClick={() => handleOpenInEditor(proj)}
                    className="text-xs font-semibold text-pink-400 hover:text-pink-300 flex items-center gap-1"
                  >
                    <span>Edit in Studio</span>
                    <ExternalLink className="h-3 w-3" />
                  </button>

                  <a
                    href={proj.afterImage}
                    download={`lumina-${proj.id}-export.jpg`}
                    className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-white transition"
                    title="Download Master"
                  >
                    <Download className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Comparison Modal */}
      {previewProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
          onClick={() => setPreviewProject(null)}
        >
          <div
            className="relative w-full max-w-3xl rounded-3xl border border-white/10 bg-slate-900 p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-white">{previewProject.title}</h3>
                <p className="text-xs text-slate-400">{previewProject.toolName} • {previewProject.resolution}</p>
              </div>
              <button
                onClick={() => setPreviewProject(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <InteractiveCompareSlider
              beforeImage={previewProject.beforeImage}
              afterImage={previewProject.afterImage}
              beforeLabel="Original"
              afterLabel="AI Studio"
              className="aspect-[4/3] w-full"
            />
          </div>
        </div>
      )}
    </div>
  );
};
