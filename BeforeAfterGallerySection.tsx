import React, { useState } from 'react';
import { InteractiveCompareSlider } from '../common/InteractiveCompareSlider';
import { Sparkles, ScanFace, Wand2, Shirt, Scissors } from 'lucide-react';

interface ShowcaseItem {
  id: string;
  title: string;
  category: string;
  before: string;
  after: string;
  stats: { label: string; value: string }[];
  description: string;
}

const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'skin-analysis',
    title: 'Dermatological Face & Skin Analysis',
    category: 'Skin & Face',
    before: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    after: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80',
    description: 'Scans over 120 facial landmarks to measure skin texture uniformity, radiance levels, and contour symmetry without altering your genuine facial structure.',
    stats: [
      { label: 'Symmetry Score', value: '98.8%' },
      { label: 'Radiance Boost', value: '+42%' },
      { label: 'Texture Uniformity', value: '96.5%' },
    ],
  },
  {
    id: 'beauty-editorial',
    title: 'High-End Beauty & Cosmetics Retouch',
    category: 'Beauty',
    before: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80',
    after: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80',
    description: 'Removes temporary blemishes and flyaway hairs while preserving micro skin pores, catching studio softbox reflections, and applying satin lip texture.',
    stats: [
      { label: 'Pore Preservation', value: '100% True' },
      { label: 'Catchlight Depth', value: 'Cinematic' },
      { label: 'Color Grading', value: 'Vogue Tone' },
    ],
  },
  {
    id: 'fashion-runway',
    title: 'Photorealistic Fashion & Outfit Swap',
    category: 'Fashion',
    before: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
    after: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=800&q=80',
    description: 'Swap everyday streetwear into luxury tailored suits, couture dresses, or vintage jackets with accurate fabric folding physics and body shadows.',
    stats: [
      { label: 'Fabric Simulation', value: 'Italian Wool' },
      { label: 'Lighting Sync', value: '3D Matched' },
      { label: 'Fold Realism', value: 'Sub-pixel' },
    ],
  },
  {
    id: 'hair-beard',
    title: 'Hairstyle & Groomed Beard Generation',
    category: 'Hair & Beard',
    before: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
    after: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80',
    description: 'Simulate haircut fades, volume boosts, hairline restoration, and sculpted beard trims with strand-by-strand lighting interaction.',
    stats: [
      { label: 'Strand Density', value: 'Adaptive' },
      { label: 'Fade Cleanliness', value: 'Zero Blur' },
      { label: 'Hairline Realism', value: '99.4%' },
    ],
  },
];

export const BeforeAfterGallerySection: React.FC = () => {
  const [activeItem, setActiveItem] = useState(SHOWCASE_ITEMS[0]);

  return (
    <section id="before-after" className="relative py-20 bg-slate-900/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-pink-500/30 bg-pink-500/10 px-3.5 py-1.5 text-xs font-semibold text-pink-300 mb-4">
            <Sparkles className="h-3.5 w-3.5 text-pink-400" />
            <span>Interactive Comparison</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            See The Transformation In Real-Time
          </h2>
          <p className="mt-3 text-slate-400 text-base sm:text-lg">
            Drag the interactive slider below to inspect raw input photos against Lumina AI studio outputs.
          </p>

          {/* Tab buttons */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {SHOWCASE_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveItem(item)}
                className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                  activeItem.id === item.id
                    ? 'bg-gradient-to-r from-pink-600 to-rose-500 text-white shadow-lg shadow-pink-500/25'
                    : 'border border-white/10 bg-slate-900/80 text-slate-400 hover:text-white'
                }`}
              >
                {item.id === 'skin-analysis' && <ScanFace className="h-3.5 w-3.5" />}
                {item.id === 'beauty-editorial' && <Wand2 className="h-3.5 w-3.5" />}
                {item.id === 'fashion-runway' && <Shirt className="h-3.5 w-3.5" />}
                {item.id === 'hair-beard' && <Scissors className="h-3.5 w-3.5" />}
                <span>{item.category}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Comparison Showcase Container */}
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Slider Left/Center */}
          <div className="lg:col-span-7">
            <InteractiveCompareSlider
              beforeImage={activeItem.before}
              afterImage={activeItem.after}
              beforeLabel="Original Camera Photo"
              afterLabel="Lumina Studio Output"
              className="aspect-[4/3] w-full"
            />
          </div>

          {/* Analysis Metrics Right */}
          <div className="flex flex-col rounded-3xl border border-white/10 bg-slate-900/80 p-8 shadow-xl backdrop-blur-md lg:col-span-5">
            <div className="text-xs font-semibold tracking-wider text-pink-400 uppercase">
              {activeItem.category} Engine
            </div>
            <h3 className="mt-2 text-2xl font-bold text-white leading-snug">
              {activeItem.title}
            </h3>
            <p className="mt-4 text-sm text-slate-300 leading-relaxed">
              {activeItem.description}
            </p>

            {/* Metrics cards */}
            <div className="mt-8 grid grid-cols-3 gap-3">
              {activeItem.stats.map((st, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-white/5 bg-slate-950/60 p-3 text-center"
                >
                  <div className="text-lg font-extrabold text-pink-300">{st.value}</div>
                  <div className="mt-1 text-[10px] font-medium text-slate-400">{st.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-pink-500/20 bg-pink-500/10 p-4 text-xs text-pink-200">
              <span className="font-semibold text-white">InsForge Accelerated:</span> Neural weights are cached on high-speed GPU clusters with sub-second inference.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
