import { Hero } from "@/components/home/Hero";
import { NewPieces } from "@/components/home/NewPieces";
import { ShopTrending } from "@/components/home/ShopTrending";
import { Testimonials } from "@/components/home/Testimonials";
import { ValueRibbons } from "@/components/ui/ValueRibbons";

export function HomePage() {
  return (
    <>
      <Hero />
      <NewPieces />
      <ShopTrending />
      <ValueRibbons />
      <Testimonials />
    </>
  );
}
