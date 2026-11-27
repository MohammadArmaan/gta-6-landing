"use client";

import { profile, useGeometry } from "./geometry";
import { goldStamp, useTextures } from "./textures";

const alloy = { color: "#e8b64c", metalness: 1, roughness: 0.26 };

function Bar({ position }: { position: [number, number, number] }) {
  const geometry = useGeometry(() => profile([[-0.19, -0.055], [0.19, -0.055], [0.15, 0.055], [-0.15, 0.055]], 0.15, 0.012));
  const textures = useTextures(() => ({ stamp: goldStamp() }));
  return (
    <group position={position}>
      <mesh geometry={geometry} castShadow receiveShadow><meshStandardMaterial {...alloy} /></mesh>
      <mesh position={[0, 0.0675, 0]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[0.24, 0.12]} />
        <meshStandardMaterial {...alloy} bumpMap={textures.stamp} bumpScale={3} roughnessMap={textures.stamp} roughness={0.5} />
      </mesh>
    </group>
  );
}

/** A staggered pyramid of bars, `base` bars wide. */
export function Stack({ base, position, rotation = 0 }: { base: number; position: [number, number, number]; rotation?: number }) {
  return (
    <group position={position} rotation-y={rotation}>
      {Array.from({ length: base }, (_, row) =>
        Array.from({ length: base - row }, (_, i) => (
          <Bar key={`${row}-${i}`} position={[(i - (base - row - 1) / 2) * 0.41, 0.068 + row * 0.135, 0]} />
        )),
      )}
    </group>
  );
}
