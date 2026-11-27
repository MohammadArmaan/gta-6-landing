"use client";

import {
  ChevronLeft, Clapperboard, Download, Heart, Image as Photo, Map as MapIcon, MapPin, MessageCircle, Pause, Play,
  Radio as RadioIcon, Settings, Signal, Smartphone, VenetianMask, X,
} from "lucide-react";
import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import { DevilFace, Menace } from "@/components/cast/DevilFace";
import { ThemeChoice } from "@/components/theme/ThemeToggle";
import { albums, archive } from "@/content/archive";
import { cast } from "@/content/cast";
import { chapters } from "@/content/chapters";
import { thread } from "@/content/messages";
import { regions } from "@/content/story";
import { setVolume, toggleMusic, usePlaying, useVolume } from "@/lib/audio";
import { lockScroll, scrollToChapter } from "@/lib/motion/scroll";
import { bondMood, clamp, menaceFromHeat, resetStory, update, useExperience } from "@/lib/store";
import { cn } from "@/lib/utils";

const apps = [
  { id: "messages", name: "Messages", Icon: MessageCircle, tint: "from-emerald-400 to-teal-600" },
  { id: "profiles", name: "Profiles", Icon: VenetianMask, tint: "from-violet-500 to-indigo-800" },
  { id: "bond", name: "Bond", Icon: Heart, tint: "from-pink-400 to-rose-600" },
  { id: "photos", name: "Photos", Icon: Photo, tint: "from-orange-300 to-pink-500" },
  { id: "music", name: "Radio", Icon: RadioIcon, tint: "from-fuchsia-500 to-purple-800" },
  { id: "map", name: "Maps", Icon: MapIcon, tint: "from-sky-400 to-blue-700" },
  { id: "missions", name: "Chapters", Icon: Clapperboard, tint: "from-amber-400 to-orange-700" },
  { id: "settings", name: "Settings", Icon: Settings, tint: "from-slate-400 to-slate-700" },
] as const;

type AppId = (typeof apps)[number]["id"];

