import { useState } from "react";
import { REGIONS } from "@/lib/constants";
import { getRegionalDeliveryEstimate } from "@/lib/delivery-estimate";

export interface DeliveryFormData {
  fullName: string;
  phone: string;
  whatsapp: string;
  email: string;
  region: string;
  city: string;
  address: string;
  notes: string;
}

interface DeliveryFormProps {
  data: DeliveryFormData;
  errors: Partial<Record<keyof DeliveryFormData, string>>;
  onChange: <K extends keyof DeliveryFormData>(field: K, value: DeliveryFormData[K]) => void;
  section?: "all" | "contact" | "delivery";
}

const inputCls =
  "w-full border border-border bg-background px-3.5 py-3 text-base sm:text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-accent focus:ring-1 focus:ring-accent";

export function DeliveryForm({ data, errors, onChange, section = "all" }: DeliveryFormProps) {
  const [sameAsPhone, setSameAsPhone] = useState(
    () => Boolean(data.phone && data.whatsapp && data.phone === data.whatsapp)
  );

  const handlePhoneChange = (value: string) => {
    onChange("phone", value);
    if (sameAsPhone) {
      onChange("whatsapp", value);
    }
  };

  const handleToggleSameAsPhone = (checked: boolean) => {
    setSameAsPhone(checked);
    if (checked) {
      onChange("whatsapp", data.phone);
    }
  };

  const showContact = section === "all" || section === "contact";
  const showDelivery = section === "all" || section === "delivery";
  const deliveryEstimate = getRegionalDeliveryEstimate(data.region);

  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-3">
        <h2 className="font-sans font-bold text-lg uppercase tracking-tight text-foreground">
          {section === "contact"
            ? "Contact Details"
            : section === "delivery"
              ? "Delivery Address"
              : "Delivery & Contact Details"}
        </h2>
        <p className="text-xs text-muted-foreground mt-0.5">
          {section === "contact"
            ? "We'll use these details for order updates, receipts, and courier coordination."
            : "Enter the recipient's delivery address in Ghana."}
        </p>
      </div>

      {showContact && (
        <>
          {/* Full Name */}
          <div className="space-y-1.5">
            <label htmlFor="fullName" className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground">
              Recipient Full Name <span className="text-accent">*</span>
            </label>
            <input
              id="fullName"
              type="text"
              value={data.fullName}
              onChange={(e) => onChange("fullName", e.target.value)}
              placeholder="e.g. Kwame Mensah"
              maxLength={80}
              className={inputCls}
            />
            {errors.fullName && (
              <p className="text-[11px] text-destructive font-medium">{errors.fullName}</p>
            )}
          </div>

          {/* Phone Numbers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label htmlFor="phone" className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground">
                Mobile Number (MoMo / Calls) <span className="text-accent">*</span>
              </label>
              <input
                id="phone"
                type="tel"
                inputMode="tel"
                value={data.phone}
                onChange={(e) => handlePhoneChange(e.target.value)}
                placeholder="024 XXX XXXX or +233 24..."
                className={inputCls}
              />
              {errors.phone ? (
                <p className="text-[11px] text-destructive font-medium">{errors.phone}</p>
              ) : (
                <p className="text-[10px] text-muted-foreground">For delivery driver calls</p>
              )}
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="whatsapp" className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground">
                  WhatsApp Number <span className="text-accent">*</span>
                </label>
                <label className="inline-flex items-center gap-1.5 text-[10px] font-medium text-muted-foreground cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={sameAsPhone}
                    onChange={(e) => handleToggleSameAsPhone(e.target.checked)}
                    className="h-3.5 w-3.5 accent-accent cursor-pointer"
                  />
                  <span>Same as mobile</span>
                </label>
              </div>
              <input
                id="whatsapp"
                type="tel"
                inputMode="tel"
                value={data.whatsapp}
                disabled={sameAsPhone}
                onChange={(e) => onChange("whatsapp", e.target.value)}
                placeholder="024 XXX XXXX"
                className={`${inputCls} ${sameAsPhone ? "opacity-60 cursor-not-allowed bg-secondary/20" : ""}`}
              />
              {errors.whatsapp ? (
                <p className="text-[11px] text-destructive font-medium">{errors.whatsapp}</p>
              ) : (
                <p className="text-[10px] text-muted-foreground">For delivery updates & receipts</p>
              )}
            </div>
          </div>

          {/* Email Address */}
          <div className="space-y-1.5">
            <label htmlFor="email" className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground">
              Email Address <span className="text-accent">*</span>
            </label>
            <input
              id="email"
              type="email"
              value={data.email}
              onChange={(e) => onChange("email", e.target.value)}
              placeholder="kwame.mensah@example.com"
              className={inputCls}
            />
            {errors.email ? (
              <p className="text-[11px] text-destructive font-medium">{errors.email}</p>
            ) : (
              <p className="text-[10px] text-muted-foreground">For electronic invoice & payment confirmation</p>
            )}
          </div>
        </>
      )}

      {showDelivery && (
        <>
          {/* Region and City */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label htmlFor="region" className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground">
                Region <span className="text-accent">*</span>
              </label>
              <select
                id="region"
                value={data.region}
                onChange={(e) => onChange("region", e.target.value)}
                className={inputCls}
              >
                <option value="">Select a region...</option>
                {REGIONS.map((r) => (
                  <option key={r} value={r}>
                    {r} Region
                  </option>
                ))}
              </select>
              {errors.region && (
                <p className="text-[11px] text-destructive font-medium">{errors.region}</p>
              )}
              {deliveryEstimate && (
                <p role="status" className="text-xs text-muted-foreground">
                  Estimated courier delivery once ready · <strong className="text-foreground">{deliveryEstimate}</strong>
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="city" className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground">
                City / Town <span className="text-accent">*</span>
              </label>
              <input
                id="city"
                type="text"
                value={data.city}
                onChange={(e) => onChange("city", e.target.value)}
                placeholder="e.g. Accra, Kumasi, Takoradi"
                maxLength={60}
                className={inputCls}
              />
              {errors.city && (
                <p className="text-[11px] text-destructive font-medium">{errors.city}</p>
              )}
            </div>
          </div>

          {/* Digital Address / Landmark */}
          <div className="space-y-1.5">
            <label htmlFor="address" className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground">
              GhanaPost GPS / Landmark / Street Address <span className="text-accent">*</span>
            </label>
            <textarea
              id="address"
              value={data.address}
              onChange={(e) => onChange("address", e.target.value)}
              placeholder="e.g. GA-183-9021, East Legon near Palace Mall, House No. 14"
              rows={3}
              maxLength={180}
              className={`${inputCls} resize-none`}
            />
            {errors.address ? (
              <p className="text-[11px] text-destructive font-medium">{errors.address}</p>
            ) : (
              <p className="text-[10px] text-muted-foreground">
                Include a nearby landmark or digital address code for accurate delivery
              </p>
            )}
          </div>

          {/* Optional Delivery Instructions */}
          <div className="space-y-1.5">
            <label htmlFor="notes" className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground">
              Delivery Notes <span className="text-muted-foreground font-normal lowercase">(optional)</span>
            </label>
            <textarea
              id="notes"
              value={data.notes}
              onChange={(e) => onChange("notes", e.target.value)}
              placeholder="e.g. Please call before arrival or deliver after 2 PM."
              rows={2}
              maxLength={200}
              className={`${inputCls} resize-none`}
            />
          </div>
        </>
      )}
    </div>
  );
}
