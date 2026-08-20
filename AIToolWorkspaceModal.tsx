import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { AITool, ProjectItem } from '../../types';
import { InteractiveCompareSlider } from '../common/InteractiveCompareSlider';
import {
  X,
  Sparkles,
  UploadCloud,
  Download,
  Save,
  Coins,
  RefreshCw,
  CheckCircle2,
  Image as ImageIcon,
  SlidersHorizontal,
} from 'lucide-react';

interface AIToolWorkspaceModalProps {
  tool: AITool | null;
  onClose: () => void;
}

const SAMPLE_INPUT_IMAGES = [
  {
    name: 'Natural Portrait',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    transformed: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Male Studio',
    url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
    transformed: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Grooming Headshot',
    url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
    transformed: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Editorial Close-Up',
    url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80',
    transformed: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80',
  },
];

export const AIToolWorkspaceModal: React.FC<AIToolWorkspaceModalProps> = ({ tool, onClose }) => {
  const { user, consumeCredits, addProject, openAuthModal } = useAuth();
  const [selectedImage, setSelectedImage] = useState(tool?.beforeImage || SAMPLE_INPUT_IMAGES[0].url);
  const [transformedImage, setTransformedImage] = useState(tool?.afterImage || SAMPLE_INPUT_IMAGES[0].transformed);
  const [isProcessing, setIsProcessing] = useState(false);
  const [hasApplied, setHasApplied] = useState(true);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Dynamic tool controls state
  const [optionValues, setOptionValues] = useState<Record<string, any>>(() => {
    const initial: Record<string, any> = {};
    if (tool?.options) {
      tool.options.forEach((opt) => {
        initial[opt.name] = opt.default;
      });
    }
    return initial;
  });

  if (!tool) return null;

  const handleApplyAI = () => {
    if (!user) {
      openAuthModal('signin');
      return;
    }

    if (user.credits < tool.creditsCost) {
      alert(`You need at least ${tool.creditsCost} credits. Please top up your balance.`);
      return;
    }

    setIsProcessing(true);
    setSaveSuccess(false);

    // Simulate AI inference & credit deduction
    setTimeout(() => {
      consumeCredits(tool.creditsCost);
      setIsProcessing(false);
      setHasApplied(true);
    }, 1200);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const objectUrl = URL.createObjectURL(file);
      setSelectedImage(objectUrl);
      setTransformedImage(objectUrl);
      setHasApplied(false);
    }
  };

  const handleSaveProject = () => {
    const newProj: ProjectItem = {
      id: 'proj-' + Math.random().toString(36).substring(2, 9),
      title: `${tool.name} Export`,
      toolId: tool.id,
      toolName: tool.name,
      category: tool.category,
      thumbnail: transformedImage,
      beforeImage: selectedImage,
      afterImage: transformedImage,
      createdAt: 'Just now',
      resolution: '4096 x 3072',
      status: 'completed',
    };
    addProject(newProj);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleDownload = () => {
    const a = document.createElement('a');
    a.href = transformedImage;
    a.download = `lumina-${tool.id}-master.jpg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div
      id="tool-workspace-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-2 sm:p-4 backdrop-blur-xl animate-in fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex h-full max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-white/10 bg-slate-900 shadow-2xl">
        {/* Top Workspace Bar */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-pink-600/30 text-pink-400 border border-pink-500/30">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                {tool.name}
                <span className="rounded-md bg-pink-500/20 px-2 py-0.5 text-[10px] text-pink-300 font-normal">
                  {tool.categoryLabel}
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Lumina Neural Engine • Cost: {tool.creditsCost} {tool.creditsCost === 1 ? 'Credit' : 'Credits'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Workspace Body: Left Preview, Right Controls */}
        <div className="grid flex-1 overflow-y-auto lg:grid-cols-12">
          {/* Left Canvas Preview */}
          <div className="flex flex-col items-center justify-center border-b border-white/10 p-4 sm:p-6 lg:col-span-7 lg:border-b-0 lg:border-r bg-slate-950/60">
            <div className="relative w-full max-w-lg aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              {isProcessing ? (
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-slate-950/90 backdrop-blur-md">
                  <div className="h-12 w-12 animate-spin rounded-full border-4 border-pink-500 border-t-transparent" />
                  <span className="mt-4 text-sm font-semibold text-white">
                    Synthesizing Neural Layers...
                  </span>
                  <span className="mt-1 text-xs text-pink-400">
                    InsForge Tensor Pipeline active
                  </span>
                </div>
              ) : hasApplied ? (
                <InteractiveCompareSlider
                  beforeImage={selectedImage}
                  afterImage={transformedImage}
                  beforeLabel="Original Input"
                  afterLabel={`${tool.name} Output`}
                  badgeText="Interactive Comparison"
                  className="h-full w-full"
                />
              ) : (
                <img
                  src={selectedImage}
                  alt="Original"
                  className="h-full w-full object-cover"
                />
              )}
            </div>

            {/* Photo Preset Selector / Upload helper */}
            <div className="mt-4 flex w-full max-w-lg items-center justify-between gap-2 overflow-x-auto pb-1">
              <label className="flex cursor-pointer items-center gap-1.5 rounded-xl border border-pink-500/40 bg-pink-950/60 px-3 py-1.5 text-xs font-semibold text-pink-300 hover:bg-pink-900/60 shrink-0">
                <UploadCloud className="h-3.5 w-3.5" />
                <span>Upload Custom Photo</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>

              <div className="flex items-center gap-1.5 shrink-0">
                {SAMPLE_INPUT_IMAGES.map((sample, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setSelectedImage(sample.url);
                      setTransformedImage(sample.transformed);
                      setHasApplied(true);
                    }}
                    className={`h-9 w-9 overflow-hidden rounded-lg border transition ${
                      selectedImage === sample.url
                        ? 'border-pink-400 ring-2 ring-pink-500/30'
                        : 'border-white/10 opacity-70 hover:opacity-100'
                    }`}
                    title={sample.name}
                  >
                    <img src={sample.url} alt={sample.name} className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Parameters & Actions Panel */}
          <div className="flex flex-col justify-between p-6 lg:col-span-5 bg-slate-900/90 overflow-y-auto">
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <SlidersHorizontal className="h-4 w-4 text-pink-400" />
                  <span>AI Tuning Parameters</span>
                </div>
                <p className="mt-1 text-xs text-slate-400">
                  {tool.description}
                </p>
              </div>

              {/* Dynamic Parameter Sliders / Selects */}
              {tool.options && tool.options.length > 0 ? (
                <div className="space-y-4">
                  {tool.options.map((opt, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-white/5 bg-slate-950/60 p-3.5"
                    >
                      {opt.type === 'slider' && (
                        <div>
                          <div className="flex items-center justify-between text-xs font-medium text-slate-300 mb-2">
                            <span>{opt.name}</span>
                            <span className="font-bold text-pink-400">
                              {optionValues[opt.name] ?? opt.default}%
                            </span>
                          </div>
                          <input
                            type="range"
                            min={opt.min || 0}
                            max={opt.max || 100}
                            value={optionValues[opt.name] ?? opt.default}
                            onChange={(e) =>
                              setOptionValues({
                                ...optionValues,
                                [opt.name]: Number(e.target.value),
                              })
                            }
                            className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-pink-500"
                          />
                        </div>
                      )}

                      {opt.type === 'select' && (
                        <div>
                          <label className="mb-1.5 block text-xs font-medium text-slate-300">
                            {opt.name}
                          </label>
                          <select
                            value={optionValues[opt.name] ?? opt.default}
                            onChange={(e) =>
                              setOptionValues({
                                ...optionValues,
                                [opt.name]: e.target.value,
                              })
                            }
                            className="w-full rounded-xl border border-white/10 bg-slate-900 py-2 px-3 text-xs text-white outline-none focus:border-pink-500"
                          >
                            {opt.options?.map((subOpt, sidx) => (
                              <option key={sidx} value={subOpt}>
                                {subOpt}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}

                      {opt.type === 'toggle' && (
                        <div className="flex items-center justify-between text-xs font-medium text-slate-300">
                          <span>{opt.name}</span>
                          <button
                            type="button"
                            onClick={() =>
                              setOptionValues({
                                ...optionValues,
                                [opt.name]: !optionValues[opt.name],
                              })
                            }
                            className={`flex h-6 w-11 items-center rounded-full p-1 transition ${
                              optionValues[opt.name] ?? opt.default
                                ? 'bg-pink-600'
                                : 'bg-slate-800'
                            }`}
                          >
                            <div
                              className={`h-4 w-4 rounded-full bg-white shadow-md transition-transform ${
                                optionValues[opt.name] ?? opt.default
                                ? 'translate-x-5'
                                : 'translate-x-0'
                              }`}
                            />
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-white/5 bg-slate-950/60 p-4 text-xs text-slate-400">
                  Default neural model parameters selected for optimal balance.
                </div>
              )}

              {/* Feature Highlights */}
              <div className="rounded-2xl border border-pink-500/20 bg-pink-500/10 p-3.5">
                <div className="text-xs font-semibold text-pink-300 mb-2">
                  Active Neural Pipeline
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-300">
                  {tool.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions Bar */}
            <div className="mt-8 border-t border-white/10 pt-6 space-y-3">
              <button
                id="btn-apply-transform"
                onClick={handleApplyAI}
                disabled={isProcessing}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-pink-600 via-rose-500 to-fuchsia-500 py-3.5 text-sm font-bold text-white shadow-xl shadow-pink-500/25 transition hover:from-pink-500 hover:to-rose-400 active:scale-[0.98] disabled:opacity-50"
              >
                {isProcessing ? (
                  <RefreshCw className="h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="h-4 w-4" />
                )}
                <span>
                  {isProcessing
                    ? 'Processing AI Transform...'
                    : `Apply AI Transformation (${tool.creditsCost} Credits)`}
                </span>
              </button>

              <div className="flex gap-2">
                <button
                  id="btn-save-project"
                  onClick={handleSaveProject}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 py-2.5 text-xs font-semibold text-white transition hover:bg-white/10"
                >
                  <Save className="h-4 w-4 text-pink-400" />
                  <span>{saveSuccess ? 'Saved to Projects!' : 'Save Project'}</span>
                </button>

                <button
                  id="btn-download-master"
                  onClick={handleDownload}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 py-2.5 text-xs font-semibold text-white transition hover:bg-white/10"
                >
                  <Download className="h-4 w-4 text-emerald-400" />
                  <span>Download 4K</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
