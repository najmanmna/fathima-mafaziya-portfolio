"use client";

import { useEffect, useRef } from "react";
import contentData from "@/data/content.json";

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

/* ── Abstract theme visual placeholder ──────────────────────────────────
   Each theme gets a distinct geometric pattern so the grid feels curated,
   not repeated. Swap these out 1-for-1 when real photography arrives.
────────────────────────────────────────────────────────────────────────── */
function ThemeVisual({ index }: { index: number }) {
  const patterns = [
    /* 0 — Mangrove roots: concentric arcs */
    <svg key="0" className="absolute inset-0 w-full h-full opacity-[0.12]" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
      {[40, 80, 120, 160, 200, 240].map((r, i) => (
        <ellipse key={i} cx="200" cy="340" rx={r * 2} ry={r} fill="none" stroke="rgba(101,139,117,0.8)" strokeWidth="0.8" />
      ))}
      {[0, 40, 80, 120, 160, 200, 240, 280, 320, 360].map((a, i) => (
        <line key={i} x1="200" y1="340" x2={200 + 280 * Math.cos((a * Math.PI) / 180)} y2={340 + 280 * Math.sin((a * Math.PI) / 180)} stroke="rgba(101,139,117,0.3)" strokeWidth="0.5" />
      ))}
    </svg>,

    /* 1 — Governance nodes: network graph */
    <svg key="1" className="absolute inset-0 w-full h-full opacity-[0.14]" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
      {[[200,150],[80,60],[320,60],[60,220],[340,220],[200,30],[130,200],[270,200]].map(([x,y], i, arr) =>
        arr.slice(i+1).map(([x2,y2], j) => (
          <line key={`${i}-${j}`} x1={x} y1={y} x2={x2} y2={y2} stroke="rgba(30,58,95,0.4)" strokeWidth="0.7" />
        ))
      )}
      {[[200,150],[80,60],[320,60],[60,220],[340,220],[200,30],[130,200],[270,200]].map(([x,y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 0 ? 8 : 4} fill={i === 0 ? "rgba(101,139,117,0.6)" : "rgba(30,58,95,0.4)"} />
      ))}
    </svg>,

    /* 2 — Flood governance: contour lines */
    <svg key="2" className="absolute inset-0 w-full h-full opacity-[0.12]" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
      {[20,50,80,110,140,170,200].map((offset, i) => (
        <path key={i} d={`M0,${150+offset*0.6} Q100,${130+offset*0.4} 200,${150+offset*0.6} T400,${150+offset*0.6}`} fill="none" stroke="rgba(30,58,95,0.5)" strokeWidth="0.8" />
      ))}
      {[20,50,80,110,140,170,200].map((offset, i) => (
        <path key={i} d={`M0,${150-offset*0.6} Q100,${170-offset*0.4} 200,${150-offset*0.6} T400,${150-offset*0.6}`} fill="none" stroke="rgba(30,58,95,0.3)" strokeWidth="0.6" />
      ))}
    </svg>,
  ];

  return (
    <div className="aspect-[4/3] relative z-20 bg-paper border border-charcoal/8 shadow-[0_24px_64px_-16px_rgba(0,0,0,0.07)] rounded-[2px] overflow-hidden">
      {/* Grid underlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(44,51,56,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(44,51,56,0.5) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      {/* Theme pattern */}
      {patterns[index % patterns.length]}

      {/* Corner crosshairs */}
      {[["top-4 left-4", "top-4 left-4"], ["top-4 right-4", "top-4 right-4"]].map((_, i) => (
        <div key={i} className={`absolute ${i === 0 ? "top-4 left-4" : "top-4 right-4"} z-20 opacity-30`}>
          <div className={`w-4 h-[1px] bg-sage ${i === 1 ? "ml-auto" : ""}`} />
          <div className="w-[1px] h-4 bg-sage ml-[7.5px] -mt-[0.5px]" />
        </div>
      ))}

      {/* Label */}
      <div className="absolute bottom-5 left-5 z-20">
        <span className="text-[8px] font-bold tracking-[0.4em] text-charcoal/30 uppercase">
          Theme 0{index + 1} Visual
        </span>
      </div>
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

/* ── Supervision Banner — extracted for clarity ──────────────────────── */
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

  const universities = ["ULB", "VUB", "University of Ruhuna", "Ghent University"];

  return (
    <section
      ref={bannerRef}
      className="mt-40 lg:mt-64 relative bg-ocean text-white overflow-hidden rounded-[2px] group"
    >
      {/* Architectural grid texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Radial glow center-left */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 w-[600px] h-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 80% at 10% 50%, rgba(101,139,117,0.12) 0%, transparent 70%)",
        }}
      />

      {/* Big background letter */}
      <div
        aria-hidden="true"
        className="absolute -bottom-16 -right-6 text-[260px] font-lora font-bold text-white/[0.03] leading-none pointer-events-none select-none transition-transform duration-[3s] group-hover:scale-110 group-hover:-translate-y-4"
      >
        M
      </div>

      <div className="relative z-10 p-12 md:p-20 lg:p-24 grid grid-cols-1 lg:grid-cols-12 gap-16 xl:gap-24 items-center">

        {/* Left: text + stat */}
        <div className="lg:col-span-7 space-y-8">
          <div
            data-reveal
            className="flex items-center gap-4"
            style={{ animation: "revealUp 0.7s ease both", animationPlayState: "paused" }}
          >
            <span className="h-[1px] w-8 bg-sage" />
            <span className="text-[10px] font-bold tracking-[0.42em] text-sage uppercase">
              Academic Leadership
            </span>
          </div>

          <h2
            data-reveal
            className="text-4xl md:text-5xl lg:text-6xl font-lora tracking-tight leading-[1.06]"
            style={{ animation: "revealUp 0.75s ease both 0.1s", animationPlayState: "paused" }}
          >
            Mentorship &amp; <br />
            <span className="font-light text-sage">Supervision.</span>
          </h2>

          <p
            data-reveal
            className="text-lg md:text-xl text-white/65 leading-relaxed font-light max-w-2xl"
            style={{ animation: "revealUp 0.75s ease both 0.2s", animationPlayState: "paused" }}
          >
            Research is a collaborative journey. I have had the privilege of
            mentoring and co-supervising over 10 Master's and Bachelor's
            students from Belgium, Rwanda, and Sri Lanka on diverse topics
            ranging from human-elephant conflict to microplastic accumulation.
          </p>

          {/* Stat row */}
          <div
            data-reveal
            className="flex items-center gap-10 pt-4"
            style={{ animation: "revealUp 0.75s ease both 0.3s", animationPlayState: "paused" }}
          >
            <div className="overflow-hidden">
              <div style={{ animation: "tickUp 0.8s ease both 0.5s", animationPlayState: "inherit" }}>
                <span className="block text-[56px] font-lora font-bold text-sage/80 leading-none">
                  10+
                </span>
                <span className="text-[9px] font-bold tracking-[0.38em] text-white/35 uppercase mt-1 block">
                  Students Mentored
                </span>
              </div>
            </div>
            <span className="w-[1px] h-16 bg-white/10" />
            <div className="overflow-hidden">
              <div style={{ animation: "tickUp 0.8s ease both 0.65s", animationPlayState: "inherit" }}>
                <span className="block text-[56px] font-lora font-bold text-white/30 leading-none">
                  3
                </span>
                <span className="text-[9px] font-bold tracking-[0.38em] text-white/35 uppercase mt-1 block">
                  Countries
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: university badges */}
        <div
          data-reveal
          className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end content-start"
          style={{ animation: "revealFade 0.85s ease both 0.35s", animationPlayState: "paused" }}
        >
          <p className="w-full text-[9px] font-bold tracking-[0.4em] text-white/25 uppercase mb-2 lg:text-right">
            Partner Institutions
          </p>
          {universities.map((uni) => (
            <span
              key={uni}
              className="inline-flex items-center px-5 py-3 border border-white/15 bg-white/5 hover:bg-white hover:text-ocean hover:border-white transition-all duration-500 text-[11px] font-bold tracking-[0.12em] uppercase backdrop-blur-sm cursor-default rounded-[2px]"
            >
              {uni}
            </span>
          ))}
        </div>

      </div>
    </section>
  );
}