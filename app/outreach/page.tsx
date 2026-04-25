import contentData from "@/data/content.json";

export default function OutreachPage() {
  const { outreach } = contentData;

  return (
    // Fluid Edge-to-Edge Wrapper
    <div className="w-full px-6 md:px-16 lg:px-24 2xl:px-40 py-24 md:py-32 animate-fade-in relative overflow-hidden bg-paper">
      
      {/* Massive Background Watermark */}
      <div className="absolute top-20 right-0 text-[250px] lg:text-[400px] font-lora font-bold text-charcoal/[0.02] leading-none select-none pointer-events-none tracking-tighter -mr-12">
        Action
      </div>

      {/* Editorial Header */}
      <header className="mb-24 lg:mb-40 flex flex-col md:flex-row justify-between items-start md:items-end gap-12 relative z-10">
        <div className="space-y-6">
          <div className="flex items-center gap-6">
            <span className="h-[1px] w-12 bg-sage/50"></span>
            <span className="text-[10px] md:text-xs font-bold tracking-[0.4em] text-sage uppercase">
              Public Engagement
            </span>
          </div>
          <h1 className="text-6xl md:text-7xl lg:text-[90px] font-lora text-ocean leading-[1.05] tracking-tight">
            Outreach <br className="hidden md:block" />
            <span className="italic text-sage font-light">& Impact.</span>
          </h1>
        </div>
        
        <p className="text-lg md:text-xl text-charcoal/60 font-light leading-relaxed max-w-lg border-l-2 border-sage/30 pl-8 pb-2">
          Extending research beyond academia to support coastal communities, mentor emerging professionals, and influence global ocean governance.
        </p>
      </header>

      {/* Community Initiatives Section (High-Contrast "Dark Mode" Block) */}
      <section className="mb-32 lg:mb-48 relative z-10">
        <div className="flex items-center gap-6 mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl font-lora text-ocean tracking-tight">Community Initiatives</h2>
          <span className="flex-grow h-[1px] bg-charcoal/10"></span>
        </div>

        <div className="space-y-12">
          {outreach.initiatives.map((item) => (
            <div key={item.id} className="relative bg-ocean text-white p-10 md:p-16 lg:p-20 overflow-hidden rounded-sm group">
              
              {/* Geometric Background Detail */}
              <div className="absolute inset-0 z-0 opacity-10" 
                   style={{ backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.2) 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
              </div>
              <div className="absolute -bottom-24 -right-12 text-[300px] font-lora font-bold text-white/[0.03] leading-none pointer-events-none select-none transition-transform duration-[3s] group-hover:scale-110">
                I
              </div>

              <div className="relative z-10 flex flex-col lg:flex-row justify-between gap-12 lg:gap-24">
                <div className="lg:w-1/2 space-y-6">
                  <span className="text-[10px] font-bold tracking-[0.4em] text-sage uppercase block">
                    {item.period}
                  </span>
                  <h3 className="text-4xl md:text-5xl font-lora tracking-tight">{item.title}</h3>
                  <div className="inline-flex px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 text-xs font-bold tracking-[0.1em] uppercase">
                    {item.role}
                  </div>
                </div>
                
                <div className="lg:w-1/2 flex items-center border-t lg:border-t-0 lg:border-l border-white/20 pt-8 lg:pt-0 lg:pl-16">
                  <p className="text-lg text-white/80 leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Speaking & Panels Section (Editorial Timeline) */}
      <section className="mb-32 lg:mb-48 relative z-10">
        <div className="flex items-center gap-6 mb-16">
          <h2 className="text-3xl lg:text-4xl font-lora text-ocean tracking-tight">Speaking & Panels</h2>
          <span className="flex-grow h-[1px] bg-charcoal/10"></span>
        </div>

        <div className="border-t border-charcoal/20">
          {outreach.speaking.map((item) => (
            <div key={item.id} className="group border-b border-charcoal/10 py-10 md:py-16 hover:bg-white transition-colors duration-700 px-6 -mx-6 rounded-sm flex flex-col lg:flex-row gap-8 lg:gap-16 items-start">
              
              {/* Date Anchor */}
              <div className="w-full lg:w-48 shrink-0 flex flex-row lg:flex-col gap-4 justify-between lg:justify-start pt-2">
                <span className="text-[10px] md:text-xs font-bold text-sage/60 uppercase tracking-[0.4em] group-hover:text-ocean transition-colors duration-500">
                  {item.date}
                </span>
                <span className="w-8 h-[1px] bg-charcoal/20 hidden lg:block group-hover:bg-ocean group-hover:w-16 transition-all duration-700"></span>
              </div>
              
              {/* Content Grid */}
              <div className="flex-grow grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 w-full">
                <div className="md:col-span-5 space-y-4">
                  <h3 className="text-2xl lg:text-3xl font-lora text-charcoal group-hover:text-ocean transition-colors duration-500 leading-snug">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-3 text-xs font-medium tracking-wide uppercase text-ocean/80">
                    <span className="w-1.5 h-1.5 bg-sage rounded-full"></span>
                    {item.role}
                  </div>
                </div>
                
                <div className="md:col-span-7 space-y-4">
                  <p className="text-sm font-bold tracking-[0.2em] uppercase text-charcoal/40">
                    {item.location}
                  </p>
                  <p className="text-base text-charcoal/60 leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* Global Leadership Section (Architectural Cards) */}
      <section className="relative z-10">
        <div className="flex items-center gap-6 mb-16">
          <h2 className="text-3xl lg:text-4xl font-lora text-ocean tracking-tight">Global Leadership</h2>
          <span className="flex-grow h-[1px] bg-charcoal/10"></span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {outreach.leadership.map((item) => (
            <div key={item.id} className="relative group">
              {/* Offset Decorative Frame */}
              <div className="absolute -top-4 -right-4 w-full h-full border-[0.5px] border-sage/30 z-0 transition-transform duration-700 group-hover:-translate-y-2 group-hover:-translate-x-2"></div>
              
              {/* Main Card */}
              <div className="relative z-10 bg-white p-10 lg:p-14 border border-charcoal/5 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] h-full flex flex-col">
                <span className="text-[10px] font-bold text-sage uppercase tracking-[0.4em] block mb-8">
                  {item.period}
                </span>
                
                <h3 className="text-3xl font-lora text-ocean mb-4 leading-tight">
                  {item.title}
                </h3>
                
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-charcoal/40 mb-8 border-b border-charcoal/5 pb-4">
                  {item.role}
                </p>
                
                <p className="text-base text-charcoal/60 leading-relaxed font-light mt-auto">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}