'use client';

import React from 'react';
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Maximize, RotateCcw, Sun, Hexagon, Box, Layers, Play, Pause, Sparkles, Moon, Sunset, Landmark, Flame } from 'lucide-react';

interface ViewerControlsProps {
  timeState: number;
  setTimeState: (val: number) => void;
  viewMode: 'solid' | 'wireframe' | 'xray' | 'points';
  setViewMode: (mode: 'solid' | 'wireframe' | 'xray' | 'points') => void;
  ambientLight: number;
  setAmbientLight: (val: number) => void;
  autoRotate: boolean;
  setAutoRotate: (val: boolean | ((prev: boolean) => boolean)) => void;
  envPreset: 'museum' | 'sunset' | 'city' | 'night';
  setEnvPreset: (preset: 'museum' | 'sunset' | 'city' | 'night') => void;
  spotlightOn: boolean;
  setSpotlightOn: (val: boolean | ((prev: boolean) => boolean)) => void;
  onResetCamera: () => void;
}

export default function ViewerControls({
  timeState,
  setTimeState,
  viewMode,
  setViewMode,
  ambientLight,
  setAmbientLight,
  autoRotate,
  setAutoRotate,
  envPreset,
  setEnvPreset,
  spotlightOn,
  setSpotlightOn,
  onResetCamera
}: ViewerControlsProps) {

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  return (
    <div className="absolute bottom-4 left-4 right-4 bg-stone-950/90 border border-stone-800/90 backdrop-blur-xl rounded-2xl p-4 flex flex-col lg:flex-row items-center justify-between gap-4 shadow-2xl z-20">
      
      {/* 3D Reconstruction Time Slider */}
      <div className="flex-1 w-full max-w-md flex items-center gap-3">
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => setTimeState(0)}
          className={`text-xs h-8 px-3 rounded-lg font-mono ${timeState === 0 ? 'bg-stone-800 text-sand border-stone-600' : 'bg-transparent text-stone-400 border-stone-800'}`}
        >
          2024 Ruins
        </Button>
        
        <div className="flex-1 flex flex-col gap-1">
          <Slider 
            value={[timeState]} 
            min={0} 
            max={100} 
            step={1} 
            onValueChange={(vals) => setTimeState(Array.isArray(vals) ? vals[0] : vals)}
            className="w-full cursor-pointer [&>span:first-child]:bg-stone-800 [&_[role=slider]]:bg-terracotta [&_[role=slider]]:border-terracotta"
          />
          <div className="flex justify-between text-[10px] text-stone-400 font-mono tracking-wider">
            <span>Ruins State</span>
            <span>AI Reconstructed</span>
          </div>
        </div>

        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => setTimeState(100)}
          className={`text-xs h-8 px-3 rounded-lg font-mono ${timeState === 100 ? 'bg-terracotta/20 text-terracotta border-terracotta/50' : 'bg-transparent text-stone-400 border-stone-800'}`}
        >
          AI 3D Twin
        </Button>
      </div>

      <div className="h-8 w-px bg-stone-800 hidden lg:block"></div>

      {/* 3D Visualization Modes & Environment Lighting Controls */}
      <div className="flex flex-wrap items-center gap-2">

        {/* Museum Exhibition Lighting Presets */}
        <div className="flex bg-stone-900 rounded-lg p-1 border border-stone-800/80">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger 
                className={`h-7 px-2.5 rounded-md text-xs flex items-center gap-1.5 transition-colors ${envPreset === 'museum' ? 'bg-gold/20 text-gold border border-gold/40 font-semibold' : 'text-stone-400 hover:text-stone-200'}`}
                onClick={() => setEnvPreset('museum')}
              >
                <Landmark className="w-3.5 h-3.5 text-gold" /> Museum Studio
              </TooltipTrigger>
              <TooltipContent className="bg-navy border-stone-800 text-sand">Museum Gallery Studio Spotlights</TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger 
                className={`h-7 px-2.5 rounded-md text-xs flex items-center gap-1.5 transition-colors ${envPreset === 'sunset' ? 'bg-amber-950/80 text-amber-300 border border-amber-800/50' : 'text-stone-400 hover:text-stone-200'}`}
                onClick={() => setEnvPreset('sunset')}
              >
                <Sunset className="w-3.5 h-3.5" /> Golden Hour
              </TooltipTrigger>
              <TooltipContent className="bg-navy border-stone-800 text-sand">Warm Sunset Sunlight</TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger 
                className={`h-7 px-2.5 rounded-md text-xs flex items-center gap-1.5 transition-colors ${envPreset === 'night' ? 'bg-indigo-950/80 text-indigo-300 border border-indigo-800/50' : 'text-stone-400 hover:text-stone-200'}`}
                onClick={() => setEnvPreset('night')}
              >
                <Moon className="w-3.5 h-3.5 text-indigo-400" /> Starlight
              </TooltipTrigger>
              <TooltipContent className="bg-navy border-stone-800 text-sand">Cool Midnight Gallery Atmosphere</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>

        {/* Studio Spotlight Toggle */}
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger 
              className={`h-9 px-3 bg-stone-900 border border-stone-800 hover:bg-stone-800 text-xs rounded-lg inline-flex items-center gap-1.5 transition-colors ${spotlightOn ? 'text-amber-300 border-amber-800/60 bg-stone-800' : 'text-stone-400'}`}
              onClick={() => setSpotlightOn((prev: boolean) => !prev)}
            >
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <span>Studio Spot</span>
            </TooltipTrigger>
            <TooltipContent className="bg-navy border-stone-800 text-sand">Toggle Museum Exhibition Key Spotlight</TooltipContent>
          </Tooltip>
        </TooltipProvider>

        {/* 3D Rendering Shaders */}
        <div className="flex bg-stone-900 rounded-lg p-1 border border-stone-800/80">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger 
                className={`h-7 w-7 rounded-md inline-flex items-center justify-center transition-colors ${viewMode === 'solid' ? 'bg-stone-800 text-sand' : 'text-stone-400 hover:text-stone-200'}`}
                onClick={() => setViewMode('solid')}
              >
                <Box className="w-3.5 h-3.5" />
              </TooltipTrigger>
              <TooltipContent className="bg-navy border-stone-800 text-sand">Solid Photorealistic PBR</TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger 
                className={`h-7 w-7 rounded-md inline-flex items-center justify-center transition-colors ${viewMode === 'wireframe' ? 'bg-stone-800 text-sand' : 'text-stone-400 hover:text-stone-200'}`}
                onClick={() => setViewMode('wireframe')}
              >
                <Hexagon className="w-3.5 h-3.5" />
              </TooltipTrigger>
              <TooltipContent className="bg-navy border-stone-800 text-sand">3D Structural Wireframe</TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger 
                className={`h-7 w-7 rounded-md inline-flex items-center justify-center transition-colors ${viewMode === 'xray' ? 'bg-stone-800 text-sand' : 'text-stone-400 hover:text-stone-200'}`}
                onClick={() => setViewMode('xray')}
              >
                <Layers className="w-3.5 h-3.5" />
              </TooltipTrigger>
              <TooltipContent className="bg-navy border-stone-800 text-sand">X-Ray Transparency</TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger 
                className={`h-7 w-7 rounded-md inline-flex items-center justify-center transition-colors ${viewMode === 'points' ? 'bg-indigo-900 text-cyan-300' : 'text-stone-400 hover:text-stone-200'}`}
                onClick={() => setViewMode('points')}
              >
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              </TooltipTrigger>
              <TooltipContent className="bg-navy border-stone-800 text-sand">3D Point-Cloud LiDAR Scan</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>

        {/* 3D Auto Rotate */}
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger 
              className={`h-9 px-3 bg-stone-900 border border-stone-800 hover:bg-stone-800 text-xs rounded-lg inline-flex items-center gap-1.5 transition-colors ${autoRotate ? 'text-cyan-400 border-cyan-800/60 bg-stone-800' : 'text-stone-300'}`}
              onClick={() => setAutoRotate((prev: boolean) => !prev)}
            >
              {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>Orbit 3D</span>
            </TooltipTrigger>
            <TooltipContent className="bg-navy border-stone-800 text-sand">Toggle Museum 3D Auto Rotation</TooltipContent>
          </Tooltip>
        </TooltipProvider>

        {/* Reset Camera */}
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger 
              className="h-9 w-9 bg-stone-900 border border-stone-800 hover:bg-stone-800 text-stone-300 rounded-lg inline-flex items-center justify-center transition-colors"
              onClick={onResetCamera}
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </TooltipTrigger>
            <TooltipContent className="bg-navy border-stone-800 text-sand">Reset Exhibit Camera</TooltipContent>
          </Tooltip>
        </TooltipProvider>

        {/* Fullscreen */}
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger 
              className="h-9 w-9 bg-stone-900 border border-stone-800 hover:bg-stone-800 text-stone-300 rounded-lg inline-flex items-center justify-center transition-colors"
              onClick={toggleFullscreen}
            >
              <Maximize className="w-3.5 h-3.5" />
            </TooltipTrigger>
            <TooltipContent className="bg-navy border-stone-800 text-sand">Toggle Fullscreen Mode</TooltipContent>
          </Tooltip>
        </TooltipProvider>

      </div>
    </div>
  );
}
