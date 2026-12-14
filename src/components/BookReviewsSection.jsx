// @ts-nocheck
"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  MessageSquare, Star, CheckCircle2, Edit3, ThumbsUp, ThumbsDown,
  Sparkles, ChevronDown
} from "lucide-react";

const AVATAR_GRADIENTS = [
  "from-violet-400 to-fuchsia-500",
  "from-amber-300 to-orange-500",
  "from-sky-400 to-indigo-500",
  "from-emerald-300 to-teal-500",
  "from-rose-300 to-pink-500",
];

const getGradient = (name = "") => {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % 997;
  return AVATAR_GRADIENTS[h % AVATAR_GRADIENTS.length];
};

const MOODS = {
  1: { emoji: "😞", label: "Poor" },
  2: { emoji: "😕", label: "Fair" },
  3: { emoji: "🙂", label: "Good" },
  4: { emoji: "😄", label: "Great" },
  5: { emoji: "🤩", label: "Loved it" },
};

const QUICK_TAGS = ["Well written", "Easy to understand", "Worth the price", "Must read"];

const formatDate = (d) => {
  if (!d) return "";
  const x = new Date(d);
  return isNaN(x.getTime())
    ? ""
    : x.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
};

function Stars({ value, size = 14, isDark = true }) {
  return (
    <div className="flex gap-0.5" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          className={
            i <= value
              ? "text-amber-400 fill-amber-400"
              : isDark
              ? "text-white/20"
              : "text-slate-300"
          }
        />
      ))}
    </div>
  );
}

