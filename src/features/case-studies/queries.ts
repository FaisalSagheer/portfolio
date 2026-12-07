import "server-only";
import { getContent } from "@/features/content/queries";

/** Published case studies in Work order (published project + case study switched on). */
export async function listCaseStudies() {
  const { projects } = await getContent();
  return projects.filter((p) => p.caseStudy);
}

/** One case study plus the next one (wrapping around) for the "Next case study" link. */
export async function getCaseStudy(slug: string) {
  const content = await getContent();
  const studies = content.projects.filter((p) => p.caseStudy);
  const i = studies.findIndex((p) => p.slug === slug);
  if (i < 0) return null;
  const next = studies.length > 1 ? studies[(i + 1) % studies.length] : null;
  return { project: studies[i], next, settings: content.settings, work: content.home.work };
}
