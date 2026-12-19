import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle2, Clock3, LoaderCircle, MessageCircle, RefreshCw, ShieldCheck } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { formatGHS } from "@/lib/utils";
import { createReceiptBlob, type ReceiptOrder } from "@/lib/receipt";
import { BRAND_NAME } from "@/lib/constants";

const DELIVERY_SESSION_STORAGE_KEY = "the_leather_dispatch_delivery_session_v1";
const CHECKOUT_ATTEMPT_STORAGE_KEY = "the_leather_dispatch_checkout_attempt_v1";

type Order = {
  id: string;
  paymentStatus: "pending" | "paid" | "failed" | "refunded";
  fulfilmentStatus: string;
  fulfilmentType: "in_stock" | "preorder" | "mixed";
  subtotalPesewas: number;
  deliveryFeePesewas: number;
  totalPesewas: number;
  dispatchWindow: string;
  purchaserName?: string;
  paidAt?: string | null;
  whatsappReceiptUrl?: string | null;
  items?: ReceiptOrder["items"];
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

  const paid = order?.paymentStatus === "paid";
  const pending = order?.paymentStatus === "pending";

  const withReceipt = (action: (url: string) => void) => {
    if (!order || !paid || !order.purchaserName || !order.items) return;
    const url = URL.createObjectURL(createReceiptBlob({
      id: order.id, purchaserName: order.purchaserName, paidAt: order.paidAt || null,
      fulfilmentType: order.fulfilmentType, dispatchWindow: order.dispatchWindow,
      subtotalPesewas: order.subtotalPesewas, deliveryFeePesewas: order.deliveryFeePesewas,
      totalPesewas: order.totalPesewas, items: order.items,
    }));
    action(url);
    window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
  };

  const openReceipt = () => withReceipt((url) => window.open(url, "_blank", "noopener,noreferrer"));
  const downloadReceipt = () => withReceipt((url) => {
    const link = document.createElement("a");
    link.href = url;
    link.download = "the-leather-dispatch-receipt-" + orderId + ".html";
    link.click();
  });

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-2xl items-center px-6 py-16 sm:px-10">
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
              {paid ? <CheckCircle2 className="h-9 w-9 shrink-0 text-emerald-600" /> : <Clock3 className="h-9 w-9 shrink-0 text-amber-600" />}
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-accent">{BRAND_NAME}</p>
                <h1 className="mt-1 font-serif text-2xl font-bold sm:text-3xl">{paid ? "Payment confirmed" : "Payment is being confirmed"}</h1>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{paid ? "Your order is now in " + order.fulfilmentStatus.replaceAll("_", " ") + "." : "Your payment is not yet confirmed. This page will check Paystack safely when you refresh."}</p>
              </div>
            </div>
            <dl className="my-7 space-y-3 text-sm">
              <div className="flex justify-between gap-6"><dt className="text-muted-foreground">Order reference</dt><dd className="font-mono text-xs text-foreground">{order.id}</dd></div>
              <div className="flex justify-between gap-6"><dt className="text-muted-foreground">Fulfilment</dt><dd className="font-semibold capitalize">{order.fulfilmentType.replaceAll("_", " ")}</dd></div>
              <div className="flex justify-between gap-6"><dt className="text-muted-foreground">Courier delivery fee</dt><dd className="font-semibold">{order.deliveryFeePesewas > 0 ? `${formatGHS(order.deliveryFeePesewas / 100)} included` : "Payable on delivery"}</dd></div>
              <div className="flex justify-between gap-6 border-t border-border pt-3"><dt className="font-semibold">Total paid online</dt><dd className="font-serif text-lg font-bold">{formatGHS(order.totalPesewas / 100)}</dd></div>
            </dl>
            {pending && <button type="button" onClick={loadOrder} className="inline-flex w-full items-center justify-center gap-2 border border-foreground px-5 py-3 text-xs font-bold uppercase tracking-wider text-foreground hover:bg-secondary"><RefreshCw className="h-4 w-4" />Check payment status</button>}
            {paid && <div className="border-t border-border pt-5"><div className="mb-3 flex items-start gap-2 text-xs text-muted-foreground"><ShieldCheck className="h-4 w-4 shrink-0 text-accent" />Your private payment receipt is ready. Open it to print or save it as a PDF.</div><div className="grid gap-3 sm:grid-cols-2"><button type="button" onClick={openReceipt} className="border border-foreground bg-foreground px-4 py-3 text-xs font-bold uppercase tracking-wider text-background">Open receipt</button><button type="button" onClick={downloadReceipt} className="border border-foreground px-4 py-3 text-xs font-bold uppercase tracking-wider text-foreground">Download receipt</button></div></div>}
            {paid && order.whatsappReceiptUrl && (
              <div className="mt-5 border-t border-border pt-5">
                <a href={order.whatsappReceiptUrl} target="_blank" rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 border border-foreground px-4 py-3 text-xs font-bold uppercase tracking-wider text-foreground hover:bg-secondary">
                  <MessageCircle className="h-4 w-4" /> Send Receipt to Sernas
                </a>
                <p className="mt-2 text-xs text-muted-foreground">Opens WhatsApp with your order and delivery details. Tap Send to share them with Sernas.</p>
              </div>
            )}
            <Link to="/collection" className="mt-6 block text-center text-xs font-bold uppercase tracking-wider underline underline-offset-4">Continue shopping</Link>
          </div>
        ) : null}
      </section>
    </main>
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
