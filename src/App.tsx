import { useState } from "react";
import { AboutAtelier } from "@/components/lookbook/AboutAtelier";
import { Collection } from "@/components/lookbook/Collection";
import { Footer } from "@/components/lookbook/Footer";
import { Header } from "@/components/lookbook/Header";
import { Hero } from "@/components/lookbook/Hero";
import { HowItWorks } from "@/components/lookbook/HowItWorks";
import { OrderModal } from "@/components/lookbook/OrderModal";
import { Testimonials } from "@/components/lookbook/Testimonials";
import { ValueRibbons } from "@/components/lookbook/ValueRibbons";
import type { Product } from "@/lib/lookbook";

export function App() {
  const [selected, setSelected] = useState<Product | null>(null);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <ValueRibbons />
        <HowItWorks />
        <Collection onRequest={setSelected} />
        <Testimonials />
        <AboutAtelier />
      </main>
      <Footer />
      <OrderModal product={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
