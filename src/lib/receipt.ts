import { BRAND_NAME } from "./constants";
import { sizeLabel } from "../../functions/lib/product-sizing.js";

export type ReceiptOrder = {
  id: string;
  purchaserName: string;
  paidAt: string | null;
  fulfilmentType: string;
  dispatchWindow: string;
  subtotalPesewas: number;
  deliveryFeePesewas: number;
  totalPesewas: number;
  items: Array<{ productName: string; productCategory?: string; sizeEu: number; colourName: string; quantity: number; unitPricePesewas: number }>;
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character] || character));
}

function money(pesewas: number) {
  return new Intl.NumberFormat("en-GH", { style: "currency", currency: "GHS" }).format(pesewas / 100);
}

export function createReceiptBlob(order: ReceiptOrder) {
  const rows = order.items.map((item) => {
    const description = escapeHtml(item.productName + " · " + sizeLabel(item.productCategory, item.sizeEu) + " · " + item.colourName);
    return "<tr><td>" + description + "</td><td>" + item.quantity + "</td><td>" + money(item.unitPricePesewas * item.quantity) + "</td></tr>";
  }).join("");
  const paidAt = order.paidAt ? new Date(order.paidAt + "Z").toLocaleString("en-GH", { dateStyle: "medium", timeStyle: "short" }) : "Confirmed";
  const deliveryRow = order.deliveryFeePesewas > 0
    ? "<tr><td>Delivery fee (included in online payment)</td><td>" + money(order.deliveryFeePesewas) + "</td></tr>"
    : "<tr><td>Courier delivery fee</td><td>Payable directly to the courier on delivery</td></tr>";
  const html = "<!doctype html><html><head><meta charset=\"utf-8\"><title>Receipt " + escapeHtml(order.id) + "</title><style>body{font:14px Georgia,serif;color:#171512;margin:40px;max-width:720px}h1{font-size:28px;margin:0 0 4px}.muted{color:#6b665e}.header{border-bottom:2px solid #171512;padding-bottom:22px;margin-bottom:24px}table{border-collapse:collapse;width:100%;margin:22px 0}th,td{padding:11px 0;border-bottom:1px solid #ddd;text-align:left}th:last-child,td:last-child{text-align:right}.total{font-size:18px;font-weight:bold}.note{margin-top:32px;border-top:1px solid #ddd;padding-top:16px;font-size:12px;color:#6b665e}@media print{body{margin:20px}}</style></head><body><div class=\"header\"><p class=\"muted\">" + escapeHtml(BRAND_NAME.toUpperCase()) + "</p><h1>Payment Receipt</h1><p class=\"muted\">Order " + escapeHtml(order.id) + "<br>Paid " + escapeHtml(paidAt) + "</p></div><p><strong>Customer:</strong> " + escapeHtml(order.purchaserName) + "<br><strong>Fulfilment:</strong> " + escapeHtml(order.fulfilmentType.replaceAll("_", " ")) + "</p><table><thead><tr><th>Item</th><th>Qty</th><th>Amount</th></tr></thead><tbody>" + rows + "</tbody></table><table><tbody><tr><td>Items subtotal</td><td>" + money(order.subtotalPesewas) + "</td></tr>" + deliveryRow + "<tr class=\"total\"><td>Total paid online</td><td>" + money(order.totalPesewas) + "</td></tr></tbody></table><p class=\"note\">This receipt confirms a verified payment. Keep your order reference for any support request.</p></body></html>";
  return new Blob([html], { type: "text/html;charset=utf-8" });
}
