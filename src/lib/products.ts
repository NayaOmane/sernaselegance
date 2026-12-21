// Collection Assets (25 pieces)
import aurelius from "@/assets/collection/aurelius.webp";
import valerius from "@/assets/collection/valerius.webp";
import celestia from "@/assets/collection/celestia.webp";
import solstice from "@/assets/collection/solstice.webp";
import bellagio from "@/assets/collection/bellagio.webp";
import ravenna from "@/assets/collection/ravenna.webp";
import elysian from "@/assets/collection/elysian.webp";
import tiberian from "@/assets/collection/tiberian.webp";
import sorano from "@/assets/collection/sorano.webp";
import vespera from "@/assets/collection/vespera.webp";
import maranello from "@/assets/collection/maranello.webp";
import portofino from "@/assets/collection/portofino.webp";
import artemisia from "@/assets/collection/artemisia.webp";
import zephyrus from "@/assets/collection/zephyrus.webp";
import octavia from "@/assets/collection/octavia.webp";
import lucerna from "@/assets/collection/lucerna.webp";
import calypso from "@/assets/collection/calypso.webp";
import sorento from "@/assets/collection/sorento.webp";
import milano from "@/assets/collection/milano.webp";
import verona from "@/assets/collection/verona.webp";
import positano from "@/assets/collection/positano.webp";
import amalfi from "@/assets/collection/amalfi.webp";
import imperia from "@/assets/collection/imperia.webp";
import castiglione from "@/assets/collection/castiglione.webp";
import vicenza from "@/assets/collection/vicenza.webp";

// New Pieces Assets (5 pieces)
import remTrench1 from "@/assets/new-products/rem-trench-1.webp";
import remTrench2 from "@/assets/new-products/rem-trench-2.webp";
import remTrench3 from "@/assets/new-products/rem-trench-3.webp";
import remTrench4 from "@/assets/new-products/rem-trench-4.webp";
import remTrench5 from "@/assets/new-products/rem-trench-5.webp";
import { COMMERCE_PRODUCTS, isInStock } from "../../functions/lib/catalog.js";

export interface ProductColor {
  name: string;
  hex: string;
  sizes?: number[];
  availability?: "in_stock" | "preorder";
}

export interface ProductDetails {
  description: string;
  bullets: string[];
}

export interface Product {
  id: string;
  name: string;
  category: "Mary Jane Platform Loafers" | "Flat Sole Loafers" | "Chunky Loafers" | "Extra Chunky Loafers" | string;
  sizes?: number[];
  priceGHS: number;
  originalPriceGHS?: number;
  image: string;
  colors: ProductColor[];
  details?: ProductDetails;
  isSoldOut?: boolean;
  isNewArrival?: boolean;
  isTrending?: boolean;
}

