export const BRAND_NAME = "Finesse Loafers";
// Vendor WhatsApp number in international format, digits only.
export const VENDOR_WHATSAPP = "233545308130";

export const MOMO_DETAILS = {
  name: "Nana Yaa Omane Mensah",
  number: "0545308130",
  formattedNumber: "054 530 8130",
};

export const SOCIAL_LINKS = {
  tiktok: "https://www.tiktok.com/@serwaa_naya?_r=1&_t=ZS-97vFjSg6vIY",
  instagram: "https://www.instagram.com/sernaselegancy?igsh=MXN3NHRybDE2bnNxeQ%3D%3D&utm_source=qr",
};

export type Product = {
  id: string;
  name: string;
  category: "Mary Jane Platform Loafers" | "Flat Sole Loafers" | "Chunky Loafers" | "Extra Chunky Loafers" | string;
  priceGHS: number;
  image: string;
  colors: { name: string; hex: string }[];
};

// Collection Assets (25 pieces)
import col1 from "@/assets/collection/ChatGPT Image Aug 25, 2026, 08_51_54 AM.webp";
import col2 from "@/assets/collection/ChatGPT Image Aug 25, 2026, 08_53_11 AM.webp";
import col3 from "@/assets/collection/ChatGPT Image Aug 25, 2026, 08_55_29 AM.webp";
import col4 from "@/assets/collection/ChatGPT Image Aug 25, 2026, 09_01_33 AM.webp";
import col5 from "@/assets/collection/ChatGPT Image Aug 25, 2026, 09_09_26 AM.webp";
import col6 from "@/assets/collection/ChatGPT Image Aug 25, 2026, 09_17_24 AM.webp";
import col7 from "@/assets/collection/ChatGPT Image Aug 25, 2026, 09_23_14 AM.webp";
import col8 from "@/assets/collection/ChatGPT Image Aug 25, 2026, 09_25_12 AM.webp";
import col9 from "@/assets/collection/ChatGPT Image Aug 25, 2026, 09_27_15 AM.webp";
import col10 from "@/assets/collection/ChatGPT Image Aug 25, 2026, 09_33_04 AM.webp";
import col11 from "@/assets/collection/ChatGPT Image Aug 25, 2026, 09_37_58 AM.webp";
import col12 from "@/assets/collection/ChatGPT Image Aug 25, 2026, 09_40_21 AM.webp";
import col13 from "@/assets/collection/ChatGPT Image Aug 25, 2026, 09_43_25 AM.webp";
import col14 from "@/assets/collection/ChatGPT Image Aug 25, 2026, 09_47_17 AM.webp";
import col15 from "@/assets/collection/ChatGPT Image Aug 25, 2026, 09_52_32 AM.webp";
import col16 from "@/assets/collection/ChatGPT Image Aug 25, 2026, 09_57_41 AM.webp";
import col17 from "@/assets/collection/ChatGPT Image Aug 25, 2026, 09_59_22 AM.webp";
import col18 from "@/assets/collection/ChatGPT Image Aug 25, 2026, 10_01_02 AM.webp";
import col19 from "@/assets/collection/ChatGPT Image Aug 25, 2026, 10_03_53 AM.webp";
import col20 from "@/assets/collection/ChatGPT Image Aug 25, 2026, 10_05_32 AM.webp";
import col21 from "@/assets/collection/ChatGPT Image Aug 25, 2026, 10_08_27 AM.webp";
import col22 from "@/assets/collection/ChatGPT Image Aug 25, 2026, 10_10_35 AM.webp";
import col23 from "@/assets/collection/ChatGPT Image Aug 25, 2026, 10_12_35 AM.webp";
import col24 from "@/assets/collection/ChatGPT Image Aug 25, 2026, 10_14_04 AM.webp";
import col25 from "@/assets/collection/ChatGPT Image Aug 25, 2026, 10_17_29 AM.webp";

