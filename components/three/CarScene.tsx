"use client";

import { Environment, Lightformer, MeshReflectorMaterial, useGLTF } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef, type RefObject } from "react";
import { CanvasTexture, Color, MathUtils, Mesh, MeshStandardMaterial } from "three";
import { Effects } from "./Effects";

const MODEL = "/models/car-concept.glb";
const PAINTED = /^Paint 1 Carmine$/;

interface Props {
  /** Target camera angle, written by drag and buttons without re-rendering. */
  angleRef: RefObject<number>;
  color: string;
  spin: boolean;
  active: boolean;
  compact: boolean;
  onReady: () => void;
}

function Car({ color, onReady }: { color: string; onReady: () => void }) {
  // No Draco (it would need a remote decoder); the file is meshopt-compressed.
  const { scene } = useGLTF(MODEL, false, true);
  const paint = useMemo(() => {
    const found: MeshStandardMaterial[] = [];
    scene.traverse((node) => {
      if (node instanceof Mesh && node.material instanceof MeshStandardMaterial && PAINTED.test(node.material.name)) {
        found.push(node.material);
      }
    });
    return found;
  }, [scene]);
  const target = useRef(new Color(color));

  useEffect(onReady, [onReady]);
  useEffect(() => {
    target.current.set(color);
  }, [color]);
  useFrame((_, delta) => {
    for (const material of paint) material.color.lerp(target.current, Math.min(1, delta * 6));
  });

  return <primitive object={scene} />;
}

/** A painted soft shadow: grounds the car without a second render pass. */
function FloorShadow() {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 128;
    const context = canvas.getContext("2d")!;
    const gradient = context.createRadialGradient(64, 64, 8, 64, 64, 64);
    gradient.addColorStop(0, "rgba(0,0,0,0.92)");
    gradient.addColorStop(0.6, "rgba(0,0,0,0.7)");
    gradient.addColorStop(1, "rgba(0,0,0,0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, 128, 128);
    return new CanvasTexture(canvas);
  }, []);
  useEffect(() => () => texture.dispose(), [texture]);

  return (
    <mesh rotation-x={-Math.PI / 2} position={[0, 0.006, 0.2]}>
      <planeGeometry args={[3.4, 5.8]} />
      <meshBasicMaterial map={texture} transparent depthWrite={false} />
    </mesh>
  );
}

/** Orbits the camera around the car. */
function Rig({ angleRef, spin }: { angleRef: RefObject<number>; spin: boolean }) {
  const current = useRef<number | null>(null);
  useFrame(({ camera, pointer, size }, delta) => {
    if (spin) angleRef.current += delta * 0.18;
    current.current = MathUtils.damp(current.current ?? angleRef.current, angleRef.current, 4, delta);
    // Pull back on narrow screens so the whole car stays in frame.
    const distance = 6.6 * Math.max(1, 1.45 / (size.width / size.height));
    camera.position.set(
      Math.sin(current.current + pointer.x * 0.08) * distance,
      1.55 + pointer.y * 0.25,
      Math.cos(current.current + pointer.x * 0.08) * distance,
    );
    camera.lookAt(0, 0.5, 0);
  });
  return null;
}

export default function CarScene({ angleRef, color, spin, active, compact, onReady }: Props) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={compact ? 1 : [1, 1.6]}
      camera={{ fov: 32, position: [4, 1.5, 5] }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      style={{ touchAction: "pan-y" }}
    >
      <color attach="background" args={["#0c0616"]} />
      <fog attach="fog" args={["#0c0616", 10, 22]} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 6, 2]} intensity={1.4} color="#ffd7c2" />

      <Suspense fallback={null}>
        <Car color={color} onReady={onReady} />
        <FloorShadow />
      </Suspense>

      {/* Built from light panels, so no HDR file is downloaded. */}
      <Environment resolution={compact ? 128 : 256} frames={1}>
        <Lightformer intensity={2.4} position={[0, 4, 0]} rotation-x={Math.PI / 2} scale={[8, 3, 1]} />
        <Lightformer intensity={4} color="#ff3d9a" position={[-5, 1.5, 1]} rotation-y={Math.PI / 2} scale={[8, 1, 1]} />
        <Lightformer intensity={4} color="#7c4dff" position={[5, 1.5, -1]} rotation-y={-Math.PI / 2} scale={[8, 1, 1]} />
        <Lightformer intensity={2} color="#ff8a4c" position={[0, 1.5, -6]} scale={[7, 1.2, 1]} />
        <Lightformer intensity={1.2} position={[0, 1.5, 6]} rotation-y={Math.PI} scale={[7, 1, 1]} />
      </Environment>

      <mesh rotation-x={-Math.PI / 2} position-y={-0.01}>
        <circleGeometry args={[14, 64]} />
        {compact ? (
          <meshStandardMaterial color="#0f0919" roughness={0.6} metalness={0.2} />
        ) : (
          // A wet-look floor mirrors the car and the neon rings.
          <MeshReflectorMaterial resolution={1024} blur={[260, 80]} mixBlur={0.9} mixStrength={9} roughness={0.8} color="#0e0a18" metalness={0.55} depthScale={1} mirror={0} />
        )}
      </mesh>
      {[
        [3.1, "#ff3d9a"],
        [3.5, "#7c4dff"],
      ].map(([radius, ring]) => (
        <mesh key={radius} rotation-x={-Math.PI / 2} position-y={0.002}>
          <ringGeometry args={[Number(radius), Number(radius) + 0.035, 96]} />
          <meshBasicMaterial color={new Color(String(ring)).multiplyScalar(2.4)} toneMapped={false} />
        </mesh>
      ))}

      <Rig angleRef={angleRef} spin={spin} />
      {!compact && <Effects />}
    </Canvas>
  );
}
