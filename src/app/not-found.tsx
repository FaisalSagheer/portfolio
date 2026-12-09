import type { Metadata } from "next";
import Link from "next/link";
import { SpinningStar } from "@/components/SpinningStar";
import { ErrorScreen, primaryBtn } from "@/components/errors/ErrorScreen";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

/** Any unknown URL, and every notFound() call (e.g. a case study that doesn't exist). */
export default function NotFound() {
  return (
    <ErrorScreen
      // The star's outline is drawn 1.4x its box, so the gaps and bottom margin leave room for it.
      mark={
        <div role="img" aria-label="404" className="display mb-[0.12em] flex items-center gap-[0.2em] text-[clamp(6rem,24vw,13rem)] leading-none">
          <span aria-hidden>4</span>
          <SpinningStar className="size-[0.62em]" />
          <span aria-hidden>4</span>
        </div>
      }
      title="This page doesn't exist"
      actions={<Link href="/" className={primaryBtn}>Go to the home page</Link>}
    >
      <p>The link may be old or mistyped. My work, experience and contact details are all on the home page.</p>
    </ErrorScreen>
  );
}
