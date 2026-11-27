"use client";

import type { Texture } from "three";

/** A banded bundle with printed faces and layered edges. */
export function Bundle({ note, edge, ...props }: { note: Texture; edge: Texture; position: [number, number, number]; rotation?: [number, number, number] }) {
  return (
    <group {...props}>
      <mesh castShadow>
        <boxGeometry args={[0.34, 0.075, 0.15]} />
        {/* +x, -x, +y, -y, +z, -z */}
        {[edge, edge, note, note, edge, edge].map((map, i) => (
          <meshStandardMaterial key={i} attach={`material-${i}`} map={map} roughness={0.85} />
        ))}
      </mesh>
      <mesh>
        <boxGeometry args={[0.062, 0.079, 0.154]} />
        <meshStandardMaterial color="#efe3c8" roughness={0.8} />
      </mesh>
    </group>
  );
}
