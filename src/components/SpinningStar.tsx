"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

/* Fojo-style "Star Rotate": the outline star turns +45° per step (0.5s linear),
   the filled star counter-rotates and cycles through four fills, holds 0.5s, loops. */
const FILLS = ["#ffe14a", "#ffffff", "#ffb800", "#fff3a0"];
const D = "M32 0C33.7398 16.9001 47.0999 30.2602 64 32C47.0999 33.7398 33.7398 47.0999 32 64C30.2602 47.0999 16.9001 33.7398 0 32C16.9001 30.2602 30.2602 16.9001 32 0Z";

export function SpinningStar({ className = "size-12" }: { className?: string }) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => { if (!document.hidden) setStep((s) => s + 1); }, 1000);
    return () => clearInterval(id);
  }, []);
  const t = { duration: 0.5, ease: "linear" } as const;
  return (
    <div aria-hidden className={`relative ${className}`}>
      <motion.svg viewBox="0 0 64 64" className="absolute inset-0 size-full overflow-visible" animate={{ rotate: 45 * step }} transition={t}>
        <path d={D} fill="none" stroke="#ffe14a" strokeWidth="2.5" transform="translate(-12.8 -12.8) scale(1.4)" vectorEffect="non-scaling-stroke" />
      </motion.svg>
      <motion.div className="absolute inset-[18%]" animate={{ rotate: -45 * step }} transition={t}>
        {FILLS.map((f, i) => (
          <svg key={f} viewBox="0 0 64 64" className="absolute inset-0 size-full" style={{ opacity: step % 4 === i ? 1 : 0 }}><path d={D} fill={f} /></svg>
        ))}
      </motion.div>
    </div>
  );
}
