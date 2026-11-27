"use client";

import { Environment, Lightformer, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import { CatmullRomCurve3, ExtrudeGeometry, Group, MathUtils, Path, Shape, ShapeGeometry, TubeGeometry, Vector3 } from "three";
import type { LootId } from "./VaultStage";

/** All props are modelled here from primitives and extrusions; nothing to download. */

const steel = { color: "#8d91a0", metalness: 1, roughness: 0.34 };
const darkSteel = { color: "#3b3d48", metalness: 0.95, roughness: 0.42 };
const gunmetal = { color: "#23252c", metalness: 0.85, roughness: 0.38 };
const polymer = { color: "#14151a", metalness: 0.25, roughness: 0.6 };
const gold = { color: "#f1c15a", metalness: 1, roughness: 0.24 };

function extrude(points: [number, number][], depth: number, bevel = 0.012) {
  const shape = new Shape();
  points.forEach(([x, y], i) => (i ? shape.lineTo(x, y) : shape.moveTo(x, y)));
  const geometry = new ExtrudeGeometry(shape, { depth, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2 });
  geometry.translate(0, 0, -depth / 2);
  return geometry;
}

function useDisposable<T extends { dispose: () => void }>(create: () => T) {
  const [value] = useState(create);
  useEffect(() => () => value.dispose(), [value]);
  return value;
}

/* ---------------------------------------------------------------- rifle */

function Rifle() {
  const receiver = useDisposable(() => extrude([[-0.45, -0.1], [0.38, -0.1], [0.38, 0.13], [-0.38, 0.13], [-0.45, 0.07]], 0.13));
  const stock = useDisposable(() => extrude([[-1.2, -0.27], [-1.08, -0.28], [-0.82, -0.07], [-0.55, -0.04], [-0.55, 0.08], [-1.2, 0.09]], 0.1, 0.02));
  const grip = useDisposable(() => extrude([[-0.37, -0.09], [-0.22, -0.09], [-0.3, -0.42], [-0.46, -0.4]], 0.09, 0.02));
  const magazine = useDisposable(() => extrude([[0.02, -0.09], [0.22, -0.09], [0.27, -0.3], [0.38, -0.5], [0.2, -0.56], [0.09, -0.34]], 0.085));
  const rail = Array.from({ length: 22 }, (_, i) => -0.4 + i * 0.064);

  return (
    <group>
      <mesh geometry={receiver}><meshStandardMaterial {...gunmetal} /></mesh>
      <mesh geometry={stock}><meshStandardMaterial {...polymer} /></mesh>
      <mesh geometry={grip}><meshStandardMaterial {...polymer} /></mesh>
      <mesh geometry={magazine}><meshStandardMaterial {...darkSteel} /></mesh>
      {/* buffer tube, handguard, barrel, muzzle */}
      <mesh position={[-0.65, 0.04, 0]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.045, 0.045, 0.45, 20]} /><meshStandardMaterial {...gunmetal} /></mesh>
      <mesh position={[0.7, 0.03, 0]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.095, 0.095, 0.66, 8]} /><meshStandardMaterial {...polymer} /></mesh>
      {[0.5, 0.64, 0.78, 0.92].map((x) =>
        [-1, 1].map((side) => (
          <mesh key={`${x}${side}`} position={[x, 0.03, side * 0.09]}><boxGeometry args={[0.08, 0.035, 0.012]} /><meshStandardMaterial color="#050507" /></mesh>
        )),
      )}
      <mesh position={[1.22, 0.03, 0]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.032, 0.032, 0.44, 16]} /><meshStandardMaterial {...steel} /></mesh>
      <mesh position={[1.48, 0.03, 0]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.05, 0.05, 0.13, 12]} /><meshStandardMaterial {...gunmetal} /></mesh>
      {/* sights and rail */}
      <mesh position={[0.3, 0.17, 0]}><boxGeometry args={[1.45, 0.035, 0.06]} /><meshStandardMaterial {...gunmetal} /></mesh>
      {rail.map((x) => (
        <mesh key={x} position={[x, 0.197, 0]}><boxGeometry args={[0.032, 0.022, 0.07]} /><meshStandardMaterial {...gunmetal} /></mesh>
      ))}
      <mesh position={[-0.1, 0.3, 0]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.07, 0.07, 0.3, 20]} /><meshStandardMaterial {...polymer} /></mesh>
      <mesh position={[0.055, 0.3, 0]} rotation-y={Math.PI / 2}><circleGeometry args={[0.052, 20]} /><meshStandardMaterial color="#ff2d6f" emissive="#ff2d6f" emissiveIntensity={0.6} /></mesh>
      <mesh position={[-0.1, 0.22, 0]}><boxGeometry args={[0.12, 0.08, 0.05]} /><meshStandardMaterial {...gunmetal} /></mesh>
      <mesh position={[1.0, 0.19, 0]} rotation-z={-0.25}><boxGeometry args={[0.045, 0.13, 0.03]} /><meshStandardMaterial {...gunmetal} /></mesh>
      {/* trigger guard */}
      <mesh position={[-0.13, -0.1, 0]} rotation-z={Math.PI}><torusGeometry args={[0.09, 0.014, 8, 20, Math.PI]} /><meshStandardMaterial {...gunmetal} /></mesh>
      <mesh position={[-0.14, -0.13, 0]} rotation-z={0.35}><boxGeometry args={[0.022, 0.08, 0.02]} /><meshStandardMaterial {...steel} /></mesh>
    </group>
  );
}

