import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { X, ArrowRight, MessageCircle, ShoppingBag } from "lucide-react";
import { BRAND_NAME, VENDOR_WHATSAPP, SOCIAL_LINKS } from "@/lib/constants";
import { useCart } from "@/hooks/useCart";
import { useDialogAccessibility } from "@/hooks/useDialogAccessibility";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const { totalItems } = useCart();

  // Keep the element mounted so the exit animation can play;
  // only unmount after the transition has fully completed.
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const { dialogRef, initialFocusRef } = useDialogAccessibility(isOpen && mounted, onClose, "mobile-menu-trigger");

  useEffect(() => {
    if (isOpen) {
      setMounted(true);
      // Two nested RAFs: first ensures the element is painted at
      // translateX(100%), the second flips visible so the transition runs.
      const raf1 = requestAnimationFrame(() => {
        const raf2 = requestAnimationFrame(() => setVisible(true));
        return () => cancelAnimationFrame(raf2);
      });
      return () => cancelAnimationFrame(raf1);
    } else {
      setVisible(false);
      // Unmount after the 500 ms slide-out finishes
      const t = setTimeout(() => setMounted(false), 500);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop — fades in / out */}
      <div
        className="fixed inset-0 bg-black/60 transition-opacity duration-500"
        style={{ opacity: visible ? 1 : 0 }}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-out panel — translates from right */}
      <div
        ref={dialogRef}
        id="mobile-navigation-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobile-navigation-title"
        className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xs flex-col justify-between bg-background border-l border-border p-6 shadow-2xl"
        style={{
          transform: visible ? "translateX(0)" : "translateX(100%)",
          transition: "transform 500ms cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <div>
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border pb-5">
            <Link
              id="mobile-navigation-title"
              to="/"
              onClick={onClose}
              className="font-serif text-base tracking-[0.2em] font-semibold uppercase text-foreground"
            >
              {BRAND_NAME}
            </Link>
            <button
              ref={initialFocusRef}
              onClick={onClose}
              aria-label="Close menu"
              className="p-1.5 text-foreground/70 hover:text-foreground transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="mt-8 flex flex-col gap-5">
            <NavLink
              to="/"
              end
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center justify-between text-sm font-semibold uppercase tracking-[0.2em] transition-colors py-1 ${
                  isActive ? "text-accent" : "text-foreground hover:text-accent"
                }`
              }
            >
              <span>Home</span>
              <ArrowRight className="h-4 w-4 opacity-60" />
            </NavLink>

            <NavLink
              to="/collection"
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center justify-between text-sm font-semibold uppercase tracking-[0.2em] transition-colors py-1 ${
                  isActive ? "text-accent" : "text-foreground hover:text-accent"
                }`
              }
            >
              <span>Collection</span>
              <ArrowRight className="h-4 w-4 opacity-60" />
            </NavLink>

            <NavLink
              to="/about"
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center justify-between text-sm font-semibold uppercase tracking-[0.2em] transition-colors py-1 ${
                  isActive ? "text-accent" : "text-foreground hover:text-accent"
                }`
              }
            >
              <span>About &amp; Policies</span>
              <ArrowRight className="h-4 w-4 opacity-60" />
            </NavLink>

            <Link
              to="/#reviews"
              onClick={onClose}
              className="flex items-center justify-between text-sm font-semibold uppercase tracking-[0.2em] text-foreground hover:text-accent transition-colors py-1"
            >
              <span>Reviews</span>
              <ArrowRight className="h-4 w-4 opacity-60" />
            </Link>

            <NavLink
              to="/cart"
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center justify-between text-sm font-semibold uppercase tracking-[0.2em] transition-colors py-1 border-t border-border/60 pt-4 ${
                  isActive ? "text-accent" : "text-foreground hover:text-accent"
                }`
              }
            >
              <span className="flex items-center gap-2">
                <ShoppingBag className="h-4 w-4 text-accent" />
                Shopping Bag
              </span>
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-foreground px-1.5 text-[11px] font-bold text-background">
                {totalItems}
              </span>
            </NavLink>
          </nav>
        </div>

        {/* Footer / Status */}
        <div className="border-t border-border pt-6 space-y-4">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>Nationwide Dispatch Active</span>
          </div>

          <a
            href={`https://wa.me/${VENDOR_WHATSAPP}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 border border-foreground bg-foreground px-4 py-3 text-xs font-medium uppercase tracking-[0.2em] text-background transition-colors hover:bg-accent hover:border-accent"
          >
            <MessageCircle className="h-4 w-4" />
            Contact WhatsApp
          </a>

          <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground pt-2">
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              Instagram
            </a>
            <span>&middot;</span>
            <a
              href={SOCIAL_LINKS.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              TikTok
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
