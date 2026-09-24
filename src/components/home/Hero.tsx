import { Link } from "react-router-dom";
import heroImg from "@/assets/hero-new.webp";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate min-h-[90vh] md:min-h-screen w-full overflow-hidden"
    >
      {/* Full-bleed hero image */}
      <img
        src={heroImg}
        alt="Finesse Loafers editorial — premium leather loafer"
        width={1600}
        height={1100}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Dark transparent overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content: centred over the overlay */}
      <div className="relative z-10 flex h-full min-h-[90vh] md:min-h-screen flex-col items-center justify-center gap-8 px-6 text-center">
        <div className="flex flex-col items-center gap-4">
          <p className="fade-in-up font-sans text-[11px] font-semibold uppercase tracking-[0.32em] text-white/70">
            Premium Leather Loafers · Nationwide Dispatch
          </p>
          <h1
            className="fade-in-up font-sans font-extrabold uppercase tracking-tight text-white"
            style={{
              fontSize: "clamp(2.5rem, 6vw, 5.5rem)",
              lineHeight: 0.95,
              animationDelay: "80ms",
            }}
          >
            FINESSE LOAFERS
          </h1>
          <p
            className="fade-in-up max-w-md font-sans font-normal text-white/75"
            style={{
              fontSize: "clamp(0.9rem, 1.2vw, 1.1rem)",
              animationDelay: "160ms",
            }}
          >
            Curated for distinction. Crafted in 100% genuine leather. Delivered across all 16 regions.
          </p>
        </div>

        {/* CTA */}
        <Link
          to="/collection"
          className="fade-in-up inline-flex items-center gap-3 border border-white bg-white px-10 py-4 font-sans text-xs font-bold uppercase tracking-[0.28em] text-foreground transition-all duration-200 hover:bg-transparent hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          style={{ animationDelay: "240ms" }}
        >
          Shop the Collection
        </Link>
      </div>
    </section>
  );
}
