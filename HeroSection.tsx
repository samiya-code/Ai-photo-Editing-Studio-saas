import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { InteractiveCompareSlider } from '../common/InteractiveCompareSlider';
import { Sparkles, ArrowRight, Wand2, Shield, Flame, CheckCircle2, Play } from 'lucide-react';

const HERO_PRESETS = [
  {
    id: 'beauty',
    name: 'Editorial Retouch',
    before: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    after: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80',
    tag: 'Skin Smoothness & Glow',
  },
  {
    id: 'fashion',
    name: 'Runway Fashion Swap',
    before: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
    after: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=800&q=80',
    tag: 'Parisian Tailoring',
  },
  {
    id: 'hair',
    name: 'Haircut & Beard Style',
    before: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
    after: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80',
    tag: 'Barber Fade & Trim',
  },
];

export const HeroSection: React.FC = () => {
  const { isAuthenticated, enterStudio, openAuthModal } = useAuth();
  const [activePreset, setActivePreset] = useState(HERO_PRESETS[0]);

  return (
    <section id="hero-section" className="relative overflow-hidden pt-12 pb-24 lg:pt-20 lg:pb-32">
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[500px] w-[900px] bg-gradient-to-tr from-pink-600/15 via-rose-500/10 to-transparent blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Hero Content */}
          <div className="flex flex-col items-start lg:col-span-6">
            {/* Version Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-pink-500/30 bg-pink-500/10 px-3.5 py-1.5 text-xs font-semibold text-pink-300">
              <Sparkles className="h-3.5 w-3.5 text-pink-400" />
              <span>Next-Gen Generative Photo Engine</span>
              <span className="rounded-full bg-pink-500/20 px-2 py-0.5 text-[10px] text-pink-200">
                v2.4
              </span>
            </div>

            {/* Headline */}
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.1]">
              AI Photo Editing <br />
              <span className="bg-gradient-to-r from-pink-400 via-rose-300 to-white bg-clip-text text-transparent">
                Redefined For You
              </span>
            </h1>

            {/* Description */}
            <p className="mt-6 text-base text-slate-300 sm:text-lg leading-relaxed max-w-xl">
              Elevate every portrait into an editorial masterpiece. Perform high-precision skin and face analysis, luxury virtual wardrobe swaps, salon hairstyle transformations, and studio-grade cinematic relighting with zero learning curve.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                id="btn-hero-start"
                onClick={enterStudio}
                className="flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-pink-600 via-rose-500 to-fuchsia-500 px-7 py-4 text-base font-semibold text-white shadow-xl shadow-pink-500/25 transition hover:from-pink-500 hover:to-rose-400 active:scale-[0.98]"
              >
                <Wand2 className="h-5 w-5" />
                <span>{isAuthenticated ? 'Launch Studio Workspace' : 'Get Started Free (50 Credits)'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href="#ai-tools"
                className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-base font-medium text-slate-200 transition hover:bg-white/10 hover:text-white"
              >
                <Play className="h-4 w-4 text-slate-400" />
                <span>Explore AI Tools</span>
              </a>
            </div>

            {/* Trust metrics */}
            <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-white/10 pt-6 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>4K Ultra HDR Export</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>Pore-Level Detail Lock</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>Instant InsForge Cloud Sync</span>
              </div>
            </div>
          </div>

          {/* Right Hero Interactive Showcase */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Preset Selector Bar */}
              <div className="mb-4 flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/80 p-1.5 backdrop-blur-md">
                {HERO_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => setActivePreset(preset)}
                    className={`flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-all ${
                      activePreset.id === preset.id
                        ? 'bg-pink-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Sparkles className="h-3 w-3" />
                    <span>{preset.name}</span>
                  </button>
                ))}
              </div>

              {/* Interactive Comparison Slider */}
              <div className="relative">
                <InteractiveCompareSlider
                  beforeImage={activePreset.before}
                  afterImage={activePreset.after}
                  beforeLabel="Raw Camera Photo"
                  afterLabel={activePreset.tag}
                  badgeText="Live AI Transformation"
                  className="aspect-[4/5] w-full"
                />

                {/* Floating Metric Badges */}
                <div className="absolute -bottom-5 -left-5 hidden sm:flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/90 p-3 shadow-2xl backdrop-blur-xl animate-bounce duration-1000">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400">
                    <Shield className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">Skin Radiance Score</div>
                    <div className="text-[11px] text-emerald-400 font-medium">+94.6% Optimal Glow</div>
                  </div>
                </div>

                <div className="absolute -top-5 -right-5 hidden sm:flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/90 p-3 shadow-2xl backdrop-blur-xl">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400">
                    <Flame className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">4K Neural Upscale</div>
                    <div className="text-[11px] text-slate-400">Rendered in 1.4s</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
