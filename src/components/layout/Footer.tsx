import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import FadeIn from "@/components/ui/FadeIn";
import BackToTop from "./BackToTop";

const COMPANY = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/projects", key: "projects" },
  { href: "/contact", key: "contact" },
] as const;

const PRODUCTS = ["lv", "mv", "armoured", "control", "building", "overhead"] as const;

// Placeholder profile links — replace with the company's real accounts
const SOCIAL = [
  {
    name: "LinkedIn",
    href: "#",
    icon: <path d="M6.5 9.5v8M6.5 6.5v.01M10.5 17.5v-4.5a2.5 2.5 0 0 1 5 0v4.5M10.5 9.5v8" />,
  },
  {
    name: "Facebook",
    href: "#",
    icon: <path d="M14 8h2V5h-2a3 3 0 0 0-3 3v2H9v3h2v6h3v-6h2l.5-3H14V8.5a.5.5 0 0 1 .5-.5Z" />,
  },
  {
    name: "Instagram",
    href: "#",
    icon: (
      <>
        <rect x="4.5" y="4.5" width="15" height="15" rx="4.5" />
        <circle cx="12" cy="12" r="3.5" />
        <path d="M16.5 7.5v.01" />
      </>
    ),
  },
  {
    name: "YouTube",
    href: "#",
    icon: (
      <>
        <rect x="3.5" y="6.5" width="17" height="11" rx="3.5" />
        <path d="m10.5 9.8 4 2.2-4 2.2Z" />
      </>
    ),
  },
];

const linkCls =
  "group inline-flex items-center gap-2 text-[15px] text-white/60 transition-colors duration-300 hover:text-white";
const Dot = () => (
  <span className="h-px w-0 bg-brand transition-all duration-300 group-hover:w-3" aria-hidden />
);

export default async function Footer() {
  const t = await getTranslations("Footer");
  const nav = await getTranslations("Nav");
  const products = await getTranslations("Products");
  const brand = await getTranslations("Brand");

  return (
    <footer className="relative isolate overflow-hidden bg-[#0b0b0c] text-[#f5f1ea]">
      {/* Top edge: a thin red "cable" line with a soft glow */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand to-transparent" />
      <div aria-hidden className="absolute -top-48 start-1/2 -z-10 h-96 w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(140,28,28,0.28),transparent)] blur-2xl rtl:translate-x-1/2" />

      <div className="mx-auto max-w-7xl px-6 pt-20 lg:px-8 lg:pt-24">
        <div className="grid grid-cols-2 gap-x-6 gap-y-14 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <FadeIn className="col-span-2 lg:col-span-4">
            <Link href="/" aria-label={brand("name")} className="inline-block">
              <Image src="/brand/logo-light.png" alt={brand("name")} width={900} height={190} className="h-10 w-auto" />
            </Link>
            <p className="mt-6 max-w-sm leading-relaxed text-white/60">{t("tagline")}</p>

            <p className="mt-10 text-xs font-medium tracking-[0.2em] text-white/40 uppercase rtl:tracking-normal">{t("follow")}</p>
            <ul className="mt-4 flex gap-3">
              {SOCIAL.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    aria-label={s.name}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-white"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px]" aria-hidden>
                      {s.icon}
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </FadeIn>

          {/* Company */}
          <FadeIn delay={0.08} className="col-span-1 lg:col-span-2">
            <h2 className="font-display text-lg text-white">{t("company")}</h2>
            <ul className="mt-6 space-y-3.5">
              {COMPANY.map((item) => (
                <li key={item.key}>
                  <Link href={item.href} className={linkCls}>
                    <Dot />
                    {nav(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </FadeIn>

          {/* Products */}
          <FadeIn delay={0.16} className="col-span-1 lg:col-span-3">
            <h2 className="font-display text-lg text-white">{t("products")}</h2>
            <ul className="mt-6 space-y-3.5">
              {PRODUCTS.map((key) => (
                <li key={key}>
                  <Link href="/products" className={linkCls}>
                    <Dot />
                    {products(`items.${key}.name`)}
                  </Link>
                </li>
              ))}
            </ul>
          </FadeIn>

          {/* Contact */}
          <FadeIn delay={0.24} className="col-span-2 lg:col-span-3">
            <h2 className="font-display text-lg text-white">{t("contact")}</h2>
            <dl className="mt-6 space-y-5">
              <div>
                <dt className="text-xs tracking-[0.15em] text-white/40 uppercase rtl:tracking-normal">{t("emailLabel")}</dt>
                <dd className="mt-1">
                  <a href={`mailto:${brand("email")}`} dir="ltr" className="text-[15px] text-white transition-colors hover:text-[#e08a50]">
                    {brand("email")}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs tracking-[0.15em] text-white/40 uppercase rtl:tracking-normal">{t("phoneLabel")}</dt>
                <dd className="mt-1">
                  <a href={`tel:${t("phone").replace(/\s/g, "")}`} dir="ltr" className="text-[15px] text-white transition-colors hover:text-[#e08a50]">
                    {t("phone")}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs tracking-[0.15em] text-white/40 uppercase rtl:tracking-normal">{t("addressLabel")}</dt>
                <dd className="mt-1 text-[15px] text-white/75">{t("address")}</dd>
              </div>
              <div>
                <dt className="text-xs tracking-[0.15em] text-white/40 uppercase rtl:tracking-normal">{t("hoursLabel")}</dt>
                <dd className="mt-1 text-[15px] text-white/75">{t("hours")}</dd>
              </div>
            </dl>
          </FadeIn>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col-reverse items-start justify-between gap-6 border-t border-white/10 py-8 lg:mt-20 text-sm text-white/45 md:flex-row md:items-center">
          <p>
            © <span dir="ltr">2026</span> {brand("name")} — ACC. {t("rights")}
          </p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href="/" className="transition-colors hover:text-white">
              {t("privacy")}
            </Link>
            <Link href="/" className="transition-colors hover:text-white">
              {t("terms")}
            </Link>
            <BackToTop label={t("backToTop")} />
          </div>
        </div>
      </div>
    </footer>
  );
}
