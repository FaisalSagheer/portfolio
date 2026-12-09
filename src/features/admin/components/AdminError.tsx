"use client";
import Link from "next/link";
import { useEffect } from "react";
import { ErrorScreen, StillStar, primaryBtn, secondaryBtn } from "@/components/errors/ErrorScreen";

/**
 * Admin error screen. Admin pages read MariaDB directly, so an unreachable database is the usual cause.
 * `inShell`: shown inside the dashboard (sidebar still works), so it doesn't take the full screen height.
 */
export function AdminError({ error, reset, inShell = false }: { error: Error & { digest?: string }; reset: () => void; inShell?: boolean }) {
  useEffect(() => { console.error(error); }, [error]);

  const screen = (
    <ErrorScreen
      mark={<StillStar className="size-16" />}
      title="This page couldn't load"
      code={error.digest}
      actions={
        <>
          <button type="button" onClick={() => reset()} className={primaryBtn}>Try again</button>
          {inShell
            ? <Link href="/" className={secondaryBtn}>View the site</Link>
            : <Link href="/admin/login" className={secondaryBtn}>Go to sign in</Link>}
        </>
      }
    >
      <p>
        Usually this means the database didn&apos;t respond. Check that the MariaDB Cloud service is running, then try again.
        The site keeps showing its saved content in the meantime.
      </p>
    </ErrorScreen>
  );

  // Inside the dashboard the shell already fills the screen, so cap the height instead of using min-h-svh.
  return inShell ? <div className="[&>main]:min-h-[60svh]">{screen}</div> : screen;
}
