import { useState, useEffect, useRef } from "react";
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

  const [errors, setErrors] = useState<Partial<Record<keyof DeliveryFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const checkoutAttemptRef = useRef<CheckoutAttempt | null>(null);
  const [quote, setQuote] = useState<CheckoutQuote | null>(null);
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
  }, [quoteSignature]);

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

  const handleProceedToPayment = async () => {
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
        }),
      });
      const data = await response.json().catch(() => null);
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
              You have selected handcrafted pre-order colorways. These bespoke pieces take <strong>8 – 12 weeks</strong> to arrive to dispatch after verified payment. In-stock pairs (Black / Obsidian) dispatch within 24–48 hours after verified payment.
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
            {checkoutError && (
              <p role="alert" className="mb-4 border border-destructive/40 bg-destructive/10 p-3 text-xs text-destructive">
                {checkoutError}
              </p>
            )}
            <CheckoutOrderSummary
              subtotalGHS={subtotalGHS}
              quotedSubtotalGHS={quote ? quote.subtotalPesewas / 100 : undefined}
              deliveryFeeGHS={quote ? quote.deliveryFeePesewas / 100 : undefined}
              totalGHS={quote ? quote.totalPesewas / 100 : undefined}
              quoteStatus={quoteStatus}
              totalItems={totalItems}
              hasPreorder={items.some((item) => isPreorderColor(item.product.id, item.color))}
              isSubmitting={isSubmitting}
              onProceedToPayment={handleProceedToPayment}
            />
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
