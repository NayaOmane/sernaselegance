import { ShoppingBag, ClipboardCheck, CreditCard, Truck, Clock, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const STEPS = [
  {
    number: "01",
    icon: ShoppingBag,
    title: "Browse & Select",
    description:
      "Explore our 4 core catalogs: Mary Jane Platform, Flat Sole, Chunky, or Extra Chunky loafers (from GHS 250). Choose your size (EU 37–45).",
  },
  {
    number: "02",
    icon: ClipboardCheck,
    title: "Secure Checkout",
    description: "Review your selected pairs, enter your delivery details, and confirm the final order summary before payment.",
  },
  {
    number: "03",
    icon: CreditCard,
    title: "Pay Securely",
    description: "Complete payment by Mobile Money or card through our secure Paystack checkout. Your order is confirmed after verified payment.",
  },
  {
    number: "04",
    icon: Truck,
    title: "Nationwide Dispatch",
    description:
      "Delivered within 48 hours in Accra & Kumasi, and 72 hours outside Accra & Kumasi across all 16 regions. (Delivery costs borne by customer).",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-y border-border bg-[#F9F7F2]/60 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col items-start gap-2.5 max-w-2xl mb-12 sm:mb-16">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-accent">
              Ordering & Delivery Parameters
            </p>
            <h2
              className="font-sans font-extrabold uppercase tracking-tight text-foreground"
              style={{
                fontSize: "clamp(1.75rem, 3.2vw, 2.75rem)",
                lineHeight: 1.05,
              }}
            >
              How Ordering Works.
            </h2>
            <p className="font-sans text-sm leading-relaxed text-muted-foreground mt-1">
              Transparent parameters, fast dispatch, and verified Paystack payments. Deliveries are processed after payment is securely confirmed.
            </p>
          </div>
        </Reveal>

        {/* 4-Step Process Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {STEPS.map((step, i) => (
            <Reveal key={step.number} delay={i * 90}>
              <div className="group relative flex flex-col justify-between h-full bg-white dark:bg-card border border-border/80 p-6 sm:p-7 lg:p-8 hover:border-accent/50 transition-all duration-300 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.04)]">
                {/* Top bar with Icon & Step Badge */}
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-accent/30 bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                      <step.icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <span className="font-sans text-[10px] font-bold tracking-[0.22em] text-muted-foreground uppercase border border-border/60 bg-secondary/30 px-2.5 py-1">
                      Step {step.number}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-sans font-bold text-base sm:text-lg uppercase tracking-tight text-foreground group-hover:text-accent transition-colors">
                    {step.title}
                  </h3>
                  <p className="mt-3 font-sans text-xs sm:text-[13px] leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Trust Signals: Delivery Timelines & Preorder Disclosures */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Secure payment guarantee */}
          <Reveal delay={350}>
            <div className="h-full flex items-start gap-4 border border-accent/25 bg-accent/5 p-6 sm:p-7">
              <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-accent/40 bg-accent/10 text-accent">
                <ShieldCheck className="h-4.5 w-4.5" />
              </span>
              <div>
                <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-foreground">
                  Secure Paystack Checkout
                </h4>
                <p className="mt-2 font-sans text-[13px] leading-relaxed text-muted-foreground">
                  Pay securely by card or Mobile Money through Paystack at checkout.
                  <span className="text-[12px] text-foreground/80 mt-1.5 inline-block">
                    * Deliveries begin after verified payment. WhatsApp is available for support, not payment confirmation.
                  </span>
                </p>
              </div>
            </div>
          </Reveal>

          {/* Preorder & Delivery Timelines */}
          <Reveal delay={450}>
            <div className="h-full flex items-start gap-4 border border-border/80 bg-white dark:bg-card p-6 sm:p-7 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.04)]">
              <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-secondary text-foreground">
                <Clock className="h-4.5 w-4.5" />
              </span>
              <div>
                <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-foreground">
                  Preorder & Delivery Disclosures
                </h4>
                <p className="mt-2 font-sans text-[13px] leading-relaxed text-muted-foreground">
                  <span className="font-semibold text-foreground">Standard In-Stock:</span> 48 hrs (Accra & Kumasi) / 72 hrs (Rest of Ghana). <br />
                  <span className="font-semibold text-foreground">Preorders:</span> Take <span className="font-semibold text-foreground">8 – 12 weeks</span> to arrive after verified payment. <br />
                  <span className="text-[12px] text-foreground/80 mt-1.5 inline-block">
                    * Delivery costs are borne by the customer upon handover.
                  </span>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
