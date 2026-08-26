import { useEffect, useMemo, useState } from "react";
import { X, ArrowRight, ArrowLeft, Check, MessageCircle } from "lucide-react";
import { z } from "zod";
import {
  BRAND_NAME,
  REGIONS,
  SIZES,
  buildWhatsappUrl,
  formatGHS,
  type Product,
} from "@/lib/lookbook";

type Props = {
  product: Product | null;
  onClose: () => void;
};

type FormState = {
  size: number | null;
  color: string;
  receiver: string;
  primary: string;
  whatsapp: string;
  secondary: string;
  region: string;
  city: string;
  address: string;
};

const phoneRegex = /^(?:\+?233|0)\d{9}$/; // accepts 0XXXXXXXXX or +233XXXXXXXXX

const step2Schema = z.object({
  receiver: z.string().trim().min(2, "Enter the receiver's full name").max(80),
  primary: z.string().trim().regex(phoneRegex, "Enter a valid Ghana mobile number"),
  whatsapp: z.string().trim().regex(phoneRegex, "Enter a valid WhatsApp number"),
  secondary: z
    .string()
    .trim()
    .max(20)
    .refine((v) => v === "" || phoneRegex.test(v), "Invalid secondary number"),
});

const step3Schema = z.object({
  region: z.string().min(1, "Select a region"),
  city: z.string().trim().min(2, "Enter a city or town").max(60),
  address: z.string().trim().min(4, "Add a digital address or landmark").max(160),
});

