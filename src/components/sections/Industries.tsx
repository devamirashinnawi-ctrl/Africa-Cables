import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import FadeIn from "@/components/ui/FadeIn";
import SectionHeading from "@/components/ui/SectionHeading";

const ITEMS = [
  { key: "energy", src: "/images/hero/infrastructure.webp", pos: "object-[50%_45%]" },
  { key: "construction", src: "/images/hero/residential.webp", pos: "object-center" },
  { key: "industry", src: "/images/hero/power-unit.webp", pos: "object-[40%_50%]" },
] as const;

export default async function Industries() {
  const t = await getTranslations("Industries");

  return (
    <section id="industries" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />
          <FadeIn delay={0.2} className="shrink-0">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 border-b border-ink/20 pb-1 text-[15px] font-medium text-ink transition-colors hover:border-brand hover:text-brand"
            >
              {t("explore")}
              <svg viewBox="0 0 16 16" fill="none" aria-hidden className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1">
                <path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </FadeIn>
        </div>

        <ul className="mt-14 grid gap-5 md:grid-cols-3 lg:mt-16 lg:gap-6">
          {ITEMS.map((item, i) => (
            <FadeIn as="li" key={item.key} delay={i * 0.12}>
              <Link
                href="/projects"
                className="group relative block aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-ink md:aspect-[3/4]"
              >
                <Image
                  src={item.src}
                  alt={t(`items.${item.key}.name`)}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className={`object-cover ${item.pos} transition-transform duration-[1400ms] ease-(--ease-smooth) group-hover:scale-110`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/5 transition-colors duration-500 group-hover:from-[#2a0606]/90" />

                <span className="absolute top-6 start-6 font-[family-name:var(--font-inter)] text-xs tracking-[0.25em] text-white/70 tabular-nums">
                  0{i + 1}
                </span>
                <span className="absolute top-5 end-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white backdrop-blur-sm transition-all duration-500 group-hover:border-brand group-hover:bg-brand">
                  <svg viewBox="0 0 16 16" fill="none" aria-hidden className="h-4 w-4 -rotate-45 transition-transform duration-500 group-hover:rotate-0 rtl:rotate-[-135deg] rtl:group-hover:-rotate-180">
                    <path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>

                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <h3 className="font-display text-2xl text-white sm:text-[1.7rem]">{t(`items.${item.key}.name`)}</h3>
                  <div className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-(--ease-smooth) lg:grid-rows-[0fr] lg:group-hover:grid-rows-[1fr]">
                    <p className="overflow-hidden text-sm leading-relaxed text-white/75">
                      <span className="block pt-3">{t(`items.${item.key}.desc`)}</span>
                    </p>
                  </div>
                  <span className="mt-5 block h-px w-12 bg-brand transition-all duration-500 group-hover:w-24" />
                </div>
              </Link>
            </FadeIn>
          ))}
        </ul>
      </div>
    </section>
  );
}