/* --------------------------------------------------------------- duffel */

function CashBundle(props: { position: [number, number, number]; rotation?: [number, number, number] }) {
  return (
    <group {...props}>
      <RoundedBox args={[0.34, 0.09, 0.17]} radius={0.012}><meshStandardMaterial color="#6fa072" roughness={0.85} /></RoundedBox>
      <mesh><boxGeometry args={[0.07, 0.096, 0.176]} /><meshStandardMaterial color="#f2ead8" roughness={0.9} /></mesh>
    </group>
  );
}

function Duffel() {
  const handle = useDisposable(
    () => new TubeGeometry(new CatmullRomCurve3([new Vector3(-0.35, 0.28, 0), new Vector3(-0.2, 0.62, 0), new Vector3(0.2, 0.62, 0), new Vector3(0.35, 0.28, 0)]), 32, 0.028, 10),
  );
  const fabric = { color: "#2b1b3f", roughness: 0.92, metalness: 0.05 };
  const strap = { color: "#d4357f", roughness: 0.8 };

  return (
    <group>
      <group scale={[1, 0.82, 0.88]}>
        <mesh rotation-z={Math.PI / 2}><capsuleGeometry args={[0.4, 0.75, 8, 32]} /><meshStandardMaterial {...fabric} /></mesh>
        {[-0.34, 0.34].map((x) => (
          <mesh key={x} position={[x, 0, 0]} rotation-y={Math.PI / 2}><torusGeometry args={[0.405, 0.022, 8, 48]} /><meshStandardMaterial {...strap} /></mesh>
        ))}
        {[-0.77, 0.77].map((x) => (
          <mesh key={x} position={[x, 0, 0]} rotation-y={Math.PI / 2}><torusGeometry args={[0.3, 0.012, 8, 40]} /><meshStandardMaterial color="#120a1c" /></mesh>
        ))}
      </group>
      {/* open zip with money showing */}
      <mesh position={[0, 0.325, 0]}><boxGeometry args={[0.9, 0.025, 0.3]} /><meshStandardMaterial color="#09050e" /></mesh>
      {[-0.17, 0.17].map((z) => (
        <mesh key={z} position={[0, 0.34, z]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.014, 0.014, 0.92, 8]} /><meshStandardMaterial {...steel} /></mesh>
      ))}
      <CashBundle position={[-0.22, 0.38, 0.03]} rotation={[0.1, 0.3, 0.22]} />
      <CashBundle position={[0.12, 0.4, -0.04]} rotation={[-0.12, -0.2, -0.18]} />
      <CashBundle position={[0.3, 0.37, 0.07]} rotation={[0.05, 0.5, 0.1]} />
      <mesh geometry={handle} position={[0, 0, 0.18]} rotation-x={0.28}><meshStandardMaterial {...strap} /></mesh>
      <mesh geometry={handle} position={[0, 0, -0.18]} rotation-x={-0.28}><meshStandardMaterial {...strap} /></mesh>
      {/* loose bundles on the table */}
      <CashBundle position={[0.78, -0.28, 0.42]} rotation={[0, 0.6, 0]} />
      <CashBundle position={[0.8, -0.19, 0.44]} rotation={[0, 0.25, 0]} />
      <CashBundle position={[-0.82, -0.28, 0.4]} rotation={[0, -0.4, 0]} />
    </group>
  );
}