export default function BookReviewsSection({
  bookId,
  isDark = true,
  isPurchased = false,
  user = null,
  reviews = [],
  loadingReviews = false,
  userExistingReview = null,
  newReviewText = "",
  setNewReviewText,
  handleSubmitReview,
  t = {},
  reviewsRef,
}) {
  const safeReviews = Array.isArray(reviews) ? reviews : [];

  const [visibleReviewsCount, setVisibleReviewsCount] = useState(4);
  const [userRating, setUserRating] = useState(userExistingReview?.rating || 5);
  const [helpfulVotes, setHelpfulVotes] = useState({});
  const [ratingFilter, setRatingFilter] = useState("all");
  const [expandedReviews, setExpandedReviews] = useState({});

  // Reset local review UI states whenever user switches to another book
  useEffect(() => {
    setVisibleReviewsCount(4);
    setRatingFilter("all");
    setExpandedReviews({});
  }, [bookId]);

  useEffect(() => {
    setUserRating(userExistingReview?.rating || 5);
  }, [userExistingReview]);

  // Rating calculations
  const totalReviewsCount = safeReviews.length;
  const ratingStats = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  let totalStars = 0;

  safeReviews.forEach((r) => {
    const rStar = Math.min(5, Math.max(1, Math.round(Number(r.rating) || 5)));
    ratingStats[rStar] = (ratingStats[rStar] || 0) + 1;
    totalStars += rStar;
  });

  const avgNum = totalReviewsCount > 0 ? totalStars / totalReviewsCount : 0;
  const avgRating = avgNum.toFixed(1);

  const sentiment =
    avgNum >= 4.5
      ? "Readers absolutely love this book"
      : avgNum >= 4
      ? "Highly rated by readers"
      : avgNum >= 3
      ? "Readers find this book good"
      : "Readers have mixed feelings";

  const filteredReviews =
    ratingFilter === "all"
      ? safeReviews
      : safeReviews.filter((r) => (Math.round(Number(r.rating) || 5)) === ratingFilter);

  const applyFilter = (f) => {
    setRatingFilter(f);
    setVisibleReviewsCount(4);
  };

  const mood = MOODS[userRating] || MOODS[5];

  const addQuickTag = (tag) => {
    if (!setNewReviewText) return;
    const base = (newReviewText || "").trim();
    if (base.toLowerCase().includes(tag.toLowerCase())) return;
    setNewReviewText(base ? `${base}. ${tag}` : tag);
  };

  const cardSurface = isDark
    ? "bdm-glass border-white/12 shadow-[0_16px_40px_rgba(0,0,0,0.3)]"
    : "bg-white border-slate-200/90 shadow-[0_12px_32px_rgba(15,23,42,0.06)]";

  return (
    <section
      ref={reviewsRef}
      className="relative flex w-full shrink-0 scroll-mt-4 flex-col px-5 pb-6 pt-10 md:w-1/2 md:p-14"
    >
      <h2 className={`mb-5 flex items-center gap-2.5 text-xl font-extrabold md:text-2xl ${isDark ? "text-white" : "text-slate-900"}`}>
        <span className={`grid h-9 w-9 place-items-center rounded-xl border ${isDark ? "border-amber-400/20 bg-amber-400/10 text-amber-400" : "border-amber-300/70 bg-amber-50 text-amber-600"}`}>
          <MessageSquare size={18} />
        </span>
        Ratings and reviews
      </h2>

      {/* Summary card */}
      <div className={`mb-5 rounded-3xl border p-5 ${cardSurface}`}>
        <div className="flex items-center gap-5">
          <div className="flex shrink-0 flex-col items-center">
            <span className={`bg-clip-text text-5xl font-black leading-none text-transparent ${isDark ? "bg-gradient-to-b from-white to-amber-200" : "bg-gradient-to-b from-slate-900 to-amber-600"}`}>
              {avgRating}
            </span>
            <div className="my-2">
              <Stars value={Math.round(avgNum)} isDark={isDark} />
            </div>
            <span className={`text-[11px] font-semibold ${isDark ? "text-gray-400" : "text-slate-500"}`}>
              {totalReviewsCount.toLocaleString()} reviews
            </span>
          </div>

          <div className={`flex min-w-0 flex-1 flex-col gap-1.5 border-l pl-5 ${isDark ? "border-white/10" : "border-slate-200"}`}>
            {[5, 4, 3, 2, 1].map((star) => {
              const count = ratingStats[star] || 0;
              const percentage = totalReviewsCount > 0 ? (count / totalReviewsCount) * 100 : 0;
              const dimmed = ratingFilter !== "all" && ratingFilter !== star;
              return (
                <button
                  key={star}
                  type="button"
                  onClick={() => applyFilter(ratingFilter === star ? "all" : star)}
                  aria-label={`Show ${star} star reviews`}
                  className={`flex items-center gap-2.5 text-xs font-bold transition-opacity cursor-pointer ${isDark ? "text-gray-400" : "text-slate-500"} ${dimmed ? "opacity-40" : "opacity-100"}`}
                >
                  <span className="w-2.5 text-right">{star}</span>
                  <div className={`h-2 flex-1 overflow-hidden rounded-full ${isDark ? "bg-white/10" : "bg-slate-200"}`}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-500"
                    />
                  </div>
                  <span className={`w-5 text-right text-[11px] font-semibold ${isDark ? "text-gray-500" : "text-slate-400"}`}>{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {totalReviewsCount > 0 && (
          <p className={`mt-4 flex items-center gap-2 rounded-2xl border px-3.5 py-2 text-xs font-medium ${isDark ? "border-white/[0.06] bg-white/[0.035] text-gray-300" : "border-amber-200/70 bg-amber-50/70 text-amber-900"}`}>
            <Sparkles size={14} className={`shrink-0 ${isDark ? "text-amber-400" : "text-amber-600"}`} /> {sentiment}
          </p>
        )}
      </div>

      {/* Filter chips */}
      {totalReviewsCount > 0 && (
        <div className="bdm-noscroll -mx-5 mb-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:px-0">
          {["all", 5, 4, 3, 2, 1].map((f) => {
            const active = ratingFilter === f;
            const count = f === "all" ? totalReviewsCount : ratingStats[f] || 0;
            return (
              <button
                key={f}
                type="button"
                onClick={() => applyFilter(f)}
                className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                  active
                    ? "border-amber-400 bg-amber-400 text-black shadow-[0_4px_14px_rgba(251,191,36,0.3)]"
                    : isDark
                    ? "border-white/10 bg-white/[0.04] text-gray-300 hover:bg-white/10"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                }`}
              >
                {f === "all" ? "All" : (<>{f}<Star size={12} className="fill-current" /></>)}
                <span className="opacity-65">{count}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Write a review (only buyers) */}
      {isPurchased && (
        <div className={`mb-6 rounded-3xl border p-5 ${cardSurface}`}>
          <div className="mb-4 flex items-center justify-between gap-3">
            <h3 className={`flex items-center gap-2 text-sm font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
              <CheckCircle2 size={18} className="text-emerald-500" />
              {userExistingReview ? "Update your review" : "Rate this book"}
            </h3>
            <motion.span
              key={userRating}
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={`flex items-center gap-1.5 text-sm font-bold ${isDark ? "text-amber-300" : "text-amber-600"}`}
            >
              <span className="text-2xl leading-none">{mood.emoji}</span> {mood.label}
            </motion.span>
          </div>

          <div className="mb-4 flex items-center justify-center gap-1.5">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setUserRating(star)}
                aria-label={`Rate ${star} stars`}
                className="p-1 transition-transform hover:scale-110 focus:outline-none active:scale-90 cursor-pointer"
              >
                <Star
                  size={34}
                  className={
                    star <= userRating
                      ? "fill-amber-400 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.45)]"
                      : isDark
                      ? "text-white/20"
                      : "text-slate-300"
                  }
                />
              </button>
            ))}
          </div>

          <div className="bdm-noscroll -mx-1 mb-3 flex gap-2 overflow-x-auto px-1 pb-1">
            {QUICK_TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => addQuickTag(tag)}
                className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  isDark
                    ? "border-white/10 bg-white/[0.05] text-gray-300 hover:border-amber-400/40 hover:text-amber-200"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-amber-400 hover:bg-amber-50 hover:text-amber-800"
                }`}
              >
                + {tag}
              </button>
            ))}
          </div>

          <textarea
            value={newReviewText}
            onChange={(e) => setNewReviewText && setNewReviewText(e.target.value)}
            placeholder="Describe your experience (optional)"
            className={`mb-4 h-24 w-full resize-none rounded-2xl border p-3.5 text-sm outline-none transition ${
              isDark
                ? "border-white/10 bg-black/35 text-white placeholder:text-gray-500 focus:border-amber-400/60"
                : "border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:border-amber-500"
            }`}
          />

          <button
            type="button"
            onClick={() => handleSubmitReview && handleSubmitReview(userRating)}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-300 via-amber-400 to-orange-400 px-6 py-3 text-sm font-black text-black shadow-[0_8px_24px_rgba(251,191,36,0.28)] transition active:scale-[0.97] sm:ml-auto sm:w-auto cursor-pointer"
          >
            {userExistingReview ? (<><Edit3 size={16} /> Update review</>) : "Post review"}
          </button>
        </div>
      )}

      {/* Review list */}
      <div className="relative flex flex-col gap-3.5 pb-8">
        {loadingReviews ? (
          <div className={`animate-pulse text-sm ${isDark ? "text-gray-500" : "text-slate-400"}`}>Loading reviews...</div>
        ) : filteredReviews.length > 0 ? (
          <>
            {filteredReviews.slice(0, visibleReviewsCount).map((review) => {
              const name = review.fake_author_name || review.profiles?.name || "Vedoxa Reader";
              const rating = Math.min(5, Math.max(1, Math.round(Number(review.rating) || 5)));
              const text = review.review_text || "";
              const isLong = text.length > 160;
              const expanded = !!expandedReviews[review.id];
              const mine = !!user && review.user_id === user.id;
              const date = formatDate(review.created_at);

              return (
                <div
                  key={review.id}
                  className={`rounded-2xl border p-4 transition-colors ${
                    mine
                      ? isDark
                        ? "border-amber-400/35 bg-amber-400/[0.06]"
                        : "border-amber-300 bg-amber-50/70"
                      : isDark
                      ? "border-white/[0.08] bg-white/[0.03] hover:border-white/[0.14]"
                      : "border-slate-200/90 bg-white hover:border-amber-300/70 shadow-sm"
                  }`}
                >
                  <div className="mb-3 flex items-center gap-3">
                    <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br ${getGradient(name)} text-base font-black text-white shadow-md`}>
                      {name.trim().charAt(0).toUpperCase() || "V"}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className={`truncate text-sm font-bold ${isDark ? "text-white" : "text-slate-900"}`}>{name}</div>
                      <div className="mt-0.5 flex items-center gap-2">
                        <Stars value={rating} size={13} isDark={isDark} />
                        {date && <span className={`text-[11px] ${isDark ? "text-gray-500" : "text-slate-400"}`}>{date}</span>}
                      </div>
                    </div>
                    {mine && (
                      <span className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold ${isDark ? "bg-amber-400/15 text-amber-300" : "bg-amber-100 text-amber-800"}`}>
                        Your review
                      </span>
                    )}
                  </div>

                  {text && (
                    <>
                      <p className={`whitespace-pre-line break-words text-sm leading-relaxed ${isDark ? "text-gray-300" : "text-slate-700"} ${!expanded && isLong ? "line-clamp-4" : ""}`}>
                        {text}
                      </p>
                      {isLong && (
                        <button
                          type="button"
                          onClick={() => setExpandedReviews((prev) => ({ ...prev, [review.id]: !prev[review.id] }))}
                          className={`mt-1 text-xs font-bold cursor-pointer ${isDark ? "text-amber-300 hover:text-amber-200" : "text-amber-600 hover:text-amber-700"}`}
                        >
                          {expanded ? "Show less" : "Read more"}
                        </button>
                      )}
                    </>
                  )}

                  <div className={`mt-3.5 flex items-center gap-2 text-xs ${isDark ? "text-gray-400" : "text-slate-500"}`}>
                    <span className="mr-1">Was this helpful?</span>
                    <button
                      type="button"
                      onClick={() => setHelpfulVotes((prev) => ({ ...prev, [review.id]: "yes" }))}
                      className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 transition-all active:scale-95 cursor-pointer ${
                        helpfulVotes[review.id] === "yes"
                          ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-500 font-bold"
                          : isDark
                          ? "border-white/10 hover:bg-white/10 hover:text-white"
                          : "border-slate-200 hover:bg-slate-100 hover:text-slate-800"
                      }`}
                    >
                      <ThumbsUp size={12} /> Yes
                    </button>
                    <button
                      type="button"
                      onClick={() => setHelpfulVotes((prev) => ({ ...prev, [review.id]: "no" }))}
                      className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 transition-all active:scale-95 cursor-pointer ${
                        helpfulVotes[review.id] === "no"
                          ? "border-rose-400/50 bg-rose-500/15 text-rose-500 font-bold"
                          : isDark
                          ? "border-white/10 hover:bg-white/10 hover:text-white"
                          : "border-slate-200 hover:bg-slate-100 hover:text-slate-800"
                      }`}
                    >
                      <ThumbsDown size={12} /> No
                    </button>
                  </div>
                </div>
              );
            })}

            {filteredReviews.length > visibleReviewsCount && (
              <button
                type="button"
                onClick={() => setVisibleReviewsCount((prev) => prev + 4)}
                className={`mt-1 flex w-full items-center justify-center gap-2 rounded-2xl border py-3 text-sm font-bold transition-colors cursor-pointer ${
                  isDark
                    ? "bdm-glass border-white/10 text-amber-300 hover:bg-white/10"
                    : "bg-white border-slate-200 text-amber-700 hover:bg-amber-50"
                }`}
              >
                Show more reviews <ChevronDown size={16} />
              </button>
            )}
          </>
        ) : totalReviewsCount > 0 ? (
          <div className={`rounded-2xl border border-dashed py-10 text-center text-sm ${isDark ? "border-white/10 bg-white/[0.03] text-gray-500" : "border-slate-300 bg-white text-slate-500"}`}>
            No {ratingFilter}-star reviews yet.
            <button type="button" onClick={() => applyFilter("all")} className={`mt-2 block w-full font-bold cursor-pointer ${isDark ? "text-amber-300" : "text-amber-600"}`}>
              Show all reviews
            </button>
          </div>
        ) : (
          <div className={`rounded-3xl border border-dashed py-12 text-center ${isDark ? "border-white/10 bg-white/[0.03] text-gray-500" : "border-slate-300 bg-white text-slate-500"}`}>
            <MessageSquare className="mx-auto mb-3 h-8 w-8 opacity-30" />
            <p>{t?.noReviews || "No reviews yet."}</p>
          </div>
        )}
      </div>
    </section>
  );
}
