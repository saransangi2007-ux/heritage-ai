"use client";

import { useMemo } from "react";
import * as THREE from "three";
import type { ViewerMode } from "./twins";
import { useProceduralTextures } from "./proceduralTextures";

export function NalandaModel({ mode }: { mode: ViewerMode }) {
  const isPresent = mode === "present";
  const isCompare = mode === "compare";
  const { brickTex } = useProceduralTextures();

  const brickRed = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        map: brickTex,
        bumpMap: brickTex,
        bumpScale: 0.08,
        color: "#a44a30",
        roughness: 0.88,
        metalness: 0.04,
      }),
    [brickTex],
  );

  const darkBrick = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        map: brickTex,
        bumpMap: brickTex,
        bumpScale: 0.1,
        color: "#6e2f1e",
        roughness: 0.9,
        metalness: 0.05,
      }),
    [brickTex],
  );

  const stuccoWhite = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#f4f0e6",
        roughness: 0.45,
        metalness: 0.01,
        clearcoat: 0.1,
      }),
    [],
  );

  const reconMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        map: brickTex,
        color: isCompare ? "#fbbf24" : "#e8d8c0",
        roughness: isCompare ? 0.25 : 0.5,
        metalness: isCompare ? 0.45 : 0.05,
        clearcoat: isCompare ? 0.8 : 0.2,
        transparent: isCompare,
        opacity: isCompare ? 0.75 : 1.0,
      }),
    [brickTex, isCompare],
  );

  return (
    <group position={[0, -5, 0]}>
      {/* ── Main Courtyard Ground & Paving ── */}
      <mesh position={[0, 0.4, 0]} material={brickRed} castShadow receiveShadow>
        <boxGeometry args={[44, 0.8, 48]} />
      </mesh>

      {/* ── Stupa of Sariputra (Temple 3) Base Terraces ── */}
      <group position={[0, 0, -6]}>
        <mesh position={[0, 1.5, 0]} material={brickRed} castShadow receiveShadow>
          <boxGeometry args={[18, 1.5, 18]} />
        </mesh>
        <mesh position={[0, 3, 0]} material={darkBrick} castShadow receiveShadow>
          <boxGeometry args={[15, 1.5, 15]} />
        </mesh>
        <mesh position={[0, 4.5, 0]} material={brickRed} castShadow receiveShadow>
          <boxGeometry args={[12, 1.5, 12]} />
        </mesh>
        {[
          [-6.5, -6.5],
          [-6.5, 6.5],
          [6.5, -6.5],
          [6.5, 6.5],
        ].map(([x, z], i) => (
          <group key={`vstupa-${i}`} position={[x, 5.8, z]}>
            <mesh material={stuccoWhite} castShadow>
              <cylinderGeometry args={[0.8, 1.1, 1.2, 16]} />
            </mesh>
            <mesh position={[0, 1, 0]} material={stuccoWhite} castShadow>
              <sphereGeometry args={[0.75, 16, 16]} />
            </mesh>
          </group>
        ))}

        {/* ── Reconstructed Upper Stupa Shrine Tower ── */}
        {!isPresent && (
          <group>
            <mesh position={[0, 7.5, 0]} material={reconMat} castShadow receiveShadow>
              <cylinderGeometry args={[4.5, 5.8, 4.5, 24]} />
            </mesh>
            <mesh position={[0, 11, 0]} material={reconMat} castShadow>
              <sphereGeometry args={[4, 32, 32]} />
            </mesh>
            <mesh position={[0, 15.2, 0]} material={reconMat} castShadow>
              <cylinderGeometry args={[0.3, 1.8, 2.5, 16]} />
            </mesh>
            <mesh position={[0, 17, 0]} material={reconMat} castShadow>
              <coneGeometry args={[0.6, 2, 16]} />
            </mesh>
          </group>
        )}
      </group>

      {/* ── West Monastery Block ── */}
      <group position={[-14, 0.8, 3]}>
        <mesh material={brickRed} castShadow receiveShadow>
          <boxGeometry args={[12, 1.2, 16]} />
        </mesh>
        {[-4, -1, 2, 5].map((z) => (
          <mesh key={`wcell-${z}`} position={[0, 1.2, z]} material={darkBrick} castShadow>
            <boxGeometry args={[11.5, 0.8, 0.4]} />
          </mesh>
        ))}
        {!isPresent && (
          <group>
            <mesh position={[0, 3.5, 0]} material={reconMat} castShadow>
              <boxGeometry args={[12.2, 3.5, 16.2]} />
            </mesh>
            <mesh position={[0, 6, 0]} material={reconMat} castShadow>
              <boxGeometry args={[10, 1.5, 14]} />
            </mesh>
          </group>
        )}
      </group>

      {/* ── East Monastery Block ── */}
      <group position={[14, 0.8, 3]}>
        <mesh material={brickRed} castShadow receiveShadow>
          <boxGeometry args={[12, 1.2, 16]} />
        </mesh>
        {[-4, -1, 2, 5].map((z) => (
          <mesh key={`ecell-${z}`} position={[0, 1.2, z]} material={darkBrick} castShadow>
            <boxGeometry args={[11.5, 0.8, 0.4]} />
          </mesh>
        ))}
        {!isPresent && (
          <group>
            <mesh position={[0, 3.5, 0]} material={reconMat} castShadow>
              <boxGeometry args={[12.2, 3.5, 16.2]} />
            </mesh>
            <mesh position={[0, 6, 0]} material={reconMat} castShadow>
              <boxGeometry args={[10, 1.5, 14]} />
            </mesh>
          </group>
        )}
      </group>

      {/* ── South Assembly Hall Platforms ── */}
      <group position={[0, 0.6, 16]}>
        <mesh material={brickRed} castShadow receiveShadow>
          <boxGeometry args={[22, 0.8, 10]} />
        </mesh>
        {[-8, -4, 0, 4, 8].map((x) =>
          [-3, 0, 3].map((z) => (
            <mesh key={`hpillar-${x}-${z}`} position={[x, 1.2, z]} material={stuccoWhite} castShadow>
              <cylinderGeometry args={[0.3, 0.35, 1.2, 12]} />
            </mesh>
          )),
        )}
        {!isPresent && (
          <mesh position={[0, 3.5, 0]} material={reconMat} castShadow>
            <boxGeometry args={[22.5, 0.4, 10.5]} />
          </mesh>
        )}
      </group>
    </group>
  );
}