/* ---------------------------------------------------------------- masks */

/** Places a feature on the front of the face ellipsoid. */
const onFace = (x: number, y: number): [number, number, number] => [x, y, 0.17 * Math.sqrt(Math.max(0, 1 - (x / 0.27) ** 2 - (y / 0.37) ** 2)) + 0.006];

function Mask({ shell, eyes, accent }: { shell: string; eyes: string; accent: string }) {
  return (
    <group>
      <mesh scale={[0.27, 0.37, 0.17]}>
        <sphereGeometry args={[1, 48, 32, 0, Math.PI]} />
        <meshPhysicalMaterial color={shell} roughness={0.3} clearcoat={0.8} side={2} />
      </mesh>
      {[-0.1, 0.1].map((x) => (
        <mesh key={x} position={onFace(x, 0.07)} scale={[1, 0.62, 0.2]} rotation={[0, x * 3.2, x * 2]}><sphereGeometry args={[0.062, 24, 16]} /><meshStandardMaterial color={eyes} roughness={0.9} /></mesh>
      ))}
      {[[-0.07, -0.09], [0, -0.09], [0.07, -0.09], [-0.035, -0.15], [0.035, -0.15], [-0.07, -0.21], [0, -0.21], [0.07, -0.21]].map(([x, y]) => (
        <mesh key={`${x}${y}`} position={onFace(x, y)} scale={[1, 1, 0.3]}><sphereGeometry args={[0.017, 12, 8]} /><meshStandardMaterial color={eyes} /></mesh>
      ))}
      <mesh position={onFace(0, 0.24)} rotation={[-0.6, 0, 0]}><coneGeometry args={[0.05, 0.12, 3]} /><meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.35} /></mesh>
      {[-0.17, 0.17].map((x) => (
        <mesh key={x} position={onFace(x, -0.05)} rotation={[0, x * 4.4, x * 5]} scale={[1, 1, 0.25]}><coneGeometry args={[0.03, 0.14, 3]} /><meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.35} /></mesh>
      ))}
    </group>
  );
}

/* ---------------------------------------------------------------- vault */

function Gold() {
  const bar = useDisposable(() => extrude([[-0.2, -0.06], [0.2, -0.06], [0.15, 0.06], [-0.15, 0.06]], 0.18));
  return (
    <group position={[0, 0, -2.2]}>
      {[0.45, 1.45, 2.45].map((y) => (
        <group key={y}>
          <mesh position={[0, y - 0.11, 0]}><boxGeometry args={[4.4, 0.06, 0.55]} /><meshStandardMaterial {...darkSteel} /></mesh>
          {[-1.6, -0.55, 0.55, 1.6].map((cx) =>
            [[-0.22, 0], [0.22, 0], [0, 0.13]].map(([dx, dy]) => (
              <mesh key={`${cx}${dx}${dy}`} geometry={bar} position={[cx + dx, y + dy - 0.01, 0]}><meshStandardMaterial {...gold} /></mesh>
            )),
          )}
        </group>
      ))}
    </group>
  );
}

function Room() {
  // A wall with a round doorway cut through it.
  const wall = useDisposable(() => {
    const shape = new Shape();
    shape.moveTo(-9, 0).lineTo(9, 0).lineTo(9, 7).lineTo(-9, 7).lineTo(-9, 0);
    const hole = new Path();
    hole.absarc(0, 1.7, 1.65, 0, Math.PI * 2, true);
    shape.holes.push(hole);
    return new ShapeGeometry(shape, 64);
  });
  return (
    <group>
      <mesh geometry={wall}><meshStandardMaterial color="#1d1530" roughness={0.75} metalness={0.35} /></mesh>
      <mesh position={[0, 1.7, 0.02]}><torusGeometry args={[1.72, 0.12, 20, 96]} /><meshStandardMaterial {...darkSteel} /></mesh>
      <mesh position={[0, 1.7, 0.09]}><torusGeometry args={[1.9, 0.018, 8, 96]} /><meshBasicMaterial color="#ff3d9a" toneMapped={false} /></mesh>
      <mesh position={[0, 1.7, -2.6]}><planeGeometry args={[6, 5]} /><meshStandardMaterial color="#140d22" roughness={0.9} /></mesh>
      <mesh rotation-x={-Math.PI / 2}><planeGeometry args={[18, 18]} /><meshStandardMaterial color="#100b1b" roughness={0.45} metalness={0.5} /></mesh>
    </group>
  );
}

