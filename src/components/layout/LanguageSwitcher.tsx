"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

type Props = { className?: string; light?: boolean };

export default function LanguageSwitcher({ className = "", light = false }: Props) {
  const t = useTranslations("Nav");
  const locale = useLocale();
  const pathname = usePathname();
  const nextLocale = locale === "ar" ? "en" : "ar";

  return (
    <Link
      href={pathname}
      locale={nextLocale}
      hrefLang={nextLocale}
      aria-label={t("switchLanguage")}
      className={`group relative inline-flex h-11 min-w-11 items-center justify-center overflow-hidden rounded-full border px-3 text-sm font-semibold transition-colors duration-300 hover:border-brand hover:text-white ${
        light ? "border-white/30 text-white backdrop-blur-sm" : "border-line text-ink"
      } ${className}`}
    >
      {/* Fill that rises on hover */}
      <span
        aria-hidden
        className="absolute inset-0 translate-y-full bg-brand transition-transform duration-300 ease-(--ease-smooth) group-hover:translate-y-0"
      />
      <span
        className={`relative ${nextLocale === "ar" ? "font-[family-name:var(--font-plex-arabic)] text-base" : "font-[family-name:var(--font-inter)]"}`}
      >
        {t("languageShort")}
      </span>
    </Link>
  );
}
