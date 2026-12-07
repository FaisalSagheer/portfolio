/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { Suspense } from "react";
import { FolderKanbanIcon, PencilIcon, PlusIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DeleteButton } from "@/features/admin/components/DeleteButton";
import { PageHeader } from "@/features/admin/components/PageHeader";
import { SavedToast } from "@/features/admin/components/SavedToast";
import { deleteProject } from "@/features/projects/actions";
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
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16">Order</TableHead>
              <TableHead>Project</TableHead>
              <TableHead className="hidden md:table-cell">Category</TableHead>
              <TableHead className="hidden sm:table-cell">Status</TableHead>
              <TableHead className="w-24 text-right"><span className="sr-only">Actions</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {projects.map((p) => (
              <TableRow key={p.id}>
                <TableCell className="tabular-nums text-muted-foreground">{p.order}</TableCell>
                <TableCell>
                  <Link href={`/admin/projects/${p.id}`} className="flex items-center gap-3">
                    <span className="aspect-[4/3] w-14 shrink-0 overflow-hidden rounded-md border bg-muted">
                      {p.cover && <img src={p.cover} alt="" className="size-full object-cover object-top" />}
                    </span>
                    <span className="flex min-w-0 flex-col">
                      <span className="truncate font-medium">{p.name}</span>
                      <span className="truncate text-xs text-muted-foreground">{p.href || "Private build"}</span>
                    </span>
                  </Link>
                </TableCell>
                <TableCell className="hidden md:table-cell">{p.category}</TableCell>
                <TableCell className="hidden sm:table-cell">
                  <Badge variant={p.published ? "default" : "secondary"}>{p.published ? "Live" : "Hidden"}</Badge>
                </TableCell>
                <TableCell>
                  <div className="flex justify-end gap-1">
                    <Button variant="ghost" size="icon-sm" aria-label={`Edit ${p.name}`} nativeButton={false} render={<Link href={`/admin/projects/${p.id}`} />}><PencilIcon /></Button>
                    <DeleteButton label={p.name} action={deleteProject.bind(null, p.id)} />
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </>
  );
}