function Door({ open, still }: { open: boolean; still: boolean }) {
  const hinge = useRef<Group>(null);
  const wheel = useRef<Group>(null);
  const progress = useRef(0);

  useFrame((_, delta) => {
    progress.current = still ? Number(open) : MathUtils.clamp(progress.current + (open ? delta : -delta) / 2.8, 0, 1);
    const p = progress.current;
    // First the wheel spins, then the door swings.
    if (wheel.current) wheel.current.rotation.z = -MathUtils.smootherstep(p, 0, 0.5) * Math.PI * 3;
    if (hinge.current) hinge.current.rotation.y = -MathUtils.smootherstep(p, 0.4, 1) * 1.95;
  });

  return (
    <group ref={hinge} position={[-1.68, 1.7, 0.16]}>
      <group position={[1.68, 0, 0]}>
        <mesh rotation-x={Math.PI / 2}><cylinderGeometry args={[1.66, 1.6, 0.28, 96]} /><meshStandardMaterial {...steel} /></mesh>
        {[1.42, 1.05, 0.62].map((r) => (
          <mesh key={r} position={[0, 0, 0.15]}><torusGeometry args={[r, 0.035, 12, 96]} /><meshStandardMaterial {...darkSteel} /></mesh>
        ))}
        {Array.from({ length: 16 }, (_, i) => (i / 16) * Math.PI * 2).map((a) => (
          <mesh key={a} position={[Math.cos(a) * 1.24, Math.sin(a) * 1.24, 0.16]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.065, 0.075, 0.08, 20]} /><meshStandardMaterial {...steel} /></mesh>
        ))}
        <group ref={wheel} position={[0, 0, 0.32]}>
          <mesh><torusGeometry args={[0.46, 0.045, 14, 64]} /><meshStandardMaterial {...gold} /></mesh>
          {[0, 1, 2].map((i) => (
            <mesh key={i} rotation-z={(i * Math.PI) / 3}><cylinderGeometry args={[0.03, 0.03, 1.1, 12]} /><meshStandardMaterial {...gold} /></mesh>
          ))}
          <mesh rotation-x={Math.PI / 2}><cylinderGeometry args={[0.15, 0.15, 0.14, 32]} /><meshStandardMaterial {...steel} /></mesh>
        </group>
      </group>
    </group>
  );
}

/* ---------------------------------------------------------------- scene */

const views: Record<LootId, { position: [number, number, number]; target: [number, number, number]; width: number }> = {
  all: { position: [0.4, 2.2, 5.1], target: [0, 1.35, 0.4], width: 3.8 },
  rifle: { position: [0.1, 2.35, 3.4], target: [0, 2.05, 0.4], width: 3.2 },
  duffel: { position: [-0.5, 1.75, 3.3], target: [-0.75, 0.9, 0.9], width: 2.2 },
  masks: { position: [0.95, 1.4, 3.0], target: [0.95, 0.95, 1.0], width: 1.5 },
  gold: { position: [0, 1.9, 1.5], target: [0, 1.4, -2.2], width: 3.2 },
};

