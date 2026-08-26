import { BRAND_NAME, SOCIAL_LINKS } from "@/lib/lookbook";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-6 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-14">
        <div>
          <p className="font-sans font-bold text-sm tracking-[0.2em] uppercase text-foreground">{BRAND_NAME}</p>
          <p className="mt-1 font-sans text-xs text-muted-foreground">
            Curated premium footwear in beige & brown tones. Delivered across Ghana.
          </p>
        </div>

        <div className="flex items-center gap-6 font-sans text-xs uppercase tracking-wider text-muted-foreground">
          <a
            href={SOCIAL_LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            Instagram
          </a>
          <a
            href={SOCIAL_LINKS.tiktok}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            TikTok
          </a>
          <span className="text-[11px] text-muted-foreground/80">
            © {new Date().getFullYear()} {BRAND_NAME}.
          </span>
        </div>
      </div>
    </footer>
  );
}
