import { Sparkles, Truck, RefreshCcw, ShieldCheck, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal } from "./Reveal";

const PILLARS = [
  {
    icon: Sparkles,
    title: "Curated Style",
    sub: "Discover shoes, bags and apparel for everyday wear and special occasions.",
  },
  {
    icon: Truck,
    title: "Nationwide Delivery",
    sub: "Delivery across Ghana’s 16 regions. Delivery fees vary by location and are payable upon delivery.",
  },
  {
    icon: RefreshCcw,
    title: "Return & Exchange Support",
    sub: "Received an incorrect item? Contact us within 24 hours of delivery for help under our return policy.",
  },
];

export function ValueRibbons() {
  return (
    <section id="standards" className="border-t border-border bg-background py-16 sm:py-24 lg:py-28 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-12 sm:mb-16">
            <div className="flex flex-col items-start gap-2.5 max-w-2xl">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-3.5 w-3.5 text-accent" strokeWidth={2.5} />
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-accent">
                  Sernas
                </p>
              </div>
              <h2
                className="font-sans font-extrabold uppercase tracking-tight text-foreground"
                style={{
                  fontSize: "clamp(1.75rem, 3.2vw, 2.75rem)",
                  lineHeight: 1.05,
                }}
              >
                The Sernas Standard.
              </h2>
              <p className="font-sans text-sm leading-relaxed text-muted-foreground mt-1">
                Thoughtful style and dependable support for your Sernas orders.
              </p>
            </div>

            <Link
              to="/collection"
              className="hidden sm:inline-flex items-center gap-1.5 border border-border px-4 py-2.5 text-xs uppercase font-medium tracking-wider text-foreground hover:border-foreground hover:bg-foreground hover:text-background transition-all shrink-0"
            >
              Explore Collection
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 items-stretch">
            {PILLARS.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 80} className="flex-1 flex">
                <div className="flex flex-col justify-center w-full border border-border/80 bg-secondary/10 p-6 sm:p-7 hover:border-foreground/40 transition-colors">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex h-9 w-9 items-center justify-center border border-border bg-background text-accent shrink-0">
                      <pillar.icon className="h-4 w-4" strokeWidth={1.75} />
                    </div>
                    <h3 className="font-sans text-sm sm:text-base font-bold uppercase tracking-tight text-foreground">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="font-sans text-xs sm:text-[13px] leading-relaxed text-muted-foreground pl-12">
                    {pillar.sub}
                  </p>
                </div>
              </Reveal>
            ))}
        </div>

      </div>
    </section>
  );
}
