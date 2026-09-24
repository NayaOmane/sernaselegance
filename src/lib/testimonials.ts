export interface Testimonial {
  id: string;
  name: string;
  city: string;
  product: string;
  rating: number;
  quote: string;
}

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
