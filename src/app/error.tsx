"use client";
import Link from "next/link";
import { useEffect } from "react";
import { ErrorScreen, StillStar, primaryBtn, secondaryBtn } from "@/components/errors/ErrorScreen";

/**
 * Catches crashes in the public pages (anything under the root layout that has no closer error.tsx).
 * In production the message is generic; `digest` matches the server log written by instrumentation.ts.
 */
export default function SiteError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);

  return (
    <ErrorScreen
      mark={<StillStar className="size-20" />}
      title="This page didn't load"
      code={error.digest}
      actions={
        <>
          <button type="button" onClick={() => reset()} className={primaryBtn}>Try again</button>
          <Link href="/" className={secondaryBtn}>Go to the home page</Link>
        </>
      }
    >
      <p>Something went wrong on the server while loading it. Trying again usually works. If it keeps happening, email me and include the error code below.</p>
    </ErrorScreen>
  );
}
