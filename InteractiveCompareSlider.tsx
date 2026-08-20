import React, { useState, useRef, useCallback } from 'react';
import { Sparkles, SlidersHorizontal } from 'lucide-react';

interface InteractiveCompareSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
  initialPosition?: number;
  showBadge?: boolean;
  badgeText?: string;
}

export const InteractiveCompareSlider: React.FC<InteractiveCompareSliderProps> = ({
  beforeImage,
  afterImage,
  beforeLabel = 'Original Input',
  afterLabel = 'AI Studio Master',
  className = '',
  initialPosition = 50,
  showBadge = true,
  badgeText = 'AI Enhanced',
}) => {
  const [sliderPos, setSliderPos] = useState(initialPosition);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback(
    (clientX: number) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
      setSliderPos(percentage);
    },
    []
  );

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging || e.buttons === 1) {
      handleMove(e.clientX);
    }
  };

  return (
    <div
      ref={containerRef}
      id="compare-slider-container"
      className={`relative select-none overflow-hidden rounded-2xl border border-white/10 bg-slate-950 shadow-2xl ${className}`}
      onMouseDown={(e) => {
        setIsDragging(true);
        handleMove(e.clientX);
      }}
      onMouseUp={() => setIsDragging(false)}
      onMouseLeave={() => setIsDragging(false)}
      onMouseMove={handleMouseMove}
      onTouchStart={(e) => {
        setIsDragging(true);
        if (e.touches.length > 0) handleMove(e.touches[0].clientX);
      }}
      onTouchEnd={() => setIsDragging(false)}
      onTouchMove={handleTouchMove}
    >
      {/* After Image (Full background) */}
      <img
        src={afterImage}
        alt={afterLabel}
        className="pointer-events-none h-full w-full object-cover"
        loading="lazy"
      />

      {/* Before Image (Clipped overlay) */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ width: `${sliderPos}%` }}
      >
        <img
          src={beforeImage}
          alt={beforeLabel}
          className="pointer-events-none absolute top-0 left-0 h-full max-w-none object-cover"
          style={{
            width: containerRef.current ? `${containerRef.current.offsetWidth}px` : '100%',
          }}
          loading="lazy"
        />
        {/* Subtle dark tint gradient on before side for contrast */}
        <div className="absolute inset-0 bg-slate-950/20" />
      </div>

      {/* Split Divider Line */}
      <div
        className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-white/90 shadow-[0_0_12px_rgba(255,255,255,0.8)]"
        style={{ left: `${sliderPos}%` }}
      >
        {/* Handle Button */}
        <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-slate-900/90 text-white shadow-xl backdrop-blur-md transition-transform hover:scale-110">
          <SlidersHorizontal className="h-4 w-4 rotate-90 text-pink-400" />
        </div>
      </div>

      {/* Badges & Labels */}
      <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 rounded-full border border-white/10 bg-slate-900/80 px-3 py-1 text-xs font-medium text-slate-300 backdrop-blur-md">
        <span>{beforeLabel}</span>
      </div>

      <div className="pointer-events-none absolute top-4 right-4 flex items-center gap-1.5 rounded-full border border-pink-500/30 bg-pink-950/80 px-3 py-1 text-xs font-semibold text-pink-200 backdrop-blur-md">
        <Sparkles className="h-3 w-3 text-pink-400" />
        <span>{afterLabel}</span>
      </div>

      {showBadge && (
        <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-slate-950/75 px-3 py-1 text-[11px] font-medium tracking-wide text-slate-400 backdrop-blur-md">
          {badgeText} • Drag Slider
        </div>
      )}
    </div>
  );
};
