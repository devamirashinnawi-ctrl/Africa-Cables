"use client";

import { useRef } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useState } from "react";

type Step = { key: string; title: string; desc: string };

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Six manufacturing steps along a "cable" line that fills with ACC red
 * as the section scrolls through the viewport. Steps light up as it passes.
 */
export default function ProcessTimeline({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });
  const [active, setActive] = useState(-1);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(steps.length - 1, Math.floor(v * steps.length + 0.15) - 0));
  });

  return (
    <ol ref={ref} className="relative mt-16 grid gap-10 md:grid-cols-3 md:gap-x-8 md:gap-y-14 lg:mt-20 lg:grid-cols-6 lg:gap-6">
      {/* Track + fill (horizontal on large screens, vertical on mobile) */}
      <div aria-hidden className="pointer-events-none absolute top-0 bottom-0 start-[11px] w-[2px] bg-white/10 md:hidden">
        <motion.div style={{ scaleY: fill }} className="h-full w-full origin-top bg-brand" />
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[11px] hidden h-[2px] bg-white/10 lg:block">
        <motion.div style={{ scaleX: fill }} className="h-full w-full origin-left bg-brand shadow-[0_0_18px_rgba(200,40,40,0.7)] rtl:origin-right" />
      </div>

      {steps.map((step, i) => {
        const on = i <= active;
        return (
          <motion.li
            key={step.key}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.8, delay: (i % 3) * 0.08, ease: EASE }}
            className="relative ps-10 md:ps-0"
          >
            <span
              className={`absolute start-0 top-0 flex h-6 w-6 items-center justify-center rounded-full border-2 transition-colors duration-500 md:relative ${
                on ? "border-brand bg-brand" : "border-white/25 bg-[#0b0b0c]"
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full transition-colors duration-500 ${on ? "bg-white" : "bg-white/30"}`} />
            </span>
            <p className="mt-0 font-[family-name:var(--font-inter)] text-xs tracking-[0.25em] text-white/40 tabular-nums md:mt-6">
              0{i + 1}
            </p>
            <h3 className={`mt-2 font-display text-xl transition-colors duration-500 lg:text-[1.35rem] ${on ? "text-white" : "text-white/70"}`}>
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/55">{step.desc}</p>
          </motion.li>
        );
      })}
    </ol>
  );
}
