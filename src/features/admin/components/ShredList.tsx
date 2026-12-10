"use client";
import { useEffect, useLayoutEffect, useRef, useState, useTransition, type ReactNode, type SyntheticEvent } from "react";
import { toast } from "sonner";
import Shredder from "@/components/reactbits/Shredder";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Spinner } from "@/components/ui/spinner";

const GAP = 10;
const FALL = 150;
const SLIT = 4;

/**
 * Spread on anything inside a row that should be clicked, typed in or selected instead of dragged.
 * (It also keeps Backspace in a text field from shredding the row.)
 */
export const noDrag = {
  onPointerDown: (e: SyntheticEvent) => e.stopPropagation(),
  onKeyDown: (e: SyntheticEvent) => e.stopPropagation(),
};

/** Throw this from onDelete or onReorder to show your own message in the error toast. */
export class ShredError extends Error {}

type Props<T extends { id: string }> = {
  items: T[];
  /** `remove` is for the row's trash button: same result as shredding it, without the animation. */
  renderRow: (item: T, remove: () => void) => ReactNode;
  /** Used in the confirm dialog and toasts. */
  nameOf: (item: T) => string;
  onDelete: (item: T) => Promise<void> | void;
  /** Leave out for lists with a fixed order: dragged rows then snap back. */
  onReorder?: (ids: string[]) => Promise<void> | void;
  hint: string;
  /** Ask before deleting. Turn off only when the change still needs saving afterwards. */
  confirm?: boolean;
  confirmText?: string;
  deletedMessage?: (item: T) => string;
  reorderedMessage?: string;
  /** Rough row height, used until the real rows are measured. */
  rowHeight?: number;
};

/** Admin list with the shredder: drag rows to reorder, or drag one down into the slot to delete it. */
export function ShredList<T extends { id: string }>({
  items, renderRow, nameOf, onDelete, onReorder, hint, confirm = true,
  confirmText = "It disappears from the site right away. This can't be undone.",
  deletedMessage = (item) => `Deleted “${nameOf(item)}”`,
  reorderedMessage = "Order saved.",
  rowHeight = 72,
}: Props<T>) {
  const [asking, setAsking] = useState<T | null>(null);
  const [round, setRound] = useState(0); // bumping it remounts the list, which brings a shredded row back
  const [pending, start] = useTransition();
  const wrap = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  // The shredder needs its height in pixels, and rows differ (messages), so measure them.
  const [rowsHeight, setRowsHeight] = useState(() => items.length * (rowHeight + GAP));
  useLayoutEffect(() => {
    const rows = [...(wrap.current?.querySelectorAll<HTMLElement>(".shredder__item") ?? [])];
    const measure = () => setRowsHeight(rows.reduce((sum, el) => sum + el.offsetHeight + GAP, 0));
    measure();
    const observer = new ResizeObserver(measure);
    rows.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items.length, round]);

  const restore = () => {
    setAsking(null);
    setRound((n) => n + 1);
  };

  // Read at call time: a delete runs after the animation, and the items may have been edited meanwhile.
  const onDeleteRef = useRef(onDelete);
  onDeleteRef.current = onDelete;

  const doDelete = (item: T) => {
    start(async () => {
      try {
        await onDeleteRef.current(item);
        setAsking(null);
        toast.success(deletedMessage(item));
      } catch (err) {
        restore();
        toast.error(err instanceof ShredError ? err.message : `Couldn't delete “${nameOf(item)}”. Please try again.`);
      }
    });
  };
  const remove = (item: T) => (confirm ? setAsking(item) : doDelete(item));

  const reorder = (next: T[]) => {
    if (!onReorder) {
      setRound((n) => n + 1);
      return;
    }
    start(async () => {
      try {
        await onReorder(next.map((i) => i.id));
        toast.success(reorderedMessage);
      } catch (err) {
        setRound((n) => n + 1);
        toast.error(err instanceof ShredError ? err.message : "Couldn't save the new order. Please try again.");
      }
    });
  };

  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm text-muted-foreground">{hint}</p>

      {/* The falling strips spill past the list's sides, so clip them instead of scrolling sideways. */}
      <div ref={wrap} className="overflow-x-clip">
        <Shredder<T>
          key={round}
          items={items}
          width={2000}
          height={rowsHeight + FALL + SLIT + 8}
          fallHeight={FALL}
          slitHeight={SLIT}
          gap={GAP}
          inset={6}
          slitColor="#ffe14a"
          color="inherit"
          // The card is gone when onShred fires but its strips are still falling; act once they've landed.
          onShred={(item) => { timer.current = setTimeout(() => remove(item), 900); }}
          onReorder={reorder}
          renderItem={(item) => renderRow(item, () => remove(item))}
        />
      </div>

      <AlertDialog open={asking !== null} onOpenChange={(open) => { if (!open && !pending) restore(); }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete “{asking ? nameOf(asking) : ""}”?</AlertDialogTitle>
            <AlertDialogDescription>{confirmText}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={pending}>Cancel</AlertDialogCancel>
            <AlertDialogAction variant="destructive" disabled={pending} onClick={() => asking && doDelete(asking)}>
              {pending && <Spinner data-icon="inline-start" />}
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
