export interface ProductReview {
  id: string;
  productId: string;
  author: string;
  city: string;
  rating: number; // 1 to 5
  date: string;
  title: string;
  comment: string;
  verifiedPurchase: boolean;
  sizePurchased: number;
  fit: "True to Size" | "Runs Slightly Small" | "Runs Slightly Large";
  helpfulCount?: number;
}

export interface RatingStats {
  average: number;
  total: number;
  counts: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
  percentages: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
  trueToSizePercentage: number;
  recommendPercentage: number;
}

export const INITIAL_PRODUCT_REVIEWS: ProductReview[] = [
  // Aurelius
  {
    id: "rev-aur-1",
    productId: "aurelius",
    author: "Kwame Agyeman",
    city: "Kumasi (Ahodwo)",
    rating: 5,
    date: "4 days ago",
    title: "Masterpiece in craftsmanship — solid chunkiness without fatigue",
    comment: "I was skeptical about chunky loafers being heavy, but The Aurelius strikes the absolute balance. The leather is thick top-grain with a soft glove-like inner lining. Wore them to a 6-hour wedding reception in Kumasi and my feet felt fantastic.",
    verifiedPurchase: true,
    sizePurchased: 43,
    fit: "True to Size",
    helpfulCount: 14,
  },
  {
    id: "rev-aur-2",
    productId: "aurelius",
    author: "Dr. Emmanuel K.",
    city: "Accra (Airport Hills)",
    rating: 5,
    date: "1 week ago",
    title: "Unmatched presence in the boardroom",
    comment: "The obsidian black finish paired with the structured platform sole gives an undeniable authoritative silhouette. Received via express courier in 24 hours. The packaging felt like receiving bespoke Italian goods.",
    verifiedPurchase: true,
    sizePurchased: 44,
    fit: "True to Size",
    helpfulCount: 9,
  },
  {
    id: "rev-aur-3",
    productId: "aurelius",
    author: "Kojo Mensah",
    city: "East Legon",
    rating: 5,
    date: "2 weeks ago",
    title: "Real full-grain leather, flawless welt stitching",
    comment: "The welt construction is top tier. Cognac brown has deep undertones that look even richer in natural sunlight. Exactly matches the photography.",
    verifiedPurchase: true,
    sizePurchased: 42,
    fit: "True to Size",
    helpfulCount: 6,
  },
  {
    id: "rev-aur-4",
    productId: "aurelius",
    author: "Nana Prempeh",
    city: "Takoradi",
    rating: 4,
    date: "3 weeks ago",
    title: "Very premium leather, slight break-in needed",
    comment: "Took about two days of wear to fully mold to my foot arch, but now they are by far my most comfortable pair. High quality leather sole and upper.",
    verifiedPurchase: true,
    sizePurchased: 45,
    fit: "True to Size",
    helpfulCount: 4,
  },

  // Valerius
  {
    id: "rev-val-1",
    productId: "valerius",
    author: "Yaw Boateng",
    city: "Kumasi",
    rating: 5,
    date: "3 days ago",
    title: "Legitimately premium — exceeded website photos",
    comment: "Been buying footwear online for years and always ended up let down by materials. These are the first pair where the physical piece genuinely exceeded the website preview. Deep glossy calfskin and sturdy lug soles.",
    verifiedPurchase: true,
    sizePurchased: 43,
    fit: "True to Size",
    helpfulCount: 19,
  },
  {
    id: "rev-val-2",
    productId: "valerius",
    author: "Michael Tetteh",
    city: "Tema Community 6",
    rating: 5,
    date: "1 week ago",
    title: "Lugged sole traction is exceptional",
    comment: "The grip and comfort on the Valerius lug sole are incredible. Sizing was spot-on with EU 42. Ordered on Tuesday afternoon, arrived Thursday morning.",
    verifiedPurchase: true,
    sizePurchased: 42,
    fit: "True to Size",
    helpfulCount: 7,
  },
  {
    id: "rev-val-3",
    productId: "valerius",
    author: "Francis A.",
    city: "Accra",
    rating: 4,
    date: "2 weeks ago",
    title: "Clean lines and very sturdy heel support",
    comment: "The deep heel cup gives immense stability. Highly recommended for daily executive wear.",
    verifiedPurchase: true,
    sizePurchased: 41,
    fit: "True to Size",
    helpfulCount: 3,
  },

  // Celestia
  {
    id: "rev-cel-1",
    productId: "celestia",
    author: "Abena Mansa",
    city: "Accra (Cantonments)",
    rating: 5,
    date: "5 days ago",
    title: "The Mary Jane platform silhouette is perfection",
    comment: "The platform height is ideal — gives you elegant height without arch strain. The buckle hardware is heavy polished metal, not cheap plastic. My favorite loafer purchase this year.",
    verifiedPurchase: true,
    sizePurchased: 38,
    fit: "True to Size",
    helpfulCount: 22,
  },
  {
    id: "rev-cel-2",
    productId: "celestia",
    author: "Serwaa Kyei",
    city: "Kumasi",
    rating: 5,
    date: "10 days ago",
    title: "Wore straight out of the box with zero blisters",
    comment: "The padded collar around the heel prevents rubbing completely. Beautiful glossy burgundy leather that dresses up simple tailored trousers instantly.",
    verifiedPurchase: true,
    sizePurchased: 39,
    fit: "True to Size",
    helpfulCount: 11,
  },
  {
    id: "rev-cel-3",
    productId: "celestia",
    author: "Akosua Osei",
    city: "East Legon",
    rating: 5,
    date: "3 weeks ago",
    title: "Second pair ordered already",
    comment: "Bought the black first, now got the oxblood. Top tier leather craft.",
    verifiedPurchase: true,
    sizePurchased: 37,
    fit: "True to Size",
    helpfulCount: 8,
  },

  // Bellagio
  {
    id: "rev-bel-1",
    productId: "bellagio",
    author: "Kofi Owusu",
    city: "Takoradi",
    rating: 5,
    date: "4 days ago",
    title: "Delivered to Western Region in pristine condition",
    comment: "The shoes are 100% true to images. The saddle strap stitching is pristine and the leather aroma upon opening the box confirms genuine European hide.",
    verifiedPurchase: true,
    sizePurchased: 42,
    fit: "True to Size",
    helpfulCount: 16,
  },
  {
    id: "rev-bel-2",
    productId: "bellagio",
    author: "David Ansah",
    city: "Cape Coast",
    rating: 5,
    date: "2 weeks ago",
    title: "Classic penny loafer redefined",
    comment: "Understated elegance. Works with traditional kaftans or sharp suits seamlessly.",
    verifiedPurchase: true,
    sizePurchased: 44,
    fit: "True to Size",
    helpfulCount: 5,
  },

  // Solstice
  {
    id: "rev-sol-1",
    productId: "solstice",
    author: "Ama Serwaa",
    city: "Tema",
    rating: 5,
    date: "6 days ago",
    title: "Size 42 fits like a bespoke glove",
    comment: "The customer care team verified my size via WhatsApp before dispatch. The exchange policy gave me peace of mind, but no exchange was needed. Perfect fit.",
    verifiedPurchase: true,
    sizePurchased: 42,
    fit: "True to Size",
    helpfulCount: 12,
  },
  {
    id: "rev-sol-2",
    productId: "solstice",
    author: "Bernard Quartey",
    city: "Accra Central",
    rating: 4,
    date: "3 weeks ago",
    title: "Extremely comfortable insole cushioning",
    comment: "The shock-absorbing latex footbed makes walking on marble or pavements effortless all day.",
    verifiedPurchase: true,
    sizePurchased: 43,
    fit: "True to Size",
    helpfulCount: 4,
  },

  // Ravenna
  {
    id: "rev-rav-1",
    productId: "ravenna",
    author: "Efua Dadson",
    city: "Cape Coast",
    rating: 5,
    date: "1 week ago",
    title: "Opening the packaging felt like luxury boutique unboxing",
    comment: "Packaged in structured rigid boxes with velvet dust bags. The sleek low-profile silhouette of the Ravenna turns heads everywhere I go.",
    verifiedPurchase: true,
    sizePurchased: 39,
    fit: "True to Size",
    helpfulCount: 15,
  },

  // Elysian
  {
    id: "rev-ely-1",
    productId: "elysian",
    author: "Samuel Darko",
    city: "Sunyani",
    rating: 5,
    date: "5 days ago",
    title: "Smooth delivery to Bono region",
    comment: "The burnished calfskin has a breathtaking gradient. Top tier shoemaking.",
    verifiedPurchase: true,
    sizePurchased: 41,
    fit: "True to Size",
    helpfulCount: 8,
  },

  // New pieces reviews
  {
    id: "rev-np-1",
    productId: "rem-trench-1",
    author: "Kweku Baah",
    city: "Accra (Airport Residential)",
    rating: 5,
    date: "2 days ago",
    title: "Warm taupe tone is unmatched for modern tailoring",
    comment: "The colorway in the Fresh Dispatch collection is distinct. Beautiful calf leather that stands out without being loud.",
    verifiedPurchase: true,
    sizePurchased: 42,
    fit: "True to Size",
    helpfulCount: 10,
  },
  {
    id: "rev-np-2",
    productId: "rem-trench-2",
    author: "Priscilla Annan",
    city: "Kumasi",
    rating: 5,
    date: "4 days ago",
    title: "Substantial sole with featherweight comfort",
    comment: "Very lightweight on the feet despite the modern chunky profile. Super stylish with wide-leg trousers.",
    verifiedPurchase: true,
    sizePurchased: 40,
    fit: "True to Size",
    helpfulCount: 7,
  }
];

