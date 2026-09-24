import { FileCheck, RefreshCw, Truck, CreditCard, ShieldAlert, Sparkles, Phone, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { BRAND_NAME, MOMO_DETAILS, VENDOR_WHATSAPP } from "@/lib/constants";
import { Reveal } from "@/components/ui/Reveal";

export function TermsPage() {
  const lastUpdated = "September 2026";

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header / Hero Banner */}
      <section className="border-b border-border bg-secondary/30 py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <Reveal>
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 border border-border/80 bg-background px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-muted-foreground mb-4">
                <FileCheck className="h-3.5 w-3.5 text-accent" />
                <span>Customer Agreement</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-foreground">
                Terms of Service
              </h1>
              <p className="mt-4 font-sans text-sm sm:text-base text-muted-foreground leading-relaxed">
                Welcome to {BRAND_NAME}. These Terms of Service govern all orders, payments, deliveries, and size exchange policies across our footwear collections.
              </p>
              <div className="mt-6 flex items-center gap-4 text-xs text-muted-foreground">
                <span>Effective Date: <strong>{lastUpdated}</strong></span>
                <span>•</span>
                <span>Jurisdiction: <strong>Republic of Ghana</strong></span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Main Content Body */}
      <section className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-12 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Table of Contents / Sticky Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 border border-border bg-card p-6 shadow-sm">
              <h3 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-foreground mb-4">
                Terms Index
              </h3>
              <nav className="space-y-2 text-xs font-medium text-muted-foreground">
                <a href="#acceptance" className="block py-1 hover:text-foreground transition-colors">
                  1. Acceptance of Terms
                </a>
                <a href="#craft" className="block py-1 hover:text-foreground transition-colors">
                  2. Genuine Leather &amp; Sizing
                </a>
                <a href="#ordering" className="block py-1 hover:text-foreground transition-colors">
                  3. Order Placement &amp; Handoff
                </a>
                <a href="#pricing-payment" className="block py-1 hover:text-foreground transition-colors">
                  4. Pricing &amp; MoMo Payment
                </a>
                <a href="#fulfillment" className="block py-1 hover:text-foreground transition-colors">
                  5. Delivery &amp; Preorder Timelines
                </a>
                <a href="#exchange-policy" className="block py-1 hover:text-foreground transition-colors">
                  6. 48-Hour Size Exchange Policy
                </a>
                <a href="#cancellations" className="block py-1 hover:text-foreground transition-colors">
                  7. Cancellations &amp; Returns
                </a>
                <a href="#governing-law" className="block py-1 hover:text-foreground transition-colors">
                  8. Governing Law
                </a>
              </nav>

              <div className="mt-8 border-t border-border pt-6">
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Need direct assistance with an exchange or payment inquiry?
                </p>
                <a
                  href={`https://wa.me/${VENDOR_WHATSAPP}?text=${encodeURIComponent("Hello Finesse Loafers, I have a question regarding terms and orders.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 border border-foreground bg-foreground px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-background hover:bg-accent hover:border-accent transition-colors"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>Contact Sales Concierge</span>
                </a>
              </div>
            </div>
          </aside>

          {/* Detailed Terms Sections */}
          <div className="lg:col-span-8 space-y-12 text-sm leading-relaxed text-foreground/90">
            {/* Section 1 */}
            <section id="acceptance" className="scroll-mt-28 space-y-4">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-foreground">
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing this website, configuring custom shoe selections in your shopping bag, or submitting an order to our official WhatsApp line, you acknowledge and agree to be bound by these Terms of Service. If you do not agree with any provision stated herein, we ask that you do not finalize your order.
              </p>
            </section>

            {/* Section 2 */}
            <section id="craft" className="scroll-mt-28 space-y-4">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-foreground">
                2. Genuine Leather &amp; Sizing Standard
              </h2>
              <p>
                {BRAND_NAME} loafers are handcrafted with genuine top-grain and natural leather materials.
              </p>
              <ul className="list-disc pl-5 space-y-2 text-foreground/85">
                <li>
                  <strong>Natural Variations:</strong> Because genuine leather is an organic material, slight variations in grain texture, subtle shading, or surface markings are hallmarks of authenticity rather than manufacturing defects.
                </li>
                <li>
                  <strong>Sizing Range:</strong> All pieces are manufactured in European standard sizing (<strong>EU 37 to EU 45</strong>). Sizing conversion recommendations provided on product pages are accurate guidelines. If you are between sizes or have wide feet, our concierge is available to advise before dispatch.
                </li>
              </ul>
            </section>

            {/* Section 3 */}
            <section id="ordering" className="scroll-mt-28 space-y-4">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-foreground">
                3. Order Placement &amp; Direct Concierge Handoff
              </h2>
              <p>
                Our store employs a high-touch direct communication model:
              </p>
              <div className="space-y-3">
                <p>
                  1. You select your preferred loafer silhouette, size (EU 37–45), colorway, and enter your delivery address details.
                </p>
                <p>
                  2. Clicking &ldquo;Request via WhatsApp&rdquo; or &ldquo;Complete Checkout via WhatsApp&rdquo; compiles your order parameters into an official dispatch request sent directly to our verified vendor number (<strong>+233 54 530 8130</strong>).
                </p>
                <p>
                  3. An order is formally confirmed and reserved once verified by our customer care team and after payment advice is received.
                </p>
              </div>
            </section>

            {/* Section 4 */}
            <section id="pricing-payment" className="scroll-mt-28 space-y-4">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-foreground">
                4. Pricing &amp; Mobile Money (MoMo) Payment Policy
              </h2>
              <p>
                All prices on this website are listed in <strong>Ghana Cedis (GHS)</strong>. We reserve the right to adjust catalog pricing without prior notice; however, active orders confirmed prior to a price update will be honored at the quoted rate.
              </p>
              <div className="border border-border p-5 bg-secondary/15 space-y-3">
                <div className="flex items-center gap-2 text-foreground font-bold text-xs uppercase tracking-wider">
                  <CreditCard className="h-4 w-4 text-accent" />
                  <span>Official Payment Credentials</span>
                </div>
                <p className="text-xs text-foreground/80 leading-relaxed">
                  Payments are accepted strictly via verified Mobile Money transfer to:
                </p>
                <div className="bg-background border border-border p-3 text-xs space-y-1 font-mono">
                  <p><strong>Account Name:</strong> {MOMO_DETAILS.name}</p>
                  <p><strong>MoMo Number:</strong> {MOMO_DETAILS.formattedNumber}</p>
                </div>
                <p className="text-xs text-muted-foreground">
                  <strong>Important:</strong> Never send payments to unauthorized third-party numbers. Full payment confirmation (with a screenshot of the telecommunication provider&rsquo;s confirmation SMS or receipt advice) is required prior to parcel dispatch.
                </p>
              </div>
            </section>

            {/* Section 5 */}
            <section id="fulfillment" className="scroll-mt-28 space-y-4">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-foreground">
                5. Delivery &amp; Preorder Production Timelines
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="border border-border p-5 bg-card">
                  <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider text-foreground mb-2">
                    <Truck className="h-4 w-4 text-accent" />
                    <span>In-Stock Deliveries</span>
                  </div>
                  <ul className="text-xs text-muted-foreground space-y-1.5">
                    <li>• <strong>Greater Accra:</strong> 24 to 48 hours.</li>
                    <li>• <strong>Kumasi &amp; Other Regions:</strong> 48 to 72 hours.</li>
                    <li>• Dispatched across all 16 Ghana administrative regions.</li>
                    <li>• Delivery courier fee is borne by the customer upon handoff.</li>
                  </ul>
                </div>
                <div className="border border-border p-5 bg-card">
                  <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider text-foreground mb-2">
                    <Sparkles className="h-4 w-4 text-accent" />
                    <span>Preorder Colorways</span>
                  </div>
                  <ul className="text-xs text-muted-foreground space-y-1.5">
                    <li>• Non-black custom leather colorways are bespoke preorders.</li>
                    <li>• <strong>Production &amp; Logistics Window:</strong> 8 to 12 weeks.</li>
                    <li>• Regular WhatsApp status updates provided by our concierge.</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 6 */}
            <section id="exchange-policy" className="scroll-mt-28 space-y-4">
              <div className="flex items-center gap-2">
                <RefreshCw className="h-5 w-5 text-accent" />
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-foreground">
                  6. 48-Hour Size Exchange Policy
                </h2>
              </div>
              <p>
                We want every pair of Finesse Loafers to fit you impeccably. To guarantee peace of mind, we provide a <strong>48-Hour Size Exchange Guarantee</strong> subject to the following criteria:
              </p>
              <ul className="space-y-2.5 pl-2">
                <li className="flex items-start gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  <span>
                    <strong>Notification Window:</strong> You must notify our customer care team via WhatsApp within <strong>48 hours of parcel receipt</strong> if you require a size swap (EU 37 to 45).
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  <span>
                    <strong>Condition of Footwear:</strong> Shoes must be in 100% unworn, brand new condition with zero creasing on the vamp, scuffs on the outsole, or interior markings. All original dust bags, tags, and packaging must be intact.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  <span>
                    <strong>Exchange Logistics:</strong> Courier transport fees for exchanging sizes are covered by the customer, except in the rare event of a verified manufacturing defect.
                  </span>
                </li>
              </ul>
            </section>

            {/* Section 7 */}
            <section id="cancellations" className="scroll-mt-28 space-y-4">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-foreground">
                7. Cancellations &amp; Returns
              </h2>
              <p>
                <strong>In-Stock Orders:</strong> Can be modified or cancelled prior to parcel handoff to the regional dispatch driver. Once the parcel is in transit, the order is subject to our 48-hour size exchange protocol.
              </p>
              <p>
                <strong>Pre-Order Reservations:</strong> Because bespoke preorder colorways are committed directly to factory material allocation and artisan crafting, pre-order payments are non-refundable once production has commenced.
              </p>
            </section>

            {/* Section 8 */}
            <section id="governing-law" className="scroll-mt-28 space-y-4 border-t border-border pt-8">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-foreground">
                8. Governing Law &amp; Dispute Resolution
              </h2>
              <p>
                These Terms of Service and any contractual transactions undertaken with {BRAND_NAME} shall be governed by and construed in accordance with the <strong>laws of the Republic of Ghana</strong>. Any disputes arising in connection with orders shall first be addressed amicably through our direct customer service concierge.
              </p>
            </section>

            {/* Navigation back to Privacy or Shop */}
            <div className="border-t border-border pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <Link
                to="/privacy-policy"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-foreground hover:text-accent transition-colors"
              >
                <span>Read Privacy Policy</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/collection"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent hover:underline"
              >
                <span>Return to Loafer Collection</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
