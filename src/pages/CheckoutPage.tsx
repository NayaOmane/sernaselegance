import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ShoppingBag, CheckCircle2, ShieldCheck, Clock } from "lucide-react";
import { z } from "zod";
import { useCart } from "@/hooks/useCart";
import { DeliveryForm, type DeliveryFormData } from "@/components/checkout/DeliveryForm";
import { CheckoutItemsList } from "@/components/checkout/CheckoutItemsList";
import { CheckoutOrderSummary } from "@/components/checkout/CheckoutOrderSummary";
import { Reveal } from "@/components/ui/Reveal";
import { BRAND_NAME } from "@/lib/constants";
import { isPreorderColor } from "@/lib/products";

const phoneRegex = /^(?:\+?233|0)\d{9}$/;

const checkoutSchema = z.object({
  fullName: z.string().trim().min(2, "Enter the recipient's full name").max(80),
  phone: z.string().trim().regex(phoneRegex, "Enter a valid Ghana mobile number (e.g. 024XXXXXXX)"),
  whatsapp: z.string().trim().regex(phoneRegex, "Enter a valid WhatsApp number (e.g. 024XXXXXXX)"),
  email: z.string().trim().email("Enter a valid email address for order notifications"),
  region: z.string().min(1, "Please select a region"),
  city: z.string().trim().min(2, "Enter a city or town").max(60),
  address: z.string().trim().min(4, "Enter a digital address code, street, or landmark").max(180),
  notes: z.string().max(200).optional(),
});

const STORAGE_KEY = "the_leather_dispatch_delivery_v1";

