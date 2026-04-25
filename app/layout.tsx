import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import Footer from "@/components/Footer";

// Configure Google Fonts
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Fathima Mafaziya Nijamdeen | Coastal Governance & Research",
  description: "Postdoctoral Researcher specializing in sustainable coastal governance, mangrove social-ecological systems, and biodiversity.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${lora.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col bg-paper text-charcoal font-inter antialiased">
        
        {/* FLUID Navigation: Matches the edge-to-edge padding of the new Hero */}
        <header className="py-8 px-6 md:px-16 lg:px-24 2xl:px-40 w-full flex flex-col md:flex-row justify-between items-center gap-6 relative z-50">
          <Link 
            href="/" 
            className="font-lora text-2xl font-medium text-ocean tracking-tight hover:opacity-80 transition-opacity"
          >
            Fathima Mafaziya.
          </Link>
          
          <nav className="flex flex-wrap justify-center gap-6 text-sm font-medium tracking-wide">
            <Link href="/" className="hover:text-ocean transition-colors">Home</Link>
            <Link href="/research" className="hover:text-ocean transition-colors">Research</Link>
            <Link href="/publications" className="hover:text-ocean transition-colors">Publications</Link>
            <Link href="/storybooks" className="hover:text-coral transition-colors">Storybooks</Link>
            <Link href="/outreach" className="hover:text-ocean transition-colors">Outreach</Link>
          </nav>
        </header>

        {/* Main Content Area: Removed global constraints so sections can dictate their own full-bleed or constrained layouts */}
        <main className="flex-grow w-full">
          {children}
        </main>

        {/* Global Footer */}
        <Footer />

      </body>
    </html>
  );
}