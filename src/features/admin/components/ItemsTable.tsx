import Link from "next/link";
import type { ComponentType } from "react";
import { PencilIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DeleteButton } from "./DeleteButton";

export type ItemRow = { id: string; order: number; title: string; subtitle?: string; published: boolean; deleteAction: () => Promise<void> };

/** Ordered list of content items with status, edit and delete. Used by Services, Experience and FAQs. */
export function ItemsTable({
  rows, basePath, noun, icon: Icon,
}: { rows: ItemRow[]; basePath: string; noun: string; icon: ComponentType }) {
  if (rows.length === 0) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon"><Icon /></EmptyMedia>
          <EmptyTitle>No {noun}s yet</EmptyTitle>
          <EmptyDescription>Nothing shows in this section of the site until you add one.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent><Button nativeButton={false} render={<Link href={`${basePath}/new`} />}>New {noun}</Button></EmptyContent>
      </Empty>
    );
  }
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-16">Order</TableHead>
          <TableHead className="capitalize">{noun}</TableHead>
          <TableHead className="hidden sm:table-cell">Status</TableHead>
          <TableHead className="w-24 text-right"><span className="sr-only">Actions</span></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((r) => (
          <TableRow key={r.id}>
            <TableCell className="tabular-nums text-muted-foreground">{r.order}</TableCell>
            <TableCell className="max-w-0">
              <Link href={`${basePath}/${r.id}`} className="flex min-w-0 flex-col">
                <span className="truncate font-medium">{r.title}</span>
                {r.subtitle && <span className="truncate text-xs text-muted-foreground">{r.subtitle}</span>}
              </Link>
            </TableCell>
            <TableCell className="hidden sm:table-cell">
              <Badge variant={r.published ? "default" : "secondary"}>{r.published ? "Live" : "Hidden"}</Badge>
            </TableCell>
            <TableCell>
              <div className="flex justify-end gap-1">
                <Button variant="ghost" size="icon-sm" aria-label={`Edit ${r.title}`} nativeButton={false} render={<Link href={`${basePath}/${r.id}`} />}><PencilIcon /></Button>
                <DeleteButton label={r.title} action={r.deleteAction} />
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
