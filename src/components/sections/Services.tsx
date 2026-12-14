import { getTranslations } from "next-intl/server";
import FadeIn from "@/components/ui/FadeIn";
import SectionHeading from "@/components/ui/SectionHeading";

const ICONS: Record<string, React.ReactNode> = {
  // Compass / design
  custom: (
    <path d="M12 3v3m0 0a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm-2.2 5.6L5 21m9.2-12.4L19 21M7.5 16h9" />
  ),
  // Gauge / testing
  testing: (
    <path d="M4 15a8 8 0 1 1 16 0M12 15l4-5M7 15h.01M17 15h.01M12 8v.01M4 19h16" />
  ),
  // Headset / support
  support: (
    <path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14a2 2 0 0 0 2 2h1v-5H6a2 2 0 0 0-2 2Zm16 0a2 2 0 0 1-2 2h-1v-5h1a2 2 0 0 1 2 2Zm-3 2v1a3 3 0 0 1-3 3h-2" />
  ),
  // Truck / delivery
  delivery: (
    <path d="M3 6h11v10H3zM14 10h4l3 3v3h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm10 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
  ),
};

const ITEMS = ["custom", "testing", "support", "delivery"] as const;

export default async function Services() {
  const t = await getTranslations("Services");

  return (
    <section id="services" className="bg-[#f6f3ef] py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
          </div>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-7 lg:gap-6">
          {ITEMS.map((key, i) => (
            <FadeIn
              as="li"
              key={key}
              delay={(i % 2) * 0.1}
              className={`group relative overflow-hidden rounded-[1.75rem] border border-black/[0.06] bg-white p-8 transition-[transform,box-shadow] duration-500 ease-(--ease-smooth) hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(17,17,17,0.3)] ${
                i % 2 ? "sm:translate-y-10 sm:hover:translate-y-9" : ""
              }`}
            >
              {/* Copper glow that blooms on hover */}
              <div className="pointer-events-none absolute -top-24 -end-24 h-56 w-56 rounded-full bg-[radial-gradient(closest-side,rgba(224,138,80,0.25),transparent)] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
              <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft text-brand transition-colors duration-500 group-hover:bg-brand group-hover:text-white">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7" aria-hidden>
                  {ICONS[key]}
                </svg>
              </span>
              <h3 className="relative mt-8 font-display text-2xl text-ink">{t(`items.${key}.title`)}</h3>
              <p className="relative mt-3 leading-relaxed text-muted">{t(`items.${key}.desc`)}</p>
            </FadeIn>
          ))}
        </ul>
      </div>
    </section>
  );
}
