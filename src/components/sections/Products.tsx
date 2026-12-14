import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import FadeIn from "@/components/ui/FadeIn";
import SectionHeading from "@/components/ui/SectionHeading";
import CableSection, { type CableKind } from "@/components/ui/CableSection";

const ITEMS: CableKind[] = ["lv", "mv", "armoured", "control", "building", "overhead"];

const Arrow = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden className={`h-3.5 w-3.5 rtl:-scale-x-100 ${className}`}>
    <path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default async function Products() {
  const t = await getTranslations("Products");

  return (
    <section id="products" className="bg-[#f6f3ef] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
          <FadeIn delay={0.2} className="shrink-0">
            <Link
              href="/products"
              className="group inline-flex items-center gap-3 rounded-full border border-ink/15 bg-white px-6 py-3 text-[15px] font-medium text-ink transition-colors hover:border-brand hover:bg-brand hover:text-white"
            >
              {t("viewAll")}
              <Arrow className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </Link>
          </FadeIn>
        </div>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {ITEMS.map((key, i) => (
            <FadeIn as="li" key={key} delay={(i % 3) * 0.1} className="h-full">
              <Link
                href="/products"
                className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-black/[0.06] bg-white p-7 transition-[transform,box-shadow,border-color] duration-500 ease-(--ease-smooth) hover:-translate-y-1.5 hover:border-brand/20 hover:shadow-[0_30px_60px_-30px_rgba(17,17,17,0.35)]"
              >
                <div className="flex items-start justify-between">
                  <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">{t(`items.${key}.tag`)}</span>
                  <span className="font-[family-name:var(--font-inter)] text-xs text-muted tabular-nums">0{i + 1}</span>
                </div>

                <div className="relative my-8 flex justify-center">
                  <div className="absolute inset-x-10 bottom-0 h-6 rounded-[50%] bg-black/10 blur-xl transition-opacity duration-500 group-hover:opacity-60" />
                  <CableSection kind={key} className="relative h-40 w-40 drop-shadow-[0_18px_24px_rgba(0,0,0,0.18)] transition-transform duration-700 ease-(--ease-smooth) group-hover:scale-105" />
                </div>

                <h3 className="font-display text-2xl text-ink transition-colors group-hover:text-brand">{t(`items.${key}.name`)}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted">{t(`items.${key}.desc`)}</p>

                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink">
                  {t("details")}
                  <Arrow className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                </span>

                {/* Red line that runs along the bottom on hover */}
                <span className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-brand transition-transform duration-500 ease-(--ease-smooth) group-hover:scale-x-100 rtl:origin-right" />
              </Link>
            </FadeIn>
          ))}
        </ul>
      </div>
    </section>
  );
}
