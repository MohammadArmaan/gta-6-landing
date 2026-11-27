"use client";

import { useEffect, useRef } from "react";
import { InstancedMesh, Matrix4, Vector3 } from "three";
import { Bundle } from "./Cash";
import { ribbon, surface, useGeometry } from "./geometry";
import { banknote, noteEdges, useTextures, weave } from "./textures";

const HALF = 0.78;

/** Cross-section radius along the bag: full in the middle, pinched at the ends. */
const girth = (x: number) => 1 - 0.32 * Math.pow(Math.abs(x / HALF), 6);

/** Point on the bag skin: x along the bag, angle around it (0 = top). */
function skin(x: number, angle: number, lift = 0): [number, number, number] {
  const k = girth(x);
  const squircle = (v: number) => Math.sign(v) * Math.pow(Math.abs(v), 0.72);
  const wrinkle = 0.011 * Math.sin(x * 17 + angle * 3) + 0.008 * Math.sin(x * 31 - angle * 7);
  const z = squircle(Math.sin(angle)) * (0.38 * k + wrinkle + lift);
  let y = squircle(Math.cos(angle)) * (0.31 * k + wrinkle + lift);
  // Weight flattens the base.
  if (y < -0.25) y = -0.25 + (y + 0.25) * 0.15 - lift * 0.2;
  return [x, y, z];
}

const OPENING = 0.55;

export function Duffel() {
  const textures = useTextures(() => ({ weave: weave(), note: banknote(), edge: noteEdges() }));
  const teeth = useRef<InstancedMesh>(null);

  // The shell leaves a slot open along the top.
  const body = useGeometry(() =>
    surface(
      96,
      72,
      (u, v) => {
        const x = -HALF + u * HALF * 2;
        const gap = Math.abs(x) < 0.52 ? OPENING * Math.sqrt(1 - (x / 0.52) ** 2) : 0;
        return skin(x, gap + v * (Math.PI * 2 - gap * 2));
      },
      (u, v) => [u * 14, v * 18],
    ),
  );
  const cap = useGeometry(() =>
    surface(
      48,
      8,
      (u, v) => {
        const [, y, z] = skin(HALF, u * Math.PI * 2);
        return [HALF + 0.07 * (1 - v * v), y * v, z * v];
      },
      (u, v) => [u * 12, v * 3],
    ),
  );
  const straps = useGeometry(() =>
    ribbon(
      Array.from({ length: 25 }, (_, i) => new Vector3(...skin(-0.34, OPENING + (i / 24) * (Math.PI * 2 - OPENING * 2), 0.014))),
      0.1,
      new Vector3(1, 0, 0),
    ),
  );
  const handle = useGeometry(() => {
    const side = (x: number, y: number) => new Vector3(x, y, skin(x, 1.1, 0.02)[2]);
    return ribbon(
      [side(-0.34, 0.17), new Vector3(-0.3, 0.42, 0.24), new Vector3(-0.17, 0.57, 0.16), new Vector3(0.17, 0.57, 0.16), new Vector3(0.3, 0.42, 0.24), side(0.34, 0.17)],
      0.062,
      new Vector3(0, 0.25, 1),
    );
  });
  const grip = useGeometry(() => ribbon([new Vector3(-0.13, 0.572, 0.16), new Vector3(0.13, 0.572, 0.16)], 0.1, new Vector3(0, 0.25, 1), 8));
  const lip = useGeometry(() =>
    ribbon(
      Array.from({ length: 25 }, (_, i) => {
        const x = -0.52 + (i / 24) * 1.04;
        return new Vector3(...skin(x, OPENING * Math.sqrt(Math.max(0, 1 - (x / 0.52) ** 2)), 0.006));
      }),
      0.035,
      new Vector3(0, -0.4, 1),
    ),
  );

  useEffect(() => {
    const mesh = teeth.current;
    if (!mesh) return;
    const matrix = new Matrix4();
    for (let i = 0; i < mesh.count; i++) {
      const front = i < mesh.count / 2;
      const x = -0.5 + ((i % (mesh.count / 2)) / (mesh.count / 2 - 1)) * 1.0;
      const angle = OPENING * Math.sqrt(Math.max(0, 1 - (x / 0.52) ** 2));
      const [, y, z] = skin(x, angle, 0.016);
      matrix.makeTranslation(x, y, front ? z : -z);
      mesh.setMatrixAt(i, matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, []);

  const nylon = <meshStandardMaterial color="#4a3a63" roughness={0.8} metalness={0.05} bumpMap={textures.weave} bumpScale={1.4} side={2} />;
  const webbing = <meshStandardMaterial color="#101015" roughness={0.7} bumpMap={textures.weave} bumpScale={2} side={2} />;
  const cash = { note: textures.note, edge: textures.edge };

  return (
    <group>
      <mesh geometry={body} castShadow receiveShadow>{nylon}</mesh>
      <mesh geometry={cap}>{nylon}</mesh>
      <mesh geometry={cap} scale={[-1, 1, 1]}>{nylon}</mesh>
      {[1, -1].map((s) => (
        <mesh key={s} geometry={straps} scale={[s, 1, 1]}>{webbing}</mesh>
      ))}
      {[1, -1].map((s) => (
        <group key={s} scale={[1, 1, s]}>
          <mesh geometry={handle} castShadow><meshStandardMaterial color="#d63384" roughness={0.6} bumpMap={textures.weave} bumpScale={2} side={2} /></mesh>
          <mesh geometry={grip}><meshStandardMaterial color="#141018" roughness={0.45} side={2} /></mesh>
          <mesh geometry={lip}><meshStandardMaterial color="#c92b78" roughness={0.6} side={2} /></mesh>
        </group>
      ))}
      <instancedMesh ref={teeth} args={[undefined, undefined, 96]}>
        <boxGeometry args={[0.012, 0.014, 0.022]} />
        <meshStandardMaterial color="#c9a45a" metalness={1} roughness={0.3} />
      </instancedMesh>

      {/* The money, filling the opening. */}
      {[-0.31, 0.02, 0.33].map((x, i) =>
        [-0.07, 0.09].map((z, j) => (
          <Bundle key={`${x}${z}`} {...cash} position={[x, 0.17 + ((i + j) % 2) * 0.055, z]} rotation={[(j - 0.5) * 0.25, (i - 1) * 0.28 + j * 0.2, (i - 1) * -0.14]} />
        )),
      )}
      <Bundle {...cash} position={[-0.14, 0.28, 0.0]} rotation={[0.1, 0.5, 0.16]} />
      <Bundle {...cash} position={[0.2, 0.29, 0.02]} rotation={[-0.08, -0.35, -0.2]} />

      {/* Loose stacks beside the bag. */}
      {[0, 1, 2].map((i) => (
        <Bundle key={i} {...cash} position={[0.74 - i * 0.01, -0.235 + i * 0.077, 0.4]} rotation={[0, 0.5 - i * 0.18, 0]} />
      ))}
      <Bundle {...cash} position={[-0.7, -0.235, 0.44]} rotation={[0, -0.45, 0]} />
    </group>
  );
}
