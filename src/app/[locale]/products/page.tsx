import { getTranslations, setRequestLocale } from "next-intl/server";

export default async function Page({ params }: PageProps<"/[locale]/products">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Nav");
  const p = await getTranslations("Placeholder");

  return (
    <section className="mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-center px-6 pt-28">
      <h1 className="font-display text-5xl text-ink md:text-7xl">{t("products")}</h1>
      <p className="mt-4 text-muted">{p("soon")}</p>
      <div className="h-[150vh]" />
    </section>
  );
}
