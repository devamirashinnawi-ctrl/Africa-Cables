"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import CableCanvas from "./CableCanvas";

export type HeroSlide = {
  src: string;
  alt: string;
  label: string;
};

type Props = {
  slides: HeroSlide[];
  rtl: boolean;
  interval?: number;
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function HeroMedia({ slides, rtl, interval = 6000 }: Props) {
  const [index, setIndex] = useState(0);
  const [pulse, setPulse] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => {
      setIndex((i) => (i + 1) % slides.length);
      setPulse((p) => p + 1);
    }, interval);
    return () => clearTimeout(id);
  }, [index, paused, interval, slides.length]);

  const goTo = (i: number) => {
    if (i === index) return;
    setIndex(i);
    setPulse((p) => p + 1);
  };

  const slide = slides[index];

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Image card — wipes open on load */}
      <motion.div
        initial={{ clipPath: rtl ? "inset(0 0 0 100% round 2rem)" : "inset(0 100% 0 0 round 2rem)" }}
        animate={{ clipPath: "inset(0 0% 0 0% round 2rem)" }}
        transition={{ duration: 1.3, delay: 0.35, ease: EASE }}
        className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] bg-ink lg:aspect-[5/4]"
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={slide.src}
            initial={{ opacity: 0, scale: 1.12 }}
            animate={{ opacity: 1, scale: 1.02 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.1, ease: "easeInOut" },
              scale: { duration: interval / 1000 + 1.5, ease: "linear" },
            }}
            className="absolute inset-0"
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={index === 0}
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Readability gradient */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

        {/* Sector label + slide controls */}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 md:p-8">
          <div className="min-w-0 text-white">
            <span dir="ltr" className="inline-block font-[family-name:var(--font-inter)] text-xs tracking-[0.3em] text-white/60 tabular-nums">
              0{index + 1} / 0{slides.length}
            </span>
            <div className="mt-1 h-8 overflow-hidden sm:h-9 md:h-10">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={slide.label}
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "-100%" }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="font-display text-xl whitespace-nowrap sm:text-2xl md:text-3xl"
                >
                  {slide.label}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          <div className="flex shrink-0 gap-2">
            {slides.map((s, i) => (
              <button
                key={s.src}
                type="button"
                onClick={() => goTo(i)}
                aria-label={s.label}
                aria-current={i === index}
                className="group relative h-8 w-7 sm:w-10 md:w-14"
              >
                <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 overflow-hidden rounded-full bg-white/30">
                  {i === index && (
                    <motion.span
                      key={`${index}-${paused}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: paused ? 0.15 : 1 }}
                      transition={{ duration: paused ? 0.3 : interval / 1000, ease: "linear" }}
                      className="absolute inset-0 origin-left bg-white rtl:origin-right"
                    />
                  )}
                </span>
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* The cable breaks out of the card frame */}
      <CableCanvas
        rtl={rtl}
        pulseKey={pulse}
        className="absolute -top-[18%] -start-[12%] z-10 h-[136%] w-[150%]"
      />
    </div>
  );
}
