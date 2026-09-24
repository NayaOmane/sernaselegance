import { useEffect, useRef } from "react";
import { Scissors, Truck, RefreshCcw, ShieldCheck, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal } from "./Reveal";
import qualityVideo from "@/assets/quality_loafers.webm";

const PILLARS = [
  {
    icon: Scissors,
    title: "100% Genuine Leather",
    sub: "Every pair is handcrafted from curated full-grain leather, built to develop a rich patina over time.",
  },
  {
    icon: Truck,
    title: "Nationwide Express Dispatch",
    sub: "Direct courier delivery across all 16 regions in Ghana with order tracking and WhatsApp updates.",
  },
  {
    icon: RefreshCcw,
    title: "48-Hour Size Exchange",
    sub: "If the fit isn't right, easily exchange sizes within 48 hours of receipt. Zero hassle.",
  },
];

export function ValueRibbons() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {
              // Ignore autoplay restrictions if thrown
            });
          } else {
            video.pause();
          }
        });
      },
      {
        threshold: 0.35,
      }
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
    };
  }, []);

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
                  Craftsmanship &amp; Standards
                </p>
              </div>
              <h2
                className="font-sans font-extrabold uppercase tracking-tight text-foreground"
                style={{
                  fontSize: "clamp(1.75rem, 3.2vw, 2.75rem)",
                  lineHeight: 1.05,
                }}
              >
                Built Without Compromise.
              </h2>
              <p className="font-sans text-sm leading-relaxed text-muted-foreground mt-1">
                Precision construction, artisanal hand-stitching, and unmatched comfort in every step.
              </p>
            </div>

            <Link
              to="/collection"
              className="hidden sm:inline-flex items-center gap-1.5 border border-border px-4 py-2.5 text-xs uppercase font-medium tracking-wider text-foreground hover:border-foreground hover:bg-foreground hover:text-background transition-all shrink-0"
            >
              Explore Craft
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        {/* Editorial Split Grid: Video Showcase + Value Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          
          {/* Video Showcase (7 Columns) */}
          <Reveal className="lg:col-span-7 flex flex-col">
            <div className="relative h-full min-h-[300px] sm:min-h-[420px] lg:min-h-[480px] w-full overflow-hidden border border-border bg-secondary/30 flex items-center justify-center">
              <video
                ref={videoRef}
                src={qualityVideo}
                muted
                loop
                playsInline
                preload="metadata"
                className="h-full w-full object-cover"
              />
              
              {/* Overlay Gradient & Badge */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
              
              <div className="absolute top-4 left-4 sm:top-6 sm:left-6">
                <span className="inline-flex items-center gap-2 bg-background/90 backdrop-blur-sm border border-border px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-foreground shadow-sm">
                  <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
                  Master Finish
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex items-end justify-between text-white">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] font-semibold text-white/80">
                    Material Focus
                  </p>
                  <p className="font-sans font-bold text-sm sm:text-base tracking-tight text-white mt-0.5">
                    Full-Grain Leather Artisanal Quality
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Pillars List (5 Columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4 sm:gap-5">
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

      </div>
    </section>
  );
}
