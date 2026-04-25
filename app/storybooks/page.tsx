import Image from "next/image";
import contentData from "@/data/content.json";

export default function StorybooksPage() {
  const { storybooks } = contentData;

  return (
    // Fluid Edge-to-Edge Wrapper
    <div className="w-full px-6 md:px-16 lg:px-24 2xl:px-40 py-24 md:py-32 animate-fade-in relative overflow-hidden bg-paper">
      
      {/* Massive Background Watermark */}
      <div className="absolute top-20 -left-10 text-[250px] lg:text-[400px] font-lora font-bold text-coral/[0.03] leading-none select-none pointer-events-none tracking-tighter">
        Imagine
      </div>

      {/* Editorial Header */}
      <header className="mb-32 lg:mb-48 flex flex-col md:flex-row justify-between items-start md:items-end gap-12 relative z-10">
        <div className="space-y-6">
          <div className="flex items-center gap-6">
            <span className="h-[1px] w-12 bg-coral/50"></span>
            <span className="text-[10px] md:text-xs font-bold tracking-[0.4em] text-coral uppercase">
              Creative Output
            </span>
          </div>
          <h1 className="text-6xl md:text-7xl lg:text-[90px] font-lora text-ocean leading-[1.05] tracking-tight">
            Children's <br className="hidden md:block" />
            <span className="italic text-coral font-light">Storybooks.</span>
          </h1>
        </div>
        
        <p className="text-lg md:text-xl text-charcoal/60 font-light leading-relaxed max-w-lg border-l-2 border-coral/30 pl-8 pb-2">
          Translating complex social-ecological systems and marine biology into engaging, accessible stories for the next generation of ocean stewards.
        </p>
      </header>

      {/* Gallery Grid: Asymmetrical Z-Pattern */}
      <div className="space-y-40 lg:space-y-56 relative z-10">
        {storybooks.map((book, index) => {
          const isEven = index % 2 === 0;
          const number = (index + 1).toString().padStart(2, '0');

          return (
            <article 
              key={book.id} 
              className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center group"
            >
              
              {/* Cover Column: Spans 5 cols */}
              <div className={`lg:col-span-5 relative w-full max-w-md mx-auto lg:max-w-none ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                
                {/* Book Cover Frame */}
                <div className="aspect-[3/4] relative z-20 rounded-sm overflow-hidden bg-coral/5 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)] group-hover:shadow-[0_40px_80px_-20px_rgba(217,138,108,0.25)] transition-shadow duration-[1.5s]">
                  
                  {/* Placeholder Content */}
                  <div className="absolute inset-0 flex items-center justify-center text-coral/40 text-[10px] font-bold tracking-[0.3em] uppercase rotate-45 select-none bg-white/50 backdrop-blur-sm">
                    Cover Placement
                  </div>
                  
                  {/* When images are ready, uncomment:
                  <Image 
                    src={book.coverImage} 
                    alt={`Cover of ${book.title}`} 
                    fill 
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-[2s] ease-out scale-105 group-hover:scale-100" 
                    sizes="(max-width: 1024px) 100vw, 500px"
                    priority={index === 0}
                  /> 
                  */}
                </div>
                
                {/* Architectural Offset Frame */}
                <div className={`absolute w-full h-full border-[0.5px] border-coral/40 z-10 transition-transform duration-1000 ${
                  isEven 
                    ? '-top-8 -left-8 group-hover:-top-12 group-hover:-left-12' 
                    : '-top-8 -right-8 group-hover:-top-12 group-hover:-right-12'
                }`}></div>

                {/* Subtitle/Index Float */}
                <div className={`absolute ${isEven ? '-bottom-10 right-10' : '-bottom-10 left-10'} z-30 hidden lg:block`}>
                  <span className="text-[120px] font-lora text-coral/[0.05] font-bold leading-none select-none">
                    {number}
                  </span>
                </div>
              </div>

              {/* Content Column: Spans 7 cols */}
              <div className={`lg:col-span-7 flex flex-col justify-center ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                
                <span className="text-[10px] font-bold tracking-[0.5em] text-coral uppercase mb-6 block">
                  Published {book.year}
                </span>
                
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-lora text-ocean leading-[1.1] tracking-tight mb-8 group-hover:text-coral transition-colors duration-700">
                  {book.title}
                </h2>
                
                <p className="text-lg md:text-xl text-charcoal/60 font-light leading-relaxed mb-12 max-w-2xl border-l border-charcoal/10 pl-6 lg:pl-8">
                  {book.description}
                </p>

                {/* Interaction Link */}
                <div className="pt-4">
                  <a 
                    href={book.purchaseLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn relative inline-flex items-center gap-6 text-[10px] font-bold tracking-[0.3em] uppercase py-3 pr-20 text-ocean hover:text-coral transition-colors duration-500"
                  >
                    <span>Read / Purchase</span>
                    <span className="absolute right-0 w-16 h-[1px] bg-ocean/30 group-hover/btn:w-24 group-hover/btn:bg-coral transition-all duration-700 ease-in-out"></span>
                  </a>
                </div>

              </div>

            </article>
          );
        })}
      </div>
      
    </div>
  );
}