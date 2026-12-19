import { useState, useMemo, useEffect } from "react";
import {
  Star,
  ShieldCheck,
  ThumbsUp,
  MessageSquarePlus,
  X,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import {
  type ProductReview,
  getProductReviews,
  calculateRatingStats,
} from "@/lib/reviews";
import { Reveal } from "@/components/ui/Reveal";

interface ProductReviewsProps {
  productId: string;
  productName: string;
}

export function ProductReviews({ productId, productName }: ProductReviewsProps) {
  const initialReviews = useMemo(
    () => getProductReviews(productId, productName),
    [productId, productName]
  );

  const [reviews, setReviews] = useState<ProductReview[]>(initialReviews);

  useEffect(() => {
    setReviews(getProductReviews(productId, productName));
    setFilterRating("all");
    setSortBy("recent");
  }, [productId, productName]);

  const [filterRating, setFilterRating] = useState<number | "all">("all");
  const [sortBy, setSortBy] = useState<"recent" | "helpful" | "rating">("recent");
  const [isWriteModalOpen, setIsWriteModalOpen] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [helpfulVoted, setHelpfulVoted] = useState<Record<string, boolean>>({});

  // Form State
  const [author, setAuthor] = useState("");
  const [city, setCity] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(5);
  const [sizePurchased, setSizePurchased] = useState(42);
  const [fit, setFit] = useState<"True to Size" | "Runs Slightly Small" | "Runs Slightly Large">("True to Size");
  const [title, setTitle] = useState("");
  const [comment, setComment] = useState("");
  const [formError, setFormError] = useState("");

  const stats = useMemo(() => calculateRatingStats(reviews), [reviews]);

  const filteredAndSortedReviews = useMemo(() => {
    let list = [...reviews];
    if (filterRating !== "all") {
      list = list.filter((r) => Math.round(r.rating) === filterRating);
    }
    if (sortBy === "recent") {
      // maintain original or recent order
    } else if (sortBy === "helpful") {
      list.sort((a, b) => (b.helpfulCount || 0) - (a.helpfulCount || 0));
    } else if (sortBy === "rating") {
      list.sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [reviews, filterRating, sortBy]);

  const handleHelpfulClick = (reviewId: string) => {
    if (helpfulVoted[reviewId]) return;
    setHelpfulVoted((prev) => ({ ...prev, [reviewId]: true }));
    setReviews((prev) =>
      prev.map((r) =>
        r.id === reviewId ? { ...r, helpfulCount: (r.helpfulCount || 0) + 1 } : r
      )
    );
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !city.trim() || !title.trim() || !comment.trim()) {
      setFormError("Please complete all required fields to submit your review.");
      return;
    }

    const newRev: ProductReview = {
      id: `user-rev-${Date.now()}`,
      productId,
      author: author.trim(),
      city: city.trim(),
      rating,
      date: "Just now",
      title: title.trim(),
      comment: comment.trim(),
      verifiedPurchase: true,
      sizePurchased,
      fit,
      helpfulCount: 1,
    };

    setReviews((prev) => [newRev, ...prev]);
    setSubmittedSuccess(true);
    setFormError("");

    setTimeout(() => {
      setSubmittedSuccess(false);
      setIsWriteModalOpen(false);
      // Reset form
      setAuthor("");
      setCity("");
      setTitle("");
      setComment("");
    }, 1800);
  };

  return (
    <section className="mt-20 sm:mt-28 border-t border-border pt-16 sm:pt-24 lg:pt-28">
      {/* Header */}
      <Reveal>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10 sm:mb-12">
          <div className="flex flex-col items-start gap-2.5 max-w-2xl">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-accent">
              Verified Buyer Feedback
            </p>
            <h2
              className="font-sans font-extrabold uppercase tracking-tight text-foreground"
              style={{
                fontSize: "clamp(1.75rem, 3.2vw, 2.75rem)",
                lineHeight: 1.05,
              }}
            >
              Customer Reviews.
            </h2>
            <p className="font-sans text-sm leading-relaxed text-muted-foreground mt-1">
              Read verified owner testimonials and sizing feedback on <span className="text-foreground font-semibold">{productName}</span> across Ghana.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsWriteModalOpen(true)}
            className="inline-flex items-center gap-2 border border-foreground bg-foreground px-5 py-3 text-xs font-bold uppercase tracking-[0.2em] text-background hover:bg-accent hover:border-accent transition-colors cursor-pointer shrink-0"
          >
            <MessageSquarePlus className="h-4 w-4" />
            Write a Review
          </button>
        </div>
      </Reveal>

      {/* Ratings Breakdown Summary Grid */}
      <Reveal delay={80}>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 border border-border bg-secondary/15 p-6 sm:p-8 mb-12">
          {/* Col 1: Big Score + Recommendation */}
          <div className="md:col-span-4 flex flex-col justify-center border-b md:border-b-0 md:border-r border-border pb-6 md:pb-0 md:pr-6">
            <div className="flex items-baseline gap-3">
              <span className="font-sans font-extrabold text-4xl sm:text-5xl tracking-tight text-foreground">
                {stats.average.toFixed(1)}
              </span>
              <span className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                out of 5.0
              </span>
            </div>

            {/* Stars */}
            <div className="flex items-center gap-1 mt-2.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className={`h-4 w-4 ${
                    s <= Math.round(stats.average)
                      ? "fill-accent text-accent"
                      : "fill-border text-border"
                  }`}
                />
              ))}
              <span className="ml-2 text-xs font-semibold text-foreground">
                ({stats.total} {stats.total === 1 ? "review" : "reviews"})
              </span>
            </div>

            <p className="mt-4 text-xs text-muted-foreground leading-relaxed">
              <span className="font-bold text-foreground">{stats.recommendPercentage}%</span> of verified owners recommend this silhouette.
            </p>

            <div className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-accent uppercase tracking-wider">
              <ShieldCheck className="h-3.5 w-3.5" />
              100% Genuine Handcrafted Leather
            </div>
          </div>

          {/* Col 2: Rating Progress Bars */}
          <div className="md:col-span-5 flex flex-col justify-center gap-2 border-b md:border-b-0 md:border-r border-border pb-6 md:pb-0 md:pr-6">
            {[5, 4, 3, 2, 1].map((star) => {
              const count = stats.counts[star as keyof typeof stats.counts];
              const pct = stats.percentages[star as keyof typeof stats.percentages];
              return (
                <button
                  key={star}
                  type="button"
                  onClick={() => setFilterRating(filterRating === star ? "all" : star)}
                  className={`group flex items-center gap-3 text-xs w-full transition-opacity cursor-pointer ${
                    filterRating !== "all" && filterRating !== star ? "opacity-40" : "opacity-100"
                  }`}
                >
                  <span className="w-12 font-semibold text-left text-foreground flex items-center gap-1">
                    {star} <Star className="h-3 w-3 fill-accent text-accent inline" />
                  </span>

                  {/* Bar */}
                  <div className="h-2.5 flex-1 bg-border/50 overflow-hidden relative">
                    <div
                      className="h-full bg-foreground transition-all duration-500 group-hover:bg-accent"
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  <span className="w-10 text-right font-medium text-muted-foreground">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Col 3: Sizing & Fit Consensus */}
          <div className="md:col-span-3 flex flex-col justify-center gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-foreground">
                Fit Consensus
              </p>
              <div className="mt-2 flex items-baseline justify-between">
                <span className="text-xl font-extrabold text-foreground">
                  {stats.trueToSizePercentage}%
                </span>
                <span className="text-[11px] text-muted-foreground uppercase tracking-wider">
                  True to EU Size
                </span>
              </div>
              <div className="mt-1.5 h-1.5 w-full bg-border/60">
                <div
                  className="h-full bg-accent"
                  style={{ width: `${stats.trueToSizePercentage}%` }}
                />
              </div>
            </div>

            <div className="bg-background border border-border/80 p-3">
              <p className="text-[11px] text-muted-foreground leading-snug">
                <span className="font-semibold text-foreground">Expert Fit Note:</span> Italian loafers mold naturally to the wearer's contours within 1–2 wears.
              </p>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Filter and Sorting Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4 mb-8">
        {/* Rating Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setFilterRating("all")}
            className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer border ${
              filterRating === "all"
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-background text-foreground hover:border-foreground"
            }`}
          >
            All ({reviews.length})
          </button>
          {[5, 4].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setFilterRating(star)}
              className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer border ${
                filterRating === star
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-background text-foreground hover:border-foreground"
              }`}
            >
              {star} Stars ({stats.counts[star as keyof typeof stats.counts]})
            </button>
          ))}
        </div>

        {/* Sort selector */}
        <div className="flex min-w-0 max-w-full items-center gap-2">
          <label htmlFor="review-sort" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Sort:
          </label>
          <select
            id="review-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as "recent" | "helpful" | "rating")}
            className="min-w-0 border border-border bg-background px-3 py-1.5 text-base sm:text-xs font-semibold uppercase tracking-wider text-foreground focus:outline-none focus:border-foreground cursor-pointer"
          >
            <option value="recent">Most Recent</option>
            <option value="helpful">Most Helpful</option>
            <option value="rating">Highest Rating</option>
          </select>
        </div>
      </div>

      {/* Reviews Cards List */}
      <div className="space-y-6">
        {filteredAndSortedReviews.length === 0 ? (
          <div className="p-12 text-center border border-dashed border-border">
            <p className="text-sm text-muted-foreground">No reviews match the selected filter.</p>
            <button
              type="button"
              onClick={() => setFilterRating("all")}
              className="mt-3 text-xs font-bold uppercase tracking-wider text-accent underline cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filteredAndSortedReviews.map((rev) => (
            <article
              key={rev.id}
              className="border border-border bg-background p-6 sm:p-7 transition-all duration-200 hover:border-foreground/40"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                {/* Stars & Verified Badge */}
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`h-3.5 w-3.5 ${
                          s <= Math.round(rev.rating)
                            ? "fill-accent text-accent"
                            : "fill-border text-border"
                        }`}
                      />
                    ))}
                  </div>

                  {rev.verifiedPurchase && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 border border-emerald-200 uppercase tracking-wider">
                      <ShieldCheck className="h-3 w-3" />
                      Verified Buyer
                    </span>
                  )}
                </div>

                <span className="text-[11px] text-muted-foreground uppercase tracking-wider">
                  {rev.date}
                </span>
              </div>

              {/* Review Title */}
              <h3 className="mt-3 font-sans font-bold text-sm sm:text-base text-foreground tracking-tight">
                {rev.title}
              </h3>

              {/* Review Comment */}
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-foreground/85">
                "{rev.comment}"
              </p>

              {/* Author Info & Attributes */}
              <div className="mt-5 pt-4 border-t border-border/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground">
                  <span className="font-bold text-foreground">{rev.author}</span>
                  <span>&bull;</span>
                  <span>{rev.city}</span>
                  <span>&bull;</span>
                  <span className="bg-secondary/40 px-2 py-0.5 border border-border text-[11px] font-medium text-foreground">
                    Purchased: EU {rev.sizePurchased}
                  </span>
                  <span className="bg-secondary/40 px-2 py-0.5 border border-border text-[11px] font-medium text-foreground">
                    Fit: {rev.fit}
                  </span>
                </div>

                {/* Helpful Button */}
                <button
                  type="button"
                  onClick={() => handleHelpfulClick(rev.id)}
                  disabled={helpfulVoted[rev.id]}
                  className={`inline-flex items-center gap-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                    helpfulVoted[rev.id]
                      ? "text-accent font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <ThumbsUp className="h-3.5 w-3.5" />
                  {helpfulVoted[rev.id] ? "Marked helpful" : "Helpful"} ({rev.helpfulCount || 0})
                </button>
              </div>
            </article>
          ))
        )}
      </div>

      {/* Write a Review Modal */}
      {isWriteModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setIsWriteModalOpen(false)}
        >
          <div
            className="w-full max-w-lg max-h-[90vh] flex flex-col bg-background border border-border shadow-md overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-border px-6 py-4 shrink-0 bg-background">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-accent" />
                <h2 className="font-sans text-xs font-bold uppercase tracking-[0.22em] text-foreground">
                  Review {productName}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsWriteModalOpen(false)}
                aria-label="Close review modal"
                className="p-1 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto flex-1 space-y-5">
              {submittedSuccess ? (
                <div className="py-12 text-center space-y-3">
                  <CheckCircle2 className="h-12 w-12 text-emerald-600 mx-auto animate-bounce" />
                  <h3 className="font-sans font-bold text-base uppercase tracking-tight text-foreground">
                    Thank You For Your Review!
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Your feedback has been verified and added to the product reviews.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  {formError && (
                    <div className="p-3 bg-red-50 border border-red-200 text-xs text-red-600 font-medium">
                      {formError}
                    </div>
                  )}

                  {/* Rating Selector */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-foreground">
                      Your Rating *
                    </label>
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <button
                          key={s}
                          type="button"
                          onMouseEnter={() => setHoverRating(s)}
                          onMouseLeave={() => setHoverRating(rating)}
                          onClick={() => setRating(s)}
                          className="p-1 cursor-pointer transition-transform hover:scale-115"
                        >
                          <Star
                            className={`h-6 w-6 ${
                              s <= (hoverRating || rating)
                                ? "fill-accent text-accent"
                                : "fill-border text-border"
                            }`}
                          />
                        </button>
                      ))}
                      <span className="ml-2 text-xs font-bold text-foreground">
                        {rating} / 5 Stars
                      </span>
                    </div>
                  </div>

                  {/* Author Name & City */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-foreground">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Kwame Mensah"
                        value={author}
                        onChange={(e) => setAuthor(e.target.value)}
                        className="w-full border border-border bg-background px-3.5 py-2.5 text-base sm:text-xs text-foreground focus:outline-none focus:border-foreground"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-foreground">
                        City / Location in Ghana *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Accra (East Legon)"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full border border-border bg-background px-3.5 py-2.5 text-base sm:text-xs text-foreground focus:outline-none focus:border-foreground"
                      />
                    </div>
                  </div>

                  {/* Sizing & Fit */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-foreground">
                        EU Size Purchased
                      </label>
                      <select
                        value={sizePurchased}
                        onChange={(e) => setSizePurchased(Number(e.target.value))}
                        className="w-full border border-border bg-background px-3.5 py-2.5 text-base sm:text-xs text-foreground focus:outline-none focus:border-foreground cursor-pointer"
                      >
                        {[36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46].map((sz) => (
                          <option key={sz} value={sz}>
                            EU {sz}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-foreground">
                        How Did It Fit?
                      </label>
                      <select
                        value={fit}
                        onChange={(e) => setFit(e.target.value as any)}
                        className="w-full border border-border bg-background px-3.5 py-2.5 text-base sm:text-xs text-foreground focus:outline-none focus:border-foreground cursor-pointer"
                      >
                        <option value="True to Size">True to Size (Recommended)</option>
                        <option value="Runs Slightly Small">Runs Slightly Small</option>
                        <option value="Runs Slightly Large">Runs Slightly Large</option>
                      </select>
                    </div>
                  </div>

                  {/* Review Headline */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-foreground">
                      Review Headline *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Exceptional leather quality and instant comfort"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full border border-border bg-background px-3.5 py-2.5 text-base sm:text-xs text-foreground focus:outline-none focus:border-foreground"
                    />
                  </div>

                  {/* Review Comment */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-foreground">
                      Your Detailed Experience *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Tell other buyers about the leather finish, sole durability, courier delivery, and styling..."
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      className="w-full border border-border bg-background p-3.5 text-base sm:text-xs text-foreground focus:outline-none focus:border-foreground resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full border border-foreground bg-foreground py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-background hover:bg-accent hover:border-accent transition-colors cursor-pointer mt-4"
                  >
                    Submit Verified Review
                  </button>
                </form>
              )}
            </div>

            {/* Modal Footer */}
            <div className="border-t border-border p-4 shrink-0 bg-background flex items-center justify-end">
              <button
                type="button"
                onClick={() => setIsWriteModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
