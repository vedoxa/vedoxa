// @ts-nocheck
"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X, Handshake, BookOpen, CheckCircle2, Lock,
  Star, Eye, ThumbsUp, ThumbsDown, ArrowLeft, Share2, FileText, Tag, Download,
  Zap, Sparkles, Flame, ShieldCheck, Globe, ChevronDown
} from "lucide-react";
import { createClient } from "@supabase/supabase-js";
import BookReviewsSection from "./BookReviewsSection";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-key";
const supabase = createClient(supabaseUrl, supabaseKey);

/* ---------- Smart Hindi-to-Roman & Book Name Slug Helpers ---------- */

const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const HINDI_MAP = {
  अ: "a", आ: "aa", इ: "i", ई: "ee", उ: "u", ऊ: "oo", ऋ: "ri", ए: "e", ऐ: "ai", ओ: "o", औ: "au", अं: "an", अः: "ah",
  क: "k", ख: "kh", ग: "g", घ: "gh", ङ: "n", च: "ch", छ: "chh", ज: "j", झ: "jh", ञ: "n",
  ट: "t", ठ: "th", ड: "d", ढ: "dh", ण: "n", त: "t", थ: "th", द: "d", ध: "dh", न: "n",
  प: "p", फ: "ph", ब: "b", भ: "bh", म: "m", य: "y", र: "r", ल: "l", व: "v", श: "sh", ष: "sh", स: "s", ह: "h",
  क्ष: "ksh", त्र: "tr", ज्ञ: "gya", श्र: "shr", ड़: "d", ढ़: "dh", क़: "q", ख़: "kh", ग़: "gh", ज़: "z", फ़: "f",
  "ा": "a", "ि": "i", "ी": "ee", "ु": "u", "ू": "oo", "ृ": "ri", "े": "e", "ै": "ai", "ो": "o", "ौ": "au",
  "ं": "n", "ँ": "n", "ः": "h", "्": "", "़": "",
  "०": "0", "१": "1", "२": "2", "३": "3", "४": "4", "५": "5", "६": "6", "७": "7", "८": "8", "९": "9",
};

function transliterateToRoman(input) {
  const str = String(input || "");
  if (!/[\u0900-\u097F]/.test(str)) return str;
  let out = "";
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    const next = str[i + 1] || "";
    if (HINDI_MAP[ch + next] !== undefined) { out += HINDI_MAP[ch + next]; i++; continue; }
    if (HINDI_MAP[ch] !== undefined) {
      const val = HINDI_MAP[ch];
      const isConsonant = ch >= "क" && ch <= "ह";
      const nextIsVowelSign = next >= "ा" && next <= "्";
      const nextIsSpaceOrEnd = !next || /[\s.,!?:;'"()\-–—/]/.test(next);
      out += isConsonant && !nextIsVowelSign && !nextIsSpaceOrEnd ? val + "a" : val;
    } else { out += ch; }
  }
  return out;
}

function slugifyBookTitle(text) {
  const roman = transliterateToRoman(text);
  return String(roman || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 65)
    .replace(/-+$/, "");
}

function isRandomBookId(val) {
  if (!val) return true;
  const v = String(val).trim();
  return /^(book|post|article)-[a-f0-9]{6,}$/i.test(v) || /^[0-9a-f]{8}-[0-9a-f]{4}-/i.test(v);
}

function getBookSlug(book) {
  if (!book) return "";
  const raw = book.slug ? String(book.slug).trim() : "";
  if (raw && !isRandomBookId(raw) && SLUG_RE.test(raw)) return raw;
  const fromTitle = slugifyBookTitle(book.title);
  if (fromTitle && SLUG_RE.test(fromTitle)) return fromTitle;
  return raw || String(book.id || "");
}

/* ---------- Small helpers (module level = no re-mount, no lag) ---------- */

const MODAL_CSS = `
@keyframes bdm-float { 0%,100% { transform: translate3d(0,0,0); } 50% { transform: translate3d(0,-8px,0); } }
@keyframes bdm-glow { 0%,100% { opacity: .55; transform: scale(1); } 50% { opacity: 1; transform: scale(1.04); } }
@keyframes bdm-shine { 0% { transform: translateX(-150%) skewX(-20deg); } 55%,100% { transform: translateX(350%) skewX(-20deg); } }
.bdm-float { animation: bdm-float 5s ease-in-out infinite; will-change: transform; }
.bdm-glow { animation: bdm-glow 2.2s ease-in-out infinite; will-change: transform, opacity; }
.bdm-shine { animation: bdm-shine 3.4s ease-in-out infinite; will-change: transform; }
.bdm-glass { background: linear-gradient(145deg, rgba(255,255,255,0.055) 0%, rgba(255,255,255,0.018) 100%); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); }
.bdm-glass-light { background: linear-gradient(145deg, rgba(255,255,255,0.96) 0%, rgba(255,251,235,0.72) 100%); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); }
.bdm-noscroll { scrollbar-width: none; -ms-overflow-style: none; }
.bdm-noscroll::-webkit-scrollbar { display: none; }
@media (prefers-reduced-motion: reduce) {
  .bdm-float, .bdm-glow, .bdm-shine { animation: none !important; }
}
`;

// Glowing high-converting buy button (works beautifully in both light & dark modes)
function GlowBuyButton({ onClick, children, className = "", compact = false }) {
  return (
    <div className={`relative ${className}`}>
      <span
        aria-hidden="true"
        className="bdm-glow pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 opacity-65 blur-lg"
      />
      <button
        type="button"
        onClick={onClick}
        className={`relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 px-6 font-black text-white ring-1 ring-white/40 shadow-[0_10px_28px_rgba(234,88,12,0.38)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer ${
          compact ? "py-3.5 text-sm sm:text-base" : "py-4 text-base sm:text-lg"
        }`}
      >
        <span
          aria-hidden="true"
          className="bdm-shine pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-white/30 blur-md"
        />
        <Zap size={compact ? 17 : 20} className="relative fill-white" />
        <span className="relative tracking-wide">{children}</span>
      </button>
    </div>
  );
}