export function CheckoutPage() {
  const { items, updateQuantity, removeItem, clearCart, totalItems, subtotalGHS } = useCart();

  const [formData, setFormData] = useState<DeliveryFormData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // ignore
    }
    return {
      fullName: "",
      phone: "",
      whatsapp: "",
      email: "",
      region: "",
      city: "",
      address: "",
      notes: "",
    };
  });

  const [errors, setErrors] = useState<Partial<Record<keyof DeliveryFormData, string>>>({});
  const [isReadyForPayment, setIsReadyForPayment] = useState(false);

  useEffect(() => {
    document.title = `Checkout — ${BRAND_NAME}`;
  }, []);

  // Persist form data locally
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
    } catch {
      // ignore
    }
  }, [formData]);

  const handleChange = <K extends keyof DeliveryFormData>(field: K, value: DeliveryFormData[K]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleProceedToPayment = () => {
    const result = checkoutSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof DeliveryFormData, string>> = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof DeliveryFormData;
        if (!fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      });
      setErrors(fieldErrors);

      // Scroll to delivery section if errors exist
      const formElement = document.getElementById("delivery-section");
      if (formElement) {
        formElement.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }

    setErrors({});
    setIsReadyForPayment(true);
  };

  return (
    <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-10 sm:py-14 lg:py-16">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
          <li>
            <Link to="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
          </li>
          <li>&frasl;</li>
          <li>
            <Link to="/collection" className="hover:text-foreground transition-colors">
              Collection
            </Link>
          </li>
          <li>&frasl;</li>
          <li>
            <Link to="/cart" className="hover:text-foreground transition-colors">
              Bag
            </Link>
          </li>
          <li>&frasl;</li>
          <li className="text-foreground font-semibold">Checkout</li>
        </ol>
      </nav>

      {/* Page Header */}
      <Reveal>
        <div className="border-b border-border pb-6 mb-8 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
          <div>
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-accent">
              Single-Page Order Verification
            </p>
            <h1 className="mt-1 font-sans font-extrabold text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight text-foreground">
              Express Checkout
            </h1>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <ShieldCheck className="h-4 w-4 text-accent" />
            <span className="uppercase tracking-wider">All 16 Regions Dispatch</span>
          </div>
        </div>
      </Reveal>

      {/* Pre-Order Disclosure Banner (shown if any items are pre-order) */}
      {items.some((item) => isPreorderColor(item.product.id, item.color)) && (
        <div className="mb-8 flex items-start gap-3.5 bg-amber-500/10 border border-amber-500/40 p-4 sm:p-5 text-xs text-amber-950 dark:text-amber-200">
          <Clock className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold uppercase tracking-wider text-amber-900 dark:text-amber-200">
              Pre-Order Items in Your Bag &mdash; 8 to 12 Weeks Production Timeline
            </p>
            <p className="text-foreground/80 leading-relaxed text-[11px] sm:text-xs">
              You have selected handcrafted pre-order colorways. These bespoke pieces take <strong>8 – 12 weeks</strong> to arrive after WhatsApp payment confirmation. In-stock pairs (Black / Obsidian) dispatch immediately within 24–48 hours.
            </p>
          </div>
        </div>
      )}

      {/* Empty State */}
      {items.length === 0 ? (
        <div className="py-20 text-center flex flex-col items-center border border-border bg-secondary/10 p-8">
          <div className="inline-flex h-20 w-20 items-center justify-center rounded-full border border-border bg-secondary/30 text-muted-foreground mb-6">
            <ShoppingBag className="h-10 w-10 stroke-[1.25]" />
          </div>
          <h2 className="font-sans font-bold text-xl uppercase tracking-tight text-foreground">
            No items in your shopping bag
          </h2>
          <p className="mt-2 text-sm text-muted-foreground max-w-md">
            Please add your preferred pair of leather loafers to your shopping bag before proceeding to checkout.
          </p>
          <Link
            to="/collection"
            className="mt-8 inline-flex items-center gap-2 border border-foreground bg-foreground px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-background hover:bg-accent hover:border-accent transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Browse Collection
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Items Review + Delivery Form */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-10">
            {/* 1. Ordered Items in Bag */}
            <section className="bg-background">
              <CheckoutItemsList
                items={items}
                onUpdateQuantity={updateQuantity}
                onRemoveItem={removeItem}
                onClearCart={clearCart}
              />
            </section>

            {/* 2. Delivery Information Form */}
            <section
              id="delivery-section"
              className="border border-border p-6 sm:p-8 bg-background scroll-mt-24 shadow-xs"
            >
              <DeliveryForm
                data={formData}
                errors={errors}
                onChange={handleChange}
              />
            </section>
          </div>

          {/* Right Column: Sticky Order Summary */}
          <div className="lg:col-span-5 xl:col-span-4">
            <CheckoutOrderSummary
              subtotalGHS={subtotalGHS}
              totalItems={totalItems}
              hasPreorder={items.some((item) => isPreorderColor(item.product.id, item.color))}
              onProceedToPayment={handleProceedToPayment}
            />
          </div>
        </div>
      )}

      {/* Phase 4 Confirmation Ready Notification Modal */}
      {isReadyForPayment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-lg bg-background border border-border p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex items-center gap-3 text-emerald-600">
              <CheckCircle2 className="h-6 w-6 shrink-0" />
              <h3 className="font-sans font-bold text-lg uppercase tracking-tight text-foreground">
                Delivery Details Validated!
              </h3>
            </div>

            <div className="space-y-3 text-xs text-muted-foreground border-y border-border py-4">
              <p>
                <strong className="text-foreground uppercase tracking-wider">Recipient:</strong> {formData.fullName} ({formData.phone})
              </p>
              <p>
                <strong className="text-foreground uppercase tracking-wider">Destination:</strong> {formData.city}, {formData.region} Region &mdash; {formData.address}
              </p>
              <p>
                <strong className="text-foreground uppercase tracking-wider">Email:</strong> {formData.email}
              </p>
              <p>
                <strong className="text-foreground uppercase tracking-wider">Fulfillment:</strong>{" "}
                <span className={items.some((item) => isPreorderColor(item.product.id, item.color)) ? "text-amber-700 dark:text-amber-400 font-bold" : "text-emerald-700 dark:text-emerald-400 font-bold"}>
                  {items.some((item) => isPreorderColor(item.product.id, item.color))
                    ? "Contains Pre-Order (8–12 Weeks Handcrafted Dispatch)"
                    : "In-Stock (24–48h Express Courier Dispatch)"}
                </span>
              </p>
              <p>
                <strong className="text-foreground uppercase tracking-wider">Total:</strong>{" "}
                <span className="text-foreground font-bold text-sm">GHS {subtotalGHS.toLocaleString()}</span> ({totalItems} items)
              </p>
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed">
              Phase 4 is complete! The single-page checkout and delivery validator is active. In <strong>Phase 5</strong>, this action triggers the Paystack inline payment popup directly.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsReadyForPayment(false)}
                className="w-full border border-foreground bg-foreground px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-background hover:bg-accent hover:border-accent transition-colors cursor-pointer"
              >
                Close & Return to Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
