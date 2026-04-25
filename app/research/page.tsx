import contentData from "@/data/content.json";

export default function ResearchPage() {
  const { research } = contentData;

  return (
    // Fluid Edge-to-Edge Wrapper
    <div className="w-full px-6 md:px-16 lg:px-24 2xl:px-40 py-24 md:py-32 animate-fade-in overflow-hidden">
      
      {/* Editorial Header */}
      <header className="mb-32 lg:mb-48 flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
        <div className="space-y-6">
          <div className="flex items-center gap-6">
            <span className="h-[1px] w-12 bg-sage/50"></span>
            <span className="text-[10px] md:text-xs font-bold tracking-[0.4em] text-sage uppercase">
              Academic Focus
            </span>
          </div>
          <h1 className="text-6xl md:text-7xl lg:text-[90px] font-lora text-ocean leading-[1.05] tracking-tight">
            Research <br className="hidden md:block" />
            <span className="italic text-sage font-light">Themes.</span>
          </h1>
        </div>
        
        <p className="text-lg md:text-xl text-charcoal/60 font-light leading-relaxed max-w-lg border-l-2 border-sage/30 pl-8 pb-2">
          Exploring the intersections of ecology, governance, and society to build resilient coastal futures.
        </p>
      </header>

      {/* Research Pillars: Z-Pattern 12-Column Grid */}
      <div className="space-y-40 lg:space-y-64">
        {research.themes.map((theme, index) => {
          const isEven = index % 2 === 0;
          
          return (
            <section 
              key={theme.id} 
              id={theme.id} 
              className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center group scroll-mt-32"
            >
              {/* Visual Block */}
              <div className={`lg:col-span-6 relative w-full ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                
                {/* Massive Background Watermark */}
                <div className={`absolute top-1/2 -translate-y-1/2 ${isEven ? '-left-12 lg:-left-24' : '-right-12 lg:-right-24'} text-[200px] lg:text-[300px] font-lora font-bold text-charcoal/[0.02] leading-none select-none pointer-events-none transition-transform duration-1000 group-hover:scale-105`}>
                  0{index + 1}
                </div>

                {/* Architectural Image Placeholder */}
                <div className="aspect-[4/3] relative z-20 bg-sage/5 border border-charcoal/10 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.05)] rounded-sm flex items-center justify-center overflow-hidden">
                  <div className="text-sage/40 text-[10px] font-bold tracking-[0.3em] uppercase rotate-45 select-none">
                    [Theme {index + 1} Visual]
                  </div>
                  {/* Subtle CSS Grid Overlay */}
                  <div className="absolute inset-0 z-0 opacity-20" 
                       style={{ backgroundImage: 'linear-gradient(rgba(122, 139, 118, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(122, 139, 118, 0.2) 1px, transparent 1px)', backgroundSize: '30px 30px' }}>
                  </div>
                </div>

                {/* Offset Decorative Frame */}
                <div className={`absolute ${isEven ? '-bottom-6 -left-6 lg:-bottom-10 lg:-left-10' : '-top-6 -right-6 lg:-top-10 lg:-right-10'} w-full h-full border-[0.5px] border-sage/40 z-10 transition-transform duration-700 group-hover:translate-x-2 group-hover:translate-y-2`}></div>
              </div>

              {/* Content Block */}
              <div className={`lg:col-span-6 space-y-10 relative z-30 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                
                <div className="space-y-4">
                  <span className="text-[10px] font-bold tracking-[0.4em] text-sage uppercase block">
                    Pillar 0{index + 1}
                  </span>
                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-lora text-ocean leading-[1.1] tracking-tight group-hover:text-sage transition-colors duration-700">
                    {theme.title}
                  </h2>
                  <p className="text-xl text-charcoal/50 italic font-lora">{theme.subtitle}</p>
                </div>

                <p className="text-charcoal/70 leading-relaxed text-lg font-light max-w-xl">
                  {theme.description}
                </p>

                {/* Upgraded Key Focus Areas */}
                <div className="pt-6 border-t border-charcoal/10">
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-charcoal/40 mb-6">Key Focus Areas</h4>
                  <ul className="space-y-4">
                    {theme.keyPoints.map((point, i) => (
                      <li key={i} className="flex items-start gap-4 text-charcoal/70 text-base leading-relaxed group/item">
                        <span className="mt-2 shrink-0 text-sage/50 group-hover/item:text-ocean transition-colors duration-300">
                          <svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor">
                            <rect width="8" height="8" />
                          </svg>
                        </span>
                        <span className="group-hover/item:text-charcoal transition-colors duration-300">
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

      {/* Premium Supervision Banner */}
      <section className="mt-40 lg:mt-64 relative bg-ocean text-white overflow-hidden rounded-sm group">
        
        {/* Background Texture */}
        <div className="absolute inset-0 z-0 opacity-10" 
             style={{ backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.2) 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
        </div>
        
        {/* Massive Background Lettering */}
        <div className="absolute -bottom-20 -right-10 text-[250px] font-lora font-bold text-white/[0.03] leading-none pointer-events-none select-none transition-transform duration-[3s] group-hover:scale-110">
          M
        </div>

        <div className="relative z-10 p-12 md:p-20 lg:p-24 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-7 space-y-8">
            <div className="flex items-center gap-4">
              <span className="h-[1px] w-8 bg-sage"></span>
              <span className="text-[10px] font-bold tracking-[0.4em] text-sage uppercase">Academic Leadership</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-lora tracking-tight">Mentorship & <br /><span className="italic font-light text-sage">Supervision.</span></h2>
            <p className="text-lg md:text-xl text-white/70 leading-relaxed font-light max-w-2xl">
              Research is a collaborative journey. I have had the privilege of mentoring and co-supervising over 10 Master's and Bachelor's students from Belgium, Rwanda, and Sri Lanka on diverse topics ranging from human-elephant conflict to microplastic accumulation.
            </p>
          </div>

          {/* Institutional Tech-Badges */}
          <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
            {['ULB', 'VUB', 'University of Ruhuna', 'Ghent University'].map((uni) => (
              <span key={uni} className="px-5 py-3 border border-white/20 bg-white/5 hover:bg-white hover:text-ocean transition-all duration-500 text-xs font-bold tracking-[0.1em] uppercase backdrop-blur-sm cursor-default">
                {uni}
              </span>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}