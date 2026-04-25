"use client";

import { useState } from "react";
import contentData from "@/data/content.json";

export default function PublicationsPage() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const { publications } = contentData;

  const PublicationList = ({ items }: { items: any[] }) => (
    <div className="border-t border-charcoal/20">
      {items.map((item, index) => {
        const isOpen = openId === item.id;
        const number = (index + 1).toString().padStart(2, '0');

        return (
          <div key={item.id} className="border-b border-charcoal/10 group">
            {/* Clickable Header Area */}
            <button
              onClick={() => toggleAccordion(item.id)}
              className={`w-full text-left py-8 md:py-12 flex flex-col md:flex-row gap-6 md:gap-12 lg:gap-24 items-start transition-all duration-700 ${isOpen ? 'bg-ocean/[0.02]' : 'hover:bg-paper'}`}
            >
              {/* Left Column: Index & Year */}
              <div className="w-full md:w-auto flex md:flex-col justify-between md:justify-start gap-4 md:gap-8 shrink-0 md:min-w-[120px] px-6 md:px-0 md:pl-8">
                <span className="text-[10px] font-bold text-sage/40 uppercase tracking-[0.4em]">
                  No. {number}
                </span>
                <span className={`text-sm md:text-base font-medium tabular-nums transition-colors duration-500 ${isOpen ? 'text-ocean' : 'text-sage'}`}>
                  {item.year}
                </span>
              </div>

              {/* Center Column: Title */}
              <div className="flex-grow pr-6 md:pr-12 px-6 md:px-0">
                <h3 className={`text-xl md:text-2xl lg:text-3xl leading-snug font-lora transition-colors duration-700 ${isOpen ? 'text-ocean' : 'text-charcoal group-hover:text-ocean'}`}>
                  {item.title}
                </h3>
              </div>

              {/* Right Column: Interaction Icon */}
              <div className="hidden md:flex shrink-0 pr-8 items-center justify-center">
                <div className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-700 ${isOpen ? 'border-ocean bg-ocean text-white' : 'border-charcoal/10 text-charcoal/40 group-hover:border-ocean/30 group-hover:text-ocean'}`}>
                  <span className="text-xl font-light transform transition-transform duration-500">
                    {isOpen ? "−" : "+"}
                  </span>
                </div>
              </div>
            </button>

            {/* Expandable Content Area (The "Blueprint" Data) */}
            <div 
              className={`overflow-hidden transition-all duration-700 ease-in-out bg-ocean/[0.02] ${
                isOpen ? "max-h-[800px] opacity-100 border-t border-charcoal/5" : "max-h-0 opacity-0"
              }`}
            >
              <div className="py-12 px-6 md:pl-[200px] lg:pl-[280px] md:pr-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
                
                {/* Metadata Column */}
                <div className="lg:col-span-8 space-y-6">
                  <div>
                    <h4 className="text-[9px] font-bold uppercase tracking-[0.4em] text-charcoal/30 mb-2">Authors</h4>
                    <p className="text-base text-charcoal/80 font-light leading-relaxed">
                      {item.authors}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-[9px] font-bold uppercase tracking-[0.4em] text-charcoal/30 mb-2">Published In</h4>
                    <p className="text-base text-ocean font-medium italic">
                      {item.journal}
                    </p>
                  </div>
                </div>

                {/* Action Column */}
                <div className="lg:col-span-4 flex items-end lg:justify-end">
                  {item.doi && (
                    <a 
                      href={item.doi} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="group/link relative inline-flex items-center gap-4 text-[10px] font-bold tracking-[0.3em] uppercase py-3 px-6 border border-ocean text-ocean hover:bg-ocean hover:text-white transition-all duration-500 rounded-sm"
                    >
                      <span>Read Article</span>
                      <span className="w-4 h-[1px] bg-ocean group-hover/link:bg-white transition-colors duration-500"></span>
                    </a>
                  )}
                </div>
                
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    // Fluid Edge-to-Edge Wrapper
    <div className="w-full px-6 md:px-16 lg:px-24 2xl:px-40 py-24 md:py-32 animate-fade-in relative overflow-hidden bg-white">
      
      {/* Massive Background Watermark */}
      <div className="absolute top-40 right-0 text-[300px] lg:text-[450px] font-lora font-bold text-charcoal/[0.02] leading-none select-none pointer-events-none tracking-tighter -mr-20">
        Archive
      </div>

      <header className="mb-24 lg:mb-32 flex flex-col md:flex-row justify-between items-start md:items-end gap-12 relative z-10">
        <div className="space-y-6">
          <div className="flex items-center gap-6">
            <span className="h-[1px] w-12 bg-sage/50"></span>
            <span className="text-[10px] md:text-xs font-bold tracking-[0.4em] text-sage uppercase">
              Academic Library
            </span>
          </div>
          <h1 className="text-6xl md:text-7xl lg:text-[90px] font-lora text-ocean leading-[1.05] tracking-tight">
            Publications <br className="hidden md:block" />
            <span className="italic text-sage font-light">& Research.</span>
          </h1>
        </div>
        
        <p className="text-lg md:text-xl text-charcoal/60 font-light leading-relaxed max-w-lg border-l-2 border-sage/30 pl-8 pb-2">
          An archive of peer-reviewed articles, books, and conference proceedings focusing on coastal governance, mangrove ecology, and social-ecological systems.
        </p>
      </header>

      {/* Scientific Journals Section */}
      <section className="mb-32 relative z-10">
        <div className="flex items-end justify-between mb-12">
          <h2 className="text-3xl lg:text-4xl font-lora text-ocean tracking-tight">
            Scientific Journals
          </h2>
          <span className="text-[10px] font-bold text-sage uppercase tracking-[0.3em] pb-2">
            {publications.journals.length} Entries
          </span>
        </div>
        <PublicationList items={publications.journals} />
      </section>

      {/* Conferences & Symposia Section */}
      <section className="relative z-10">
        <div className="flex items-end justify-between mb-12">
          <h2 className="text-3xl lg:text-4xl font-lora text-ocean tracking-tight">
            Conferences & Symposia
          </h2>
          <span className="text-[10px] font-bold text-sage uppercase tracking-[0.3em] pb-2">
            {publications.conferences.length} Entries
          </span>
        </div>
        <PublicationList items={publications.conferences} />
      </section>
    </div>
  );
}