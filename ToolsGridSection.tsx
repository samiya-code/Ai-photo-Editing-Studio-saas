import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { AI_TOOLS } from '../../data/mockData';
import { AITool } from '../../types';
import { Sparkles, ArrowRight, Coins, ScanFace, Wand2, Shirt, Scissors, SunMedium, Zap } from 'lucide-react';

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  'skin-face': <ScanFace className="h-4 w-4 text-pink-400" />,
  'beauty': <Wand2 className="h-4 w-4 text-rose-400" />,
  'fashion': <Shirt className="h-4 w-4 text-fuchsia-400" />,
  'hair-beard': <Scissors className="h-4 w-4 text-amber-400" />,
  'extras': <SunMedium className="h-4 w-4 text-emerald-400" />,
};

export const ToolsGridSection: React.FC = () => {
  const { setSelectedTool, enterStudio, activeCategory, setActiveCategory } = useAuth();

  const categories = [
    { id: 'all', label: 'All AI Tools' },
    { id: 'skin-face', label: 'Skin & Face Analysis' },
    { id: 'beauty', label: 'Beauty & Retouch' },
    { id: 'fashion', label: 'Fashion & Try-On' },
    { id: 'hair-beard', label: 'Hair & Beard' },
    { id: 'extras', label: 'AI Extras' },
  ];

  const filteredTools =
    activeCategory === 'all'
      ? AI_TOOLS
      : AI_TOOLS.filter((tool) => tool.category === activeCategory);

  const handleSelectTool = (tool: AITool) => {
    setSelectedTool(tool);
    enterStudio();
  };

  return (
    <section id="ai-tools" className="relative py-20 border-t border-white/5 bg-slate-950/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-pink-500/30 bg-pink-500/10 px-3.5 py-1.5 text-xs font-semibold text-pink-300 mb-4">
            <Zap className="h-3.5 w-3.5 text-pink-400" />
            <span>Comprehensive Creative Suite</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Precision AI Tools For Every Edit
          </h2>
          <p className="mt-3 text-slate-400 text-base sm:text-lg">
            From dermatological skin scoring to high-fashion virtual try-ons and salon hairstyle restyling.
          </p>

          {/* Category Filter Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                  activeCategory === cat.id
                    ? 'bg-pink-600 text-white shadow-lg shadow-pink-500/25'
                    : 'border border-white/10 bg-slate-900/60 text-slate-400 hover:border-white/20 hover:text-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tools Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => (
            <div
              key={tool.id}
              id={`card-tool-${tool.id}`}
              onClick={() => handleSelectTool(tool)}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-pink-500/50 hover:shadow-2xl hover:shadow-pink-500/10 cursor-pointer"
            >
              {/* Image Banner */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950">
                <img
                  src={tool.image}
                  alt={tool.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />

                {/* Badge */}
                {tool.badge && (
                  <div className="absolute top-3 left-3 rounded-full border border-pink-500/40 bg-pink-950/80 px-2.5 py-1 text-[11px] font-semibold text-pink-200 backdrop-blur-md">
                    {tool.badge}
                  </div>
                )}

                {/* Credits Cost */}
                <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full border border-white/10 bg-slate-950/80 px-2.5 py-1 text-[11px] font-medium text-amber-300 backdrop-blur-md">
                  <Coins className="h-3 w-3 text-amber-400" />
                  <span>{tool.creditsCost} {tool.creditsCost === 1 ? 'Credit' : 'Credits'}</span>
                </div>

                {/* Category Pill on Image */}
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full border border-white/10 bg-slate-900/80 px-2.5 py-1 text-xs text-slate-300 backdrop-blur-md">
                  {CATEGORY_ICONS[tool.category]}
                  <span>{tool.categoryLabel}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-bold text-white group-hover:text-pink-300 transition-colors">
                  {tool.name}
                </h3>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed line-clamp-2">
                  {tool.shortDesc}
                </p>

                {/* Feature Tags */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {tool.features.slice(0, 3).map((feat, i) => (
                    <span
                      key={i}
                      className="rounded-md bg-white/5 px-2 py-0.5 text-[10px] font-medium text-slate-300"
                    >
                      {feat}
                    </span>
                  ))}
                </div>

                {/* Launch Action */}
                <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-semibold text-pink-400 group-hover:text-pink-300">
                  <span className="flex items-center gap-1">
                    <Sparkles className="h-3.5 w-3.5" />
                    Open Studio Tool
                  </span>
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-pink-500/10 transition-transform group-hover:translate-x-1 group-hover:bg-pink-500/20">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