const PRODUCT_PRESENTATION: Product[] = [
  {
    id: "aurelius",
    name: "The Aurelius",
    category: "Chunky Loafers",
    priceGHS: 400,
    image: aurelius,
    isNewArrival: true,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Cognac", hex: "#8B4A24" },
    ],
    details: {
      description: "The Aurelius commands attention with its bold, structured silhouette — a signature of our Chunky Loafers line. Handcrafted from 100% genuine top-grain leather, its substantial platform sole and reinforced welt stitching reflect a dedication to lasting construction. A statement piece as effortlessly suited to dressed-up evenings as it is to curated streetwear.",
      bullets: [
        "Handcrafted from 100% genuine top-grain leather",
        "Bold chunky platform rubber sole",
        "Reinforced welt stitching for durability",
        "Full leather lining for breathability and comfort",
        "Available in EU sizes 37–45",
        "Delivered nationwide across all 16 Ghana regions",
      ],
    },
  },
  {
    id: "valerius",
    name: "The Valerius",
    category: "Extra Chunky Loafers",
    priceGHS: 400,
    image: valerius,
    isTrending: true,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Espresso", hex: "#3D2B1F" },
    ],
    details: {
      description: "The Valerius defines the pinnacle of our Extra Chunky Loafers collection — an unapologetically bold silhouette designed for those who wear confidence on their feet. Its oversized lugged sole creates a dramatic, architectural presence, while the genuine leather upper maintains refinement and wearability across a full day.",
      bullets: [
        "Handcrafted from 100% genuine top-grain leather",
        "Extra chunky lugged rubber sole for maximum presence",
        "Reinforced toe box and welt stitching",
        "Full leather interior lining",
        "High-density slip-resistant outsole",
        "Available in EU sizes 37–45",
      ],
    },
  },
  {
    id: "celestia",
    name: "The Celestia",
    category: "Mary Jane Platform Loafers",
    priceGHS: 400,
    image: celestia,
    isNewArrival: true,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Ivory", hex: "#EFE8DA" },
    ],
    details: {
      description: "The Celestia brings feminine elegance to the loafer form. Its delicate Mary Jane strap frames the foot with understated grace, while the platform sole adds lift without sacrificing all-day comfort. Crafted from genuine leather in clean, versatile tones, the Celestia moves with ease from boardroom to evening.",
      bullets: [
        "Handcrafted from 100% genuine leather",
        "Signature Mary Jane strap with polished hardware",
        "Elevated platform sole for added height",
        "Soft full leather lining",
        "Slip-resistant platform outsole",
        "Available in EU sizes 37–45",
      ],
    },
  },
  {
    id: "solstice",
    name: "The Solstice",
    category: "Flat Sole Loafers",
    priceGHS: 400,
    image: solstice,
    isTrending: true,
    colors: [
      { name: "Cognac", hex: "#8B4A24" },
      { name: "Obsidian", hex: "#121212" },
    ],
    details: {
      description: "Clean, considered, and enduring — the Solstice is the definitive Flat Sole Loafer. Its streamlined silhouette and quality leather upper are designed to complement any wardrobe without demanding attention. A wardrobe essential crafted for those who understand that true refinement is quiet.",
      bullets: [
        "Handcrafted from 100% genuine top-grain leather",
        "Sleek flat leather sole with minimal profile",
        "Classic loafer penny slot on the vamp",
        "Full leather interior lining",
        "Flexible yet durable rubber-capped outsole",
        "Available in EU sizes 37–45",
      ],
    },
  },
  {
    id: "bellagio",
    name: "The Bellagio",
    category: "Chunky Loafers",
    priceGHS: 400,
    image: bellagio,
    isTrending: true,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Oxblood", hex: "#5C1A1B" },
    ],
    details: {
      description: "Inspired by the grandeur of the Italian lake district, the Bellagio channels old-world opulence into a modern silhouette. The deep Oxblood leather option makes a particular statement — rich, warm, and unmistakably luxurious. Its chunky platform is balanced by clean, refined lines that keep the look polished rather than heavy.",
      bullets: [
        "Handcrafted from 100% genuine top-grain leather",
        "Elevated chunky platform sole",
        "Rich Oxblood or Obsidian leather upper",
        "Full leather lining with cushioned footbed",
        "High-density slip-resistant rubber outsole",
        "Available in EU sizes 37–45",
      ],
    },
  },
  {
    id: "ravenna",
    name: "The Ravenna",
    category: "Mary Jane Platform Loafers",
    priceGHS: 400,
    image: ravenna,
    isNewArrival: true,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Taupe", hex: "#8B7355" },
    ],
    details: {
      description: "The Ravenna draws from the mosaic richness of its namesake city — layered, warm, and deeply considered. The Mary Jane strap sits slightly wider for a modern interpretation of the classic form, while the platform sole adds contemporary height. In Taupe, it pairs effortlessly with earthy, tonal dressing.",
      bullets: [
        "Handcrafted from 100% genuine leather",
        "Wide Mary Jane strap for a modern silhouette",
        "Platform sole with clean edge finish",
        "Full leather interior lining",
        "Slip-resistant rubber platform outsole",
        "Available in EU sizes 37–45",
      ],
    },
  },
  {
    id: "elysian",
    name: "The Elysian",
    category: "Extra Chunky Loafers",
    priceGHS: 400,
    image: elysian,
    isTrending: true,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Charcoal", hex: "#2A2A2A" },
    ],
    details: {
      description: "Named for the realm of the divine, the Elysian is the boldest expression in our Extra Chunky collection. Thick stacked sole construction creates an imposing profile, while the monochromatic leather upper in Obsidian or Charcoal keeps the look cohesive and deliberately edgy. Built for those who walk into rooms first.",
      bullets: [
        "Handcrafted from 100% genuine top-grain leather",
        "Stacked extra chunky platform sole",
        "Monochromatic tone-on-tone construction",
        "Reinforced heel counter and welt stitching",
        "Full leather lining with padded collar",
        "Available in EU sizes 37–45",
      ],
    },
  },
  {
    id: "tiberian",
    name: "The Tiberian",
    category: "Flat Sole Loafers",
    priceGHS: 400,
    image: tiberian,
    isNewArrival: true,
    colors: [
      { name: "Espresso", hex: "#3D2B1F" },
      { name: "Obsidian", hex: "#121212" },
    ],
    details: {
      description: "The Tiberian is a study in restraint. Modelled on the enduring aesthetic of the Roman patrician loafer, it presents a quiet authority through its precise proportions and quality leather construction. The Espresso colourway gives it a warmth that reads equally well in casual and formal settings.",
      bullets: [
        "Handcrafted from 100% genuine top-grain leather",
        "Classic flat loafer silhouette with tapered toe",
        "Burnished leather finish for depth of colour",
        "Full leather lining for breathability",
        "Thin leather-wrapped rubber outsole",
        "Available in EU sizes 37–45",
      ],
    },
  },
  {
    id: "sorano",
    name: "The Sorano",
    category: "Chunky Loafers",
    priceGHS: 400,
    image: sorano,
    isNewArrival: true,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Cognac", hex: "#8B4A24" },
    ],
    details: {
      description: "Named after the clifftop village carved from tufa stone, the Sorano is rugged in sole and refined in finish. Its chunky platform is squared at the toe for a distinctly modern edge, while the warm Cognac leather option adds an organic richness. A collector's staple in the Sernas lineup.",
      bullets: [
        "Handcrafted from 100% genuine top-grain leather",
        "Square-toe chunky platform construction",
        "Cognac or Obsidian leather upper",
        "Reinforced welt stitching throughout",
        "Full leather interior lining",
        "Available in EU sizes 37–45",
      ],
    },
  },
  {
    id: "vespera",
    name: "The Vespera",
    category: "Mary Jane Platform Loafers",
    priceGHS: 400,
    image: vespera,
    isTrending: true,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Bordeaux", hex: "#4C1C24" },
    ],
    details: {
      description: "The Vespera takes its name from the evening hour — that liminal shift between day and dusk. Its Bordeaux leather upper carries exactly that mood: deep, intimate, and quietly dramatic. The Mary Jane strap adds a vintage femininity while the platform sole grounds it firmly in the contemporary.",
      bullets: [
        "Handcrafted from 100% genuine leather",
        "Delicate Mary Jane strap with polished buckle",
        "Deep Bordeaux or Obsidian leather upper",
        "Padded leather footbed for all-day wear",
        "Slip-resistant platform rubber outsole",
        "Available in EU sizes 37–45",
      ],
    },
  },
  {
    id: "maranello",
    name: "The Maranello",
    category: "Extra Chunky Loafers",
    priceGHS: 400,
    image: maranello,
    isTrending: true,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Espresso", hex: "#3D2B1F" },
    ],
    details: {
      description: "Borrowing its name from the home of performance engineering, the Maranello is precision-built for impact. Every element — the exaggerated lugged sole, the tight welt, the structured toe — is considered. This is the loafer for those who regard footwear as an extension of identity rather than an afterthought.",
      bullets: [
        "Handcrafted from 100% genuine top-grain leather",
        "Exaggerated extra chunky lugged outsole",
        "Structured toe box with reinforced counter",
        "Full leather lining and cushioned insole",
        "High-density slip-resistant rubber outsole",
        "Available in EU sizes 37–45",
      ],
    },
  },
  {
    id: "portofino",
    name: "The Portofino",
    category: "Flat Sole Loafers",
    priceGHS: 400,
    image: portofino,
    isTrending: true,
    colors: [
      { name: "Cognac", hex: "#8B4A24" },
      { name: "Olive", hex: "#4A533C" },
    ],
    details: {
      description: "The Portofino arrives in two of the season's most coveted earth tones — Cognac and Olive — channelling the relaxed sophistication of the Italian Riviera. Its clean flat profile and supple leather construction make it the ideal companion for warm-weather dressing, holiday wardrobes, or polished everyday wear.",
      bullets: [
        "Handcrafted from 100% genuine top-grain leather",
        "Slim flat-sole profile with refined heel",
        "Seasonal Cognac and Olive colourways",
        "Soft leather interior lining",
        "Lightweight flexible rubber outsole",
        "Available in EU sizes 37–45",
      ],
    },
  },
  {
    id: "artemisia",
    name: "The Artemisia",
    category: "Mary Jane Platform Loafers",
    priceGHS: 400,
    image: artemisia,
    isTrending: true,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Burgundy", hex: "#5C1A1B" },
      { name: "Brown", hex: "#8B4A24" },
      { name: "Ivory", hex: "#EFE8DA" },
    ],
    details: {
      description: "Artemisia is the name of the ancient queen and botanist — a fitting tribute for a silhouette with equal parts authority and grace. Available in-stock in Obsidian Black, rich Burgundy, and warm Brown, with Ivory on pre-order. This Mary Jane Platform holds a sculptural quality — clean, bright, and strikingly modern against dark or neutral styling.",
      bullets: [
        "Handcrafted from 100% genuine leather",
        "Refined Mary Jane strap with minimal hardware",
        "Platform sole with sharp edge detail",
        "In-Stock in Obsidian, Burgundy, and Brown",
        "Full leather lining with padded insole",
        "Available in EU sizes 37–45",
      ],
    },
  },
  {
    id: "zephyrus",
    name: "The Zephyrus",
    category: "Chunky Loafers",
    priceGHS: 400,
    image: zephyrus,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Cognac", hex: "#8B4A24" },
    ],
    details: {
      description: "Named for the god of the west wind, the Zephyrus carries movement in its design — a slight forward lean to the toe and a sole with pronounced directional tread. Chunky in sole yet surprisingly light in wear, it pairs the visual weight of a statement shoe with the all-day comfort of precision craftsmanship.",
      bullets: [
        "Handcrafted from 100% genuine top-grain leather",
        "Forward-angled toe box for dynamic silhouette",
        "Chunky directional-tread rubber outsole",
        "Reinforced welt and heel counter",
        "Full leather lining with cushioned footbed",
        "Available in EU sizes 37–45",
      ],
    },
  },
  {
    id: "octavia",
    name: "The Octavia",
    category: "Extra Chunky Loafers",
    priceGHS: 250,
    image: octavia,
    isNewArrival: true,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Espresso", hex: "#3D2B1F" },
    ],
    details: {
      description: "The Octavia is the most architecturally ambitious piece in the Extra Chunky collection. Its sole is built in distinct stacked layers, creating a visual rhythm that draws the eye downward. The genuine leather upper is kept deliberately clean to let the construction do the talking — restrained above, bold below.",
      bullets: [
        "Handcrafted from 100% genuine top-grain leather",
        "Multi-layer stacked extra chunky platform",
        "Clean upper silhouette for contrast with sole",
        "Reinforced heel and welt construction",
        "Full leather interior with padded collar",
        "Available in EU sizes 37–45",
      ],
    },
  },
  {
    id: "lucerna",
    name: "The Lucerna",
    category: "Flat Sole Loafers",
    priceGHS: 400,
    image: lucerna,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Cognac", hex: "#8B4A24" },
    ],
    details: {
      description: "The Lucerna is named for the Swiss city of quiet, lakeside elegance — and it wears that reference well. Among the flattest and most refined profiles in the collection, it is designed for the person whose style communicates through quality and proportion rather than volume. A long-term investment in your wardrobe.",
      bullets: [
        "Handcrafted from 100% genuine top-grain leather",
        "Ultra-slim flat profile with tapered toe",
        "Hand-burnished leather for depth of finish",
        "Soft leather lining for all-day wear",
        "Thin leather-bonded rubber outsole",
        "Available in EU sizes 37–45",
      ],
    },
  },
  {
    id: "calypso",
    name: "The Calypso",
    category: "Mary Jane Platform Loafers",
    priceGHS: 250,
    image: calypso,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Taupe", hex: "#8B7355" },
    ],
    details: {
      description: "The Calypso carries the energy of the island nymph — free, warm, and irresistibly appealing. In Taupe, it captures the sun-bleached tones of sandy shores; in Obsidian, it grounds any look with effortless polish. The Mary Jane strap sits high on the vamp, giving the foot a longer, more elegant line.",
      bullets: [
        "Handcrafted from 100% genuine leather",
        "High-vamp Mary Jane strap placement",
        "Platform sole with clean edge finish",
        "Available in Taupe and Obsidian",
        "Full leather interior lining",
        "Available in EU sizes 37–45",
      ],
    },
  },
  {
    id: "sorento",
    name: "The Sorento",
    category: "Chunky Loafers",
    priceGHS: 400,
    image: sorento,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Oxblood", hex: "#5C1A1B" },
    ],
    details: {
      description: "The Sorento draws from the clifftop towns of the Amalfi peninsula — dramatic settings requiring footwear with real presence. Its deep Oxblood leather against a substantial chunky sole makes for one of the most visually striking combinations in the entire collection. A piece that rewards those with a strong point of view.",
      bullets: [
        "Handcrafted from 100% genuine top-grain leather",
        "Dramatic Oxblood or Obsidian leather upper",
        "Substantial chunky platform outsole",
        "Reinforced welt and stitching detail",
        "Full leather lining with cushioned insole",
        "Available in EU sizes 37–45",
      ],
    },
  },
  {
    id: "milano",
    name: "The Milano",
    category: "Extra Chunky Loafers",
    priceGHS: 400,
    image: milano,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Charcoal", hex: "#2A2A2A" },
    ],
    details: {
      description: "The Milano is the fashion capital's answer to statement footwear — precise, deliberate, and impossible to overlook. Its extra chunky sole is finished with an almost industrial precision, referencing the city's dual identity as a hub of both high fashion and design engineering. In Charcoal, it is especially striking.",
      bullets: [
        "Handcrafted from 100% genuine top-grain leather",
        "Precision-edged extra chunky platform sole",
        "Charcoal or Obsidian tonal leather upper",
        "Reinforced counters and structured toe box",
        "Full leather interior lining",
        "Available in EU sizes 37–45",
      ],
    },
  },
  {
    id: "verona",
    name: "The Verona",
    category: "Flat Sole Loafers",
    priceGHS: 250,
    image: verona,
    colors: [
      { name: "Espresso", hex: "#3D2B1F" },
      { name: "Obsidian", hex: "#121212" },
    ],
    details: {
      description: "The Verona is a love letter to classical craftsmanship. Named for the city of Romeo and Juliet, it carries a romantic timelessness in its clean lines and warm Espresso leather. Its flat sole keeps it grounded and versatile, equally suited to tailored trousers or relaxed weekend denim.",
      bullets: [
        "Handcrafted from 100% genuine top-grain leather",
        "Clean flat profile with rounded toe",
        "Warm Espresso or classic Obsidian leather",
        "Hand-stitched loafer detailing on the vamp",
        "Full leather lining and insole",
        "Available in EU sizes 37–45",
      ],
    },
  },
  {
    id: "positano",
    name: "The Positano",
    category: "Mary Jane Platform Loafers",
    priceGHS: 400,
    image: positano,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Ivory", hex: "#EFE8DA" },
    ],
    details: {
      description: "The Positano brings the sun-drenched charm of the Amalfi hillside into wearable form. In Ivory, it is a summer essential; in Obsidian, a year-round anchor. Its Mary Jane strap features a delicate squared buckle for a refined finishing touch, and the platform sole delivers effortless lift without sacrificing wearability.",
      bullets: [
        "Handcrafted from 100% genuine leather",
        "Squared buckle detail on Mary Jane strap",
        "Elevated platform sole construction",
        "Available in Obsidian and Ivory",
        "Soft leather lining with padded insole",
        "Available in EU sizes 37–45",
      ],
    },
  },
  {
    id: "amalfi",
    name: "The Amalfi",
    category: "Chunky Loafers",
    priceGHS: 400,
    image: amalfi,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Cognac", hex: "#8B4A24" },
    ],
    details: {
      description: "The Amalfi distils the essence of Southern Italian elegance into a distinctly modern silhouette. Its chunky sole carries a warmth of character — substantial yet refined — while the Cognac leather upper evokes sun-warmed stone and hand-stitched leather goods from the craftspeople of the Campania coast.",
      bullets: [
        "Handcrafted from 100% genuine top-grain leather",
        "Warm Cognac or Obsidian leather upper",
        "Chunky platform sole with clean profile",
        "Reinforced welt stitching throughout",
        "Full leather interior with cushioned footbed",
        "Available in EU sizes 37–45",
      ],
    },
  },
  {
    id: "imperia",
    name: "The Imperia",
    category: "Extra Chunky Loafers",
    priceGHS: 400,
    image: imperia,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Espresso", hex: "#3D2B1F" },
    ],
    details: {
      description: "The Imperia commands the room before you say a word. Its extra chunky platform sole rises with authority, anchored by a genuine leather upper in Obsidian or deep Espresso. Every detail — from the reinforced toe box to the cushioned leather insole — is executed with the standards of a piece built to outlast trends.",
      bullets: [
        "Handcrafted from 100% genuine top-grain leather",
        "Extra chunky platform sole — maximum impact",
        "Reinforced structured toe box",
        "Cushioned full leather insole for comfort",
        "High-density slip-resistant rubber outsole",
        "Available in EU sizes 37–45",
      ],
    },
  },
  {
    id: "castiglione",
    name: "The Castiglione",
    category: "Flat Sole Loafers",
    priceGHS: 250,
    image: castiglione,
    colors: [
      { name: "Cognac", hex: "#8B4A24" },
      { name: "Obsidian", hex: "#121212" },
    ],
    details: {
      description: "Named for the Renaissance author of the definitive guide to the ideal courtier, the Castiglione embodies polish, discretion, and considered taste. Its flat sole is finished with a slightly bevelled heel for a distinctive side profile, and the Cognac leather develops a beautiful patina with regular wear.",
      bullets: [
        "Handcrafted from 100% genuine top-grain leather",
        "Bevelled heel detail for distinctive side profile",
        "Cognac leather that develops patina with wear",
        "Classic penny-slot vamp detailing",
        "Full leather lining and thin rubber outsole",
        "Available in EU sizes 37–45",
      ],
    },
  },
  {
    id: "vicenza",
    name: "The Vicenza",
    category: "Chunky Loafers",
    priceGHS: 250,
    image: vicenza,
    isTrending: true,
    colors: [
      { name: "Obsidian", hex: "#121212" },
      { name: "Taupe", hex: "#8B7355" },
    ],
    details: {
      description: "The Vicenza balances the bold DNA of the Chunky Loafers collection with a quieter, more considered palette. In Taupe, it reads as an elevated neutral — the kind of piece that anchors an entire wardrobe season. Its chunky sole provides visual weight while remaining light enough for extended city wear.",
      bullets: [
        "Handcrafted from 100% genuine top-grain leather",
        "Versatile Taupe or Obsidian leather upper",
        "Chunky platform sole with even edge profile",
        "Reinforced welt and interior heel counter",
        "Full leather lining with padded insole",
        "Available in EU sizes 37–45",
      ],
    },
  },
];

