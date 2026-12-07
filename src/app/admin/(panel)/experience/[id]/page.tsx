import { notFound } from "next/navigation";
import { PageHeader } from "@/features/admin/components/PageHeader";
import { ExperienceForm } from "@/features/experience/components/ExperienceForm";
import { getExperience } from "@/features/experience/queries";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const item = await getExperience((await params).id);
  if (!item) notFound();
  return (
    <>
      <PageHeader eyebrow="Experience" title={`${item.role} · ${item.company}`} />
      <ExperienceForm role={item} />
    </>
  );
}
