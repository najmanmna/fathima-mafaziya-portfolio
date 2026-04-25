import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center bg-paper overflow-hidden py-24 lg:py-0">
      
      {/* Background Architectural Mark - Scaled up for ultra-wide */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 opacity-[0.02] pointer-events-none select-none">
        <h2 className="text-[50vh] lg:text-[70vh] 2xl:text-[80vh] font-lora leading-none -ml-16">F</h2>
      </div>

      {/* FLUID WRAPPER */}
      <div className="w-full px-6 md:px-8 lg:px-10 xl:px-14 2xl:px-20 relative z-10">
        
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-10">
          
          {/* Left Column: Text Content */}
          <div className="w-full lg:w-[55%] 2xl:w-[60%] space-y-10 relative z-30">
            
            <div className="flex items-center gap-6 animate-fade-in">
              <span className="h-[1px] w-16 bg-sage/60"></span>
              <span className="text-sage text-[10px] md:text-xs font-bold tracking-[0.4em] uppercase">
                Postdoctoral Researcher
              </span>
            </div>

            {/* Added text-balance to prevent awkward line breaks */}
            <h1 className="text-5xl md:text-6xl lg:text-[clamp(3.5rem,6vw,96px)] leading-[0.95] text-ocean text-balance">
              Bridging science, <br />
              <span className="italic text-sage font-light">society</span>, and <br />
              coastal governance.
            </h1>
            
            <div className="max-w-xl 2xl:max-w-2xl pr-4 lg:pr-12">
              {/* Added text-pretty for better paragraph rendering */}
              <p className="text-lg md:text-xl text-charcoal/60 font-light leading-relaxed border-l-2 border-sage/30 pl-6 lg:pl-8 text-pretty">
                Transforming mangrove social-ecological systems and flood governance through an evolutionary, multi-stakeholder perspective.
              </p>
            </div>
            
            <div className="flex flex-wrap items-center gap-12 pt-4">
              <Link 
                href="/research"
                className="group relative inline-flex items-center text-[10px] font-bold tracking-[0.3em] uppercase py-2 pr-12 text-ocean"
                aria-label="Explore Research Themes"
              >
                Explore Research
                <span className="absolute right-0 w-10 h-[1px] bg-ocean group-hover:w-20 transition-all duration-700 ease-in-out"></span>
              </Link>
              
              <a 
                href="/cv.pdf" 
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download Curriculum Vitae PDF"
                className="text-[10px] font-bold tracking-[0.3em] uppercase text-charcoal/40 hover:text-ocean transition-colors border-b border-charcoal/10 hover:border-ocean pb-1"
              >
                Curriculum Vitae
              </a>
            </div>
          </div>

          {/* Right Column: Portrait */}
          <div className="w-full lg:w-[45%] 2xl:w-[40%] flex justify-center relative z-10">
            <div className="relative w-full max-w-[360px] md:max-w-[420px] lg:max-w-[480px]">
              
              {/* Image Container */}
              <div className="aspect-[4/5] relative z-20 rounded-sm overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.25)] bg-sage/10 group">
                <Image 
                  src="/profile.jpeg" 
                  alt="Portrait of Fathima Mafaziya Nijamdeen"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 480px"
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-[2s] ease-out scale-105 group-hover:scale-100"
                  priority
                />
              </div>
              
              {/* Architectural Outline */}
              <div className="absolute -top-6 -right-6 lg:-top-8 lg:-right-8 w-full h-full border-[0.5px] border-sage/30 z-10 hidden md:block transition-transform duration-1000 group-hover:-translate-y-2 group-hover:-translate-x-2"></div>
              
              {/* UPGRADED CARD: Reduced opacity to bg-ocean/80 for true glassmorphism effect */}
              <div className="absolute bottom-6 -left-6 lg:bottom-12 lg:-left-24 z-40 bg-ocean/80 backdrop-blur-xl p-6 shadow-2xl border border-white/10 w-[240px] md:w-[280px] rounded-sm group-hover:translate-x-2 transition-transform duration-1000 ease-out">
                <div className="flex flex-col gap-5">
                  
                  {/* Top: Affiliation */}
                  <div>
                    <p className="text-[8px] font-bold tracking-[0.4em] text-sage/90 uppercase mb-2">Affiliation</p>
                    <p className="text-sm text-paper font-medium leading-snug">The Open University<br />of the Netherlands</p>
                  </div>
                  
                  {/* Elegant Divider */}
                  <div className="h-[1px] w-full bg-gradient-to-r from-white/20 to-transparent"></div>
                  
                  {/* Bottom: Location with "Live" Radar Ping */}
                  <div className="flex items-center gap-4">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sage opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-sage"></span>
                    </span>
                    <p className="text-[9px] text-paper/80 font-medium tracking-widest uppercase">Heerlen / Sri Lanka</p>
                  </div>
                  
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}