const REM_TRENCH_DETAILS = {
  description: "The REM Trench arrives as our most anticipated seasonal release — a flat sole loafer rendered in the season's defining earth tone. Hand-stitched and finished with the same standards as the rest of the Sernas catalogue, it pairs the casual ease of a loafer with a refined material story in warm Taupe leather.",
  bullets: [
    "Handcrafted from 100% genuine top-grain leather",
    "Seasonal Taupe colourway — earthy, warm, versatile",
    "Flat sole with clean minimalist profile",
    "Full leather interior lining",
    "Lightweight slip-resistant rubber outsole",
    "Available in EU sizes 37–45",
  ],
};

const NEW_PIECES_PRESENTATION: Product[] = [
  {
    id: "new-rem-trench-1",
    name: "REM TRENCH - TAUPE",
    category: "New Piece",
    priceGHS: 250,
    image: remTrench1,
    colors: [
      { name: "Taupe", hex: "#8B7355" },
      { name: "Obsidian", hex: "#121212" },
    ],
    details: REM_TRENCH_DETAILS,
  },
  {
    id: "new-rem-trench-2",
    name: "REM TRENCH - TAUPE",
    category: "New Piece",
    priceGHS: 250,
    image: remTrench2,
    colors: [
      { name: "Taupe", hex: "#8B7355" },
      { name: "Obsidian", hex: "#121212" },
    ],
    details: REM_TRENCH_DETAILS,
  },
  {
    id: "new-rem-trench-3",
    name: "REM TRENCH - TAUPE",
    category: "New Piece",
    priceGHS: 250,
    image: remTrench3,
    colors: [
      { name: "Taupe", hex: "#8B7355" },
      { name: "Obsidian", hex: "#121212" },
    ],
    details: REM_TRENCH_DETAILS,
  },
  {
    id: "new-rem-trench-4",
    name: "REM TRENCH - TAUPE",
    category: "New Piece",
    priceGHS: 250,
    image: remTrench4,
    colors: [
      { name: "Taupe", hex: "#8B7355" },
      { name: "Obsidian", hex: "#121212" },
    ],
    details: REM_TRENCH_DETAILS,
  },
  {
    id: "new-rem-trench-5",
    name: "REM TRENCH - TAUPE",
    category: "New Piece",
    priceGHS: 250,
    image: remTrench5,
    colors: [
      { name: "Taupe", hex: "#8B7355" },
      { name: "Obsidian", hex: "#121212" },
    ],
    details: REM_TRENCH_DETAILS,
  },
];

