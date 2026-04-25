import Link from "next/link";
import contentData from "../data/content.json";

export default function FeaturedHighlight() {
  const { featuredHighlight } = contentData;

  return (
    // Fluid Edge-to-Edge Wrapper matching the Hero and FocusGrid
    <section className="w-full px-6 md:px-16 lg:px-24 2xl:px-40 py-24 md:py-40 bg-paper overflow-hidden">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
        
        {/* Left Column: The Narrative (Spans 6 columns) */}
        <div className="lg:col-span-6 space-y-12 relative z-20">
          
          <div className="space-y-8">
            <div className="flex items-center gap-6 animate-fade-in">
              <span className="h-[1px] w-12 bg-sage/50"></span>
              <h4 className="text-[10px] md:text-xs font-bold tracking-[0.4em] text-sage uppercase">
                {featuredHighlight.tag}
              </h4>
            </div>

            {/* Massive Editorial Heading */}
            <h2 className="text-5xl md:text-6xl lg:text-7xl xl:text-[80px] font-lora text-ocean leading-[1.05] tracking-tight">
              Bluegreen <br />
              <span className="italic text-sage font-light">Governance.</span>
            </h2>
          </div>
          
          <p className="text-xl md:text-2xl text-charcoal/60 font-light leading-relaxed border-l-2 border-sage/30 pl-8 max-w-xl">
            {featuredHighlight.description}
          </p>
          
          <div className="pt-8">
            {/* Premium Ghost Button Interaction */}
            <Link 
              href={featuredHighlight.linkUrl} 
              className="group relative inline-flex items-center justify-center px-10 py-5 border border-ocean/30 text-ocean text-[10px] font-bold tracking-[0.3em] uppercase overflow-hidden transition-all duration-700 hover:border-ocean hover:shadow-[0_10px_30px_rgba(30,58,95,0.1)] rounded-sm bg-white hover:bg-ocean hover:text-white"
            >
              <span className="relative z-10 flex items-center gap-4">
                {featuredHighlight.linkText}
                <span className="w-6 h-[1px] bg-ocean group-hover:bg-white transition-colors duration-700"></span>
              </span>
            </Link>
          </div>
        </div>

        {/* Right Column: Architectural Blueprint Visual (Spans 6 columns) */}
        <div className="lg:col-span-6 relative flex justify-end w-full group">
          
          {/* Main Visual Frame */}
          <div className="relative w-full max-w-[500px] xl:max-w-[600px] aspect-square bg-white shadow-[0_40px_100px_-20px_rgba(0,0,0,0.06)] border border-charcoal/5 overflow-hidden flex items-center justify-center rounded-sm">
            
            {/* Massive Animated Watermark */}
            <div className="absolute -bottom-12 -right-12 text-[200px] xl:text-[280px] font-lora font-bold text-ocean/[0.03] leading-none group-hover:scale-105 group-hover:-translate-y-4 group-hover:-translate-x-4 transition-all duration-[2s] ease-out select-none">
              WP4
            </div>

            {/* CSS Architectural Grid Pattern */}
            <div className="absolute inset-0 z-0 opacity-10" 
                 style={{ backgroundImage: 'linear-gradient(rgba(44, 51, 56, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(44, 51, 56, 0.5) 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
            </div>

            {/* Geometric Centerpiece */}
            <div className="relative z-10 flex items-center justify-center">
              <div className="w-64 h-64 border-[0.5px] border-sage/30 rounded-full flex items-center justify-center relative animate-[spin_60s_linear_infinite]">
                <div className="w-48 h-48 border-[0.5px] border-dashed border-ocean/30 rounded-full absolute"></div>
                <div className="w-1 h-1 bg-sage rounded-full absolute top-0 -translate-y-1/2"></div>
                <div className="w-1 h-1 bg-ocean rounded-full absolute bottom-0 translate-y-1/2"></div>
              </div>
              
              {/* Inner Static Label */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-[9px] font-bold tracking-[0.4em] text-ocean/50 uppercase mb-1">Horizon Europe</span>
                <span className="text-[8px] font-medium tracking-widest text-charcoal/40 uppercase">Methodology Map</span>
              </div>
            </div>

          </div>

          {/* Floating Offset Frame */}
          <div className="absolute -top-8 -right-8 w-full max-w-[500px] xl:max-w-[600px] aspect-square border-[0.5px] border-sage/30 -z-10 transition-transform duration-1000 group-hover:-top-12 group-hover:-right-12"></div>

        </div>

      </div>
    </section>
  );
}