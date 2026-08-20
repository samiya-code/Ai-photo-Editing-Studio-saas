import React from 'react';
import { Scan, Sparkles, Cpu, Layers, Palette, RefreshCw } from 'lucide-react';

const FEATURES = [
  {
    icon: <Scan className="h-6 w-6 text-cyan-400" />,
    title: 'Micro-Topological Face Scanning',
    desc: 'Extracts 3D facial topology to precisely enhance skin complexion, reduce fatigue markers, and brighten eyes without creating uncanny wax effects.',
  },
  {
    icon: <Palette className="h-6 w-6 text-pink-400" />,
    title: 'Editorial Virtual Wardrobe',
    desc: 'Simulate luxurious silk, tailored wool, and designer fashion with lighting-aware cloth dynamics and authentic garment folds.',
  },
  {
    icon: <Cpu className="h-6 w-6 text-amber-400" />,
    title: 'Strand-Accurate Hair Simulation',
    desc: 'Try modern fades, textured crops, natural highlights, and groomed beards with organic strand lighting and volume preservation.',
  },
  {
    icon: <Layers className="h-6 w-6 text-indigo-400" />,
    title: '3-Point Studio Neural Relighting',
    desc: 'Re-position key lights, fill lights, and colored ambient glows to simulate $50,000 professional studio photography setups.',
  },
  {
    icon: <Sparkles className="h-6 w-6 text-emerald-400" />,
    title: '8K Ultra Master Upscaling',
    desc: 'Deblur motion artifacts, reconstruct fine eyelash & iris textures, and export print-ready 300 DPI high-resolution masters.',
  },
  {
    icon: <RefreshCw className="h-6 w-6 text-purple-400" />,
    title: 'Instant InsForge Cloud Sync',
    desc: 'Secure cloud project storage, seamless cross-device history, and credit usage tracking backed by InsForge infrastructure.',
  },
];

export const FeaturesSection: React.FC = () => {
  return (
    <section id="features" className="py-20 bg-slate-950/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-pink-500/30 bg-pink-500/10 px-3.5 py-1.5 text-xs font-semibold text-pink-300 mb-4">
            <Cpu className="h-3.5 w-3.5 text-pink-400" />
            <span>Built For Creators & Studios</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Engineered For Natural Perfection
          </h2>
          <p className="mt-3 text-slate-400 text-base sm:text-lg">
            Say goodbye to fake-looking filters. Lumina AI combines neural photorealism with creative control.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feat, idx) => (
            <div
              key={idx}
              className="relative flex flex-col rounded-3xl border border-white/10 bg-slate-900/60 p-8 shadow-xl transition-all duration-300 hover:border-pink-500/40 hover:bg-slate-900/90"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 border border-white/10 shadow-inner">
                {feat.icon}
              </div>
              <h3 className="mt-6 text-xl font-bold text-white">{feat.title}</h3>
              <p className="mt-3 text-sm text-slate-400 leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