const COLOR_HEX: Record<string, string> = {
  Obsidian: "#121212",
  Cognac: "#8B4A24",
  Espresso: "#3D2B1F",
  Ivory: "#EFE8DA",
  Oxblood: "#5C1A1B",
  Taupe: "#8B7355",
  Charcoal: "#2A2A2A",
  Bordeaux: "#4C1C24",
  Olive: "#4A533C",
  Burgundy: "#5C1A1B",
  Brown: "#8B4A24",
};

const commerceById = new Map(COMMERCE_PRODUCTS.map((product) => [product.id, product]));

function hydrateCommerceProduct(product: Product): Product {
  const commerce = commerceById.get(product.id);
  if (!commerce) throw new Error(`Missing commerce catalog data for ${product.id}`);
  return {
    ...product,
    name: commerce.name,
    category: commerce.category,
    priceGHS: commerce.unitPricePesewas / 100,
    colors: commerce.colors.map((name: string) => ({ name, hex: COLOR_HEX[name] || "#6B665E" })),
  };
}

export const PRODUCTS = PRODUCT_PRESENTATION.map(hydrateCommerceProduct);
export const NEW_PIECES_DATA = NEW_PIECES_PRESENTATION.map(hydrateCommerceProduct);

export const CATALOGS = [
  { name: "All", count: PRODUCTS.length },
  { name: "Mary Jane Platform Loafers", count: PRODUCTS.filter((p) => p.category === "Mary Jane Platform Loafers").length },
  { name: "Flat Sole Loafers", count: PRODUCTS.filter((p) => p.category === "Flat Sole Loafers").length },
  { name: "Chunky Loafers", count: PRODUCTS.filter((p) => p.category === "Chunky Loafers").length },
  { name: "Extra Chunky Loafers", count: PRODUCTS.filter((p) => p.category === "Extra Chunky Loafers").length },
];

