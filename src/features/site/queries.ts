import "server-only";
import fallbackJson from "@/content/site-content.json";
import type { SiteContent } from "@/lib/content-types";
import { db } from "@/lib/db";
import { homeSchema, settingsSchema } from "./schema";

const fallback = fallbackJson as SiteContent;

/** Settings + page copy for the admin editor; bundled defaults until the row exists. */
export async function getSite(): Promise<{ settings: SiteContent["settings"]; home: SiteContent["home"]; updatedAt: Date | null }> {
  const row = await db.siteContent.findUnique({ where: { id: 1 } });
  const settings = settingsSchema.safeParse(row?.settings);
  const home = homeSchema.safeParse(row?.home);
  return {
    settings: settings.success ? settings.data : fallback.settings,
    home: home.success ? home.data : fallback.home,
    updatedAt: row?.updatedAt ?? null,
  };
}
