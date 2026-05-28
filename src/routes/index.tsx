import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Header } from "@/components/lookbook/Header";
import { Hero } from "@/components/lookbook/Hero";
import { ValueRibbons } from "@/components/lookbook/ValueRibbons";
import { Collection } from "@/components/lookbook/Collection";
import { OrderModal } from "@/components/lookbook/OrderModal";
import { Footer } from "@/components/lookbook/Footer";
import type { Product } from "@/lib/lookbook";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maison Atelier — Handcrafted Luxury Loafers, Delivered Nationwide" },
      {
        name: "description",
        content:
          "Handcrafted leather loafers from Maison Atelier. Editorial design, premium leather, nationwide delivery across Ghana with WhatsApp ordering.",
      },
      { property: "og:title", content: "Maison Atelier — The Art of the Stride" },
      {
        property: "og:description",
        content: "Luxury handcrafted loafers, delivered nationwide across Ghana.",
      },
    ],
  }),
  component: Index,
});

function Index() {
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
