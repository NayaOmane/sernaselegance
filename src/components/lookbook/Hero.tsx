import heroImg from "@/assets/hero-2.png";

export function Hero() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <section id="top" className="relative isolate">
      <div className="relative h-[78vh] min-h-[560px] w-full overflow-hidden sm:h-[88vh]">
        <img
          src={heroImg}
          alt="Premium leather loafers displayed in editorial light"
          width={1600}
          height={1100}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/30 to-black/60" />
        <div className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-end px-5 pb-12 sm:px-10 sm:pb-20">
          <div className="max-w-2xl text-[#FBF9F6]">
            <p className="fade-in-up text-[11px] font-medium uppercase tracking-[0.32em] opacity-90">
              Volume 01 — The Loafer Edit
            </p>
            <h1
              className="fade-in-up mt-4 font-serif text-[44px] leading-[1.02] tracking-tight sm:text-[72px] md:text-[88px]"
              style={{ animationDelay: "120ms" }}
            >
              The Art of the Stride.
            </h1>
            <p
              className="fade-in-up mt-5 max-w-md text-sm leading-relaxed opacity-90 sm:text-base"
              style={{ animationDelay: "240ms" }}
            >
              Premium loafers curated for distinction. Delivered nationwide.
            </p>
            <div
              className="fade-in-up mt-8 flex flex-col sm:flex-row gap-3"
              style={{ animationDelay: "360ms" }}
            >
              <button
                onClick={() => scrollTo("collection")}
                className="w-full sm:w-auto inline-flex items-center justify-center bg-[#FBF9F6] px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                Browse Collection
              </button>
              <button
                onClick={() => scrollTo("how-it-works")}
                className="w-full sm:w-auto inline-flex items-center justify-center border border-[#FBF9F6]/70 px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#FBF9F6] transition-colors hover:border-[#FBF9F6] hover:bg-[#FBF9F6]/10"
              >
                How It Works
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
