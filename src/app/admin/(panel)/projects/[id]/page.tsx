import { notFound } from "next/navigation";
import { PageHeader } from "@/features/admin/components/PageHeader";
import { ProjectForm } from "@/features/projects/components/ProjectForm";
import { getProject } from "@/features/projects/queries";

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const project = await getProject((await params).id);
  if (!project) notFound();
  return (
    <>
      <PageHeader eyebrow="Projects" title={project.name} description="Edit the card, cover, highlights and visibility." />
      <ProjectForm project={project} />
    </>
  );
}
