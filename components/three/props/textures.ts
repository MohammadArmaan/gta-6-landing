import { useEffect, useState } from "react";
import { CanvasTexture, RepeatWrapping, SRGBColorSpace, type Texture } from "three";

/** Every texture is painted on a canvas at runtime: no downloads, no licences. */
function canvas(width: number, height: number, draw: (c: CanvasRenderingContext2D) => void, color = true) {
  const el = document.createElement("canvas");
  el.width = width;
  el.height = height;
  draw(el.getContext("2d")!);
  const texture = new CanvasTexture(el);
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.anisotropy = 8;
  if (color) texture.colorSpace = SRGBColorSpace;
  return texture;
}

/** Deterministic noise, so renders are stable between visits. */
function seeded(seed: number) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}

/** Fine directional streaks for brushed metal (use as roughness and bump). */
export const brushed = () =>
  canvas(
    512,
    512,
    (c) => {
      const random = seeded(7);
      c.fillStyle = "#8c8c8c";
      c.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 2600; i++) {
        const v = Math.floor(90 + random() * 130);
        c.strokeStyle = `rgba(${v},${v},${v},0.35)`;
        c.lineWidth = random() * 1.4;
        const y = random() * 512;
        const x = random() * 512;
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(x + 40 + random() * 240, y);
        c.stroke();
      }
    },
    false,
  );

/** A woven nylon bump map. */
export const weave = () =>
  canvas(
    128,
    128,
    (c) => {
      for (let y = 0; y < 128; y += 4)
        for (let x = 0; x < 128; x += 4) {
          c.fillStyle = (x / 4 + y / 4) % 2 ? "#a8a8a8" : "#5a5a5a";
          c.fillRect(x, y, 4, 4);
          c.fillStyle = "rgba(255,255,255,0.18)";
          c.fillRect(x, y, 4, 1);
        }
    },
    false,
  );

/** A fictional Leonida banknote. */
export const banknote = () =>
  canvas(512, 224, (c) => {
    c.fillStyle = "#b9cfae";
    c.fillRect(0, 0, 512, 224);
    c.strokeStyle = "#2f5a3d";
    c.lineWidth = 8;
    c.strokeRect(14, 14, 484, 196);
    c.lineWidth = 1;
    for (let i = 0; i < 26; i++) {
      c.beginPath();
      c.ellipse(256, 112, 40 + i * 8, 20 + i * 3, 0, 0, Math.PI * 2);
      c.strokeStyle = "rgba(47,90,61,0.28)";
      c.stroke();
    }
    c.fillStyle = "#cfe0c4";
    c.beginPath();
    c.ellipse(256, 112, 62, 74, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "#2f5a3d";
    c.textAlign = "center";
    c.font = "bold 74px Georgia";
    c.fillText("VI", 256, 138);
    c.font = "bold 44px Georgia";
    for (const [x, y] of [[64, 66], [448, 66], [64, 192], [448, 192]]) c.fillText("100", x, y);
    c.font = "bold 18px Georgia";
    c.fillText("THE STATE OF LEONIDA", 256, 36);
  });

/** Stacked note edges for the sides of a bundle. */
export const noteEdges = () =>
  canvas(64, 128, (c) => {
    const random = seeded(3);
    c.fillStyle = "#aebf9f";
    c.fillRect(0, 0, 64, 128);
    for (let y = 0; y < 128; y += 3) {
      c.fillStyle = random() > 0.5 ? "#7f9474" : "#d6e2cb";
      c.fillRect(0, y, 64, 1);
    }
  });

/** The stamp pressed into a bar of gold. */
export const goldStamp = () =>
  canvas(
    256,
    128,
    (c) => {
      c.fillStyle = "#fff";
      c.fillRect(0, 0, 256, 128);
      c.strokeStyle = c.fillStyle = "#555";
      c.lineWidth = 5;
      c.strokeRect(46, 22, 164, 84);
      c.textAlign = "center";
      c.font = "bold 26px Arial";
      c.fillText("LEONIDA", 128, 54);
      c.font = "bold 22px Arial";
      c.fillText("999.9", 128, 84);
    },
    false,
  );

export type MaskStyle = "bone" | "neon";

/** Half-width and half-height of the mask in model units. */
export const MASK = { w: 0.3, h: 0.42 };

/**
 * Paint for a mask, projected from the front. Eye holes are transparent, so the
 * same map cuts the shell with alphaTest.
 */
export function maskPaint(style: MaskStyle) {
  return canvas(512, 720, (c) => {
    const bone = style === "bone";
    c.fillStyle = bone ? "#ece5d8" : "#16121f";
    c.fillRect(0, 0, 512, 720);
    const random = seeded(bone ? 11 : 29);
    for (let i = 0; i < 1800; i++) {
      c.fillStyle = bone ? `rgba(90,70,50,${random() * 0.09})` : `rgba(255,255,255,${random() * 0.05})`;
      c.fillRect(random() * 512, random() * 720, 1 + random() * 3, 1 + random() * 3);
    }

    const mirror = (draw: () => void) => {
      draw();
      c.save();
      c.translate(512, 0);
      c.scale(-1, 1);
      draw();
      c.restore();
    };
    const shape = (points: number[][], fill: string) => {
      c.fillStyle = fill;
      c.beginPath();
      points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
      c.closePath();
      c.fill();
    };

    if (bone) {
      mirror(() => {
        shape([[96, 250], [236, 292], [218, 356], [132, 362], [92, 312]], "#1a1116");
        shape([[150, 376], [176, 380], [150, 512]], "#9e1025");
        shape([[70, 420], [180, 500], [84, 470]], "#9e1025");
      });
      shape([[236, 410], [256, 372], [276, 410], [256, 428]], "#1a1116");
      c.strokeStyle = "#1a1116";
      c.lineWidth = 7;
      c.beginPath();
      c.moveTo(150, 540);
      c.quadraticCurveTo(256, 600, 362, 540);
      c.stroke();
      for (let i = 0; i < 9; i++) {
        const x = 168 + i * 22;
        const y = 548 + Math.sin((i / 8) * Math.PI) * 22;
        c.beginPath();
        c.moveTo(x, y - 24);
        c.lineTo(x, y + 24);
        c.stroke();
      }
    } else {
      mirror(() => {
        shape([[60, 230], [246, 300], [232, 322], [84, 282]], "#ff3d9a");
        shape([[100, 380], [220, 368], [150, 400]], "#38f0e0");
        shape([[54, 430], [150, 470], [190, 640], [128, 590]], "#ff3d9a");
        shape([[82, 470], [130, 494], [150, 566]], "#16121f");
      });
      shape([[256, 60], [286, 210], [256, 300], [226, 210]], "#38f0e0");
      c.strokeStyle = "#38f0e0";
      c.lineWidth = 12;
      c.lineJoin = "miter";
      c.beginPath();
      [172, 200, 228, 256, 284, 312, 340].forEach((x, i) => (i ? c.lineTo(x, i % 2 ? 586 : 546) : c.moveTo(x, 552)));
      c.stroke();
    }

    // Cut the eyes.
    c.globalCompositeOperation = "destination-out";
    mirror(() => {
      c.beginPath();
      c.ellipse(166, 320, 48, 22, 0.2, 0, Math.PI * 2);
      c.fill();
    });
  });
}

/** Builds textures once per mount and frees them afterwards. */
export function useTextures<T extends Record<string, Texture>>(create: () => T) {
  const [textures] = useState(create);
  useEffect(() => () => Object.values(textures).forEach((t) => t.dispose()), [textures]);
  return textures;
}
