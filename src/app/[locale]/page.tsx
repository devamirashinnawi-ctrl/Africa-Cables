import { setRequestLocale } from "next-intl/server";
import Hero from "@/components/hero/Hero";
import About from "@/components/sections/About";
import Products from "@/components/sections/Products";
import Process from "@/components/sections/Process";
import Industries from "@/components/sections/Industries";
import Services from "@/components/sections/Services";
import CtaBand from "@/components/sections/CtaBand";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <About />
      <Products />
      <Process />
      <Industries />
      <Services />
      <CtaBand />
      {/* Footer comes next */}
    </>
  );
}
