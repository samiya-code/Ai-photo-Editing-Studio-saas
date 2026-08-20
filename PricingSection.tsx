import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Check, Sparkles, Zap, ShieldCheck } from 'lucide-react';

export const PricingSection: React.FC = () => {
  const { openAuthModal, enterStudio, isAuthenticated } = useAuth();
  const [annual, setAnnual] = useState(true);

  const plans = [
    {
      name: 'Starter Creator',
      desc: 'Perfect for personal portraits, social media avatars, and casual edits.',
      price: 'Free',
      period: 'forever',
      credits: '50 Credits (On Signup)',
      popular: false,
      features: [
        '50 Free AI credits included',
        'Standard HD resolution export',
        'Basic skin analysis & retouch',
        'Haircut and beard styles preview',
        'InsForge local cloud sync',
      ],
      ctaText: isAuthenticated ? 'Current Free Plan' : 'Get Started Free',
      action: () => (isAuthenticated ? enterStudio() : openAuthModal('signup')),
    },
    {
      name: 'Studio Pro',
      desc: 'For content creators, models, and photographers requiring 4K HDR quality.',
      price: annual ? '$19' : '$24',
      period: '/ month',
      credits: '500 Monthly Credits',
      popular: true,
      badge: 'Most Popular',
      features: [
        '500 monthly AI credits (rollover unused)',
        '4K Ultra HDR & 300 DPI master exports',
        'All AI fashion outfits & virtual try-on',
        'Strand-level hairstyle re-sculpting',
        'Full 3D cinematic relighting',
        'Priority GPU generation queue',
        'Commercial license included',
      ],
      ctaText: 'Upgrade to Studio Pro',
      action: () => (isAuthenticated ? enterStudio() : openAuthModal('signup')),
    },
    {
      name: 'Agency Enterprise',
      desc: 'For creative agencies, studios, and e-commerce fashion brands.',
      price: annual ? '$49' : '$59',
      period: '/ month',
      credits: '2,500 Monthly Credits',
      popular: false,
      features: [
        '2,500 monthly credits with team sharing',
        '8K Ultra cinema master exports',
        'Custom outfit upload & brand apparel sync',
        'Batch processing up to 50 photos',
        'Custom InsForge edge function hooks',
        'Dedicated 24/7 priority support',
      ],
      ctaText: 'Contact Studio Team',
      action: () => (isAuthenticated ? enterStudio() : openAuthModal('signup')),
    },
  ];

  return (
    <section id="pricing" className="py-20 bg-slate-900/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-pink-500/30 bg-pink-500/10 px-3.5 py-1.5 text-xs font-semibold text-pink-300 mb-4">
            <Zap className="h-3.5 w-3.5 text-pink-400" />
            <span>Transparent Credit Plans</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-3 text-slate-400 text-base sm:text-lg">
            Start free with 50 credits. Upgrade anytime for 4K exports and batch studio workflows.
          </p>

          {/* Billing Switch */}
          <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900 p-1.5 backdrop-blur-md">
            <button
              onClick={() => setAnnual(false)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                !annual ? 'bg-pink-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                annual ? 'bg-pink-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>Yearly Billing</span>
              <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] text-emerald-300">
                Save 25%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid gap-8 lg:grid-cols-3">
          {plans.map((p, idx) => (
            <div
              key={idx}
              className={`relative flex flex-col rounded-3xl p-8 transition-all ${
                p.popular
                  ? 'border-2 border-pink-500 bg-slate-900 shadow-2xl shadow-pink-500/15'
                  : 'border border-white/10 bg-slate-900/60'
              }`}
            >
              {p.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-pink-500 to-rose-400 px-3.5 py-1 text-[11px] font-bold text-white shadow-md">
                  {p.badge}
                </div>
              )}

              <h3 className="text-xl font-bold text-white">{p.name}</h3>
              <p className="mt-2 text-xs text-slate-400 min-h-[32px]">{p.desc}</p>

              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-white">{p.price}</span>
                <span className="text-xs text-slate-400">{p.period}</span>
              </div>

              {/* Credits indicator */}
              <div className="mt-3 inline-flex items-center gap-1.5 rounded-xl border border-pink-500/30 bg-pink-500/10 px-3 py-1.5 text-xs font-semibold text-pink-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{p.credits}</span>
              </div>

              <div className="mt-8 space-y-3 flex-1 border-t border-white/10 pt-6">
                {p.features.map((feat, fidx) => (
                  <div key={fidx} className="flex items-start gap-2.5 text-xs text-slate-300">
                    <div className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                      <Check className="h-2.5 w-2.5" />
                    </div>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <button
                id={`btn-plan-${idx}`}
                onClick={p.action}
                className={`mt-8 w-full rounded-2xl py-3.5 text-sm font-semibold transition active:scale-[0.98] ${
                  p.popular
                    ? 'bg-gradient-to-r from-pink-600 via-rose-500 to-fuchsia-500 text-white shadow-lg shadow-pink-500/25 hover:from-pink-500 hover:to-rose-400'
                    : 'border border-white/10 bg-white/5 text-white hover:bg-white/10 hover:border-white/20'
                }`}
              >
                {p.ctaText}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-12 flex items-center justify-center gap-2 text-xs text-slate-400">
          <ShieldCheck className="h-4 w-4 text-emerald-400" />
          <span>Secure checkout via InsForge BaaS • Cancel anytime with 1-click</span>
        </div>
      </div>
    </section>
  );
};
