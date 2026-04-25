import Link from "next/link";
import contentData from "../data/content.json";

export default function FocusGrid() {
  return (
    // Replaced container-wide with the fluid, edge-to-edge padding from the Hero
    <section className="w-full px-6 md:px-16 lg:px-24 2xl:px-40 py-24 lg:py-40 bg-white">
      
      {/* Editorial Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 lg:mb-32 gap-10">
        <h2 className="text-5xl md:text-6xl lg:text-7xl text-ocean font-lora leading-[1.05] tracking-tight max-w-xl">
          Primary <br className="hidden md:block" />
          <span className="italic text-sage font-light">Research</span> Pillars.
        </h2>
        
        <p className="text-lg md:text-xl text-charcoal/50 max-w-md font-light leading-relaxed pb-2 border-l border-sage/30 pl-6 md:pl-10">
          Integrating social science and marine biology to address the wicked problems of coastal management.
        </p>
      </div>
      
      {/* The Architectural Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 border-t border-charcoal/10 relative">
        
        {contentData.focusAreas.map((area, index) => (
          <Link 
            key={area.id} 
            href={area.link} 
            className={`group relative p-10 md:p-16 lg:p-20 transition-all duration-[1s] ease-out border-charcoal/10 overflow-hidden bg-white hover:bg-paper
              ${index !== 2 ? 'lg:border-r' : ''} 
              border-b lg:border-b-0`}
          >
            {/* Watermark Numbering - Massive and positioned to the right */}
            <span className="absolute top-4 -right-4 lg:top-8 lg:right-4 text-[120px] lg:text-[180px] font-lora leading-none text-charcoal/[0.03] group-hover:text-sage/[0.05] group-hover:-translate-y-4 group-hover:-translate-x-4 transition-all duration-1000 select-none">
              0{index + 1}
            </span>

            {/* Content Wrapper */}
            <div className="relative z-10 flex flex-col h-full">
              <span className="text-[10px] font-bold text-sage/60 mb-16 block uppercase tracking-[0.4em]">
                Theme {index + 1}
              </span>
              
              <h3 className="text-3xl lg:text-4xl leading-tight mb-8 text-charcoal group-hover:text-ocean transition-colors duration-700">
                {area.title}
              </h3>
              
              <p className="text-charcoal/60 text-base leading-relaxed mb-16 font-light max-w-sm flex-grow">
                {area.description}
              </p>
              
              {/* Interaction Link */}
              <div className="flex items-center gap-6 mt-auto">
                <span className="text-ocean font-bold text-[10px] uppercase tracking-[0.3em]">
                  Explore Theme
                </span>
                <span className="relative flex items-center">
                  <span className="w-8 h-[1px] bg-ocean/30 group-hover:w-20 group-hover:bg-ocean transition-all duration-700 ease-in-out"></span>
                  {/* Subtle arrow head that appears on hover */}
                  <span className="w-2 h-2 border-t border-r border-ocean absolute right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100 rotate-45"></span>
                </span>
              </div>
            </div>
            
          </Link>
        ))}
        
      </div>
    </section>
  );
}