export const PRODUCTS: Product[] = [
  {
    id: "aurelius",
    name: "The Aurelius",
    category: "Chunky Loafers",
    priceGHS: 400,
    image: col1,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Cognac", hex: "#8B4A24" },
    ],
  },
  {
    id: "valerius",
    name: "The Valerius",
    category: "Extra Chunky Loafers",
    priceGHS: 400,
    image: col2,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Espresso", hex: "#3D2B1F" },
    ],
  },
  {
    id: "celestia",
    name: "The Celestia",
    category: "Mary Jane Platform Loafers",
    priceGHS: 250,
    image: col3,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Ivory", hex: "#EFE8DA" },
    ],
  },
  {
    id: "solstice",
    name: "The Solstice",
    category: "Flat Sole Loafers",
    priceGHS: 250,
    image: col4,
    colors: [
      { name: "Cognac", hex: "#8B4A24" },
      { name: "Obsidian", hex: "#121212" },
    ],
  },
  {
    id: "bellagio",
    name: "The Bellagio",
    category: "Chunky Loafers",
    priceGHS: 400,
    image: col5,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Oxblood", hex: "#5C1A1B" },
    ],
  },
  {
    id: "ravenna",
    name: "The Ravenna",
    category: "Mary Jane Platform Loafers",
    priceGHS: 250,
    image: col6,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Taupe", hex: "#8B7355" },
    ],
  },
  {
    id: "elysian",
    name: "The Elysian",
    category: "Extra Chunky Loafers",
    priceGHS: 400,
    image: col7,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Charcoal", hex: "#2A2A2A" },
    ],
  },
  {
    id: "tiberian",
    name: "The Tiberian",
    category: "Flat Sole Loafers",
    priceGHS: 250,
    image: col8,
    colors: [
      { name: "Espresso", hex: "#3D2B1F" },
      { name: "Obsidian", hex: "#121212" },
    ],
  },
  {
    id: "sorano",
    name: "The Sorano",
    category: "Chunky Loafers",
    priceGHS: 400,
    image: col9,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Cognac", hex: "#8B4A24" },
    ],
  },
  {
    id: "vespera",
    name: "The Vespera",
    category: "Mary Jane Platform Loafers",
    priceGHS: 250,
    image: col10,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Bordeaux", hex: "#4C1C24" },
    ],
  },
  {
    id: "maranello",
    name: "The Maranello",
    category: "Extra Chunky Loafers",
    priceGHS: 400,
    image: col11,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Espresso", hex: "#3D2B1F" },
    ],
  },
  {
    id: "portofino",
    name: "The Portofino",
    category: "Flat Sole Loafers",
    priceGHS: 250,
    image: col12,
    colors: [
      { name: "Cognac", hex: "#8B4A24" },
      { name: "Olive", hex: "#4A533C" },
    ],
  },
  {
    id: "artemisia",
    name: "The Artemisia",
    category: "Mary Jane Platform Loafers",
    priceGHS: 250,
    image: col13,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Ivory", hex: "#EFE8DA" },
    ],
  },
  {
    id: "zephyrus",
    name: "The Zephyrus",
    category: "Chunky Loafers",
    priceGHS: 400,
    image: col14,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Cognac", hex: "#8B4A24" },
    ],
  },
  {
    id: "octavia",
    name: "The Octavia",
    category: "Extra Chunky Loafers",
    priceGHS: 400,
    image: col15,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Espresso", hex: "#3D2B1F" },
    ],
  },
  {
    id: "lucerna",
    name: "The Lucerna",
    category: "Flat Sole Loafers",
    priceGHS: 250,
    image: col16,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Cognac", hex: "#8B4A24" },
    ],
  },
  {
    id: "calypso",
    name: "The Calypso",
    category: "Mary Jane Platform Loafers",
    priceGHS: 250,
    image: col17,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Taupe", hex: "#8B7355" },
    ],
  },
  {
    id: "sorento",
    name: "The Sorento",
    category: "Chunky Loafers",
    priceGHS: 400,
    image: col18,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Oxblood", hex: "#5C1A1B" },
    ],
  },
  {
    id: "milano",
    name: "The Milano",
    category: "Extra Chunky Loafers",
    priceGHS: 400,
    image: col19,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Charcoal", hex: "#2A2A2A" },
    ],
  },
  {
    id: "verona",
    name: "The Verona",
    category: "Flat Sole Loafers",
    priceGHS: 250,
    image: col20,
    colors: [
      { name: "Espresso", hex: "#3D2B1F" },
      { name: "Obsidian", hex: "#121212" },
    ],
  },
  {
    id: "positano",
    name: "The Positano",
    category: "Mary Jane Platform Loafers",
    priceGHS: 250,
    image: col21,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Ivory", hex: "#EFE8DA" },
    ],
  },
  {
    id: "amalfi",
    name: "The Amalfi",
    category: "Chunky Loafers",
    priceGHS: 400,
    image: col22,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Cognac", hex: "#8B4A24" },
    ],
  },
  {
    id: "imperia",
    name: "The Imperia",
    category: "Extra Chunky Loafers",
    priceGHS: 400,
    image: col23,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Espresso", hex: "#3D2B1F" },
    ],
  },
  {
    id: "castiglione",
    name: "The Castiglione",
    category: "Flat Sole Loafers",
    priceGHS: 250,
    image: col24,
    colors: [
      { name: "Cognac", hex: "#8B4A24" },
      { name: "Obsidian", hex: "#121212" },
    ],
  },
  {
    id: "vicenza",
    name: "The Vicenza",
    category: "Chunky Loafers",
    priceGHS: 400,
    image: col25,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Taupe", hex: "#8B7355" },
    ],
  },
];

