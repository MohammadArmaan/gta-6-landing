"use client";

import { Environment, Lightformer, MeshReflectorMaterial, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, type ReactNode } from "react";
import { Group, MathUtils, Object3D, SpotLight, Vector3 } from "three";
import { Effects } from "./Effects";
import { Duffel } from "./props/Duffel";
import { Stack } from "./props/Gold";
import { Mask } from "./props/Mask";
import { Rifle } from "./props/Rifle";
import { Doorway, DOOR_Y, VaultDoor } from "./props/VaultDoor";
import type { LootId } from "./VaultStage";

/**
 * The heist, staged like a gallery: each piece of the score on its own lit
 * plinth. All props are modelled and textured in code (see ./props).
 */

function Plinth({ position, height, width = 1.5 }: { position: [number, number]; height: number; width?: number }) {
  return (
    <group position={[position[0], 0, position[1]]}>
      <RoundedBox args={[width, height, 0.75]} radius={0.025} position-y={height / 2} castShadow receiveShadow>
        <meshStandardMaterial color="#15101f" roughness={0.38} metalness={0.6} />
      </RoundedBox>
      <mesh position={[0, height - 0.06, 0.377]}><boxGeometry args={[width - 0.16, 0.012, 0.004]} /><meshBasicMaterial color={[2.6, 0.4, 1.3]} toneMapped={false} /></mesh>
    </group>
  );
}

function KeyLight({ position, target, intensity, color = "#ffe9d6", shadows }: { position: [number, number, number]; target: [number, number, number]; intensity: number; color?: string; shadows: boolean }) {
  const light = useRef<SpotLight>(null);
  const aim = useRef<Object3D>(null);
  useFrame(() => {
    if (light.current && aim.current) light.current.target = aim.current;
  });
  return (
    <>
      <spotLight ref={light} position={position} angle={0.5} penumbra={0.85} intensity={intensity} color={color} distance={10} castShadow={shadows} shadow-mapSize={[1024, 1024]} shadow-bias={-0.0004} />
      <object3D ref={aim} position={target} />
    </>
  );
}

function Interior() {
  return (
    <group>
      {/* back wall with lit niches of gold */}
      <mesh position={[0, 2, -2.9]} receiveShadow><planeGeometry args={[7, 6]} /><meshStandardMaterial color="#171027" roughness={0.7} metalness={0.4} /></mesh>
      {[0.62, 1.62, 2.62].map((y) => (
        <group key={y} position={[0, y, -2.62]}>
          <mesh receiveShadow><boxGeometry args={[4.6, 0.05, 0.55]} /><meshStandardMaterial color="#35303f" metalness={1} roughness={0.35} /></mesh>
          <mesh position={[0, -0.035, 0.27]}><boxGeometry args={[4.6, 0.012, 0.012]} /><meshBasicMaterial color={[2.4, 1.4, 0.5]} toneMapped={false} /></mesh>
          {[-1.65, -0.55, 0.55, 1.65].map((x) => (
            <Stack key={x} base={2} position={[x, 0.025, 0]} />
          ))}
        </group>
      ))}
    </group>
  );
}

const views: Record<LootId, { position: [number, number, number]; target: [number, number, number]; width: number }> = {
  all: { position: [0.3, 2.35, 5.2], target: [0, 1.3, 0.1], width: 4 },
  rifle: { position: [0.15, 2.15, 3.0], target: [0, 1.86, 0], width: 3.1 },
  duffel: { position: [-0.75, 1.9, 3.1], target: [-1.02, 0.98, 0.75], width: 2 },
  masks: { position: [0.9, 1.6, 3.0], target: [1.05, 1.17, 0.75], width: 1.5 },
  gold: { position: [0.4, 2.0, 1.2], target: [0, 1.55, -2.6], width: 3.4 },
};

function Rig({ open, focus, still }: { open: boolean; focus: LootId; still: boolean }) {
  const look = useRef(new Vector3(0, DOOR_Y, 0));
  const goal = useRef({ position: new Vector3(), target: new Vector3() });
  useFrame(({ camera, pointer, size }, delta) => {
    const view = open ? views[focus] : { position: [0, 1.85, 6.8], target: [0, DOOR_Y, 0], width: 4.6 };
    // Step back until the subject's width fits narrow screens.
    const pull = Math.max(1, view.width / ((size.width / size.height) * 3));
    const { position, target } = goal.current;
    target.fromArray(view.target);
    position.fromArray(view.position).sub(target).multiplyScalar(pull).add(target);
    if (!still) {
      position.x += pointer.x * 0.3;
      position.y += pointer.y * 0.16;
    }
    const ease = still ? 1 : 1 - Math.exp(-2.4 * delta);
    camera.position.lerp(position, ease);
    look.current.lerp(target, ease);
    camera.lookAt(look.current);
  });
  return null;
}

