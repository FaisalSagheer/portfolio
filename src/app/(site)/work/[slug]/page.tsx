import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyPage } from "@/features/case-studies/components/CaseStudyPage";
import { getCaseStudy, listCaseStudies } from "@/features/case-studies/queries";

/** Static per case study; refreshed when a project is saved in /admin (and at most every 5 minutes otherwise). */
export const revalidate = 300;

export async function generateStaticParams() {
  return (await listCaseStudies()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const data = await getCaseStudy((await params).slug);
  if (!data) return {};
  const { project, settings } = data;
  return {
    title: `${project.name} · Case study · ${settings.name}`,
    description: project.summary || project.points[0],
    openGraph: project.cover ? { images: [project.cover] } : undefined,
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const data = await getCaseStudy((await params).slug);
  if (!data) notFound();
  return <CaseStudyPage {...data} />;
}
