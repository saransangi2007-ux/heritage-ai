"use client";

import { useMemo } from "react";
import * as THREE from "three";
import type { ViewerMode } from "./twins";
import { useProceduralTextures } from "./proceduralTextures";

export function HampiModel({ mode }: { mode: ViewerMode }) {
  const isPresent = mode === "present";
  const isCompare = mode === "compare";
  const { graniteTex } = useProceduralTextures();

  const granite = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        map: graniteTex,
        bumpMap: graniteTex,
        bumpScale: 0.1,
        color: "#c4aa8c",
        roughness: 0.88,
        metalness: 0.04,
      }),
    [graniteTex],
  );

  const darkGranite = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        map: graniteTex,
        bumpMap: graniteTex,
        bumpScale: 0.14,
        color: "#7a6a58",
        roughness: 0.92,
        metalness: 0.05,
      }),
    [graniteTex],
  );

  const stuccoWhite = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#f4f0e6",
        roughness: 0.5,
        metalness: 0.01,
      }),
    [],
  );

  const reconMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        map: graniteTex,
        color: isCompare ? "#fbbf24" : "#f0ddc4",
        roughness: isCompare ? 0.25 : 0.6,
        metalness: isCompare ? 0.45 : 0.1,
        clearcoat: isCompare ? 0.8 : 0.2,
        transparent: isCompare,
        opacity: isCompare ? 0.75 : 1.0,
      }),
    [graniteTex, isCompare],
  );

  return (
    <group position={[0, -5, 0]}>
      {/* ── Courtyard Ground Pavement ── */}
      <mesh position={[0, 0.5, 0]} material={granite} castShadow receiveShadow>
        <boxGeometry args={[44, 1, 56]} />
      </mesh>

      {/* ── Scattered Granite Boulders ── */}
      {[
        [-18, 5],
        [20, -8],
        [-15, -20],
        [18, 18],
        [22, 25],
      ].map(([x, z], bi) => (
        <mesh key={`boulder-${bi}`} position={[x, 2, z]} material={darkGranite} castShadow>
          <sphereGeometry args={[2, 12, 12]} />
        </mesh>
      ))}

      {/* ── 9-Tier Gopuram Tower ── */}
      <group position={[0, 1, -18]}>
        <mesh position={[0, 3.5, 0]} material={granite} castShadow receiveShadow>
          <boxGeometry args={[14, 6, 8]} />
        </mesh>
        <mesh position={[0, 2.5, 0]} material={darkGranite}>
          <boxGeometry args={[5, 4, 8.5]} />
        </mesh>
        {Array.from({ length: 9 }).map((_, t) => (
          <mesh key={`gop-${t}`} position={[0, 7 + t * 2.4, 0]} material={t < 6 ? granite : stuccoWhite} castShadow receiveShadow>
            <boxGeometry args={[13.5 - t * 1.3, 2.1, 7.5 - t * 0.65]} />
          </mesh>
        ))}
        <mesh position={[0, 29, 0]} rotation={[0, 0, Math.PI / 2]} material={reconMat} castShadow>
          <cylinderGeometry args={[2.2, 3, 4.5, 8]} />
        </mesh>
      </group>

      {/* ── Stone Chariot Shrine (Garuda Shrine) ── */}
      <group position={[0, 1, 10]}>
        <mesh position={[0, 0.5, 0]} material={granite} castShadow receiveShadow>
          <boxGeometry args={[10, 1, 12]} />
        </mesh>
        <mesh position={[0, 3, 0]} material={granite} castShadow receiveShadow>
          <boxGeometry args={[7.5, 4, 9.5]} />
        </mesh>
        {[-1, 1].map((side) =>
          [-3, 0, 3].map((z, pi) => (
            <mesh key={`pil-${side}-${pi}`} position={[side * 3.85, 3, z]} material={darkGranite} castShadow>
              <boxGeometry args={[0.4, 4, 0.8]} />
            </mesh>
          )),
        )}
        {[0, 1, 2].map((s) => (
          <mesh key={`croof-${s}`} position={[0, 5.5 + s * 1.2, 0]} material={granite} castShadow>
            <boxGeometry args={[7 - s * 1.5, 0.9, 9 - s * 2]} />
          </mesh>
        ))}

        {/* Reconstructed Vimana Pinnacle */}
        {!isPresent && (
          <group>
            <mesh position={[0, 9.5, 0]} material={reconMat} castShadow>
              <cylinderGeometry args={[1.2, 2.5, 3, 4]} />
            </mesh>
            <mesh position={[0, 11.5, 0]} material={reconMat} castShadow>
              <sphereGeometry args={[1, 16, 16]} />
            </mesh>
          </group>
        )}

        {/* 4 Wheels */}
        {[
          [-5.2, -3.5],
          [-5.2, 3.5],
          [5.2, -3.5],
          [5.2, 3.5],
        ].map(([x, z], wi) => (
          <group key={`hw-${wi}`} position={[x, 1.6, z]} rotation={[0, 0, Math.PI / 2]}>
            <mesh material={granite} castShadow>
              <torusGeometry args={[1.5, 0.35, 20, 40]} />
            </mesh>
            <mesh material={darkGranite} castShadow>
              <cylinderGeometry args={[0.5, 0.5, 1.2, 16]} />
            </mesh>
            {Array.from({ length: 8 }).map((_, s) => (
              <mesh key={`ws-${s}`} rotation={[0, (s / 8) * Math.PI * 2, 0]} material={granite} castShadow>
                <boxGeometry args={[0.12, 2.8, 0.12]} />
              </mesh>
            ))}
          </group>
        ))}

        {/* 2 Elephants */}
        {[-2.5, 2.5].map((x, ei) => (
          <group key={`eleph-${ei}`} position={[x, 1.5, 7]}>
            <mesh material={granite} castShadow>
              <boxGeometry args={[1.4, 2.2, 2.8]} />
            </mesh>
            <mesh position={[0, 1.5, 0.9]} material={granite} castShadow>
              <sphereGeometry args={[0.7, 14, 14]} />
            </mesh>
            <mesh position={[0, 0.8, 1.8]} rotation={[0.5, 0, 0]} material={granite} castShadow>
              <cylinderGeometry args={[0.15, 0.25, 1.6, 8]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* ── Ranga Mantapa (Musical Pillars Hall) ── */}
      <group position={[0, 1, -4]}>
        <mesh position={[0, 0.5, 0]} material={granite} castShadow receiveShadow>
          <boxGeometry args={[22, 1, 18]} />
        </mesh>
        {[-8, -4.5, -1, 2.5, 6, 9.5].map((x) =>
          [-6.5, -3, 0.5, 4, 7.5].map((z) => (
            <group key={`rp-${x}-${z}`} position={[x, 3.5, z]}>
              <mesh material={granite} castShadow>
                <cylinderGeometry args={[0.3, 0.4, 5, 16]} />
              </mesh>
              <mesh position={[0, 2.8, 0]} material={darkGranite}>
                <boxGeometry args={[0.8, 0.3, 0.8]} />
              </mesh>
            </group>
          )),
        )}
        <mesh position={[0, 6.3, 0]} material={granite} castShadow>
          <boxGeometry args={[22.5, 0.5, 18.5]} />
        </mesh>
      </group>
    </group>
  );
}