function Rig({ open, focus, still }: { open: boolean; focus: LootId; still: boolean }) {
  const look = useRef(new Vector3(0, 1.7, 0));
  const goal = useRef({ position: new Vector3(), target: new Vector3() });
  useFrame(({ camera, pointer, size }, delta) => {
    const view = open ? views[focus] : { position: [0, 1.8, 6.6], target: [0, 1.7, 0], width: 4.2 };
    const aspect = size.width / size.height;
    // Step back until the subject's width fits narrow screens.
    const pull = Math.max(1, view.width / (aspect * 3));
    const { position, target } = goal.current;
    target.fromArray(view.target);
    position.fromArray(view.position).sub(target).multiplyScalar(pull).add(target);
    if (!still) {
      position.x += pointer.x * 0.35;
      position.y += pointer.y * 0.2;
    }
    const ease = still ? 1 : 1 - Math.exp(-2.6 * delta);
    camera.position.lerp(position, ease);
    look.current.lerp(target, ease);
    camera.lookAt(look.current);
  });
  return null;
}

/** A slow idle turn on whichever prop is being inspected. */
function Turntable({ active, children, position, rotation = 0 }: { active: boolean; children: React.ReactNode; position: [number, number, number]; rotation?: number }) {
  const group = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (!group.current) return;
    const sway = active ? Math.sin(clock.elapsedTime * 0.9) * 0.55 : 0;
    group.current.rotation.y = MathUtils.lerp(group.current.rotation.y, rotation + sway, 0.06);
  });
  return <group ref={group} position={position} rotation-y={rotation}>{children}</group>;
}

interface Props {
  open: boolean;
  focus: LootId;
  active: boolean;
  compact: boolean;
  still: boolean;
}

export default function VaultScene({ open, focus, active, compact, still }: Props) {
  return (
    <Canvas frameloop={active ? "always" : "never"} dpr={compact ? 1 : [1, 1.5]} camera={{ fov: 40, position: [0, 1.8, 6.6] }} style={{ touchAction: "pan-y" }}>
      <color attach="background" args={["#0b0714"]} />
      <fog attach="fog" args={["#0b0714", 9, 20]} />
      <ambientLight intensity={0.45} />
      <directionalLight position={[2, 5, 4]} intensity={1.5} color="#ffe0cc" />
      <pointLight position={[0, 3.1, -1.2]} intensity={9} color="#ffb45c" />
      <pointLight position={[-2.6, 2, 1.8]} intensity={10} color="#ff3d9a" />
      <pointLight position={[2.6, 2, 1.8]} intensity={10} color="#6f5cff" />

      <Environment resolution={compact ? 128 : 256} frames={1}>
        <Lightformer intensity={2.5} position={[0, 4, 2]} rotation-x={Math.PI / 2} scale={[7, 3, 1]} />
        <Lightformer intensity={3} color="#ff3d9a" position={[-5, 2, 2]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} />
        <Lightformer intensity={3} color="#7c4dff" position={[5, 2, 2]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} />
        <Lightformer intensity={1.4} position={[0, 2, 7]} rotation-y={Math.PI} scale={[6, 2, 1]} />
      </Environment>

      <Room />
      <Gold />
      <Door open={open} still={still} />

      {/* The table sits just inside the doorway. */}
      {/* Cleared away while the gold wall is being inspected. */}
      <group visible={open && focus !== "gold"}>
        <mesh position={[0, 0.68, 0.8]}><boxGeometry args={[3, 0.1, 1.2]} /><meshStandardMaterial {...darkSteel} /></mesh>
        {[-1.35, 1.35].map((x) => (
          <mesh key={x} position={[x, 0.33, 0.8]}><boxGeometry args={[0.1, 0.66, 1]} /><meshStandardMaterial {...darkSteel} /></mesh>
        ))}
        <Turntable active={!still && focus === "rifle"} position={[0, 2.15, 0.4]}><Rifle /></Turntable>
        <Turntable active={!still && focus === "duffel"} position={[-0.7, 1.05, 0.9]} rotation={0.25}><Duffel /></Turntable>
        <Turntable active={!still && focus === "masks"} position={[0.95, 1.1, 1.0]} rotation={-0.2}>
          <group position={[-0.24, 0, 0]} rotation={[-0.15, 0.25, 0.08]}><Mask shell="#efe8dc" eyes="#0a070d" accent="#c8102e" /></group>
          <group position={[0.32, -0.02, 0.05]} rotation={[-0.15, -0.3, -0.1]}><Mask shell="#17111f" eyes="#38f0e0" accent="#ff3d9a" /></group>
        </Turntable>
      </group>

      <Rig open={open} focus={focus} still={still} />
    </Canvas>
  );
}
