import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Wrong turn", robots: { index: false } };

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-items-center px-6 text-center">
      <div className="flex flex-col items-center gap-6">
        <p className="display neon-text text-[28vw] sm:text-[14rem]">404</p>
        <h1 className="font-serif text-3xl italic">This road runs out in the swamp.</h1>
        <Link href="/" className="neon-button">
          Back to Leonida
        </Link>
      </div>
    </main>
  );
}