export default function BookDetailsModal({
  selectedBook,
  onBookChange,
  partnerData,
  purchasedBookIds,
  t,
  user,
  userExistingReview,
  newReviewText,
  setNewReviewText,
  loadingReviews,
  reviews,
  handleSubmitReview,
  setShowBookDetails,
  openWebReader,
  setShowCheckout,
  theme,
  isDark
}) {
  // Sync Light/Dark mode accurately with homepage
  const dark = typeof isDark === "boolean" ? isDark : theme !== "light";

  // Safe values (no crash if parent sends undefined)
  const safeReviews = Array.isArray(reviews) ? reviews : [];
  const isPurchased = Array.isArray(purchasedBookIds) && purchasedBookIds.includes(selectedBook.id);

  // Pricing & Limited Offer Calculation (supports BOTH regular book discount AND partner discount)
  const rawFinalPrice = Math.max(0, Number(selectedBook.final_price) || 0);
  const rawBasePrice = Math.max(rawFinalPrice, Number(selectedBook.base_price) || rawFinalPrice);
  const hasPartner = !!partnerData && (Number(partnerData.discount_pct) || 0) > 0;
  const safePartnerPct = hasPartner ? Math.min(100, Math.max(0, Number(partnerData.discount_pct) || 0)) : 0;
  const partnerDiscount = hasPartner ? Math.round(rawFinalPrice * (safePartnerPct / 100)) : 0;
  const displayPrice = Math.max(0, rawFinalPrice - partnerDiscount);

  const strikePrice = rawBasePrice > displayPrice ? rawBasePrice : (rawFinalPrice > displayPrice ? rawFinalPrice : null);
  const savingsAmount = strikePrice ? Math.max(0, strikePrice - displayPrice) : 0;
  const effectivePct = strikePrice && strikePrice > 0
    ? Math.round((savingsAmount / strikePrice) * 100)
    : (Number(selectedBook.discount) || 0);
  const hasActiveOffer = !isPurchased && savingsAmount > 0 && effectivePct > 0;

  // Social Stats State
  const [stats, setStats] = useState({ views: selectedBook.views || 0, likes: selectedBook.likes || 0 });
  const [userInteraction, setUserInteraction] = useState(null);
  const [isUpdatingStat, setIsUpdatingStat] = useState(false);

  // Advanced States
  const [isPhotoFullScreen, setIsPhotoFullScreen] = useState(false);
  const [suggestedBooks, setSuggestedBooks] = useState([]);

  // UI-only states
  const [descExpanded, setDescExpanded] = useState(false);
  const [tagsExpanded, setTagsExpanded] = useState(false);
  const [coverError, setCoverError] = useState(false);
  const [showStickyBuy, setShowStickyBuy] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);

  // Free Sample States
  const [showSampleReader, setShowSampleReader] = useState(false);
  const [samplePage, setSamplePage] = useState(0);
  const maxSamplePages = 3;

  // PDF Download State
  const [isDownloading, setIsDownloading] = useState(false);

  // Refs
  const scrollContainerRef = useRef(null);
  const reviewsRef = useRef(null);
  const ctaRef = useRef(null);

  // Lock background scroll while modal is open
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // Jab bhi selectedBook change ho, scroll top par + UI states reset + Auto DB Slug Sync
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
    setDescExpanded(false);
    setTagsExpanded(false);
    setCoverError(false);
    setSamplePage(0);
    setShareCopied(false);

    // Automatic Database Slug Sync
    const currentSlug = selectedBook?.slug ? String(selectedBook.slug).trim() : "";
    if (!currentSlug || isRandomBookId(currentSlug)) {
      const cleanSlug = getBookSlug(selectedBook);
      if (cleanSlug && !isRandomBookId(cleanSlug) && SLUG_RE.test(cleanSlug)) {
        Promise.resolve(
          supabase.from("books").update({ slug: cleanSlug }).eq("id", selectedBook.id)
        ).catch(() => {});
      }
    }
  }, [selectedBook.id]);

  useEffect(() => {
    let cancelled = false;
    const isCancelled = () => cancelled;

    incrementView();
    if (user) {
      fetchUserInteraction(isCancelled);
    } else {
      setUserInteraction(null);
    }
    fetchSuggestedBooks(isCancelled);

    return () => {
      cancelled = true;
    };
  }, [selectedBook.id, user?.id]);

  // Show sticky mobile buy bar only when the main buy card is out of view
  useEffect(() => {
    if (isPurchased) {
      setShowStickyBuy(false);
      return;
    }
    if (typeof IntersectionObserver === "undefined" || !ctaRef.current) {
      setShowStickyBuy(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setShowStickyBuy(!entry.isIntersecting),
      { root: scrollContainerRef.current, threshold: 0 }
    );
    observer.observe(ctaRef.current);
    return () => observer.disconnect();
  }, [isPurchased, selectedBook.id]);

  const incrementView = async () => {
    let alreadyViewed = false;
    const viewKey = `viewed_book_${selectedBook.id}`;
    try {
      alreadyViewed = !!sessionStorage.getItem(viewKey);
      if (!alreadyViewed) sessionStorage.setItem(viewKey, "true");
    } catch (e) {
      alreadyViewed = true;
    }

    if (!alreadyViewed) {
      const newViews = (selectedBook.views || 0) + 1;
      setStats({ views: newViews, likes: selectedBook.likes || 0 });
      try {
        await supabase.from("books").update({ views: newViews }).eq("id", selectedBook.id);
      } catch (e) {
        console.error("View update failed", e);
      }
    } else {
      setStats({ views: selectedBook.views || 0, likes: selectedBook.likes || 0 });
    }
  };

  const fetchUserInteraction = async (isCancelled) => {
    try {
      const { data } = await supabase
        .from("user_interactions")
        .select("interaction_type")
        .eq("book_id", selectedBook.id)
        .eq("user_id", user.id)
        .maybeSingle();

      if (isCancelled && isCancelled()) return;
      setUserInteraction(data ? data.interaction_type : null);
    } catch (error) {
      console.error("Failed to fetch interaction", error);
    }
  };

  const fetchSuggestedBooks = async (isCancelled) => {
    try {
      const { data } = await supabase
        .from("books")
        .select("*")
        .neq("id", selectedBook.id)
        .limit(10);
      if (isCancelled && isCancelled()) return;
      if (data) setSuggestedBooks(data);
    } catch (error) {
      console.error("Failed to fetch suggestions", error);
    }
  };

  const handleInteraction = async (type) => {
    if (!user) {
      alert("Please login to react to this book.");
      return;
    }
    if (isUpdatingStat) return;
    setIsUpdatingStat(true);

    try {
      if (userInteraction === type) {
        await supabase.from("user_interactions").delete().eq("book_id", selectedBook.id).eq("user_id", user.id);

        if (type === "like") {
          const newLikes = Math.max(0, stats.likes - 1);
          setStats((prev) => ({ ...prev, likes: newLikes }));
          await supabase.from("books").update({ likes: newLikes }).eq("id", selectedBook.id);
        } else {
          const { data: bookData } = await supabase.from("books").select("dislikes").eq("id", selectedBook.id).single();
          await supabase.from("books").update({ dislikes: Math.max(0, (bookData?.dislikes || 0) - 1) }).eq("id", selectedBook.id);
        }
        setUserInteraction(null);
      } else {
        await supabase.from("user_interactions").upsert(
          {
            user_id: user.id,
            book_id: selectedBook.id,
            interaction_type: type,
          },
          { onConflict: "user_id,book_id" }
        );

        if (type === "like") {
          const newLikes = stats.likes + 1;
          setStats((prev) => ({ ...prev, likes: newLikes }));
          await supabase.from("books").update({ likes: newLikes }).eq("id", selectedBook.id);

          if (userInteraction === "dislike") {
            const { data: bookData } = await supabase.from("books").select("dislikes").eq("id", selectedBook.id).single();
            await supabase.from("books").update({ dislikes: Math.max(0, (bookData?.dislikes || 0) - 1) }).eq("id", selectedBook.id);
          }
        } else if (type === "dislike") {
          if (userInteraction === "like") {
            const newLikes = Math.max(0, stats.likes - 1);
            setStats((prev) => ({ ...prev, likes: newLikes }));
            await supabase.from("books").update({ likes: newLikes }).eq("id", selectedBook.id);
          }
          const { data: bookData } = await supabase.from("books").select("dislikes").eq("id", selectedBook.id).single();
          await supabase.from("books").update({ dislikes: (bookData?.dislikes || 0) + 1 }).eq("id", selectedBook.id);
        }
        setUserInteraction(type);
      }
    } catch (error) {
      console.error("Interaction failed", error);
    } finally {
      setIsUpdatingStat(false);
    }
  };

  const handleShareBook = async () => {
    const origin = window.location.origin.replace("://www.vedoxa.shop", "://vedoxa.shop");
    const cleanSlug = getBookSlug(selectedBook);
    const shareUrl =
      cleanSlug && !isRandomBookId(cleanSlug)
        ? `${origin}/book/${encodeURIComponent(cleanSlug)}`
        : `${origin}/?book=${selectedBook.id}`;

    const shareData = {
      title: `${selectedBook.title} - Vedoxa`,
      text: `Check out this amazing book: ${selectedBook.title} by ${selectedBook.author}`,
      url: shareUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err?.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 2400);
    } catch (err) {
      alert(shareUrl);
    }
  };

  // Quick rating summary for top pill
  const totalReviewsCount = safeReviews.length;
  const avgNum =
    totalReviewsCount > 0
      ? safeReviews.reduce((sum, r) => sum + (Number(r.rating) || 5), 0) / totalReviewsCount
      : 0;
  const avgRating = avgNum.toFixed(1);

  const scrollToReviews = () => {
    if (reviewsRef.current) reviewsRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // ===== PDF DOWNLOAD LOGIC =====
  const handleDownloadPDF = async () => {
    if (isDownloading) return;

    try {
      if (!selectedBook.pdf_path) {
        alert("PDF file not available for this book yet.");
        return;
      }

      setIsDownloading(true);

      const cleanName = (selectedBook.title || "").replace(/[\\/:*?"<>|]/g, "_").trim() || "Vedoxa_Book";
      const fileName = `${cleanName}.pdf`;

      const { data, error } = await supabase.storage
        .from("books-pdfs")
        .createSignedUrl(selectedBook.pdf_path, 3600, {
          download: fileName,
        });

      if (error || !data?.signedUrl) {
        throw new Error("Could not generate secure download link.");
      }

      const a = document.createElement("a");
      a.style.display = "none";
      a.href = data.signedUrl;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch (error) {
      console.error("Download failed:", error);
      alert("Failed to download PDF safely. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  };

  const coverUrl = selectedBook.cover_path
    ? `${supabaseUrl}/storage/v1/object/public/books-covers/${selectedBook.cover_path}`
    : null;

  // Smart Tag Normalization (fixes giant SEO keyword capsule from screenshot!)
  const rawTags = selectedBook.tags
    ? (Array.isArray(selectedBook.tags) ? selectedBook.tags : String(selectedBook.tags).split(/[,|•\n]+/))
        .map((tg) => String(tg).trim())
        .filter(Boolean)
    : [];
  const shortTags = rawTags.filter((tg) => tg.length <= 36);
  const longTopicNotes = rawTags.filter((tg) => tg.length > 36);

  const description =
    selectedBook.description || "Immerse yourself in this profound work. Verified and 100% original content.";
  const descIsLong = description.length > 180;

  // Theme helper classes
  const glassPill = dark
    ? "bdm-glass border-white/12 text-white"
    : "bdm-glass-light border-slate-200/90 text-slate-800 shadow-[0_6px_20px_rgba(15,23,42,0.06)]";

  return (
    <>
      <style>{MODAL_CSS}</style>

      {/* Free Sample Book Reader Modal */}
      <AnimatePresence>
        {showSampleReader && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-black/90 flex items-center justify-center p-4 md:p-8"
            onClick={() => setShowSampleReader(false)}
          >
            <button
              type="button"
              onClick={() => setShowSampleReader(false)}
              aria-label="Close sample"
              className="absolute right-4 top-4 z-50 rounded-full bg-white/10 p-3 text-white transition-all hover:bg-white/20 cursor-pointer"
              style={{ top: "calc(env(safe-area-inset-top, 0px) + 1rem)" }}
            >
              <X size={22} />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex h-[80vh] w-full max-w-lg flex-col overflow-hidden rounded-l-lg rounded-r-3xl bg-[#fbf7ef] shadow-[0_20px_80px_rgba(212,146,26,0.28)] md:h-[85vh]"
              style={{ perspective: "2000px" }}
            >
              <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-20 w-8 bg-gradient-to-r from-black/20 via-black/5 to-transparent" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={samplePage}
                  initial={{ rotateY: 90, opacity: 0, originX: 0 }}
                  animate={{ rotateY: 0, opacity: 1, originX: 0 }}
                  exit={{ rotateY: -90, opacity: 0, originX: 0 }}
                  transition={{ duration: 0.45, ease: "easeInOut" }}
                  className="relative flex flex-1 flex-col overflow-y-auto bg-gradient-to-br from-[#fbf7ef] to-[#f3ecdc] p-8 pb-20 pl-12 text-gray-900 md:p-12 md:pb-20 md:pl-16"
                >
                  {samplePage === 0 && (
                    <div className="flex flex-1 flex-col items-center justify-center text-center">
                      <h2 className="font-cinzel mb-4 text-3xl font-black text-black md:text-4xl">{selectedBook.title}</h2>
                      <p className="border-b border-gray-400 pb-2 text-lg italic text-gray-700 md:text-xl">by {selectedBook.author}</p>
                      <div className="mt-14 inline-block rounded-full border border-gray-400 px-4 py-1 text-xs font-bold text-gray-500">Free sample</div>
                    </div>
                  )}
                  {samplePage === 1 && (
                    <div className="flex-1">
                      <h3 className="mb-6 border-b border-gray-300 pb-2 text-2xl font-bold text-black">Chapter 1</h3>
                      <p className="mb-4 text-justify font-serif text-lg leading-relaxed text-gray-800 first-letter:float-left first-letter:mr-1 first-letter:text-5xl first-letter:font-bold">
                        {selectedBook.description || "The journey begins here. You are currently reading a special preview of this exclusive content..."}
                      </p>
                      <p className="mb-4 text-justify font-serif text-lg leading-relaxed text-gray-800">
                        In this opening section, the author sets the stage for an incredible journey. The themes explored here will resonate throughout the entire work, drawing you deeper into the narrative.
                      </p>
                    </div>
                  )}
                  {samplePage === 2 && (
                    <div className="flex-1">
                      <p className="mb-4 text-justify font-serif text-lg leading-relaxed text-gray-800">
                        As you delve deeper, the story begins to unfold, revealing complex ideas and intriguing concepts. Every page brings a new discovery, challenging your thoughts and captivating your imagination.
                      </p>
                      <div className="my-8 h-px w-full bg-gray-300"></div>
                      <p className="text-center font-serif italic text-gray-500">
                        ...The text continues in the full version.
                      </p>
                    </div>
                  )}
                  {samplePage === 3 && (
                    <div className="flex flex-1 flex-col items-center justify-center text-center">
                      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-amber-100 shadow-inner">
                        <Lock size={36} className="text-amber-600" />
                      </div>
                      <h3 className="mb-4 text-2xl font-black text-black">End of free sample</h3>
                      <p className="mb-8 max-w-xs text-gray-600">You&apos;ve reached the end of this preview. Unlock the full book now for instant reading & PDF download.</p>
                      <GlowBuyButton
                        className="w-full max-w-xs"
                        onClick={() => {
                          setShowSampleReader(false);
                          setShowCheckout(true);
                        }}
                      >
                        {displayPrice === 0 ? "Unlock Free" : `Unlock Full Book • ₹${displayPrice}`}
                      </GlowBuyButton>
                    </div>
                  )}

                  <div className="absolute bottom-5 left-0 right-0 text-center font-serif text-xs font-bold text-gray-400">
                    - {samplePage + 1} -
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="pointer-events-none absolute bottom-3 left-4 right-4 z-30 flex justify-between">
                <button
                  type="button"
                  onClick={() => setSamplePage((prev) => Math.max(0, prev - 1))}
                  disabled={samplePage === 0}
                  aria-label="Previous page"
                  className={`pointer-events-auto rounded-full border border-gray-200 bg-white p-3 text-gray-800 shadow-lg transition-all cursor-pointer ${samplePage === 0 ? "opacity-0" : "hover:scale-110 hover:bg-gray-50"}`}
                >
                  <ArrowLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={() => setSamplePage((prev) => Math.min(maxSamplePages, prev + 1))}
                  disabled={samplePage === maxSamplePages}
                  aria-label="Next page"
                  className={`pointer-events-auto rounded-full border border-gray-200 bg-white p-3 text-gray-800 shadow-lg transition-all cursor-pointer ${samplePage === maxSamplePages ? "opacity-0" : "hover:scale-110 hover:bg-gray-50"}`}
                >
                  <ArrowLeft size={20} className="rotate-180" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full Screen Photo Modal */}
      <AnimatePresence>
        {isPhotoFullScreen && coverUrl && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex cursor-pointer items-center justify-center bg-black/90 p-4"
            onClick={() => setIsPhotoFullScreen(false)}
          >
            <button
              type="button"
              aria-label="Close photo"
              className="absolute right-4 rounded-full bg-white/10 p-3 text-white transition-all hover:bg-white/20 cursor-pointer"
              style={{ top: "calc(env(safe-area-inset-top, 0px) + 1rem)" }}
            >
              <X size={22} />
            </button>
            <img
              src={coverUrl}
              alt={selectedBook.title}
              className="max-h-[90vh] max-w-full cursor-default rounded-2xl object-contain shadow-[0_0_60px_rgba(245,158,11,0.35)]"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= MAIN MODAL (Full Light & Dark Mode) ================= */}
      <motion.div
        key="book-details-modal"
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.16, ease: "easeOut" }}
        className={`fixed inset-0 z-[800] transition-colors duration-300 ${
          dark ? "bg-[#080811] text-white" : "bg-[#f8fafc] text-slate-900"
        }`}
      >
        <div
          ref={scrollContainerRef}
          className="h-full w-full overflow-y-auto overscroll-contain"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          <div className="relative flex min-h-full flex-col">

            {/* Soft ambient light (adapts to dark & light mode) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[560px]"
              style={{
                backgroundImage: dark
                  ? "radial-gradient(65% 60% at 18% 0%, rgba(245,158,11,0.16), transparent), radial-gradient(55% 50% at 88% 6%, rgba(139,92,246,0.16), transparent), radial-gradient(50% 45% at 50% 12%, rgba(236,72,153,0.07), transparent)"
                  : "radial-gradient(65% 58% at 18% 0%, rgba(251,191,36,0.22), transparent), radial-gradient(55% 50% at 88% 6%, rgba(249,115,22,0.10), transparent), radial-gradient(50% 45% at 50% 12%, rgba(99,102,241,0.06), transparent)",
              }}
            />

            {/* Floating top buttons (stay visible while scrolling) */}
            <div className="sticky top-0 z-[900] h-0 shrink-0">
              <button
                type="button"
                onClick={() => setShowBookDetails(false)}
                aria-label="Go back"
                className={`absolute left-4 flex items-center justify-center rounded-full border p-2.5 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer md:left-8 ${glassPill}`}
                style={{ top: "calc(env(safe-area-inset-top, 0px) + 1rem)" }}
              >
                <ArrowLeft size={20} />
              </button>

              <div
                className="absolute right-4 flex items-center gap-2.5 md:right-8"
                style={{ top: "calc(env(safe-area-inset-top, 0px) + 1rem)" }}
              >
                <AnimatePresence>
                  {shareCopied && (
                    <motion.div
                      initial={{ opacity: 0, x: 10, scale: 0.9 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: 8, scale: 0.9 }}
                      transition={{ duration: 0.2 }}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-bold shadow-lg ${
                        dark
                          ? "bdm-glass border-amber-400/35 text-amber-200"
                          : "bg-amber-50 border-amber-300 text-amber-800"
                      }`}
                    >
                      Book link copied! ✨
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  type="button"
                  onClick={handleShareBook}
                  aria-label="Share this book"
                  title="Share this book"
                  className={`flex items-center justify-center rounded-full border p-2.5 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer ${glassPill} ${dark ? "hover:border-amber-400/50 hover:text-amber-300" : "hover:border-amber-500 hover:text-amber-600"}`}
                >
                  <Share2 size={18} />
                </button>
              </div>
            </div>

            <div className="relative flex w-full flex-1 flex-col md:flex-row">

              {/* ============ LEFT: BOOK INFO & HIGH-CONVERSION BUY CARD ============ */}
              <div className={`relative flex w-full shrink-0 flex-col justify-center border-b px-5 pb-10 pt-20 md:w-1/2 md:border-b-0 md:border-r md:p-14 md:pt-16 ${dark ? "border-white/[0.06]" : "border-slate-200/80"}`}>

                {hasPartner && !isPurchased && (
                  <div className={`mx-auto mb-5 flex w-fit items-center gap-2 rounded-full border px-4 py-1.5 text-xs sm:text-sm font-bold shadow-sm md:mx-0 ${dark ? "border-sky-400/35 bg-sky-400/12 text-sky-200" : "border-sky-300 bg-sky-50 text-sky-700"}`}>
                    <Handshake size={16} /> Partner Offer Active (-{safePartnerPct}%)
                  </div>
                )}

                {/* Cover with luxury pedestal frame + floating discount pill */}
                <div
                  className="group relative mx-auto mb-6 w-44 cursor-pointer sm:w-52 md:w-60"
                  onClick={() => coverUrl && !coverError && setIsPhotoFullScreen(true)}
                  title="Tap to view full screen"
                >
                  <div className={`absolute -inset-6 rounded-[2.75rem] blur-2xl transition-opacity duration-300 group-hover:opacity-100 ${dark ? "bg-gradient-to-br from-amber-500/25 via-orange-500/12 to-violet-500/20 opacity-80" : "bg-gradient-to-br from-amber-400/35 via-orange-300/20 to-amber-200/30 opacity-85"}`} />
                  <div className="bdm-float relative">
                    {hasActiveOffer && (
                      <div className="absolute -top-3 -right-3 z-20 flex items-center gap-1 rounded-full bg-gradient-to-r from-red-600 via-orange-500 to-amber-500 px-3 py-1 text-[11px] font-black text-white shadow-[0_6px_18px_rgba(234,88,12,0.45)] ring-2 ring-white/40">
                        <Flame size={12} className="fill-yellow-200 text-yellow-200 animate-pulse" />
                        <span>{effectivePct}% OFF</span>
                      </div>
                    )}
                    <div className={`rounded-2xl p-1.5 transition-all duration-300 ${
                      dark
                        ? "bg-gradient-to-b from-white/[0.1] to-white/[0.02] shadow-[0_24px_60px_rgba(0,0,0,0.65)] ring-1 ring-white/15 group-hover:ring-amber-400/50"
                        : "bg-white shadow-[0_22px_50px_rgba(15,23,42,0.16)] ring-1 ring-amber-300/60 group-hover:ring-amber-500"
                    }`}>
                      <div className={`relative aspect-[2/3] w-full overflow-hidden rounded-xl ${dark ? "bg-[#12101e]" : "bg-amber-50/60"}`}>
                        {coverUrl && !coverError ? (
                          <img
                            src={coverUrl}
                            alt={selectedBook.title}
                            decoding="async"
                            onError={() => setCoverError(true)}
                            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-amber-500/15 to-orange-400/10">
                            <BookOpen size={56} className="text-amber-500/80" />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Views / likes */}
                <div className={`mx-auto mb-6 flex w-fit items-center gap-1 rounded-full border p-1.5 text-sm font-bold ${glassPill}`}>
                  <div className={`flex items-center gap-1.5 px-3.5 py-1 ${dark ? "text-sky-300" : "text-sky-600"}`}>
                    <Eye size={16} /> {stats.views}
                  </div>
                  <div className={`h-4 w-px ${dark ? "bg-white/15" : "bg-slate-200"}`} />
                  <button
                    type="button"
                    onClick={() => handleInteraction("like")}
                    aria-label="Like this book"
                    className={`flex items-center gap-1.5 rounded-full px-3.5 py-1 transition active:scale-95 cursor-pointer ${
                      userInteraction === "like"
                        ? dark ? "bg-amber-400/15 text-amber-300" : "bg-amber-100 text-amber-700"
                        : dark ? "hover:bg-white/10 hover:text-white" : "hover:bg-slate-100 text-slate-700"
                    }`}
                  >
                    <ThumbsUp size={16} className={userInteraction === "like" ? "fill-current" : ""} /> {stats.likes}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleInteraction("dislike")}
                    aria-label="Dislike this book"
                    className={`flex items-center rounded-full px-3 py-1 transition active:scale-95 cursor-pointer ${
                      userInteraction === "dislike"
                        ? dark ? "bg-rose-500/15 text-rose-300" : "bg-rose-100 text-rose-600"
                        : dark ? "hover:bg-white/10 hover:text-white" : "hover:bg-slate-100 text-slate-600"
                    }`}
                  >
                    <ThumbsDown size={16} className={userInteraction === "dislike" ? "fill-current" : ""} />
                  </button>
                </div>

                {/* Title + author */}
                <h1 className={`font-cinzel mb-2.5 text-center text-3xl font-black leading-tight tracking-tight md:text-left md:text-5xl ${dark ? "text-white" : "text-slate-900"}`}>
                  {selectedBook.title}
                </h1>
                <p className={`mb-4 text-center text-base sm:text-lg font-bold md:text-left md:text-xl ${dark ? "text-amber-300/95" : "text-amber-700"}`}>
                  by {selectedBook.author}
                </p>

                {/* Quick rating link */}
                {totalReviewsCount > 0 && (
                  <button
                    type="button"
                    onClick={scrollToReviews}
                    className={`mx-auto mb-5 flex w-fit items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm transition cursor-pointer md:mx-0 ${glassPill} ${dark ? "hover:border-amber-400/35" : "hover:border-amber-400"}`}
                  >
                    <Star size={15} className="fill-amber-400 text-amber-400" />
                    <span className="font-extrabold">{avgRating}</span>
                    <span className={dark ? "text-gray-400" : "text-slate-500"}>({totalReviewsCount} reviews)</span>
                  </button>
                )}

                {/* Description */}
                <div className="mb-5 text-center md:text-left">
                  <p className={`text-sm leading-relaxed md:text-base ${dark ? "text-gray-300/90" : "text-slate-600"} ${!descExpanded && descIsLong ? "line-clamp-4" : ""}`}>
                    {description}
                  </p>
                  {descIsLong && (
                    <button
                      type="button"
                      onClick={() => setDescExpanded((v) => !v)}
                      className={`mt-1.5 text-sm font-extrabold transition cursor-pointer ${dark ? "text-amber-300 hover:text-amber-200" : "text-amber-600 hover:text-amber-700"}`}
                    >
                      {descExpanded ? "Show less" : "Read more"}
                    </button>
                  )}
                </div>

                {/* IMPROVED BOOK META & TOPICS SECTION (Fixes the giant pill from screenshot!) */}
                <div className="mb-7 flex flex-col gap-3">
                  {/* Compact Stat Strip */}
                  <div className="flex flex-wrap items-center justify-center gap-2 md:justify-start">
                    {selectedBook.pages && (
                      <div className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold ${dark ? "bg-white/[0.04] border-white/10 text-gray-200" : "bg-white border-slate-200 text-slate-700 shadow-sm"}`}>
                        <FileText size={14} className="text-amber-500" /> {selectedBook.pages} Pages
                      </div>
                    )}
                    {selectedBook.language && (
                      <div className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold ${dark ? "bg-white/[0.04] border-white/10 text-gray-200" : "bg-white border-slate-200 text-slate-700 shadow-sm"}`}>
                        <Globe size={14} className="text-sky-500" /> {selectedBook.language}
                      </div>
                    )}
                    <div className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold ${dark ? "bg-emerald-500/10 border-emerald-400/25 text-emerald-300" : "bg-emerald-50 border-emerald-200 text-emerald-700"}`}>
                      <ShieldCheck size={14} className="text-emerald-500" /> 100% Original PDF
                    </div>
                  </div>

                  {/* Clean Short Tag Chips */}
                  {shortTags.length > 0 && (
                    <div className="flex flex-wrap items-center justify-center gap-1.5 md:justify-start">
                      <span className={`inline-flex items-center gap-1 text-[11px] font-bold mr-1 ${dark ? "text-amber-400/90" : "text-amber-700"}`}>
                        <Tag size={12} /> Topics:
                      </span>
                      {(tagsExpanded ? shortTags : shortTags.slice(0, 6)).map((tag, idx) => (
                        <span
                          key={idx}
                          className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold ${
                            dark
                              ? "border-white/10 bg-white/[0.04] text-gray-300"
                              : "border-slate-200 bg-white text-slate-600"
                          }`}
                        >
                          #{tag}
                        </span>
                      ))}
                      {shortTags.length > 6 && (
                        <button
                          type="button"
                          onClick={() => setTagsExpanded((v) => !v)}
                          className={`text-[11px] font-bold px-2 py-1 cursor-pointer ${dark ? "text-amber-300" : "text-amber-600"}`}
                        >
                          {tagsExpanded ? "Less" : `+${shortTags.length - 6} more`}
                        </button>
                      )}
                    </div>
                  )}

                  {/* Clean Collapsible Card for Long SEO / Topic Descriptions */}
                  {longTopicNotes.length > 0 && (
                    <div className={`rounded-2xl border p-3.5 text-left transition-colors ${
                      dark
                        ? "border-white/[0.08] bg-white/[0.03]"
                        : "border-slate-200/90 bg-white shadow-sm"
                    }`}>
                      <button
                        type="button"
                        onClick={() => setTagsExpanded((v) => !v)}
                        className="flex w-full items-center justify-between gap-2 text-xs font-extrabold cursor-pointer"
                      >
                        <span className={`flex items-center gap-1.5 ${dark ? "text-amber-300" : "text-amber-700"}`}>
                          <Tag size={13} /> Key Topics Covered
                        </span>
                        <ChevronDown size={15} className={`transition-transform duration-200 ${tagsExpanded ? "rotate-180" : ""} ${dark ? "text-gray-400" : "text-slate-500"}`} />
                      </button>
                      <p className={`mt-2 text-xs leading-relaxed ${dark ? "text-gray-400" : "text-slate-600"} ${!tagsExpanded ? "line-clamp-2" : ""}`}>
                        {longTopicNotes.join(" • ")}
                      </p>
                    </div>
                  )}
                </div>

                {/* UPGRADED HIGH-CONVERSION OFFER & ACTION CARD */}
                <div className={`mt-auto overflow-hidden rounded-3xl border shadow-xl ${
                  dark
                    ? "bdm-glass border-amber-400/25 shadow-[0_22px_55px_rgba(0,0,0,0.5)]"
                    : "bg-white border-amber-300/80 shadow-[0_18px_45px_rgba(212,146,26,0.14)]"
                }`}>
                  {/* Top Urgent Offer Ribbon */}
                  {hasActiveOffer && (
                    <div className="flex items-center justify-between gap-2 bg-gradient-to-r from-red-600 via-orange-500 to-amber-500 px-4 py-2 text-white">
                      <span className="flex items-center gap-1.5 text-[11px] sm:text-xs font-black uppercase tracking-wider">
                        <Flame size={14} className="fill-yellow-200 text-yellow-200 animate-pulse" />
                        Limited Time Deal • {effectivePct}% OFF
                      </span>
                      <span className="rounded-full bg-black/25 px-2.5 py-0.5 text-[11px] font-black text-yellow-200">
                        SAVE ₹{savingsAmount}
                      </span>
                    </div>
                  )}

                  <div className="p-5 md:p-6">
                    <div className="mb-5 flex items-end justify-between gap-3">
                      <div>
                        <span className={`mb-1 block text-[11px] font-bold uppercase tracking-wider ${dark ? "text-gray-400" : "text-slate-500"}`}>
                          {hasActiveOffer ? "Special Offer Price" : "Total Price"}
                        </span>
                        <div className="flex items-baseline gap-2.5 flex-wrap">
                          <span className={`text-4xl sm:text-[2.6rem] font-black tracking-tight leading-none ${hasActiveOffer ? "bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 bg-clip-text text-transparent" : (dark ? "text-white" : "text-slate-900")}`}>
                            {displayPrice === 0 ? "FREE" : `₹${displayPrice}`}
                          </span>
                          {hasActiveOffer && strikePrice && (
                            <span className={`text-lg font-bold line-through decoration-2 decoration-rose-500/85 ${dark ? "text-gray-400" : "text-slate-400"}`}>
                              ₹{strikePrice}
                            </span>
                          )}
                        </div>
                        {hasActiveOffer && (
                          <p className={`mt-1.5 flex items-center gap-1 text-xs font-bold ${dark ? "text-emerald-400" : "text-emerald-600"}`}>
                            <Sparkles size={12} /> Best price today — instant unlock after payment!
                          </p>
                        )}
                      </div>

                      {!isPurchased && hasActiveOffer && (
                        <div className={`hidden sm:flex flex-col items-end rounded-2xl border px-3 py-2 text-right ${dark ? "border-emerald-400/30 bg-emerald-500/10" : "border-emerald-200 bg-emerald-50"}`}>
                          <span className={`text-[10px] font-bold uppercase ${dark ? "text-emerald-300" : "text-emerald-700"}`}>You Save</span>
                          <span className={`text-base font-black ${dark ? "text-emerald-400" : "text-emerald-600"}`}>₹{savingsAmount}</span>
                        </div>
                      )}
                    </div>

                    {isPurchased ? (
                      <div className="flex flex-col gap-3">
                        <button
                          type="button"
                          onClick={() => { setShowBookDetails(false); openWebReader(selectedBook); }}
                          className={`flex w-full items-center justify-center gap-2 rounded-2xl border px-6 py-4 text-lg font-extrabold transition active:scale-[0.97] cursor-pointer ${
                            dark
                              ? "border-emerald-400/35 bg-gradient-to-r from-emerald-500/25 to-teal-500/20 text-emerald-200 shadow-[0_0_24px_rgba(16,185,129,0.2)] hover:from-emerald-500/35"
                              : "border-emerald-500/40 bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-[0_8px_24px_rgba(16,185,129,0.3)] hover:brightness-105"
                          }`}
                        >
                          <CheckCircle2 size={20} /> {t?.readNow || "Read Now"}
                        </button>
                        <button
                          type="button"
                          onClick={handleDownloadPDF}
                          disabled={isDownloading}
                          className={`flex w-full items-center justify-center gap-2 rounded-2xl border px-5 py-3.5 text-base font-bold transition active:scale-[0.98] disabled:opacity-50 cursor-pointer ${
                            dark
                              ? "border-sky-400/30 bg-sky-400/10 text-sky-300 hover:bg-sky-400/20"
                              : "border-sky-300 bg-sky-50 text-sky-700 hover:bg-sky-100"
                          }`}
                        >
                          <Download size={18} /> {isDownloading ? "Downloading..." : "Download PDF"}
                        </button>
                      </div>
                    ) : (
                      <>
                        <div ref={ctaRef}>
                          <GlowBuyButton onClick={() => setShowCheckout(true)}>
                            {displayPrice === 0
                              ? "Unlock Book Free"
                              : hasActiveOffer
                              ? `Grab Offer Now • ₹${displayPrice}`
                              : `Buy Now • ₹${displayPrice}`}
                          </GlowBuyButton>
                        </div>

                        <div className={`mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs font-semibold ${dark ? "text-gray-400" : "text-slate-500"}`}>
                          <span className="flex items-center gap-1.5"><Zap size={13} className="text-amber-500" /> 1-Tap Pay</span>
                          <span className="flex items-center gap-1.5"><BookOpen size={13} className="text-amber-500" /> Read online</span>
                          <span className="flex items-center gap-1.5"><Download size={13} className="text-amber-500" /> PDF download</span>
                        </div>

                        <div className="mt-5 grid grid-cols-2 gap-2.5">
                          <button
                            type="button"
                            onClick={() => {
                              setSamplePage(0);
                              setShowSampleReader(true);
                            }}
                            className={`flex items-center justify-center gap-1.5 rounded-2xl border px-3 py-3 text-sm font-bold transition active:scale-[0.97] cursor-pointer ${
                              dark
                                ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300 hover:bg-emerald-400/20"
                                : "border-emerald-300 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                            }`}
                          >
                            <BookOpen size={15} /> Free sample
                          </button>
                          <button
                            type="button"
                            onClick={() => setShowCheckout(true)}
                            className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-2xl border px-3 py-3 text-sm font-bold transition active:scale-[0.97] ${
                              dark
                                ? "border-white/10 bg-white/[0.04] text-gray-300 hover:bg-white/10"
                                : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                            }`}
                          >
                            <Lock size={15} /> Download PDF
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* ============ RIGHT: RATINGS & REVIEWS (SEPARATE CONNECTED COMPONENT) ============ */}
              <BookReviewsSection
                bookId={selectedBook.id}
                isDark={dark}
                isPurchased={isPurchased}
                user={user}
                reviews={safeReviews}
                loadingReviews={loadingReviews}
                userExistingReview={userExistingReview}
                newReviewText={newReviewText}
                setNewReviewText={setNewReviewText}
                handleSubmitReview={handleSubmitReview}
                t={t}
                reviewsRef={reviewsRef}
              />
            </div>

            {/* ============ SUGGESTED BOOKS ============ */}
            {suggestedBooks.length > 0 && (
              <div className={`relative z-10 w-full border-t p-6 pb-14 md:p-12 ${dark ? "border-white/[0.06] bg-[#06060d]" : "border-slate-200 bg-slate-100/70"}`}>
                <h3 className={`mb-6 flex items-center gap-2.5 text-xl font-black md:text-2xl ${dark ? "text-white" : "text-slate-900"}`}>
                  <BookOpen className="text-amber-500" size={24} />
                  More books you might like
                </h3>

                <div className="bdm-noscroll flex snap-x gap-4 overflow-x-auto pt-1 pb-4 md:gap-6">
                  {suggestedBooks.map((book) => {
                    const bFinal = Number(book.final_price || book.price || 0);
                    const bBase = Number(book.base_price || bFinal);
                    const bDisc = bBase > bFinal ? Math.round(((bBase - bFinal) / bBase) * 100) : (Number(book.discount) || 0);
                    return (
                      <div
                        key={book.id}
                        className="group w-32 flex-none cursor-pointer snap-start md:w-40"
                        onClick={() => onBookChange && onBookChange(book)}
                      >
                        <div className={`relative mb-3 aspect-[2/3] w-full overflow-hidden rounded-2xl border shadow-lg transition-all duration-300 group-hover:-translate-y-1 ${
                          dark
                            ? "border-white/10 bg-white/[0.04] group-hover:border-amber-400/50 group-hover:shadow-[0_12px_28px_rgba(251,191,36,0.18)]"
                            : "border-slate-200 bg-white group-hover:border-amber-400 group-hover:shadow-[0_12px_28px_rgba(212,146,26,0.2)]"
                        }`}>
                          {bDisc > 0 && (
                            <span className="absolute top-2 right-2 z-10 rounded-full bg-gradient-to-r from-red-600 to-amber-500 px-2 py-0.5 text-[9px] font-black text-white shadow">
                              -{bDisc}%
                            </span>
                          )}
                          {book.cover_path ? (
                            <img
                              src={`${supabaseUrl}/storage/v1/object/public/books-covers/${book.cover_path}`}
                              alt={book.title}
                              loading="lazy"
                              decoding="async"
                              onError={(e) => { e.currentTarget.style.display = "none"; }}
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center">
                              <BookOpen size={24} className="text-amber-500/60" />
                            </div>
                          )}
                          <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-black/85 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                            <span className="text-xs font-bold text-amber-300">View book</span>
                          </div>
                        </div>
                        <h4 className={`line-clamp-1 text-sm font-bold transition-colors ${dark ? "text-gray-200 group-hover:text-amber-300" : "text-slate-800 group-hover:text-amber-700"}`} title={book.title}>{book.title}</h4>
                        <p className={`mt-0.5 line-clamp-1 text-xs ${dark ? "text-gray-500" : "text-slate-500"}`}>{book.author}</p>
                        <div className="mt-1.5 flex items-baseline gap-1.5">
                          <span className={`text-sm font-black ${dark ? "text-white" : "text-slate-900"}`}>₹{bFinal}</span>
                          {bBase > bFinal && (
                            <span className={`text-[11px] line-through ${dark ? "text-gray-500" : "text-slate-400"}`}>₹{bBase}</span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ============ STICKY BUY BAR (mobile) ============ */}
            <AnimatePresence>
              {!isPurchased && showStickyBuy && (
                <motion.div
                  key="sticky-buy"
                  initial={{ y: 80, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 80, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`sticky bottom-0 z-[850] flex items-center gap-3 border-t px-4 pt-3 backdrop-blur-xl md:hidden ${
                    dark
                      ? "border-white/10 bg-[#080811]/95"
                      : "border-slate-200 bg-white/95 shadow-[0_-8px_24px_rgba(15,23,42,0.08)]"
                  }`}
                  style={{ paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 0.75rem)" }}
                >
                  <div className="min-w-0">
                    {hasActiveOffer ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase text-emerald-500">
                        <Flame size={10} className="text-orange-500 fill-orange-500" /> Save ₹{savingsAmount} ({effectivePct}% OFF)
                      </span>
                    ) : (
                      <span className={`block text-[11px] font-semibold ${dark ? "text-gray-400" : "text-slate-500"}`}>Total price</span>
                    )}
                    <div className="flex items-baseline gap-1.5">
                      <span className={`text-xl font-black ${dark ? "text-white" : "text-slate-900"}`}>
                        {displayPrice === 0 ? "FREE" : `₹${displayPrice}`}
                      </span>
                      {hasActiveOffer && strikePrice && (
                        <span className="text-xs text-rose-500/80 line-through font-bold">₹{strikePrice}</span>
                      )}
                    </div>
                  </div>
                  <GlowBuyButton compact className="flex-1" onClick={() => setShowCheckout(true)}>
                    {hasActiveOffer ? "Grab Offer" : "Buy Now"}
                  </GlowBuyButton>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>
      </motion.div>
    </>
  );
}
