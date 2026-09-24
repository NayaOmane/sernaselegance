import { VENDOR_WHATSAPP } from "./constants";

export function formatGHS(amount: number): string {
  return `GHS ${amount.toLocaleString("en-GH", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function buildWhatsappUrl(message: string): string {
  return `https://wa.me/${VENDOR_WHATSAPP}?text=${encodeURIComponent(message)}`;
}
