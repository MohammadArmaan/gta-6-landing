import { useEffect, useState } from "react";
import { BufferGeometry, CatmullRomCurve3, ExtrudeGeometry, Float32BufferAttribute, Path, Shape, Vector3 } from "three";

/** Builds a geometry once per mount and frees it afterwards. */
export function useGeometry<T extends BufferGeometry>(create: () => T) {
  const [geometry] = useState(create);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return geometry;
}

type Point = [number, number];

/** A side profile with optional cut-outs, extruded with a soft chamfer. */
export function profile(points: Point[], depth: number, bevel = 0.008, holes: Point[][] = []) {
  const shape = new Shape();
  points.forEach(([x, y], i) => (i ? shape.lineTo(x, y) : shape.moveTo(x, y)));
  holes.forEach((hole) => {
    const path = new Path();
    hole.forEach(([x, y], i) => (i ? path.lineTo(x, y) : path.moveTo(x, y)));
    shape.holes.push(path);
  });
  const geometry = new ExtrudeGeometry(shape, { depth, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3 });
  geometry.translate(0, 0, -depth / 2);
  return geometry;
}

/** A surface from a function of (u, v) in 0..1, with UVs. */
export function surface(cols: number, rows: number, at: (u: number, v: number) => [number, number, number], uvAt?: (u: number, v: number, p: [number, number, number]) => Point) {
  const position: number[] = [];
  const uv: number[] = [];
  const index: number[] = [];
  for (let r = 0; r <= rows; r++)
    for (let c = 0; c <= cols; c++) {
      const u = c / cols;
      const v = r / rows;
      const p = at(u, v);
      position.push(...p);
      uv.push(...(uvAt ? uvAt(u, v, p) : [u, v]));
    }
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const a = r * (cols + 1) + c;
      const b = a + cols + 1;
      index.push(a, a + 1, b, b, a + 1, b + 1);
    }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(position, 3));
  geometry.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

/** A flat strap that follows a path, keeping its width across `side`. */
export function ribbon(points: Vector3[], width: number, side: Vector3, segments = 80) {
  const curve = new CatmullRomCurve3(points);
  const half = side.clone().normalize().multiplyScalar(width / 2);
  return surface(
    1,
    segments,
    (u, v) => curve.getPoint(v).addScaledVector(half, u * 2 - 1).toArray() as [number, number, number],
    (u, v) => [u, v * curve.getLength() * 8],
  );
}
