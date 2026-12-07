import { ArrowRight, ShieldCheck, Truck, RefreshCw, Lock, Clock } from "lucide-react";
import { formatGHS } from "@/lib/utils";

interface CheckoutOrderSummaryProps {
  subtotalGHS: number;
  quotedSubtotalGHS?: number;
  deliveryFeeGHS?: number;
  totalGHS?: number;
  quoteStatus?: "loading" | "ready" | "unavailable";
  totalItems: number;
  hasPreorder?: boolean;
  isSubmitting?: boolean;
  onProceedToPayment: () => void;
}

export function CheckoutOrderSummary({
  subtotalGHS,
  quotedSubtotalGHS,
  deliveryFeeGHS,
  totalGHS,
  quoteStatus = "unavailable",
  totalItems,
  hasPreorder = false,
  isSubmitting,
  onProceedToPayment,
}: CheckoutOrderSummaryProps) {
  return (
    <div className="border border-border bg-secondary/15 p-6 sm:p-7 space-y-6 sticky top-24">
      <div className="flex items-center justify-between border-b border-border pb-4">
        <h2 className="font-sans font-bold text-base uppercase tracking-[0.16em] text-foreground">
          Order Summary
        </h2>
        <span className="text-xs uppercase tracking-wider text-muted-foreground">
          {totalItems} {totalItems === 1 ? "Pair" : "Pairs"}
        </span>
      </div>

      {/* Pricing Breakdown */}
      <div className="space-y-3.5 text-xs uppercase tracking-wider">
        <div className="flex items-center justify-between text-muted-foreground">
          <span>Items Subtotal</span>
          <span className="font-sans font-bold text-foreground text-sm">
            {formatGHS(quotedSubtotalGHS ?? subtotalGHS)}
          </span>
        </div>

        <div className="flex items-center justify-between text-muted-foreground">
          <span>Delivery</span>
          <span className="font-sans font-bold text-foreground text-sm">
            {quoteStatus === "ready" && deliveryFeeGHS !== undefined ? formatGHS(deliveryFeeGHS) : "Calculated at checkout"}
          </span>
        </div>

        <div className="flex items-center justify-between text-muted-foreground">
          <span>Payment</span>
          <span className="text-[11px] font-semibold text-emerald-600">MoMo / Card</span>
        </div>
      </div>

      {hasPreorder && (
        <div className="flex items-start gap-2 bg-amber-500/10 border border-amber-500/30 p-3 text-[11px] text-amber-900 dark:text-amber-200 leading-snug">
          <Clock className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <span>
            <strong className="uppercase tracking-wider">Pre-Order Notice:</strong> Your bag contains pieces made on pre-order (dispatches in 8–12 weeks).
          </span>
        </div>
      )}

      <hr className="border-border" />

      {/* Total */}
      <div className="flex items-baseline justify-between">
        <div>
          <span className="font-sans font-bold text-sm uppercase tracking-wider text-foreground block">
            Total Payable
          </span>
          <span className="text-[10px] text-muted-foreground lowercase">
            {quoteStatus === "ready" ? "Verified server-side before Paystack" : "Complete delivery details to calculate"}
          </span>
        </div>
        <span className="font-sans font-extrabold text-2xl sm:text-3xl text-foreground">
          {quoteStatus === "ready" && totalGHS !== undefined ? formatGHS(totalGHS) : "—"}
        </span>
      </div>

      {/* Primary Action Button */}
      <button
        type="button"
        disabled={isSubmitting || totalItems === 0}
        onClick={onProceedToPayment}
        className="w-full inline-flex items-center justify-center gap-2 border border-foreground bg-foreground px-6 py-4 text-xs font-bold uppercase tracking-[0.22em] text-background transition-all duration-200 hover:bg-accent hover:border-accent disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shadow-sm"
      >
        <Lock className="h-3.5 w-3.5" />
        {isSubmitting ? "Processing..." : hasPreorder ? "Proceed with Pre-Order" : "Proceed to Payment"}
        <ArrowRight className="h-4 w-4" />
      </button>

      <p className="text-[11px] text-center text-muted-foreground">
        By proceeding, you agree to our{" "}
        <a href="/terms-of-service" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
          Terms of Service
        </a>{" "}
        and{" "}
        <a href="/privacy-policy" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
          Privacy Policy
        </a>
        .
      </p>

      {/* Trust & Guarantee Notes */}
      <div className="border-t border-border pt-5 space-y-3 text-xs text-muted-foreground">
        <div className="flex items-start gap-2.5">
          <Truck className="h-4 w-4 text-accent shrink-0 mt-0.5" />
          <span>48-Hour delivery for in-stock pairs across all 16 Ghana regions.</span>
        </div>
        <div className="flex items-start gap-2.5">
          <ShieldCheck className="h-4 w-4 text-accent shrink-0 mt-0.5" />
          <span>100% Genuine leather certified and vetted before packaging.</span>
        </div>
        <div className="flex items-start gap-2.5">
          <RefreshCw className="h-4 w-4 text-accent shrink-0 mt-0.5" />
          <span>48-Hour size exchange guarantee on all unworn pairs.</span>
        </div>
      </div>
    </div>
  );
}
