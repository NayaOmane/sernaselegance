import { useState } from "react";
import { AboutAtelier } from "@/components/lookbook/AboutAtelier";
import { Collection } from "@/components/lookbook/Collection";
import { Footer } from "@/components/lookbook/Footer";
import { Hero } from "@/components/lookbook/Hero";
import { HowItWorks } from "@/components/lookbook/HowItWorks";
import { NewPieces } from "@/components/lookbook/NewPieces";
import { OrderModal } from "@/components/lookbook/OrderModal";
import { Testimonials } from "@/components/lookbook/Testimonials";
import type { Product } from "@/lib/lookbook";

export function App() {
  const [selected, setSelected] = useState<Product | null>(null);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <main>
        <Hero />
        <NewPieces onRequest={setSelected} />
        <Collection onRequest={setSelected} />
        <HowItWorks />
        <Testimonials />
        <AboutAtelier />
      </main>
      <Footer />
      <OrderModal product={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
