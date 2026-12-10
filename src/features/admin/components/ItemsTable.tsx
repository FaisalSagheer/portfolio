import Link from "next/link";
import type { ComponentType } from "react";
import { Button } from "@/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { ItemShredList } from "./ItemShredList";

export type ItemRow = { id: string; order: number; title: string; subtitle?: string; published: boolean; deleteAction: () => Promise<void> };

/** Ordered list of content items with status, edit, reorder and delete. Used by Services, Experience and FAQs. */
export function ItemsTable({
  rows, basePath, noun, icon: Icon, onReorder,
}: { rows: ItemRow[]; basePath: string; noun: string; icon: ComponentType; onReorder: (ids: string[]) => Promise<void> }) {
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
  return <ItemShredList rows={rows} basePath={basePath} noun={noun} onReorder={onReorder} />;
}
