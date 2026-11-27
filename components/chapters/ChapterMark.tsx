import { chapters } from "@/content/chapters";
import type { ChapterId } from "@/content/types";
import { cn } from "@/lib/utils";

/** The small "Chapter 03" slate that opens every section. */
export function ChapterMark({ id, className }: { id: ChapterId; className?: string }) {
  const chapter = chapters.find((c) => c.id === id);
  if (!chapter) return null;
  return (
    <p className={cn("kicker", className)}>
      Chapter {chapter.number} — {chapter.title}
    </p>
  );
}
