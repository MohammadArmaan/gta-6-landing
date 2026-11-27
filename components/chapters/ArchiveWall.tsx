"use client";

import { Download, Eye, EyeOff } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "@/components/archive/Lightbox";
import { albums, archive } from "@/content/archive";
import { update, useExperience } from "@/lib/store";
import { cn } from "@/lib/utils";

const PAGE = 24;

/** Every still in the library, filterable by album and downloadable. */
export function ArchiveWall() {
  const { spoilers } = useExperience();
  const [album, setAlbum] = useState("all");
  const [limit, setLimit] = useState(PAGE);
  const [open, setOpen] = useState<number | null>(null);

  const visibleAlbums = albums.filter((a) => spoilers || !a.spoiler);
  const allowed = new Set(visibleAlbums.map((a) => a.id));
  const items = archive.filter((i) => allowed.has(i.album) && (album === "all" || i.album === album));
  const total = archive.filter((i) => allowed.has(i.album)).length;

  const pick = (id: string) => {
    setAlbum(id);
    setLimit(PAGE);
  };

  return (
    <div className="px-2 sm:px-3">
      <div className="flex flex-wrap items-center gap-2 px-3 pb-6 sm:px-9">
        {[{ id: "all", name: `Everything (${total})` }, ...visibleAlbums].map((a) => (
          <button key={a.id} type="button" aria-pressed={album === a.id} onClick={() => pick(a.id)} className="chip">
            {a.name}
          </button>
        ))}
        <button type="button" className="chip border-dashed" aria-pressed={spoilers} onClick={() => update(() => ({ spoilers: !spoilers }))}>
          {spoilers ? <EyeOff className="size-4" aria-hidden /> : <Eye className="size-4" aria-hidden />}
          {spoilers ? "Hide spoilers" : "Show spoiler albums"}
        </button>
      </div>

      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {items.slice(0, limit).map((item, i) => (
          <li
            key={item.id}
            className={cn("group relative aspect-video overflow-hidden bg-muted", album === "all" && i % 11 === 0 && "col-span-2 row-span-2")}
          >
            <button type="button" className="absolute inset-0 cursor-zoom-in" aria-label={`Open ${item.alt}`} onClick={() => setOpen(i)}>
              <Image
                src={item.src}
                alt=""
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 66vw, 33vw"
                quality={70}
                className={cn("transition-transform duration-700 group-hover:scale-110", item.album === "artwork" ? "object-contain" : "object-cover")}
              />
            </button>
            <a
              href={encodeURI(item.src)}
              download={item.filename}
              aria-label={`Download ${item.alt}`}
              className="absolute right-1.5 bottom-1.5 grid size-9 place-items-center rounded-full bg-black/70 text-white transition-opacity focus-visible:opacity-100 pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100"
            >
              <Download className="size-4" aria-hidden />
            </a>
          </li>
        ))}
      </ul>

      {limit < items.length && (
        <div className="flex flex-wrap justify-center gap-3 py-8">
          <button type="button" className="neon-button" onClick={() => setLimit(limit + PAGE * 2)}>
            Load more · {items.length - limit} left
          </button>
          <button type="button" className="chip" onClick={() => setLimit(items.length)}>
            Show all
          </button>
        </div>
      )}
      <Lightbox items={items} index={open} onChange={setOpen} />
    </div>
  );
}