function Meter({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <p className="flex justify-between text-xs tracking-widest uppercase">
        <span>{label}</span>
        <span>{value}%</span>
      </p>
      <div role="meter" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
        <div className="neon-rule h-full transition-all duration-700" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function Messages() {
  const { step, replies, bond } = useExperience();
  const beat = thread[step];

  const reply = (choice: (typeof thread)[number]["replies"][number]) =>
    update((s) => ({
      step: s.step + 1,
      replies: [...s.replies, choice.text],
      bond: clamp(s.bond + choice.bond),
      heat: clamp(s.heat + choice.heat),
    }));

  return (
    <div className="flex flex-col gap-2">
      <p className="text-center text-[0.65rem] text-muted-foreground uppercase">Fan-written thread · you are Jason</p>
      {thread.slice(0, step + 1).map((m, i) => (
        <div key={m.text} className="flex flex-col gap-2">
          <p className="max-w-[85%] rounded-2xl rounded-bl-sm bg-muted px-3 py-2 text-sm">{m.text}</p>
          {replies[i] && <p className="max-w-[85%] self-end rounded-2xl rounded-br-sm bg-primary px-3 py-2 text-sm text-primary-foreground">{replies[i]}</p>}
        </div>
      ))}
      <div aria-live="polite" className="mt-2 flex flex-col gap-2">
        {beat ? (
          beat.replies.map((r) => (
            <button key={r.text} type="button" onClick={() => reply(r)} className="chip justify-center normal-case">
              {r.text}
            </button>
          ))
        ) : (
          <>
            <p className="text-center text-sm">
              Thread over. {bondMood(bond).emoji} {bondMood(bond).label}.
            </p>
            <button type="button" onClick={resetStory} className="chip justify-center">
              Start over
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function Profiles() {
  const { heat, spoilers } = useExperience();
  return (
    <div className="flex flex-col gap-3">
      <div className="rounded-xl border border-primary p-3">
        <p className="display text-2xl">Your record</p>
        <Menace level={menaceFromHeat(heat)} className="mt-1 flex-wrap" />
        <div className="mt-2">
          <Meter label="Heat" value={heat} />
        </div>
        <p className="mt-2 text-xs text-muted-foreground">Your replies in Messages change this.</p>
      </div>
      {cast
        .filter((c) => spoilers || !c.spoiler)
        .map((c) => {
          const face = archive.filter((i) => i.album === c.album)[c.portrait ?? 0];
          return (
            <div key={c.id} className="flex items-center gap-3 border-b border-border pb-3">
              {face && <Image src={face.src} alt="" width={56} height={56} className="size-14 shrink-0 rounded-full object-cover" />}
              <div className="min-w-0">
                <p className="display text-xl">{c.name}</p>
                {c.menace === 0 ? (
                  <span aria-label="Entirely innocent">👶😇</span>
                ) : (
                  <span className="flex items-center gap-1">
                    <DevilFace level={c.menace} className="size-6" />
                    <span className="text-xs">{c.menace}/5</span>
                  </span>
                )}
                <p className="truncate text-xs text-muted-foreground">{c.ties[0].emoji} {c.ties[0].label}</p>
              </div>
            </div>
          );
        })}
    </div>
  );
}

function Bond() {
  const { bond } = useExperience();
  const mood = bondMood(bond);
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <p className="text-7xl" aria-hidden>{mood.emoji}</p>
      <p className="display text-3xl">{mood.label}</p>
      <p className="font-serif text-lg italic">Jason & Lucia</p>
      <div className="w-full text-left">
        <Meter label="Bond" value={bond} />
      </div>
      <p aria-hidden className="text-2xl tracking-widest">💔 😒 🙂 😍 ❤️‍🔥</p>
      <p className="text-xs text-muted-foreground">Answer Lucia in Messages to change how they feel. A fan mechanic, not game data.</p>
    </div>
  );
}

function Photos() {
  const { spoilers } = useExperience();
  const [album, setAlbum] = useState<string | null>(null);
  const visible = albums.filter((a) => spoilers || !a.spoiler);

  if (!album) {
    return (
      <div className="grid grid-cols-2 gap-3">
        {visible.map((a) => {
          const items = archive.filter((i) => i.album === a.id);
          return (
            <button key={a.id} type="button" onClick={() => setAlbum(a.id)} className="cursor-pointer text-left">
              <span className="relative block aspect-square overflow-hidden rounded-xl">
                <Image src={items[0].src} alt="" fill sizes="160px" className="object-cover" />
              </span>
              <span className="mt-1 block text-xs">{a.name} · {items.length}</span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div>
      <button type="button" className="chip mb-3" onClick={() => setAlbum(null)}>
        All albums
      </button>
      <ul className="grid grid-cols-2 gap-1">
        {archive.filter((i) => i.album === album).map((i) => (
          <li key={i.id} className="relative aspect-square overflow-hidden rounded-md">
            <Image src={i.src} alt={i.alt} fill sizes="160px" className="object-cover" />
            <a href={encodeURI(i.src)} download={i.filename} aria-label={`Download ${i.alt}`} className="absolute right-1 bottom-1 grid size-8 place-items-center rounded-full bg-black/70 text-white">
              <Download className="size-3.5" aria-hidden />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Radio() {
  const playing = usePlaying();
  const volume = useVolume();
  const cover = archive.find((i) => i.id === "artwork-01");
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      {cover && (
        <span className="relative block aspect-square w-48 overflow-hidden rounded-2xl">
          <Image src={cover.src} alt="" fill sizes="200px" className="object-cover" />
        </span>
      )}
      <p className="display text-2xl">A GTA 6</p>
      <button type="button" className="neon-button" aria-pressed={playing} onClick={toggleMusic}>
        {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
        {playing ? "Pause" : "Play"}
      </button>
      <label className="w-full text-xs tracking-widest uppercase">
        Volume
        <input type="range" min={0} max={1} step={0.05} value={volume} onChange={(e) => setVolume(Number(e.target.value))} className="mt-2 w-full accent-[var(--primary)]" />
      </label>
    </div>
  );
}

export function Phone() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [app, setApp] = useState<AppId | null>(null);
  const { step, bond } = useExperience();
  const unread = thread.length - Math.min(step, thread.length);
  const current = apps.find((a) => a.id === app);

  const close = () => dialog.current?.close();
  const travel = (id: string) => {
    close();
    lockScroll(false);
    requestAnimationFrame(() => scrollToChapter(id, { immediate: true }));
  };

  const screens: Record<AppId, () => ReactNode> = {
    messages: () => <Messages />,
    profiles: () => <Profiles />,
    bond: () => <Bond />,
    photos: () => <Photos />,
    music: () => <Radio />,
    map: () => {
      const map = archive.find((i) => i.id === "artwork-02");
      return (
        <div className="flex flex-col gap-3">
          {map && <Image src={map.src} alt={map.alt} width={400} height={548} className="h-auto w-full rounded-xl" />}
          {regions.map((r) => (
            <p key={r.id} className="border-b border-border pb-2 text-sm">
              <MapPin className="mr-1.5 inline size-4 text-primary-ink" aria-hidden />
              <strong>{r.name}</strong> — {r.tagline}
            </p>
          ))}
          <button type="button" className="neon-button justify-center" onClick={() => travel("world")}>Explore the state</button>
        </div>
      );
    },
    missions: () => (
      <ol className="flex flex-col">
        {chapters.map((c) => (
          <li key={c.id}>
            <button type="button" onClick={() => travel(c.id)} className="flex min-h-12 w-full cursor-pointer items-center gap-3 border-b border-border text-left">
              <span className="font-serif text-primary-ink italic">{c.number}</span>
              <span className="display text-xl">{c.title}</span>
            </button>
          </li>
        ))}
      </ol>
    ),
    settings: () => (
      <div className="flex flex-col items-start gap-5">
        <ThemeChoice />
        <button type="button" className="chip" onClick={resetStory}>Reset messages and meters</button>
      </div>
    ),
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setApp(null);
          dialog.current?.showModal();
          lockScroll(true);
        }}
        aria-label={`Open phone${unread ? `, ${unread} messages waiting` : ""}`}
        className="phone-fab"
      >
        <Smartphone className="size-6" aria-hidden />
        {unread > 0 && <span className="absolute -top-1 -right-1 grid size-5 place-items-center rounded-full bg-white text-[0.65rem] font-bold text-black">{unread}</span>}
      </button>

      <dialog ref={dialog} data-lenis-prevent aria-label="Phone" onClose={() => lockScroll(false)} className="phone">
        <div className="flex h-full flex-col overflow-hidden rounded-[2.2rem] bg-background text-foreground">
          <div className="flex items-center justify-between px-6 pt-3 text-xs">
            <span>Vice City</span>
            <span aria-hidden className="flex items-center gap-1.5">{bondMood(bond).emoji} <Signal className="size-3.5" /></span>
          </div>
          <div className="flex items-center gap-2 px-3 py-2">
            {current ? (
              <button type="button" className="icon-button size-9" aria-label="Back to home screen" onClick={() => setApp(null)}>
                <ChevronLeft className="size-4" aria-hidden />
              </button>
            ) : (
              <span className="size-9" />
            )}
            <h2 className="display flex-1 text-center text-2xl">{current?.name ?? "LeoPhone"}</h2>
            <button type="button" className="icon-button size-9" aria-label="Close phone" onClick={close}>
              <X className="size-4" aria-hidden />
            </button>
          </div>
          <div key={app ?? "home"} className="min-h-0 flex-1 animate-in overflow-y-auto px-4 pb-6 duration-300 fade-in slide-in-from-bottom-4">
            {app ? (
              screens[app]()
            ) : (
              <ul className="grid grid-cols-3 gap-x-3 gap-y-5 pt-4">
                {apps.map((a) => (
                  <li key={a.id}>
                    <button type="button" onClick={() => setApp(a.id)} className="group flex w-full cursor-pointer flex-col items-center gap-1.5">
                      <span className={cn("relative grid size-16 place-items-center rounded-2xl bg-gradient-to-br shadow-lg transition-transform group-hover:scale-110", a.tint)}>
                        <a.Icon className="size-7 text-white" strokeWidth={1.75} aria-hidden />
                        {a.id === "messages" && unread > 0 && <span className="absolute -top-1 -right-1 grid size-5 place-items-center rounded-full bg-red-600 text-[0.65rem] text-white">{unread}</span>}
                      </span>
                      <span className="text-xs">{a.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
