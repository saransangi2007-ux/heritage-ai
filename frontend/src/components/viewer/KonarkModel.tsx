"use client";

import { useMemo } from "react";
import * as THREE from "three";
import type { ViewerMode } from "./twins";
import { useProceduralTextures } from "./proceduralTextures";

function useShikharaGeometry(baseWidth: number, totalHeight: number, segments = 64): THREE.LatheGeometry {
  return useMemo(() => {
    const pts: THREE.Vector2[] = [];
    const N = 64;
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const r = (baseWidth / 2) * Math.pow(1 - t, 0.55) * (1 + 0.15 * Math.sin(t * Math.PI));
      pts.push(new THREE.Vector2(Math.max(r, 0.001), t * totalHeight));
    }
    pts.push(new THREE.Vector2(0.001, totalHeight));
    return new THREE.LatheGeometry(pts, segments);
  }, [baseWidth, totalHeight, segments]);
}

export function KonarkModel({ mode }: { mode: ViewerMode }) {
  const isPresent = mode === "present";
  const isCompare = mode === "compare";
  const { sandstoneTex } = useProceduralTextures();

  const sandstone = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        map: sandstoneTex,
        bumpMap: sandstoneTex,
        bumpScale: 0.06,
        color: "#968878",
        roughness: 0.82,
        metalness: 0.04,
      }),
    [sandstoneTex],
  );

  const carved = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        map: sandstoneTex,
        bumpMap: sandstoneTex,
        bumpScale: 0.12,
        color: "#b86844",
        roughness: 0.88,
        metalness: 0.05,
      }),
    [sandstoneTex],
  );

  const chlorite = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#2a3a2a",
        roughness: 0.65,
        metalness: 0.1,
        clearcoat: 0.3,
        clearcoatRoughness: 0.2,
      }),
    [],
  );

  const reconMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        map: sandstoneTex,
        color: isCompare ? "#fbbf24" : "#e8d8c0",
        roughness: isCompare ? 0.25 : 0.55,
        metalness: isCompare ? 0.45 : 0.05,
        clearcoat: isCompare ? 0.8 : 0.2,
        transparent: isCompare,
        opacity: isCompare ? 0.75 : 1.0,
      }),
    [sandstoneTex, isCompare],
  );

  const shikharaGeo = useShikharaGeometry(15, 30, 64);

  return (
    <group position={[0, -5, 0]}>
      {/* ── Base Chariot Jagati Platform ── */}
      <mesh position={[0, 0.5, 0]} material={sandstone} castShadow receiveShadow>
        <boxGeometry args={[28, 1, 36]} />
      </mesh>
      <mesh position={[0, 1.2, 0]} material={carved} castShadow receiveShadow>
        <boxGeometry args={[27, 0.4, 35]} />
      </mesh>
      <mesh position={[0, 1.7, 0]} material={carved} castShadow receiveShadow>
        <boxGeometry args={[27.2, 0.6, 35.2]} />
      </mesh>

      {/* ── Jagamohana (Audience Hall) ── */}
      <mesh position={[0, 6, 5]} material={sandstone} castShadow receiveShadow>
        <boxGeometry args={[15, 8, 15]} />
      </mesh>
      {[-1, 1].map((side) => (
        <mesh key={`jwin-${side}`} position={[side * 7.55, 6, 5]} material={chlorite}>
          <boxGeometry args={[0.15, 4, 3.5]} />
        </mesh>
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh key={`pidha-${i}`} position={[0, 10.5 + i * 1.4, 5]} material={carved} castShadow receiveShadow>
          <boxGeometry args={[15 - i * 2.2, 1.1, 15 - i * 2.2]} />
        </mesh>
      ))}
      <mesh position={[0, 18, 5]} material={carved} castShadow>
        <cylinderGeometry args={[2.5, 2.5, 0.8, 32]} />
      </mesh>
      <mesh position={[0, 19.2, 5]} material={carved} castShadow>
        <sphereGeometry args={[1.1, 20, 20]} />
      </mesh>
      <mesh position={[0, 20.4, 5]} material={chlorite} castShadow>
        <cylinderGeometry args={[0.15, 0.5, 1.5, 12]} />
      </mesh>

      {/* ── Vimana Sanctum Ruins Base ── */}
      <mesh position={[0, 6, -8]} material={sandstone} castShadow receiveShadow>
        <boxGeometry args={[17, 8, 17]} />
      </mesh>
      {[4, 6, 8].map((y) => (
        <mesh key={`vfr-${y}`} position={[0, y, -8]} material={carved} castShadow>
          <boxGeometry args={[17.3, 0.3, 17.3]} />
        </mesh>
      ))}

      {/* ── Reconstructed Rekha Deula Shikhara Tower ── */}
      {!isPresent && (
        <group>
          <mesh position={[0, 10, -8]} geometry={shikharaGeo} material={reconMat} castShadow receiveShadow />
          <mesh position={[0, 40.5, -8]} material={reconMat} castShadow>
            <cylinderGeometry args={[2.8, 2.8, 1, 32]} />
          </mesh>
          <mesh position={[0, 42.5, -8]} material={reconMat} castShadow>
            <sphereGeometry args={[1.5, 24, 24]} />
          </mesh>
        </group>
      )}

      {/* ── 12 Detailed Chariot Wheels (6 per side) ── */}
      {[-1, 1].map((side) =>
        [-12, -7.5, -3, 1.5, 6, 10.5].map((z, wi) => (
          <group key={`wh-${side}-${wi}`} position={[side * 14.2, 3.2, z]} rotation={[0, 0, Math.PI / 2]}>
            <mesh material={carved} castShadow receiveShadow>
              <torusGeometry args={[2.5, 0.5, 24, 48]} />
            </mesh>
            <mesh material={carved} castShadow>
              <torusGeometry args={[1.2, 0.2, 16, 32]} />
            </mesh>
            <mesh material={chlorite} castShadow>
              <cylinderGeometry args={[0.65, 0.65, 1.6, 20]} />
            </mesh>
            <mesh position={[0, 0.85, 0]} material={carved} castShadow>
              <sphereGeometry args={[0.5, 16, 16]} />
            </mesh>
            {Array.from({ length: 8 }).map((_, s) => (
              <mesh key={`ms-${s}`} rotation={[0, (s / 8) * Math.PI * 2, 0]} material={carved} castShadow>
                <boxGeometry args={[0.22, 4.6, 0.22]} />
              </mesh>
            ))}
            {Array.from({ length: 8 }).map((_, s) => (
              <mesh key={`ns-${s}`} rotation={[0, ((s + 0.5) / 8) * Math.PI * 2, 0]} material={sandstone} castShadow>
                <boxGeometry args={[0.12, 4.6, 0.12]} />
              </mesh>
            ))}
          </group>
        )),
      )}

      {/* ── 7 Galloping Horses ── */}
      {[-3, -2, -1, 0, 1, 2, 3].map((h) => (
        <group key={`horse-${h}`} position={[h * 2.6, 2.5, 20 + Math.abs(h) * 0.4]}>
          <mesh material={sandstone} castShadow receiveShadow position={[0, 1.6, 0]}>
            <boxGeometry args={[1.1, 2, 3.8]} />
          </mesh>
          <mesh material={sandstone} castShadow position={[0, 3.2, 1.2]} rotation={[-0.4, 0, 0]}>
            <boxGeometry args={[0.7, 2, 1]} />
          </mesh>
          <mesh material={sandstone} castShadow position={[0, 4.2, 1.8]} rotation={[-0.2, 0, 0]}>
            <boxGeometry args={[0.5, 0.8, 1.4]} />
          </mesh>
          {[
            [-0.35, -1.3],
            [0.35, -1.3],
            [-0.35, 1.3],
            [0.35, 1.3],
          ].map(([x, z], l) => (
            <mesh key={`leg-${l}`} material={sandstone} castShadow position={[x, -0.1, z]}>
              <boxGeometry args={[0.25, 2, 0.3]} />
            </mesh>
          ))}
        </group>
      ))}

      {/* ── Natya Mandapa (Dance Hall) ── */}
      <group position={[0, 2, 27]}>
        <mesh material={sandstone} castShadow receiveShadow>
          <boxGeometry args={[14, 1, 12]} />
        </mesh>
        {[-4.5, -1.5, 1.5, 4.5].map((x) =>
          [-3.5, 0, 3.5].map((z) => (
            <group key={`np-${x}-${z}`} position={[x, 3.5, z]}>
              <mesh material={carved} castShadow>
                <cylinderGeometry args={[0.35, 0.45, 5, 16]} />
              </mesh>
              <mesh position={[0, 2.8, 0]} material={carved} castShadow>
                <boxGeometry args={[1, 0.4, 1]} />
              </mesh>
            </group>
          )),
        )}
        <mesh position={[0, 6.3, 0]} material={sandstone} castShadow>
          <boxGeometry args={[14.5, 0.6, 12.5]} />
        </mesh>
      </group>
    </group>
  );
}
