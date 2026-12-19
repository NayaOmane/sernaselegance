import { Link } from "react-router-dom";
import { BRAND_NAME, SOCIAL_LINKS } from "@/lib/constants";
import { InstagramIcon, TikTokIcon } from "@/components/ui/SocialIcons";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background overflow-hidden">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-10 px-6 pt-12 pb-8 sm:px-10 lg:px-14">
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="font-sans text-xs text-muted-foreground">
            Curated footwear and fashion. Delivered across Ghana.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6 font-sans text-xs uppercase tracking-wider text-muted-foreground">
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
          </div>
        </div>

        <div className="w-full @container overflow-hidden">
          <Link
            to="/"
            className="block w-full text-center font-sans font-extrabold uppercase tracking-[-0.04em] leading-[0.85] text-foreground hover:text-accent transition-colors"
            style={{ fontSize: "clamp(3.5rem, 22cqi, 20rem)" }}
          >
            {BRAND_NAME}
          </Link>
        </div>

        <p className="text-center font-sans text-[11px] uppercase tracking-wider text-muted-foreground/80">
          © {new Date().getFullYear()} {BRAND_NAME}.
        </p>
      </div>
    </footer>
  );
}
