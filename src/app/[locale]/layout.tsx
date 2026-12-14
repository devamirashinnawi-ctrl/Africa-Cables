import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import localFont from "next/font/local";
import { routing } from "@/i18n/routing";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "../globals.css";

// Fonts are self-hosted (src/fonts) — no request to Google at build or run time.
const inter = localFont({
  src: "../../fonts/Inter-Variable.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const playfair = localFont({
  src: "../../fonts/PlayfairDisplay-Variable.woff2",
  variable: "--font-playfair",
  weight: "400 900",
  display: "swap",
});

const plexArabic = localFont({
  src: [
    { path: "../../fonts/IBMPlexSansArabic-400.woff2", weight: "400" },
    { path: "../../fonts/IBMPlexSansArabic-500.woff2", weight: "500" },
    { path: "../../fonts/IBMPlexSansArabic-600.woff2", weight: "600" },
    { path: "../../fonts/IBMPlexSansArabic-700.woff2", weight: "700" },
  ],
  variable: "--font-plex-arabic",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Brand" });

  return {
    title: { default: t("name"), template: `%s | ${t("name")}` },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const isArabic = locale === "ar";

  return (
    <html
      lang={locale}
      dir={isArabic ? "rtl" : "ltr"}
      className={`${inter.variable} ${playfair.variable} ${plexArabic.variable}`}
      style={
        {
          "--font-body": isArabic
            ? "var(--font-plex-arabic)"
            : "var(--font-inter)",
          "--font-heading": isArabic
            ? "var(--font-plex-arabic)"
            : "var(--font-playfair)",
        } as React.CSSProperties
      }
    >
      <body className="flex min-h-screen flex-col">
        <NextIntlClientProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
