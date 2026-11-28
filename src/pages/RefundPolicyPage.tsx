import { useEffect } from "react";
import { RotateCcw, Clock, AlertCircle, CheckCircle2, Truck, ShieldCheck, Phone, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { BRAND_NAME, VENDOR_WHATSAPP } from "@/lib/constants";
import { Reveal } from "@/components/ui/Reveal";

export function RefundPolicyPage() {
  const lastUpdated = "September 2026";

  useEffect(() => {
    document.title = `Refund & Return Policy — ${BRAND_NAME}`;
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header / Hero Banner */}
      <section className="border-b border-border bg-secondary/30 py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <Reveal>
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 border border-border/80 bg-background px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-muted-foreground mb-4">
                <RotateCcw className="h-3.5 w-3.5 text-accent" />
                <span>Customer Guarantee &amp; Returns</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-foreground">
                Refund &amp; Return Policy
              </h1>
              <p className="mt-4 font-sans text-sm sm:text-base text-muted-foreground leading-relaxed">
                At {BRAND_NAME}, each pair of loafers undergoes rigorous quality inspection prior to dispatch. We stand firmly behind the accuracy of our fulfillment and guarantee resolution for any store-side discrepancies.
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
                Policy Navigation
              </h3>
              <nav className="space-y-2 text-xs font-medium text-muted-foreground">
                <a href="#eligibility" className="block py-1 hover:text-foreground transition-colors">
                  1. Return &amp; Refund Eligibility
                </a>
                <a href="#timeframe" className="block py-1 hover:text-foreground transition-colors">
                  2. 24-Hour Notice Window
                </a>
                <a href="#delivery-timelines" className="block py-1 hover:text-foreground transition-colors">
                  3. Delivery &amp; Dispatch Timelines
                </a>
                <a href="#resolution" className="block py-1 hover:text-foreground transition-colors">
                  4. Exchange &amp; Refund Process
                </a>
                <a href="#exclusions" className="block py-1 hover:text-foreground transition-colors">
                  5. Non-Refundable Situations
                </a>
                <a href="#contact" className="block py-1 hover:text-foreground transition-colors">
                  6. Contact &amp; Claim Submission
                </a>
              </nav>

              <div className="mt-8 border-t border-border pt-6">
                <p className="font-sans text-xs text-muted-foreground mb-3">
                  Need immediate help with your order?
                </p>
                <a
                  href={`https://wa.me/${VENDOR_WHATSAPP}?text=${encodeURIComponent("Hello! I have a question regarding an order return or refund.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 bg-foreground px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-background hover:bg-accent hover:text-foreground transition-colors"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>WhatsApp Concierge</span>
                </a>
              </div>
            </div>
          </aside>

          {/* Legal / Policy Copy */}
          <main className="lg:col-span-8 space-y-12 text-sm leading-relaxed text-muted-foreground">
            {/* Section 1 */}
            <div id="eligibility" className="scroll-mt-28 space-y-4 border-b border-border pb-10">
              <div className="flex items-center gap-2 text-foreground font-serif text-xl sm:text-2xl font-semibold">
                <ShieldCheck className="h-5 w-5 text-accent" />
                <h2>1. Return &amp; Refund Eligibility</h2>
              </div>
              <p>
                To maintain the highest hygiene, craftsmanship, and bespoke luxury standards, returns and full refunds are strictly honored when an error or discrepancy originates from our store’s fulfillment:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="border border-border/80 bg-secondary/20 p-4 space-y-2">
                  <div className="flex items-center gap-2 font-semibold text-foreground text-xs uppercase tracking-wider">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    Sizing Errors
                  </div>
                  <p className="text-xs">
                    If the size delivered does not match the confirmed shoe size on your official invoice/order receipt.
                  </p>
                </div>
                <div className="border border-border/80 bg-secondary/20 p-4 space-y-2">
                  <div className="flex items-center gap-2 font-semibold text-foreground text-xs uppercase tracking-wider">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    Color / Style Inaccuracy
                  </div>
                  <p className="text-xs">
                    If the delivered pair differs in colorway or silhouette from the ordered model confirmed at checkout.
                  </p>
                </div>
              </div>
              <p className="text-xs italic pt-2">
                * Note: The product must remain 100% unworn, uncreased, and returned with all original packaging, shoe tags, and dust covers.
              </p>
            </div>

            {/* Section 2 */}
            <div id="timeframe" className="scroll-mt-28 space-y-4 border-b border-border pb-10">
              <div className="flex items-center gap-2 text-foreground font-serif text-xl sm:text-2xl font-semibold">
                <Clock className="h-5 w-5 text-accent" />
                <h2>2. 24-Hour Inspection &amp; Notice Window</h2>
              </div>
              <p>
                Customers are required to inspect their footwear upon courier handoff. Any claim regarding size discrepancy, color mismatch, or defective fulfillment must be reported to our concierge within <strong>24 hours of package receipt</strong>.
              </p>
              <p>
                Claims submitted after 24 hours of verified courier delivery will not be eligible for return or monetary refund, as we cannot verify handling conditions once items have been in the client's possession.
              </p>
            </div>

            {/* Section 3 */}
            <div id="delivery-timelines" className="scroll-mt-28 space-y-4 border-b border-border pb-10">
              <div className="flex items-center gap-2 text-foreground font-serif text-xl sm:text-2xl font-semibold">
                <Truck className="h-5 w-5 text-accent" />
                <h2>3. Delivery &amp; Dispatch Timelines</h2>
              </div>
              <p>
                We provide prompt, secure door-to-door courier dispatch across Ghana:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="border border-border p-4 bg-card">
                  <span className="font-sans text-xs font-bold uppercase tracking-wider text-foreground block mb-1">
                    Greater Accra Region
                  </span>
                  <p className="text-lg font-serif font-bold text-foreground">Within 24 Hours</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Direct handoff by our dedicated city dispatch riders upon payment confirmation.
                  </p>
                </div>
                <div className="border border-border p-4 bg-card">
                  <span className="font-sans text-xs font-bold uppercase tracking-wider text-foreground block mb-1">
                    Outside Accra / Other Regions
                  </span>
                  <p className="text-lg font-serif font-bold text-foreground">Within 48 Hours</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Dispatched via regional express courier networks (Kumasi, Takoradi, Tamale, etc.).
                  </p>
                </div>
              </div>
            </div>

            {/* Section 4 */}
            <div id="resolution" className="scroll-mt-28 space-y-4 border-b border-border pb-10">
              <div className="flex items-center gap-2 text-foreground font-serif text-xl sm:text-2xl font-semibold">
                <RotateCcw className="h-5 w-5 text-accent" />
                <h2>4. Exchange &amp; Refund Process</h2>
              </div>
              <p>
                Upon receiving your claim and verifying the store-side discrepancy:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
                <li>
                  <strong className="text-foreground">Immediate Exchange:</strong> We will expedite the courier pickup of the incorrect pair and dispatch your correct size/color at zero additional delivery charge.
                </li>
                <li>
                  <strong className="text-foreground">Full Refund:</strong> If your ordered size or color variant is no longer in stock, a 100% full refund will be processed back to your original payment channel (Paystack card, Mobile Money, or direct bank transfer) within 24–48 business hours of item retrieval.
                </li>
              </ul>
            </div>

            {/* Section 5 */}
            <div id="exclusions" className="scroll-mt-28 space-y-4 border-b border-border pb-10">
              <div className="flex items-center gap-2 text-foreground font-serif text-xl sm:text-2xl font-semibold">
                <AlertCircle className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                <h2>5. Non-Refundable Situations</h2>
              </div>
              <p>Refunds or returns cannot be processed in the following circumstances:</p>
              <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
                <li>The item was accurately fulfilled according to the size, color, and specifications on the customer's order checkout receipt.</li>
                <li>The shoes show signs of wear, sole scuffing, vamp creasing, or outdoor use.</li>
                <li>Claims submitted past the 24-hour delivery inspection window.</li>
                <li>Damage or alterations caused by customer handling or unauthorized third-party cleaning/stretching.</li>
                <li>A pre-order has been initiated and moved into processing. Processed bespoke pre-orders cannot be cancelled or refunded, except for a verified store-side fulfillment error.</li>
              </ul>
            </div>

            {/* Section 6 */}
            <div id="contact" className="scroll-mt-28 space-y-4">
              <div className="flex items-center gap-2 text-foreground font-serif text-xl sm:text-2xl font-semibold">
                <Phone className="h-5 w-5 text-accent" />
                <h2>6. How to Submit a Claim</h2>
              </div>
              <p>
                To initiate a claim within the 24-hour window, please have your order number and clear photos of the received shoes ready, and contact our team:
              </p>
              <div className="border border-border bg-card p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-foreground text-sm">Customer Support Concierge</p>
                  <p className="text-xs text-muted-foreground mt-1">WhatsApp / Hotline: +{VENDOR_WHATSAPP}</p>
                  <p className="text-xs text-muted-foreground">Operating Hours: Monday – Saturday (8:00 AM – 8:00 PM GMT)</p>
                </div>
                <a
                  href={`https://wa.me/${VENDOR_WHATSAPP}?text=${encodeURIComponent("Hello! I received my order and would like to report a sizing/color issue under the 24-hour guarantee.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-foreground px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-background hover:bg-accent hover:text-foreground transition-colors whitespace-nowrap"
                >
                  <span>Submit Claim</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Additional Links */}
            <div className="pt-8 flex flex-wrap gap-4 text-xs font-medium text-foreground">
              <Link to="/terms-of-service" className="underline hover:text-accent transition-colors">
                View Terms of Service
              </Link>
              <span>•</span>
              <Link to="/privacy-policy" className="underline hover:text-accent transition-colors">
                View Privacy Policy
              </Link>
              <span>•</span>
              <Link to="/collection" className="underline hover:text-accent transition-colors">
                Explore Collection
              </Link>
            </div>
          </main>
        </div>
      </section>
    </div>
  );
}