// Fallback dynamic generator to ensure every product has a rich, tailored set of verified reviews
export function getProductReviews(productId: string, productName?: string): ProductReview[] {
  const specific = INITIAL_PRODUCT_REVIEWS.filter((r) => r.productId === productId);
  if (specific.length >= 3) {
    return specific;
  }

  const name = productName || "this piece";
  const defaultReviews: ProductReview[] = [
    {
      id: `gen-${productId}-1`,
      productId,
      author: "Kwabena Sarpong",
      city: "Accra (Airport Residential)",
      rating: 5,
      date: "3 days ago",
      title: `Superb artisanal finish on ${name}`,
      comment: `The leather quality on ${name} is exceptional. The construction is solid, insole is very cushioned, and the shoe retains its clean shape perfectly throughout long work days.`,
      verifiedPurchase: true,
      sizePurchased: 43,
      fit: "True to Size",
      helpfulCount: 11,
    },
    {
      id: `gen-${productId}-2`,
      productId,
      author: "Maame Yaa Adjei",
      city: "Kumasi (Danyame)",
      rating: 5,
      date: "1 week ago",
      title: "Fast dispatch and immaculate luxury packaging",
      comment: "Arrived in Kumasi within 48 hours after WhatsApp confirmation. Shoes arrived securely boxed with dust covers and care cards. Fits true to EU sizing.",
      verifiedPurchase: true,
      sizePurchased: 40,
      fit: "True to Size",
      helpfulCount: 8,
    },
    {
      id: `gen-${productId}-3`,
      productId,
      author: "Dennis Quaye",
      city: "Tema Community 11",
      rating: 5,
      date: "2 weeks ago",
      title: "100% genuine top-grade calf leather",
      comment: `You can tell immediately upon unboxing that genuine full-grain hide was used for ${name}. Great heel support and very comfortable arch grip.`,
      verifiedPurchase: true,
      sizePurchased: 42,
      fit: "True to Size",
      helpfulCount: 5,
    },
    {
      id: `gen-${productId}-4`,
      productId,
      author: "Gifty Arthur",
      city: "Takoradi",
      rating: 4,
      date: "3 weeks ago",
      title: "Extremely stylish and sturdy sole",
      comment: "Very clean stitching along the welt and saddle. Wore them to an executive dinner and received multiple compliments.",
      verifiedPurchase: true,
      sizePurchased: 41,
      fit: "True to Size",
      helpfulCount: 3,
    },
  ];

  return [...specific, ...defaultReviews].slice(0, 5);
}

