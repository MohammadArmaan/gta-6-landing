export type ThemePreference = "light" | "dark" | "system";

const KEY = "theme";
const EVENT = "themechange";
const DARK_QUERY = "(prefers-color-scheme: dark)";

/**
 * Runs in <head> before first paint, so there is no theme flash. It also marks
 * the document as scriptable and decides whether the boot sequence should play.
 */
export const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var p=localStorage.getItem('${KEY}');var k=p?p==='dark':matchMedia('${DARK_QUERY}').matches;d.classList.toggle('dark',k);d.style.colorScheme=k?'dark':'light';if(matchMedia('(prefers-reduced-motion: reduce)').matches)d.dataset.intro='seen';else d.dataset.booting=''}catch(e){}})()`;

export function getPreference(): ThemePreference {
  try {
    const stored = localStorage.getItem(KEY);
    return stored === "light" || stored === "dark" ? stored : "system";
  } catch {
    return "system";
  }
}

export function isDark() {
  return document.documentElement.classList.contains("dark");
}

function apply(preference: ThemePreference) {
  const dark = preference === "system" ? window.matchMedia(DARK_QUERY).matches : preference === "dark";
  document.documentElement.classList.toggle("dark", dark);
  document.documentElement.style.colorScheme = dark ? "dark" : "light";
  window.dispatchEvent(new Event(EVENT));
}

export function setPreference(preference: ThemePreference) {
  try {
    if (preference === "system") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, preference);
  } catch {
    // Storage can be unavailable; the choice then lasts for this visit.
  }
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!still && document.startViewTransition) document.startViewTransition(() => apply(preference));
  else apply(preference);
}

export function subscribeTheme(onChange: () => void) {
  const system = window.matchMedia(DARK_QUERY);
  const onSystem = () => {
    if (getPreference() === "system") apply("system");
  };
  system.addEventListener("change", onSystem);
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    system.removeEventListener("change", onSystem);
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}
