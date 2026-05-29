import { Scissors, Truck, RefreshCcw } from "lucide-react";
import { Reveal } from "./Reveal";

const PILLARS = [
  { icon: Scissors, title: "100% Genuine Leather", sub: "Curated from premium sources using 100% genuine leather." },
  { icon: Truck, title: "Nationwide Delivery", sub: "Dispatched via premium courier across all 16 regions." },
  { icon: RefreshCcw, title: "48-Hour Size Exchange", sub: "Effortless exchanges within 48 hours of receipt." },
];

export function ValueRibbons() {
  return (
    <section id="delivery" className="border-y border-border bg-background">
      <div className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-px overflow-hidden bg-border sm:grid-cols-3">
          {PILLARS.map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
              <div className="flex h-full items-start gap-4 bg-background p-6 sm:p-8">
                <p.icon className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={1.25} />
                <div>
                  <h3 className="font-serif text-lg leading-tight">{p.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
                    {p.sub}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
