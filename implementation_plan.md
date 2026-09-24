# SPA Refactor — Phased Implementation Plan

## Execution Approach
Each phase is a self-contained chunk that builds on the previous. After each phase, the app should **compile and render correctly** so you can verify before moving on.

---

## Phase 1 — Foundation: Routing Shell + Data Layer Split + Asset Cleanup
> **Goal:** Installable routing, restructured folders, split data modules. The app works identically but now has proper URL-based navigation instead of scroll anchors.

**Work:**
1. Install `react-router-dom`
2. Rename asset files from ChatGPT timestamps → semantic slugs (e.g. `aurelius.webp`)
3. Split `lib/lookbook.ts` → `lib/constants.ts`, `lib/products.ts`, `lib/testimonials.ts`, `lib/utils.ts`
4. Restructure `components/` into `components/layout/`, `components/product/`, `components/ui/`
5. Create `pages/HomePage.tsx` (current App content), `pages/CollectionPage.tsx`, `pages/AboutPage.tsx`, `pages/NotFoundPage.tsx`
6. Set up `App.tsx` as Router shell with `<Layout>` (Header + Outlet + Footer)
7. Convert Header nav from `scrollTo()` → `<Link>` / `<NavLink>`
8. Add scroll-to-top on route change
9. Move existing `Hero`, `NewPieces`, `Testimonials` into HomePage
10. Move `Collection` + filters into CollectionPage
11. Move `AboutAtelier` + `HowItWorks` into AboutPage

**Result:** Multi-page SPA with `/`, `/collection`, `/about`, and `404`. Same visual design, real URLs.

---

## Phase 2 — Product Detail Page + Mobile Navigation
> **Goal:** Individual product pages and functional mobile nav.

**Work:**
1. Create `pages/ProductDetailPage.tsx` at route `/collection/:productId`
2. Product gallery, size/color selectors, "Add to Cart" button (wired in Phase 3)
3. Extract `SizeSelector` and `ColorSelector` as reusable components
4. `ProductCard` links to PDP instead of opening modal
5. `MobileMenu.tsx` — hamburger slide-out for Header on small screens
6. Per-page `<title>` tags via `react-helmet-async` or React Router's built-in meta

**Result:** Every product has a shareable URL. Mobile users can navigate.

---

## Phase 3 — Cart System
> **Goal:** Add-to-cart, cart drawer, cart page, localStorage persistence.

**Work:**
1. `context/CartContext.tsx` — global cart state with `useReducer`
2. `hooks/useCart.ts` — convenience hook wrapping context
3. `CartDrawer.tsx` — slide-out mini cart from Header icon
4. `pages/CartPage.tsx` — full cart review with quantity controls
5. Cart badge on Header
6. "Add to Cart" wired on PDP and ProductCard
7. Persist cart to `localStorage`, hydrate on mount

**Result:** Users can browse, add items, review cart. No payment yet — just "Proceed to Checkout" leading to a placeholder.

---

## Phase 4 — Unified All-in-One Checkout Page [COMPLETED]
> **Goal:** A single checkout page (`/checkout`) combining the ordered cart items review and the complete delivery details form into one cohesive view—no multi-page redirects or separated steps.

**Completed Work:**
1. `pages/CheckoutPage.tsx` — Unified 1-page layout combining ordered cart item controls and delivery information form.
2. `components/checkout/DeliveryForm.tsx` — Full recipient information form (name, phone, whatsapp, email, region, city, address, notes) with Zod validation.
3. `components/checkout/CheckoutItemsList.tsx` — Line-item review with inline quantity adjustments, removal, and line totals.
4. `components/checkout/CheckoutOrderSummary.tsx` — Sticky order summary with subtotal, courier info, trust badges, and validation action.
5. Added `/checkout` route in `App.tsx` and wired "Proceed to Checkout" from `CartDrawer`, `CartPage`, and "Buy Now" on `ProductDetailPage`.
6. Deleted legacy `OrderModal.tsx`.

**Result:** Streamlined 1-page checkout experience where customers see their ordered items and fill delivery information on the same page.

---

## Phase 5 — Paystack Payment Integration
> **Goal:** Wire real payments via Paystack inline popup.

**Work:**
1. Install `@paystack/inline-js`
2. `.env` setup for `VITE_PAYSTACK_PUBLIC_KEY`
3. `lib/paystack.ts` — config, amount conversion (GHS → pesewas)
4. `hooks/usePaystack.ts` — wraps `PaystackPop.newTransaction()`
5. `PaystackButton.tsx` — triggers popup on checkout
6. `pages/OrderConfirmationPage.tsx` — success page with reference number
7. Remove all WhatsApp/MoMo references from content (HowItWorks, AboutAtelier, etc.)
8. Update "How It Works" steps to reflect new Paystack flow

**Result:** End-to-end purchase flow: browse → cart → checkout → pay → confirmation.

---

## Phase 6 — Polish + Extras
> **Goal:** Quality-of-life features and production readiness.

**Work (pick from):**
- Wishlist (localStorage-based)
- Size guide modal/page
- Loading skeletons for page transitions
- SEO meta tags per route
- Cloudflare Pages deploy config
- Neon DB integration if order persistence is needed
- Remove dead CSS tokens (sidebar variables, etc.)

---

## Notes
- **Hosting:** Cloudflare Pages (static SPA deploy with `_redirects` for client-side routing)
- **Database:** Neon DB available if order persistence / backend verification is needed later
- **Payment:** Paystack integration deferred to Phase 5 — you'll provide keys when ready
- **Verification:** I won't start dev servers or open browsers — you handle that after each phase

---

> [!IMPORTANT]
> **Ready to start Phase 1?** This is the largest foundational chunk — routing, folder restructure, data split, and asset renaming. Everything after builds on top of it cleanly.
