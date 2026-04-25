import Hero from "@/components/Hero";
import FocusGrid from "@/components/FocusGrid";
import FeaturedHighlight from "@/components/FeaturedHighlight";

export default function Home() {
  return (
    <div className="flex flex-col gap-20 pb-12">
      <Hero />
      <FocusGrid />
      <FeaturedHighlight />
    </div>
  );
}