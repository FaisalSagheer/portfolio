import Link from "next/link";
import { Suspense } from "react";
import { FolderKanbanIcon, PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { PageHeader } from "@/features/admin/components/PageHeader";
import { SavedToast } from "@/features/admin/components/SavedToast";
import { deleteProject, reorderProjects } from "@/features/projects/actions";
import { ProjectShredList } from "@/features/projects/components/ProjectShredList";
import { listProjects } from "@/features/projects/queries";

export default async function ProjectsPage() {
  const projects = await listProjects();
  return (
    <>
      <Suspense><SavedToast message="Project created." /></Suspense>
      <PageHeader
        eyebrow="Content"
        title="Projects"
        description="The Work carousel. Categories become the filter tabs; hidden projects stay here but leave the site."
        actions={<Button nativeButton={false} render={<Link href="/admin/projects/new" />}><PlusIcon data-icon="inline-start" />New project</Button>}
      />
      {projects.length === 0 ? (
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon"><FolderKanbanIcon /></EmptyMedia>
            <EmptyTitle>No projects yet</EmptyTitle>
            <EmptyDescription>Add your first project to fill the Work section.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent><Button nativeButton={false} render={<Link href="/admin/projects/new" />}>New project</Button></EmptyContent>
        </Empty>
      ) : (
        <ProjectShredList
          projects={projects.map(({ id, name, href, cover, category, published }) => ({ id, name, href, cover, category, published }))}
          onDelete={deleteProject}
          onReorder={reorderProjects}
        />
      )}
    </>
  );
}
