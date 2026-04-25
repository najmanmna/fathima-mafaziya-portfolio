"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import contentData from "../data/content.json";

/* ── Floating annotation chip ─────────────────────────────────────────── */
function Chip({
  label,
  sub,
  className = "",
}: {
  label: string;
  sub: string;
  className?: string;
}) {
  return (
    <div
      className={`absolute z-30 bg-white/90 backdrop-blur-sm border border-charcoal/8 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.12)] px-4 py-3 rounded-[2px] ${className}`}
    >
      <p className="text-[9px] font-bold tracking-[0.38em] text-ocean/70 uppercase mb-0.5">
        {label}
      </p>
      <p className="text-[11px] font-medium text-charcoal/60 tracking-wide">
        {sub}
      </p>
    </div>
  );
}

export default function FeaturedHighlight() {
  const { featuredHighlight } = contentData;
  const sectionRef = useRef<HTMLElement>(null);

  /* ── Scroll-triggered reveal ──────────────────────────────────────────
     Consistent with FocusGrid: elements start paused, play on enter.
  ──────────────────────────────────────────────────────────────────────── */
  useEffect(() => {
    const items =
      sectionRef.current?.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!items?.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).style.animationPlayState = "running";
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full px-6 md:px-16 lg:px-24 2xl:px-40 py-24 md:py-40 bg-paper overflow-hidden relative"
    >
      {/* Subtle top rule */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-sage/25 to-transparent" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 xl:gap-28 items-center">

        {/* ── LEFT COLUMN: Narrative ─────────────────────────────────────── */}
        <div className="lg:col-span-6 space-y-10 relative z-20">

          {/* Eyebrow */}
          <div
            data-reveal
            className="flex items-center gap-5"
            style={{ animation: "revealUp 0.7s ease both", animationPlayState: "paused" }}
          >
            <span className="h-[1px] w-12 bg-sage/50" />
            <h4 className="text-[10px] font-bold tracking-[0.42em] text-sage uppercase">
              {featuredHighlight.tag}
            </h4>
          </div>

          {/* Headline */}
          <h2
            data-reveal
            className="text-5xl md:text-6xl lg:text-7xl xl:text-[80px] font-lora text-ocean leading-[1.04] tracking-tight"
            style={{ animation: "revealUp 0.75s ease both 0.1s", animationPlayState: "paused" }}
          >
            Bluegreen <br />
            <span className="text-sage font-light">Governance.</span>
          </h2>

          {/* Body copy */}
          <p
            data-reveal
            className="text-xl md:text-2xl text-charcoal/55 font-light leading-relaxed border-l-2 border-sage/30 pl-8 max-w-xl"
            style={{ animation: "revealUp 0.75s ease both 0.22s", animationPlayState: "paused" }}
          >
            {featuredHighlight.description}
          </p>

          {/* Metadata row — adds academic rigour without clutter */}
          <div
            data-reveal
            className="flex items-center gap-8 pt-2"
            style={{ animation: "revealUp 0.75s ease both 0.32s", animationPlayState: "paused" }}
          >
            <div>
              <p className="text-[9px] font-bold tracking-[0.4em] text-charcoal/30 uppercase mb-1">
                Programme
              </p>
              <p className="text-[11px] font-medium text-charcoal/60 tracking-wide">
                Horizon Europe
              </p>
            </div>
            <span className="w-[1px] h-8 bg-charcoal/10" />
            <div>
              <p className="text-[9px] font-bold tracking-[0.4em] text-charcoal/30 uppercase mb-1">
                Duration
              </p>
              <p className="text-[11px] font-medium text-charcoal/60 tracking-wide">
                2019 – 2024
              </p>
            </div>
            <span className="w-[1px] h-8 bg-charcoal/10" />
            <div>
              <p className="text-[9px] font-bold tracking-[0.4em] text-charcoal/30 uppercase mb-1">
                Framework
              </p>
              <p className="text-[11px] font-medium text-charcoal/60 tracking-wide">
                SES / WP4
              </p>
            </div>
          </div>

          {/* CTA Button */}
          <div
            data-reveal
            className="pt-4"
            style={{ animation: "revealUp 0.75s ease both 0.42s", animationPlayState: "paused" }}
          >
            {/*
              Fixed hover: background fill slides in from the left using a
              pseudo-element technique via a nested <span> — avoids the
              abrupt fill-switch of the original.
            */}
            <Link
              href={featuredHighlight.linkUrl}
              className="group relative inline-flex items-center justify-center px-10 py-5 border border-ocean/25 hover:border-ocean text-[10px] font-bold tracking-[0.34em] uppercase overflow-hidden rounded-[2px] transition-colors duration-500"
            >
              {/* Sliding fill */}
              <span className="absolute inset-0 bg-ocean translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-500 ease-in-out" />

              {/* Label */}
              <span className="relative z-10 flex items-center gap-4 text-ocean group-hover:text-white transition-colors duration-300">
                {featuredHighlight.linkText}
                <span className="flex items-center">
                  <span className="block h-[1px] w-5 bg-current" />
                  <svg
                    width="5" height="9" viewBox="0 0 5 9" fill="none"
                    className="ml-0.5 translate-x-0 group-hover:translate-x-1 transition-transform duration-400"
                  >
                    <path d="M1 1l3 3.5L1 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </span>
            </Link>
          </div>

        </div>

        {/* ── RIGHT COLUMN: Architectural Blueprint Visual ──────────────── */}
        <div
          data-reveal
          className="lg:col-span-6 relative flex justify-end"
          style={{ animation: "revealFade 1s ease both 0.2s", animationPlayState: "paused" }}
        >
          {/* Outer group for coordinated hover on frame + visual */}
          <div className="group relative w-full max-w-[480px] xl:max-w-[560px]">

            {/* ── Offset decorative border ──────────────────────────────
                FIX: was using group-hover:-top-12 / -right-12 which are
                not valid Tailwind utilities. Now uses CSS translate so
                the hover shift actually works.
            ─────────────────────────────────────────────────────────── */}
            <div className="absolute -top-7 -right-7 w-full aspect-square border border-sage/30 rounded-[2px] z-0 pointer-events-none transition-transform duration-[900ms] ease-out group-hover:-translate-x-3 group-hover:-translate-y-3" />

            {/* ── Main visual frame ──────────────────────────────────── */}
            <div className="relative w-full aspect-square bg-white shadow-[0_32px_80px_-20px_rgba(0,0,0,0.07)] border border-charcoal/6 overflow-hidden flex items-center justify-center rounded-[2px] z-10">

              {/* Watermark label */}
              <div
                aria-hidden="true"
                className="absolute -bottom-8 -right-6 text-[180px] xl:text-[240px] font-lora font-bold text-ocean/[0.04] leading-none select-none pointer-events-none group-hover:scale-105 group-hover:-translate-y-6 group-hover:-translate-x-4 transition-all duration-[2s] ease-out"
              >
                WP4
              </div>

              {/* Architectural grid pattern */}
              <div
                aria-hidden="true"
                className="absolute inset-0 z-0 opacity-[0.07]"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(44,51,56,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(44,51,56,0.6) 1px, transparent 1px)",
                  backgroundSize: "36px 36px",
                }}
              />

              {/* Radial glow — centres the eye */}
              <div
                aria-hidden="true"
                className="absolute inset-0 z-0 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(101,139,117,0.06) 0%, transparent 70%)",
                }}
              />

              {/* ── Geometric centerpiece ──────────────────────────── */}
              <div className="relative z-10 flex items-center justify-center">

                {/* Outer ring — slow orbit */}
                <div className="w-56 h-56 xl:w-64 xl:h-64 border border-sage/25 rounded-full animate-[spin_70s_linear_infinite] relative flex items-center justify-center">
                  {/* Orbit markers */}
                  <span className="w-1.5 h-1.5 rounded-full bg-sage absolute top-0 -translate-y-1/2" />
                  <span className="w-1.5 h-1.5 rounded-full bg-ocean absolute bottom-0 translate-y-1/2" />
                  <span className="w-1 h-1 rounded-full bg-charcoal/20 absolute left-0 -translate-x-1/2" />
                </div>

                {/* Middle dashed ring — counter-spin */}
                <div className="w-40 h-40 xl:w-48 xl:h-48 border border-dashed border-ocean/20 rounded-full absolute animate-[spin_45s_linear_infinite_reverse]" />

                {/* Inner solid ring */}
                <div className="w-24 h-24 xl:w-28 xl:h-28 border border-sage/20 rounded-full absolute" />

                {/* Centre dot pulse */}
                <div className="absolute flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full bg-sage" />
                  <span className="absolute w-2 h-2 rounded-full bg-sage animate-ping opacity-40" />
                </div>

                {/* Inner label — static over the spinning rings */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-[8px] font-bold tracking-[0.44em] text-ocean/45 uppercase mb-0.5 mt-20">
                    Horizon Europe
                  </span>
                  <span className="text-[7px] font-medium tracking-widest text-charcoal/35 uppercase">
                    Methodology Map
                  </span>
                </div>

              </div>
              {/* end centerpiece */}

              {/* ── Floating annotation chips ────────────────────────
                  These live inside the frame (overflow-hidden clips them
                  gracefully) and give the diagram a real research feel.
              ─────────────────────────────────────────────────────── */}

              {/* Top-left: stakeholder count */}
              <Chip
                label="Sample"
                sub="n = 47 stakeholders"
                className="top-6 left-6 animate-[floatA_6s_ease-in-out_infinite]"
              />

              {/* Bottom-right: output type */}
              <Chip
                label="Output"
                sub="Policy Brief + Dataset"
                className="bottom-6 right-6 animate-[floatB_7s_ease-in-out_infinite]"
              />

              {/* Top-right: a small crosshair marker */}
              <div className="absolute top-6 right-6 z-30 opacity-40">
                <div className="w-4 h-[1px] bg-ocean/50" />
                <div className="w-[1px] h-4 bg-ocean/50 -mt-[8px] ml-[7.5px]" />
              </div>

            </div>
            {/* end main visual frame */}

          </div>
          {/* end group wrapper */}
        </div>
        {/* end right column */}

      </div>

      {/* Subtle bottom rule */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-sage/20 to-transparent" />

      {/* ── Keyframes ──────────────────────────────────────────────────── */}
      <style>{`
        @keyframes revealUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes revealFade {
          from { opacity: 0; transform: translateY(16px) scale(0.98); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes floatA {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-6px); }
        }
        @keyframes floatB {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(5px); }
        }
      `}</style>

    </section>
  );
}