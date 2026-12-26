import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { db } from "@/lib/db";
import { PageHeader } from "@/features/admin/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const SECTIONS = [
  { href: "/admin/projects", label: "Projects", hint: "Work carousel and project dialogs", key: "project" },
  { href: "/admin/services", label: "Services", hint: "Service cards and their linked projects", key: "service" },
  { href: "/admin/experience", label: "Experience", hint: "Journey roles, dates and bullets", key: "experience" },
  { href: "/admin/faqs", label: "FAQs", hint: "Common questions", key: "faq" },
  { href: "/admin/certifications", label: "Certifications", hint: "Certificates shown under the intro", key: "certification" },
] as const;

export default async function OverviewPage() {
  const [unread, counts, drafts] = await Promise.all([
    db.message.count({ where: { read: false } }),
    Promise.all([db.project.count(), db.service.count(), db.experience.count(), db.faq.count(), db.certification.count()]),
    Promise.all([
      db.project.count({ where: { published: false } }), db.service.count({ where: { published: false } }),
      db.experience.count({ where: { published: false } }), db.faq.count({ where: { published: false } }),
      db.certification.count({ where: { published: false } }),
    ]),
  ]);

  return (
    <>
      <PageHeader
        eyebrow="Overview"
        title="Everything on the site"
        description="Each row is a part of the one-page portfolio. Saving anything here updates the live page immediately."
        actions={<Button nativeButton={false} render={<Link href="/admin/projects/new" />}>New project</Button>}
      />

      {unread > 0 && (
        <Link href="/admin/messages" className="group flex items-center justify-between gap-6 rounded-2xl bg-primary px-6 py-5 text-primary-foreground transition hover:brightness-105">
          <span className="flex flex-col gap-0.5">
            <span className="text-lg font-semibold">{unread} unread {unread === 1 ? "message" : "messages"}</span>
            <span className="text-sm opacity-75">From the contact form</span>
          </span>
          <ArrowRightIcon className="transition-transform group-hover:translate-x-1" />
        </Link>
      )}

      <ol className="flex flex-col">
        {SECTIONS.map((s, i) => (
          <li key={s.href} className="flex flex-col">
            {i > 0 && <Separator />}
            <Link href={s.href} className="group grid grid-cols-[auto_1fr_auto] items-center gap-6 rounded-xl px-2 py-6 transition-colors hover:bg-muted/40 md:px-4">
              <span className="display w-20 text-5xl tabular-nums text-primary md:w-24 md:text-6xl">{String(counts[i]).padStart(2, "0")}</span>
              <span className="flex flex-col gap-1">
                <span className="text-lg font-semibold">{s.label}</span>
                <span className="text-sm text-muted-foreground">
                  {s.hint}
                  {drafts[i] > 0 && ` · ${drafts[i]} hidden`}
                </span>
              </span>
              <ArrowRightIcon className="text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-foreground" />
            </Link>
          </li>
        ))}
      </ol>
    </>
  );
}
