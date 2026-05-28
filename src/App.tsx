import { useState } from "react";
import { Collection } from "@/components/lookbook/Collection";
import { Footer } from "@/components/lookbook/Footer";
import { Header } from "@/components/lookbook/Header";
import { Hero } from "@/components/lookbook/Hero";
import { OrderModal } from "@/components/lookbook/OrderModal";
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
        <Collection onRequest={setSelected} />
      </main>
      <Footer />
      <OrderModal product={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
