'use client';

import { useRef, useState, useEffect, useCallback } from 'react';

interface BeforeAfterProps {
  beforeSrc: string;
  afterSrc: string;
  alt?: string;
}

export default function BeforeAfter({ beforeSrc, afterSrc, alt = 'До и после уборки' }: BeforeAfterProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [autoAnimate, setAutoAnimate] = useState(true);

  // Auto-animation on load
  useEffect(() => {
    if (!autoAnimate) return;
    let frame: number;
    let start: number;
    const duration = 2000;

    const animate = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = (timestamp - start) / duration;

      if (progress < 1) {
        const t = progress;
        const pos = t < 0.5
          ? 80 - 60 * (2 * t)
          : 20 + 30 * ((t - 0.5) * 2);
        setPosition(pos);
        frame = requestAnimationFrame(animate);
      } else {
        setPosition(50);
        setAutoAnimate(false);
      }
    };

    const timer = setTimeout(() => {
      frame = requestAnimationFrame(animate);
    }, 800);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, [autoAnimate]);

  const updatePosition = useCallback((clientX: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setPosition(percent);
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    setHasInteracted(true);
    setAutoAnimate(false);
    updatePosition(e.clientX);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-video rounded-3xl overflow-hidden cursor-col-resize select-none touch-none shadow-premium-lg border border-white/20"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      role="slider"
      aria-label={alt}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
    >
      {/* After (clean) - full width background */}
      <div className="absolute inset-0">
        <img
          src={afterSrc}
          alt="После уборки"
          className="w-full h-full object-cover"
          draggable={false}
        />
      </div>

      {/* Before (dirty) - clipped */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src={beforeSrc}
          alt="До уборки"
          className="w-full h-full object-cover"
          draggable={false}
        />
      </div>

      {/* Divider line */}
      <div
        className="absolute top-0 bottom-0 w-[2px] bg-white/80 z-10"
        style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
      >
        {/* Handle */}
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-2xl bg-white shadow-premium-lg flex items-center justify-center border border-white/50 transition-transform duration-200 ${isDragging ? 'scale-110' : ''}`}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-accent">
            <path d="M6 10L2 10M2 10L5 7M2 10L5 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M14 10L18 10M18 10L15 7M18 10L15 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>

      {/* Labels */}
      <div className="absolute top-4 left-4 px-3.5 py-1.5 glass-dark rounded-xl text-white text-xs font-bold z-10 tracking-wide">
        До
      </div>
      <div className="absolute top-4 right-4 px-3.5 py-1.5 bg-accent/90 backdrop-blur-sm rounded-xl text-white text-xs font-bold z-10 tracking-wide">
        После
      </div>

      {/* Hint */}
      {!hasInteracted && !autoAnimate && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-5 py-2.5 glass rounded-xl text-text text-xs font-bold z-10 animate-pulse-soft border border-white/50">
          ← Проведите для сравнения →
        </div>
      )}
    </div>
  );
}