export const CATALOGS = [
  { name: "All", count: PRODUCTS.length },
  { name: "Mary Jane Platform Loafers", priceGHS: 250 },
  { name: "Flat Sole Loafers", priceGHS: 250 },
  { name: "Chunky Loafers", priceGHS: 400 },
  { name: "Extra Chunky Loafers", priceGHS: 400 },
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
  return `GHS ${amount.toLocaleString("en-GH", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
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
    product: "The Aurelius",
    rating: 5,
    quote:
      "I was skeptical at first — ordered from too many Instagram vendors who disappeared. But these guys were on WhatsApp within minutes. Shoes arrived in 2 days, packaged beautifully. Absolutely real.",
  },
  {
    id: "t2",
    name: "Abena M.",
    city: "Accra",
    product: "The Celestia",
    rating: 5,
    quote:
      "My husband bought these as a gift. The quality is beyond what I expected at this price point. Genuine leather, solid stitching. We've already ordered a second pair.",
  },
  {
    id: "t3",
    name: "Kofi O.",
    city: "Takoradi",
    product: "The Bellagio",
    rating: 5,
    quote:
      "Delivery to Takoradi in 3 days. The shoes are exactly as in the photos — no filter tricks. I've recommended Finesse Loafers to four colleagues already.",
  },
  {
    id: "t4",
    name: "Ama S.",
    city: "Tema",
    product: "The Solstice",
    rating: 5,
    quote:
      "Ordered size 42, fit perfectly. The exchange policy gave me confidence to buy without seeing them first. Excellent communication throughout the whole process.",
  },
  {
    id: "t5",
    name: "Yaw B.",
    city: "Kumasi",
    product: "The Valerius",
    rating: 5,
    quote:
      "Been buying shoes online for years and always end up disappointed. These are the first pair where the real product exceeded the website photos. Legitimately premium.",
  },
  {
    id: "t6",
    name: "Efua D.",
    city: "Cape Coast",
    product: "The Ravenna",
    rating: 4,
    quote:
      "Delivered on time to Cape Coast. Packaging was immaculate — felt like opening a luxury brand box. I was nervous about paying before seeing, but they were professional end-to-end.",
  },
];
