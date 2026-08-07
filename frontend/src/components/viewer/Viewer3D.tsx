"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import type { MutableRefObject } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Html, OrbitControls, ContactShadows } from "@react-three/drei";
import {
  Box,
  Clapperboard,
  Focus,
  Loader2,
  Maximize2,
  Minimize2,
  RefreshCw,
  Sun as SunIcon,
  X,
  Zap,
} from "lucide-react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { KonarkModel } from "./KonarkModel";
import { NalandaModel } from "./NalandaModel";
import { TajMahalModel } from "./TajMahalModel";
import { HampiModel } from "./HampiModel";
import { TWINS, getTwin } from "./twins";
import type { TwinConfig, TwinHotspot, ViewerMode } from "./twins";

const cls = (...parts: (string | false | null | undefined)[]): string =>
  parts.filter(Boolean).join(" ");

function HotspotMarker({ hotspot, onClick }: { hotspot: TwinHotspot; onClick: () => void }) {
  return (
    <Html position={hotspot.position} center distanceFactor={13} zIndexRange={[20, 0]}>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        className="pointer-events-auto flex cursor-pointer flex-col items-center gap-1 outline-none"
        aria-label={`Read the evidence behind ${hotspot.name}`}
      >
        <span className="relative flex h-5 w-5 items-center justify-center rounded-full border border-gold-200/90 bg-gold-400 shadow-[0_0_14px_rgba(189,147,55,0.85)]">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-300/40" />
          <span className="relative h-1.5 w-1.5 rounded-full bg-ink-950" />
        </span>
        <span className="whitespace-nowrap rounded-full bg-ink-950/85 px-2 py-0.5 text-[9px] font-semibold text-gold-200 ring-1 ring-gold-300/30 backdrop-blur">
          {hotspot.name}
        </span>
      </button>
    </Html>
  );
}

