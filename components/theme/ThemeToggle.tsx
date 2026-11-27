"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { getPreference, isDark, setPreference, subscribeTheme, type ThemePreference } from "@/lib/theme";
import { cn } from "@/lib/utils";

/** Compact header switch between light and dark. */
export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribeTheme, isDark, () => true);

  return (
    <button
      type="button"
      onClick={() => setPreference(dark ? "light" : "dark")}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      className="icon-button"
    >
      <Sun className="hidden size-4 dark:block" aria-hidden />
      <Moon className="size-4 dark:hidden" aria-hidden />
    </button>
  );
}

const options: { value: ThemePreference; label: string; Icon: typeof Sun }[] = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
  { value: "system", label: "System", Icon: Monitor },
];

/** Full three-way choice, including following the operating system. */
export function ThemeChoice() {
  const preference = useSyncExternalStore(subscribeTheme, getPreference, () => "system" as const);

  return (
    <fieldset className="flex items-center gap-1">
      <legend className="sr-only">Colour theme</legend>
      {options.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          aria-pressed={preference === value}
          onClick={() => setPreference(value)}
          className={cn(
            "flex min-h-11 items-center gap-2 border-b-2 border-transparent px-3 text-xs tracking-[0.2em] uppercase text-muted-foreground transition-colors hover:text-foreground",
            preference === value && "border-primary text-foreground",
          )}
        >
          <Icon className="size-3.5" aria-hidden />
          {label}
        </button>
      ))}
    </fieldset>
  );
}