/** A slow idle turn on whichever piece is being inspected. */
function Turntable({ active, children, position, rotation = 0 }: { active: boolean; children: ReactNode; position: [number, number, number]; rotation?: number }) {
  const group = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (!group.current) return;
    const sway = active ? Math.sin(clock.elapsedTime * 0.7) * 0.6 : 0;
    group.current.rotation.y = MathUtils.lerp(group.current.rotation.y, rotation + sway, 0.05);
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
    <Canvas shadows={!compact && "percentage"} frameloop={active ? "always" : "never"} dpr={compact ? [1, 1.4] : [1, 1.6]} camera={{ fov: 38, position: [0, 1.85, 6.8] }} style={{ touchAction: "pan-y" }}>
      <color attach="background" args={["#0b0714"]} />
      <fog attach="fog" args={["#0b0714", 9, 19]} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[1.5, 3, 6]} intensity={0.9} color="#fff1e4" />
      <KeyLight position={[0.5, 4.4, 3.4]} target={[0, 1.2, 0.2]} intensity={75} shadows={!compact} />
      <KeyLight position={[-3.4, 3.2, 2.2]} target={[-0.8, 1, 0.5]} intensity={34} color="#ff5aa8" shadows={false} />
      <KeyLight position={[3.4, 3.2, 2.2]} target={[0.8, 1, 0.5]} intensity={34} color="#8a74ff" shadows={false} />
      <pointLight position={[0, 3.1, -1.8]} intensity={12} color="#ffb45c" />
      {/* warm wash on the gold, pink rim behind the rifle */}
      <pointLight position={[-1.4, 1.7, -1.5]} intensity={6} color="#ffd08a" />
      <pointLight position={[1.4, 1.7, -1.5]} intensity={6} color="#ffd08a" />
      <pointLight position={[0, 2.5, -0.7]} intensity={5} color="#ff6fb4" />

      <Environment resolution={compact ? 128 : 256} frames={1}>
        <Lightformer intensity={1.8} position={[0, 4, 2]} rotation-x={Math.PI / 2} scale={[7, 2, 1]} />
        <Lightformer intensity={2.6} color="#ff3d9a" position={[-5, 2, 1]} rotation-y={Math.PI / 2} scale={[5, 1.2, 1]} />
        <Lightformer intensity={2.6} color="#7c4dff" position={[5, 2, 1]} rotation-y={-Math.PI / 2} scale={[5, 1.2, 1]} />
        <Lightformer intensity={1.1} position={[-1.5, 2.2, 7]} rotation-y={Math.PI} scale={[2.5, 3, 1]} />
        <Lightformer intensity={0.7} position={[2.5, 1.5, 7]} rotation-y={Math.PI} scale={[1, 3, 1]} />
      </Environment>

      <mesh rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[20, 20]} />
        {compact ? (
          <meshStandardMaterial color="#120d1d" roughness={0.4} metalness={0.6} />
        ) : (
          <MeshReflectorMaterial resolution={512} blur={[320, 90]} mixBlur={1} mixStrength={6} roughness={0.85} color="#17111f" metalness={0.6} depthScale={0.8} mirror={0} />
        )}
      </mesh>

      <Doorway />
      <Interior />
      <VaultDoor open={open} still={still} />

      {/* Cleared away while the gold wall is being inspected. */}
      <group visible={open && focus !== "gold"}>
        <Plinth position={[-1.02, 0.75]} height={0.66} width={1.55} />
        <Plinth position={[1.05, 0.75]} height={0.68} width={1.15} />
        <Plinth position={[0, -0.15]} height={1.1} width={0.7} />
        <Turntable active={!still && focus === "duffel"} position={[-1.06, 0.93, 0.7]} rotation={0.28}>
          <group scale={0.8}><Duffel /></group>
        </Turntable>
        <Turntable active={!still && focus === "rifle"} position={[-0.04, 1.9, 0]} rotation={0.08}>
          <group scale={0.82}><Rifle /></group>
          {[-0.4, 0.45].map((x) => (
            <mesh key={x} position={[x, -0.4, -0.05]}><cylinderGeometry args={[0.012, 0.012, 0.8, 12]} /><meshStandardMaterial color="#8d91a0" metalness={1} roughness={0.3} /></mesh>
          ))}
        </Turntable>
        <Turntable active={!still && focus === "masks"} position={[1.05, 1.2, 0.75]} rotation={-0.16}>
          {([["bone", -0.24, 0.28], ["neon", 0.27, -0.3]] as const).map(([style, x, turn]) => (
            <group key={style} position={[x, 0, 0]}>
              <group position-y={0.04} rotation={[-0.08, turn, 0]} scale={0.82}><Mask style={style} /></group>
              <mesh position={[0, -0.4, 0.02]} castShadow><cylinderGeometry args={[0.014, 0.014, 0.22, 12]} /><meshStandardMaterial color="#8d91a0" metalness={1} roughness={0.3} /></mesh>
              <mesh position={[0, -0.5, 0.02]}><cylinderGeometry args={[0.14, 0.16, 0.035, 40]} /><meshStandardMaterial color="#35303f" metalness={1} roughness={0.35} /></mesh>
            </group>
          ))}
        </Turntable>
        {/* spare bars on the floor */}
        <Stack base={3} position={[-2.0, 0, -0.6]} rotation={0.45} />
        <Stack base={3} position={[2.0, 0, -0.6]} rotation={-0.45} />
      </group>

      <Rig open={open} focus={focus} still={still} />
      {!compact && <Effects />}
    </Canvas>
  );
}
