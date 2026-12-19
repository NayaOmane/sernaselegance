import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Clock3, LoaderCircle, RefreshCw } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { formatGHS } from "@/lib/utils";
import { OrderReceipt, type ReceiptDetails } from "@/components/OrderReceipt";
import { BRAND_NAME } from "@/lib/constants";

const DELIVERY_SESSION_STORAGE_KEY = "the_leather_dispatch_delivery_session_v1";
const CHECKOUT_ATTEMPT_STORAGE_KEY = "the_leather_dispatch_checkout_attempt_v1";

type Order = ReceiptDetails & {
  paymentStatus: "pending" | "paid" | "failed" | "refunded";
};

export function OrderConfirmationPage() {
  const [params] = useSearchParams();
  const { clearCart } = useCart();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const orderId = params.get("order") || "";
  const receipt = params.get("receipt") || "";

  const loadOrder = async () => {
    if (!orderId || !receipt) {
      setError("This order confirmation link is incomplete.");
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const endpoint = "/api/orders/" + encodeURIComponent(orderId) + "?receipt=" + encodeURIComponent(receipt);
      const response = await fetch(endpoint);
      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.order) throw new Error(data?.error || "We could not retrieve this order.");
      setOrder(data.order);
      if (data.order.paymentStatus === "paid") {
        clearCart();
        clearCheckoutSessionData();
      }
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "We could not retrieve this order.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { void loadOrder(); }, []);

  if (!loading && !error && order?.paymentStatus === "paid") return <OrderReceipt order={order} />;
  const pending = order?.paymentStatus === "pending";

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-2xl items-center px-6 py-16 sm:px-10">
      <section className="w-full border border-border bg-card p-6 shadow-sm sm:p-10">
        {loading ? (
          <div className="flex flex-col items-center py-12 text-center">
            <LoaderCircle className="h-8 w-8 animate-spin text-accent" />
            <h1 className="mt-5 font-serif text-2xl font-bold">Confirming your order</h1>
            <p className="mt-2 text-sm text-muted-foreground">We are securely confirming your payment status.</p>
          </div>
        ) : error ? (
          <div className="py-8 text-center">
            <h1 className="font-serif text-2xl font-bold">Order confirmation unavailable</h1>
            <p role="alert" className="mt-3 text-sm text-destructive">{error}</p>
            <Link to="/collection" className="mt-7 inline-flex bg-foreground px-5 py-3 text-xs font-bold uppercase tracking-wider text-background">Return to collection</Link>
          </div>
        ) : order ? (
          <div>
            <div className="flex items-start gap-4 border-b border-border pb-6">
              <Clock3 className="h-9 w-9 shrink-0 text-amber-600" />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-accent">{BRAND_NAME}</p>
                <h1 className="mt-1 font-serif text-2xl font-bold sm:text-3xl">{pending ? "Confirming your payment" : order.paymentStatus === "refunded" ? "Payment refunded" : "Payment failed"}</h1>
                {pending && <p className="mt-2 text-sm text-muted-foreground">Check again in a moment for an update from Paystack.</p>}
              </div>
            </div>
            <dl className="my-7 space-y-3 text-sm">
              <div className="flex justify-between gap-6"><dt className="text-muted-foreground">Order reference</dt><dd className="font-mono text-xs text-foreground break-all">{order.id}</dd></div>
              <div className="flex justify-between gap-6"><dt className="text-muted-foreground">Fulfilment</dt><dd className="font-semibold capitalize">{order.fulfilmentType.replaceAll("_", " ")}</dd></div>
              <div className="flex justify-between gap-6"><dt className="text-muted-foreground">Courier delivery fee</dt><dd className="font-semibold">{order.deliveryFeePesewas > 0 ? `${formatGHS(order.deliveryFeePesewas / 100)} included` : "Payable on delivery"}</dd></div>
              <div className="flex justify-between gap-6 border-t border-border pt-3"><dt className="font-semibold">Order total</dt><dd className="font-serif text-lg font-bold">{formatGHS(order.totalPesewas / 100)}</dd></div>
            </dl>
            {pending && <button type="button" onClick={loadOrder} className="inline-flex w-full items-center justify-center gap-2 border border-foreground px-5 py-3 text-xs font-bold uppercase tracking-wider text-foreground hover:bg-secondary"><RefreshCw className="h-4 w-4" />Check payment status</button>}
            <Link to="/collection" className="mt-6 block text-center text-xs font-bold uppercase tracking-wider underline underline-offset-4">Continue shopping</Link>
          </div>
        ) : null}
      </section>
    </div>
  );
}

function clearCheckoutSessionData() {
  try {
    sessionStorage.removeItem(DELIVERY_SESSION_STORAGE_KEY);
    sessionStorage.removeItem(CHECKOUT_ATTEMPT_STORAGE_KEY);
  } catch {
    // Ignore unavailable browser storage.
  }
}
