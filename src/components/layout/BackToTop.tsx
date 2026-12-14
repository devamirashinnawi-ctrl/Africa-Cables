"use client";

export default function BackToTop({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="group inline-flex items-center gap-3 text-sm text-white/60 transition-colors hover:text-white"
    >
      {label}
      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-colors duration-300 group-hover:border-brand group-hover:bg-brand">
        <svg viewBox="0 0 16 16" fill="none" aria-hidden className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5">
          <path d="M8 14V2M3 7l5-5 5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </button>
  );
}
