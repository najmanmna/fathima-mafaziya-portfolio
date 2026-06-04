"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import contentData from "../data/content.json";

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
            BlueGreen <br />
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
                2024-2027
              </p>
            </div>
            <span className="w-[1px] h-8 bg-charcoal/10" />
            <div>
              <p className="text-[9px] font-bold tracking-[0.4em] text-charcoal/30 uppercase mb-1">
                Framework
              </p>
              <p className="text-[11px] font-medium text-charcoal/60 tracking-wide">
                Evolutionary Governance Theory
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

        {/* ── RIGHT COLUMN: BlueGreen Image ────────────────────────────── */}
        <div
          data-reveal
          className="lg:col-span-6 relative flex justify-end"
          style={{ animation: "revealFade 1s ease both 0.2s", animationPlayState: "paused" }}
        >
          <div className="group relative w-full max-w-[480px] xl:max-w-[580px]">

            {/* Image frame */}
            <div className="relative w-full overflow-hidden rounded-xs shadow-[0_32px_80px_-20px_rgba(0,0,0,0.12)] z-10">
              <Image
                src="/BlueGreen.jpg"
                alt="BlueGreen Governance project"
                width={0}
                height={0}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px"
                className="w-full h-auto transition-transform duration-[1.4s] ease-out group-hover:scale-105"
              />
            </div>

          </div>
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