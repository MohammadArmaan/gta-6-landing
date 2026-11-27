"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { Group, LatheGeometry, MathUtils, Path, Shape, ShapeGeometry, Vector2 } from "three";
import { useGeometry } from "./geometry";
import { brushed, useTextures } from "./textures";

export const DOOR_Y = 1.7;
const polished = { color: "#c3c6d0", metalness: 1, roughness: 0.24 };
const brass = { color: "#d9a84e", metalness: 1, roughness: 0.28 };
const around = (n: number) => Array.from({ length: n }, (_, i) => (i / n) * Math.PI * 2);

/** The wall, collar and keypad around the doorway. */
export function Doorway() {
  const textures = useTextures(() => ({ grain: brushed() }));
  const wall = useGeometry(() => {
    const shape = new Shape();
    shape.moveTo(-9, 0).lineTo(9, 0).lineTo(9, 7).lineTo(-9, 7).lineTo(-9, 0);
    const hole = new Path();
    hole.absarc(0, DOOR_Y, 1.66, 0, Math.PI * 2, true);
    shape.holes.push(hole);
    return new ShapeGeometry(shape, 96);
  });
  const collar = useGeometry(
    () => new LatheGeometry([[1.66, -0.25], [1.66, 0.1], [1.7, 0.15], [1.8, 0.15], [1.84, 0.09], [1.96, 0.09], [2.0, 0.04], [2.0, 0]].map(([x, y]) => new Vector2(x, y)), 128),
  );

  return (
    <group>
      <mesh geometry={wall} receiveShadow><meshStandardMaterial color="#241b38" roughness={0.62} metalness={0.55} roughnessMap={textures.grain} /></mesh>
      {/* panel seams */}
      {[-6, -3.6, 3.6, 6].map((x) => (
        <mesh key={x} position={[x, 3.5, 0.006]}><boxGeometry args={[0.025, 7, 0.012]} /><meshStandardMaterial color="#0c0815" /></mesh>
      ))}
      <mesh geometry={collar} position={[0, DOOR_Y, 0]} rotation-x={Math.PI / 2} receiveShadow>
        <meshStandardMaterial color="#6d7080" metalness={1} roughness={0.5} roughnessMap={textures.grain} side={2} />
      </mesh>
      {around(24).map((a) => (
        <mesh key={a} position={[Math.cos(a) * 1.9, DOOR_Y + Math.sin(a) * 1.9, 0.1]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.035, 0.042, 0.04, 16]} /><meshStandardMaterial {...polished} /></mesh>
      ))}
      <mesh position={[0, DOOR_Y, 0.04]}><torusGeometry args={[2.1, 0.016, 12, 160]} /><meshBasicMaterial color={[3, 0.45, 1.5]} toneMapped={false} /></mesh>
      {/* keypad */}
      <group position={[2.55, 1.55, 0.05]}>
        <mesh><boxGeometry args={[0.34, 0.56, 0.08]} /><meshStandardMaterial color="#14101f" metalness={0.8} roughness={0.35} /></mesh>
        <mesh position={[0, 0.17, 0.045]}><planeGeometry args={[0.26, 0.1]} /><meshBasicMaterial color={[0.3, 1.8, 1.6]} toneMapped={false} /></mesh>
        {Array.from({ length: 12 }, (_, i) => (
          <mesh key={i} position={[((i % 3) - 1) * 0.085, 0.03 - Math.floor(i / 3) * 0.075, 0.048]}><boxGeometry args={[0.055, 0.048, 0.014]} /><meshStandardMaterial {...polished} /></mesh>
        ))}
      </group>
    </group>
  );
}

