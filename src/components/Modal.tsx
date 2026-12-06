"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { getLenis } from "@/lib/lenis";

/**
 * Native <dialog> modal: focus moves in and returns to the trigger, Esc closes,
 * clicking the dimmed backdrop closes, and the page behind is inert.
 * Content scrolls in an inner container (thin accent scrollbar, clipped by the rounded corners);
 * `data-lenis-prevent` lets it scroll without moving the page. The close button stays pinned.
 */
export function Modal({ open, onClose, labelledBy, children, size = "md" }: {
  open: boolean; onClose: () => void; labelledBy: string; children: ReactNode; size?: "md" | "lg";
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  // Page scroll stays fixed while open: pause Lenis and hide the root scrollbar
  // (`scrollbar-gutter: stable` on <html> keeps the layout from shifting). Restored on close/unmount.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    getLenis()?.stop();
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = prev;
      getLenis()?.start();
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      className={`modal-dialog m-auto overflow-hidden rounded-3xl bg-[#161616] p-0 text-left text-white shadow-2xl shadow-black/60 ring-1 ring-white/10 backdrop:bg-black/75 backdrop:backdrop-blur-sm ${size === "lg" ? "w-[min(94vw,960px)]" : "w-[min(92vw,720px)]"}`}
    >
      {open && (
        <>
          <button type="button" onClick={onClose} aria-label="Close"
            className="absolute right-4 top-4 z-20 grid size-11 place-items-center rounded-full bg-black/55 text-lg text-white backdrop-blur-md transition hover:bg-accent hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">✕</button>
          <div data-lenis-prevent className="modal-scroll max-h-[88vh] overflow-y-auto overscroll-contain">{children}</div>
        </>
      )}
    </dialog>
  );
}
