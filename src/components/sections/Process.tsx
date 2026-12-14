import { getTranslations } from "next-intl/server";
import SectionHeading from "@/components/ui/SectionHeading";
import ProcessTimeline from "./ProcessTimeline";

const STEPS = ["drawing", "stranding", "insulation", "screening", "sheathing", "testing"] as const;

export default async function Process() {
  const t = await getTranslations("Process");
  const steps = STEPS.map((key) => ({ key, title: t(`steps.${key}.title`), desc: t(`steps.${key}.desc`) }));

  return (
    <section id="process" className="relative isolate overflow-hidden bg-[#0b0b0c] py-24 lg:py-32">
      {/* ACC-red ambient light, echoing the hero */}
      <div className="absolute -top-40 end-[-10%] -z-10 h-[520px] w-[620px] rounded-full bg-[radial-gradient(closest-side,rgba(140,28,28,0.35),transparent)] blur-2xl" />
      <div className="absolute inset-0 -z-10 opacity-[0.05] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading tone="dark" eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
        <ProcessTimeline steps={steps} />
      </div>
    </section>
  );
}