function Scene({
  twin,
  mode,
  light,
  autoRotate,
  controlsRef,
  tourIndex,
  advanceTour,
  endTour,
  onSelectHotspot,
}: {
  twin: TwinConfig;
  mode: ViewerMode;
  light: number;
  autoRotate: boolean;
  controlsRef: MutableRefObject<OrbitControlsImpl | null>;
  tourIndex: number | null;
  advanceTour: (i: number) => void;
  endTour: () => void;
  onSelectHotspot: (h: TwinHotspot | null) => void;
}) {
  const { camera } = useThree();
  const anim = useRef<{ raf: number; timeout: number }>({ raf: 0, timeout: 0 });

  const cancel = useCallback(() => {
    cancelAnimationFrame(anim.current.raf);
    window.clearTimeout(anim.current.timeout);
    anim.current = { raf: 0, timeout: 0 };
  }, []);

  const flyTo = useCallback(
    (pos: [number, number, number], target: [number, number, number], done?: () => void) => {
      cancel();
      if (!pos || !target) return;
      const fromP = camera.position.clone();
      const toP = new THREE.Vector3(...pos);
      const fromT = controlsRef.current?.target
        ? controlsRef.current.target.clone()
        : new THREE.Vector3(...(twin?.defaultTarget ?? [0, 0, 0]));
      const toT = new THREE.Vector3(...target);
      const dur = 2100;
      const start = performance.now();
      const step = (t: number) => {
        const k = Math.min(1, (t - start) / dur);
        const e = 1 - Math.pow(1 - k, 3);
        camera.position.lerpVectors(fromP, toP, e);
        if (controlsRef.current && controlsRef.current.target) {
          controlsRef.current.target.lerpVectors(fromT, toT, e);
          controlsRef.current.update();
        }
        if (k < 1) anim.current.raf = requestAnimationFrame(step);
        else done?.();
      };
      anim.current.raf = requestAnimationFrame(step);
    },
    [camera, controlsRef, cancel, twin],
  );

  // cinematic intro frame
  useEffect(() => {
    if (twin?.introFrom) camera.position.set(...twin.introFrom);
    if (twin?.defaultTarget && controlsRef.current?.target) {
      controlsRef.current.target.set(...twin.defaultTarget);
      controlsRef.current.update();
    }
    if (twin?.defaultPosition && twin?.defaultTarget) {
      flyTo(twin.defaultPosition, twin.defaultTarget);
    }
    return cancel;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [twin]);

  // guided tour
  useEffect(() => {
    if (tourIndex === null || !twin?.tour) return;
    const stop = twin.tour[tourIndex];
    if (!stop || !stop.position || !stop.target) return;
    flyTo(stop.position, stop.target, () => {
      anim.current.timeout = window.setTimeout(() => {
        if (tourIndex + 1 < (twin.tour?.length ?? 0)) advanceTour(tourIndex + 1);
        else endTour();
      }, 2400);
    });
    return cancel;
  }, [tourIndex, twin, flyTo, advanceTour, endTour, cancel]);

  // reset camera event
  useEffect(() => {
    const reset = () => flyTo(twin.defaultPosition, twin.defaultTarget);
    window.addEventListener("ha-reset-camera", reset);
    return () => {
      window.removeEventListener("ha-reset-camera", reset);
      cancel();
    };
  }, [flyTo, twin, cancel]);

  const showAnnotations = mode === "reconstructed" || mode === "compare";

  return (
    <>
      <color attach="background" args={["#070a12"]} />
      <fog attach="fog" args={["#070a12", 35, 110]} />
      <ambientLight intensity={0.4} color="#f4ebe0" />
      <directionalLight
        position={[24, 38, 18]}
        intensity={light * 1.8}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-bias={-0.0001}
        color="#fff6e0"
      />
      <directionalLight position={[-20, 16, -18]} intensity={light * 0.45} color="#ffe4c8" />
      <directionalLight position={[0, 25, -30]} intensity={light * 0.6} color="#7090b8" />
      <pointLight position={[0, 12, 0]} intensity={light * 0.3} color="#f0ddb0" />

      <ContactShadows position={[0, -4.95, 0]} opacity={0.6} scale={50} blur={2.2} far={12} />

      <OrbitControls
        ref={controlsRef}
        enableDamping
        dampingFactor={0.08}
        autoRotate={autoRotate}
        autoRotateSpeed={0.9}
        minDistance={twin.minDistance}
        maxDistance={twin.maxDistance}
        maxPolarAngle={Math.PI / 2.05}
        target={twin.defaultTarget}
      />
      {twin.model === "nalanda" ? (
        <NalandaModel mode={mode} />
      ) : twin.model === "taj" ? (
        <TajMahalModel mode={mode} />
      ) : twin.model === "hampi" ? (
        <HampiModel mode={mode} />
      ) : (
        <KonarkModel mode={mode} />
      )}

      {showAnnotations &&
        twin.hotspots.map((h) => <HotspotMarker key={h.id} hotspot={h} onClick={() => onSelectHotspot(h)} />)}
    </>
  );
}

const LOADING_STEPS = [
  "Loading geometry",
  "Compiling materials",
  "Warming environment",
  "Placing annotations",
];

export function Viewer3D({ monumentId = "konark" }: { monumentId?: string }) {
  const twin = getTwin(monumentId) ?? TWINS.konark;
  const wrapRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  const [mode, setMode] = useState<ViewerMode>("reconstructed");
  const [light, setLight] = useState(1.4);
  const [autoRotate, setAutoRotate] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const [selected, setSelected] = useState<TwinHotspot | null>(null);
  const [tourIndex, setTourIndex] = useState<number | null>(null);
  const [preparing, setPreparing] = useState(true);
  const [preparingHidden, setPreparingHidden] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);

  // branded loading sequence
  useEffect(() => {
    let s = 0;
    const iv = window.setInterval(() => {
      s += 1;
      setLoadingStep(Math.min(s, LOADING_STEPS.length));
      if (s >= LOADING_STEPS.length) {
        window.clearInterval(iv);
        window.setTimeout(() => setPreparing(false), 160);
      }
    }, 430);
    return () => window.clearInterval(iv);
  }, [monumentId]);

  useEffect(() => {
    if (!preparing) {
      const t = window.setTimeout(() => setPreparingHidden(true), 700);
      return () => window.clearTimeout(t);
    }
  }, [preparing]);

  // reset transient state when the monument changes
  useEffect(() => {
    setMode("reconstructed");
    setTourIndex(null);
    setSelected(null);
    setLoadingStep(0);
  }, [monumentId]);

  const reset = () => {
    setTourIndex(null);
    setSelected(null);
    window.dispatchEvent(new CustomEvent("ha-reset-camera"));
  };

  const setViewMode = (m: ViewerMode) => {
    setMode(m);
    setTourIndex(null);
    if (m === "present") setSelected(null);
  };

  const startTour = () => {
    setSelected(null);
    setTourIndex(0);
  };

  const advanceTour = useCallback((i: number) => setTourIndex(i), []);
  const endTour = useCallback(() => setTourIndex(null), []);

  const toggleFullscreen = () => {
    const el = wrapRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
      setFullscreen(false);
    } else {
      void el.requestFullscreen();
      setFullscreen(true);
    }
  };

  const MODES: { id: ViewerMode; label: string }[] = [
    { id: "present", label: "Present" },
    { id: "reconstructed", label: "Reconstructed" },
    { id: "compare", label: "Compare" },
  ];

  return (
    <div
      ref={wrapRef}
      className="relative h-[560px] overflow-hidden rounded-2xl border border-sand-100/10 bg-ink-900 md:h-[640px]"
    >
      <Canvas
        key={monumentId}
        shadows
        dpr={[1, 2]}
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.15 }}
        camera={{ position: twin.introFrom, fov: 45 }}
      >
        <Suspense fallback={null}>
          <Scene
            twin={twin}
            mode={mode}
            light={light}
            autoRotate={autoRotate}
            controlsRef={controlsRef}
            tourIndex={tourIndex}
            advanceTour={advanceTour}
            endTour={endTour}
            onSelectHotspot={(h) => setSelected(h ?? selected)}
          />
        </Suspense>
      </Canvas>

      {/* ===== mode switch ===== */}
      <div className="absolute left-1/2 top-3 z-20 flex -translate-x-1/2 items-center gap-1 rounded-full border border-gold-400/30 bg-black/90 p-1.5 backdrop-blur-md shadow-lg">
        {MODES.map((m) => (
          <button
            key={m.id}
            onClick={() => setViewMode(m.id)}
            className={cls(
              "cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition-all shadow-sm",
              mode === m.id
                ? "bg-gold-400 text-black shadow-gold-400/20"
                : "text-sand-100 hover:bg-white/10 hover:text-white",
            )}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* ===== top bar ===== */}
      <div className="absolute left-3 right-3 top-16 z-20 flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 rounded-full bg-terra-500 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white shadow-md backdrop-blur">
          <Zap size={13} /> Demo digital twin
        </span>
        <div className="flex flex-wrap gap-2">
          {tourIndex !== null ? (
            <span className="flex items-center gap-2 rounded-full border border-gold-400/60 bg-gold-400/20 px-3.5 py-1.5 text-xs font-bold text-gold-200 backdrop-blur-md shadow-md">
              <Clapperboard size={14} />
              Tour {tourIndex + 1} / {twin.tour.length}
              <button onClick={endTour} className="cursor-pointer underline font-bold text-gold-100 hover:text-white">
                End
              </button>
            </span>
          ) : (
            <button
              onClick={startTour}
              className="flex cursor-pointer items-center gap-1.5 rounded-full border border-gold-400/40 bg-black/80 px-3.5 py-1.5 text-xs font-semibold text-gold-300 backdrop-blur hover:bg-gold-400/20 hover:text-gold-100 transition-colors shadow-md"
            >
              <Clapperboard size={14} /> Cinematic tour
            </button>
          )}
          <button
            onClick={() => setAutoRotate((v) => !v)}
            className={cls(
              "flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold backdrop-blur shadow-md transition-colors",
              autoRotate
                ? "border-gold-400/60 bg-gold-400/20 text-gold-200"
                : "border-sand-100/30 bg-black/80 text-sand-100 hover:text-white",
            )}
          >
            <SunIcon size={14} /> Auto-rotate {autoRotate ? "on" : "off"}
          </button>
          <button
            onClick={toggleFullscreen}
            className="flex cursor-pointer items-center gap-1.5 rounded-full border border-sand-100/30 bg-black/80 px-3.5 py-1.5 text-xs font-semibold text-sand-100 backdrop-blur hover:border-gold-400/50 hover:text-white transition-colors shadow-md"
          >
            {fullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            {fullscreen ? "Exit" : "Fullscreen"}
          </button>
        </div>
      </div>

      {/* ===== bottom bar ===== */}
      <div className="absolute bottom-3 left-3 right-3 z-20 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 rounded-full border border-sand-100/20 bg-black/85 px-4 py-2 backdrop-blur-md shadow-md">
          <SunIcon size={15} className="text-gold-300" />
          <input
            type="range"
            min={0.3}
            max={2.6}
            step={0.05}
            value={light}
            onChange={(e) => setLight(Number(e.target.value))}
            className="h-1.5 w-28 cursor-pointer appearance-none rounded-full bg-sand-100/30 accent-[#fbbf24]"
            aria-label="Lighting intensity"
          />
          <span className="text-xs font-semibold text-sand-100">Lighting</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={reset}
            className="flex cursor-pointer items-center gap-1.5 rounded-full border border-sand-100/25 bg-black/85 px-3.5 py-2 text-xs font-semibold text-sand-100 backdrop-blur hover:border-gold-400/60 hover:text-white shadow-md"
          >
            <RefreshCw size={14} /> Reset camera
          </button>
          <button
            onClick={toggleFullscreen}
            className="flex cursor-pointer items-center gap-1.5 rounded-full bg-gold-400 px-4 py-2 text-xs font-bold text-black hover:bg-gold-300 shadow-md transition-colors"
          >
            <Focus size={14} /> Fullscreen
          </button>
        </div>
      </div>

      {/* ===== hint + disclaimer ===== */}
      <div className="pointer-events-none absolute bottom-16 left-3 hidden max-w-xs z-20 md:block">
        <div className="rounded-xl border border-gold-400/30 bg-black/90 p-3.5 text-xs leading-relaxed text-sand-100 backdrop-blur-md shadow-xl">
          <span className="font-bold text-gold-300">Drag</span> to rotate ·{" "}
          <span className="font-bold text-gold-300">Scroll</span> to zoom ·{" "}
          <span className="font-bold text-gold-300">Right-drag</span> to pan.
          {mode !== "present" && (
            <span className="mt-1.5 block font-medium text-sand-200">
              Tap a gold marker to read the evidence behind that component.
            </span>
          )}
          <div className="mt-2 text-[11px] leading-normal text-sand-300 border-t border-sand-100/15 pt-1.5">{twin.disclaimer}</div>
        </div>
      </div>

      {/* ===== selected hotspot card ===== */}
      {selected && (
        <div className="absolute bottom-16 right-3 z-30 w-80 max-w-[calc(100%-1.5rem)] rounded-xl border border-gold-400/40 bg-black/90 p-4 shadow-2xl backdrop-blur-md">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-gold-300">Evidence · {selected.evidenceLevel}</div>
              <h4 className="mt-0.5 font-serif text-lg font-semibold leading-snug text-sand-50">{selected.name}</h4>
            </div>
            <button
              onClick={() => setSelected(null)}
              className="cursor-pointer rounded-full p-1 text-sand-300 hover:text-white"
              aria-label="Close evidence card"
            >
              <X size={16} />
            </button>
          </div>
          <div className="mt-2.5 flex items-center gap-2">
            <span
              className={cls(
                "rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider",
                selected.evidenceLevel === "Verified"
                  ? "bg-emerald-950/90 text-emerald-300 border border-emerald-500/40"
                  : selected.evidenceLevel === "Inferred"
                    ? "bg-amber-950/90 text-amber-300 border border-amber-500/40"
                    : "bg-rose-950/90 text-rose-300 border border-rose-500/40",
              )}
            >
              {selected.evidenceLevel}
            </span>
            <span className="rounded-full bg-sand-100/15 px-2.5 py-0.5 text-[10px] font-semibold text-sand-100 border border-sand-100/20">
              {selected.confidence}% confidence
            </span>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-sand-100">{selected.function}</p>
          <p className="mt-2 text-[11px] leading-relaxed text-sand-200">
            <span className="font-semibold text-gold-300">Condition — </span>
            {selected.condition}
          </p>
          <p className="mt-2 text-[11px] leading-relaxed text-sand-200">
            <span className="font-semibold text-gold-300">Evidence — </span>
            {selected.evidence}
          </p>
        </div>
      )}

      {/* ===== loading overlay ===== */}
      <div
        className={cls(
          "absolute inset-0 z-40 flex flex-col items-center justify-center bg-ink-950/95 text-center transition-opacity duration-700",
          preparingHidden ? "pointer-events-none opacity-0" : "opacity-100",
        )}
      >
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-gold-400">
          <Box size={14} /> HeritageAI
        </div>
        <h3 className="mt-3 font-serif text-2xl text-sand-50 md:text-3xl">Preparing Digital Twin</h3>
        <p className="mt-2 max-w-sm text-sm text-sand-400">
          Assembling the {twin.shortName} reconstruction, materials and evidence annotations…
        </p>
        <ul className="mt-5 space-y-1.5 text-left text-sm">
          {LOADING_STEPS.map((s, i) => (
            <li
              key={s}
              className={cls(
                "flex items-center gap-2 transition-colors",
                i <= loadingStep ? "text-sand-200" : "text-sand-500",
              )}
            >
              {i < loadingStep ? (
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-gold-400 text-[9px] text-ink-950">✓</span>
              ) : i === loadingStep ? (
                <Loader2 size={15} className="animate-spin text-gold-300" />
              ) : (
                <span className="h-4 w-4 rounded-full border border-sand-100/20" />
              )}
              {s}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Viewer3D;
