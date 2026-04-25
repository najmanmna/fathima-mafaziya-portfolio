import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-32 text-center animate-fade-in">
      <span className="text-coral font-bold tracking-wider uppercase text-sm mb-4 block">
        404 Error
      </span>
      <h2 className="text-4xl md:text-5xl mb-6">Page Not Found</h2>
      <p className="text-lg text-charcoal/70 mb-8 max-w-md font-light leading-relaxed">
        It looks like this page has drifted away. The link might be broken or the page may have been removed.
      </p>
      <Link 
        href="/"
        className="inline-flex items-center justify-center px-6 py-3 bg-ocean text-white font-medium rounded-sm hover:bg-ocean/90 transition-colors"
      >
        Return Home
      </Link>
    </div>
  );
}