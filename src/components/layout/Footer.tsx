import { Link } from "react-router-dom";
import { BRAND_NAME, SOCIAL_LINKS } from "@/lib/constants";

import { InstagramIcon, TikTokIcon } from "@/components/ui/SocialIcons";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-6 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-14">
        <div>
          <Link to="/" className="font-sans font-bold text-sm tracking-[0.2em] uppercase text-foreground hover:text-accent transition-colors">
            {BRAND_NAME}
          </Link>
          <p className="mt-1 font-sans text-xs text-muted-foreground">
            Curated footwear and fashion. Delivered across Ghana.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 sm:gap-6 font-sans text-xs uppercase tracking-wider text-muted-foreground">
          <Link to="/collection" className="hover:text-foreground transition-colors">
            Collection
          </Link>
          <Link to="/about" className="hover:text-foreground transition-colors">
            About
          </Link>
          <Link to="/privacy-policy" className="hover:text-foreground transition-colors">
            Privacy
          </Link>
          <Link to="/terms-of-service" className="hover:text-foreground transition-colors">
            Terms
          </Link>
          <Link to="/refund-policy" className="hover:text-foreground transition-colors">
            Refunds
          </Link>
          <a
            href={SOCIAL_LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-foreground transition-colors"
          >
            <InstagramIcon className="h-4 w-4" />
            Instagram
          </a>
          <a
            href={SOCIAL_LINKS.tiktok}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-foreground transition-colors"
          >
            <TikTokIcon className="h-4 w-4" />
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
