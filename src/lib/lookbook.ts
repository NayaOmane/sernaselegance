export const BRAND_NAME = "Finesse Loafers";
// Vendor WhatsApp number in international format, digits only.
export const VENDOR_WHATSAPP = "233240000000";

export type Product = {
  id: string;
  name: string;
  category: string;
  priceGHS: number;
  image: string;
  colors: { name: string; hex: string }[];
};

import loafer1 from "@/assets/loafer-1.jpg";
import loafer2 from "@/assets/loafer-2.jpg";
import loafer3 from "@/assets/loafer-3.jpg";
import loafer4 from "@/assets/loafer-4.jpg";
import loafer5 from "@/assets/loafer-5.jpg";
import loafer6 from "@/assets/loafer-6.jpg";

export const PRODUCTS: Product[] = [
  {
    id: "heritage-tassel",
    name: "The Heritage Tassel Loafer",
    category: "Premium calfskin",
    priceGHS: 1200,
    image: loafer1,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Cognac", hex: "#8B4A24" },
      { name: "Oxblood", hex: "#5C1A1B" },
    ],
  },
  {
    id: "savile-penny",
    name: "The Savile Penny Loafer",
    category: "Polished cognac calf",
    priceGHS: 1350,
    image: loafer2,
    colors: [
      { name: "Cognac", hex: "#8B4A24" },
      { name: "Obsidian", hex: "#121212" },
    ],
  },
  {
    id: "monaco-horsebit",
    name: "The Monaco Horsebit",
    category: "Italian oxblood calf",
    priceGHS: 1480,
    image: loafer3,
    colors: [
      { name: "Oxblood", hex: "#5C1A1B" },
      { name: "Obsidian", hex: "#121212" },
    ],
  },
  {
    id: "verdant-suede",
    name: "The Verdant Suede",
    category: "Olive suede",
    priceGHS: 1280,
    image: loafer4,
    colors: [
      { name: "Olive", hex: "#4A533C" },
      { name: "Charcoal", hex: "#2A2A2A" },
    ],
  },
  {
    id: "atelier-bit",
    name: "The Atelier Bit Loafer",
    category: "Ivory calf, gilt bit",
    priceGHS: 1550,
    image: loafer5,
    colors: [
      { name: "Ivory", hex: "#EFE8DA" },
      { name: "Obsidian", hex: "#121212" },
    ],
  },
  {
    id: "grand-tour-driving",
    name: "The Grand Tour Driver",
    category: "Charcoal suede",
    priceGHS: 1100,
    image: loafer6,
    colors: [
      { name: "Charcoal", hex: "#2A2A2A" },
      { name: "Olive", hex: "#4A533C" },
    ],
  },
];

export const SIZES = [40, 41, 42, 43, 44, 45, 46];

export const REGIONS = [
  "Greater Accra",
  "Ashanti",
  "Western",
  "Eastern",
  "Central",
  "Volta",
  "Northern",
  "Upper East",
  "Upper West",
  "Bono",
  "Bono East",
  "Ahafo",
  "Western North",
  "Oti",
  "Savannah",
  "North East",
];

export function formatGHS(amount: number) {
  return `GHS ${amount.toLocaleString("en-GH")}`;
}

export function buildWhatsappUrl(message: string) {
  return `https://wa.me/${VENDOR_WHATSAPP}?text=${encodeURIComponent(message)}`;
}

export type Testimonial = {
  id: string;
  name: string;
  city: string;
  product: string;
  rating: number;
  quote: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Kwame A.",
    city: "Kumasi",
    product: "The Heritage Tassel Loafer",
    rating: 5,
    quote:
      "I was skeptical at first — ordered from too many Instagram vendors who disappeared. But these guys were on WhatsApp within minutes. Shoes arrived in 2 days, packaged beautifully. Absolutely real.",
  },
  {
    id: "t2",
    name: "Abena M.",
    city: "Accra",
    product: "The Savile Penny Loafer",
    rating: 5,
    quote:
      "My husband bought these as a gift. The quality is beyond what I expected at this price point. Genuine leather, solid stitching. We've already ordered a second pair.",
  },
  {
    id: "t3",
    name: "Kofi O.",
    city: "Takoradi",
    product: "The Monaco Horsebit",
    rating: 5,
    quote:
      "Delivery to Takoradi in 3 days. The shoes are exactly as in the photos — no filter tricks. I've recommended Finesse Loafers to four colleagues already.",
  },
  {
    id: "t4",
    name: "Ama S.",
    city: "Tema",
    product: "The Verdant Suede",
    rating: 5,
    quote:
      "Ordered size 42, fit perfectly. The exchange policy gave me confidence to buy without seeing them first. Excellent communication throughout the whole process.",
  },
  {
    id: "t5",
    name: "Yaw B.",
    city: "Kumasi",
    product: "The Atelier Bit Loafer",
    rating: 5,
    quote:
      "Been buying shoes online for years and always end up disappointed. These are the first pair where the real product exceeded the website photos. Legitimately premium.",
  },
  {
    id: "t6",
    name: "Efua D.",
    city: "Cape Coast",
    product: "The Grand Tour Driver",
    rating: 4,
    quote:
      "Delivered on time to Cape Coast. Packaging was immaculate — felt like opening a luxury brand box. I was nervous about paying before seeing, but they were professional end-to-end.",
  },
];
