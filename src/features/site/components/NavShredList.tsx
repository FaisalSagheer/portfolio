"use client";
import { useRef, useState, type ReactNode } from "react";
import { GripVerticalIcon, PlusIcon, Trash2Icon } from "lucide-react";
import type { SiteContent } from "@/lib/content-types";
import { Button } from "@/components/ui/button";
import { FieldError, FieldLegend, FieldSet } from "@/components/ui/field";
import { noDrag, ShredError, ShredList } from "@/features/admin/components/ShredList";
import { saveNav } from "../actions";

type NavItem = SiteContent["settings"]["nav"][number];

/**
 * Site & copy → Nav: drag a link to reorder it, shred it to remove it. Both save right away.
 * Typing in a field or adding a link still needs "Save site & copy".
 * `renderFields` draws the Label and Section inputs for one position.
 */
export function NavShredList({
  items, error, onChange, renderFields, onSave = saveNav,
}: {
  items: NavItem[];
  error?: string;
  onChange: (items: NavItem[]) => void;
  renderFields: (index: number) => ReactNode;
  onSave?: typeof saveNav;
}) {
  // The shredder needs an id that stays with a link while it moves; nav links don't have one of their own.
  const [ids, setIds] = useState(() => items.map((_, i) => `nav-${i}`));
  const nextId = useRef(items.length);
  const rows = items.map((item, index) => ({ id: ids[index] ?? `nav-extra-${index}`, item, index }));

  /** Save first, so the form only changes once the database has. */
  const save = async (next: NavItem[]) => {
    const result = await onSave(next);
    if (!result.ok) throw new ShredError(result.message ?? "Couldn't save the nav. Please try again.");
  };

  const add = () => {
    setIds((list) => [...list, `nav-${nextId.current++}`]);
    onChange([...items, { label: "", section: "top" }]);
  };

  return (
    <FieldSet>
      <FieldLegend variant="label">Nav</FieldLegend>
      {error && <FieldError>{error}</FieldError>}
      <ShredList
        items={rows}
        nameOf={(r) => r.item.label || "this link"}
        hint="Drag a link by its handle to reorder, or into the yellow slot to remove it. Both save right away."
        confirmText="It leaves your site's nav right away."
        deletedMessage={(r) => `Removed “${r.item.label || "link"}” from the nav.`}
        reorderedMessage="Nav order saved."
        rowHeight={92}
        onDelete={async (row) => {
          if (items.length <= 1) throw new ShredError("Keep at least one nav link.");
          const at = rows.findIndex((r) => r.id === row.id);
          if (at < 0) return;
          const next = items.filter((_, i) => i !== at);
          await save(next);
          setIds(rows.filter((_, i) => i !== at).map((r) => r.id));
          onChange(next);
        }}
        onReorder={async (order) => {
          const byId = new Map(rows.map((r) => [r.id, r.item]));
          const next = order.map((id) => byId.get(id)!);
          await save(next);
          setIds(order);
          onChange(next);
        }}
        renderRow={(row, remove) => (
          <div className="flex items-center gap-3 rounded-xl border bg-card p-3 text-foreground">
            <GripVerticalIcon aria-hidden className="size-4 shrink-0 text-muted-foreground" />
            <div {...noDrag} className="grid flex-1 cursor-auto select-text gap-3 sm:grid-cols-2">
              {renderFields(row.index)}
            </div>
            <span {...noDrag}>
              <Button type="button" variant="ghost" size="icon-sm" aria-label={`Remove Nav ${row.index + 1}`} onClick={remove}><Trash2Icon /></Button>
            </span>
          </div>
        )}
      />
      <Button type="button" variant="outline" size="sm" className="self-start" onClick={add}>
        <PlusIcon data-icon="inline-start" />Add nav
      </Button>
    </FieldSet>
  );
}
