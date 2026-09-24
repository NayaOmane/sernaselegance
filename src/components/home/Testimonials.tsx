import { Star } from "lucide-react";
import { TESTIMONIALS, type Testimonial } from "@/lib/testimonials";
import { Reveal } from "@/components/ui/Reveal";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-3 w-3 ${i < rating ? "fill-accent text-accent" : "fill-border text-border"}`}
          strokeWidth={0}
        />
      ))}
    </div>
  );
}

function TestimonialCard({ t, delay }: { t: Testimonial; delay: number }) {
  return (
    <Reveal delay={delay} className="flex">
      <article className="flex flex-col justify-between h-full gap-4 border border-border/80 bg-background p-6 sm:p-7 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.03)]">
        <div>
          <StarRating rating={t.rating} />
          <blockquote className="mt-4 font-sans text-xs sm:text-[13px] leading-relaxed text-foreground/80">
            "{t.quote}"
          </blockquote>
        </div>

        <div className="border-t border-border/60 pt-4 mt-2">
          <p className="font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-foreground">
            {t.name}
          </p>
          <p className="font-sans mt-0.5 text-[11px] text-muted-foreground">
            {t.city} &middot; {t.product}
          </p>
        </div>
      </article>
    </Reveal>
  );
}

export function Testimonials() {
  const avgRating = (
    TESTIMONIALS.reduce((acc, t) => acc + t.rating, 0) / TESTIMONIALS.length
  ).toFixed(1);

  return (
    <section id="reviews" className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-16 sm:py-24 lg:py-28">
      <Reveal>
        <div className="mb-12 flex flex-col gap-4 sm:mb-16 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col items-start gap-2.5 max-w-xl">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-accent">
              Verified Customers
            </p>
            <h2
              className="font-sans font-extrabold uppercase tracking-tight text-foreground"
              style={{
                fontSize: "clamp(1.75rem, 3.2vw, 2.75rem)",
                lineHeight: 1.05,
              }}
            >
              Real People. Real Pairs.
            </h2>
            <p className="font-sans text-sm leading-relaxed text-muted-foreground mt-1">
              Read authentic feedback from customers across Ghana after WhatsApp confirmation and courier delivery.
            </p>
          </div>
          <div className="flex items-center gap-4 sm:flex-col sm:items-end sm:gap-1 bg-secondary/30 border border-border/60 px-5 py-3.5">
            <p className="font-sans font-extrabold text-[32px] leading-none tracking-tight text-accent sm:text-[40px]">
              {avgRating}
            </p>
            <div className="flex flex-col items-start sm:items-end gap-1">
              <StarRating rating={5} />
              <p className="font-sans text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                {TESTIMONIALS.length} Verified Reviews
              </p>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(280px,100%),1fr))] gap-5 sm:gap-6">
        {TESTIMONIALS.map((t, i) => (
          <TestimonialCard key={t.id} t={t} delay={(i % 3) * 80} />
        ))}
      </div>

      <Reveal delay={200}>
        <p className="mt-8 text-center font-sans text-xs text-muted-foreground sm:mt-10">
          Reviews verified directly through WhatsApp order follow-ups upon delivery receipt.
        </p>
      </Reveal>
    </section>
  );
}
