"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "span";
};

/** Text that rises out of a mask on load. Server content stays in the HTML for SEO. */
export default function Reveal({ children, delay = 0, className = "", as = "div" }: Props) {
  const Wrapper = as === "span" ? "span" : "div";
  const Inner = as === "span" ? motion.span : motion.div;

  return (
    <Wrapper className={`block overflow-hidden pb-[0.08em] ${className}`}>
      <Inner
        className="block"
        initial={{ y: "105%", opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </Inner>
    </Wrapper>
  );
}
