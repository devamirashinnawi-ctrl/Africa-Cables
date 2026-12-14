import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import FadeIn from "@/components/ui/FadeIn";
import SectionHeading from "@/components/ui/SectionHeading";
import Counter from "@/components/ui/Counter";
import CableSection from "@/components/ui/CableSection";

const STATS = ["years", "projects", "countries", "products"] as const;
const LABELS = [
  { key: "sheath", top: "6%", side: "62%" },
  { key: "screen", top: "26%", side: "80%" },
  { key: "insulation", top: "58%", side: "78%" },
  { key: "conductor", top: "80%", side: "60%" },
] as const;

export default async function About() {
  const t = await getTranslations("About");
  const locale = await getLocale();
  const points = t.raw("points") as string[];

  return (
    <section id="about" className="relative overflow-hidden bg-white py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Copy */}
        <div className="lg:col-span-6">
          <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />
          <FadeIn delay={0.2}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{t("p1")}</p>
            <p className="mt-4 max-w-xl leading-relaxed text-muted">{t("p2")}</p>
          </FadeIn>
          <ul className="mt-8 space-y-3">
            {points.map((point, i) => (
              <FadeIn as="li" key={point} delay={0.25 + i * 0.08} className="flex items-center gap-3 text-ink">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                  <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5" aria-hidden>
                    <path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                {point}
              </FadeIn>
            ))}
          </ul>
          <FadeIn delay={0.5}>
            <Link
              href="/about"
              className="group mt-10 inline-flex items-center gap-2 border-b border-ink/20 pb-1 text-[15px] font-medium text-ink transition-colors hover:border-brand hover:text-brand"
            >
              {t("cta")}
              <svg viewBox="0 0 16 16" fill="none" aria-hidden className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1">
                <path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </FadeIn>
        </div>

        {/* Technical cross-section with callouts */}
        <FadeIn delay={0.15} className="relative lg:col-span-6">
          <div className="group relative mx-auto aspect-square w-full max-w-[520px]">
            <div className="absolute inset-[6%] rounded-full bg-[radial-gradient(circle_at_50%_45%,#f6eaea,#ffffff_70%)]" />
            <div className="absolute inset-[14%] rounded-full shadow-[0_40px_80px_-30px_rgba(140,28,28,0.45)]" />
            <CableSection kind="mv" className="absolute inset-[14%] h-[72%] w-[72%]" />
            {LABELS.map((l) => (
              <div
                key={l.key}
                style={{ top: l.top, insetInlineStart: l.side }}
                className="absolute hidden items-center gap-2 sm:flex"
              >
                <span className="h-2 w-2 rounded-full bg-brand ring-4 ring-brand/15" />
                <span className="whitespace-nowrap rounded-full border border-line bg-white/90 px-3 py-1 text-xs font-medium text-ink shadow-sm backdrop-blur">
                  {t(`layers.${l.key}`)}
                </span>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>

      {/* Stats */}
      <div className="mx-auto mt-20 max-w-7xl px-6 lg:mt-28 lg:px-8">
        <dl className="grid grid-cols-2 border-t border-line lg:grid-cols-4">
          {STATS.map((key, i) => (
            <FadeIn
              key={key}
              delay={i * 0.08}
              className={`py-8 lg:py-10 ${i % 2 ? "ps-6 lg:ps-8" : "pe-6 lg:pe-8"} ${i > 0 ? "lg:border-s lg:border-line lg:ps-8" : ""} ${i === 1 || i === 3 ? "border-s border-line" : ""} ${i > 1 ? "border-t border-line lg:border-t-0" : ""}`}
            >
              <dt className="sr-only">{t(`stats.${key}.label`)}</dt>
              <dd className="font-display text-4xl text-ink sm:text-5xl lg:text-6xl">
                <Counter value={Number(t(`stats.${key}.value`))} suffix={t(`stats.${key}.suffix`)} locale={locale} />
              </dd>
              <dd className="mt-2 text-sm text-muted">{t(`stats.${key}.label`)}</dd>
            </FadeIn>
          ))}
        </dl>
      </div>
    </section>
  );
}
