import { useRef } from "react";
import { Check, Printer } from "lucide-react";
import { useProductCatalog } from "@/context/ProductCatalogContext";
import { BRAND_NAME } from "@/lib/constants";
import { formatGHS } from "@/lib/utils";
import { sizeLabel } from "../../functions/lib/product-sizing.js";
import styles from "./receipt.css?inline";

export type ReceiptDetails = {
  id: string;
  purchaserName?: string;
  paidAt?: string | null;
  deliveryAddress?: string | null;
  whatsappReceiptUrl?: string | null;
  fulfilmentType: "in_stock" | "preorder" | "mixed";
  subtotalPesewas: number;
  deliveryFeePesewas: number;
  totalPesewas: number;
  items?: Array<{
    productId: string;
    productName: string;
    productCategory?: string;
    sizeEu: number;
    colourName: string;
    quantity: number;
    unitPricePesewas: number;
  }>;
};

function paymentDate(value: string) {
  const date = new Date(/^\d{4}-\d\d-\d\d[ T]\d\d:\d\d:\d\d$/.test(value) ? value.replace(" ", "T") + "Z" : value);
  return Number.isNaN(date.getTime()) ? "" : date.toLocaleDateString("en-GH", {
    day: "numeric", month: "short", year: "numeric", timeZone: "Africa/Accra",
  });
}

export function OrderReceipt({ order }: { order: ReceiptDetails }) {
  const { products } = useProductCatalog();
  const paper = useRef<HTMLElement>(null);
  const date = order.paidAt && paymentDate(order.paidAt);
  const money = (amount: number) => formatGHS(amount / 100);

  // Print a clean document so browser headers cannot include the private confirmation URL.
  function printReceipt() {
    if (!paper.current) return;
    const preview = window.open("", "_blank");
    if (!preview) {
      window.alert("Allow pop-ups to print or save your receipt.");
      return;
    }
    preview.opener = null;
    preview.document.title = "Sernas receipt " + order.id;
    const style = preview.document.createElement("style");
    style.textContent = styles;
    preview.document.head.append(style);
    preview.document.body.append(paper.current.cloneNode(true));
    preview.addEventListener("afterprint", () => preview.close(), { once: true });
    Promise.all(Array.from(preview.document.images, image => image.decode().catch(() => undefined)))
      .then(() => { if (!preview.closed) preview.print(); });
  }

  return (
    <div className="mx-auto max-w-3xl px-3 py-8 sm:px-8 sm:py-16">
      <style>{styles}</style>
      <article ref={paper} className="sernas-receipt">
        <header>
          <strong>{BRAND_NAME}</strong>
          <span><Check size={14} aria-hidden /> Paid</span>
        </header>
        <h1>Payment confirmed</h1>
        <p>Thank you{order.purchaserName ? ", " + order.purchaserName : ""}. We’ve received your order.</p>
        {order.whatsappReceiptUrl && (
          <p className="receipt-next-step">
            Please send your delivery details to Sernas via WhatsApp to help us process your order.
          </p>
        )}
        <dl>
          {date && <div><dt>Paid on</dt><dd>{date}</dd></div>}
          <div><dt>Order reference</dt><dd>{order.id}</dd></div>
          {order.deliveryAddress && <div><dt>Delivery address</dt><dd>{order.deliveryAddress}</dd></div>}
        </dl>
        <ul aria-label="Order items">
          {order.items?.map((item, index) => {
            const image = products.find(product => product.id === item.productId)?.image;
            return (
              <li key={index}>
                {image && <img src={image} alt="" referrerPolicy="no-referrer" onError={event => { event.currentTarget.hidden = true; }} />}
                <div>
                  <b>{item.productName}</b>
                  <small>{item.colourName} · {sizeLabel(item.productCategory, item.sizeEu)}</small>
                  <small>Qty {item.quantity} × {money(item.unitPricePesewas)}</small>
                </div>
                <b>{money(item.quantity * item.unitPricePesewas)}</b>
              </li>
            );
          })}
        </ul>
        <div className="receipt-totals">
          <p>Subtotal <span>{money(order.subtotalPesewas)}</span></p>
          <p>Delivery <span>{order.deliveryFeePesewas ? money(order.deliveryFeePesewas) : "Pay the courier on delivery"}</span></p>
          <p>Total paid <span>{money(order.totalPesewas)}</span></p>
        </div>
        <footer>
          {order.fulfilmentType !== "in_stock" && <p>{order.fulfilmentType === "mixed" ? "Your order includes pre-order items." : "This is a pre-order."}</p>}
          Keep your order reference handy if you need help.
        </footer>
      </article>
      {order.whatsappReceiptUrl && (
        <div className="sticky bottom-0 z-20 -mx-3 border-t border-border bg-background px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-center shadow-[0_-4px_16px_#00000008] sm:mx-0 sm:px-4 print:hidden">
          <a href={order.whatsappReceiptUrl} target="_blank" rel="noopener noreferrer"
            aria-describedby="whatsapp-instructions"
            className="flex items-center justify-center gap-2 bg-foreground px-3 py-4 text-sm font-semibold text-background hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2">
            <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M12 1a11 11 0 1 1-5.3 20.64L1 23l1.48-5.48A11 11 0 0 1 12 1Zm0 2a9 9 0 0 0-7.6 13.82l.22.36-.84 3.1 3.23-.77.35.2A9 9 0 1 0 12 3Z" />
              <path d="M8.4 6.8c-.5 0-1.7 1.1-1.7 2.7 0 2.6 4.1 7.6 8.2 7.6 1.2 0 2.5-.9 2.6-2.3 0-.4-.1-.5-.5-.7l-2.4-1.2c-.4-.2-.6-.1-.8.2l-1 1.2c-.2.2-.4.2-.7.1a8.4 8.4 0 0 1-3.1-3c-.2-.3-.1-.5.1-.7l.8-1c.2-.3.2-.5.1-.8l-.8-1.8c-.1-.3-.4-.3-.8-.3Z" />
            </svg>
            Send delivery details to Sernas
          </a>
          <p id="whatsapp-instructions" className="mt-2 text-xs text-muted-foreground">
            Review your details in WhatsApp, then tap Send.
          </p>
        </div>
      )}
      <div className="mt-3 text-center print:hidden">
        <button type="button" onClick={printReceipt} className="inline-flex items-center gap-2 py-2 text-sm underline underline-offset-4">
          <Printer size={16} aria-hidden /> Print or save as PDF
        </button>
      </div>
    </div>
  );
}
