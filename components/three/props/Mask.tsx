"use client";

import { surface, useGeometry } from "./geometry";
import { MASK, maskPaint, useTextures, type MaskStyle } from "./textures";

const bump = (v: number, centre: number, spread: number) => Math.exp(-(((v - centre) / spread) ** 2));

/** A sculpted face shell: u runs left to right, v from chin to crown. */
function face(u: number, v: number): [number, number, number] {
  const t = v * 2 - 1;
  // Outline: broad cheekbones, narrower chin.
  const width = MASK.w * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(t), 2.5)), 0.5) * (t < 0 ? 1 + t * 0.2 : 1);
  const s = u * 2 - 1;
  const x = s * width;
  const y = t * MASK.h;
  const dome = 0.2 * Math.pow(Math.max(0, 1 - Math.abs(s) ** 2.2), 0.55) * (1 - 0.28 * t * t);
  const nx = x / MASK.w;
  const ny = y / MASK.h;
  const nose = 0.085 * bump(nx, 0, 0.14) * bump(ny, -0.08, 0.2) * (ny < 0.2 ? 1 : 0.4);
  const brow = 0.032 * bump(ny, 0.23, 0.09) * (1 - 0.4 * bump(nx, 0, 0.15));
  const sockets = -0.042 * (bump(nx, -0.38, 0.2) + bump(nx, 0.38, 0.2)) * bump(ny, 0.1, 0.1);
  const cheeks = 0.022 * (bump(nx, -0.55, 0.22) + bump(nx, 0.55, 0.22)) * bump(ny, -0.14, 0.16);
  const chin = 0.028 * bump(nx, 0, 0.3) * bump(ny, -0.78, 0.13);
  const mouth = 0.014 * bump(nx, 0, 0.35) * (bump(ny, -0.45, 0.045) - 1.4 * bump(ny, -0.52, 0.025));
  return [x, y, dome + nose + brow + sockets + cheeks + chin + mouth];
}

export function Mask({ style }: { style: MaskStyle }) {
  const textures = useTextures(() => ({ paint: maskPaint(style) }));
  const shell = useGeometry(() => surface(96, 128, face, (_u, _v, [x, y]) => [x / (MASK.w * 2) + 0.5, y / (MASK.h * 2) + 0.5]));
  const rim = useGeometry(() => surface(1, 160, (u, v) => {
    const side = v < 0.5 ? 0 : 1;
    const t = side ? (1 - v) * 2 : v * 2;
    const [x, y, z] = face(side, t);
    return [x, y, z - u * 0.035];
  }));
  const glossy = style === "bone";

  return (
    <group>
      <mesh geometry={shell} castShadow>
        <meshPhysicalMaterial map={textures.paint} alphaTest={0.5} side={2} roughness={glossy ? 0.34 : 0.26} clearcoat={glossy ? 0.7 : 1} clearcoatRoughness={0.2} metalness={glossy ? 0 : 0.25} />
      </mesh>
      <mesh geometry={rim}><meshStandardMaterial color={glossy ? "#cfc6b6" : "#0c0a12"} roughness={0.5} side={2} /></mesh>
      {/* Elastic strap. */}
      <mesh position={[0, 0.06, -0.01]} rotation-x={Math.PI / 2} scale={[1, 0.55, 1]}>
        <torusGeometry args={[0.285, 0.011, 8, 48, Math.PI]} />
        <meshStandardMaterial color="#08070b" roughness={0.9} />
      </mesh>
    </group>
  );
}
