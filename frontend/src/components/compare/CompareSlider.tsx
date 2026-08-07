'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';

interface CompareSliderProps {
  beforeLabel?: string;
  afterLabel?: string;
  beforeImage?: string;
  afterImage?: string;
}

export default function CompareSlider({
  beforeLabel = "Current Ruins",
  afterLabel = "AI Reconstruction",
  beforeImage = "/images/konark-hero.jpg",
  afterImage = "/images/konark-reconstruction.jpg"
}: CompareSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percentage = (x / rect.width) * 100;
    setSliderPosition(percentage);
  }, []);

  const onMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  }, [isDragging, handleMove]);

  const onTouchMove = useCallback((e: TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  }, [isDragging, handleMove]);

  const stopDragging = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', stopDragging);
      window.addEventListener('touchmove', onTouchMove);
      window.addEventListener('touchend', stopDragging);
    } else {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', stopDragging);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', stopDragging);
    }
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', stopDragging);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', stopDragging);
    };
  }, [isDragging, onMouseMove, onTouchMove, stopDragging]);

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-[600px] overflow-hidden rounded-xl bg-stone-900 select-none cursor-ew-resize border border-stone-800"
      onMouseDown={(e) => {
        setIsDragging(true);
        handleMove(e.clientX);
      }}
      onTouchStart={(e) => {
        setIsDragging(true);
        handleMove(e.touches[0].clientX);
      }}
    >
      {/* Before Image (Ruins) - Full Width underneath */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <img 
          src={beforeImage} 
          alt={beforeLabel} 
          className="w-full h-full object-cover filter brightness-90 saturate-90" 
        />
      </div>
      
      {/* Before Label Overlay */}
      <div className="absolute top-6 left-6 z-10 bg-black/60 backdrop-blur-md text-sand font-serif px-4 py-2 rounded-lg border border-stone-800 text-sm pointer-events-none">
        {beforeLabel}
      </div>

      {/* After Image (Reconstruction) - Clipped */}
      <div 
        className="absolute inset-0 h-full overflow-hidden"
        style={{ clipPath: `inset(0 0 0 ${sliderPosition}%)` }}
      >
        <img 
          src={afterImage} 
          alt={afterLabel} 
          className="w-full h-full object-cover" 
        />
      </div>

      {/* After Label Overlay */}
      <div className="absolute top-6 right-6 z-10 bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded text-sm pointer-events-none">
        {afterLabel}
      </div>

      {/* Slider Divider */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize hover:bg-sand transition-colors z-20 shadow-[0_0_10px_rgba(0,0,0,0.5)] flex items-center justify-center"
        style={{ left: `calc(${sliderPosition}% - 2px)` }}
      >
        <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg -ml-3.5">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-stone-900">
            <path d="M15 18l-6-6 6-6" />
            <path d="M9 18l6-6-6-6" />
          </svg>
        </div>
      </div>
      
      {/* Disclaimer */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-10 bg-black/60 backdrop-blur text-stone-300 text-xs py-2 px-4 rounded-full pointer-events-none text-center whitespace-nowrap">
        Interactive visualization. Reconstruction is probabilistic.
      </div>
    </div>
  );
}
