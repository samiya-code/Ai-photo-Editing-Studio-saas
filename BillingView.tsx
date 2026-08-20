import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  CreditCard,
  Coins,
  Sparkles,
  CheckCircle2,
  Zap,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';

export const BillingView: React.FC = () => {
  const { user } = useAuth();
  const [topUpSuccess, setTopUpSuccess] = useState(false);

  const handleSimulatedPurchase = (creditsAdded: number) => {
    if (user) {
      user.credits += creditsAdded;
      user.max_credits += creditsAdded;
      setTopUpSuccess(true);
      setTimeout(() => setTopUpSuccess(false), 3000);
    }
  };

  return (
    <div className="flex-1 space-y-8 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
          <CreditCard className="h-6 w-6 text-emerald-400" />
          <span>Billing & AI Credits</span>
        </h1>
        <p className="mt-1 text-xs text-slate-400">
          Manage your subscription tier, top-up neural generation credits, and review usage
        </p>
      </div>

      {topUpSuccess && (
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs font-semibold text-emerald-300 flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          <span>Credits added successfully! Your InsForge balance has been updated.</span>
        </div>
      )}

      {/* Credit Overview Cards */}
      <div className="grid gap-6 sm:grid-cols-3">
        <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Available Balance</span>
            <Coins className="h-4 w-4 text-amber-400" />
          </div>
          <div className="mt-4 text-4xl font-extrabold text-white">
            {user ? user.credits : 50}
          </div>
          <div className="mt-2 text-xs text-slate-400">
            of {user ? user.max_credits : 50} credits total
          </div>
          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full bg-gradient-to-r from-pink-500 to-rose-400 rounded-full"
              style={{
                width: `${Math.min(
                  100,
                  ((user ? user.credits : 50) / (user ? user.max_credits : 50)) * 100
                )}%`,
              }}
            />
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Active Tier</span>
            <Sparkles className="h-4 w-4 text-pink-400" />
          </div>
          <div className="mt-4 text-2xl font-bold text-white capitalize">
            {user ? user.plan : 'Creator'} Plan
          </div>
          <div className="mt-2 text-xs text-emerald-400 font-semibold">
            Active • InsForge BaaS Connected
          </div>
          <div className="mt-4 text-xs text-slate-400">
            Renews on the 1st of next month
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Export Capability</span>
            <TrendingUp className="h-4 w-4 text-pink-400" />
          </div>
          <div className="mt-4 text-2xl font-bold text-white">
            4K Ultra HDR Master
          </div>
          <div className="mt-2 text-xs text-slate-400">
            Includes raw neural layer pass & 300 DPI exports
          </div>
        </div>
      </div>

      {/* Credit Top-Up Packs */}
      <div>
        <h2 className="text-lg font-bold text-white mb-4">Instant Credit Packs</h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            {
              credits: 100,
              price: '$9',
              label: 'Creator Booster',
              perCredit: '$0.09 / credit',
            },
            {
              credits: 500,
              price: '$29',
              label: 'Studio Pro Pack',
              popular: true,
              perCredit: '$0.058 / credit',
            },
            {
              credits: 2000,
              price: '$79',
              label: 'Agency Heavy Batch',
              perCredit: '$0.039 / credit',
            },
          ].map((pack, idx) => (
            <div
              key={idx}
              className={`flex flex-col justify-between rounded-3xl p-6 transition ${
                pack.popular
                  ? 'border-2 border-pink-500 bg-slate-900 shadow-xl'
                  : 'border border-white/10 bg-slate-900/60'
              }`}
            >
              <div>
                {pack.popular && (
                  <span className="inline-block rounded-full bg-pink-500/20 px-2.5 py-0.5 text-[10px] font-bold text-pink-300 mb-2 border border-pink-500/30">
                    Best Value
                  </span>
                )}
                <h3 className="text-base font-bold text-white">{pack.label}</h3>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-3xl font-black text-white">{pack.price}</span>
                  <span className="text-xs text-slate-400">one-time</span>
                </div>
                <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-pink-300">
                  <Coins className="h-4 w-4 text-pink-400" />
                  <span>+{pack.credits} Credits</span>
                </div>
                <div className="mt-1 text-[11px] text-slate-400">{pack.perCredit}</div>
              </div>

              <button
                onClick={() => handleSimulatedPurchase(pack.credits)}
                className={`mt-6 w-full rounded-xl py-2.5 text-xs font-bold transition ${
                  pack.popular
                    ? 'bg-pink-600 text-white hover:bg-pink-500 shadow-md'
                    : 'border border-white/10 bg-white/5 text-white hover:bg-white/10'
                }`}
              >
                Purchase Credits
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2 text-xs text-slate-500">
        <ShieldCheck className="h-4 w-4 text-emerald-400" />
        <span>Payments processed with secure 256-bit encryption via InsForge Platform.</span>
      </div>
    </div>
  );
};