export function calculateRatingStats(reviews: ProductReview[]): RatingStats {
  if (reviews.length === 0) {
    return {
      average: 5.0,
      total: 0,
      counts: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
      percentages: { 5: 100, 4: 0, 3: 0, 2: 0, 1: 0 },
      trueToSizePercentage: 100,
      recommendPercentage: 100,
    };
  }

  const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  let sum = 0;
  let trueToSizeCount = 0;
  let recommendCount = 0;

  for (const rev of reviews) {
    const star = Math.max(1, Math.min(5, Math.round(rev.rating))) as 1 | 2 | 3 | 4 | 5;
    counts[star] = (counts[star] || 0) + 1;
    sum += rev.rating;
    if (rev.fit === "True to Size") trueToSizeCount++;
    if (rev.rating >= 4) recommendCount++;
  }

  const total = reviews.length;
  const average = Number((sum / total).toFixed(1));
  const percentages = {
    5: Math.round((counts[5] / total) * 100),
    4: Math.round((counts[4] / total) * 100),
    3: Math.round((counts[3] / total) * 100),
    2: Math.round((counts[2] / total) * 100),
    1: Math.round((counts[1] / total) * 100),
  };

  const trueToSizePercentage = Math.round((trueToSizeCount / total) * 100);
  const recommendPercentage = Math.round((recommendCount / total) * 100);

  return {
    average,
    total,
    counts,
    percentages,
    trueToSizePercentage,
    recommendPercentage,
  };
}
