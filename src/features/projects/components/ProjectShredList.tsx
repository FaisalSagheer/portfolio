/* eslint-disable @next/next/no-img-element */
"use client";
import Link from "next/link";
import { PencilIcon, Trash2Icon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { noDrag, ShredList } from "@/features/admin/components/ShredList";

export type ShredProject = { id: string; name: string; href: string; cover: string; category: string; published: boolean };

/** Admin projects list: drag to reorder, shred to delete. */
export function ProjectShredList({
  projects, onDelete, onReorder,
}: {
  projects: ShredProject[];
  onDelete: (id: string) => Promise<void>;
  onReorder: (ids: string[]) => Promise<void>;
}) {
  return (
    <ShredList
      items={projects}
      nameOf={(p) => p.name}
      onDelete={(p) => onDelete(p.id)}
      onReorder={onReorder}
      hint="Drag a row up or down to reorder. Drag it into the yellow slot to delete it."
      renderRow={(p, remove) => (
        <div className="flex h-[72px] items-center gap-3 rounded-xl border bg-card px-3 text-foreground">
          <span className="aspect-[4/3] w-16 shrink-0 overflow-hidden rounded-md border bg-muted">
            {p.cover && <img src={p.cover} alt="" draggable={false} className="size-full object-cover object-top" />}
          </span>
          <span className="flex min-w-0 flex-1 flex-col items-start">
            <Link {...noDrag} href={`/admin/projects/${p.id}`} className="max-w-full truncate font-medium hover:text-primary">{p.name}</Link>
            <span className="max-w-full truncate text-xs text-muted-foreground">{p.href || "Private build"}</span>
          </span>
          <span className="hidden shrink-0 text-sm text-muted-foreground md:block">{p.category}</span>
          <Badge className="hidden shrink-0 sm:inline-flex" variant={p.published ? "default" : "secondary"}>{p.published ? "Live" : "Hidden"}</Badge>
          <span {...noDrag} className="flex shrink-0 gap-1">
            <Button variant="ghost" size="icon-sm" aria-label={`Edit ${p.name}`} nativeButton={false} render={<Link href={`/admin/projects/${p.id}`} />}><PencilIcon /></Button>
            <Button variant="ghost" size="icon-sm" aria-label={`Delete ${p.name}`} onClick={remove}><Trash2Icon /></Button>
          </span>
        </div>
      )}
    />
  );
}
