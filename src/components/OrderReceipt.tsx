import { useRef } from "react";
import { Check, MessageCircle, Printer } from "lucide-react";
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
      <div className="mt-6 flex flex-col items-center gap-4 text-center print:hidden">
        {order.whatsappReceiptUrl && (
          <div className="w-full">
            <a href={order.whatsappReceiptUrl} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-foreground px-3 py-4 text-sm font-semibold text-background hover:bg-accent">
              <MessageCircle size={18} aria-hidden /> Send delivery details to Sernas
            </a>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">Review your order, phone number and address in WhatsApp, then tap Send.</p>
          </div>
        )}
        <button type="button" onClick={printReceipt} className="inline-flex items-center gap-2 py-2 text-sm underline underline-offset-4">
          <Printer size={16} aria-hidden /> Print or save as PDF
        </button>
      </div>
    </div>
  );
}
