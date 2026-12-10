"use client";
import Link from "next/link";
import { PencilIcon, Trash2Icon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { noDrag, ShredList } from "./ShredList";
import type { ItemRow } from "./ItemsTable";

/** The rows of Services, Experience and FAQs: drag to reorder, shred to delete. */
export function ItemShredList({
  rows, basePath, noun, onReorder,
}: { rows: ItemRow[]; basePath: string; noun: string; onReorder: (ids: string[]) => Promise<void> }) {
  return (
    <ShredList
      items={rows}
      nameOf={(r) => r.title}
      onDelete={(r) => r.deleteAction()}
      onReorder={onReorder}
      hint={`Drag a ${noun} up or down to reorder. Drag it into the yellow slot to delete it.`}
      renderRow={(r, remove) => (
        <div className="flex h-[72px] items-center gap-3 rounded-xl border bg-card px-4 text-foreground">
          <span className="flex min-w-0 flex-1 flex-col items-start">
            <Link {...noDrag} href={`${basePath}/${r.id}`} className="max-w-full truncate font-medium hover:text-primary">{r.title}</Link>
            {r.subtitle && <span className="max-w-full truncate text-xs text-muted-foreground">{r.subtitle}</span>}
          </span>
          <Badge className="hidden shrink-0 sm:inline-flex" variant={r.published ? "default" : "secondary"}>{r.published ? "Live" : "Hidden"}</Badge>
          <span {...noDrag} className="flex shrink-0 gap-1">
            <Button variant="ghost" size="icon-sm" aria-label={`Edit ${r.title}`} nativeButton={false} render={<Link href={`${basePath}/${r.id}`} />}><PencilIcon /></Button>
            <Button variant="ghost" size="icon-sm" aria-label={`Delete ${r.title}`} onClick={remove}><Trash2Icon /></Button>
          </span>
        </div>
      )}
    />
  );
}
