"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { MusicToggle } from "@/components/experience/MusicToggle";
import { ThemeChoice, ThemeToggle } from "@/components/theme/ThemeToggle";
import type { Chapter, ChapterId, CinematicAsset } from "@/content/types";
import { lockScroll, scrollToChapter } from "@/lib/motion/scroll";
import { cn } from "@/lib/utils";

interface Props {
  chapters: readonly Chapter[];
  previews: Partial<Record<ChapterId, CinematicAsset>>;
}

export function SiteNav({ chapters, previews }: Props) {
  const [active, setActive] = useState<ChapterId>(chapters[0].id);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<ChapterId | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLElement>(null);

  // The chapter crossing the middle of the screen is the current one.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id as ChapterId);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    chapters.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [chapters]);

  // Written straight to the DOM so scrolling never re-renders React.
  useEffect(() => {
    let frame = 0;
    let last = window.scrollY;
    const paint = () => {
      frame = 0;
      const y = window.scrollY;
      // Tuck the header away while scrolling down so it never sits on the story.
      if (bar.current && Math.abs(y - last) > 6) {
        bar.current.dataset.hidden = String(y > last && y > 120);
        last = y;
      }
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const show = () => {
    dialog.current?.showModal();
    lockScroll(true);
    setOpen(true);
  };
  const hide = () => dialog.current?.close();

  const go = (event: React.MouseEvent, id: ChapterId) => {
    event.preventDefault();
    hide();
    lockScroll(false);
    history.replaceState(null, "", `#${id}`);
    // Wait for the modal to release the page before moving it.
    requestAnimationFrame(() => {
      scrollToChapter(id, { immediate: open });
      document.getElementById(id)?.focus({ preventScroll: true });
    });
  };

  const current = chapters.find((c) => c.id === active) ?? chapters[0];
  const preview = previews[hovered ?? active];

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to the story
      </a>

      <header
        ref={bar}
        className="fixed inset-x-0 top-0 z-50 transition-transform duration-500 focus-within:!translate-y-0 data-[hidden=true]:-translate-y-[calc(100%-2px)]"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-background/80 to-transparent" />
        <div ref={progress} className="neon-rule absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0" aria-hidden />
        <div className="relative flex items-center justify-between gap-4 px-4 py-3 sm:px-8 sm:py-5">
          <a href="#leonida" onClick={(e) => go(e, "leonida")} className="flex items-baseline gap-2">
            <span className="font-display text-2xl leading-none tracking-wide">LEONIDA</span>
            <span className="hidden font-serif text-sm italic text-muted-foreground sm:inline">a fan film</span>
          </a>
          <div className="flex items-center gap-2 sm:gap-3">
            <p className="mr-2 hidden text-xs tracking-[0.25em] uppercase md:block" aria-live="polite">
              <span className="text-primary-ink">{current.number}</span> / {current.short}
            </p>
            <MusicToggle />
            <ThemeToggle />
            <button
              type="button"
              onClick={show}
              aria-haspopup="dialog"
              aria-expanded={open}
              className="icon-button w-auto gap-2 px-3.5 sm:px-4"
            >
              <Menu className="size-4" aria-hidden />
              <span className="text-xs tracking-[0.2em] uppercase max-sm:sr-only">Chapters</span>
            </button>
          </div>
        </div>
      </header>

      {/* Side rail: one tick per chapter. */}
      <nav aria-label="Chapter progress" className="fixed top-1/2 right-3 z-40 hidden -translate-y-1/2 lg:block">
        <ol className="flex flex-col items-end">
          {chapters.map((c) => (
            <li key={c.id}>
              <a
                href={`#${c.id}`}
                onClick={(e) => go(e, c.id)}
                aria-current={active === c.id ? "step" : undefined}
                className="group flex h-6 items-center justify-end gap-3"
              >
                <span className="rounded-sm bg-background/85 px-2 text-[0.65rem] tracking-[0.2em] uppercase opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  {c.number} {c.short}
                </span>
                <span
                  className={cn(
                    "block h-px w-4 bg-foreground/50 transition-all",
                    active === c.id && "h-0.5 w-9 bg-primary",
                  )}
                />
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <dialog
        ref={dialog}
        aria-label="Chapter menu"
        data-lenis-prevent
        onClose={() => {
          setOpen(false);
          setHovered(null);
          lockScroll(false);
        }}
        className="chapter-menu m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-background text-foreground"
      >
        <div className="grid min-h-full lg:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col px-5 py-4 sm:px-12 sm:py-6">
            <div className="flex items-center justify-between">
              <ThemeChoice />
              <button type="button" onClick={hide} aria-label="Close chapter menu" className="icon-button">
                <X className="size-4" aria-hidden />
              </button>
            </div>
            <ol className="my-auto py-6">
              {chapters.map((c) => (
                <li key={c.id} className="border-b border-border">
                  <a
                    href={`#${c.id}`}
                    onClick={(e) => go(e, c.id)}
                    onPointerEnter={() => setHovered(c.id)}
                    onFocus={() => setHovered(c.id)}
                    aria-current={active === c.id ? "step" : undefined}
                    className="group flex items-baseline gap-4 py-2.5 sm:py-3"
                  >
                    <span className="w-8 shrink-0 font-serif text-sm italic text-primary-ink">{c.number}</span>
                    <span
                      className={cn(
                        "font-display text-[clamp(1.5rem,4.4vh,3rem)] leading-tight uppercase transition-transform duration-300 group-hover:translate-x-2",
                        active === c.id && "neon-text",
                      )}
                    >
                      {c.title}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
          <div className="relative hidden lg:block" aria-hidden>
            {open && preview && (
              <Image key={preview.id} src={preview.src} alt="" fill sizes="50vw" quality={70} className="animate-in object-cover duration-700 fade-in" />
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent" />
          </div>
        </div>
      </dialog>
    </>
  );
}
