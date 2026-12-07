"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";

/** Login: a single centered sign-in card. The form stays usable from the first frame (the intro only animates in). */
export function LoginScreen({ name, children }: { name: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-card]", { y: 24, opacity: 0, duration: 0.7, ease: "power3.out" });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="flex min-h-svh items-center justify-center bg-background p-6">
      <div data-card className="flex w-full max-w-sm flex-col gap-8">
        <div className="flex flex-col gap-2">
          <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{name} · Admin</p>
          <h1 className="text-2xl font-semibold">Sign in</h1>
          <p className="text-sm text-muted-foreground">Use your admin email and password.</p>
        </div>
        {children}
      </div>
    </div>
  );
}
