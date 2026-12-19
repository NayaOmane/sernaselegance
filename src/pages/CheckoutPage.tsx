import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ShoppingBag,
  CheckCircle2,
  Clock,
  ChevronDown,
  Pencil,
} from "lucide-react";
import { z } from "zod";
import { useCart } from "@/hooks/useCart";
import { DeliveryForm, type DeliveryFormData } from "@/components/checkout/DeliveryForm";
import { CheckoutItemsList } from "@/components/checkout/CheckoutItemsList";
import { CheckoutOrderSummary } from "@/components/checkout/CheckoutOrderSummary";
import { Reveal } from "@/components/ui/Reveal";
import { BRAND_NAME } from "@/lib/constants";
import { formatGHS } from "@/lib/utils";
import { sizeLabel } from "../../functions/lib/product-sizing.js";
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

const contactSchema = checkoutSchema.pick({
  fullName: true,
  phone: true,
  whatsapp: true,
  email: true,
});

const deliverySchema = checkoutSchema.pick({
  region: true,
  city: true,
  address: true,
  notes: true,
});

const CHECKOUT_STEPS = [
  { id: 1 as const, label: "Contact" },
  { id: 2 as const, label: "Delivery" },
  { id: 3 as const, label: "Review & Pay" },
];

const LEGACY_DELIVERY_STORAGE_KEY = "the_leather_dispatch_delivery_v1";
const DELIVERY_SESSION_STORAGE_KEY = "the_leather_dispatch_delivery_session_v1";
const CHECKOUT_ATTEMPT_STORAGE_KEY = "the_leather_dispatch_checkout_attempt_v1";
const DELIVERY_DRAFT_MAX_AGE_MS = 2 * 60 * 60 * 1000;

type CheckoutAttempt = {
  idempotencyKey: string;
  receiptToken: string;
  signature: string;
};

type CheckoutQuote = {
  subtotalPesewas: number;
  deliveryFeePesewas: number;
  totalPesewas: number;
  fulfilmentType?: "in_stock" | "preorder" | "mixed";
  fulfilmentKey?: string;
  fulfilmentItems?: Array<{ productName: string; productCategory?: string; colourName: string; sizeEu: number; quantity: number; fulfilmentType: "in_stock" | "preorder" }>;
};

type DeliveryDraft = {
  savedAt: number;
  data: DeliveryFormData;
};

