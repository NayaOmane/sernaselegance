import { Star } from "lucide-react";
import { TESTIMONIALS, type Testimonial } from "@/lib/lookbook";
import { Reveal } from "./Reveal";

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
      <article className="flex flex-col gap-4 border border-border bg-background p-6 sm:p-7">
        <StarRating rating={t.rating} />

        <blockquote className="flex-1 font-serif text-[15px] italic leading-relaxed text-foreground/85">
          "{t.quote}"
        </blockquote>

        <div className="border-t border-border pt-4">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-foreground">
            {t.name}
          </p>
          <p className="mt-0.5 text-[11px] text-muted-foreground">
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
    <section id="reviews" className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-28">
      <Reveal>
        <div className="mb-12 flex flex-col gap-3 sm:mb-16 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-accent">
              Verified Customers
            </p>
            <h2 className="mt-3 font-serif text-[28px] leading-[1.08] tracking-tight sm:text-[40px]">
              Real people. Real pairs.
            </h2>
          </div>
          <div className="flex items-end gap-5 sm:flex-col sm:items-end sm:gap-1">
            <p className="font-serif text-[36px] leading-none tracking-tight text-accent sm:text-[48px]">
              {avgRating}
            </p>
            <div className="flex flex-col gap-1">
              <StarRating rating={5} />
              <p className="text-[11px] text-muted-foreground">
                {TESTIMONIALS.length} verified reviews
              </p>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(300px,100%),1fr))] gap-5 sm:gap-6">
        {TESTIMONIALS.map((t, i) => (
          <TestimonialCard key={t.id} t={t} delay={(i % 3) * 80} />
        ))}
      </div>

      <Reveal delay={200}>
        <p className="mt-8 text-center text-[11px] text-muted-foreground sm:mt-10">
          Reviews collected from verified WhatsApp customers after delivery confirmation.
        </p>
      </Reveal>
    </section>
  );
}
