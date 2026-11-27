"use client";

import { RoundedBox } from "@react-three/drei";
import { LatheGeometry, Vector2 } from "three";
import { profile, useGeometry } from "./geometry";

const metal = { color: "#2a2d34", metalness: 0.9, roughness: 0.34 };
const matte = { color: "#17181d", metalness: 0.45, roughness: 0.55 };
const polymer = { color: "#1b1c21", metalness: 0.1, roughness: 0.72 };
const bright = { color: "#8b8f9b", metalness: 1, roughness: 0.28 };
const hole = { color: "#030304", roughness: 1 };

/** A carbine along +x, roughly 2.7 units long. */
export function Rifle() {
  const upper = useGeometry(() => profile([[-0.46, 0.0], [0.36, 0.0], [0.36, 0.12], [0.33, 0.145], [-0.4, 0.145], [-0.46, 0.09]], 0.11, 0.012));
  const lower = useGeometry(() => profile([[-0.48, 0.0], [0.3, 0.0], [0.3, -0.05], [0.25, -0.15], [0.0, -0.15], [-0.04, -0.08], [-0.36, -0.08], [-0.48, -0.04]], 0.095, 0.012));
  const stock = useGeometry(() =>
    profile(
      [[-0.74, 0.09], [-1.26, 0.09], [-1.3, 0.06], [-1.3, -0.26], [-1.22, -0.29], [-1.14, -0.27], [-0.92, -0.08], [-0.74, -0.02]],
      0.09,
      0.018,
      [[[-1.2, -0.19], [-1.2, -0.03], [-0.98, -0.03]]],
    ),
  );
  const grip = useGeometry(() => profile([[-0.38, -0.08], [-0.22, -0.08], [-0.25, -0.16], [-0.28, -0.2], [-0.31, -0.28], [-0.36, -0.44], [-0.5, -0.41], [-0.45, -0.24]], 0.07, 0.022));
  const magazine = useGeometry(() => profile([[0.03, -0.12], [0.22, -0.12], [0.235, -0.26], [0.28, -0.41], [0.35, -0.54], [0.18, -0.61], [0.11, -0.47], [0.055, -0.3]], 0.062, 0.01));
  const guard = useGeometry(() => profile([[-0.24, -0.08], [-0.02, -0.08], [-0.02, -0.17], [-0.06, -0.2], [-0.24, -0.19]], 0.022, 0.004, [[[-0.22, -0.095], [-0.04, -0.095], [-0.04, -0.16], [-0.07, -0.178], [-0.22, -0.17]]]));
  const brake = useGeometry(() => new LatheGeometry([[0.001, 0], [0.03, 0], [0.044, 0.02], [0.044, 0.15], [0.034, 0.17], [0.02, 0.17]].map(([x, y]) => new Vector2(x, y)), 32));

  return (
    <group>
      <mesh geometry={upper} castShadow><meshStandardMaterial {...metal} /></mesh>
      <mesh geometry={lower} castShadow><meshStandardMaterial {...matte} /></mesh>
      <mesh geometry={stock} castShadow><meshStandardMaterial {...polymer} /></mesh>
      <mesh geometry={grip} castShadow><meshStandardMaterial {...polymer} /></mesh>
      <mesh geometry={magazine} castShadow><meshStandardMaterial {...metal} roughness={0.46} /></mesh>
      <mesh geometry={guard}><meshStandardMaterial {...matte} /></mesh>

      {/* buffer tube and butt pad */}
      <mesh position={[-0.66, 0.055, 0]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.042, 0.042, 0.46, 28]} /><meshStandardMaterial {...metal} /></mesh>
      <mesh position={[-0.46, 0.055, 0]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.06, 0.06, 0.035, 8]} /><meshStandardMaterial {...matte} /></mesh>
      <RoundedBox args={[0.05, 0.38, 0.115]} radius={0.018} position={[-1.325, -0.09, 0]}><meshStandardMaterial {...hole} roughness={0.85} /></RoundedBox>

      {/* magazine ribs and floor plate */}
      {[-0.025, 0.025].map((x) =>
        [-1, 1].map((side) => (
          <mesh key={`${x}${side}`} position={[0.17 + x, -0.32, side * 0.044]} rotation-z={0.24}><boxGeometry args={[0.016, 0.34, 0.006]} /><meshStandardMaterial {...matte} /></mesh>
        )),
      )}
      <RoundedBox args={[0.2, 0.035, 0.09]} radius={0.01} position={[0.27, -0.59, 0]} rotation-z={0.38}><meshStandardMaterial {...matte} /></RoundedBox>

      {/* ejection port, forward assist, charging handle, controls, pins */}
      <mesh position={[0.02, 0.062, 0.069]}><boxGeometry args={[0.24, 0.052, 0.004]} /><meshStandardMaterial {...hole} /></mesh>
      <mesh position={[0.02, 0.028, 0.072]}><boxGeometry args={[0.25, 0.018, 0.008]} /><meshStandardMaterial {...bright} /></mesh>
      <mesh position={[-0.2, 0.055, 0.08]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.028, 0.028, 0.035, 20]} /><meshStandardMaterial {...matte} /></mesh>
      <RoundedBox args={[0.09, 0.03, 0.17]} radius={0.008} position={[-0.43, 0.13, 0]}><meshStandardMaterial {...matte} /></RoundedBox>
      <mesh position={[-0.3, -0.035, 0.062]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.022, 0.022, 0.012, 20]} /><meshStandardMaterial {...bright} /></mesh>
      <mesh position={[-0.27, -0.035, 0.07]}><boxGeometry args={[0.07, 0.014, 0.008]} /><meshStandardMaterial {...bright} /></mesh>
      {[[-0.42, -0.025], [-0.08, -0.035], [0.22, -0.025]].map(([x, y]) => (
        <mesh key={x} position={[x, y, 0.06]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.013, 0.013, 0.01, 16]} /><meshStandardMaterial {...bright} /></mesh>
      ))}
      <mesh position={[-0.13, -0.12, 0]} rotation-z={0.4}><boxGeometry args={[0.022, 0.08, 0.016]} /><meshStandardMaterial {...bright} /></mesh>

      {/* delta ring, octagonal handguard with slots, barrel, gas block, muzzle */}
      <mesh position={[0.39, 0.065, 0]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.092, 0.092, 0.05, 32]} /><meshStandardMaterial {...matte} /></mesh>
      <group position={[0.76, 0.065, 0]}>
        <mesh rotation={[Math.PI / 8, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.083, 0.083, 0.7, 8]} /><meshStandardMaterial {...metal} flatShading /></mesh>
        {[-0.24, -0.08, 0.08, 0.24].map((x) =>
          [0, 1, 2, 3].map((q) => (
            <group key={`${x}${q}`} rotation-x={(q * Math.PI) / 2}>
              <RoundedBox args={[0.11, 0.028, 0.006]} radius={0.002} position={[x, 0, 0.078]}><meshStandardMaterial {...hole} /></RoundedBox>
            </group>
          )),
        )}
      </group>
      <mesh position={[1.22, 0.065, 0]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.028, 0.03, 0.26, 24]} /><meshStandardMaterial {...bright} roughness={0.4} color="#4a4d56" /></mesh>
      <mesh geometry={brake} position={[1.33, 0.065, 0]} rotation-z={-Math.PI / 2}><meshStandardMaterial {...metal} /></mesh>
      {[1.37, 1.41, 1.45].map((x) => (
        <mesh key={x} position={[x, 0.065, 0]}><boxGeometry args={[0.014, 0.03, 0.092]} /><meshStandardMaterial {...hole} /></mesh>
      ))}

      {/* top rail */}
      <mesh position={[0.33, 0.158, 0]}><boxGeometry args={[1.54, 0.022, 0.05]} /><meshStandardMaterial {...matte} /></mesh>
      {Array.from({ length: 34 }, (_, i) => -0.41 + i * 0.045).map((x) => (
        <mesh key={x} position={[x, 0.176, 0]}><boxGeometry args={[0.024, 0.016, 0.066]} /><meshStandardMaterial {...metal} /></mesh>
      ))}

      {/* optic */}
      <group position={[-0.05, 0.285, 0]}>
        <RoundedBox args={[0.16, 0.07, 0.07]} radius={0.012} position={[0, -0.075, 0]}><meshStandardMaterial {...matte} /></RoundedBox>
        <mesh rotation-z={Math.PI / 2}><cylinderGeometry args={[0.063, 0.063, 0.26, 32, 1, true]} /><meshStandardMaterial {...matte} side={2} /></mesh>
        {[-0.13, 0.13].map((x) => (
          <mesh key={x} position={[x, 0, 0]} rotation-y={Math.PI / 2}><torusGeometry args={[0.064, 0.012, 12, 32]} /><meshStandardMaterial {...metal} /></mesh>
        ))}
        <mesh position={[0.105, 0, 0]} rotation-y={Math.PI / 2}><circleGeometry args={[0.056, 32]} /><meshPhysicalMaterial color="#5b1c5e" metalness={0.9} roughness={0.05} clearcoat={1} side={2} /></mesh>
        <mesh position={[0, 0.072, 0]}><cylinderGeometry args={[0.028, 0.028, 0.03, 20]} /><meshStandardMaterial {...metal} /></mesh>
      </group>

      {/* front sight */}
      <group position={[0.99, 0.17, 0]}>
        <RoundedBox args={[0.08, 0.03, 0.06]} radius={0.006}><meshStandardMaterial {...matte} /></RoundedBox>
        {[-0.022, 0.022].map((z) => (
          <mesh key={z} position={[0, 0.06, z]}><boxGeometry args={[0.025, 0.1, 0.012]} /><meshStandardMaterial {...matte} /></mesh>
        ))}
        <mesh position={[0, 0.05, 0]}><cylinderGeometry args={[0.006, 0.006, 0.08, 8]} /><meshStandardMaterial {...bright} /></mesh>
      </group>
    </group>
  );
}