export function OrderModal({ product, onClose }: Props) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormState>({
    size: null,
    color: "",
    receiver: "",
    primary: "",
    whatsapp: "",
    secondary: "",
    region: "",
    city: "",
    address: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState(false);

  // Reset state when product changes
  useEffect(() => {
    if (product) {
      setStep(1);
      setConfirmed(false);
      setErrors({});
      setForm((f) => ({
        ...f,
        size: null,
        color: product.colors[0]?.name ?? "",
      }));
    }
  }, [product]);

  // Lock body scroll
  useEffect(() => {
    if (!product) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [product, onClose]);

  const whatsappMessage = useMemo(() => {
    if (!product) return "";
    const lines = [
      `Hi ${BRAND_NAME}! I just placed a delivery request through your website. Here are my order details:`,
      ``,
      `- *Product:* ${product.name} (Size ${form.size} / ${form.color})`,
      `- *Price:* ${formatGHS(product.priceGHS)}`,
      `- *Receiver:* ${form.receiver}`,
      `- *Contact:* ${form.primary}${form.secondary ? ` (alt: ${form.secondary})` : ""}`,
      `- *WhatsApp:* ${form.whatsapp}`,
      `- *Delivery Address:* ${form.city}, ${form.region} Region (${form.address})`,
      ``,
      `Please confirm MoMo payment details to process my dispatch!`,
    ];
    return lines.join("\n");
  }, [product, form]);

  if (!product) return null;

  const update = <K extends keyof FormState>(k: K, v: FormState[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => {
      const { [k as string]: _, ...rest } = e;
      return rest;
    });
  };

  const validateStep = (): boolean => {
    if (step === 1) {
      const e: Record<string, string> = {};
      if (!form.size) e.size = "Select a size";
      if (!form.color) e.color = "Select a colour";
      setErrors(e);
      return Object.keys(e).length === 0;
    }
    if (step === 2) {
      const r = step2Schema.safeParse(form);
      if (!r.success) {
        const e: Record<string, string> = {};
        r.error.issues.forEach((i) => (e[i.path[0] as string] = i.message));
        setErrors(e);
        return false;
      }
      setErrors({});
      return true;
    }
    if (step === 3) {
      const r = step3Schema.safeParse(form);
      if (!r.success) {
        const e: Record<string, string> = {};
        r.error.issues.forEach((i) => (e[i.path[0] as string] = i.message));
        setErrors(e);
        return false;
      }
      setErrors({});
      return true;
    }
    return true;
  };

  const next = () => {
    if (!validateStep()) return;
    if (step < 3) setStep(step + 1);
    else setConfirmed(true);
  };

  const back = () => (step > 1 ? setStep(step - 1) : onClose());

  return (
    <div
      className="fixed inset-0 z-50 flex items-stretch justify-center bg-foreground/60 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex h-full w-full max-w-2xl flex-col overflow-y-auto bg-background sm:h-auto sm:max-h-[92vh] sm:border sm:border-border"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-background/95 px-5 py-4 backdrop-blur sm:px-8">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-muted-foreground">
              {confirmed ? "Order Confirmed" : `Step ${step} of 3`}
            </p>
            <h2 className="mt-1 font-sans font-bold text-xl leading-tight sm:text-2xl uppercase tracking-tight">
              {confirmed ? "Delivery Request Logged." : product.name}
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="-mr-2 inline-flex h-9 w-9 items-center justify-center text-foreground/70 hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {!confirmed && (
          <div className="border-b border-border px-5 py-3 sm:px-8">
            <div className="flex items-center gap-2">
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className={`h-px flex-1 transition-colors ${
                    s <= step ? "bg-accent" : "bg-border"
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        <div className="flex-1 px-5 py-7 sm:px-8 sm:py-10">
          {confirmed ? (
            <ConfirmationView
              product={product}
              form={form}
              waUrl={buildWhatsappUrl(whatsappMessage)}
            />
          ) : step === 1 ? (
            <Step1 product={product} form={form} update={update} errors={errors} />
          ) : step === 2 ? (
            <Step2 form={form} update={update} errors={errors} />
          ) : (
            <Step3 form={form} update={update} errors={errors} />
          )}
        </div>

        {!confirmed && (
          <div className="sticky bottom-0 flex items-center justify-between border-t border-border bg-background px-5 py-4 sm:px-8">
            <button
              onClick={back}
              className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {step === 1 ? "Cancel" : "Back"}
            </button>
            <button
              onClick={next}
              className="inline-flex items-center gap-2 bg-foreground px-6 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-background transition-colors hover:bg-accent"
            >
              {step === 3 ? "Confirm Request" : "Continue"}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  error,
  children,
  hint,
}: {
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
        {label}
      </span>
      <div className="mt-2">{children}</div>
      {hint && !error && <p className="mt-1.5 text-[11px] text-muted-foreground">{hint}</p>}
      {error && <p className="mt-1.5 text-[11px] text-destructive">{error}</p>}
    </label>
  );
}

const inputCls =
  "w-full border border-border bg-background px-3 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-accent focus:ring-1 focus:ring-accent";

function Step1({
  product,
  form,
  update,
  errors,
}: {
  product: Product;
  form: FormState;
  update: <K extends keyof FormState>(k: K, v: FormState[K]) => void;
  errors: Record<string, string>;
}) {
  return (
    <div className="space-y-7">
      <div className="flex gap-4 border border-border p-4">
        <img
          src={product.image}
          alt=""
          className="h-20 w-20 shrink-0 object-cover sm:h-24 sm:w-24"
        />
        <div className="min-w-0">
          <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            {product.category}
          </p>
          <p className="mt-0.5 truncate font-sans font-semibold text-base sm:text-lg uppercase tracking-tight">{product.name}</p>
          <p className="mt-1 text-sm font-medium">{formatGHS(product.priceGHS)}</p>
        </div>
      </div>

      <Field label="Select Size (EU)" error={errors.size}>
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
          {SIZES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => update("size", s)}
              className={`h-11 border text-sm transition-colors ${
                form.size === s
                  ? "border-foreground bg-foreground text-background"
                  : "border-border hover:border-foreground"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </Field>

      <Field label="Select Colour" error={errors.color}>
        <div className="flex flex-wrap gap-2">
          {product.colors.map((c) => {
            const active = form.color === c.name;
            return (
              <button
                key={c.name}
                type="button"
                onClick={() => update("color", c.name)}
                className={`inline-flex items-center gap-2 border px-3 py-2 text-xs transition-colors ${
                  active ? "border-foreground" : "border-border hover:border-foreground"
                }`}
              >
                <span
                  className="h-3.5 w-3.5 rounded-full border border-border"
                  style={{ backgroundColor: c.hex }}
                />
                {c.name}
              </button>
            );
          })}
        </div>
      </Field>
    </div>
  );
}

function Step2({
  form,
  update,
  errors,
}: {
  form: FormState;
  update: <K extends keyof FormState>(k: K, v: FormState[K]) => void;
  errors: Record<string, string>;
}) {
  return (
    <div className="space-y-5">
      <Field label="Receiver's Full Name" error={errors.receiver}>
        <input
          className={inputCls}
          value={form.receiver}
          onChange={(e) => update("receiver", e.target.value)}
          placeholder="Kwame Mensah"
          maxLength={80}
        />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Primary Mobile (MoMo)"
          error={errors.primary}
          hint="Format: 024 XXX XXXX or +233 24 XXX XXXX"
        >
          <input
            className={inputCls}
            value={form.primary}
            onChange={(e) => update("primary", e.target.value)}
            placeholder="0241234567"
            inputMode="tel"
          />
        </Field>
        <Field label="WhatsApp Number" error={errors.whatsapp}>
          <input
            className={inputCls}
            value={form.whatsapp}
            onChange={(e) => update("whatsapp", e.target.value)}
            placeholder="0241234567"
            inputMode="tel"
          />
        </Field>
      </div>
      <Field label="Secondary Number (optional)" error={errors.secondary}>
        <input
          className={inputCls}
          value={form.secondary}
          onChange={(e) => update("secondary", e.target.value)}
          placeholder="0301234567"
          inputMode="tel"
        />
      </Field>
    </div>
  );
}

function Step3({
  form,
  update,
  errors,
}: {
  form: FormState;
  update: <K extends keyof FormState>(k: K, v: FormState[K]) => void;
  errors: Record<string, string>;
}) {
  return (
    <div className="space-y-5">
      <Field label="Region" error={errors.region}>
        <select
          className={inputCls}
          value={form.region}
          onChange={(e) => update("region", e.target.value)}
        >
          <option value="">Select a region</option>
          {REGIONS.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </Field>
      <Field label="City / Town" error={errors.city}>
        <input
          className={inputCls}
          value={form.city}
          onChange={(e) => update("city", e.target.value)}
          placeholder="Kumasi"
          maxLength={60}
        />
      </Field>
      <Field
        label="Local Digital Address / Landmark"
        error={errors.address}
        hint="e.g. GA-123-4567, near KNUST Main Gate"
      >
        <textarea
          className={`${inputCls} min-h-[96px] resize-none`}
          value={form.address}
          onChange={(e) => update("address", e.target.value)}
          maxLength={160}
        />
      </Field>
    </div>
  );
}

function ConfirmationView({
  product,
  form,
  waUrl,
}: {
  product: Product;
  form: FormState;
  waUrl: string;
}) {
  return (
    <div className="space-y-8">
      <div className="flex flex-col items-start gap-4">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-accent text-accent">
          <Check className="h-4 w-4" strokeWidth={2} />
        </span>
        <div>
          <h3 className="font-serif text-2xl leading-tight sm:text-3xl">
            Delivery Request Logged.
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Secure your order via WhatsApp below. Our atelier will confirm MoMo details and dispatch
            within 24 hours.
          </p>
        </div>
      </div>

      <dl className="divide-y divide-border border-y border-border text-sm">
        <Row label="Product" value={`${product.name} — Size ${form.size} / ${form.color}`} />
        <Row label="Price" value={formatGHS(product.priceGHS)} />
        <Row label="Receiver" value={form.receiver} />
        <Row label="Contact" value={`${form.primary}${form.secondary ? ` · ${form.secondary}` : ""}`} />
        <Row label="WhatsApp" value={form.whatsapp} />
        <Row label="Delivery" value={`${form.city}, ${form.region} — ${form.address}`} />
      </dl>

      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex w-full items-center justify-center gap-2 bg-accent px-6 py-4 text-[11px] font-medium uppercase tracking-[0.22em] text-accent-foreground transition-opacity hover:opacity-90"
      >
        <MessageCircle className="h-4 w-4" />
        Proceed to WhatsApp Payment
      </a>
      <p className="text-center text-[11px] text-muted-foreground">
        You'll be handed off to WhatsApp with your order pre-filled.
      </p>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[110px_1fr] gap-4 py-3 sm:grid-cols-[140px_1fr]">
      <dt className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
        {label}
      </dt>
      <dd className="text-sm leading-relaxed">{value}</dd>
    </div>
  );
}
