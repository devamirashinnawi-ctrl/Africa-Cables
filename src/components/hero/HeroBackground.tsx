"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import CableCanvas from "./CableCanvas";

type Props = {
  src: string;
  alt: string;
  rtl: boolean;
};

/**
 * Cinematic hero backdrop: one strong photograph, graded dark,
 * a soft ACC-red ambient glow behind the cable, and the 3D cable on top.
 */
export default function HeroBackground({ src, alt, rtl }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  return (
    <>
      <div ref={ref} className="absolute inset-0 -z-10 overflow-hidden bg-[#0b0b0c]">
        {/* Photo: slow drift + scroll parallax, graded down for mood */}
        <motion.div style={{ y: photoY }} className="absolute inset-0">
          <div className="hero-drift absolute inset-0">
            <Image
              src={src}
              alt={alt}
              fill
              priority
              sizes="100vw"
              className="object-cover [filter:saturate(0.55)_contrast(0.92)_brightness(0.72)_blur(1.5px)]"
            />
          </div>
        </motion.div>

        {/* Grade: deep charcoal on the text side, photo detail kept on the cable side */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b0b0c] via-[#0b0b0c]/80 to-[#0b0b0c]/25 rtl:bg-gradient-to-l" />
        <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-black/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#0b0b0c] to-transparent" />

        {/* ACC-red ambient light behind the cable */}
        <div className="hero-glow absolute top-[18%] -end-[10%] h-[80%] w-[65%] rounded-full bg-[radial-gradient(closest-side,rgba(140,28,28,0.55),rgba(140,28,28,0.18)_55%,transparent)] mix-blend-screen blur-2xl" />

        {/* Fine grain to keep the gradients filmic, not flat */}
        <div className="absolute inset-0 opacity-[0.06] mix-blend-overlay [background-image:url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22160%22 height=%22160%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%222%22/></filter><rect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/></svg>')]" />
      </div>

      <CableCanvas rtl={rtl} className="absolute inset-x-0 top-0 z-10 h-[100svh] w-full md:h-full" />
    </>
  );
}
