"use client";
import { useEffect } from "react";
import { Syne, DM_Sans } from "next/font/google";
import { ErrorScreen, StillStar, primaryBtn } from "@/components/errors/ErrorScreen";
import "./globals.css";

const syne = Syne({ subsets: ["latin"], weight: ["700"], variable: "--font-display", display: "swap" });
const dm = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

/**
 * Last fallback: only shows when the root layout itself fails (production only; dev shows the overlay).
 * It replaces the root layout, so it brings its own <html>, <body>, CSS and fonts.
 * Links are plain <a> tags so leaving does a full reload instead of reusing the broken tree.
 */
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);

  return (
    <html lang="en" className={`${syne.variable} ${dm.variable}`}>
      <body>
        <title>Something went wrong</title>
        <ErrorScreen
          mark={<StillStar className="size-20" />}
          title="The site didn't load"
          code={error.digest}
          actions={
            <>
              <button type="button" onClick={() => reset()} className={primaryBtn}>Try again</button>
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
              <a href="/" className="inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold ring-1 ring-line transition hover:bg-card2">Reload the home page</a>
            </>
          }
        >
          <p>Something went wrong on the server before the page could be built. Trying again usually works. If it keeps happening, include the error code below when you get in touch.</p>
        </ErrorScreen>
      </body>
    </html>
  );
}
