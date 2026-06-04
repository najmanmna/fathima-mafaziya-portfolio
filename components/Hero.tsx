"use client";

import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <>
      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes lineDraw {
          from { transform: scaleX(0); transform-origin: left; }
          to   { transform: scaleX(1); transform-origin: left; }
        }
        @keyframes floatCard {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-6px); }
        }
        @keyframes pingSlowSage {
          0%, 100% { transform: scale(1);   opacity: 0.75; }
          60%       { transform: scale(2.8); opacity: 0;    }
        }

        .ha-1 { animation: fadeSlideUp 1s cubic-bezier(0.16,1,0.3,1) 0.05s both; }
        .ha-2 { animation: fadeSlideUp 1s cubic-bezier(0.16,1,0.3,1) 0.20s both; }
        .ha-3 { animation: fadeSlideUp 1s cubic-bezier(0.16,1,0.3,1) 0.38s both; }
        .ha-4 { animation: fadeSlideUp 1s cubic-bezier(0.16,1,0.3,1) 0.55s both; }
        .ha-5 { animation: fadeSlideUp 1s cubic-bezier(0.16,1,0.3,1) 0.70s both; }
        .ha-img { animation: fadeIn 1.4s ease 0.6s both; }
        .ha-card { animation: floatCard 7s ease-in-out 1.8s infinite; }

        .line-draw { animation: lineDraw 0.8s cubic-bezier(0.16,1,0.3,1) 0.15s both; }
        .ping-sage { animation: pingSlowSage 2.5s ease-out infinite; }


        /* Grain overlay via SVG filter */
        .grain-bg::after {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E");
          opacity: 0.035;
          pointer-events: none;
          mix-blend-mode: overlay;
        }

        /* Portrait hover — colour bleed */
        .portrait-wrap img {
          transition: filter 2.2s ease, transform 1.2s cubic-bezier(0.16,1,0.3,1);
          filter: grayscale(100%);
          transform: scale(1.06);
        }
        .portrait-wrap:hover img {
          filter: grayscale(0%) saturate(0.85);
          transform: scale(1.01);
        }

        /* CTA arrow extend */
        .cta-arrow::after {
          content: '';
          position: absolute;
          right: 0;
          top: 50%;
          transform: translateY(-50%);
          width: 2.5rem;
          height: 1px;
          background: currentColor;
          transition: width 0.7s cubic-bezier(0.16,1,0.3,1);
        }
        .cta-arrow:hover::after { width: 5.5rem; }

        /* Outline box parallax hint on parent hover */
        .portrait-scene:hover .arch-outline {
          transform: translate(-4px, -6px);
        }
        .arch-outline {
          transition: transform 1.2s cubic-bezier(0.16,1,0.3,1);
        }
      `}</style>

      <section className="grain-bg relative min-h-[90vh] lg:min-h-screen flex items-center bg-paper overflow-hidden py-24 lg:py-0">

        {/* ── Decorative top bar ── */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-sage/25 to-transparent" />

        {/* ── Corner coordinates ── */}
        <span className="absolute top-7 left-8 text-[9px] font-mono tracking-[0.25em] text-charcoal/20 select-none">
          6.9271°N / 79.8612°E
        </span>
        <span className="absolute top-7 right-8 text-[9px] font-mono tracking-[0.25em] text-charcoal/20 select-none hidden md:block">
          52.3792°N / 5.8197°E
        </span>

        {/* ── Vertical rule ── */}
        <div className="absolute left-1/2 top-0 bottom-0 w-[0.5px] bg-gradient-to-b from-transparent via-sage/10 to-transparent hidden lg:block" />

        {/* ── FLUID WRAPPER ── */}
        <div className="w-full px-6 md:px-8 lg:px-10 xl:px-14 2xl:px-20 relative z-10">

          <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-10">

            {/* ── LEFT COLUMN ── */}
            <div className="w-full lg:w-[55%] 2xl:w-[58%] space-y-9 relative z-30">

              {/* Eyebrow */}
              <div className="ha-1 flex items-center gap-5">
                <span
                  className="line-draw h-[1px] w-14 bg-sage/70 inline-block"
                  aria-hidden="true"
                />
                <span className="text-sage text-[9px] md:text-[10px] font-bold tracking-[0.45em] uppercase">
                  Transdisciplinary Coastal Systems Scientist
                </span>
              </div>

              {/* Heading */}
              <div className="ha-2">
                <h1 className="font-lora text-[clamp(2.8rem,6.5vw,5.8rem)] leading-[0.93] text-ocean text-balance">
                  Bridging science,{" "}
                  <span className="text-sage font-light">society</span>
                  {" & "}
                  <br className="hidden lg:block" />
                  coastal{" "}
                  <span className="relative inline-block">
                    governance
                    {/* Underline accent */}
                    <span
                      className="absolute -bottom-2 left-0 h-[2px] w-full bg-gradient-to-r from-sage/60 to-transparent"
                      aria-hidden="true"
                    />
                  </span>
                  .
                </h1>
              </div>

              {/* Bio paragraph */}
              <div className="ha-3 max-w-lg 2xl:max-w-2xl">
                <p className="text-base md:text-lg text-charcoal/55 font-light leading-[1.8] border-l border-sage/35 pl-6">
                  Integrating ecological science, governance, and community knowledge for sustainable coastal transformation

                </p>
              </div>

              {/* Research tags */}
              <div className="ha-4 flex flex-wrap gap-2">
                {[
                  "Social–Ecological Systems",
                  "Coastal Governance & Policy",
                  "Flood Risk & Resilience",
                  "Mangrove Ecosystems",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="text-[9px] font-bold tracking-[0.3em] uppercase text-sage/80 border border-sage/20 px-3 py-1.5 rounded-[2px]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* CTAs */}
              <div className="ha-5 flex flex-wrap items-center gap-10 pt-2">
                <Link
                  href="/research"
                  className="cta-arrow group relative inline-flex items-center text-[9px] font-bold tracking-[0.35em] uppercase pr-16 py-2 text-ocean"
                  aria-label="Explore Research Themes"
                >
                  Explore Research
                </Link>

                <a
                  href="/cv.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Download Curriculum Vitae PDF"
                  className="group text-[9px] font-bold tracking-[0.35em] uppercase text-charcoal/35 hover:text-ocean transition-colors duration-400 flex items-center gap-3"
                >
                  <span className="border-b border-charcoal/15 group-hover:border-ocean pb-0.5 transition-colors duration-400">
                    Curriculum Vitae
                  </span>
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill="none"
                    className="opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-400"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 8L8 2M8 2H3M8 2V7"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>

            </div>

            {/* ── RIGHT COLUMN — Portrait ── */}
            <div className="ha-img w-full lg:w-[45%] 2xl:w-[42%] flex justify-center relative z-10">
              <div className="portrait-scene relative w-full max-w-[340px] md:max-w-[400px] lg:max-w-[460px]">

                {/* Portrait */}
                <div className="portrait-wrap aspect-[4/5] relative z-20 overflow-hidden bg-sage/10 rounded-[1px] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.22)]">
                  <Image
                    src="/profile.jpeg"
                    alt="Portrait of Fathima Mafaziya Nijamdeen"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 460px"
                    className="object-cover"
                    priority
                  />
                  {/* Subtle vignette */}
                  <div
                    className="absolute inset-0 pointer-events-none z-10"
                    style={{
                      background:
                        "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.18) 100%)",
                    }}
                  />
                </div>

                {/* Architectural outline — offset box */}
                <div className="arch-outline absolute -top-6 -right-6 lg:-top-9 lg:-right-9 w-full h-full border-[0.5px] border-sage/25 z-10 hidden md:block rounded-[1px]" />

                {/* Bottom-left info card — static on mobile, absolute on lg+ */}
                <div
                  className="ha-card mt-6 lg:mt-0 lg:absolute lg:bottom-14 lg:-left-20 z-40 rounded-[2px] overflow-hidden w-full lg:w-auto"
                  style={{
                    background: "rgba(26, 58, 80, 0.82)",
                    backdropFilter: "blur(20px) saturate(1.4)",
                    WebkitBackdropFilter: "blur(20px) saturate(1.4)",
                    border: "0.5px solid rgba(255,255,255,0.1)",
                    boxShadow: "0 24px 48px -8px rgba(0,0,0,0.35)",
                    maxWidth: "clamp(200px, 100%, 268px)",
                  }}
                >
                  {/* Card top accent line */}
                  <div
                    className="h-[2px] w-full"
                    style={{
                      background:
                        "linear-gradient(to right, rgba(112,152,130,0.9), transparent)",
                    }}
                  />

                  <div className="p-5 flex flex-col gap-4">

                    {/* Affiliation */}
                    <div>
                      <p className="text-[7px] font-bold tracking-[0.45em] uppercase mb-1.5"
                        style={{ color: "rgba(112,152,130,0.85)" }}>
                        Affiliation
                      </p>
                      <p className="text-[13px] font-medium leading-snug"
                        style={{ color: "rgba(248,244,235,0.95)" }}>
                        The Open University
                        <br />
                        of the Netherlands
                      </p>
                    </div>

                    {/* Divider */}
                    <div
                      className="h-[0.5px] w-full"
                      style={{
                        background:
                          "linear-gradient(to right, rgba(255,255,255,0.12), transparent)",
                      }}
                    />

                    {/* Focus areas */}
                    <div>
                      <p className="text-[7px] font-bold tracking-[0.45em] uppercase mb-2"
                        style={{ color: "rgba(112,152,130,0.85)" }}>
                        Focus
                      </p>
                      <p className="text-[11px] leading-relaxed"
                        style={{ color: "rgba(248,244,235,0.6)" }}>
                        Coastal & Marine Social–Ecological Systems · Governance · Climate & Flood Resilience.
                        <br />
                        Mangroves Nature-Based Solutions
                      </p>
                    </div>

                    {/* Divider */}
                    <div
                      className="h-[0.5px] w-full"
                      style={{
                        background:
                          "linear-gradient(to right, rgba(255,255,255,0.12), transparent)",
                      }}
                    />

                    {/* Live location */}
                    <div className="flex items-center gap-3">
                      <span className="relative flex h-1.5 w-1.5 shrink-0">
                        <span
                          className="ping-sage absolute inline-flex h-full w-full rounded-full"
                          style={{ background: "rgb(112,152,130)" }}
                        />
                        <span
                          className="relative inline-flex rounded-full h-1.5 w-1.5"
                          style={{ background: "rgb(112,152,130)" }}
                        />
                      </span>
                      <p
                        className="text-[8px] font-medium tracking-[0.3em] uppercase"
                        style={{ color: "rgba(248,244,235,0.55)" }}
                      >
                        Based in the Netherlands · Working across tropical coastal systems and communities
                      </p>
                    </div>

                  </div>
                </div>

                {/* Top-right small label */}
                <div
                  className="absolute -top-3 right-0 z-30 hidden lg:flex items-center gap-2"
                  aria-hidden="true"
                >
                  <span
                    className="text-[8px] font-bold tracking-[0.4em] uppercase"
                    style={{ color: "rgba(90,120,105,0.45)" }}
                  >
                    Researcher
                  </span>
                  <span
                    className="h-[0.5px] w-8"
                    style={{ background: "rgba(90,120,105,0.3)" }}
                  />
                </div>

              </div>
            </div>

          </div>
        </div>

        {/* ── Bottom rule ── */}
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-sage/20 to-transparent" />

      </section>
    </>
  );
}