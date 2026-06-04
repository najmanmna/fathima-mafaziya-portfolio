"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import contentData from "@/data/content.json";

const themeImages = [
  "/researchtheme1.jpg",
  "/researchtheme2.jpg",
  "/researchtheme3.png",
];

/* ── Per-section scroll reveal hook ──────────────────────────────────────
   Each theme section gets its own ref so children can stagger on enter.
────────────────────────────────────────────────────────────────────────── */
function useReveal() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const items = el.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!items.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            items.forEach((item) => {
              (item as HTMLElement).style.animationPlayState = "running";
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}

function ThemeVisual({ index }: { index: number }) {
  return (
    <div className="relative z-20 overflow-hidden rounded-xs shadow-[0_24px_64px_-16px_rgba(0,0,0,0.1)] group/img">
      <Image
        src={themeImages[index]}
        alt={`Research theme ${index + 1}`}
        width={0}
        height={0}
        sizes="(max-width: 768px) 100vw, 50vw"
        className="w-full h-auto transition-transform duration-[1.4s] ease-out group-hover/img:scale-105"
      />
    </div>
  );
}

/* ── Main page ─────────────────────────────────────────────────────────── */
export default function ResearchPage() {
  const { research } = contentData;
  const headerRef = useRef<HTMLElement>(null);

  /* Header reveal */
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const items = el.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            items.forEach((item) => { item.style.animationPlayState = "running"; });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="w-full px-6 md:px-16 lg:px-24 2xl:px-40 py-24 md:py-32 overflow-hidden">

      {/* ── EDITORIAL HEADER ─────────────────────────────────────────── */}
      <header
        ref={headerRef}
        className="mb-32 lg:mb-48 flex flex-col md:flex-row justify-between items-start md:items-end gap-12"
      >
        <div className="space-y-6">
          <div
            data-reveal
            className="flex items-center gap-5"
            style={{ animation: "revealUp 0.7s ease both", animationPlayState: "paused" }}
          >
            <span className="h-[1px] w-12 bg-sage/50" />
            <span className="text-[10px] font-bold tracking-[0.42em] text-sage uppercase">
              Academic Focus
            </span>
          </div>
          <h1
            data-reveal
            className="text-6xl md:text-7xl lg:text-[90px] font-lora text-ocean leading-[1.04] tracking-tight"
            style={{ animation: "revealUp 0.75s ease both 0.1s", animationPlayState: "paused" }}
          >
            Research <br className="hidden md:block" />
            <span className="text-sage font-light">Themes.</span>
          </h1>
        </div>

        <p
          data-reveal
          className="text-lg md:text-xl text-charcoal/55 font-light leading-relaxed max-w-lg border-l-2 border-sage/30 pl-8 pb-2"
          style={{ animation: "revealUp 0.75s ease both 0.2s", animationPlayState: "paused" }}
        >
          Exploring the intersections of ecology, governance, and society to
          build resilient coastal futures.
        </p>
      </header>

      {/* ── THEME SECTIONS: Z-pattern ─────────────────────────────────── */}
      <div className="space-y-40 lg:space-y-64">
        {research.themes.map((theme, index) => {
          const isEven = index % 2 === 0;
          // Each section has its own IntersectionObserver via the hook
          // eslint-disable-next-line react-hooks/rules-of-hooks
          const sectionRef = useReveal();

          return (
            <section
              key={theme.id}
              id={theme.id}
              ref={sectionRef}
              className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center group scroll-mt-32"
            >

              {/* ── VISUAL BLOCK ───────────────────────────────────── */}
              <div
                data-reveal
                className={`lg:col-span-6 relative w-full ${isEven ? "lg:order-1" : "lg:order-2"}`}
                style={{
                  animation: `${isEven ? "revealLeft" : "revealRight"} 0.85s ease both 0.05s`,
                  animationPlayState: "paused",
                }}
              >
                {/* Massive watermark number */}
                <div
                  aria-hidden="true"
                  className={`absolute top-1/2 -translate-y-1/2 ${
                    isEven ? "-left-8 lg:-left-16" : "-right-8 lg:-right-16"
                  } text-[180px] lg:text-[260px] font-lora font-bold text-charcoal/[0.025] leading-none select-none pointer-events-none transition-transform duration-1000 group-hover:scale-105`}
                >
                  0{index + 1}
                </div>

                {/* Image placeholder */}
                <ThemeVisual index={index} />

                {/* Offset frame — correct hover using translate */}
                <div
                  className={`absolute ${
                    isEven
                      ? "-bottom-6 -left-6 lg:-bottom-9 lg:-left-9"
                      : "-top-6 -right-6 lg:-top-9 lg:-right-9"
                  } w-full h-full border border-sage/30 rounded-[2px] z-10 pointer-events-none transition-transform duration-700 group-hover:translate-x-2 group-hover:translate-y-2`}
                />
              </div>

              {/* ── CONTENT BLOCK ──────────────────────────────────── */}
              <div
                data-reveal
                className={`lg:col-span-6 space-y-10 relative z-30 ${isEven ? "lg:order-2" : "lg:order-1"}`}
                style={{
                  animation: `${isEven ? "revealRight" : "revealLeft"} 0.85s ease both 0.18s`,
                  animationPlayState: "paused",
                }}
              >
                {/* Pillar label + index */}
                <div className="flex items-center gap-4">
                  <span className="text-[10px] font-bold tracking-[0.44em] text-sage/60 uppercase">
                    Pillar 0{index + 1}
                  </span>
                  <span className="h-[1px] flex-1 max-w-[48px] bg-sage/30" />
                </div>

                {/* Title + subtitle */}
                <div className="space-y-3">
                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-lora text-ocean leading-[1.08] tracking-tight group-hover:text-sage transition-colors duration-700">
                    {theme.title}
                  </h2>
                  {theme.subtitle && (
                    <p className="text-xl text-charcoal/45 italic font-lora">
                      {theme.subtitle}
                    </p>
                  )}
                </div>

                {/* Description */}
                <p className="text-charcoal/65 leading-relaxed text-[17px] font-light max-w-xl">
                  {"decriptionBold" in theme && theme.decriptionBold && (
                    <strong className="font-semibold text-charcoal/80">
                      {theme.decriptionBold}{" "}
                    </strong>
                  )}
                  {theme.description}
                </p>

                {/* Key Focus Areas */}
                <div className="pt-6 border-t border-charcoal/8">
                  <h4 className="text-[9px] font-bold uppercase tracking-[0.38em] text-charcoal/35 mb-6">
                    Key Focus Areas
                  </h4>
                  <ul className="space-y-3">
                    {theme.keyPoints.map((point, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-4 group/item"
                      >
                        {/* Animated left-accent bar */}
                        <span className="mt-[7px] shrink-0 w-[3px] h-3 bg-sage/30 group-hover/item:bg-sage group-hover/item:h-5 transition-all duration-300 rounded-full" />
                        <span className="text-charcoal/60 text-[15px] leading-relaxed font-light group-hover/item:text-charcoal transition-colors duration-300">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </section>
          );
        })}
      </div>

      {/* ── SUPERVISION BANNER ───────────────────────────────────────── */}
      <SupervisionBanner />

      {/* ── Keyframes ─────────────────────────────────────────────────── */}
      <style>{`
        @keyframes revealUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes revealLeft {
          from { opacity: 0; transform: translateX(-32px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes revealRight {
          from { opacity: 0; transform: translateX(32px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes revealFade {
          from { opacity: 0; transform: scale(0.97); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes tickUp {
          from { transform: translateY(100%); opacity: 0; }
          to   { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

const engagementRegions = [
  { label: "EU Horizon Europe", sub: "European Institutions" },
  { label: "South Asia", sub: "Regional Engagement" },
];

const pills = ["Coastal Governance", "Climate Adaptation", "Transdisciplinary"];

function SupervisionBanner() {
  const bannerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = bannerRef.current;
    if (!el) return;
    const items = el.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            items.forEach((item) => {
              item.style.animationPlayState = "running";
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={bannerRef}
      className="mt-40 lg:mt-64 relative bg-ocean text-white overflow-hidden rounded-[3px] group"
    >
      {/* Architectural grid texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Radial glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 90% at -5% 60%, rgba(101,139,117,0.14) 0%, transparent 65%), radial-gradient(ellipse 40% 40% at 105% 20%, rgba(101,139,117,0.07) 0%, transparent 60%)",
        }}
      />

      {/* Big background letter */}
      <div
        aria-hidden="true"
        className="absolute -bottom-20 -right-2 font-lora font-semibold text-white/2.5 leading-none pointer-events-none select-none transition-transform duration-[3s] group-hover:scale-110 group-hover:-translate-y-6"
        style={{ fontSize: "clamp(200px, 28vw, 340px)" }}
      >
        S
      </div>

      <div className="relative z-10 p-10 md:p-16 lg:p-20 grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-16 items-start">

        {/* ── Left column ── */}
        <div className="space-y-0">

          {/* Eyebrow */}
          <div
            data-reveal
            className="flex items-center gap-3"
            style={{ animation: "revealUp 0.6s ease both", animationPlayState: "paused" }}
          >
            <span className="block h-px w-8 bg-sage" />
            <span className="text-[10px] font-medium tracking-[0.42em] text-sage uppercase">
              Academic Leadership
            </span>
          </div>

          {/* Heading */}
          <h2
            data-reveal
            className="font-lora text-[clamp(2.4rem,5vw,3.6rem)] leading-[1.05] tracking-tight mt-4 mb-3"
            style={{ animation: "revealUp 0.65s ease both 0.1s", animationPlayState: "paused" }}
          >
            <span className="text-white/50">From </span>
            <span className="text-white">Research</span>
            <br />
            <em className="font-light not-italic text-sage">to Impact.</em>
          </h2>

          {/* Subtitle */}
          <p
            data-reveal
            className="text-[11px] font-medium tracking-[0.22em] uppercase text-white/40 mb-6"
            style={{ animation: "revealUp 0.65s ease both 0.15s", animationPlayState: "paused" }}
          >
            Bridging Science, Communities, and Coastal Governance Through Collaborative Action
          </p>

          {/* Body */}
          <p
            data-reveal
            className="text-[clamp(0.875rem,1.4vw,1rem)] leading-[1.78] text-white/65 font-light max-w-[52ch]"
            style={{ animation: "revealUp 0.65s ease both 0.2s", animationPlayState: "paused" }}
          >
            My work aims to bridge the gap between scientific research, community knowledge, and environmental governance through collaborative and participatory approaches. I am particularly interested in strengthening dialogue and knowledge exchange between Global North and Global South contexts by connecting diverse knowledge systems, experiences, and environmental realities.
          </p>

          <p
            data-reveal
            className="text-[clamp(0.875rem,1.4vw,1rem)] leading-[1.78] text-white/65 font-light max-w-[52ch] mt-5"
            style={{ animation: "revealUp 0.65s ease both 0.25s", animationPlayState: "paused" }}
          >
            Beyond academic research, I engage with local communities, policymakers, NGOs, and interdisciplinary research networks to co-develop more inclusive and context-sensitive approaches to coastal governance, sustainability, and climate adaptation. This includes stakeholder engagement, knowledge co-production, capacity building, policy dialogue, and transdisciplinary collaboration across local and international settings.
          </p>

        </div>

        {/* ── Right column ── */}
        <div
          data-reveal
          className="flex flex-col gap-4"
          style={{ animation: "revealFade 0.75s ease both 0.35s", animationPlayState: "paused" }}
        >
          <p className="text-[9px] font-medium tracking-[0.38em] text-white/22 uppercase mb-1">
            Engagement Regions
          </p>

          {engagementRegions.map((region) => (
            <div
              key={region.label}
              className="border border-white/15 bg-white/4 hover:bg-sage/9 hover:border-sage/35 hover:translate-x-1 transition-all duration-400 px-[1.1rem] py-[0.9rem] rounded-xs cursor-default"
            >
              <span className="block text-[11px] font-medium tracking-[0.2em] uppercase text-white/88 leading-snug">
                {region.label}
              </span>
              <span className="block text-[10px] tracking-[0.15em] text-white/35 mt-0.5">
                {region.sub}
              </span>
            </div>
          ))}

          {/* Thematic pills */}
          <div className="flex flex-wrap gap-2 mt-1">
            {pills.map((pill) => (
              <span
                key={pill}
                className="text-[10px] font-medium tracking-[0.18em] uppercase text-sage border border-sage/30 bg-sage/6 px-3 py-1.5 rounded-full"
              >
                {pill}
              </span>
            ))}
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-white/8 mt-3" />

          {/* Stats */}
          <div className="flex items-center gap-6 pt-1">
            <div className="flex flex-col gap-0.5">
              <span className="font-lora text-[3rem] font-semibold text-sage leading-none">
                10+
              </span>
              <span className="text-[9px] font-medium tracking-[0.36em] text-white/35 uppercase mt-1">
                Countries
              </span>
            </div>
            <span className="w-px h-14 bg-white/15 shrink-0" />
            <div className="flex flex-col gap-0.5">
              <span className="font-lora text-[3rem] font-semibold text-white/25 leading-none">
                2
              </span>
              <span className="text-[9px] font-medium tracking-[0.36em] text-white/35 uppercase mt-1">
                Projects
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}