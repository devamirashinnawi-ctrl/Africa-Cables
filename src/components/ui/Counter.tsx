"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

type Props = { value: number; suffix?: string; locale: string };

/** Counts up from 0 when it scrolls into view. */
export default function Counter({ value, suffix = "", locale }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  // Server HTML carries the real number (for SEO and no-JS); it resets to 0
  // on the client only while still off-screen, then counts up on entry.
  const [n, setN] = useState(value);
  const started = useRef(false);

  useEffect(() => {
    if (!reduce && !inView && !started.current) setN(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const fmt = new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-US");

  useEffect(() => {
    if (!inView || reduce) return;
    started.current = true;
    const controls = animate(0, value, {
      duration: 2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {fmt.format(n)}
      {suffix}
    </span>
  );
}