export function CheckoutPage() {
  const { items, updateQuantity, removeItem, clearCart, totalItems, subtotalGHS } = useCart();

  const [formData, setFormData] = useState<DeliveryFormData>(() => {
    try {
      const saved = sessionStorage.getItem(DELIVERY_SESSION_STORAGE_KEY);
      if (saved) {
        const draft = JSON.parse(saved) as DeliveryDraft;
        if (Date.now() - draft.savedAt < DELIVERY_DRAFT_MAX_AGE_MS && draft.data) return draft.data;
        sessionStorage.removeItem(DELIVERY_SESSION_STORAGE_KEY);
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

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [mobileSummaryOpen, setMobileSummaryOpen] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof DeliveryFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const checkoutAttemptRef = useRef<CheckoutAttempt | null>(null);
  const [quote, setQuote] = useState<CheckoutQuote | null>(null);
  const [quoteRefresh, setQuoteRefresh] = useState(0);
  const [quoteStatus, setQuoteStatus] = useState<"loading" | "ready" | "unavailable">("unavailable");

  useEffect(() => {
    document.title = `Checkout — ${BRAND_NAME}`;
    try { localStorage.removeItem(LEGACY_DELIVERY_STORAGE_KEY); } catch { /* ignore */ }
  }, []);

  // Keep a short-lived draft only for this browser tab's checkout flow.
  useEffect(() => {
    try {
      sessionStorage.setItem(DELIVERY_SESSION_STORAGE_KEY, JSON.stringify({ savedAt: Date.now(), data: formData } satisfies DeliveryDraft));
    } catch {
      // ignore
    }
  }, [formData]);

  const quoteSignature = JSON.stringify({
    items: items.map((item) => ({ productId: item.product.id, size: item.size, colour: item.color, quantity: item.quantity })),
    delivery: formData,
  });

  useEffect(() => {
    const valid = checkoutSchema.safeParse(formData);
    if (!valid.success || items.length === 0) {
      setQuote(null);
      setQuoteStatus("unavailable");
      return;
    }
    const controller = new AbortController();
    setQuoteStatus("loading");
    const timer = window.setTimeout(async () => {
      try {
        const response = await fetch("/api/checkout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({ intent: "quote", items: JSON.parse(quoteSignature).items, delivery: valid.data }),
        });
        const data = await response.json().catch(() => null);
        if (!response.ok || !Number.isInteger(data?.totalPesewas)) throw new Error("Quote unavailable");
        setQuote(data);
        setQuoteStatus("ready");
      } catch (error) {
        if ((error as Error).name !== "AbortError") {
          setQuote(null);
          setQuoteStatus("unavailable");
        }
      }
    }, 350);
    return () => { controller.abort(); window.clearTimeout(timer); };
  }, [quoteSignature, quoteRefresh]);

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

  const scrollToFormTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNextStep = () => {
    const schema = step === 1 ? contactSchema : deliverySchema;
    const result = schema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof DeliveryFormData, string>> = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof DeliveryFormData;
        if (!fieldErrors[field]) fieldErrors[field] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setStep((prev) => (prev === 1 ? 2 : 3));
    scrollToFormTop();
  };

  const goToStep = (targetStep: 1 | 2 | 3) => {
    if (targetStep === step) return;
    if (targetStep < step) {
      setErrors({});
      setStep(targetStep);
      scrollToFormTop();
    }
  };

  const handleProceedToPayment = async () => {
    if (quoteStatus !== "ready" || !quote) {
      setCheckoutError("Wait for the checkout review to finish before paying.");
      return;
    }
    const result = checkoutSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof DeliveryFormData, string>> = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof DeliveryFormData;
        if (!fieldErrors[field]) fieldErrors[field] = issue.message;
      });
      setErrors(fieldErrors);
      document.getElementById("delivery-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    setErrors({});
    setCheckoutError(null);
    setIsSubmitting(true);

    const checkoutSignature = JSON.stringify({
      items: items.map((item) => ({ id: item.product.id, size: item.size, color: item.color, quantity: item.quantity })),
      delivery: result.data,
    });
    const checkoutAttempt = getCheckoutAttempt(checkoutAttemptRef.current, checkoutSignature);
    checkoutAttemptRef.current = checkoutAttempt;

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((item) => ({
            productId: item.product.id,
            size: item.size,
            colour: item.color,
            quantity: item.quantity,
          })),
          delivery: formData,
          idempotencyKey: checkoutAttempt.idempotencyKey,
          receiptToken: checkoutAttempt.receiptToken,
            fulfilmentKey: quote?.fulfilmentKey,
        }),
      });
      const data = await response.json().catch(() => null);
        if (response.status === 409) {
          setQuote(null);
          setQuoteStatus("loading");
          setQuoteRefresh((value) => value + 1);
        }
      if (!response.ok || !data?.authorizationUrl) {
        throw new Error(data?.error || "Payment checkout could not be prepared. Please try again.");
      }
      window.location.assign(data.authorizationUrl);
    } catch (error) {
      if (error instanceof Error && !/network|fetch/i.test(error.message)) {
        checkoutAttemptRef.current = null;
        clearCheckoutAttempt();
      }
      setCheckoutError(error instanceof Error ? error.message : "Payment checkout could not be prepared. Please try again.");
      setIsSubmitting(false);
    }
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
        <div className="border-b border-border pb-6 mb-8">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-accent">
            Step {step} of 3 &mdash; {CHECKOUT_STEPS[step - 1].label}
          </p>
          <h1 className="mt-1 font-sans font-extrabold text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight text-foreground">
            Express Checkout
          </h1>
        </div>
      </Reveal>

      {/* Pre-Order Disclosure Banner (shown if any items are pre-order) */}
        {(quote?.fulfilmentType ? quote.fulfilmentType !== "in_stock" : items.some((item) => isPreorderColor(item.product.id, item.color, item.product.colors))) && (
        <div className="mb-8 flex items-start gap-3.5 bg-amber-500/10 border border-amber-500/40 p-4 sm:p-5 text-xs text-amber-950 dark:text-amber-200">
          <Clock className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold uppercase tracking-wider text-amber-900 dark:text-amber-200">
              Pre-Order Items in Your Bag &mdash; 8 to 12 Weeks Production Timeline
            </p>
            <p className="text-foreground/80 leading-relaxed text-[11px] sm:text-xs">
                Pre-order pairs are handcrafted to order. Production takes <strong>8–12 weeks</strong> after verified payment.
            </p>
              {quote?.fulfilmentItems?.filter((item) => item.fulfilmentType === "preorder").map((item, index) => (
                <p key={index}>{item.productName} · {item.colourName} · {sizeLabel(item.productCategory, item.sizeEu)} · Qty {item.quantity}</p>
              ))}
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
            Please add a product to your shopping bag before proceeding to checkout.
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
        <div className="space-y-8">
          {/* 3-Step Progress Bar */}
          <nav aria-label="Checkout steps" className="border border-border bg-secondary/10 p-3 sm:p-4">
            <ol className="grid grid-cols-3 gap-2 sm:gap-4">
              {CHECKOUT_STEPS.map((s) => {
                const isCompleted = s.id < step;
                const isCurrent = s.id === step;
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      disabled={!isCompleted}
                      onClick={() => goToStep(s.id)}
                      className={`w-full flex items-center justify-center sm:justify-start gap-2 px-2.5 py-2 text-xs uppercase tracking-wider transition-colors ${
                        isCurrent
                          ? "bg-foreground text-background font-bold"
                          : isCompleted
                            ? "bg-background border border-border text-foreground hover:border-foreground cursor-pointer font-semibold"
                            : "text-muted-foreground/60 cursor-default font-medium"
                      }`}
                    >
                      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-current text-[10px] font-bold">
                        {isCompleted ? <CheckCircle2 className="h-3.5 w-3.5" /> : s.id}
                      </span>
                      <span className="truncate text-[10px] sm:text-xs">{s.label}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </nav>

          {/* Mobile Collapsible Bag Summary during Steps 1 & 2 */}
          {step < 3 && (
            <div className="lg:hidden border border-border bg-secondary/15">
              <button
                type="button"
                onClick={() => setMobileSummaryOpen((o) => !o)}
                className="w-full flex items-center justify-between px-4 py-3 text-xs font-semibold uppercase tracking-wider text-foreground cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <ShoppingBag className="h-4 w-4 text-accent" />
                  <span>
                    Bag Summary ({totalItems} {totalItems === 1 ? "Pair" : "Pairs"})
                  </span>
                </span>
                <span className="inline-flex items-center gap-2 font-bold">
                  <span>{formatGHS(quote ? quote.totalPesewas / 100 : subtotalGHS)}</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${mobileSummaryOpen ? "rotate-180" : ""}`}
                  />
                </span>
              </button>
              {mobileSummaryOpen && (
                <div className="border-t border-border p-4 bg-background">
                  <CheckoutItemsList
                    items={items}
                    onUpdateQuantity={updateQuantity}
                    onRemoveItem={removeItem}
                    onClearCart={clearCart}
                  />
                </div>
              )}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Column: Active Step Content */}
            <div className="lg:col-span-7 xl:col-span-8 space-y-8">
              {step === 1 && (
                <section className="border border-border p-6 sm:p-8 bg-background">
                  <DeliveryForm
                    data={formData}
                    errors={errors}
                    onChange={handleChange}
                    section="contact"
                  />
                  <div className="mt-8 pt-6 border-t border-border flex justify-end">
                    <button
                      type="button"
                      onClick={handleNextStep}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-foreground bg-foreground px-8 py-4 text-xs font-bold uppercase tracking-[0.22em] text-background transition-colors hover:bg-accent hover:border-accent cursor-pointer"
                    >
                      <span>Continue to Delivery</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </section>
              )}

              {step === 2 && (
                <section className="border border-border p-6 sm:p-8 bg-background">
                  <DeliveryForm
                    data={formData}
                    errors={errors}
                    onChange={handleChange}
                    section="delivery"
                  />
                  <div className="mt-8 pt-6 border-t border-border flex flex-col-reverse sm:flex-row items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => goToStep(1)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-border bg-background px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-foreground hover:border-foreground transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>Back to Contact</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleNextStep}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-foreground bg-foreground px-8 py-4 text-xs font-bold uppercase tracking-[0.22em] text-background transition-colors hover:bg-accent hover:border-accent cursor-pointer"
                    >
                      <span>Review &amp; Pay</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </section>
              )}

              {step === 3 && (
                <>
                  {/* Contact & Delivery Summary Card */}
                  <section className="border border-border bg-secondary/10 p-5 sm:p-6 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="border border-border bg-background p-4 space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                            Contact
                          </span>
                          <button
                            type="button"
                            onClick={() => goToStep(1)}
                            className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-accent hover:underline cursor-pointer"
                          >
                            <Pencil className="h-3 w-3" />
                            Edit
                          </button>
                        </div>
                        <p className="text-sm font-bold text-foreground">{formData.fullName}</p>
                        <p className="text-xs text-muted-foreground">
                          Tel: {formData.phone} &middot; WA: {formData.whatsapp}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">{formData.email}</p>
                      </div>

                      <div className="border border-border bg-background p-4 space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                            Delivery To
                          </span>
                          <button
                            type="button"
                            onClick={() => goToStep(2)}
                            className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-accent hover:underline cursor-pointer"
                          >
                            <Pencil className="h-3 w-3" />
                            Edit
                          </button>
                        </div>
                        <p className="text-sm font-bold text-foreground">
                          {formData.city}, {formData.region} Region
                        </p>
                        <p className="text-xs text-muted-foreground">{formData.address}</p>
                        {formData.notes && (
                          <p className="text-[11px] italic text-muted-foreground">Note: {formData.notes}</p>
                        )}
                      </div>
                    </div>
                  </section>

                  {/* Ordered Items in Bag */}
                  <section className="bg-background">
                    <CheckoutItemsList
                      items={items}
                      onUpdateQuantity={updateQuantity}
                      onRemoveItem={removeItem}
                      onClearCart={clearCart}
                    />
                  </section>
                </>
              )}
            </div>

            {/* Right Column: Sticky Order Summary (always visible on desktop, shown on Step 3 on mobile) */}
            <div className={`lg:col-span-5 xl:col-span-4 ${step < 3 ? "hidden lg:block" : ""}`}>
              {checkoutError && (
                <p role="alert" className="mb-4 border border-destructive/40 bg-destructive/10 p-3 text-xs text-destructive">
                  {checkoutError}
                </p>
              )}
              <CheckoutOrderSummary
                subtotalGHS={subtotalGHS}
                quotedSubtotalGHS={quote ? quote.subtotalPesewas / 100 : undefined}
                totalGHS={quote ? quote.totalPesewas / 100 : undefined}
                quoteStatus={quoteStatus}
                totalItems={totalItems}
                  hasPreorder={quote?.fulfilmentType ? quote.fulfilmentType !== "in_stock" : items.some((item) => isPreorderColor(item.product.id, item.color, item.product.colors))}
                  isSubmitting={isSubmitting}
                showPayButton={step === 3}
                onProceedToPayment={handleProceedToPayment}
              />
            </div>
          </div>
        </div>
      )}


    </div>
  );
}

function getCheckoutAttempt(current: CheckoutAttempt | null, signature: string): CheckoutAttempt {
  if (current?.signature === signature) return current;
  try {
    const stored = sessionStorage.getItem(CHECKOUT_ATTEMPT_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as CheckoutAttempt;
      if (parsed.signature === signature && /^[0-9a-f-]{36}$/i.test(parsed.idempotencyKey) && /^[0-9a-f]{64}$/i.test(parsed.receiptToken)) return parsed;
    }
  } catch {
    // Use a fresh attempt when session storage is unavailable or malformed.
  }
  const receiptToken = [...crypto.getRandomValues(new Uint8Array(32))].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  const attempt = { idempotencyKey: crypto.randomUUID(), receiptToken, signature };
  try { sessionStorage.setItem(CHECKOUT_ATTEMPT_STORAGE_KEY, JSON.stringify(attempt)); } catch { /* ignore */ }
  return attempt;
}

function clearCheckoutAttempt() {
  try { sessionStorage.removeItem(CHECKOUT_ATTEMPT_STORAGE_KEY); } catch { /* ignore */ }
}
