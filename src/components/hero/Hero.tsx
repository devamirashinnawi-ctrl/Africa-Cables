import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import HeroBackground from "./HeroBackground";
import Reveal from "./Reveal";

export default async function Hero() {
  const t = await getTranslations("Hero");
  const locale = await getLocale();
  const rtl = locale === "ar";

  return (
    <section className="relative isolate flex min-h-[100svh] items-start overflow-hidden text-[#f5f1ea] md:items-center">
      <HeroBackground src="/images/hero/infrastructure.webp" alt={t("alt.infrastructure")} rtl={rtl} />

      <div className="relative z-20 mx-auto w-full max-w-7xl px-6 pt-32 pb-[38svh] md:pt-28 md:pb-24 lg:px-8">
        <div className="max-w-xl lg:max-w-[42rem]">
          <Reveal delay={0.15}>
            <p className="flex items-center gap-3 text-[13px] font-medium tracking-[0.18em] text-[#f5f1ea]/70 uppercase rtl:tracking-normal">
              <span className="h-px w-10 bg-brand" />
              {t("eyebrow")}
            </p>
          </Reveal>

          <h1 className="mt-7 font-display text-[2.6rem] leading-[1.06] tracking-[-0.01em] sm:text-6xl lg:text-[4.25rem] rtl:leading-[1.3] rtl:tracking-normal">
            <Reveal as="span" delay={0.28} className="block">
              {t("titleLine1")}{" "}
              <span className="relative inline-block italic rtl:not-italic">
                {t("titleAccent")}
                <svg
                  aria-hidden
                  viewBox="0 0 200 12"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1 left-0 h-3 w-full text-brand"
                >
                  <path className="hero-underline" d="M2 8 C 50 2, 120 2, 198 6" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
                </svg>
              </span>
            </Reveal>
            <Reveal as="span" delay={0.4} className="block">
              {t("titleLine2")}
            </Reveal>
          </h1>

          <Reveal delay={0.55}>
            <p className="mt-7 max-w-md text-base leading-relaxed text-[#f5f1ea]/70 sm:text-lg">{t("subtitle")}</p>
          </Reveal>

          <Reveal delay={0.7}>
            <div className="mt-10 flex flex-wrap items-center gap-3 sm:gap-4">
              <Link
                href="/products"
                className="group inline-flex items-center gap-3 rounded-full bg-brand py-3.5 ps-7 pe-4 text-[15px] font-medium text-white shadow-[0_10px_40px_-10px_rgba(140,28,28,0.8)] transition-colors duration-300 hover:bg-brand-dark"
              >
                {t("ctaPrimary")}
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                  <svg viewBox="0 0 16 16" fill="none" aria-hidden className="h-3.5 w-3.5 rtl:-scale-x-100">
                    <path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full border border-[#f5f1ea]/30 px-7 py-3.5 text-[15px] font-medium text-[#f5f1ea] backdrop-blur-sm transition-colors duration-300 hover:border-[#f5f1ea] hover:bg-[#f5f1ea] hover:text-ink"
              >
                {t("ctaSecondary")}
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
