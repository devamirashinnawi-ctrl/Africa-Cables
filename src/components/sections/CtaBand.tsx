import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import FadeIn from "@/components/ui/FadeIn";

export default async function CtaBand() {
  const t = await getTranslations("Cta");
  const brand = await getTranslations("Brand");

  return (
    <section className="bg-[#f6f3ef] pb-24 lg:pb-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn>
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#a52222] via-brand to-[#4a0b0b] px-8 py-16 text-white sm:px-14 lg:px-20 lg:py-20">
            {/* Concentric "cable section" rings as a quiet motif */}
            <svg aria-hidden viewBox="0 0 400 400" className="cta-spin absolute -end-24 top-1/2 -z-10 h-[520px] w-[520px] -translate-y-1/2 opacity-[0.16]">
              {[190, 160, 132, 104, 70].map((r, i) => (
                <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="white" strokeWidth={i === 2 ? 14 : 1.2} strokeDasharray={i === 1 ? "2 8" : undefined} />
              ))}
              {Array.from({ length: 19 }).map((_, i) => {
                const ringN = i === 0 ? 0 : i <= 6 ? 1 : 2;
                const idx = i === 0 ? 0 : i <= 6 ? i - 1 : i - 7;
                const count = ringN === 1 ? 6 : 12;
                const a = (idx / count) * Math.PI * 2;
                return <circle key={i} cx={200 + Math.cos(a) * ringN * 20} cy={200 + Math.sin(a) * ringN * 20} r="9.5" fill="white" />;
              })}
            </svg>
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_0%,rgba(255,255,255,0.18),transparent_55%)]" />

            <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <h2 className="font-display text-4xl leading-tight sm:text-5xl rtl:leading-[1.35]">{t("title")}</h2>
                <p className="mt-4 text-lg text-white/80">{t("subtitle")}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 rounded-full bg-white py-3.5 ps-7 pe-4 text-[15px] font-medium text-brand transition-colors hover:bg-[#f5f1ea]"
                >
                  {t("primary")}
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-white transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                    <svg viewBox="0 0 16 16" fill="none" aria-hidden className="h-3.5 w-3.5 rtl:-scale-x-100">
                      <path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </Link>
                <a
                  href={`mailto:${brand("email")}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/35 px-7 py-3.5 text-[15px] font-medium transition-colors hover:border-white hover:bg-white/10"
                >
                  {t("secondary")}
                  <span dir="ltr" className="hidden text-white/70 sm:inline">· {brand("email")}</span>
                </a>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
