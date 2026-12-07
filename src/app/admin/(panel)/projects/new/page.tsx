import { PageHeader } from "@/features/admin/components/PageHeader";
import { ProjectForm } from "@/features/projects/components/ProjectForm";

export default function NewProjectPage() {
  return (
    <>
      <PageHeader eyebrow="Projects" title="New project" description="It appears in the Work carousel once saved and set to show." />
      <ProjectForm />
    </>
  );
}
