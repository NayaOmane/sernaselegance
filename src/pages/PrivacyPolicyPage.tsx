import { Shield, Lock, Eye, FileText, Phone, CheckCircle2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { BRAND_NAME, VENDOR_WHATSAPP } from "@/lib/constants";
import { Reveal } from "@/components/ui/Reveal";

export function PrivacyPolicyPage() {
  const lastUpdated = "September 2026";

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header / Hero Banner */}
      <section className="border-b border-border bg-secondary/30 py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <Reveal>
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 border border-border/80 bg-background px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-muted-foreground mb-4">
                <Shield className="h-3.5 w-3.5 text-accent" />
                <span>Legal &amp; Data Security</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-foreground">
                Privacy Policy
              </h1>
              <p className="mt-4 font-sans text-sm sm:text-base text-muted-foreground leading-relaxed">
                At {BRAND_NAME}, we hold customer discretion and data privacy to the highest standard. This policy outlines how your personal information is collected, safeguarded, and used throughout your ordering experience.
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
          {/* Table of Contents / Quick Jump */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 border border-border bg-card p-6 shadow-sm">
              <h3 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-foreground mb-4">
                Policy Index
              </h3>
              <nav className="space-y-2 text-xs font-medium text-muted-foreground">
                <a href="#overview" className="block py-1 hover:text-foreground transition-colors">
                  1. Overview &amp; Commitment
                </a>
                <a href="#collection" className="block py-1 hover:text-foreground transition-colors">
                  2. Information We Collect
                </a>
                <a href="#usage" className="block py-1 hover:text-foreground transition-colors">
                  3. Purpose of Processing
                </a>
                <a href="#whatsapp-momo" className="block py-1 hover:text-foreground transition-colors">
                  4. WhatsApp &amp; MoMo Security
                </a>
                <a href="#third-party" className="block py-1 hover:text-foreground transition-colors">
                  5. Delivery &amp; Courier Sharing
                </a>
                <a href="#retention" className="block py-1 hover:text-foreground transition-colors">
                  6. Storage &amp; Data Retention
                </a>
                <a href="#rights" className="block py-1 hover:text-foreground transition-colors">
                  7. Your Rights &amp; Access
                </a>
                <a href="#contact" className="block py-1 hover:text-foreground transition-colors">
                  8. Inquiries &amp; Data Officer
                </a>
              </nav>

              <div className="mt-8 border-t border-border pt-6">
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Questions regarding your data or active order dispatches? Contact our concierge directly.
                </p>
                <a
                  href={`https://wa.me/${VENDOR_WHATSAPP}?text=${encodeURIComponent("Hello Finesse Loafers, I have a question regarding my privacy and order data.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 border border-foreground bg-foreground px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-background hover:bg-accent hover:border-accent transition-colors"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>WhatsApp Concierge</span>
                </a>
              </div>
            </div>
          </aside>

          {/* Detailed Policy Sections */}
          <div className="lg:col-span-8 space-y-12 text-sm leading-relaxed text-foreground/90">
            {/* Section 1 */}
            <section id="overview" className="scroll-mt-28 space-y-4">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-foreground">
                1. Overview &amp; Commitment
              </h2>
              <p>
                {BRAND_NAME} (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;the Atelier&rdquo;) operates the online catalog and commerce platform serving customers across Ghana. We are strictly committed to safeguarding the personal identification and transactional data of every customer in compliance with the <strong>Data Protection Act, 2012 (Act 843) of the Republic of Ghana</strong>.
              </p>
              <p>
                We do not sell, rent, monetize, or disclose your personal details to advertising networks or unauthorized third parties. All information collected is utilized strictly to fulfill your footwear orders, verify sizing accuracy, coordinate nationwide dispatch, and facilitate seamless customer support.
              </p>
            </section>

            {/* Section 2 */}
            <section id="collection" className="scroll-mt-28 space-y-4">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-foreground">
                2. Information We Collect
              </h2>
              <p>
                When you browse our collection, assemble a shopping cart, or initiate an order inquiry, we collect only the necessary data needed to execute a bespoke luxury buying experience:
              </p>
              <ul className="space-y-3 pl-2">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                  <span>
                    <strong>Customer Identity &amp; Contact:</strong> Full legal name, active telephone voice number, and WhatsApp phone number used for dispatch coordination and order status updates.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                  <span>
                    <strong>Delivery Logistics Data:</strong> Specific street address, landmark identifiers, Ghana Digital Address (e.g., GPS Code), designated city/town, and region (across all 16 Ghana administrative regions).
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                  <span>
                    <strong>Product &amp; Sizing Preferences:</strong> Selected shoe model, EU size (ranging from EU 37 to EU 45), selected leather colorway, order quantity, and optional fit notes.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                  <span>
                    <strong>Payment Verification Data:</strong> Mobile Money (MTN / Telecel / AT) transaction ID, sender reference name, and payment advice receipt screenshot shared via WhatsApp. We never request or store your Mobile Money PIN, secret credentials, or banking passwords.
                  </span>
                </li>
              </ul>
            </section>

            {/* Section 3 */}
            <section id="usage" className="scroll-mt-28 space-y-4">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-foreground">
                3. Purpose of Processing
              </h2>
              <p>
                Your data is processed exclusively for the following lawful operational purposes:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="border border-border p-4 bg-secondary/15">
                  <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-foreground mb-1">
                    Order Fulfillment
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    Verifying inventory stock, allocating reserved pieces, preparing footwear packaging, and booking regional courier dispatches.
                  </p>
                </div>
                <div className="border border-border p-4 bg-secondary/15">
                  <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-foreground mb-1">
                    Direct Sizing Verification
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    Our concierge verifies fit and measurements via WhatsApp prior to dispatch to ensure zero fitting friction upon arrival.
                  </p>
                </div>
                <div className="border border-border p-4 bg-secondary/15">
                  <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-foreground mb-1">
                    48-Hour Size Exchanges
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    Validating order authenticity and purchase date when processing 48-hour size exchange requests.
                  </p>
                </div>
                <div className="border border-border p-4 bg-secondary/15">
                  <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-foreground mb-1">
                    Preorder Production Tracking
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    Maintaining order logs and notifying clients during the 8–12 week bespoke production cycle for pre-ordered colorways.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 4 */}
            <section id="whatsapp-momo" className="scroll-mt-28 space-y-4">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-foreground">
                4. WhatsApp &amp; MoMo Security
              </h2>
              <p>
                Our store utilizes a streamlined direct-to-concierge checkout model:
              </p>
              <div className="space-y-3">
                <p>
                  <strong>End-to-End Encrypted Communications:</strong> When you generate your order from our website, an encrypted message payload is routed directly to our official WhatsApp line (<strong>+233 54 530 8130</strong>). WhatsApp conversations are protected with end-to-end encryption according to Meta&rsquo;s security architecture.
                </p>
                <p>
                  <strong>Zero Payment Credential Exposure:</strong> Mobile Money transfers are initiated directly through your telecommunications provider&rsquo;s USSD menu (*170#, *110#, etc.) or verified provider apps to our official recipient account (<strong>Nana Yaa Omane Mensah / 054 530 8130</strong>). Our web application does not process, capture, or store your private MoMo authorization codes.
                </p>
              </div>
            </section>

            {/* Section 5 */}
            <section id="third-party" className="scroll-mt-28 space-y-4">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-foreground">
                5. Delivery &amp; Courier Sharing
              </h2>
              <p>
                To deliver your loafers to your designated doorstep or regional parcel station, we share minimal, necessary logistics data (recipient name, contact telephone, and delivery location address) strictly with our vetted regional dispatch partners and inter-city courier services.
              </p>
              <p>
                Our courier partners are authorized to use this contact data solely for the purpose of communicating arrival times, confirming landmark directions, and handing over your parcel.
              </p>
            </section>

            {/* Section 6 */}
            <section id="retention" className="scroll-mt-28 space-y-4">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-foreground">
                6. Storage &amp; Data Retention
              </h2>
              <p>
                Your shopping bag items and cart selections are stored locally in your web browser&rsquo;s local storage for your convenience, allowing you to return to your selections without requiring an account login.
              </p>
              <p>
                Transaction communication records on WhatsApp are retained for accounting, warranty, and 48-hour size exchange audit purposes. Inactive records are periodically purged in accordance with standard business bookkeeping standards.
              </p>
            </section>

            {/* Section 7 */}
            <section id="rights" className="scroll-mt-28 space-y-4">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-foreground">
                7. Your Rights &amp; Access
              </h2>
              <p>
                Under the Ghana Data Protection Act (Act 843), you have the right to:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-foreground/85">
                <li>Request access to the personal data we hold regarding your past orders.</li>
                <li>Request correction or updating of any inaccurate contact or address details.</li>
                <li>Request the deletion of your historical correspondence once all orders, deliveries, or exchange warranty windows have successfully concluded.</li>
              </ul>
            </section>

            {/* Section 8 */}
            <section id="contact" className="scroll-mt-28 space-y-4 border-t border-border pt-8">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-foreground">
                8. Inquiries &amp; Privacy Officer
              </h2>
              <p>
                If you have questions, feedback, or requests regarding this Privacy Policy or how your information is handled, please contact our team:
              </p>
              <div className="border border-border p-5 bg-card space-y-2 text-xs">
                <p><strong>Brand:</strong> {BRAND_NAME} by Serwaa Naya</p>
                <p><strong>Official Concierge WhatsApp:</strong> +233 54 530 8130</p>
                <p><strong>Location:</strong> Greater Accra, Ghana</p>
                <p><strong>Operating Hours:</strong> Monday – Saturday, 8:00 AM – 7:00 PM GMT</p>
              </div>
            </section>

            {/* Navigation back to Terms or Shop */}
            <div className="border-t border-border pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <Link
                to="/terms-of-service"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-foreground hover:text-accent transition-colors"
              >
                <span>Read Terms of Service</span>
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
