"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import contentData from "../data/content.json";

export default function FocusGrid() {
  const sectionRef = useRef<HTMLElement>(null);

  /* ── Scroll-triggered reveal ─────────────────────────────────────────
     Each [data-reveal] element starts paused, then plays once it enters
     the viewport. Unobserved after triggering so it fires only once.
  ────────────────────────────────────────────────────────────────────── */
  useEffect(() => {
    const items = sectionRef.current?.querySelectorAll<HTMLElement>("[data-reveal]");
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

  const totalCards = contentData.focusAreas.length;

  return (
    <section
      ref={sectionRef}
      className="w-full px-6 md:px-16 lg:px-24 2xl:px-40 py-24 lg:py-40 bg-white relative overflow-hidden"
    >

      {/* ── EDITORIAL HEADER ───────────────────────────────────────────── */}
      <div
        data-reveal
        className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 lg:mb-32 gap-10"
        style={{ animation: "revealUp 0.75s ease both", animationPlayState: "paused" }}
      >
        {/* Left: heading with decorative eyebrow */}
        <div className="relative">
          <div className="flex items-center gap-3 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-sage" />
            <span className="h-[1px] w-10 bg-sage/40" />
            <span className="text-[10px] font-bold tracking-[0.4em] text-sage/70 uppercase">
              Areas of Study
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl lg:text-7xl text-ocean font-lora leading-[1.04] tracking-tight max-w-xl">
            Research <br className="hidden md:block" />
            <span className="text-sage font-light">Focus.</span>
          </h2>
        </div>

        {/* Right: standfirst copy */}
        <p className="text-lg md:text-xl text-charcoal/50 max-w-md font-light leading-relaxed border-l border-sage/30 pl-6 md:pl-10 pb-1">
          Addressing complex coastal challenges through social–ecological systems
          research at the interface of science, policy, and communities.
        </p>
      </div>

      {/* ── FOCUS AREA GRID ────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 border-t border-charcoal/10">
        {contentData.focusAreas.map((area, index) => (
          <Link
            key={area.id}
            href={area.link}
            data-reveal
            className={[
              "group relative overflow-hidden bg-white hover:bg-paper",
              "p-10 md:p-14 lg:p-16",
              "transition-colors duration-700 ease-out",
              /* Right dividers — only between cards, not after the last */
              index < totalCards - 1 ? "lg:border-r border-charcoal/10" : "",
              /* Bottom dividers on mobile; removed on lg */
              index < totalCards - 1
                ? "border-b lg:border-b-0 border-charcoal/10"
                : "",
            ]
              .filter(Boolean)
              .join(" ")}
            style={{
              animation: `revealUp 0.75s ease both ${0.1 + index * 0.13}s`,
              animationPlayState: "paused",
            }}
          >
            {/* ── Left accent bar — grows on hover ── */}
            <span className="absolute left-0 top-0 w-[2px] h-0 bg-sage group-hover:h-full transition-all duration-700 ease-in-out z-20 pointer-events-none" />

            {/* ── Diagonal gradient wash on hover ── */}
            <span className="absolute inset-0 bg-gradient-to-br from-sage/[0.05] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

            {/* ── Watermark number — anchored bottom-right, clipped by overflow-hidden ── */}
            <span
              aria-hidden="true"
              className="absolute -bottom-4 -right-2 text-[140px] lg:text-[160px] font-lora leading-none text-charcoal/[0.035] group-hover:text-sage/[0.07] group-hover:-translate-y-4 group-hover:-translate-x-2 transition-all duration-1000 select-none pointer-events-none"
            >
              0{index + 1}
            </span>

            {/* ── Card content ── */}
            <div className="relative z-10 flex flex-col min-h-[340px] lg:min-h-[360px]">

              {/* Theme label row */}
              <div className="flex items-center gap-3 mb-14">
                <span className="w-1 h-1 rounded-full bg-sage/40 group-hover:bg-sage transition-colors duration-500" />
                <span className="text-[10px] font-bold uppercase tracking-[0.44em] text-sage/55 group-hover:text-sage/80 transition-colors duration-500">
                  Theme 0{index + 1}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-lora text-3xl lg:text-[1.9rem] xl:text-4xl leading-[1.15] mb-6 text-charcoal group-hover:text-ocean transition-colors duration-500">
                {area.title}
              </h3>

              {/* Description */}
              <p className="text-charcoal/55 text-[15px] leading-relaxed font-light max-w-[300px] flex-grow mb-14">
                {area.description}
              </p>

              {/* CTA */}
              <div className="flex items-center gap-5 mt-auto">
                <span className="text-ocean font-bold text-[10px] uppercase tracking-[0.34em]">
                  Explore Theme
                </span>

                {/* Animated line + arrow */}
                <span className="relative flex items-center h-5">
                  <span className="block h-[1px] w-6 bg-ocean/30 group-hover:w-14 transition-all duration-700 ease-in-out" />
                  <svg
                    aria-hidden="true"
                    className="absolute -right-1.5 text-ocean opacity-0 group-hover:opacity-100 translate-x-0 group-hover:translate-x-1 transition-all duration-500 delay-150"
                    width="6"
                    height="10"
                    viewBox="0 0 6 10"
                    fill="none"
                  >
                    <path
                      d="M1 1l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>

            </div>
          </Link>
        ))}
      </div>

      {/* Full-width closing rule */}
      <div className="border-b border-charcoal/10" />

      {/* ── Keyframes ─────────────────────────────────────────────────── */}
      <style>{`
        @keyframes revealUp {
          from { opacity: 0; transform: translateY(30px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

    </section>
  );
}