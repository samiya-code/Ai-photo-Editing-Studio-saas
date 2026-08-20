import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { STUDIO_TEMPLATES, AI_TOOLS } from '../../data/mockData';
import { StudioTemplate } from '../../types';
import { LayoutTemplate, Sparkles, ArrowRight, Flame } from 'lucide-react';

export const TemplatesView: React.FC = () => {
  const { setSelectedTool } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filtered =
    selectedCategory === 'all'
      ? STUDIO_TEMPLATES
      : STUDIO_TEMPLATES.filter((t) => t.category === selectedCategory);

  const handleUseTemplate = (tpl: StudioTemplate) => {
    // Find matching AI tool
    const matched = AI_TOOLS.find((t) => t.category === tpl.category) || AI_TOOLS[0];
    setSelectedTool(matched);
  };

  return (
    <div className="flex-1 space-y-6 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
          <LayoutTemplate className="h-6 w-6 text-pink-400" />
          <span>Curated AI Style Templates</span>
        </h1>
        <p className="mt-1 text-xs text-slate-400">
          Pre-calibrated lighting, fashion aesthetics, and facial tuning presets curated by master retouchers
        </p>

        {/* Filter Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {['all', 'fashion', 'beauty', 'hair-beard', 'extras'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold capitalize transition ${
                selectedCategory === cat
                  ? 'bg-pink-600 text-white shadow-md'
                  : 'border border-white/10 bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              {cat === 'all' ? 'All Templates' : cat.replace('-', ' & ')}
            </button>
          ))}
        </div>
      </div>

      {/* Templates Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((tpl) => (
          <div
            key={tpl.id}
            onClick={() => handleUseTemplate(tpl)}
            className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900/80 shadow-md transition hover:-translate-y-1 hover:border-pink-500/40 hover:shadow-xl"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-slate-950">
              <img
                src={tpl.image}
                alt={tpl.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />

              {/* Popularity Badge */}
              <div className="absolute top-2.5 right-2.5 flex items-center gap-1 rounded-full bg-slate-950/80 px-2 py-0.5 text-[10px] font-bold text-pink-300 border border-white/10 backdrop-blur-md">
                <Flame className="h-3 w-3 text-pink-400" />
                <span>{tpl.popularity}% Match</span>
              </div>
            </div>

            <div className="p-4 flex flex-1 flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold text-white group-hover:text-pink-300 transition">
                  {tpl.title}
                </h3>
                <p className="mt-1.5 text-xs text-slate-400 line-clamp-2">{tpl.prompt}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-semibold text-pink-400">
                <span>Apply Preset</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
