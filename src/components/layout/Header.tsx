import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, ShoppingBag } from "lucide-react";
import { BRAND_NAME } from "@/lib/constants";
import { useCart } from "@/hooks/useCart";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItems, isOpen: isCartOpen, openCart } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between px-5 sm:h-16 sm:px-8">
        <Link to="/" className="font-sans font-extrabold uppercase tracking-tight text-base sm:text-lg">
          {BRAND_NAME}
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 lg:flex">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `font-sans text-[11px] font-extrabold uppercase tracking-tight transition-colors hover:text-accent ${
                isActive ? "text-accent" : "text-foreground/70"
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/collection"
            className={({ isActive }) =>
              `font-sans text-[11px] font-extrabold uppercase tracking-tight transition-colors hover:text-accent ${
                isActive ? "text-accent" : "text-foreground/70"
              }`
            }
          >
            Collection
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `font-sans text-[11px] font-extrabold uppercase tracking-tight transition-colors hover:text-accent ${
                isActive ? "text-accent" : "text-foreground/70"
              }`
            }
          >
            About & Policies
          </NavLink>
          <Link
            to="/#reviews"
            className="font-sans text-[11px] font-extrabold uppercase tracking-tight text-foreground/70 transition-colors hover:text-accent"
          >
            Reviews
          </Link>
        </nav>

        {/* Right Actions / Cart & Mobile Menu */}
        <div className="flex items-center gap-2.5 sm:gap-4">
          <span className="hidden md:inline-flex items-center gap-2 border border-border px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-foreground/80 sm:text-[11px]">
            <span className="relative inline-flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-600" />
            </span>
            <span>Nationwide Active</span>
          </span>

          {/* Cart Drawer Trigger */}
          <button
            id="cart-drawer-trigger"
            onClick={openCart}
            aria-label={`Open shopping bag (${totalItems} items)`}
            aria-haspopup="dialog"
            aria-expanded={isCartOpen}
            aria-controls="shopping-bag-dialog"
            className="relative inline-flex h-9 items-center gap-2 border border-border px-3 text-xs font-semibold uppercase tracking-wider text-foreground hover:border-foreground hover:bg-secondary/40 transition-colors cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4 text-accent" />
            <span className="hidden sm:inline">Bag</span>
            <span className="inline-flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-foreground px-1 text-[10px] font-bold text-background">
              {totalItems}
            </span>
          </button>

          {/* Hamburger toggle button */}
          <button
            id="mobile-menu-trigger"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-haspopup="dialog"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-dialog"
            className="inline-flex h-9 w-9 items-center justify-center border border-border text-foreground/80 hover:text-foreground hover:border-foreground transition-colors lg:hidden cursor-pointer"
          >
            <Menu className="h-4.5 w-4.5" />
          </button>
        </div>
      </div>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </header>
  );
}
