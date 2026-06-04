import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-charcoal/10 bg-white">
      {/* Fluid Edge-to-Edge Wrapper */}
      <div className="w-full px-6 md:px-16 lg:px-24 2xl:px-40 py-24 md:py-32">
        
        {/* 12-Column Architectural Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8">
          
          {/* Column 1: Identity & Affiliation (Spans 5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <h3 className="font-lora text-3xl md:text-4xl text-ocean tracking-tight">
              Fathima Mafaziya.
            </h3>
            <p className="text-base md:text-lg text-charcoal/50 font-light leading-relaxed max-w-sm">
              Transdisciplinary researcher exploring coastal and marine social-ecological systems, environmental governance, and sustainability transformations through participatory, collaborative, and knowledge co-production approaches connecting Global North and South perspectives.
            </p>
          </div>

          {/* Column 2: Quick Navigation (Spans 3 cols, shifted right) */}
          <div className="lg:col-span-3 lg:col-start-7 space-y-8">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-sage">Navigation</h4>
            <nav className="flex flex-col gap-4">
              {[
                { name: 'Home', path: '/' },
                { name: 'Research Themes', path: '/research' },
                { name: 'Publications', path: '/publications' },
                { name: 'Storybooks', path: '/storybooks' },
                { name: 'Outreach & Impact', path: '/outreach' }
              ].map((link) => (
                <Link 
                  key={link.name} 
                  href={link.path} 
                  className="group relative inline-flex items-center text-sm font-medium text-charcoal/70 hover:text-ocean w-max"
                >
                  <span className="w-0 h-[1px] bg-ocean mr-0 group-hover:w-4 group-hover:mr-3 transition-all duration-500 ease-out"></span>
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Column 3: Professional Connect (Spans 3 cols) */}
          <div className="lg:col-span-3 space-y-8">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-sage">Connect</h4>
            <div className="flex flex-col gap-5 text-sm">
              <a 
                href="mailto:fathima.mafaziyanijamdeen@ou.nl" 
                className="group relative inline-flex items-center text-charcoal/70 hover:text-ocean w-max transition-colors"
              >
                fathima.mafaziyanijamdeen@ou.nl
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-ocean group-hover:w-full transition-all duration-500 ease-out"></span>
              </a>
              
              <a
                href="https://www.linkedin.com/in/fathima-mafaziya-6225786b/"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center text-charcoal/70 hover:text-ocean w-max transition-colors"
              >
                LinkedIn Profile
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-ocean group-hover:w-full transition-all duration-500 ease-out"></span>
              </a>

              <a
                href="https://www.researchgate.net/profile/Fathima-Mafaziya-2"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center text-charcoal/70 hover:text-ocean w-max transition-colors"
              >
                ResearchGate
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-ocean group-hover:w-full transition-all duration-500 ease-out"></span>
              </a>

              <a
                href="https://scholar.google.com/citations?user=csh2lecAAAAJ&hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center text-charcoal/70 hover:text-ocean w-max transition-colors"
              >
                Google Scholar
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-ocean group-hover:w-full transition-all duration-500 ease-out"></span>
              </a>

              <div className="pt-6 mt-2 border-t border-charcoal/5">
                <p className="text-[10px] font-bold tracking-[0.2em] text-charcoal/30 uppercase">
                  Based In
                </p>
                <p className="text-xs text-charcoal/50 font-medium mt-1">
                  Netherlands / Sri Lanka
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Full Bleed Divider */}
        <div className="mt-24 md:mt-32 pt-8 border-t border-charcoal/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.3em] text-charcoal/40 text-center md:text-left">
            © {currentYear} Fathima Mafaziya Nijamdeen 
          </p>
          <div className="flex items-center gap-2">
            <p className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.3em] text-charcoal/40">
              Designed for Academic Impact
            </p>
            <span className="w-1 h-1 rounded-full bg-sage"></span>
          </div>
        </div>
        
      </div>
    </footer>
  );
}