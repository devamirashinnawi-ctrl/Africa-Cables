import FadeIn from "./FadeIn";

type Props = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  tone?: "light" | "dark";
  align?: "start" | "center";
  className?: string;
};

/** Eyebrow + serif title + optional lead, matching the hero typography. */
export default function SectionHeading({ eyebrow, title, subtitle, tone = "light", align = "start", className = "" }: Props) {
  const dark = tone === "dark";
  const centered = align === "center";
  return (
    <div className={`${centered ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      <FadeIn>
        <p
          className={`flex items-center gap-3 text-[13px] font-medium tracking-[0.18em] uppercase rtl:tracking-normal ${
            centered ? "justify-center" : ""
          } ${dark ? "text-[#f5f1ea]/60" : "text-brand"}`}
        >
          <span className="h-px w-10 bg-brand" />
          {eyebrow}
        </p>
      </FadeIn>
      <FadeIn delay={0.08}>
        <h2
          className={`mt-5 font-display text-[2.1rem] leading-[1.12] sm:text-5xl rtl:leading-[1.35] ${
            dark ? "text-[#f5f1ea]" : "text-ink"
          }`}
        >
          {title}
        </h2>
      </FadeIn>
      {subtitle && (
        <FadeIn delay={0.16}>
          <p className={`mt-5 text-base leading-relaxed sm:text-lg ${dark ? "text-[#f5f1ea]/65" : "text-muted"}`}>{subtitle}</p>
        </FadeIn>
      )}
    </div>
  );
}
