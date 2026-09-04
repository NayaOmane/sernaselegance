import heroImg from "@/assets/hero-new.webp";

const NAV_LINKS = [
  { label: "POLICIES", targetId: "how-it-works" },
  { label: "COLLECTIONS", targetId: "collection" },
  { label: "REVIEWS", targetId: "reviews" },
  { label: "ABOUT", targetId: "about" },
];

const VALUE_POINTS = [
  {
    text: "Curated from premium sources using 100% genuine leather.",
  },
  {
    text: "Dispatched via premium courier across all 16 regions.",
  },
  {
    text: "Effortless exchanges within 48 hours of receipt.",
  },
];

export function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="top"
      className="relative isolate min-h-[90vh] md:min-h-screen w-full overflow-hidden bg-white text-foreground flex flex-col justify-between"
    >
      {/* Full-Bleed Perfectly Centered Background Hero Image */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none flex items-center justify-center">
        <img
          src={heroImg}
          alt="Finesse Loafers editorial - premium leather loafer on chrome table"
          width={1600}
          height={1100}
          fetchPriority="high"
          className="h-full w-full object-cover object-center"
        />
        {/* Subtle gradient overlay on mobile for pristine text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/75 to-transparent md:from-white/65 md:via-transparent" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14 pt-10 sm:pt-14 lg:pt-16 pb-12 sm:pb-16 lg:pb-20">
        {/* Top-Left Section: Title, Subtitle, and Nav Links */}
        <div className="max-w-xl flex flex-col items-start">
          {/* Brand Title */}
          <h1
            className="fade-in-up font-sans font-extrabold uppercase tracking-tight text-foreground"
            style={{
              fontSize: "clamp(2.25rem, 5.5vw, 5.25rem)",
              lineHeight: 0.95,
              animationDelay: "100ms",
            }}
          >
            FINESSE LOAFERS
          </h1>

          {/* Subtitle */}
          <p
            className="fade-in-up mt-3 font-sans font-normal text-foreground/80"
            style={{
              fontSize: "clamp(0.85rem, 1.15vw, 1.05rem)",
              animationDelay: "180ms",
            }}
          >
            Premium loafers curated for distinction. Delivered nationwide.
          </p>

          {/* Navigation Links */}
          <nav
            className="fade-in-up mt-8 sm:mt-10 lg:mt-12 flex flex-col gap-2.5 sm:gap-3.5"
            style={{ animationDelay: "260ms" }}
            aria-label="Hero navigation"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.targetId)}
                className="group w-fit text-left font-sans font-extrabold uppercase tracking-tight text-foreground transition-all duration-200 hover:text-accent hover:translate-x-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                style={{
                  fontSize: "clamp(1.5rem, 3.2vw, 2.75rem)",
                  lineHeight: 1.05,
                }}
              >
                <span className="relative inline-block">
                  {link.label}
                  <span className="absolute left-0 -bottom-0.5 h-[2px] w-0 bg-accent transition-all duration-300 group-hover:w-full" />
                </span>
              </button>
            ))}
          </nav>
        </div>

        {/* Bottom Value Proposition Row */}
        <div
          className="fade-in-up mt-16 sm:mt-24 md:mt-28 lg:mt-36 pt-6 border-t border-border/40 sm:border-0 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-8 lg:gap-12 max-w-5xl"
          style={{ animationDelay: "360ms" }}
        >
          {VALUE_POINTS.map((point, index) => (
            <div key={index} className="flex flex-col justify-end">
              <p
                className="font-sans font-normal text-foreground/85 leading-relaxed"
                style={{
                  fontSize: "clamp(0.8125rem, 0.95vw, 0.95rem)",
                }}
              >
                {point.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