export const CATEGORY_TABS = [
  { id: "all", label: "All Loafers" },
  { id: "new-arrivals", label: "New Arrivals", badge: "6 Pieces" },
  { id: "trending", label: "Trending", badge: "9 Pieces" },
  { id: "Mary Jane Platform Loafers", label: "Mary Jane Platform", badge: "6 Pieces" },
  { id: "Flat Sole Loafers", label: "Flat Sole", badge: "6 Pieces" },
  { id: "Chunky Loafers", label: "Chunky", badge: "7 Pieces" },
  { id: "Extra Chunky Loafers", label: "Extra Chunky", badge: "6 Pieces" },
];

export const NEW_ARRIVALS = PRODUCTS.filter((p) => p.isNewArrival);
export const TRENDING_PRODUCTS = PRODUCTS.filter((p) => p.isTrending);

/**
 * Color Availability Rules:
 * - Black / Obsidian is available in stock for all products (immediate dispatch).
 * - Every other color aside from Black is PRE-ORDER ONLY (8–12 weeks delivery).
 * - Exception: For 'artemisia' (The Artemisia), Black (Obsidian), Burgundy, and Brown are ALSO available in-stock.
 */
export function isColorInStock(productId: string, colorName: string, colors?: ProductColor[]): boolean {
  const catalogAvailability = colors?.find((color) => color.name.toLowerCase() === colorName.toLowerCase())?.availability;
  if (catalogAvailability) return catalogAvailability === "in_stock";
  return !colorName || isInStock(productId, colorName);
}

export function isPreorderColor(productId: string, colorName: string, colors?: ProductColor[]): boolean {
  return !isColorInStock(productId, colorName, colors);
}

