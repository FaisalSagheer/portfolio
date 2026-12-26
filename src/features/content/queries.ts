import "server-only";
import { cache } from "react";
import fallbackJson from "@/content/site-content.json";
import type { SiteContent } from "@/lib/content-types";
import { db, hasDatabase } from "@/lib/db";
import { asStringArray } from "@/features/admin/lib/form-helpers";
import { homeSchema, settingsSchema } from "@/features/site/schema";

const fallback = fallbackJson as SiteContent;

/**
 * Everything the public page renders, from MySQL (published items only, in admin order).
 * Falls back to the bundled content when there's no DATABASE_URL, the database is unreachable,
 * or it hasn't been seeded yet, so the site always renders.
 */
export const getContent = cache(async (): Promise<SiteContent> => {
  if (!hasDatabase) return fallback;
  try {
    const where = { published: true };
    const orderBy = [{ order: "asc" as const }, { createdAt: "asc" as const }];
    const [site, projects, services, experience, faqs, certifications] = await Promise.all([
      db.siteContent.findUnique({ where: { id: 1 } }),
      db.project.findMany({ where, orderBy }),
      db.service.findMany({ where, orderBy, include: { projects: { select: { slug: true, published: true } } } }),
      db.experience.findMany({ where, orderBy }),
      db.faq.findMany({ where, orderBy }),
      db.certification.findMany({ where, orderBy }),
    ]);
    if (!site) return fallback; // not seeded yet

    const settings = settingsSchema.safeParse(site.settings);
    const home = homeSchema.safeParse(site.home);
    return {
      settings: settings.success ? settings.data : fallback.settings,
      home: home.success ? home.data : fallback.home,
      projects: projects.map((p) => ({
        slug: p.slug, name: p.name, tag: p.tag, category: p.category, href: p.href, extraHref: p.extraHref, extraLabel: p.extraLabel, cover: p.cover,
        stack: asStringArray(p.stack), points: asStringArray(p.points),
        caseStudy: p.caseStudy, summary: p.summary ?? "", role: p.role, period: p.period,
        context: p.context ?? "", approach: p.approach ?? "", outcome: p.outcome ?? "",
      })),
      services: services.map((s) => ({
        title: s.title, description: s.description,
        projects: s.projects.filter((p) => p.published).map((p) => p.slug),
      })),
      experience: experience.map((e) => ({
        role: e.role, company: e.company, period: e.period, year: e.year, note: e.note, current: e.current,
        points: asStringArray(e.points), tags: asStringArray(e.tags),
      })),
      faqs: faqs.map((f) => ({ question: f.question, answer: f.answer })),
      certifications: certifications.map((c) => ({ title: c.title, issuer: c.issuer, year: c.year, fileUrl: c.fileUrl })),
    };
  } catch (err) {
    console.warn(`[content] database unavailable, using bundled content: ${(err as Error).message}`);
    return fallback;
  }
});
