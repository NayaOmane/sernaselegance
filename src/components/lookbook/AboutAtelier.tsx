import { Check, MapPin } from "lucide-react";
import { Reveal } from "./Reveal";

const STATS = [
  { value: "250+", label: "Pairs Delivered" },
  { value: "3 yrs", label: "In Kumasi" },
  { value: "16", label: "Regions Served" },
];

const CREDENTIALS = [
  "Registered business operating in Kumasi, Ghana",
  "Verified WhatsApp seller — same number, every order",
  "48-hour hassle-free size exchange, no questions asked",
  "Every pair inspected before dispatch — or your money back",
];

export function AboutAtelier() {
  return (
    <section
      id="about"
      className="border-t border-border bg-foreground text-background"
    >
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          {/* ── Left column: brand story ── */}
          <Reveal>
            <div className="flex flex-col gap-6">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-background/50">
                  The Selection
                </p>
                <h2 className="mt-3 font-serif text-[28px] leading-[1.08] tracking-tight sm:text-[40px]">
                  Curated with precision.
                  <br />Driven by standards.
                </h2>
              </div>

              <div className="space-y-4 text-sm leading-relaxed text-background/70">
                <p>
                  Finesse Loafers was founded in Kumasi by a team of shoe enthusiasts who believed that
                  premium leather footwear shouldn't require a flight to Milan or high import markups.
                  Instead of establishing a manufacturing setup, we focus on curating each silhouette
                  from trusted, high-caliber international sources that meet strict benchmarks for leather
                  quality, fit, and construction.
                </p>
                <p>
                  We know the reputation online vendors have in Ghana. We've seen it too — the
                  blurry photos, the WhatsApp numbers that go quiet after payment, the shoes that
                  look nothing like the listing. That's exactly why we operate differently: every
                  order is confirmed in writing on WhatsApp before a single pesewa changes hands, and
                  every pair is individually inspected in Kumasi and verified before shipping.
                </p>
                <p>
                  We are selective curators, and we stand behind the quality of every single pair we ship.
                  We handle the vetting and verification so you get the best without the risk.
                </p>
              </div>

              {/* Credentials checklist */}
              <ul className="mt-2 space-y-3">
                {CREDENTIALS.map((c) => (
                  <li key={c} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-background/30 text-background/60">
                      <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                    </span>
                    <span className="text-[13px] leading-snug text-background/75">{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* ── Right column: stats + location ── */}
          <Reveal delay={120}>
            <div className="flex flex-col gap-8">
              {/* Stat wall */}
              <div className="grid grid-cols-3 divide-x divide-background/10 border border-background/10">
                {STATS.map((s) => (
                  <div key={s.label} className="flex flex-col items-center gap-1 px-4 py-8 sm:px-6">
                    <span className="font-serif text-[32px] leading-none tracking-tight text-background sm:text-[40px]">
                      {s.value}
                    </span>
                    <span className="text-center text-[10px] font-medium uppercase tracking-[0.2em] text-background/50">
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Location callout */}
              <div className="flex flex-col gap-5 border border-background/10 p-6 sm:p-8">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-background/40"
                    strokeWidth={1.5}
                  />
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-background/50">
                      Our Location
                    </p>
                    <p className="mt-1 font-serif text-lg leading-snug text-background">
                      Kumasi, Ashanti Region
                    </p>
                    <p className="mt-1 text-[13px] leading-relaxed text-background/60">
                      Office visits by appointment. WhatsApp us to schedule a fitting.
                    </p>
                  </div>
                </div>

                <div className="border-t border-background/10 pt-5">
                  <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-background/50">
                    Business Hours
                  </p>
                  <div className="mt-2 space-y-1 text-[13px] text-background/60">
                    <p>Monday – Friday: 9 am – 6 pm</p>
                    <p>Saturday: 10 am – 4 pm</p>
                    <p>WhatsApp responses within 1 hour during business hours</p>
                  </div>
                </div>

                <a
                  href="https://wa.me/233240000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex w-full items-center justify-center border border-background/20 px-5 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-background transition-colors hover:bg-background/10"
                >
                  Message Us on WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