/** Locking pins retract, the wheel spins, then the door swings on its hinge. */
export function VaultDoor({ open, still }: { open: boolean; still: boolean }) {
  const textures = useTextures(() => ({ grain: brushed() }));
  const hinge = useRef<Group>(null);
  const wheel = useRef<Group>(null);
  const pins = useRef<Group>(null);
  const progress = useRef(0);

  const slab = useGeometry(
    () =>
      new LatheGeometry(
        [[0.001, -0.17], [1.55, -0.17], [1.62, -0.1], [1.63, 0.1], [1.58, 0.16], [1.46, 0.16], [1.42, 0.12], [1.18, 0.12], [1.14, 0.2], [0.9, 0.2], [0.86, 0.17], [0.6, 0.17], [0.56, 0.24], [0.34, 0.26], [0.001, 0.26]].map(
          ([x, y]) => new Vector2(x, y),
        ),
        128,
      ),
  );

  useFrame((_, delta) => {
    progress.current = still ? Number(open) : MathUtils.clamp(progress.current + (open ? delta : -delta) / 3.4, 0, 1);
    const p = progress.current;
    if (wheel.current) wheel.current.rotation.z = -MathUtils.smootherstep(p, 0.08, 0.5) * Math.PI * 4;
    pins.current?.children.forEach((pin) => {
      const radius = 1.66 - MathUtils.smootherstep(p, 0, 0.3) * 0.22;
      const a = pin.userData.angle as number;
      pin.position.set(Math.cos(a) * radius, Math.sin(a) * radius, 0);
    });
    if (hinge.current) hinge.current.rotation.y = -MathUtils.smootherstep(p, 0.42, 1) * 1.9;
  });

  return (
    <group>
      {/* fixed hinge posts */}
      {[0.75, -0.75].map((y) => (
        <group key={y} position={[-1.86, DOOR_Y + y, 0.28]}>
          <mesh castShadow><cylinderGeometry args={[0.11, 0.11, 0.34, 32]} /><meshStandardMaterial {...polished} roughness={0.38} /></mesh>
          <mesh position={[-0.14, 0, -0.14]}><boxGeometry args={[0.34, 0.22, 0.14]} /><meshStandardMaterial color="#5b5e6c" metalness={1} roughness={0.45} /></mesh>
        </group>
      ))}
      <group ref={hinge} position={[-1.86, DOOR_Y, 0.28]}>
        <group position={[1.86, 0, -0.02]}>
          {[0.75, -0.75].map((y) => (
            <group key={y} position={[-1.58, y, 0.17]}>
              <mesh rotation-z={Math.PI / 2} castShadow><capsuleGeometry args={[0.065, 0.42, 6, 20]} /><meshStandardMaterial color="#4d505e" metalness={1} roughness={0.36} /></mesh>
              {[-0.16, 0.18].map((x) => (
                <mesh key={x} position={[x, 0, 0.06]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.028, 0.032, 0.03, 16]} /><meshStandardMaterial {...polished} /></mesh>
              ))}
            </group>
          ))}
          <mesh geometry={slab} rotation-x={Math.PI / 2} castShadow receiveShadow>
            <meshStandardMaterial color="#a4a8b6" metalness={1} roughness={0.52} roughnessMap={textures.grain} bumpMap={textures.grain} bumpScale={0.35} />
          </mesh>
          <group ref={pins}>
            {around(8).map((a) => (
              <group key={a} userData={{ angle: a + 0.39 }} position={[Math.cos(a + 0.39) * 1.66, Math.sin(a + 0.39) * 1.66, 0]}>
                <mesh rotation-z={a + 0.39 - Math.PI / 2}><cylinderGeometry args={[0.07, 0.07, 0.28, 24]} /><meshStandardMaterial {...polished} /></mesh>
              </group>
            ))}
          </group>
          {around(32).map((a) => (
            <mesh key={a} position={[Math.cos(a) * 1.3, Math.sin(a) * 1.3, 0.135]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.032, 0.038, 0.04, 16]} /><meshStandardMaterial {...polished} /></mesh>
          ))}
          <mesh position={[0, 0, 0.172]}><torusGeometry args={[0.73, 0.012, 10, 96]} /><meshStandardMaterial {...brass} /></mesh>
          {/* spoked wheel */}
          <group ref={wheel} position={[0, 0, 0.4]}>
            <mesh castShadow><torusGeometry args={[0.5, 0.038, 20, 96]} /><meshStandardMaterial {...brass} /></mesh>
            {around(6).map((a) => (
              <group key={a} rotation-z={a}>
                <mesh position={[0, 0.33, 0]} castShadow><cylinderGeometry args={[0.022, 0.032, 0.66, 20]} /><meshStandardMaterial {...brass} /></mesh>
                <mesh position={[0, 0.68, 0]}><sphereGeometry args={[0.055, 24, 16]} /><meshStandardMaterial {...brass} /></mesh>
              </group>
            ))}
            <mesh rotation-x={Math.PI / 2}><cylinderGeometry args={[0.15, 0.17, 0.16, 48]} /><meshStandardMaterial {...polished} /></mesh>
            <mesh position={[0, 0, 0.09]}><sphereGeometry args={[0.075, 32, 16]} /><meshStandardMaterial {...brass} /></mesh>
          </group>
        </group>
      </group>
    </group>
  );
}
