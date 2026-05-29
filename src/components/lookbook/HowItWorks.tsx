import { ShoppingBag, MessageCircle, Banknote, PackageCheck } from "lucide-react";
import { Reveal } from "./Reveal";

const STEPS = [
  {
    number: "01",
    icon: ShoppingBag,
    title: "Browse & Choose",
    description:
      "Explore our six curated silhouettes. Select your preferred style, colour, and size directly on the product card.",
  },
  {
    number: "02",
    icon: MessageCircle,
    title: "Request via WhatsApp",
    description:
      "Tap the request button. Your order details are pre-filled and sent directly to our store's verified WhatsApp line.",
  },
  {
    number: "03",
    icon: Banknote,
    title: "Confirm & Pay MoMo",
    description:
      "Our team responds within the hour with payment details. Transfer via MoMo to our registered business number.",
  },
  {
    number: "04",
    icon: PackageCheck,
    title: "Dispatched to Your Door",
    description:
      "Your pair is dispatched within 24 hours via premium courier. We send a tracking update the moment it ships.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-y border-border bg-secondary/40">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <div className="mb-12 flex flex-col gap-2 sm:mb-16">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-accent">
              The Process
            </p>
            <h2 className="mt-1 font-serif text-[28px] leading-[1.08] tracking-tight sm:text-[40px]">
              How ordering works.
            </h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
              No hidden steps. No disappearing vendors. Here is exactly what happens from the
              moment you choose your pair to the moment it arrives at your door.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-0 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <Reveal key={step.number} delay={i * 100}>
              <div className="relative flex flex-col gap-5 border-border py-8 sm:py-0 [&:not(:last-child)]:border-b sm:[&:not(:last-child)]:border-b-0 sm:[&:not(:last-child)]:border-r lg:px-8 lg:first:pl-0 lg:last:pr-0">
                {/* Step connector line (desktop only) */}
                {i < STEPS.length - 1 && (
                  <span className="absolute right-0 top-3 hidden h-px w-8 bg-border lg:block" />
                )}

                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-accent/30 bg-accent/8 text-accent">
                    <step.icon className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                  <span className="font-serif text-[11px] tracking-[0.24em] text-muted-foreground">
                    Step {step.number}
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-lg leading-tight sm:text-xl">{step.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={450}>
          <div className="mt-12 flex items-start gap-3 border border-accent/20 bg-accent/5 px-5 py-4 sm:mt-16">
            <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-accent/50 text-accent">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 16 16"
                fill="currentColor"
                className="h-3 w-3"
              >
                <path
                  fillRule="evenodd"
                  d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8Zm9 3.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0Zm-.25-6.25a.75.75 0 0 0-1.5 0v3.5a.75.75 0 0 0 1.5 0v-3.5Z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
            <p className="text-[12px] leading-relaxed text-muted-foreground">
              <span className="font-medium text-foreground">Never pay to an unknown account.</span>{" "}
              All MoMo payments go to our registered business number which we will send you directly
              on WhatsApp after your request. If in doubt, call us before transferring.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
