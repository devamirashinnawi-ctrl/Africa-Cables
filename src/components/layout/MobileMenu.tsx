"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import { Link } from "@/i18n/navigation";

type NavItem = { readonly href: string; readonly key: string };

type Props = {
  items: readonly NavItem[];
  isActive: (href: string) => boolean;
  onClose: () => void;
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function MobileMenu({ items, isActive, onClose }: Props) {
  const t = useTranslations("Nav");
  const brand = useTranslations("Brand");

  // Lock page scroll and close on Escape while open
  useEffect(() => {
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = original;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      id="mobile-menu"
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      animate={{ clipPath: "inset(0 0 0% 0)" }}
      exit={{ clipPath: "inset(0 0 100% 0)" }}
      transition={{ duration: 0.6, ease: EASE }}
      className="fixed inset-0 z-40 flex flex-col bg-white px-6 pt-28 pb-10 lg:hidden"
    >
      <nav aria-label={t("mainNav")} className="flex-1">
        <ul className="space-y-2">
          {items.map((item, i) => {
            const active = isActive(item.href);
            return (
              <li key={item.key} className="overflow-hidden">
                <motion.div
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "100%" }}
                  transition={{
                    duration: 0.5,
                    delay: 0.15 + i * 0.06,
                    ease: EASE,
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    className="group flex items-baseline gap-4 border-b border-line py-4"
                  >
                    <span className="font-[family-name:var(--font-inter)] text-xs text-muted tabular-nums">
                      0{i + 1}
                    </span>
                    <span
                      className={`font-display text-4xl transition-colors duration-300 sm:text-5xl ${
                        active ? "text-brand" : "text-ink group-hover:text-brand"
                      }`}
                    >
                      {t(item.key)}
                    </span>
                  </Link>
                </motion.div>
              </li>
            );
          })}
        </ul>
      </nav>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, delay: 0.45, ease: EASE }}
        className="space-y-6"
      >
        <Link
          href="/contact"
          onClick={onClose}
          className="flex w-full items-center justify-center rounded-full bg-brand py-4 text-base font-medium text-white transition-colors hover:bg-brand-dark"
        >
          {t("cta")}
        </Link>

        <a
            href={`mailto:${brand("email")}`}
            className="block text-sm text-muted transition-colors hover:text-brand"
          >
            <span className="block text-xs uppercase tracking-widest text-ink/40">
              {t("emailUs")}
            </span>
            <span dir="ltr">{brand("email")}</span>
          </a>
      </motion.div>
    </motion.div>
  );
}
