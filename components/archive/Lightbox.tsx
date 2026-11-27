"use client";

import { ChevronLeft, ChevronRight, Download, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import type { ArchiveItem } from "@/content/archive";
import { lockScroll } from "@/lib/motion/scroll";

interface Props {
  items: readonly ArchiveItem[];
  /** Open item, or null when closed. */
  index: number | null;
  onChange: (index: number | null) => void;
}

/** Full-screen viewer with previous, next and download of the original file. */
export function Lightbox({ items, index, onChange }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const item = index === null ? undefined : items[index];
  const open = Boolean(item);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) {
      el.showModal();
      lockScroll(true);
    }
    if (!open && el.open) el.close();
  }, [open]);

  const step = (delta: number) => index !== null && onChange((index + delta + items.length) % items.length);

  return (
    <dialog
      ref={dialog}
      data-lenis-prevent
      aria-label="Image viewer"
      onClose={() => {
        lockScroll(false);
        onChange(null);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-[#07030d]/96 p-0 text-white"
    >
      {item && index !== null && (
        <div className="flex h-full flex-col gap-3 p-3 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <p className="min-w-0 truncate text-sm">
              {item.alt} · {index + 1}/{items.length}
            </p>
            <div className="flex gap-2">
              <a href={encodeURI(item.src)} download={item.filename} className="boot-button">
                <Download className="size-4" aria-hidden /> Download
              </a>
              <button type="button" className="boot-button" aria-label="Close viewer" onClick={() => dialog.current?.close()}>
                <X className="size-4" aria-hidden />
              </button>
            </div>
          </div>
          <div className="relative min-h-0 flex-1">
            <Image key={item.id} src={item.src} alt={item.alt} fill sizes="100vw" quality={80} className="object-contain" />
          </div>
          <div className="flex justify-center gap-3">
            <button type="button" className="boot-button" aria-label="Previous image" onClick={() => step(-1)}>
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            <button type="button" className="boot-button" aria-label="Next image" onClick={() => step(1)}>
              <ChevronRight className="size-5" aria-hidden />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
