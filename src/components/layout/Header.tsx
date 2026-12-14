"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "motion/react";
import { Link, usePathname } from "@/i18n/navigation";
import LanguageSwitcher from "./LanguageSwitcher";
import MobileMenu from "./MobileMenu";

export const NAV_ITEMS = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/products", key: "products" },
  { href: "/projects", key: "projects" },
  { href: "/contact", key: "contact" },
] as const;

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Header() {
  const t = useTranslations("Nav");
  const brand = useTranslations("Brand");
  const locale = useLocale();
  const pathname = usePathname();
  const isRtl = locale === "ar";

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  // Scroll behaviour: solid background after 24px, hide on scroll down, show on scroll up
  const { scrollY, scrollYProgress } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > prev && y > 160 && !menuOpen);
  });

  // The "cable": a thin brand-coloured line that fills as the page is read
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  // Close the mobile menu whenever the route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Over the full-screen photo on the home page the header is white-on-dark
  const light = pathname === "/" && !scrolled && !menuOpen;

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <MotionConfig reducedMotion="user">
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: hidden ? -100 : 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: EASE }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
          scrolled || menuOpen
            ? "bg-white/85 shadow-[0_1px_0_0_var(--color-line)] backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between px-6 transition-[height] duration-500 lg:px-8 ${
            scrolled ? "h-16" : "h-20 md:h-24"
          }`}
        >
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: isRtl ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
          >
            <Link
              href="/"
              aria-label={brand("name")}
              className="relative z-10 block"
            >
              {/* Both logos are rendered and cross-faded so there is no flash on swap */}
              <span className="relative block">
                <Image
                  src="/brand/logo-dark.png"
                  alt={brand("name")}
                  width={900}
                  height={190}
                  priority
                  className={`w-auto transition-[height,opacity] duration-500 ${
                    scrolled ? "h-7 md:h-8" : "h-8 md:h-10"
                  } ${light ? "opacity-0" : "opacity-100"}`}
                />
                <Image
                  src="/brand/logo-light.png"
                  alt=""
                  aria-hidden
                  width={900}
                  height={190}
                  priority
                  className={`absolute inset-0 h-full w-auto transition-opacity duration-500 ${
                    light ? "opacity-100" : "opacity-0"
                  }`}
                />
              </span>
            </Link>
          </motion.div>

          {/* Desktop navigation */}
          <nav aria-label={t("mainNav")} className="hidden lg:block">
            <ul
              className="flex items-center gap-1"
              onMouseLeave={() => setHovered(null)}
            >
              {NAV_ITEMS.map((item, i) => {
                const active = isActive(item.href);
                return (
                  <motion.li
                    key={item.key}
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.25 + i * 0.07,
                      ease: EASE,
                    }}
                    onMouseEnter={() => setHovered(item.key)}
                    className="relative"
                  >
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative z-10 block px-4 py-2 text-[15px] font-medium transition-colors duration-300 ${
                        light
                          ? active || hovered === item.key
                            ? "text-white"
                            : "text-white/75"
                          : active || hovered === item.key
                            ? "text-brand"
                            : "text-ink/80"
                      }`}
                    >
                      {t(item.key)}
                    </Link>

                    {/* Hover pill that glides between links */}
                    {hovered === item.key && (
                      <motion.span
                        layoutId="nav-hover"
                        className={`absolute inset-0 rounded-full ${light ? "bg-white/15" : "bg-brand-soft"}`}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 32,
                        }}
                      />
                    )}

                    {/* Active page indicator */}
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        className={`absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full ${light ? "bg-white" : "bg-brand"}`}
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                  </motion.li>
                );
              })}
            </ul>
          </nav>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, x: isRtl ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
            className="flex items-center gap-2 md:gap-3"
          >
            <LanguageSwitcher light={light} />

            <Link
              href="/contact"
              className="group relative hidden items-center gap-2 overflow-hidden rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-brand-dark md:inline-flex"
            >
              <span>{t("cta")}</span>
              <svg
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden
                className="h-3.5 w-3.5 transition-transform duration-300 ease-(--ease-smooth) group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
              >
                <path
                  d="M1 8h13M9 3l5 5-5 5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>

            {/* Burger */}
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? t("closeMenu") : t("openMenu")}
              className={`relative z-10 flex h-11 w-11 items-center justify-center rounded-full border transition-colors lg:hidden ${
                light
                  ? "border-white/30 bg-white/5 backdrop-blur-sm hover:border-white"
                  : "border-line bg-white hover:border-brand"
              }`}
            >
              <span className="relative block h-3 w-5">
                <motion.span
                  animate={menuOpen ? { top: 5, rotate: 45 } : { top: 0, rotate: 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className={`absolute inset-x-0 h-[1.5px] rounded-full transition-colors duration-500 ${light ? "bg-white" : "bg-ink"}`}
                />
                <motion.span
                  animate={
                    menuOpen ? { top: 5, rotate: -45 } : { top: 10, rotate: 0 }
                  }
                  transition={{ duration: 0.3, ease: EASE }}
                  className={`absolute inset-x-0 h-[1.5px] rounded-full transition-colors duration-500 ${light ? "bg-white" : "bg-ink"}`}
                />
              </span>
            </button>
          </motion.div>
        </div>

        {/* Scroll progress "cable" */}
        <motion.div
          aria-hidden
          style={{ scaleX: progress }}
          className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-brand rtl:origin-right"
        />
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <MobileMenu
            items={NAV_ITEMS}
            isActive={isActive}
            onClose={() => setMenuOpen(false)}
          />
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
