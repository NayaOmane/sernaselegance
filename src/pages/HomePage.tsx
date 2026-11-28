import { useEffect } from "react";
import { Hero } from "@/components/home/Hero";
import { NewPieces } from "@/components/home/NewPieces";
import { ShopTrending } from "@/components/home/ShopTrending";
import { Testimonials } from "@/components/home/Testimonials";
import { ValueRibbons } from "@/components/ui/ValueRibbons";
import { BRAND_NAME } from "@/lib/constants";

export function HomePage() {
  useEffect(() => {
    document.title = `${BRAND_NAME} — Premium Leather Loafers, Delivered Nationwide`;
  }, []);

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
