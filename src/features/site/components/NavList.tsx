"use client";
import { useRef, useState, useTransition, type ReactNode } from "react";
import { Reorder, useDragControls } from "framer-motion";
import { toast } from "sonner";
import { GripVerticalIcon, PlusIcon, Trash2Icon } from "lucide-react";
import type { SiteContent } from "@/lib/content-types";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { FieldError, FieldLegend, FieldSet } from "@/components/ui/field";
import { Spinner } from "@/components/ui/spinner";
import { saveNav } from "../actions";

type NavItem = SiteContent["settings"]["nav"][number];
type Row = { id: string; item: NavItem };

/** One link. Only the grip starts a drag, so the fields stay normal inputs. */
function NavRow({ id, label, onDragStart, onDrop, onRemove, children }: {
  id: string; label: string; onDragStart: () => void; onDrop: () => void; onRemove: () => void; children: ReactNode;
}) {
  const controls = useDragControls();
  return (
    <Reorder.Item value={id} dragListener={false} dragControls={controls} onDragEnd={onDrop}
      className="flex items-center gap-3 rounded-xl border bg-card p-3">
      <button type="button" aria-label={`Drag to move ${label}`}
        onPointerDown={(e) => { onDragStart(); controls.start(e); }}
        className="shrink-0 cursor-grab touch-none rounded p-1 text-muted-foreground hover:text-foreground active:cursor-grabbing">
        <GripVerticalIcon aria-hidden className="size-4" />
      </button>
      <div className="grid flex-1 gap-3 sm:grid-cols-2">{children}</div>
      <Button type="button" variant="ghost" size="icon-sm" aria-label={`Remove ${label}`} onClick={onRemove}><Trash2Icon /></Button>
    </Reorder.Item>
  );
}

/**
 * Site & copy → Nav: drag a link to reorder it, or remove it. Both save right away.
 * Typing in a field or adding a link still needs "Save site & copy".
 * `renderFields` draws the Label and Section inputs for one position.
 */
export function NavList({
  items, error, onChange, renderFields, onSave = saveNav,
}: {
  items: NavItem[];
  error?: string;
  onChange: (items: NavItem[]) => void;
  renderFields: (index: number) => ReactNode;
  onSave?: typeof saveNav;
}) {
  // Each link needs an id that stays with it while it moves; nav links don't have one of their own.
  const [ids, setIds] = useState(() => items.map((_, i) => `nav-${i}`));
  const nextId = useRef(items.length);
  const rows: Row[] = items.map((item, i) => ({ id: ids[i] ?? `nav-extra-${i}`, item }));
  const [removing, setRemoving] = useState<Row | null>(null);
  const [pending, start] = useTransition();
  const beforeDrag = useRef<Row[]>([]);
  // The latest rows, for the drop handler: it may run before the last move has re-rendered.
  const latest = useRef(rows);
  latest.current = rows;

  const apply = (next: Row[]) => {
    latest.current = next;
    setIds(next.map((r) => r.id));
    onChange(next.map((r) => r.item));
  };

  /** Returns false (with a toast) when the database refused it. */
  const save = async (next: Row[]) => {
    try {
      const result = await onSave(next.map((r) => r.item));
      if (result.ok) return true;
      toast.error(result.message ?? "Couldn't save the nav. Please try again.");
    } catch {
      toast.error("Couldn't save the nav. Please try again.");
    }
    return false;
  };

  const drop = () => {
    const before = beforeDrag.current;
    const next = latest.current;
    if (next.map((r) => r.id).join() === before.map((r) => r.id).join()) return;
    start(async () => {
      if (await save(next)) toast.success("Nav order saved.");
      else apply(before);
    });
  };

  const confirmRemove = () => {
    const row = removing;
    if (!row) return;
    const next = rows.filter((r) => r.id !== row.id);
    start(async () => {
      if (await save(next)) {
        apply(next);
        toast.success(`Removed “${row.item.label || "link"}” from the nav.`);
      }
      setRemoving(null);
    });
  };

  const add = () => apply([...rows, { id: `nav-${nextId.current++}`, item: { label: "", section: "top" } }]);
  const remove = (row: Row) => (rows.length <= 1 ? toast.error("Keep at least one nav link.") : setRemoving(row));

  return (
    <FieldSet>
      <FieldLegend variant="label">Nav</FieldLegend>
      {error && <FieldError>{error}</FieldError>}
      <p className="text-sm text-muted-foreground">Drag a link by its handle to reorder. Moving and removing save right away.</p>
      <Reorder.Group axis="y" values={rows.map((r) => r.id)} className="flex flex-col gap-3"
        onReorder={(order: string[]) => {
          const byId = new Map(latest.current.map((r) => [r.id, r]));
          apply(order.map((id) => byId.get(id)!));
        }}>
        {rows.map((row, i) => (
          <NavRow key={row.id} id={row.id} label={row.item.label || `link ${i + 1}`}
            onDragStart={() => { beforeDrag.current = latest.current; }} onDrop={drop} onRemove={() => remove(row)}>
            {renderFields(i)}
          </NavRow>
        ))}
      </Reorder.Group>
      <Button type="button" variant="outline" size="sm" className="self-start" onClick={add}>
        <PlusIcon data-icon="inline-start" />Add nav
      </Button>

      <AlertDialog open={removing !== null} onOpenChange={(open) => { if (!open && !pending) setRemoving(null); }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove “{removing?.item.label || "this link"}”?</AlertDialogTitle>
            <AlertDialogDescription>It leaves your site&apos;s nav right away.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={pending}>Cancel</AlertDialogCancel>
            <AlertDialogAction variant="destructive" disabled={pending} onClick={confirmRemove}>
              {pending && <Spinner data-icon="inline-start" />}
              Remove
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </FieldSet>
  );
}
