import React from 'react';
import { UploadCloud, Sliders, DownloadCloud, Sparkles } from 'lucide-react';

const STEPS = [
  {
    step: '01',
    icon: <UploadCloud className="h-6 w-6 text-pink-400" />,
    title: 'Upload Your Photo',
    desc: 'Drag & drop any selfie, headshot, or full-body photo in JPG, PNG, or RAW format. Private and secure.',
  },
  {
    step: '02',
    icon: <Sliders className="h-6 w-6 text-rose-400" />,
    title: 'Select AI Tool & Adjust',
    desc: 'Choose from Skin Analysis, Beauty Retouch, Fashion Try-On, or Haircut Styling. Fine-tune sliders in real-time.',
  },
  {
    step: '03',
    icon: <DownloadCloud className="h-6 w-6 text-fuchsia-400" />,
    title: 'Export in Crisp 4K HDR',
    desc: 'Preview with interactive split slider, save to your InsForge cloud library, or download instant 4K master files.',
  },
];

export const HowItWorksSection: React.FC = () => {
  return (
    <section id="how-it-works" className="py-20 border-t border-white/5 bg-slate-950/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-pink-500/30 bg-pink-500/10 px-3.5 py-1.5 text-xs font-semibold text-pink-300 mb-4">
            <Sparkles className="h-3.5 w-3.5 text-pink-400" />
            <span>Effortless Workflow</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            From Raw Snapshot to Studio Cover in 3 Steps
          </h2>
          <p className="mt-3 text-slate-400 text-base sm:text-lg">
            No complex photo editing software required. Get magazine-quality outputs in seconds.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {STEPS.map((s, idx) => (
            <div
              key={idx}
              className="relative flex flex-col items-center rounded-3xl border border-white/10 bg-slate-900/60 p-8 text-center shadow-xl backdrop-blur-md"
            >
              <div className="absolute top-4 right-6 text-2xl font-black text-white/10">
                {s.step}
              </div>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 border border-white/10 shadow-inner">
                {s.icon}
              </div>
              <h3 className="mt-6 text-lg font-bold text-white">{s.title}</h3>
              <p className="mt-3 text-xs text-slate-400 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
