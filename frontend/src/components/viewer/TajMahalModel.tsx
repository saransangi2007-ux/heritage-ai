"use client";

import { useMemo } from "react";
import * as THREE from "three";
import type { ViewerMode } from "./twins";
import { useProceduralTextures } from "./proceduralTextures";

function useOnionDomeGeometry(radiusTop: number, height: number, segments = 64): THREE.LatheGeometry {
  return useMemo(() => {
    const pts: THREE.Vector2[] = [];
    const N = 56;
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const angle = t * Math.PI;
      const bulge = Math.sin(angle) * (1 + 0.35 * Math.sin(angle * 2));
      const r = radiusTop * bulge * 0.72;
      const y = t * height;
      pts.push(new THREE.Vector2(Math.max(r, 0.001), y));
    }
    pts.push(new THREE.Vector2(0.001, height));
    return new THREE.LatheGeometry(pts, segments);
  }, [radiusTop, height, segments]);
}

export function TajMahalModel({ mode }: { mode: ViewerMode }) {
  const isPresent = mode === "present";
  const isCompare = mode === "compare";
  const { marbleTex, sandstoneTex } = useProceduralTextures();

  const marble = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        map: marbleTex,
        bumpMap: marbleTex,
        bumpScale: 0.015,
        color: "#faf8f2",
        roughness: 0.08,
        metalness: 0.01,
        clearcoat: 0.7,
        clearcoatRoughness: 0.05,
        reflectivity: 0.95,
      }),
    [marbleTex],
  );

  const marbleDark = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        map: marbleTex,
        color: "#e2dcd4",
        roughness: 0.18,
        metalness: 0.02,
        clearcoat: 0.5,
      }),
    [marbleTex],
  );

  const redSandstone = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        map: sandstoneTex,
        bumpMap: sandstoneTex,
        bumpScale: 0.08,
        color: "#a44a30",
        roughness: 0.86,
        metalness: 0.04,
      }),
    [sandstoneTex],
  );

  const gold = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#f59e0b",
        metalness: 0.95,
        roughness: 0.1,
        clearcoat: 1.0,
        reflectivity: 1.0,
      }),
    [],
  );

  const water = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#08262e",
        roughness: 0.02,
        metalness: 0.9,
        transparent: true,
        opacity: 0.9,
        clearcoat: 1.0,
      }),
    [],
  );

  const reconMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        map: marbleTex,
        color: isCompare ? "#fbbf24" : "#faf8f2",
        roughness: isCompare ? 0.2 : 0.08,
        metalness: isCompare ? 0.45 : 0.01,
        clearcoat: 0.8,
        transparent: isCompare,
        opacity: isCompare ? 0.75 : 1.0,
      }),
    [marbleTex, isCompare],
  );

  const domeGeo = useOnionDomeGeometry(7.2, 10.5, 64);

  return (
    <group position={[0, -5, 0]}>
      {/* ── Charbagh Garden Reflecting Pool ── */}
      <mesh position={[0, 0.05, 22]} material={water} receiveShadow>
        <boxGeometry args={[3.6, 0.1, 36]} />
      </mesh>
      {[-8, 8].map((x) => (
        <mesh key={`path-${x}`} position={[x, 0.12, 22]} material={redSandstone} receiveShadow>
          <boxGeometry args={[1.2, 0.08, 36]} />
        </mesh>
      ))}

      {/* Cypress Trees */}
      {[-5, -3, 3, 5].map((x) =>
        [8, 16, 24, 32].map((z) => (
          <group key={`tree-${x}-${z}`} position={[x, 0.5, z]}>
            <mesh castShadow>
              <coneGeometry args={[0.5, 3.5, 8]} />
              <meshPhysicalMaterial color="#1a4a2a" roughness={0.9} />
            </mesh>
            <mesh position={[0, -1.2, 0]}>
              <cylinderGeometry args={[0.12, 0.12, 1, 6]} />
              <meshPhysicalMaterial color="#5a3a1a" roughness={0.95} />
            </mesh>
          </group>
        )),
      )}

      {/* ── Great Red Sandstone Plinth ── */}
      <mesh position={[0, 0.6, -4]} material={redSandstone} castShadow receiveShadow>
        <boxGeometry args={[40, 1.2, 40]} />
      </mesh>

      {/* ── White Marble Podium ── */}
      <mesh position={[0, 2, -4]} material={marble} castShadow receiveShadow>
        <boxGeometry args={[30, 1.6, 30]} />
      </mesh>
      <mesh position={[0, 3.2, -4]} material={marbleDark} castShadow receiveShadow>
        <boxGeometry args={[28.5, 0.8, 28.5]} />
      </mesh>

      {/* ── Chamfered Octagonal Mausoleum Body ── */}
      <mesh position={[0, 9.4, -4]} material={marble} castShadow receiveShadow>
        <cylinderGeometry args={[11.5, 11.8, 8.8, 8]} />
      </mesh>

      {/* ── 4 Pishtaq Iwan Portals ── */}
      {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((rot, i) => (
        <group key={`iwan-${i}`} rotation={[0, rot, 0]} position={[0, 9.4, -4]}>
          <mesh position={[0, 0, 11.9]} material={marble} castShadow>
            <boxGeometry args={[7.8, 8.6, 0.7]} />
          </mesh>
          <mesh position={[0, -0.2, 12.15]} material={marbleDark} castShadow>
            <boxGeometry args={[5.8, 7, 0.35]} />
          </mesh>
        </group>
      ))}

      {/* ── Upper Transition Drum ── */}
      <mesh position={[0, 15.5, -4]} material={marble} castShadow receiveShadow>
        <cylinderGeometry args={[9.5, 10, 3.2, 8]} />
      </mesh>

      {/* ── Central Onion Dome ── */}
      <mesh position={[0, 18, -4]} geometry={domeGeo} material={reconMat} castShadow receiveShadow />

      {/* ── Lotus Collar & Golden Spire Finial ── */}
      <mesh position={[0, 28.8, -4]} material={marble} castShadow>
        <cylinderGeometry args={[1.2, 2.6, 1, 24]} />
      </mesh>
      <mesh position={[0, 30.5, -4]} material={gold} castShadow>
        <cylinderGeometry args={[0.12, 0.7, 4.5, 16]} />
      </mesh>
      <mesh position={[0, 33.2, -4]} material={gold} castShadow>
        <sphereGeometry args={[0.55, 16, 16]} />
      </mesh>

      {/* ── 4 Corner Chattris ── */}
      {[
        [-7.5, -11.5],
        [-7.5, 3.5],
        [7.5, -11.5],
        [7.5, 3.5],
      ].map(([x, z], i) => (
        <group key={`ch-${i}`} position={[x, 17.5, z]}>
          {Array.from({ length: 8 }).map((_, p) => {
            const a = (p / 8) * Math.PI * 2;
            return (
              <mesh key={p} position={[Math.cos(a) * 1.5, 1.2, Math.sin(a) * 1.5]} material={marble} castShadow>
                <cylinderGeometry args={[0.12, 0.14, 2.4, 8]} />
              </mesh>
            );
          })}
          <mesh position={[0, 3.2, 0]} material={reconMat} castShadow>
            <sphereGeometry args={[1.6, 24, 24]} />
          </mesh>
          <mesh position={[0, 5, 0]} material={gold} castShadow>
            <cylinderGeometry args={[0.06, 0.25, 1.2, 8]} />
          </mesh>
        </group>
      ))}

      {/* ── 4 Minarets ── */}
      {[
        [-14, -18],
        [-14, 10],
        [14, -18],
        [14, 10],
      ].map(([x, z], i) => (
        <group key={`min-${i}`} position={[x, 3.6, z]}>
          <mesh position={[0, 5.5, 0]} material={marble} castShadow receiveShadow>
            <cylinderGeometry args={[1.0, 1.35, 7, 24]} />
          </mesh>
          <mesh position={[0, 12, 0]} material={marble} castShadow>
            <cylinderGeometry args={[0.9, 1.05, 6, 24]} />
          </mesh>
          <mesh position={[0, 17.5, 0]} material={marble} castShadow>
            <cylinderGeometry args={[0.8, 0.95, 5, 24]} />
          </mesh>
          {[9, 15, 20].map((y, bi) => (
            <group key={`bal-${bi}`} position={[0, y, 0]}>
              <mesh material={marbleDark} castShadow>
                <cylinderGeometry args={[1.55 - bi * 0.08, 1.55 - bi * 0.08, 0.35, 24]} />
              </mesh>
            </group>
          ))}
          <mesh position={[0, 21.5, 0]} material={marble} castShadow>
            <sphereGeometry args={[1.1, 24, 24]} />
          </mesh>
          <mesh position={[0, 23, 0]} material={gold} castShadow>
            <cylinderGeometry args={[0.05, 0.22, 1.4, 12]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
