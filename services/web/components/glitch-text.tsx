"use client";

import { useEffect, useRef } from "react";
import { useReducedMotionPreference } from "@/lib/use-reduced-motion";

// Kurze Bursts per Timer statt Dauer-Animation: eine endlose CSS-Animation kostete messbar fps.
export function GlitchText({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reducedMotion = useReducedMotionPreference();

  useEffect(() => {
    if (reducedMotion) return;
    let next: ReturnType<typeof setTimeout>;
    let off: ReturnType<typeof setTimeout>;
    function schedule() {
      next = setTimeout(() => {
        ref.current?.classList.add("is-glitching");
        off = setTimeout(() => ref.current?.classList.remove("is-glitching"), 320);
        schedule();
      }, 6000 + Math.random() * 2000);
    }
    schedule();
    return () => {
      clearTimeout(next);
      clearTimeout(off);
    };
  }, [reducedMotion]);

  return (
    <span ref={ref} data-text={text} className="text-gradient-accent glitch-text block w-fit pb-[0.08em]">
      {text}
    </span>
  );
}
