import fallbackJson from "@/content/site-content.json";
import type { NavSection, SiteContent } from "./content-types";

/**
 * Loads all site content from Strapi (server-side, cached for 60s and tagged "cms" for on-demand revalidation).
 * Falls back to the bundled content (src/content/site-content.json) when STRAPI_URL is not set or Strapi
 * can't be reached, so the site always renders. Empty Strapi text fields fall back to the bundled copy.
 */

const fallback = fallbackJson as SiteContent;
const STRAPI_URL = process.env.STRAPI_URL?.replace(/\/$/, "");
const TOKEN = process.env.STRAPI_API_TOKEN;
export const CMS_TAG = "cms";

/* eslint-disable @typescript-eslint/no-explicit-any */
type Json = any;

async function get(path: string): Promise<Json | null> {
  try {
    const res = await fetch(`${STRAPI_URL}/api/${path}`, {
      headers: TOKEN ? { Authorization: `Bearer ${TOKEN}` } : undefined,
      next: { revalidate: 60, tags: [CMS_TAG] },
    });
    if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
    return (await res.json()).data ?? null;
  } catch (err) {
    console.warn(`[cms] ${path.split("?")[0]}: ${(err as Error).message}; using bundled content`);
    return null;
  }
}

const mediaUrl = (m: Json): string => (m?.url ? (/^https?:\/\//.test(m.url) ? m.url : `${STRAPI_URL}${m.url}`) : "");

/** Fill every key of `defaults` from `src`, keeping the default when Strapi has no value. Arrays from Strapi win when present. */
function merge<T extends Record<string, unknown>>(defaults: T, src: Json): T {
  if (!src) return defaults;
  const out: Record<string, unknown> = { ...defaults };
  for (const key of Object.keys(defaults)) {
    const v = src[key];
    if (v === null || v === undefined || (typeof v === "string" && v.trim() === "")) continue;
    out[key] = Array.isArray(v) ? v.map(({ id: _id, ...rest }: Json) => rest) : v;
  }
  return out as T;
}

const POPULATE_HOME = [
  "populate[hero]=true", "populate[intro][populate]=cards", "populate[journey]=true", "populate[work]=true",
  "populate[services]=true", "populate[faq]=true", "populate[contact][populate]=stats",
].join("&");
const ALL = "sort=order:asc&pagination[pageSize]=100";

export async function getContent(): Promise<SiteContent> {
  if (!STRAPI_URL) return fallback;

  const [settings, home, projects, offerings, experience, faqs] = await Promise.all([
    get("site-setting?populate=*"),
    get(`home-page?${POPULATE_HOME}`),
    get(`projects?populate=*&${ALL}`),
    get(`offerings?populate[projects][fields][0]=slug&${ALL}`),
    get(`experiences?populate=*&${ALL}`),
    get(`faqs?${ALL}`),
  ]);

  const fh = fallback.home;
  return {
    settings: settings
      ? {
          ...merge({ ...fallback.settings, nav: fallback.settings.nav }, settings),
          cvUrl: mediaUrl(settings.cv) || fallback.settings.cvUrl,
          nav: settings.nav?.length ? settings.nav.map((n: Json) => ({ label: n.label, section: n.section as NavSection })) : fallback.settings.nav,
        }
      : fallback.settings,
    home: home
      ? {
          hero: merge(fh.hero, home.hero),
          intro: merge(fh.intro, home.intro),
          journey: merge(fh.journey, home.journey),
          work: merge(fh.work, home.work),
          services: merge(fh.services, home.services),
          faq: merge(fh.faq, home.faq),
          contact: merge(fh.contact, home.contact),
        }
      : fh,
    projects: projects
      ? projects.map((p: Json) => ({
          slug: p.slug, name: p.name, tag: p.tag ?? "", category: p.category, href: p.href ?? "",
          cover: mediaUrl(p.cover) || fallback.projects.find((f) => f.slug === p.slug)?.cover || "",
          stack: (p.stack ?? []).map((s: Json) => s.label),
          points: (p.points ?? []).map((s: Json) => s.text),
        }))
      : fallback.projects,
    services: offerings
      ? offerings.map((o: Json) => ({ title: o.title, description: o.description ?? "", projects: (o.projects ?? []).map((p: Json) => p.slug) }))
      : fallback.services,
    experience: experience
      ? experience.map((e: Json) => ({
          role: e.role, company: e.company, period: e.period ?? "", year: e.year ?? "", note: e.note ?? "", current: !!e.current,
          points: (e.points ?? []).map((s: Json) => s.text), tags: (e.tags ?? []).map((s: Json) => s.label),
        }))
      : fallback.experience,
    faqs: faqs ? faqs.map((f: Json) => ({ question: f.question, answer: f.answer })) : fallback.faqs,
  };
}
